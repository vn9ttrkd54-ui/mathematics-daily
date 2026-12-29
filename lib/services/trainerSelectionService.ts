import { createClient } from "@/lib/supabase/client";
import { getMemoryBookmarkIds } from "@/lib/storage/bookmarks/memoryBookmarkStorage";
import { getMemoryProgressSnapshot } from "@/lib/storage/progress/memoryProgressStorage";
import { memoryLevelStorage } from "@/lib/storage/levels/memoryLevelStorage";
import { createDefaultLevel } from "@/lib/storage/levels/levelStorage";
import { selectNextTrainerQuestion, type TrainerSelectionOptions } from "@/lib/trainer";
import { withRequestTimeout } from "@/lib/requestTimeout";
import type { TrainerQuestionItem, TrainerSelectionProgress } from "@/types/trainer";
import type { Division, Question } from "@/types/question";
import type { LevelProgress } from "@/types/level";

type ProgressRow = {
  question_id: number;
  attempts: number;
  correct: number;
  last_result: TrainerSelectionProgress["lastResult"];
  last_correct_at: string | null;
};

export class TrainerAccountChangedError extends Error {
  constructor() { super("Your account changed. Reload Trainer to start a new session."); }
}

async function readOwner(client: ReturnType<typeof createClient>, signal: AbortSignal) {
  const { data: { session }, error } = await client.auth.getSession();
  signal.throwIfAborted();
  if (error) throw new Error("Unable to verify your account. Please retry.");
  return session?.user.id ?? null;
}

// One compact snapshot per division per session. Bookmark changes update it locally.
async function readBookmarkIds(client: ReturnType<typeof createClient>, ids: Set<number>, owner: string | null, signal: AbortSignal) {
  if (!owner) return new Set(getMemoryBookmarkIds().filter(id => ids.has(id)));
  const saved = new Set<number>();
  if (!ids.size) return saved;
  const min = Math.min(...ids), max = Math.max(...ids);
  for (let offset = 0; ; offset += 1000) {
    signal.throwIfAborted();
    const { data, error } = await client.from("bookmarks").select("question_id")
      .eq("user_id", owner).gte("question_id", min).lte("question_id", max)
      .order("question_id", { ascending: true }).range(offset, offset + 999).abortSignal(signal);
    if (error || !Array.isArray(data)) throw new Error("Unable to load bookmarks. Please retry.");
    for (const row of data) if (ids.has(row.question_id)) saved.add(row.question_id);
    if (data.length < 1000) return saved;
  }
}

export function loadTrainerBookmarks(items: TrainerQuestionItem[], division: Division, owner: string | null, signal: AbortSignal) {
  return withRequestTimeout(async requestSignal => {
    const client = createClient();
    if (await readOwner(client, requestSignal) !== owner) throw new TrainerAccountChangedError();
    const ids = new Set(items.filter(item => item.division === division).map(item => item.id));
    const saved = await readBookmarkIds(client, ids, owner, requestSignal);
    if (await readOwner(client, requestSignal) !== owner) throw new TrainerAccountChangedError();
    return saved;
  }, { signal, message: "Loading bookmarks took too long. Please retry." });
}

// Recovery fetches the same public question, not a fresh adaptive selection.
export async function loadTrainerQuestion(selected: TrainerQuestionItem, signal: AbortSignal): Promise<Question> {
  const response = await fetch(`/api/practice/trainer/question?id=${selected.id}`, { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load this Trainer question. Please retry.");
  const { question } = await response.json() as { question?: Question };
  signal.throwIfAborted();
  if (!question || question.id !== selected.id || question.division !== selected.division
    || question.difficulty !== selected.difficulty || question.topic !== selected.topic
    || question.number !== selected.number || typeof question.question !== "string"
    || typeof question.solution !== "string" || !Array.isArray(question.choices)
    || !question.choices.every(choice => typeof choice === "string")
    || !["A", "B", "C", "D", "E"].includes(question.answer)) {
    throw new Error("The question catalog changed. Reload Trainer and try again.");
  }
  return question;
}

// Owned by a mounted Trainer session only. Never persist progress or share it
// with a different account, division, or copy of the question catalog.
export type TrainerProgressSnapshot = {
  userId: string;
  division: Division;
  items: TrainerQuestionItem[];
  loadedAt: number;
  rows: Map<number, TrainerSelectionProgress>;
};

export async function getNextTrainerSelection(
  items: TrainerQuestionItem[],
  options: TrainerSelectionOptions,
  request: { signal?: AbortSignal; expectedUserId?: string | null; includeLevel?: boolean; includeBookmarks?: boolean; snapshot?: TrainerProgressSnapshot | null } = {},
): Promise<{ question: Question | null; userId: string | null; level: LevelProgress; bookmarkIds: Set<number> | null; snapshot: TrainerProgressSnapshot | null }> {
  return withRequestTimeout(async signal => {
    const supabase = createClient();
    const userId = await readOwner(supabase, signal);
    if (request.expectedUserId !== undefined && request.expectedUserId !== userId) throw new TrainerAccountChangedError();
    const verifyOwner = async () => { if (await readOwner(supabase, signal) !== userId) throw new TrainerAccountChangedError(); };
    const divisionItems = items.filter(item => item.division === options.division);
    const ids = new Set(divisionItems.map(item => item.id));
    const currentTime = Date.now();
    const cached = request.snapshot;
    const reusable = userId && cached && !request.includeLevel && cached.userId === userId
      && cached.division === options.division && cached.items === items
      && currentTime >= cached.loadedAt && currentTime - cached.loadedAt < 60_000 ? cached : null;
    const reads = new AbortController();
    const cancelReads = () => reads.abort(signal.reason);
    signal.addEventListener("abort", cancelReads, { once: true });

    async function readProgress() {
      const progress = new Map<number, TrainerSelectionProgress>();
      if (!userId) {
        for (const [id, value] of getMemoryProgressSnapshot()) if (ids.has(id)) progress.set(id, value);
        return progress;
      }
      if (!ids.size) return progress;
      const min = divisionItems.reduce((value, item) => Math.min(value, item.id), Infinity);
      const max = divisionItems.reduce((value, item) => Math.max(value, item.id), -Infinity);
      // Indexed user/question range + exact membership filtering. Do not fetch
      // timing arrays, bookmarks, full history, or one row per network request.
      for (let offset = 0; ; offset += 500) {
        reads.signal.throwIfAborted();
        const { data, error } = await supabase.from("question_progress")
          .select("question_id, attempts, correct, last_result, last_correct_at")
          .eq("user_id", userId).gte("question_id", min).lte("question_id", max)
          .order("question_id", { ascending: true }).range(offset, offset + 499).abortSignal(reads.signal);
        if (error) throw new Error("Unable to load your Trainer progress. Please retry.");
        const rows = (data ?? []) as ProgressRow[];
        for (const row of rows) if (ids.has(row.question_id)) progress.set(row.question_id, {
          attempts: row.attempts, correct: row.correct, lastResult: row.last_result,
          lastCorrectAt: row.last_correct_at === null ? null : new Date(row.last_correct_at).getTime(),
        });
        if (rows.length < 500) return progress;
      }
    }

    async function readLevel(): Promise<LevelProgress> {
      if (!request.includeLevel) return createDefaultLevel();
      if (!userId) return memoryLevelStorage.getLevelProgress();
      const { data, error } = await supabase.from("user_levels").select("level, progress")
        .eq("user_id", userId).abortSignal(reads.signal).maybeSingle();
      if (error) throw new Error("Unable to load your Trainer level. Please retry.");
      // Missing rows are initialized by the verified result RPC, never a read.
      return data ?? createDefaultLevel();
    }

    let progress: Map<number, TrainerSelectionProgress>, level: LevelProgress, bookmarkIds: Set<number> | null;
    try {
      [progress, level, bookmarkIds] = await Promise.all([
        reusable?.rows ?? readProgress(), readLevel(),
        request.includeBookmarks ? readBookmarkIds(supabase, ids, userId, reads.signal) : null,
      ]);
    } finally {
      reads.abort();
      signal.removeEventListener("abort", cancelReads);
    }
    await verifyOwner();
    const selected = selectNextTrainerQuestion(divisionItems, progress, {
      ...options, preferredQuestionIds: bookmarkIds ?? options.preferredQuestionIds,
    }, currentTime);
    const snapshot = userId ? reusable ?? {
      userId, division: options.division, items, loadedAt: currentTime, rows: progress,
    } : null;
    if (!selected) return { question: null, userId, level, bookmarkIds, snapshot };
    const question = await loadTrainerQuestion(selected, signal);
    await verifyOwner();
    return { question, userId, level, bookmarkIds, snapshot };
  }, { signal: request.signal, message: "Loading Trainer took too long. Please retry." });
}
