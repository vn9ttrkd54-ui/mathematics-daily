import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { questions } from "../data/questions/index.ts";
import { filterQuestionBankItems, toQuestionBankItem } from "../lib/questionBankListing.ts";

// Pick the technique used by the worked solution, independently of topic or star rating.
const integrationTechniques = new Set([
  "1 + sin(2x) Trick", "Absolute Values", "Algebra Manipulation", "Area of a Partial Circle",
  "Complexifying the Integral", "Dirichlet Integral", "Exponential Functions", "Feynman Technique",
  "Frullani Integrals", "Gamma Function Integral", "Gaussian Integral", "Infinite Functions",
  "Integration", "Integration by Parts", "Inverse Functions", "Inverse Jailbreaking", "Inversion",
  "King’s/Queen’s Rule", "Modified Famous Integrals", "Ninja Substitution", "Partial Fractions",
  "Periodicity", "Power Substitution", "Product Rule", "Reverse Product Rule",
  "Reverse Quotient Rule", "Semi-Integration by Parts", "Series", "Square-Square Technique",
  "Symmetry", "Taylor Series", "Trig Integrals", "Trig-Identities Manipulation",
  "Trigonometric Substitution", "U-Substitution", "Undertow Technique", "Wallis’ Trick",
  "Weierstrass Substitution",
]);

const questionFiles = readdirSync(new URL("../data/questions/", import.meta.url))
  .filter(file => /^(alpha|mu|theta).*\.ts$/.test(file));
const sources = questionFiles.map(file => ({
  file,
  source: readFileSync(new URL(`../data/questions/${file}`, import.meta.url), "utf8"),
}));
// Internal national references retain canonical labels for editorial calibration only.
sources.push({file:"muNationals.ts",source:readFileSync(new URL("../data/question-references/muNationals.ts",import.meta.url),"utf8")});

const topics = sources.flatMap(({ source }) =>
  [...source.matchAll(/topic:\s*"([^"]+)"/g)].map(match => match[1]),
);
const methods = sources.flatMap(({ source }) =>
  [...source.matchAll(/methods:\s*\[([^\]]*)\]/g)].flatMap(match =>
    [...match[1].matchAll(/"([^"]+)"/g)].map(label => label[1]),
  ),
);

test("question-bank labels use canonical names", () => {
  const approvedTopics = [
    "Algebra", "Analytic Geometry", "Applications of Integration", "Area Between Curves",
    "Binomial Expansion", "Combinatorics", "Complex Numbers", "Conic Sections", "Continuity",
    "Definite Integrals", "Derivatives", "Differentiability", "Differential Equations",
    "Fourier Series", "Function Analysis", "Functions", "Fundamental Theorem of Calculus",
    "Generating Functions", "Geometric Series", "Geometry", "Hyperbolic Functions",
    "Implicit Differentiation", "Improper Integrals",
    "Indefinite Integrals", "Inequalities", "Inverse Functions", "Limits",
    "Linear Approximation", "Logs and Exponents", "Matrices", "Number Theory",
    "Optimization", "Parametric", "Polar", "Polar Area", "Polynomial Equations",
    "Polynomials", "Power Series", "Probability", "Quadratics", "Quadrilaterals", "Quaternions", "Rate of Change", "Riemann Sums",
    "Sequences", "Sequences and Series", "Series", "Simplification", "Statistics",
    "Systems of Equations", "Telescoping Series", "Trigonometry", "Vectors",
    "Volumes of Revolution",
  ];
  const approvedMethods = [
    "AM-GM", "Absolute Value", "Alternating Series Test", "Angle Bisector Theorem", "Angle Chasing", "Arc Length", "Arguments of Complex Numbers",
    "Asymptotes", "Base Conversion", "Binomial Theorem",
    "Chain Rule", "Changing the Order of Integration", "Change of Base", "Chinese Remainder Theorem", "Comparison Test", "Complement Rule", "Completing the Square",
    "Conditional Probability", "Conjugates", "Continued Fractions", "Critical Points",
    "Cross Product", "Cross Sections", "De Moivre's Theorem",
    "Derivative of Inverse Functions", "Determinant", "Difference of Squares", "Discriminant Test", "Disk Method",
    "Distance Formula", "Dot Product", "Double-Angle Identity", "Eccentricity",
    "Eigenvalues", "Euler's Formula", "Even Functions", "Exponential Limits",
    "Fermat's Last Theorem", "First Derivative Test",
    "Expected Value", "First-Order Linear Equations", "Gaussian Integral", "Geometric Probability", "Geometric Sequence",
    "Generating Functions", "Geometric Series", "Half-Angle Identity", "Heron's Formula", "Homogeneous First-Order Equations",
    "Hyperbolic Functions", "Imaginary-Part Argument",
    "Implicit Differentiation", "Infinite Geometric Series", "Infinite Series",
    "Inclusion-Exclusion", "Integral Properties", "Integration by Parts", "Intermediate Value Theorem", "Inverse Functions",
    "King's Rule", "L'Hopital's Rule", "Law of Cosines", "Law of Sines",
    "Limit Comparison Test", "Limit Definition of Derivatives", "Linear Approximation",
    "Logarithmic Differentiation", "Logarithms", "Mathematical Induction", "Matrix Inverse", "Matrix Multiplication",
    "Mean Value Theorem", "Modular Arithmetic", "Multinomial Theorem", "Nested Functions",
    "Optimization", "Pappus's Theorem", "Parity", "Partial Fractions", "Pick's Theorem", "Planes",
    "Point-to-Line Distance Formula", "Power Rule", "Power Series", "Product Rule",
    "Product-to-Sum Identity", "Queen's Rule", "Quotient Rule", "Ratio Test",
    "Pythagorean Theorem", "Quadratic Formula", "Rational Root Theorem", "Rationalization",
    "Real and Imaginary Parts", "Recursion", "Reflection", "Related Rates",
    "Remainder Theorem", "Removable Discontinuity", "Reverse Power Rule", "Riemann Sums", "Root Test",
    "Roots of Unity", "Row Operations", "Scalar Triple Product", "Second Derivative Test",
    "Separation of Variables", "Shell Method", "Simpson's Rule", "Squeeze Theorem",
    "Shoelace Theorem", "Stirling's Approximation", "Substitution", "Sum-to-Product Identity", "Symmetry",
    "Synthetic Division", "Tangency", "Taylor's Theorem", "Telescoping", "Triangle Inequality",
    "Trigonometric Identities", "Trigonometric Substitution", "U-Substitution",
    "Vieta's Formulas", "Weierstrass Substitution", "Z-Score",
  ];

  assert.deepEqual([...new Set(topics)].sort(), approvedTopics.sort());
  const originalMethods = new Set(methods);
  for (const method of approvedMethods) assert.ok(originalMethods.has(method), method);

  const allowedMethods = new Set([...approvedMethods, ...integrationTechniques]);
  for (const method of originalMethods) assert.ok(allowedMethods.has(method), method);
  for (const question of questions) {
    const labels = new Set(question.methods);
    assert.equal(labels.size, question.methods.length, `Repeated method on ${question.id}`);
    for (const method of labels) assert.ok(allowedMethods.has(method), `${question.id}: ${method}`);
  }
});

test("integration method names leave difficulty to the star rating", () => {
  for (const name of integrationTechniques) {
    assert.doesNotMatch(name, /\b(Basic|Intermediate|Advanced|Sneaky)\b/i);
    if (name.includes("U-Sub")) assert.equal(name, "U-Substitution");
  }
});

test("integral questions have a specific technique, including future imports", () => {
  const integralTopics = new Set(["Definite Integrals", "Indefinite Integrals", "Improper Integrals"]);
  // Numerical approximation, convergence and a change of region need their own methods.
  const specialMethods = new Set(["Simpson's Rule", "Comparison Test", "Changing the Order of Integration"]);
  for (const question of questions.filter(q => integralTopics.has(q.topic))) {
    assert.ok(
      question.methods.some(method => integrationTechniques.has(method)) ||
        (question.methods.length === 1 && specialMethods.has(question.methods[0])),
      `Choose an integration method for ${question.id}`,
    );
  }
});

test("method filters match the published solution labels across topics and divisions", () => {
  const items = questions.map(toQuestionBankItem);
  const examples = [
    [10136, "U-Substitution"], [10155, "U-Substitution"], [10198, "U-Substitution"], [10467, "U-Substitution"],
    [10220, "Riemann Sums"], [10220, "Integration by Parts"], [10259, "Integration by Parts"],
    [10259, "King’s/Queen’s Rule"], [10758, "King’s/Queen’s Rule"],
    [10235, "Trigonometric Substitution"], [10317, "Trigonometric Substitution"],
    [10284, "Gaussian Integral"], [11031, "Gaussian Integral"],
    [10338, "Reverse Product Rule"], [10618, "Ninja Substitution"], [10753, "Area of a Partial Circle"],
    [10988, "Reverse Quotient Rule"], [11097, "Frullani Integrals"], [11097, "Changing the Order of Integration"],
    [11101, "Inversion"], [11101, "Square-Square Technique"], [11162, "Taylor Series"],
    [30381, "Integration"], [30381, "Absolute Values"],
  ];
  for (const [id, method] of examples) {
    const result = filterQuestionBankItems(items, { topic: "All Topics", difficulty: "All Difficulties", method });
    assert.ok(result.some(item => item.id === id), `${id}: ${method}`);
  }
  // The integrand has internal poles. Symmetry would require convergence.
  assert.deepEqual(items.find(item => item.id === 10806)?.methods, ["Comparison Test"]);
  assert.deepEqual(items.find(item => item.id === 30231)?.methods, ["Riemann Sums"]);
});

test("specific trigonometric identity labels do not repeat the generic label", () => {
  const alphaSource = sources.find(({ file }) => file === "alpha.ts")?.source ?? "";
  const alphaMethodLists = [...alphaSource.matchAll(/methods:\s*\[([^\]]*)\]/g)].map(match =>
    [...match[1].matchAll(/"([^"]+)"/g)].map(label => label[1]),
  );
  const specificIdentityMethods = new Set([
    "Double-Angle Identity",
    "Half-Angle Identity",
    "Product-to-Sum Identity",
    "Sum-to-Product Identity",
  ]);

  for (const labels of alphaMethodLists) {
    const hasSpecificIdentity = labels.some(label => specificIdentityMethods.has(label));
    assert.equal(
      hasSpecificIdentity && labels.includes("Trigonometric Identities"),
      false,
      `Redundant trigonometric method labels: ${labels.join(", ")}`,
    );
  }
});

test("Alpha uses one canonical sequence-and-series topic", () => {
  const alphaSource = sources.find(({ file }) => file === "alpha.ts")?.source ?? "";
  const alphaTopics = [...alphaSource.matchAll(/topic:\s*"([^"]+)"/g)].map(match => match[1]);
  const legacySequenceTopics = new Set(["Sequences", "Series", "Geometric Series"]);

  assert.equal(alphaTopics.includes("Sequences and Series"), true);
  assert.deepEqual(
    [...new Set(alphaTopics.filter(topic => legacySequenceTopics.has(topic)))],
    [],
  );
});

test("Alpha questions use the most specific established topic when unambiguous", () => {
  const alphaSource = sources.find(({ file }) => file === "alpha.ts")?.source ?? "";
  const alphaBlocks = alphaSource.split(/(?=\n\s*\{\s*\n\s*id:\s*\d+)/);
  const topicsById = new Map(
    alphaBlocks.flatMap(block => {
      const id = block.match(/id:\s*(\d+)/)?.[1];
      const topic = block.match(/topic:\s*"([^"]+)"/)?.[1];
      return id && topic ? [[Number(id), topic]] : [];
    }),
  );
  const expectedTopics = new Map([
    [20043, "Polynomials"],
    [20062, "Limits"],
    [20111, "Logs and Exponents"],
    [20221, "Logs and Exponents"],
    [20226, "Binomial Expansion"],
    [20229, "Logs and Exponents"],
    [20233, "Sequences and Series"],
    [20237, "Sequences and Series"],
    [20244, "Inequalities"],
    [20255, "Binomial Expansion"],
    [20258, "Sequences and Series"],
    [20294, "Optimization"],
    [20325, "Simplification"],
    [20327, "Systems of Equations"],
  ]);

  for (const [id, topic] of expectedTopics) {
    assert.equal(topicsById.get(id), topic, `Alpha ${id} should use topic "${topic}"`);
  }
});
