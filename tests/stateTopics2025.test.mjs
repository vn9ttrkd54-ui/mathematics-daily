import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import { alphaQuestions } from "../data/questions/alpha.ts";
import { muQuestions } from "../data/questions/mu.ts";
import { thetaQuestions } from "../data/questions/theta.ts";

const competition = "2025 FAMAT State Convention";
const banks = { Mu: muQuestions, Alpha: alphaQuestions, Theta: thetaQuestions };
const papers = [
  ["Mu", "Calculus Applications", 11164, "DCBACADBCBACBDACCBADEACCDADBCA"],
  ["Mu", "Calculus Area & Volume", 11194, "CABDBADCCADDACBAACCABACDDDABBB"],
  ["Mu", "Calculus BC", 11224, "CCADBBCDABDCABBADECDAABCBDDBEA"],
  ["Mu", "Calculus Integration", 11254, "CDEAACBEACCDADBABECBDBCADDECAB"],
  ["Mu", "Calculus Limits & Derivatives", 11284, "CECCDDBBAACBDCCCCABDEABDACBBD"],
  ["Mu", "Calculus Sequences & Series", 11313, "BDCAAADABCBDCDBCCBABBAAACBBDAD"],
  ["Alpha", "Alpha Analytic Geometry", 21291, "BDAAABCDDBADCBCCACBEADBDCEDACB"],
  ["Alpha", "Alpha Applications", 21321, "EBADBBCECADECADCDDAECBADACACEE"],
  ["Alpha", "Alpha Complex Numbers", 21351, "CCCBCBBDDCDBBADBCECBBBCBEADCAD"],
  ["Alpha", "Alpha Equations & Inequalities", 21381, "DCAACBADDBAEABABBCADCAAADBCACE"],
  ["Alpha", "Alpha Matrices & Vectors", 21411, "BBABACDACDDBCDBBABCBCBCAEADBAC"],
  ["Alpha", "Alpha Trigonometry", 21441, "CABADAACBBECCDCEBCCACDCABCABBC"],
  ["Theta", "Theta Applications", 31199, "BBCADACDBECEDAABDCCBACDEBDDEBC"],
  ["Theta", "Theta CPAV", 31229, "CDCBDDBABDCBACDDACBDBADCCAADAB"],
  ["Theta", "Theta Equations & Inequalities", 31259, "CDEDABADDAACCBEADBBDABCADBABDB"],
  ["Theta", "Theta Functions", 31289, "DAACDABDBAADEBABCAEBDDEDBAACDE"],
  ["Theta", "Theta Geometry", 31319, "ADDCADDAACBCAAEBBCBBBCCBCAADDC"],
  ["Theta", "Theta Logs & Exponents", 31349, "BBCCAACBBDBCCEADEDEDBACDAADADB"],
];
const topics = [];
for (const [division, event, first, key] of papers) {
  const questions = banks[division].filter(q => q.source.competition === competition && q.source.event === event);
  topics.push(...questions);
  test(event + " preserves the original order and reviewed key", () => {
    // Limits & Derivatives #17 also appears in January Regional 2024 as Mu #434.
    const originals = Array.from({length: 30}, (_, i) => i + 1)
      .filter(n => event !== "Calculus Limits & Derivatives" || n !== 17);
    assert.equal(questions.length, originals.length);
    assert.equal(questions.map(q => q.answer).join(""), key);
    for (const [i, q] of questions.entries()) {
      assert.equal(q.source.questionNumber, originals[i]);
      assert.equal(q.id, first + i);
      // A withdrawn Theta problem leaves an intentional gap at #83.
      assert.equal(q.number, division === "Theta" ? q.id - 30000 : banks[division].indexOf(q) + 1);
      assert.equal(q.choices.length, 5);
      assert.equal(new Set(q.choices).size, 5);
      assert.ok(q.topic && Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
      assert.ok(q.solution.trim().length > 190);
    }
  });
}

const byId = id => topics.find(q => q.id === id);
const correct = q => q.choices["ABCDE".indexOf(q.answer)];

test("the existing individual sets are complete with one repaired Mu rate problem", () => {
  for (const bank of Object.values(banks)) {
    const individual = bank.filter(q => q.source.competition === competition && q.source.event.endsWith("Individual"));
    assert.deepEqual(individual.map(q => q.source.questionNumber).sort((a,b) => a-b),
      Array.from({length: 30}, (_, i) => i + 1));
  }
  const q = muQuestions.find(q => q.id === 11163);
  assert.equal(q.number, 1040);
  assert.equal(q.source.questionNumber, 17);
  assert.match(q.question, /cubic feet per second/);
  assert.equal(correct(q), String.raw`\(\frac4{81}\)`);
  // dV/dt = πh²/4 · dh/dt for a cone of radius h/2.
  assert.equal(4 / (18**2 / 4), 4/81);
});

test("calculus practice follows the printed h and the revised Integration key", () => {
  const derivative = byId(11184);
  assert.equal(derivative.answer, "E");
  assert.ok(derivative.question.includes(String.raw`\frac{4}{h}`));
  const f = x => Math.sqrt(1+x);
  const diff = x => f(x)-f(-x);
  const h = 0.001;
  assert.ok(Math.abs(4*(diff(h)-2*diff(h/2))/h) < 1e-6);
  const integration = n => byId(11253 + n);
  assert.deepEqual([3,6,8,20,27].map(n => integration(n).answer), ["E","C","E","B","E"]);
  assert.equal(integration(19).answer, "C");
  assert.ok(integration(19).question.includes(String.raw`\frac12\ln`));
  assert.ok(integration(27).solution.includes(String.raw`\sqrt[4]{17}`));
});

test("the Alpha repairs distinguish a necessary coefficient and the major arc", () => {
  const matrix = n => byId(21410+n);
  // With u=(1,0) and v=(0,1), the determinant of [v,w] is -c1.
  // Both zero and nonzero c2 work, so c2=0 cannot be required.
  assert.equal(correct(matrix(28)), String.raw`\(c_1\ne0\)`);
  assert.match(matrix(29).question, /necessary and sufficient/);
  const kite = byId(21460);
  assert.match(kite.question, /major arc/);
  const radius = 6/(2*Math.sin(75*Math.PI/180));
  assert.ok(Math.abs(radius**2/2 - (36-18*Math.sqrt(3))) < 1e-12);
  assert.equal(kite.answer, "A");
  assert.ok(byId(21468).illustration.src.endsWith("a6-28.svg"));
});

test("Theta Geometry uses two complete turns and consistent dimensions for both square questions", () => {
  const geometry = n => byId(31318+n);
  assert.equal(correct(geometry(15)), "NOTA");
  assert.ok(2 * Math.sqrt(61) > 15 && 2 * Math.sqrt(61) < 16);
  assert.match(geometry(15).solution, /2\\sqrt\{61\}/);
  for (const n of [24,25]) {
    assert.ok(geometry(n).illustration);
    assert.match(geometry(n).question, /RU/);
  }
});

test("the repeated 2025 limit remains in the bank only as the 2024 original", () => {
  const normalize = body => body.replace(/\\(?:\[|\]|\(|\)|displaystyle)|[\s{}.]/g, "");
  const original = muQuestions.find(q => q.id === 10557);
  assert.equal(original.number, 434);
  assert.deepEqual(original.source, {
    competition: "2024 January Regional", event: "Calculus Individual", questionNumber: 23,
  });
  const matches = muQuestions.filter(q => normalize(q.question) === normalize(original.question));
  assert.deepEqual(matches.map(q => q.id), [10557]);
  assert.equal(topics.length, 539);
});

test("all 2025 State illustrations are used and solutions stay out of the prompt", () => {
  const drawings = new Set();
  for (const q of topics) {
    if (q.illustration) {
      assert.ok(q.illustration.alt.trim());
      assert.ok(!q.illustration.src.endsWith("-solution.svg"));
      drawings.add(q.illustration.src.split("/").pop());
    }
    assert.ok(!q.question.includes("[[solution-diagram:"));
    for (const [, key] of q.solution.matchAll(/\[\[solution-diagram:([^\]]+)\]\]/g)) {
      drawings.add(key + "-solution.svg");
    }
  }
  assert.equal(drawings.size, 57);
  const files = readdirSync(new URL("../public/questions/", import.meta.url)).filter(f => f.includes("-states25-"));
  assert.deepEqual(drawings, new Set(files));
});
