import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { muQuestions } from "../data/questions/mu.ts";
import { alphaQuestions } from "../data/questions/alpha.ts";
import { thetaQuestions } from "../data/questions/theta.ts";

// Original paper order. These are practice keys, including the contest errata
// and repaired questions documented in question-source-credit-audit.json.
const events = [
  ["2022 January Buchholz Statewide Invitational", "BAECCEABAEECAADBDADBEDEACCBDAB", "EDBEDABDCBAABDCECDDADABBDABDEC"],
  ["2022 January Regional", "DDAABCBBBECDCABDCABBBCDADCCCBD", "CDDABABADDCABBACCDCDAABDDACABC"],
  ["2022 February Regional", "BAEDDAAACDDDBDCABCADABBCDBEBBD", "BABCBCADBCECADBDADBACBABCEDABC"],
  ["2022 February AHS-PB Invitational", "DCDACBAEBDBCABCBECDBACBABDABCD", "BCBBBCBDCDACCAABAADABCCEBADDCB"],
  ["2022 March Regional", "EDBCAEBECCBBBCDDADAEBEDDAADECE", "DEBECDDBCBCCCBDCDDAACBEBCEECBD"],
];
const previous = [...muQuestions.slice(0, 708), ...alphaQuestions.slice(0, 747), ...thetaQuestions];
const topics = new Set(previous.map(q => q.topic));
const methods = new Set(previous.flatMap(q => q.methods));
const mu = muQuestions.slice(708, 858);
const alpha = alphaQuestions.slice(747, 897);
const chosen = q => q.choices["ABCDE".indexOf(q.answer)];

for (const [paperIndex, [competition, muKey, alphaKey]] of events.entries()) {
  for (const [division, batch, event, firstId, firstNumber, key] of [
    ["Mu", mu, "Calculus Individual", 10832, 709, muKey],
    ["Alpha", alpha, "Precalculus Individual", 20811, 748, alphaKey],
  ]) {
    test(competition + " " + event + " retains the 30 reviewed items and established labels", () => {
      const qs = batch.filter(q => q.source.competition === competition);
      assert.equal(qs.length, 30);
      assert.equal(qs.map(q => q.answer).join(""), key);
      for (const [i, q] of qs.entries()) {
        const offset = paperIndex * 30 + i;
        assert.equal(q.division, division);
        assert.equal(q.id, firstId + offset);
        assert.equal(q.number, firstNumber + offset);
        assert.deepEqual(q.source, {competition, event, questionNumber: i + 1});
        assert.equal(q.choices.length, 5);
        assert.equal(q.choices[4], "NOTA");
        assert.ok(q.choices.every(c => c.trim()), q.id);
        assert.ok(topics.has(q.topic), q.topic);
        assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
        for (const m of q.methods) assert.ok(methods.has(m), m);
        assert.equal(new Set(q.methods).size, q.methods.length);
        assert.ok(q.solution.trim().length > 190, q.id);
        assert.doesNotMatch([q.question, ...q.choices, q.solution].join(" "), /¶|�|\(cid:\d+\)|TODO/);
      }
    });
  }
}

test("the two AHS-PB restorations handle the invalid endpoint and the polar conversion", () => {
  const average = (Math.asin(-0.5) - Math.asin(-1)) / 0.5;
  const c = 2 - Math.sqrt(4 * Math.PI ** 2 - 9) / (2 * Math.PI);
  assert.ok(c > 1 && c < 1.5);
  assert.ok(Math.abs(1 / Math.sqrt(4 * c - c * c - 3) - average) < 1e-12);
  assert.match(mu[90 + 25].question, /improper/);
  assert.match(chosen(mu[90 + 25]), /4\\pi-\\sqrt\{4\\pi\^2-9\}/);
  for (const t of [Math.PI / 4, Math.PI / 2, 2 * Math.PI / 3]) {
    const r = 2 * Math.sin(t) - Math.cos(t) ** 2;
    const x = r * Math.cos(t), y = r * Math.sin(t);
    assert.ok(Math.abs(x*x + y*y - 2*y + x*x / Math.hypot(x, y)) < 1e-12);
  }
  assert.equal(chosen(alpha[90 + 14]), "\\(13\\)");
});

test("March disputed integral, repeated answers and supplementary angle erratum", () => {
  const n = 20000;
  const dx = Math.PI / (2*n);
  let integral = 0;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * dx;
    integral += dx * x * Math.abs(Math.sin(x) ** 2 - 0.5);
  }
  assert.ok(Math.abs(104 * integral / Math.PI - 13) < 1e-7);
  assert.equal(chosen(mu[120 + 21]), "NOTA");
  assert.equal(chosen(mu[120 + 20]), "\\(3\\)");
  assert.notEqual(mu[120 + 25].choices[0], mu[120 + 25].choices[1]);
  assert.equal(chosen(alpha[120 + 26]), "NOTA");
  assert.match(alpha[120 + 26].solution, /integer multiple/);
});

test("2022 solution diagrams are explicitly registered and kept separate from the prompts", () => {
  const renderer = readFileSync(new URL("../components/math/MathText.tsx", import.meta.url), "utf8");
  const files = new Set();
  for (const q of [...mu, ...alpha]) {
    assert.ok(!q.question.includes("[[solution-diagram:"));
    if (q.illustration) files.add(q.illustration.src);
    for (const [token, name] of q.solution.matchAll(/\[\[solution-diagram:([\w-]+)\]\]/g)) {
      const src = "/questions/" + name + "-solution.svg";
      assert.ok(renderer.includes(token) && renderer.includes(src));
      assert.notEqual(src, q.illustration?.src);
      files.add(src);
    }
  }
  const audit = JSON.parse(readFileSync(new URL("../docs/question-source-credit-audit.json", import.meta.url)));
  const artwork = audit.subsequentImports.filter(g => g.division !== "Theta" && events.some(([name]) => name === g.competition))
    .flatMap(g => g.svgs.map(file => "/questions/" + file));
  assert.ok(artwork.length > 0);
  assert.deepEqual(files, new Set(artwork));
});
