"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import type {
  AnswerChoice,
  Division,
  Question,
} from "@/types/question";

import type {
  TrainerQuestionResult,
  TrainerSessionRecord,
  TrainerQuestionItem,
  TrainerHistoryPoint,
} from "@/types/trainer";

import type {
  LevelProgress,
} from "@/types/level";

import {
  calculateTrainerStats,
} from "@/lib/trainer";
import { getNextTrainerSelection, loadTrainerQuestion, type TrainerProgressSnapshot, TrainerAccountChangedError } from "@/lib/services/trainerSelectionService";
import { createClient } from "@/lib/supabase/client";
import {
  applyAdaptiveTrainerResult,
  createAdaptiveTrainerState,
  isTrainerChallengeQuestion,
  type AdaptiveTrainerState,
} from "@/lib/trainerAdaptive";

import {
  saveVerifiedTrainerResult,
} from "@/lib/services/progressService";

import {
  saveTrainerSession,
} from "@/lib/services/trainerHistoryService";

import BookmarkButton from "@/components/practice/BookmarkButton";
import { useTrainerBookmarks } from "@/components/trainer/useTrainerBookmarks";
import TrainerSetup from "@/components/trainer/TrainerSetup";
import detailStyles from "@/components/practice/question-detail.module.css";
import sessionStyles from "@/components/trainer/trainer-session.module.css";
import TrainerHeader from "@/components/trainer/TrainerHeader";
import TrainerQuestion from "@/components/trainer/TrainerQuestion";
import TrainerStatsSidebar from "@/components/trainer/TrainerStatsSidebar";
import EndSessionDialog from "@/components/trainer/EndSessionDialog";
import TrainerSummary from "@/components/trainer/TrainerSummary";
import LevelUpBanner from "@/components/trainer/LevelUpBanner";

import { createPracticeAttempt, watchPracticeChanges, type PracticeAttempt } from "@/lib/services/practiceAttemptService";
import { MAX_TRAINER_SESSION_RESULTS } from "@/lib/trainerSessionSave";
import { withRequestTimeout } from "@/lib/requestTimeout";
import { restoreGuestTrainerLevel } from "@/lib/storage/levels/memoryLevelStorage";
import {
  TRAINER_DRAFT_KEY, clearTrainerDraft, parseTrainerDraft, writeTrainerDraft,
  type TrainerPendingAnswer, type TrainerSessionDraft,
} from "@/lib/trainerSessionDraft";

const DEFAULT_LEVEL: LevelProgress = {
  level: 1,
  progress: 0,
};

export default function TrainerClient({ items }: { items: TrainerQuestionItem[] }) {
  const router = useRouter();
  const selectionRequest = useRef<AbortController | null>(null);
  const progressSnapshot = useRef<TrainerProgressSnapshot | null>(null);
  const progressRevision = useRef(0);
  const sessionOwner = useRef<string | null | undefined>(undefined);
  const [accountChanged, setAccountChanged] = useState(false);
  const attempt = useRef<PracticeAttempt | null>(null);
  const pending = useRef<TrainerPendingAnswer | null>(null);
  const recoveryRequest = useRef<AbortController | null>(null);
  const [recoveryStatus, setRecoveryStatus] = useState<"checking" | "ready" | "error">("checking");
  const [recoveryRetry, setRecoveryRetry] = useState(0);
  const [recoveryError, setRecoveryError] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const saveBusy = useRef(false);
  const sessionId = useRef<string | null>(null);
  const pendingSession = useRef<TrainerSessionRecord | null>(null);
  const sessionSaveRequest = useRef<AbortController | null>(null);
  const [sessionSaveStatus, setSessionSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [sessionSaveError, setSessionSaveError] = useState<string | null>(null);
  const [hasPending, setHasPending] = useState(false);

  const [division, setDivision] =
    useState<Division>("Mu");

  const [startingDifficulty, setStartingDifficulty] = useState<number | null>(null);
  const [prioritizeBookmarks, setPrioritizeBookmarks] = useState(false);
  // Track the question as it was selected. Toggling its bookmark later
  // must not add or erase a review slot in this session.
  const lastBookmarkPosition = useRef(0);

  const [
    currentQuestion,
    setCurrentQuestion,
  ] = useState<Question | null>(null);

  const [
    sessionStarted,
    setSessionStarted,
  ] = useState(false);

  const [
    levelUpLevel,
    setLevelUpLevel,
  ] = useState<number | null>(null);

  const [
    selectedAnswer,
    setSelectedAnswer,
  ] = useState<AnswerChoice | null>(null);

  const [submitted, setSubmitted] =
    useState(false);

  const [adaptiveState, setAdaptiveState] =
    useState<AdaptiveTrainerState | null>(null);

  const [currentIsChallenge, setCurrentIsChallenge] =
    useState(false);

  const [isSaving, setIsSaving] =
    useState(false);

  const [startTime, setStartTime] =
    useState(() => Date.now());

  const [questionFinishedAt, setQuestionFinishedAt] =
    useState<number | null>(null);

  const [
    sessionStartedAt,
    setSessionStartedAt,
  ] = useState<number | null>(null);

  const [
    sessionEndedAt,
    setSessionEndedAt,
  ] = useState<number | null>(null);

  const [results, setResults] =
    useState<TrainerQuestionResult[]>([]);

  const [
    trainerHistory,
    setTrainerHistory,
  ] = useState<TrainerHistoryPoint[]>([]);

  const [trainerUser, setTrainerUser] = useState<string | null | undefined>(undefined);
  const bookmarks = useTrainerBookmarks(items, division, accountChanged ? undefined : trainerUser, setAccountChanged);
  // After a refresh, wait for the saved IDs before picking the next question.
  // If the read fails, keep practice usable while offering a bookmark retry.
  const restoringBookmarks = prioritizeBookmarks && bookmarks.ids === null && !bookmarks.error;

  const [startError, setStartError] =
    useState<string | null>(null);

  const [
    showEndDialog,
    setShowEndDialog,
  ] = useState(false);

  const [
    showSummary,
    setShowSummary,
  ] = useState(false);

  const [
    levelProgress,
    setLevelProgress,
  ] = useState<LevelProgress>(DEFAULT_LEVEL);

  const [
    startingLevelProgress,
    setStartingLevelProgress,
  ] = useState<LevelProgress>(DEFAULT_LEVEL);

  useEffect(() => {
    const invalidate = () => {
      progressRevision.current++;
      progressSnapshot.current = null;
    };
    window.addEventListener("focus", invalidate);
    window.addEventListener("online", invalidate);
    document.addEventListener("visibilitychange", invalidate);
    const stopWatching = watchPracticeChanges(invalidate);
    const { data: { subscription } } = createClient().auth.onAuthStateChange((_event, session) => {
      if (sessionOwner.current !== undefined && sessionOwner.current !== (session?.user.id ?? null)) {
        invalidate();
        selectionRequest.current?.abort();
        selectionRequest.current = null;
        attempt.current = null;
        sessionSaveRequest.current?.abort();
        sessionSaveRequest.current = null;
        recoveryRequest.current?.abort();
        clearTrainerDraft();
        setAccountChanged(true);
        setIsSaving(false);
      }
    });
    return () => {
      subscription.unsubscribe();
      window.removeEventListener("focus", invalidate);
      window.removeEventListener("online", invalidate);
      document.removeEventListener("visibilitychange", invalidate);
      stopWatching();
      invalidate();
      selectionRequest.current?.abort();
      selectionRequest.current = null;
      attempt.current = null;
      sessionSaveRequest.current?.abort();
      sessionSaveRequest.current = null;
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    recoveryRequest.current = controller;
    async function restore() {
      let raw: string | null;
      try { raw = sessionStorage.getItem(TRAINER_DRAFT_KEY); }
      catch {
        setStorageWarning("Your browser is blocking session recovery. Keep this tab open until you finish.");
        setRecoveryStatus("ready");
        return;
      }
      if (!raw) { setRecoveryStatus("ready"); return; }
      try {
        await withRequestTimeout(async signal => {
          const auth = createClient().auth;
          const readOwner = async () => {
            const { data: { session }, error } = await auth.getSession();
            signal.throwIfAborted();
            if (error) throw new Error("Unable to verify your account. Retry session recovery.");
            return session?.user.id ?? null;
          };
          const owner = await readOwner();
          const draft = parseTrainerDraft(raw, owner, items);
          if (!draft) {
            clearTrainerDraft();
            sessionOwner.current = undefined;
            setStorageWarning("The previous session could not be restored or has expired. Completed account progress is unchanged.");
            setRecoveryStatus("ready");
            return;
          }
          sessionOwner.current = owner;
          const item = items.find(item => item.id === draft.questionId)!;
          const question = await loadTrainerQuestion(item, signal);
          if (await readOwner() !== owner) throw new TrainerAccountChangedError();
          signal.throwIfAborted();
          sessionId.current = draft.id;
          // Reusing the request UUID recovers the original server attempt and
          // receipt, even if refresh interrupted the creation or result response.
          attempt.current = createPracticeAttempt(question.id, true, owner, draft.requestId);
          pending.current = draft.pending;
          if (owner === null) restoreGuestTrainerLevel(draft.levelProgress);
          setDivision(draft.division);
          setPrioritizeBookmarks(draft.prioritizeBookmarks ?? false);
          lastBookmarkPosition.current = draft.lastBookmarkPosition ?? 0;
          setCurrentQuestion(question);
          setSelectedAnswer(draft.selectedAnswer);
          setSubmitted(draft.submitted);
          setHasPending(draft.pending !== null);
          setResults(draft.results);
          setAdaptiveState(draft.adaptiveState);
          setCurrentIsChallenge(draft.currentIsChallenge);
          setLevelProgress(draft.levelProgress);
          setStartingLevelProgress(draft.startingLevelProgress);
          setSessionStartedAt(draft.sessionStartedAt);
          setStartTime(draft.startTime);
          setQuestionFinishedAt(draft.questionFinishedAt);
          setSessionEndedAt(draft.endedAt);
          setTrainerUser(owner);
          setSessionStarted(true);
          if (draft.endedAt !== null) {
            pendingSession.current = {
              id: draft.id, division: draft.division, startedAt: draft.sessionStartedAt,
              endedAt: draft.endedAt, startingLevel: draft.startingLevelProgress,
              endingLevel: draft.levelProgress, results: draft.results,
            };
            setShowSummary(true);
            setSessionSaveStatus("error");
            setSessionSaveError("The page refreshed before your session save was confirmed. Retry the same session safely.");
          } else if (draft.pending && !draft.submitted) {
            setStartError("The page refreshed before your answer save was confirmed. Retry save to check the same answer safely.");
          }
          setRecoveryStatus("ready");
        }, { signal: controller.signal, message: "Session recovery took too long. Please retry; your session is still kept in this tab." });
      } catch (error) {
        if (controller.signal.aborted) return;
        setRecoveryError(error instanceof Error ? error.message : "Unable to restore your session. Please retry.");
        setRecoveryStatus("error");
      }
    }
    void restore();
    return () => {
      controller.abort();
      if (recoveryRequest.current === controller) recoveryRequest.current = null;
    };
  }, [items, recoveryRetry]);

  const persistSession = useCallback((overrides: Partial<TrainerSessionDraft> = {}) => {
    if (!currentQuestion || !adaptiveState || sessionStartedAt === null || !sessionId.current
      || sessionOwner.current === undefined || !attempt.current) return;
    const stored = writeTrainerDraft({
      version: 1, owner: sessionOwner.current, id: sessionId.current, division,
      questionId: currentQuestion.id, requestId: attempt.current.requestId,
      sessionStartedAt, startTime, questionFinishedAt, endedAt: sessionEndedAt,
      selectedAnswer, submitted, pending: pending.current, results, adaptiveState,
      currentIsChallenge, levelProgress, startingLevelProgress, prioritizeBookmarks,
      lastBookmarkPosition: lastBookmarkPosition.current, ...overrides,
    });
    if (!stored) setStorageWarning("Your browser could not keep a recovery copy. Keep this tab open until you finish.");
  }, [currentQuestion, adaptiveState, sessionStartedAt, division, startTime, questionFinishedAt,
    sessionEndedAt, selectedAnswer, submitted, results, currentIsChallenge, levelProgress, startingLevelProgress, prioritizeBookmarks]);

  useEffect(() => {
    if (recoveryStatus === "ready" && sessionStarted && !accountChanged && sessionSaveStatus !== "saved") persistSession();
  }, [persistSession, recoveryStatus, sessionStarted, accountChanged, sessionSaveStatus]);

  const sessionStats =
    calculateTrainerStats(results);

  const openAttempt = (question: Question) => {
    const fresh = createPracticeAttempt(question.id, true, sessionOwner.current);
    attempt.current = fresh;
    pending.current = null;
    setHasPending(false);
    void fresh.prepare().catch((error: unknown) => {
      if (attempt.current === fresh) setStartError(error instanceof Error ? error.message : "Unable to start this attempt.");
    });
  };

  const handleStartSession = async () => {
    if (isSaving || selectionRequest.current || accountChanged || recoveryStatus !== "ready") {
      return;
    }
    const controller = new AbortController();
    selectionRequest.current = controller;
    setIsSaving(true);
    setStartError(null);

    try {
      const revision = progressRevision.current;
      const { question: firstQuestion, level: currentLevel, userId, bookmarkIds, snapshot } = await getNextTrainerSelection(
        items, { division, previousQuestionId: null, targetDifficulty: startingDifficulty },
        { signal: controller.signal, includeLevel: true, includeBookmarks: prioritizeBookmarks },
      );
      if (selectionRequest.current !== controller || controller.signal.aborted) return;

      if (!firstQuestion) {
        setStartError(
          `There are currently no eligible ${division} questions.`
        );
        return;
      }

      progressSnapshot.current = revision === progressRevision.current ? snapshot : null;
      sessionOwner.current = userId;
      lastBookmarkPosition.current = bookmarkIds?.has(firstQuestion.id) ? 1 : 0;
      sessionId.current = crypto.randomUUID();
      pendingSession.current = null;
      setSessionSaveStatus("idle");
      setSessionSaveError(null);
      setTrainerHistory([]);
      openAttempt(firstQuestion);
      setCurrentQuestion(firstQuestion);
      setAdaptiveState(createAdaptiveTrainerState(firstQuestion.difficulty));
      setCurrentIsChallenge(false);
      setSelectedAnswer(null);
      setSubmitted(false);
      setResults([]);

      const startedAt = Date.now();

      setStartTime(startedAt);
      setQuestionFinishedAt(null);
      setSessionStartedAt(startedAt);
      setSessionEndedAt(null);
      setLevelProgress(currentLevel);
      setStartingLevelProgress(currentLevel);
      bookmarks.reset(bookmarkIds);
      setTrainerUser(userId);
      setSessionStarted(true);
      setShowSummary(false);
      setShowEndDialog(false);
      setStartError(null);
    } catch (error) {
      if (selectionRequest.current !== controller || controller.signal.aborted) return;
      setStartError(
        error instanceof Error ? error.message : "Unable to start Trainer right now. Please try again."
      );
    } finally {
      if (selectionRequest.current === controller) {
        selectionRequest.current = null;
        setIsSaving(false);
      }
    }
  };

  const handleSave = async (answer: AnswerChoice | null) => {
    if (!currentQuestion || !attempt.current || submitted || isSaving || saveBusy.current || accountChanged || pendingSession.current) return;
    saveBusy.current = true;
    const answeredAt = Date.now();
    pending.current ??= { answer, time: Math.floor((answeredAt - startTime) / 1000), answeredAt };
    const original = pending.current;
    const currentAttempt = attempt.current;
    // Persist intent before sending a write, not in an unload handler.
    persistSession({ selectedAnswer: original.answer, questionFinishedAt: original.answeredAt });
    setHasPending(true);
    setSelectedAnswer(original.answer);
    setQuestionFinishedAt(original.answeredAt);
    setIsSaving(true);
    setStartError(null);
    try {
      const savedResult = await saveVerifiedTrainerResult(currentQuestion.id, original.answer, original.time, currentAttempt, currentQuestion);
      if (attempt.current !== currentAttempt) return;
      const cache = progressSnapshot.current;
      if (cache && cache.userId === sessionOwner.current && cache.division === division) {
        const { attempts, correct, lastResult, lastCorrectAt } = savedResult.progress;
        cache.rows.set(currentQuestion.id, { attempts, correct, lastResult, lastCorrectAt });
      }
      const levelChange = savedResult.levelChange;
      setLevelProgress({ level: levelChange.level, progress: levelChange.progress });
      if (levelChange.leveledUp) setLevelUpLevel(levelChange.level);
      const newResult: TrainerQuestionResult = {
        questionId: currentQuestion.id,
        questionNumber: currentQuestion.number,
        selectedAnswer: original.answer,
        correctAnswer: currentQuestion.answer,
        result: original.answer === null ? "give-up" : savedResult.isCorrect ? "correct" : "incorrect",
        elapsedSeconds: original.time,
      };
      const nextResults = [...results, newResult];
      const nextAdaptive = adaptiveState ? applyAdaptiveTrainerResult(adaptiveState, newResult.result, currentIsChallenge) : null;
      setResults(nextResults);
      setAdaptiveState(nextAdaptive);
      setSubmitted(true);
      persistSession({ results: nextResults, submitted: true, selectedAnswer: original.answer,
        questionFinishedAt: original.answeredAt, adaptiveState: nextAdaptive ?? adaptiveState!,
        levelProgress: { level: levelChange.level, progress: levelChange.progress } });
    } catch (error) {
      if (attempt.current !== currentAttempt) return;
      setStartError(error instanceof Error ? error.message : "Unable to save this result. Please retry.");
    } finally {
      saveBusy.current = false;
      setIsSaving(false);
    }
  };

  const finishSession = async () => {
    if (sessionSaveRequest.current || accountChanged || sessionStartedAt === null || !sessionId.current
      || sessionOwner.current === undefined || sessionSaveStatus === "saved") return;
    // Freeze identity, duration, levels and answers once. A lost confirmation
    // must resend this exact session rather than invent a new UUID or end time.
    pendingSession.current ??= {
        id: sessionId.current,
        division,
        startedAt: sessionStartedAt,
        endedAt: Date.now(),
        startingLevel: { ...startingLevelProgress },
        endingLevel: { ...levelProgress },
        results: results.map(result => ({ ...result })),
    };
    persistSession({ endedAt: pendingSession.current.endedAt });
    const controller = new AbortController();
    sessionSaveRequest.current = controller;
    setSessionEndedAt(pendingSession.current.endedAt);
    setShowEndDialog(false);
    setShowSummary(true);
    setSessionSaveStatus("saving");
    setSessionSaveError(null);
    try {
      const receipt = await saveTrainerSession(pendingSession.current, sessionOwner.current, controller.signal);
      if (controller.signal.aborted || sessionSaveRequest.current !== controller) return;
      setTrainerHistory(receipt.recentSessions);
      setSessionSaveStatus("saved");
      clearTrainerDraft();
    } catch (error) {
      if (controller.signal.aborted || sessionSaveRequest.current !== controller) return;
      setSessionSaveStatus("error");
      setSessionSaveError(error instanceof Error ? error.message : "Unable to confirm this session. Please retry session save.");
    } finally {
      if (sessionSaveRequest.current === controller) sessionSaveRequest.current = null;
    }
  };

  const handleNextQuestion = async () => {
    if (!currentQuestion || !submitted || isSaving || saveBusy.current || selectionRequest.current || accountChanged || pendingSession.current) {
      return;
    }

    if (results.length >= MAX_TRAINER_SESSION_RESULTS) {
      await finishSession();
      return;
    }

    const controller = new AbortController();
    selectionRequest.current = controller;
    setIsSaving(true);
    setStartError(null);

    try {
      const nextQuestionNumber = results.length + 1;
      const forceChallenge = isTrainerChallengeQuestion(nextQuestionNumber);
      const revision = progressRevision.current;
      const { question: nextQuestion, snapshot } =
        await getNextTrainerSelection(items, {
          division,
          previousQuestionId:
            currentQuestion.id,
          targetDifficulty: adaptiveState?.difficulty,
          sessionResults: results,
          preferredQuestionIds: prioritizeBookmarks ? bookmarks.ids ?? undefined : undefined,
          lastBookmarkPosition: lastBookmarkPosition.current,
          forceChallenge,
        }, { signal: controller.signal, expectedUserId: sessionOwner.current, snapshot: progressSnapshot.current });
      if (selectionRequest.current !== controller || controller.signal.aborted) return;

      if (revision === progressRevision.current) progressSnapshot.current = snapshot;
      if (!nextQuestion) {
        await finishSession();
        return;
      }

      if (prioritizeBookmarks && bookmarks.ids?.has(nextQuestion.id)) {
        lastBookmarkPosition.current = nextQuestionNumber;
      }
      openAttempt(nextQuestion);
      setCurrentQuestion(nextQuestion);
      setCurrentIsChallenge(forceChallenge);
      setSelectedAnswer(null);
      setSubmitted(false);
      const startedAt = Date.now();
      setStartTime(startedAt);
      setQuestionFinishedAt(null);
      setStartError(null);
      persistSession({ questionId: nextQuestion.id, selectedAnswer: null, submitted: false,
        currentIsChallenge: forceChallenge, startTime: startedAt, questionFinishedAt: null });
    } catch (error) {
      if (selectionRequest.current !== controller || controller.signal.aborted) return;
      if (error instanceof TrainerAccountChangedError) setAccountChanged(true);
      setStartError(
        error instanceof Error ? error.message : "Unable to load the next question. Please try again."
      );
    } finally {
      if (selectionRequest.current === controller) {
        selectionRequest.current = null;
        setIsSaving(false);
      }
    }
  };

  const handleEndSession = () => {
    if (!isSaving && !accountChanged && (!hasPending || submitted)) {
      setShowEndDialog(true);
    }
  };

  const handleConfirmEndSession = async () => {
    if (isSaving || saveBusy.current || accountChanged || (hasPending && !submitted)) return;
    await finishSession();
  };

  const handleStartNewSession = () => {
    if (pendingSession.current && sessionSaveStatus !== "saved") return;
    clearTrainerDraft();
    progressSnapshot.current = null;
    sessionOwner.current = undefined;
    setTrainerUser(undefined);
    bookmarks.reset(null);
    sessionId.current = null;
    pendingSession.current = null;
    setSessionSaveStatus("idle");
    setSessionSaveError(null);
    attempt.current = null;
    pending.current = null;
    setHasPending(false);
    setShowSummary(false);
    setShowEndDialog(false);
    setSessionStarted(false);
    setCurrentQuestion(null);
    setAdaptiveState(null);
    setCurrentIsChallenge(false);
    setSessionStartedAt(null);
    setSessionEndedAt(null);
    setQuestionFinishedAt(null);
    setSelectedAnswer(null);
    setSubmitted(false);
    setResults([]);
    setStartError(null);
  };

  const handleReturnToPractice = () => {
    if (pendingSession.current && sessionSaveStatus !== "saved") return;
    router.push("/practice");
  };

  if (accountChanged) {
    return (
      <main className="mx-auto max-w-3xl px-5 py-12 text-slate-950">
        <h1 className="text-3xl font-bold">Your account changed</h1>
        <p role="alert" className="mt-4">Reload Trainer to start a new session. This session will not be saved to a different account.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-6 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white">Reload Trainer</button>
      </main>
    );
  }

  if (recoveryStatus !== "ready") {
    return (
      <main className="mx-auto max-w-3xl px-5 py-12 text-slate-950">
        <h1 className="text-3xl font-bold">{recoveryStatus === "checking" ? "Restoring your session…" : "Session recovery paused"}</h1>
        {recoveryStatus === "error" ? <>
          <p role="alert" className="mt-4">{recoveryError}</p>
          <button type="button" className="mt-6 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white" onClick={() => {
            setRecoveryStatus("checking"); setRecoveryRetry(value => value + 1);
          }}>Retry session recovery</button>
        </> : <p role="status" className="mt-4">Checking this tab for an unfinished Trainer session.</p>}
      </main>
    );
  }

  if (!sessionStarted) {
    return (
      <TrainerSetup
        division={division}
        startingDifficulty={startingDifficulty}
        prioritizeBookmarks={prioritizeBookmarks}
        onPrioritizeBookmarksChange={enabled => {
          setPrioritizeBookmarks(enabled);
          setStartError(null);
        }}
        error={startError ?? storageWarning}
        loading={isSaving}
        onDivisionChange={(newDivision) => {
          setDivision(newDivision);
          setStartError(null);
        }}
        onStartingDifficultyChange={(difficulty) => {
          setStartingDifficulty(difficulty);
          setStartError(null);
        }}
        onStart={() => {
          void handleStartSession();
        }}
      />
    );
  }

  if (showSummary) {
    return (
      <TrainerSummary
        items={items}
        division={division}
        stats={sessionStats}
        results={results}
        startingLevel={startingLevelProgress}
        endingLevel={levelProgress}
        sessionSeconds={
          sessionStartedAt === null || sessionEndedAt === null
            ? 0
            : Math.max(
                0,
                Math.floor(
                  (sessionEndedAt - sessionStartedAt) / 1_000
                )
              )
        }
        sessionHistory={trainerHistory}
        saveStatus={sessionSaveStatus}
        saveError={sessionSaveError}
        onRetrySave={() => { void finishSession(); }}
        hasAccount={trainerUser != null}
        onStartNewSession={handleStartNewSession}
        onReturnToPractice={handleReturnToPractice}
      />
    );
  }

  if (!currentQuestion) {
    return (
      <main className="max-w-5xl mx-auto p-8">
        <section className="border rounded-xl p-6">
          <h1 className="text-3xl font-bold">
            No Eligible Questions
          </h1>

          <p className="mt-3 text-gray-600">
            Every available question in this division
            is currently inside its 30-day cooldown.
          </p>

          <button
            type="button"
            onClick={handleStartNewSession}
            className="mt-6 border rounded-lg px-5 py-3 hover:bg-gray-100"
          >
            Choose Another Division
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className={`${detailStyles.page} ${{ Mu: detailStyles.mu, Alpha: detailStyles.alpha, Theta: detailStyles.theta }[division]}`}>
      <div className={sessionStyles.content}>
      {storageWarning ? <p role="alert" className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{storageWarning}</p> : null}
      {startError ? (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {startError}
        </div>
      ) : null}

      <TrainerHeader
        division={division}
        level={levelProgress.level}
        levelProgress={levelProgress.progress}
      />

      <div className={sessionStyles.workspace}>
        <div className={sessionStyles.questionColumn}>
          {bookmarks.error && (
            <p className={sessionStyles.bookmarkError} role="alert">
              {bookmarks.error}{" "}
              <button type="button" onClick={bookmarks.retry}>Retry bookmark</button>
            </p>
          )}
          <TrainerQuestion
            question={currentQuestion}
            bookmark={
              <BookmarkButton
                compact
                known={bookmarks.ids !== null}
                bookmarked={bookmarks.ids?.has(currentQuestion.id) ?? false}
                saving={bookmarks.savingId === currentQuestion.id}
                disabled={bookmarks.ids === null || bookmarks.savingId !== null || bookmarks.error !== null || (isSaving && submitted)}
                onToggle={() => bookmarks.toggle(currentQuestion)}
              />
            }
            selectedAnswer={selectedAnswer}
            submitted={submitted}
            saving={isSaving}
            restoringBookmarks={restoringBookmarks}
            answerLocked={hasPending}
            onSelectAnswer={setSelectedAnswer}
            onSubmit={() => {
              void handleSave(selectedAnswer);
            }}
            onGiveUp={() => {
              void handleSave(null);
            }}
            onNextQuestion={() => {
              void handleNextQuestion();
            }}
          />
        </div>

        <aside aria-label="Trainer statistics">
          <TrainerStatsSidebar
            difficulty={currentQuestion.difficulty}
            questionStartedAt={startTime}
            questionFinishedAt={questionFinishedAt}
            sessionStartedAt={sessionStartedAt ?? startTime}
            correct={sessionStats.correct}
            incorrect={sessionStats.incorrect}
            giveUps={sessionStats.giveUps}
            onEndSession={handleEndSession}
          />
        </aside>
      </div>

      <EndSessionDialog
        open={showEndDialog}
        questionsAnswered={sessionStats.questionsAnswered}
        correct={sessionStats.correct}
        incorrect={sessionStats.incorrect}
        giveUps={sessionStats.giveUps}
        onContinue={() =>
          setShowEndDialog(false)
        }
        onConfirmEnd={() => {
          void handleConfirmEndSession();
        }}
      />

      <LevelUpBanner
        level={levelUpLevel ?? 1}
        open={levelUpLevel !== null}
        onClose={() =>
          setLevelUpLevel(null)
        }
      />
      </div>
    </main>
  );
}
