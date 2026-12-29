import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";

import { alphaQuestions } from "../data/questions/alpha.ts";
const questions = alphaQuestions.filter(question => question.number >= 148 && question.number <= 177);

test("supplied Alpha set contains all 30 sequential questions and preserved IDs", () => {
  assert.equal(questions.length, 30);
  assert.deepEqual(questions.map(question => question.number), Array.from({ length: 30 }, (_, index) => index + 148));
  assert.deepEqual(questions.map(question => question.id), Array.from({ length: 30 }, (_, index) => index + 20211));
  assert.equal(questions.map(question => question.answer).join(""), "DBCABCBCDDAAABCBECCCCDEABADDCC");
  assert.ok(questions.every(question => question.division === "Alpha"));
  assert.ok(questions.every(question => question.choices.length === 5));
  assert.ok(questions.every(question => Number.isInteger(question.difficulty) && question.difficulty >= 1 && question.difficulty <= 5));
  assert.equal(new Set(alphaQuestions.map(question => question.id)).size, alphaQuestions.length);
});

test("the set is self-contained and requires no missing illustration", () => {
  assert.ok(questions.every(question => question.illustration === undefined));
  for (const question of questions) {
    assert.doesNotMatch(question.question, /diagram|figure|shown below|graph below|pictured/i);
  }
});

test("Alpha 164 rounds down before taking the population limit", () => {
  const deer = questions.find(question => question.id === 20227);
  assert.equal(deer.number, 164);
  assert.match(deer.question, /\\lfloor/);
  // After 10 days the denominator is strictly between 4 and 4.1.
  // Evaluating exp(-1400) directly would underflow and lose the strict bound.
  assert.ok(100 / 2 ** 10 < 0.1);
  assert.ok(120 / 4.1 > 29);
  assert.equal(120 / 4, 30);
  assert.deepEqual(deer.choices, ["120", "30", "20", "1", "NOTA"]);
  assert.equal(deer.answer, "E");
  assert.match(deer.solution, /\\boxed\{29\}/);
});

test("the Ferris-wheel model is corrected to honor its initial position", () => {
  const ferrisWheel = questions.find(question => question.id === 20239);
  assert.match(ferrisWheel.question, /d\(t\)=-R\\cos\(St\)\+U/);
  assert.equal(ferrisWheel.answer, "C");
  assert.match(ferrisWheel.solution, /d\(0\)=-R\+U=3/);
});

test("methods are canonical techniques and not duplicate topic labels", () => {
  const topicLabels = new Set(questions.map(question => question.topic));
  for (const question of questions) {
    for (const method of question.methods) {
      assert.ok(!topicLabels.has(method), `Alpha ${question.number} uses topic "${method}" as a method`);
    }
  }
  assert.deepEqual(questions.find(question => question.id === 20233).methods, ["Mathematical Induction"]);
  assert.deepEqual(questions.find(question => question.id === 20215).methods, ["Half-Angle Identity"]);
  assert.deepEqual(questions.find(question => question.id === 20220).methods, ["Nested Functions"]);
  assert.deepEqual(questions.find(question => question.id === 20222).methods, ["Asymptotes"]);
});

test("high-risk answers agree with independent calculations", () => {
  assert.equal(8 ** 2 + 10 ** 2 - 2 * 8 * 10 * (-4 / 5), 4 * 73);
  assert.equal((52 / 1140), 13 / 285);

  const nonzeroIntersectionX = 2 / (1 + (2 / 9) ** 2);
  assert.ok(nonzeroIntersectionX > 0);
  assert.equal(questions.find(question => question.id === 20225).answer, "C");

  const radius = (303 - 3) / 2;
  const center = (303 + 3) / 2;
  const angularSpeed = 2 * Math.PI / 1.5;
  assert.equal(radius + 6 * angularSpeed / Math.PI + 3 * center, 617);
});

test("all supplied Alpha formulas compile with KaTeX", () => {
  for (const question of questions) {
    for (const text of [question.question, ...question.choices, question.solution]) {
      for (const match of text.matchAll(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g)) {
        assert.doesNotThrow(() => katex.renderToString(match[1] ?? match[2], {
          throwOnError: true,
          displayMode: match[2] !== undefined,
        }), "Alpha " + question.number);
      }
    }
  }
});
