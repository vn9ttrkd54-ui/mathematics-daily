import type {
  Division,
} from "@/types/question";
import { isTrainerChallengeQuestion } from "./trainerAdaptive.ts";

import type {
  TrainerQuestionResult,
  TrainerResult,
  TrainerSessionStats,
  TrainerQuestionItem,
  TrainerSelectionProgress,
} from "@/types/trainer";

const CORRECT_ANSWER_COOLDOWN_MS =
  30 * 24 * 60 * 60 * 1000;

type QuestionWithProgress = {
  question: TrainerQuestionItem;
  progress: TrainerSelectionProgress;
};

function weightedQuestion(
  pool: QuestionWithProgress[],
  allQuestions: QuestionWithProgress[],
  targetDifficulty: number,
  previousTopic?: string,
  previousResult?: TrainerResult,
) {
  if (pool.length === 0) return null;

  const sameTopicChance = previousResult === "correct" ? 0.4 : 0.6;
  const sameTopic = previousTopic
    ? pool.filter((item) => item.question.topic === previousTopic)
    : [];
  const topicPool = sameTopic.length > 0 && Math.random() < sameTopicChance
    ? sameTopic
    : pool;

  const topicTotals = new Map<string, { attempts: number; correct: number; higherCorrect: number }>();
  for (const item of allQuestions) {
    const current = topicTotals.get(item.question.topic) ?? { attempts: 0, correct: 0, higherCorrect: 0 };
    current.attempts += item.progress.attempts;
    current.correct += item.progress.correct;
    if (item.question.difficulty >= targetDifficulty && item.progress.correct > 0) current.higherCorrect += 1;
    topicTotals.set(item.question.topic, current);
  }

  const weights = topicPool.map((item) => {
    const topic = topicTotals.get(item.question.topic)!;
    const proficient = topic.attempts >= 5
      && topic.correct / topic.attempts >= 0.8
      && topic.higherCorrect >= 2;
    const needsReview = item.progress.lastResult === "incorrect" || item.progress.lastResult === "give-up";
    return (proficient ? 0.3 : 1) * (needsReview ? 1.35 : 1);
  });
  return drawWeighted(topicPool, weights);
}

function drawWeighted(pool: QuestionWithProgress[], weights: number[]) {
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  let choice = Math.random() * totalWeight;
  for (let index = 0; index < pool.length; index += 1) {
    choice -= weights[index];
    if (choice <= 0) return pool[index].question;
  }

  return pool[pool.length - 1].question;
}

// Sample a slot as each group of three unfolds. If we pass on the first
// draw (1/3), the next is 1/2 and the last is guaranteed.
function reviewDue(position: number, lastReview: number) {
  const start = position - ((position - 1) % 3);
  if (lastReview >= start || (lastReview > 0 && lastReview === position - 1)) return false;
  // Finish early if the group ends on a mandatory challenge (e.g. #30).
  const end = isTrainerChallengeQuestion(start + 2) ? start + 1 : start + 2;
  return position <= end && Math.random() < 1 / (end - position + 1);
}

function drawBookmark(pool: QuestionWithProgress[], target: number) {
  return drawWeighted(pool, pool.map(({ question, progress }) => {
    const distance = Math.abs(question.difficulty - target);
    const difficultyWeight = distance === 0 ? 3 : distance === 1 ? 2 : 1;
    const missed = progress.lastResult === "incorrect" || progress.lastResult === "give-up";
    return difficultyWeight * (missed ? 1.5 : 1);
  }));
}

function difficultyOrder(targetDifficulty: number) {
  const order = [targetDifficulty];
  for (let distance = 1; distance <= 4; distance += 1) {
    if (targetDifficulty - distance >= 1) order.push(targetDifficulty - distance);
    if (targetDifficulty + distance <= 5) order.push(targetDifficulty + distance);
  }
  return order;
}

export type TrainerSelectionOptions = {
  division: Division;
  previousQuestionId?: number | null;
  targetDifficulty?: number | null;
  sessionResults?: TrainerQuestionResult[];
  forceChallenge?: boolean;
  preferredQuestionIds?: ReadonlySet<number>;
  lastBookmarkPosition?: number;
};

// Pure selection: no catalog, authentication or per-question network reads.
export function selectNextTrainerQuestion(
  items: TrainerQuestionItem[],
  progress: Map<number, TrainerSelectionProgress>,
  {
    division,
    previousQuestionId,
    targetDifficulty,
    sessionResults = [],
    forceChallenge = false,
    preferredQuestionIds,
    lastBookmarkPosition = 0,
  }: TrainerSelectionOptions,
  currentTime = Date.now(),
): TrainerQuestionItem | null {
  const divisionQuestions = items.filter(question => question.division === division);
  const withProgress = divisionQuestions.map((question) => ({
    question,
    progress: progress.get(question.id) ?? { attempts: 0, correct: 0, lastResult: null, lastCorrectAt: null },
  }));
  const seenIds = new Set(sessionResults.map((result) => result.questionId));
  // Keep saved IDs out of ordinary draws. Only scheduled reviews can
  // bypass the correct-answer cooldown, never the in-session exclusion.
  const regular = preferredQuestionIds?.size ? withProgress.filter(({ question }) =>
    !preferredQuestionIds.has(question.id) && question.id !== previousQuestionId
  ) : withProgress;
  const eligible = regular.filter(({ progress }) =>
    progress.lastResult !== "correct"
    || progress.lastCorrectAt === null
    || currentTime - progress.lastCorrectAt >= CORRECT_ANSWER_COOLDOWN_MS
  );
  const available = eligible.length > 0 ? eligible : regular;
  const saved = preferredQuestionIds?.size ? withProgress.filter(({ question }) =>
    preferredQuestionIds.has(question.id) && !seenIds.has(question.id) && question.id !== previousQuestionId
  ) : [];
  const startingPool = available.length ? available : saved;
  const availableDifficulties = [...new Set(startingPool.map((item) => item.question.difficulty))];
  if (availableDifficulties.length === 0) return null;

  const chosenStartingDifficulty = availableDifficulties[
    Math.floor(Math.random() * availableDifficulties.length)
  ];
  const requestedDifficulty = targetDifficulty ?? chosenStartingDifficulty;
  if (saved.length) {
    const required = forceChallenge ? 5 : sessionResults.length === 0 ? targetDifficulty : null;
    const candidates = required == null ? saved : saved.filter(item => item.question.difficulty === required);
    if (!available.length) {
      // Even a division with every question saved can be practiced.
      const nearest = difficultyOrder(required ?? requestedDifficulty).find(d => availableDifficulties.includes(d));
      return drawBookmark(saved.filter(item => item.question.difficulty === nearest), requestedDifficulty);
    }
    const savedStart = !forceChallenge && required != null && !availableDifficulties.includes(required);
    if (candidates.length && (savedStart || reviewDue(sessionResults.length + 1, lastBookmarkPosition))) {
      return drawBookmark(candidates, requestedDifficulty);
    }
  }
  const difficulties = forceChallenge
    ? [5, 4, 3, 2, 1]
    : difficultyOrder(requestedDifficulty);
  const previousTopic = divisionQuestions.find((question) => question.id === previousQuestionId)?.topic;
  const previousResult = sessionResults[sessionResults.length - 1]?.result;

  for (const difficulty of difficulties) {
    const atDifficulty = available.filter(({ question }) =>
      question.difficulty === difficulty && question.id !== previousQuestionId
    );
    if (atDifficulty.length === 0) continue;

    const unseen = atDifficulty.filter(({ question, progress }) =>
      progress.attempts === 0 && !seenIds.has(question.id)
    );
    const unusedThisSession = atDifficulty.filter(({ question }) => !seenIds.has(question.id));
    const retryIds = sessionResults
      .filter((result) => result.result !== "correct")
      .map((result) => result.questionId);
    const retryQueue = retryIds
      .map((id) => atDifficulty.find((item) => item.question.id === id))
      .filter((item): item is QuestionWithProgress => Boolean(item));
    const pool = unseen.length > 0
      ? unseen
      : unusedThisSession.length > 0
        ? unusedThisSession
        : retryQueue.length > 0
          ? retryQueue
          : atDifficulty;

    return weightedQuestion(
      pool,
      withProgress,
      requestedDifficulty,
      previousTopic,
      previousResult,
    );
  }

  return null;
}

export function calculateTrainerStats(
  results: TrainerQuestionResult[]
): TrainerSessionStats {
  const correct = results.filter(
    (result) => result.result === "correct"
  ).length;

  const incorrect = results.filter(
    (result) => result.result === "incorrect"
  ).length;

  const giveUps = results.filter(
    (result) => result.result === "give-up"
  ).length;

  const questionsAnswered = results.length;

  const accuracy =
    questionsAnswered > 0
      ? Math.round(
          (100 * correct) / questionsAnswered
        )
      : 0;

  return {
    questionsAnswered,
    correct,
    incorrect,
    giveUps,
    accuracy,
  };
}
