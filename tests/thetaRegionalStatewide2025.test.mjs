import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { thetaQuestions } from "../data/questions/theta.ts";

const sets = [
  ["2025 January Regional", "CBCDBDAAAADBCDBAABDCDBDCAECDEB"],
  ["2025 February Regional", "CBBACBABACBCDABECCBCCCBDECAADE"],
  ["2025 February King Statewide", "DBADBBBCCEEDCBDAAECDCBBDCDDBDE"],
  ["2025 March Regional", "CABDEADBBABBCDDDCDCAACACBEDCDD"],
  ["2025 March NSU Statewide", "DACECDCECDACDBDBDDCECAEADAADBC"],
];
const retained = thetaQuestions.filter(q => sets.some(([name]) => name === q.source?.competition)
  && q.source?.event === "Algebra 2 Individual");
const old = thetaQuestions.filter(q => q.id < 30450);
const topics = new Set(old.map(q => q.topic));
const methods = new Set(old.flatMap(q => q.methods));
const find = (set, n) => retained.find(q => q.source.competition === sets[set][0] && q.source.questionNumber === n);

test("150 problems match the five reviewed practice keys and existing label vocabulary", () => {
  assert.equal(retained.length, 150);
  assert.deepEqual(retained.map(q => q.number), Array.from({length: 150}, (_, i) => i + 450));
  for (const [index, [, key]] of sets.entries()) {
    for (const [offset, letter] of [...key].entries()) {
      const q = find(index, offset + 1);
      const indexInBank = 450 + index * 30 + offset;
      // The repaired King #23 is appended without shifting any subsequent ID.
      const existingNumber = indexInBank > 532 ? indexInBank - 1 : indexInBank;
      assert.equal(q.number, indexInBank === 532 ? 599 : existingNumber);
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

test("January disputes count positive palindromes, a double root and genuine crossings", () => {
  const selected = n => {
    const q = find(0, n);
    return Number(q.choices[q.answer.charCodeAt(0) - 65]);
  };
  const palindromes = Array.from({length: 100}, (_, i) => String(i + 1))
    .filter(s => s === [...s].reverse().join("")).slice(0, 11);
  assert.equal(selected(11), palindromes.reduce((total, s) => total + Number(s), 0));
  // f(1) = 0 and nonnegativity force a double root at 1.
  assert.equal(selected(12), 3 * ((5 - 1) / (3 - 1)) ** 2);
  const y = x => {
    const p = x*x - 7*x + 9;
    return p**3 - x*x*p;
  };
  const roots = [(7 - Math.sqrt(13))/2, (7 + Math.sqrt(13))/2, 4 - Math.sqrt(7), 4 + Math.sqrt(7), 3];
  assert.ok(roots.every(x => Math.abs(y(x)) < 1e-8));
  assert.equal(selected(15), roots.filter(x => y(x - 0.01) * y(x + 0.01) < 0).length);
  assert.equal(find(0, 15).answer, "B");
});

test("annual comparisons, positive divisors, and the corrected Sudoku question each have one answer", () => {
  const first = Array.from({length: 10}, (_, i) => i)
    .find(t => 150000 * 2 ** (t / 4) > 600000 * 2 ** (-t / 10));
  assert.equal(Number(find(1, 15).choices[1]), 2020 + first);
  assert.match(find(1, 15).question, /January 1 of each year/);
  assert.match(find(2, 12).question, /positive integer factors/);
  assert.match(find(2, 18).question, /cannot have a 9/);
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

test("King #23 uses a fixed input and the worked slope, preserving the later paper numbers", () => {
  const q = find(2, 23);
  assert.equal(q.id, 30599);
  assert.match(q.question, /fixed real number/);
  const slope = (-7 - 1) / 4;
  assert.equal(q.choices[q.answer.charCodeAt(0) - 65], "\\(" + (1 + 10 * slope) + "\\)");
  assert.equal(find(2, 24).id, 30532);
  assert.equal(find(4, 30).id, 30598);
});

test("NSU #17 checks all four Fermat numbers and #20 allows different matrix orders", () => {
  const values = [1,2,3,4].map(x => 2**(2**x) + 1);
  for (const n of values) {
    for (let i = 2; i*i <= n; i++) assert.notEqual(n % i, 0);
  }
  const question = find(4, 17);
  assert.equal(Number(question.choices[question.answer.charCodeAt(0) - 65]), values.length);
  const matrix = find(4, 20);
  assert.match(matrix.question, /every positive integer/);
  assert.equal(matrix.answer, "E");
});
