import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { alphaQuestions } from "../data/questions/alpha.ts";

const papers = [
  ["2023 January Regional", "CBABBADBBACCDBAADCBDACDCECDADC"],
  ["2023 February Regional", "BCACCAABACBCAABBBADDDCDBEACEBB"],
  ["2023 February NSU Statewide", "CABBBCCEBABBDCCAACEBBBBDBBDBBA"],
  ["2023 March Regional", "EBCBDBCDADEACCCADCBDAADABCBABE"],
  ["2023 March Buchholz Statewide", "CCEADAACBACBDECDDCECAABBBCAEDE"],
];
const previous = alphaQuestions.slice(0, 897);
const topics = new Set(previous.map(q => q.topic));
const methods = new Set(previous.flatMap(q => q.methods));
const imported = alphaQuestions.slice(897, 1047);
const correct = q => q.choices["ABCDE".indexOf(q.answer)];
const regional = n => imported[90 + n - 1];

for (const [index, [competition, key]] of papers.entries()) {
  test(competition + " retains all 30 reviewed Alpha individual questions in source order", () => {
    const questions = imported.filter(q => q.source.competition === competition);
    assert.equal(questions.length, 30);
    assert.equal(questions.map(q => q.answer).join(""), key);
    for (const [i, q] of questions.entries()) {
      assert.equal(q.number, 898 + index * 30 + i);
      assert.equal(q.id, 20961 + index * 30 + i);
      assert.equal(q.division, "Alpha");
      assert.deepEqual(q.source, {competition, event: "Precalculus Individual", questionNumber: i + 1});
      assert.equal(q.choices.length, 5);
      assert.equal(new Set(q.choices).size, 5);
      assert.equal(q.choices[4], "NOTA");
      assert.ok(topics.has(q.topic), q.topic);
      assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
      for (const m of q.methods) assert.ok(methods.has(m), m);
      assert.equal(new Set(q.methods).size, q.methods.length);
      assert.doesNotMatch([q.question, ...q.choices, q.solution].join(" "), /¶|�|\(cid:\d+\)|TODO/);
      assert.ok(q.solution.trim().length > 190, q.id);
    }
  });
}

test("March #15 includes a negative base with a negative even exponent", () => {
  const candidates = [-1, 7, 2, 5, 3, 4];
  const zeros = candidates.filter(x => (x*x - 7*x + 11) ** (x*x - 6*x - 7) === 1);
  assert.deepEqual(zeros, [-1, 7, 2, 5, 3]);
  assert.equal(correct(regional(15)), "\\(" + zeros.reduce((s,x) => s+x, 0) + "\\)");
});

test("March #16 agrees with all 512 binary matrices", () => {
  let minimum = Infinity;
  for (let mask = 0; mask < 512; mask++) {
    const [a,b,c,d,e,f,g,h,i] = Array.from({length: 9}, (_, k) => (mask >> k) & 1);
    minimum = Math.min(minimum, a*(e*i-f*h) - b*(d*i-f*g) + c*(d*h-e*g));
  }
  assert.equal(minimum, -2);
  assert.equal(correct(regional(16)), "\\(" + minimum + "\\)");
});

test("March #29 counts circular orders up to both rotation and reflection", () => {
  const missing = [];
  function visit(order, rest) {
    if (rest.length) {
      for (const n of rest) visit([...order, n], rest.filter(x => x !== n));
      return;
    }
    // Starting at 1 fixes rotation. Ordering its neighbors fixes reflection.
    if (order[1] > order[4]) return;
    const sums = new Set();
    for (let i = 0; i < 5; i++) {
      let sum = 0;
      for (let j = 0; j < 5; j++) {
        sum += order[(i+j)%5];
        sums.add(sum);
      }
    }
    if (sums.size !== 15) missing.push(order);
  }
  visit([1], [2,3,4,5]);
  assert.deepEqual(missing, [[1,2,5,3,4], [1,3,2,4,5]]);
  assert.equal(correct(regional(29)), "\\(" + missing.length + "\\)");
});

test("March #30 specifies the two-sided convention at a domain endpoint", () => {
  assert.match(regional(30).question, /both one-sided limits/);
  assert.equal(correct(regional(30)), "NOTA");
  assert.match(regional(30).solution, /within the domain/);
});

test("all 2023 regular-season Alpha figures have credits, dimensions and accessible descriptions", () => {
  const renderer = readFileSync(new URL("../components/math/MathText.tsx", import.meta.url), "utf8");
  const audit = JSON.parse(readFileSync(new URL("../docs/question-source-credit-audit.json", import.meta.url)));
  const files = new Set();
  for (const [competition] of papers) {
    const group = audit.subsequentImports.find(g => g.division === "Alpha" && g.competition === competition);
    const used = new Set();
    for (const q of imported.filter(q => q.source.competition === competition)) {
      assert.ok(!q.question.includes("[[solution-diagram:"));
      if (q.illustration) {
        const {src, width, height, alt} = q.illustration;
        assert.ok(width > 0 && height > 0 && alt.trim().length > 0);
        assert.ok(!src.endsWith("-solution.svg"));
        used.add(src.split("/").pop());
      }
      for (const [token, name] of q.solution.matchAll(/\[\[solution-diagram:([\w-]+)\]\]/g)) {
        const file = name + "-solution.svg";
        assert.ok(renderer.includes(token) && renderer.includes("/questions/" + file));
        used.add(file);
      }
    }
    assert.deepEqual(used, new Set(group.svgs));
    for (const file of used) files.add(file);
  }
  const directory = new URL("../public/questions/", import.meta.url);
  assert.deepEqual(files, new Set(readdirSync(directory).filter(f => f.startsWith("alpha-2023-"))));
});
