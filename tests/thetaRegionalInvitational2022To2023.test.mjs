import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { thetaQuestions } from "../data/questions/theta.ts";
import { encodeQuestionSequence, decodeQuestionSequence, questionBankNavigation } from "../lib/questionBankListing.ts";

// In original problem order, from the eight individual answer sheets.
const keys = {
  "2023 January Regional": "DACCABBCCADACDEABDBDEBBECDCDCC",
  "2023 February Regional": "DDCBBEBCCEDBDDABDADDAACABDCEBB",
  "2023 February NSU Statewide": "CADBABDABCACBACBAEBBDBADEACABD",
  "2023 March Regional": "CCECBDDACBCCAADBCADDBCBCBBEBAC",
  "2022 January Invitational": "ECBCAAADCCADAEDCDBCCDDACDDCBAB",
  "2022 February Regional": "DAABADBCADEACADDBDDBBACCBBDACD",
  "2022 February AHS-PB Invitational": "DDACBABDCDCABABEACEACACBEACDBA",
  "2022 March Regional": "CBCBADCBCCEBBADADCBDCDEDAACAAA",
};
const earlier = thetaQuestions.filter(q => q.id < 30779);
const topics = new Set(earlier.map(q => q.topic));
const methods = new Set(earlier.flatMap(q => q.methods));
const batch = thetaQuestions.filter(q => Object.hasOwn(keys, q.source?.competition));
const find = (paper, n) => batch.find(q => q.source.competition === paper && q.source.questionNumber === n);
const chosen = q => q.choices["ABCDE".indexOf(q.answer)];

test("the eight 2022–23 Theta papers preserve original numbers, keys and established labels", () => {
  assert.equal(batch.length, 240);
  let next = 30779;
  for (const [paper, key] of Object.entries(keys)) {
    assert.equal(key.length, 30);
    for (const [i, answer] of [...key].entries()) {
      const q = find(paper, i + 1);
      assert.ok(q, paper + " #" + (i + 1));
      assert.equal(q.id, next++);
      assert.equal(q.number, q.id - 30000);
      assert.equal(q.source.event, "Algebra 2 Individual");
      assert.equal(q.division, "Theta");
      assert.equal(q.answer, answer, paper + " #" + (i + 1));
      assert.equal(q.choices.length, 5);
      assert.equal(q.choices[4], "NOTA");
      assert.ok(q.choices.every(c => c.trim().length > 0));
      assert.ok(topics.has(q.topic), q.topic);
      for (const method of q.methods) assert.ok(methods.has(method), method);
      assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
      assert.doesNotMatch([q.question, ...q.choices, q.solution].join(" "), /¶|�|(?<!\\)\$|TODO/);
      assert.ok(q.solution.trim().length > 200, String(q.id));
      if (!q.illustration) assert.ok(q.solution.includes("\\("), String(q.id));
    }
  }
});

test("Theta navigation preserves the gap in earlier IDs and crosses the four-digit boundary", () => {
  const ids = thetaQuestions.map(q => q.id);
  const sequence = encodeQuestionSequence(ids);
  assert.deepEqual(decodeQuestionSequence(sequence, ids), ids);
  assert.equal(questionBankNavigation(30778, ids, sequence).nextId, 30779);
  assert.equal(questionBankNavigation(31000, ids, sequence).previousId, 30999);
  assert.equal(questionBankNavigation(31017, ids, sequence).nextId, 31018);
});

test("the revised NSU conditions and corrected explanations give the keyed answers", () => {
  const nsu = n => find("2023 February NSU Statewide", n);
  assert.match(nsu(15).question, /0<x<z<y/);
  for (const [x, y] of [[1, 3], [3, 12], [7, 8]]) {
    const z = (x + y) / 2;
    assert.equal(x / (x - z) + z / (y - z), 1);
  }
  assert.equal(chosen(nsu(15)), "\\(1\\)");
  const solutions = [];
  for (let x = 1; x <= 13; x++) {
    for (let y = 1; x * y <= 13; y++) {
      if (x ** y + y ** x === 145) solutions.push([x, y]);
    }
  }
  assert.deepEqual(solutions, [[3, 4], [4, 3]]);
  assert.equal(chosen(nsu(13)), "\\(2\\)");
  for (const n of [-5, 5]) {
    assert.equal((n - 1) * n * (n + 1), 8 * 3 * n);
    assert.equal((n - 1) ** 2 + n ** 2 + (n + 1) ** 2, 77);
  }
  assert.equal(chosen(nsu(27)), "\\(77\\)");
});

test("February Regional corrections distinguish rational solutions and equivalent choices", () => {
  const q = find("2023 February Regional", 28);
  const f = x => 2 * x - 1 + (x - 1) * (x - 2) * (x - 3) * (x - 4);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(f), [23, 1, 3, 5, 7, 33]);
  assert.match(q.question, /rational/);
  assert.equal(chosen(q), "NOTA");
  const triangle = find("2022 February Regional", 18);
  const squared = triangle.choices.slice(0, 4).map(choice => {
    const [, k, n] = choice.match(/(\d+)\\sqrt\{(\d+)\}/);
    return Number(k) ** 2 * Number(n);
  });
  assert.equal(new Set(squared).size, 4);
  assert.equal(squared["ABCD".indexOf(triangle.answer)], 26 * 34 * 40);
});

test("only the cone appears before revealing a solution", () => {
  const cone = find("2023 February Regional", 25);
  assert.deepEqual(batch.filter(q => q.illustration), [cone]);
  assert.equal(cone.illustration.src, "/questions/theta-2023-feb-25.svg");
  const renderer = readFileSync(new URL("../components/math/MathText.tsx", import.meta.url), "utf8");
  const pictures = batch.filter(q => q.solution.includes("[[solution-diagram:"));
  assert.deepEqual(pictures.map(q => q.id), [30804, 30807, 30819]);
  for (const q of pictures) {
    const [, marker, name] = q.solution.match(/(\[\[solution-diagram:([\w-]+)\]\])/);
    assert.ok(renderer.includes(marker));
    assert.ok(renderer.includes("/questions/" + name + "-solution.svg"));
  }
});
