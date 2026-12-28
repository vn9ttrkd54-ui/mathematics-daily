import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { alphaQuestions } from "../data/questions/alpha.ts";
import { muQuestions } from "../data/questions/mu.ts";
import { thetaQuestions } from "../data/questions/theta.ts";

const papers = new Map([
  ["2025 January Regional", "AACDDBBBAECCBADAACBEADBBABCDDB"],
  ["2025 February Regional", "BCDCADADDCCBDDABBACADBCCACBABB"],
  ["2025 March Regional", "ABCCBBDDBCAADDBDCECBCDCDAEDBBD"],
  ["2025 February King Statewide", "BADCCBDBAACADABCDABDDBCCBADDBC"],
  ["2025 Chiles Statewide", "BDCCBABCACBBBBDADAABBCCEDADDBA"],
  ["2025 March NSU Statewide", "DDBEACCBBC" + "DCCBEBBACC" + "CBAABCDCBD"],
]);
const imported = alphaQuestions.filter(q => papers.has(q.source?.competition));

test("the 2025 Precalculus papers retain the reviewed practice keys and original numbers", () => {
  assert.equal(imported.length, 180);
  for (const [competition, key] of papers) {
    assert.equal(key.length, 30);
    const questions = imported.filter(q => q.source.competition === competition);
    assert.equal(questions.length, 30);
    const prior = questions.filter(q => q.id <= 20535);
    const restored = questions.filter(q => q.id >= 20536 && q.id <= 20540);
    // Restored originals are appended, so earlier questions keep their numbers.
    const restoredNumbers = new Set(restored.map(q => q.source.questionNumber));
    if (prior.length) assert.deepEqual(prior.map(q => q.source.questionNumber),
      Array.from({length: 30}, (_, i) => i + 1).filter(n => !restoredNumbers.has(n)));
    const byNumber = new Map(questions.map(q => [q.source.questionNumber, q]));
    for (const [index, answer] of [...key].entries()) {
      const q = byNumber.get(index + 1);
      assert.equal(q.answer, answer, competition + " #" + (index + 1));
      assert.equal(q.source.event, "Precalculus Individual");
      assert.equal(q.choices.length, 5);
    }
  }
});

test("all new labels belong to the existing bank and every formula renders", () => {
  const previous = [...alphaQuestions.filter(q => q.id < 20391), ...muQuestions, ...thetaQuestions];
  const topics = new Set(previous.map(q => q.topic));
  const methods = new Set(previous.flatMap(q => q.methods));
  const math = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
  for (const q of imported) {
    assert.ok(topics.has(q.topic), q.topic);
    assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
    for (const method of q.methods) assert.ok(methods.has(method), method);
    assert.equal(new Set(q.methods).size, q.methods.length);
    for (const text of [q.question, ...q.choices, q.solution]) {
      assert.doesNotMatch(text.replace(math, ""), /\\/, "unpaired delimiter in " + q.id);
      for (const match of text.matchAll(math)) {
        katex.renderToString(match[1] ?? match[2], { strict: "error", throwOnError: true });
      }
    }
  }
});

test("the disputed counts and King angle sum agree with direct enumeration", () => {
  let integerPowers = 0;
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) {
      if (a !== b && (6 * a) % b === 0) integerPowers++;
    }
  }
  const jan = imported.filter(q => q.source.competition === "2025 January Regional");
  assert.equal(integerPowers, 22);
  assert.match(jan.find(q => q.source.questionNumber === 20).solution, /22/);
  const grid = Array.from({ length: 48 }, (_, i) => Math.PI * i / 24);
  const firstEquation = grid.filter(x => Math.abs(Math.sin(4 * x) ** 2 - .75) < 1e-9);
  assert.equal(firstEquation.length, 16);
  assert.match(jan.find(q => q.source.questionNumber === 21).solution, /16/);
  const kingRoots = grid.filter(x => Math.abs((2 * Math.sin(x) ** 2 - Math.sin(x) + 1) ** Math.cos(x) - 1) < 1e-9);
  assert.equal(kingRoots.length, 6);
  assert.ok(Math.abs(kingRoots.reduce((sum, x) => sum + x, 0) - 4 * Math.PI) < 1e-9);
});

test("the shared March graph and solution-only illustrations reach the intended entries", () => {
  const march = imported.filter(q => q.source.competition === "2025 March Regional");
  for (const n of [22, 23, 24]) {
    assert.equal(march.find(q => q.source.questionNumber === n).illustration.src,
      "/questions/alpha-2025-mar-22-24.svg");
  }
  assert.match(march.find(q => q.source.questionNumber === 23).question, /continuity from within the domain/);
  assert.equal(new Set(imported.flatMap(q => q.illustration ? [q.illustration.src] : [])).size, 7);
  const solutionMarkers = imported.flatMap(q => [...q.solution.matchAll(/\[\[solution-diagram:(alpha-2025-[\w-]+)\]\]/g)].map(m => m[1]));
  assert.deepEqual(solutionMarkers.sort(), ["alpha-2025-feb-3", "alpha-2025-feb-5", "alpha-2025-feb-8", "alpha-2025-king-17", "alpha-2025-mar-30"]);
});

const item = (paper, number) => imported.find(q =>
  q.source.competition === paper && q.source.questionNumber === number);
const nsu = number => item("2025 March NSU Statewide", number);
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + " != " + b);
const selected = q => q.choices["ABCDE".indexOf(q.answer)];

test("the five restored problems use new IDs and resolve the specific reasons for exclusion", () => {
  const jan8 = item("2025 January Regional", 8);
  const jan16 = item("2025 January Regional", 16);
  const mar10 = item("2025 March Regional", 10);
  const mar15 = item("2025 March Regional", 15);
  const king12 = item("2025 February King Statewide", 12);
  assert.deepEqual([jan8, jan16, mar10, mar15, king12].map(q => q.id),
    [20536, 20537, 20538, 20539, 20540]);
  assert.match(jan8.question, /\\gcd\(a,b,c\)=1/);
  near(Math.sin(Math.acos(7 / 9) / 4) ** 2, (3 - 2 * Math.SQRT2) / 6);
  assert.equal(selected(jan8), "\\(11\\)");
  assert.match(jan16.question, /vertex/);
  const a = 2 * Math.SQRT2;
  near(4 * a * a / 2, 16);
  assert.equal(selected(jan16), "\\(y=-2\\sqrt2\\)");
  assert.ok(mar10.question.includes("[0,\\frac\\pi2)\\cup[\\pi,\\frac{3\\pi}2)"));
  assert.ok(selected(mar10).includes("2\\tan t"));
  for (const x of [-10, -3, -2, 2, 3, 10]) {
    const t = (x < 0 ? Math.PI : 0) + Math.acos(2 / Math.abs(x));
    near(2 / Math.cos(t), x);
    near(2 * Math.tan(t), Math.sqrt(x * x - 4));
  }
  assert.ok(mar15.question.includes("\\sum_{k=1}^n a_k"));
  assert.equal(selected(mar15), "\\(7\\)");
  let sum = 0;
  for (let n = 1; n <= 15; n++) {
    sum += 21 / 4 ** n;
    assert.ok(sum < 7);
    near(7 - sum, 7 / 4 ** n);
  }
  assert.match(king12.question, /angle \\\(R\\\) is acute/);
  near(4 ** 2 + 10 ** 2 - 80 * Math.cos(Math.asin(.8)), 68);
  assert.equal(selected(king12), "\\(2\\sqrt{17}\\)");
});

test("NSU distinguishes open endpoints, integer powers and dependent columns", () => {
  assert.equal(selected(nsu(2)), "\\((-\\frac65,-1)\\)");
  for (let k = -300; k <= 300; k++) {
    // Scale both roots by 100 so the excluded root at a = -6/5 is exactly -200.
    const offset = Math.sqrt(k ** 2 - 100 * k - 20000);
    assert.equal(offset > 0 && k - offset > -200 && k + offset < 100, k > -120 && k < -100);
  }
  let term = Math.cbrt(3);
  for (let index = 1; index <= 3; index++) {
    assert.ok(Math.abs(term - Math.round(term)) > 1e-6);
    term **= Math.cbrt(3);
  }
  near(term, 3);
  assert.equal(selected(nsu(13)), "\\(4\\)");
  assert.equal(selected(nsu(22)), "\\(0\\)");
  for (const [a, b] of [[0, 1], [-3, 2], [4, 4], [10, 0], [7, -19]]) {
    const left = a * a - 10 * b, mid = b * b - 10 * a, right = 100 - a * b;
    assert.equal(b * right - 10 * mid - a * (right - mid) + left * (10 - b), 0);
  }
});

test("NSU has one eigenvector answer, an explicit rounding rule, and a first polar crossing", () => {
  // The original A was also true for distinct eigenvalues. A zero eigenvalue
  // now supplies a counterexample to the replacement A, as shown in the solution.
  assert.equal(nsu(26).choices[0], "\\(\\lambda_1u\\ne\\mathbf0\\)");
  assert.match(selected(nsu(26)), /c=d=0/);
  assert.match(nsu(27).question, /nearest hundredth/);
  let split = 1;
  for (let k = 1; k <= 50; k++) split *= (2 * k - 1) / (2 * k);
  assert.equal(selected(nsu(27)), "\\(" + split.toFixed(2) + "\\)");
  assert.match(nsu(28).question, /least value/);
  assert.equal(selected(nsu(28)), "\\(2\\pi\\)");
  for (const n of [1, 2, 3]) {
    const t = n * 2 * Math.PI;
    near(t * Math.cos(2 * t), t);
    near(t * Math.sin(t), 0);
  }
});
