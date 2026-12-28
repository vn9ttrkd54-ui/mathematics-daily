"use client";

import { useEffect, useRef, useState } from "react";
import { setQuestionBookmark, QuestionStateAccountError } from "@/lib/services/questionStateService";
import { loadTrainerBookmarks, TrainerAccountChangedError } from "@/lib/services/trainerSelectionService";
import type { Division } from "@/types/question";
import type { TrainerQuestionItem } from "@/types/trainer";

type Change = { id: number; number: number; desired: boolean };

export function useTrainerBookmarks(
  items: TrainerQuestionItem[],
  division: Division,
  owner: string | null | undefined,
  setAccountChanged: (value: boolean) => void,
) {
  const [ids, setIds] = useState<Set<number> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const write = useRef<AbortController | null>(null);
  const pending = useRef<Change | null>(null);

  // With priority off, let the first question render before loading the IDs.
  // A restored session also refreshes its bookmarks instead of trusting a draft.
  useEffect(() => {
    if (owner === undefined || ids !== null) return;
    const controller = new AbortController();
    loadTrainerBookmarks(items, division, owner, controller.signal).then(saved => {
      if (!controller.signal.aborted) setIds(saved);
    }).catch(reason => {
      if (controller.signal.aborted) return;
      if (reason instanceof TrainerAccountChangedError) setAccountChanged(true);
      else setError("Couldn’t load your bookmarks.");
    });
    return () => controller.abort();
  }, [items, division, owner, ids, retryCount, setAccountChanged]);

  useEffect(() => () => {
    write.current?.abort();
    write.current = null;
  }, [owner]);

  function reset(saved: Set<number> | null) {
    write.current?.abort();
    write.current = null;
    pending.current = null;
    setIds(saved);
    setError(null);
    setSavingId(null);
  }

  async function save(change: Change) {
    if (owner === undefined || ids === null || write.current) return;
    const controller = new AbortController();
    write.current = controller;
    pending.current = change;
    setSavingId(change.id);
    setError(null);
    try {
      await setQuestionBookmark(change.id, change.desired, owner, controller.signal);
      if (controller.signal.aborted) return;
      const updated = new Set(ids);
      if (change.desired) updated.add(change.id);
      else updated.delete(change.id);
      setIds(updated);
      pending.current = null;
    } catch (reason) {
      if (controller.signal.aborted) return;
      if (reason instanceof QuestionStateAccountError) setAccountChanged(true);
      else setError(`Couldn’t confirm the bookmark change for ${division} #${change.number}.`);
    } finally {
      if (write.current === controller) {
        write.current = null;
        setSavingId(null);
      }
    }
  }

  return {
    ids, savingId, error, reset,
    toggle({ id, number }: TrainerQuestionItem) {
      if (ids && !pending.current) void save({ id, number, desired: !ids.has(id) });
    },
    retry() {
      if (pending.current) void save(pending.current);
      else {
        setError(null);
        setRetryCount(count => count + 1);
      }
    },
  };
}
