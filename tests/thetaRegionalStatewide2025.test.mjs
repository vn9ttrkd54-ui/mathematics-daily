import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { thetaQuestions } from "../data/questions/theta.ts";

const sets = [
  ["2025 January Regional", "CBCDBDAAAADBCDBAABDCDBDCAECDEB"],
  ["2025 February Regional", "CBBACBABACBCDABECCBCCCBDECAADE"],
  ["2025 February King Statewide", "DBADBBBCCEEDCBDAAECDCB-DCDDBDE"],
  ["2025 March Regional", "CABDEADBBABBCDDDCDCAACACBEDCDD"],
  ["2025 March NSU Statewide", "DACECDCECDACDBDBDDCECAEADAADBC"],
];
const retained = thetaQuestions.filter(q => sets.some(([name]) => name === q.source?.competition)
  && q.source?.event === "Algebra 2 Individual");
const old = thetaQuestions.filter(q => q.id < 30450);
const topics = new Set(old.map(q => q.topic));
const methods = new Set(old.flatMap(q => q.methods));
const find = (set, n) => retained.find(q => q.source.competition === sets[set][0] && q.source.questionNumber === n);

test("149 retained problems match the five corrected individual keys and existing label vocabulary", () => {
  assert.equal(retained.length, 149);
  assert.deepEqual(retained.map(q => q.number), Array.from({length: 149}, (_, i) => i + 450));
  for (const [index, [, key]] of sets.entries()) {
    for (const [offset, letter] of [...key].entries()) {
      const q = find(index, offset + 1);
      if (letter === "-") {
        assert.equal(q, undefined);
        continue;
      }
      assert.equal(q.answer, letter, q.id);
      assert.equal(q.id, 30000 + q.number);
      assert.equal(q.choices.length, 5);
      assert.equal(q.division, "Theta");
      assert.ok(topics.has(q.topic), q.topic);
      assert.ok(q.methods.every(tag => methods.has(tag)), q.methods.join(", "));
      assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
    }
  }
});

test("all new formulas parse in stems, choices and solutions", () => {
  for (const q of retained) {
    for (const text of [q.question, ...q.choices, q.solution]) {
      const plain = text.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_, inline, display) => {
        assert.doesNotThrow(() => katex.renderToString(inline ?? display, {
          throwOnError: true, strict: "error", trust: false, displayMode: display !== undefined,
        }), String(q.id));
        return "";
      });
      assert.doesNotMatch(plain, /\\[()[\]]|\\[a-zA-Z]+|\uFFFD|~/);
    }
  }
});

test("annual comparisons, positive divisors, and the corrected Sudoku question each have one answer", () => {
  const first = Array.from({length: 10}, (_, i) => i)
    .find(t => 150000 * 2 ** (t / 4) > 600000 * 2 ** (-t / 10));
  assert.equal(Number(find(1, 15).choices[1]), 2020 + first);
  const divisors = Array.from({length: 2500}, (_, i) => i + 1).filter(n => 2500 % n === 0);
  assert.equal(Number(find(2, 12).choices[3]), divisors.length);
  const cells = Array.from({length: 81}, (_, i) => [Math.floor(i / 9), i % 9]);
  const conflict = ([r,c], [s,t]) => r === s || c === t
    || (Math.floor(r/3) === Math.floor(s/3) && Math.floor(c/3) === Math.floor(t/3));
  const legal = cells.filter(cell => !conflict([3,1], cell));
  assert.equal(80 - legal.length, 20);
  assert.ok(!find(2, 18).choices.includes("20"));
  assert.deepEqual([[2,3],[1,7],[5,4],[7,3]].map(candidate =>
    legal.filter(cell => !conflict(candidate, cell)).length), [41,41,45,41]);
});

test("King illustrations accompany the correct prompts and only the triangle is solution-only", () => {
  const image = find(2,1).illustration.src;
  assert.ok([2,3,4].every(n => find(2,n).illustration.src === image));
  assert.ok([18,19,22].every(n => find(2,n).illustration?.alt));
  assert.equal(find(2,14).illustration, undefined);
  assert.match(find(2,14).solution, /\[\[solution-diagram:theta-2025-king-14\]\]/);
});
