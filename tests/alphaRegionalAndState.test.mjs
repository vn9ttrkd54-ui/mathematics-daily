import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import katex from "katex";
import { alphaQuestions } from "../data/questions/alpha.ts";

// Practice keys in source order, including the corrected and reinstated items.
// The January Regional was supplied without solutions.
const keys = new Map([
  ["2024 January Regional", "CABEBBCDECDCDCDDABCBABCBBCDADC"],
  ["2024 January Invitational", "DACBDECECDCCAABBCDCBADACABCCDE"],
  ["2024 February King Statewide", "CBBEBDABDACCDAACBBADDBBDDEDCAB"],
  ["2024 March Regional", "BCADCBADCBDACABADACBCDBACDABCB"],
  ["2024 March NSU Statewide", "CBBDECBDBCCADABDECCCDADCCBCBCA"],
  ["2023 FAMAT State Convention", "EBAABBEDDCBDACCDCAACACBDCADEBD"],
  ["2024 FAMAT State Convention", "DBCEDCDDCDDEADCACEDACCAABCCCAB"],
  ["2025 FAMAT State Convention", "BBCCBCDBECCDBCAAAACCDCCBDBEDCA"],
]);
const papers = alphaQuestions.filter(q => keys.has(q.source?.competition) && q.source.event.endsWith("Individual"));
const get = (name, n) => papers.find(q => q.source.competition === name && q.source.questionNumber === n);
const king = n => get("2024 February King Statewide", n);
const invitational = n => get("2024 January Invitational", n);
const selected = q => q.choices["ABCDE".indexOf(q.answer)];

test("eight Alpha papers keep their original numbers and reviewed practice keys", () => {
  assert.equal(papers.length, 240);
  for (const [name, key] of keys) {
    const group = papers.filter(q => q.source.competition === name);
    assert.deepEqual(group.map(q => q.source.questionNumber), Array.from({length: 30}, (_, i) => i+1));
    assert.equal(group.map(q => q.answer).join(""), key, name);
    for (const q of group) {
      assert.equal(q.source.event, name.endsWith("Convention") ? "Alpha Individual" : "Precalculus Individual");
      assert.equal(q.choices.length, 5);
      assert.equal(q.choices[4], "NOTA");
    }
  }
});

test("every new formula renders and labels use existing Alpha vocabulary", () => {
  const earlier = alphaQuestions.filter(q => q.id < 20571);
  const topics = new Set(earlier.map(q => q.topic));
  const methods = new Set(earlier.flatMap(q => q.methods));
  const math = /\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g;
  for (const q of papers) {
    assert.ok(topics.has(q.topic), q.topic);
    assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
    assert.equal(new Set(q.methods).size, q.methods.length);
    for (const method of q.methods) assert.ok(methods.has(method), method);
    for (const value of [q.question, ...q.choices, q.solution]) {
      assert.doesNotMatch(value.replace(math, ""), /\\|\$/, String(q.id));
      for (const match of value.matchAll(math)) {
        katex.renderToString(match[1] ?? match[2], { strict: "error", throwOnError: true });
      }
    }
  }
});

test("January errata cover all eight items and preserve the intended geometry", () => {
  assert.equal([6,8,9,10,12,17,18,21].map(n => invitational(n).answer).join(""), "EECDCCDA");
  assert.ok(invitational(9).question.includes("|z-3+2i|=4"));
  assert.ok(invitational(18).question.includes("-7=0"));
  assert.ok(invitational(21).question.includes("relatively prime positive integers"));
  assert.equal(4**8 - 2*3**8 + 2**8, 52670);
  assert.ok(invitational(24).solution.includes("52670"));
  // Count ordered rolls independently of the stars-and-bars solution.
  let counts = [1];
  for (let die = 0; die < 5; die++) {
    const next = Array(counts.length + 6).fill(0);
    counts.forEach((count, sum) => {
      for (let face = 1; face <= 6; face++) next[sum+face] += count;
    });
    counts = next;
  }
  assert.equal(counts[10], 126);
  assert.equal(counts.slice(0, 11).reduce((a,b) => a+b), 252);
  assert.equal(counts.slice(0, 13).reduce((a,b) => a+b), 762);
});

test("King corrections give a single answer to both withdrawn and all three disputed questions", () => {
  assert.match(king(7).question, /identically equal/);
  assert.ok(selected(king(7)).includes(String.raw`\frac{1-x^2}x`));
  assert.ok(king(11).question.includes("-32i"));
  const exceptions = king(11).choices.slice(0, 4).filter(c => (5*Number(c.match(/\d{2,3}/)[0])) % 360 !== 270);
  assert.deepEqual(exceptions, [selected(king(11))]);
  assert.ok(king(14).question.includes("-11"));
  for (const sine of [3/5, 1/2]) assert.ok(Math.abs(10*sine**2 - 11*sine + 3) < 1e-10);
  assert.equal(king(14).answer, "A");
  assert.equal(king(26).answer, "E");
  assert.ok(king(26).solution.includes("(0,11)"));
  assert.ok(king(29).question.includes("TU>RS"));
  assert.ok(selected(king(29)).includes("30+12"));
});

test("shared source figures are reused and solution figures are registered only in solutions", () => {
  const source = readFileSync(new URL("../components/math/MathText.tsx", import.meta.url), "utf8");
  const figures = new Set();
  const solutions = new Set();
  for (const q of papers) {
    if (q.illustration) figures.add(q.illustration.src);
    assert.doesNotMatch(q.question, /solution-diagram/);
    for (const [marker, name] of q.solution.matchAll(/\[\[solution-diagram:([\w-]+)\]\]/g)) {
      assert.ok(source.includes(marker));
      assert.ok(source.includes("/questions/" + name + "-solution.svg"));
      solutions.add(name);
    }
  }
  assert.equal(figures.size, 8);
  assert.equal(solutions.size, 10);
  const jan = n => get("2024 January Regional", n);
  assert.equal(jan(19).illustration.src, jan(20).illustration.src);
  for (const n of [19,20,21]) assert.ok(get("2024 March Regional", n).solution.includes("alpha-2024-mar-19-21"));
});
