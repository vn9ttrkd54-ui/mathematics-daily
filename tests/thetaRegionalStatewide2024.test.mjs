import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import { thetaQuestions } from "../data/questions/theta.ts";

// Original positions, with printed corrections and reviewed disputes applied.
// NSU #22 has no supplied problem. A dash reserves its source number only.
const keys = {
  "2024 January BC / AHS-PB Statewide Invitational": "CABBD DCADA BABBC DCAAD CDAAD CDCBB",
  "2024 January Regional": "BDABC CBACB ADCDA BDABD ADBCB DCBAB",
  "2024 February Regional": "BCCAC EDACB BDCEC CCADB DACCB EDCAC",
  "2024 February King Statewide": "ABAEA DABBB DEDCC EDDEA CDBBE DABCA",
  "2024 March Regional": "BACAB CBDAC ABDCD EBCDA BCBDB ACBDC",
  "2024 March NSU Statewide": "ACBAC EDDBB BBEBE DBAAC E-CCE CEDBA",
};
const prior = thetaQuestions.filter(q => q.id < 30600);
const topics = new Set(prior.map(q => q.topic));
const methods = new Set(prior.flatMap(q => q.methods));
const added = thetaQuestions.filter(q => Object.hasOwn(keys, q.source.competition)
  && q.source.event === "Algebra 2 Individual");
const find = (paper, n) => added.find(q => q.source.competition === paper && q.source.questionNumber === n);
const selected = q => q.choices["ABCDE".indexOf(q.answer)];

test("2024 Algebra 2 keys, original numbering and established Theta labels", () => {
  assert.equal(added.length, 179);
  let number = 600;
  for (const [paper, key] of Object.entries(keys)) {
    const letters = key.replaceAll(" ", "");
    assert.equal(letters.length, 30);
    for (const [i, answer] of [...letters].entries()) {
      const q = find(paper, i + 1);
      if (answer === "-") {
        assert.equal(q, undefined);
        continue;
      }
      assert.equal(q.id, 30000 + number);
      assert.equal(q.number, number++);
      assert.equal(q.answer, answer, paper + " #" + (i + 1));
      assert.equal(q.division, "Theta");
      assert.equal(q.choices.length, 5);
      assert.equal(new Set(q.choices).size, 5);
      assert.equal(q.choices[4], "NOTA");
      assert.ok(topics.has(q.topic), q.topic);
      assert.ok(q.methods.every(tag => methods.has(tag)), q.methods.join(", "));
      assert.ok(Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 5);
    }
  }
});

test("2024 formulas parse strictly in prompts, choices and worked solutions", () => {
  for (const q of added) {
    for (const text of [q.question, ...q.choices, q.solution]) {
      const plain = text.replace(/\\\(([\s\S]*?)\\\)|\\\[([\s\S]*?)\\\]/g, (_, inline, display) => {
        assert.doesNotThrow(() => katex.renderToString(inline ?? display, {
          throwOnError: true, strict: "error", trust: false, displayMode: display !== undefined,
        }), String(q.id));
        return "";
      });
      assert.doesNotMatch(plain, /\\[()[\]]|\\[a-zA-Z]+|\uFFFD|\$/);
    }
  }
});

test("January and March Regional corrections have one numeric choice apiece", () => {
  const jan = find("2024 January Regional", 15);
  const b = 2 + Math.sqrt(6);
  assert.ok(Math.abs(b*b - 4*b - 2) < 1e-12);
  assert.equal(selected(jan), "\\(8\\)");
  const mar = find("2024 March Regional", 22);
  const k = 6;
  assert.equal(10 - k - k/2, 1);
  const coefficient = (10*9*8*7)/(4*3*2*1);
  assert.equal(selected(mar), "\\(" + coefficient + "\\)");
  assert.equal(mar.choices[3], "\\(220\\)");
});

test("King errata distinguish endpoint rate change, the first impossible count and pooled currency", () => {
  const king = n => find("2024 February King Statewide", n);
  assert.match(king(4).question, /distinct points/);
  assert.equal(selected(king(4)), "NOTA");
  assert.match(king(16).solution, /-5\/12/);
  assert.equal(selected(king(16)), "NOTA");
  assert.match(king(25).question, /smallest positive/);
  assert.equal(selected(king(25)), "NOTA");
  const harbangles = 500 + (15 + 9*5/3)*16;
  const wholeWoozles = Math.floor((563 + harbangles*2/15)*2/31);
  assert.equal(selected(king(28)), "\\(" + Math.floor(wholeWoozles/4) + "\\)");
});

test("NSU polynomial division, exponent roots, leg sum and corrected recursion", () => {
  const nsu = n => find("2024 March NSU Statewide", n);
  // Six distinct samples suffice for this degree-five polynomial identity.
  for (const x of [-3,-2,-1,0,1,2]) {
    const quotient = x**3 - 7*x*x + 35*x - 490;
    assert.equal(quotient*(x*x+7*x+14) + 2925*x + 6884, x**5 - 343*x*x - 15*x + 24);
  }
  assert.match(nsu(13).solution, /-490/);
  assert.equal(selected(nsu(13)), "NOTA");
  for (const x of [-3,-1]) assert.equal(8*2**(x*x), (1/16)**x);
  assert.equal(selected(nsu(20)), "\\(-4\\)");
  assert.equal(12**2 + 16**2, 20**2);
  assert.match(nsu(25).solution, /12\+16=28/);
  assert.equal(selected(nsu(25)), "NOTA");
  let a = 1, b = -1;
  for (let n = 2; n <= 5; n++) [a, b] = [a*a - b*b, 2*a*b + 3];
  assert.equal(selected(nsu(26)), "\\(" + (a+b) + "\\)");
  const c = 3;
  const ab = 9/(2*c);
  assert.equal(ab + c, 9/2);
  assert.equal(selected(nsu(29)), "\\(" + 2*(ab + c*ab) + "\\)");
});

test("the two King prompt figures are separate from all eleven solution diagrams", () => {
  assert.deepEqual(added.filter(q => q.illustration).map(q => q.id), [30716, 30718]);
  const diagrams = added.filter(q => q.solution.includes("[[solution-diagram:"));
  assert.equal(diagrams.length, 11);
  for (const q of added) {
    assert.doesNotMatch(q.question, /solution-diagram/);
    if (q.illustration) assert.doesNotMatch(q.illustration.src, /-solution\.svg$/);
  }
});
