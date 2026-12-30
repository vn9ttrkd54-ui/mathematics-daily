import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import test from "node:test";
import { alphaQuestions } from "../data/questions/alpha.ts";
import { muQuestions } from "../data/questions/mu.ts";
import { thetaQuestions } from "../data/questions/theta.ts";

const competition = "2026 FAMAT State Convention";
const banks = { Mu: muQuestions, Alpha: alphaQuestions, Theta: thetaQuestions };
const papers = [
  ["Mu", "Calculus Applications", 10983, "BCDDEADCDDAACCDBBCDDBEADCBACAB"],
  ["Mu", "Calculus Area & Volume", 11013, "CDBDBACCABBDBBDACCBCABADACBDBA"],
  ["Mu", "Calculus BC", 11043, "ADACBCABDBABBDCBDABAACCBDCBDBC"],
  ["Mu", "Calculus Integration", 11073, "AABACBDBACABABDBBBCBABBBAAEEBC"],
  ["Mu", "Calculus Limits & Derivatives", 11103, "CBABDCCABBDAEBDCBABDCDADCABACE"],
  ["Mu", "Calculus Sequences & Series", 11133, "BDCBADCADCCABADDEBBBCDDADBBADA"],
  ["Alpha", "Alpha Analytic Geometry", 21111, "CACABDDBAEDCDADBCCBCDDDCBBEDAC"],
  ["Alpha", "Alpha Applications", 21141, "CDCDDDBABDACBABBCEABDBDBBADBDD"],
  ["Alpha", "Alpha Complex Numbers", 21171, "DBDEAABBDCADBCDCADBCCDCAACDDBC"],
  ["Alpha", "Alpha Equations & Inequalities", 21201, "AEDCDBBCBADAACCABBCBBADCABADDC"],
  ["Alpha", "Alpha Matrices & Vectors", 21231, "DABCDDEBDCAADCCADCABEABBCBCADD"],
  ["Alpha", "Alpha Trigonometry", 21261, "BAECABBCDCDDAEBACBDACCDDDBCADA"],
  ["Theta", "Theta Applications", 31019, "CEBCCDCABAABDCDEBBCCBBCDADEBBC"],
  ["Theta", "Theta Equations & Inequalities", 31049, "DBADACDBBCDBCCBABAAAABDBBCDADC"],
  ["Theta", "Theta Functions", 31079, "CADCBEADDBCDBAABDBDDDBBEDCDCAA"],
  ["Theta", "Theta Geometry", 31109, "BBAAADCBACADDBBCCAABCBACDDBADC"],
  ["Theta", "Theta Logs & Exponents", 31139, "CABCDDABCCBAADBADACADBCACACDDB"],
  ["Theta", "Theta Quads", 31169, "DDBBCECDBAADDDACBCBDAAECCCEBCA"],
];
const topics = [];
for (const [division, event, first, key] of papers) {
  const questions = banks[division].filter(q => q.source.competition === competition && q.source.event === event);
  topics.push(...questions);
  test(event + " preserves the original order and reviewed key", () => {
    assert.equal(questions.length, 30);
    assert.equal(questions.map(q => q.answer).join(""), key);
    for (const [i, q] of questions.entries()) {
      assert.equal(q.source.questionNumber, i + 1);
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
  const q = muQuestions.find(q => q.id === 10982);
  assert.equal(q.number, 859);
  assert.equal(q.source.questionNumber, 26);
  assert.match(q.question, /iguanas per hour/);
  const predicted = 15 + 15/2 + 15/3 + 0.5 * 15/4;
  assert.equal(correct(q), "\\(" + Math.ceil(predicted) + "\\)");
});

test("one loop of the polar curve gives half the volume for both loops", () => {
  const q = byId(11025);
  assert.match(q.question, /first-quadrant loop/);
  const step = Math.PI / (2 * 10000);
  let moment = 0;
  for (let i = 0; i < 10000; i++) {
    const angle = (i + 0.5) * step;
    moment += step * Math.sin(2 * angle) ** 1.5 * Math.sin(angle) / 3;
  }
  assert.ok(Math.abs(2 * Math.PI * moment - Math.PI ** 2 / 8) < 1e-9);
  assert.equal(correct(q), "\\(\\frac{\\pi^2}{8}\\)");
});

test("Alpha Analytic Geometry 27 counts distinct circles, including nonsquare rectangles", () => {
  const points = Array.from({length: 9}, (_, i) => [i % 3, Math.floor(i/3)]);
  const circles = new Map();
  for (const [i, [x,y]] of points.entries()) {
    for (let j = i+1; j < points.length; j++) {
      for (let k = j+1; k < points.length; k++) {
        const a = points[j][0]-x, b = points[j][1]-y;
        const c = points[k][0]-x, d = points[k][1]-y;
        const det = 2*(a*d-b*c);
        if (!det) continue;
        const u = ((a*a+b*b)*d-(c*c+d*d)*b)/det;
        const v = ((c*c+d*d)*a-(a*a+b*b)*c)/det;
        const key = [x+u, y+v, u*u+v*v].map(n => n.toFixed(8)).join(",");
        circles.set(key, (circles.get(key) ?? 0) + 1);
      }
    }
  }
  assert.equal(circles.size, 34);
  assert.equal([...circles.values()].filter(n => n === 4).length, 14);
  const q = byId(21137);
  assert.equal(correct(q), "NOTA");
  assert.match(q.solution, /34/);
});

test("Theta Quads 13 counts n trapezoids and the Mu statements problem keeps its fifth numeric choice", () => {
  const area = n => 72 * (1 - (2/3)**n);
  assert.ok(area(8) <= 70 && area(9) > 70);
  assert.equal(correct(byId(31181)), "\\(9\\)");
  assert.equal(correct(byId(11132)), "\\(4\\)");
});

test("all 2026 State illustrations are used and solutions stay out of the prompt", () => {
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
  assert.equal(drawings.size, 43);
  const files = readdirSync(new URL("../public/questions/", import.meta.url)).filter(f => f.includes("-states26-"));
  assert.deepEqual(drawings, new Set(files));
});
