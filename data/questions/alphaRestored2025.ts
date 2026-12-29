import type { Question } from "@/types/question";

export const alphaRestored2025Questions: Question[] = [
  {
    id: 20536,
    number: 473,
    division: "Alpha",
    topic: "Trigonometry",
    difficulty: 3,
    methods: ["Half-Angle Identity"],
    source: { competition: "2025 January Regional", event: "Precalculus Individual", questionNumber: 8 },
    question: String.raw`Angle \(\theta\) is drawn in standard position where \(\cos\theta=\frac79\) and \(0<\theta<\frac\pi2\). If \(\sin\left(\frac\theta4\right)=\sqrt{\frac{a-b\sqrt2}{c}}\) for positive integers \(a,b,c\) with \(\gcd(a,b,c)=1\), find the value of \(a+b+c\).`,
    choices: [String.raw`\(9\)`, String.raw`\(11\)`, String.raw`\(13\)`, String.raw`\(15\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Work backward from the target. The sine half-angle formula for \(\theta/4\) needs \(\cos(\theta/2)\), which the cosine half-angle formula gives from \(\cos\theta\). Use the plus sign inside the cosine identity first and the minus sign inside the sine identity second.
Both \(\theta/2\) and \(\theta/4\) are in the first quadrant, so we take the positive square root in each half-angle formula. First, \(\cos(\theta/2)=\sqrt{(1+7/9)/2}=\frac{2\sqrt2}{3}\). Then \(\sin^2(\theta/4)=\frac{1-\cos(\theta/2)}2=\frac{3-2\sqrt2}{6}\). Since \(\sqrt2\) is irrational, the rational and irrational parts must match separately. Thus \(a/c=1/2\) and \(b/c=1/3\). Removing any common factor gives \((a,b,c)=(3,2,6)\), so \(a+b+c=11\).`,
  },
  {
    id: 20537,
    number: 474,
    division: "Alpha",
    topic: "Conic Sections",
    difficulty: 2,
    methods: [],
    source: { competition: "2025 January Regional", event: "Precalculus Individual", questionNumber: 16 },
    question: String.raw`A parabola whose equation is \(x^2=4ay\) for \(a>0\) has vertex \(A\) and points \(B\) and \(C\) as endpoints of the latus rectum. If the area of \(\triangle ABC\) is \(16\), what is the equation of the directrix?`,
    choices: [String.raw`\(y=-2\sqrt2\)`, String.raw`\(y=-4\sqrt2\)`, String.raw`\(y=-8\)`, String.raw`\(y=-4\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The vertex is \(A=(0,0)\) and the focus is \((0,a)\). The latus rectum passes through the focus perpendicular to the axis of symmetry, so it lies on \(y=a\). Substituting gives \(x^2=4a^2\), with endpoints \(B=(2a,a)\) and \(C=(-2a,a)\). The base has length \(4a\) and the altitude from \(A\) is \(a\). Thus \(\frac12(4a)(a)=16\), so \(a^2=8\) and \(a=2\sqrt2\). The directrix is the same distance below the vertex as the focus is above it, giving \(y=-2\sqrt2\).
As a check on the directrix, each endpoint of the latus rectum lies \(2a\) horizontally from the focus. Its vertical distance from \(y=-a\) is also \(a-(-a)=2a\). This is exactly the equal-distance property of a parabola.`,
  },
  {
    id: 20538,
    number: 475,
    division: "Alpha",
    topic: "Parametric",
    difficulty: 3,
    methods: ["Trigonometric Identities"],
    source: { competition: "2025 March Regional", event: "Precalculus Individual", questionNumber: 10 },
    question: String.raw`Let \(h(x)=\sqrt{x^2-4}\). Which set of parametric equations below traces exactly the graph of \(y=h(x)\) when \(t\in[0,\frac\pi2)\cup[\pi,\frac{3\pi}2)\), wherever the equations are defined?`,
    choices: [String.raw`\(x=2\sin t,\ y=2\cos t\)`, String.raw`\(x=2\sec t,\ y=2\cot t\)`, String.raw`\(x=2\sec t,\ y=2\tan t\)`, String.raw`\(x=2\tan t,\ y=2\sec t\)`, "NOTA"],
    answer: "C",
    solution: String.raw`For the graph of a square root, squaring gives \(x^2-y^2=4\) but loses the condition \(y\ge0\). The correct parameterization must meet both requirements and cover the two boundary points \((2,0)\) and \((-2,0)\). These are reached at \(t=0\) and \(t=\pi\) respectively in the valid choice.
Letting \(x=2\sec t\), we have \(x^2-4=4(\sec^2 t-1)=4\tan^2 t\) by a Pythagorean identity. Thus \(\sqrt{x^2-4}=2|\tan t|\). On both specified intervals \(\tan t\ge0\), so \(y=2\tan t\). The first interval covers \(x\ge2\) and the second covers \(x\le-2\), including both endpoints. A traces part of a circle, B misses the endpoints where \(\cot t\) is undefined, and D has \(y^2-x^2=4\) instead. Only C gives the entire graph.`,
  },
  {
    id: 20539,
    number: 476,
    division: "Alpha",
    topic: "Sequences and Series",
    difficulty: 2,
    methods: ["Infinite Geometric Series"],
    source: { competition: "2025 March Regional", event: "Precalculus Individual", questionNumber: 15 },
    question: String.raw`Let \(a_n=\frac{21}{4^n}\) and define \(b_n=\sum_{k=1}^n a_k\) for positive integers \(n\). What is the least upper bound of the sequence \(b_n\)?`,
    choices: [String.raw`\(3\)`, String.raw`\(7\)`, String.raw`\(21\)`, String.raw`\(28\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Each \(b_n\) is a partial sum of a geometric series with first term \(21/4\) and common ratio \(1/4\). The finite sum is \(b_n=\frac{21}{4}\frac{1-(1/4)^n}{1-1/4}=7(1-4^{-n})\). Every term is less than \(7\), and the gap \(7-b_n=7/4^n\) tends to zero. Hence every number less than \(7\) is eventually exceeded, so the least upper bound is \(7\).
To make the upper-bound argument precise, take any proposed bound \(L<7\). The gap \(7-b_n=7/4^n\) shrinks to zero, so we can choose \(n\) with \(7/4^n<7-L\). Then \(b_n>L\). No number below seven can bound every partial sum.`,
  },
  {
    id: 20540,
    number: 477,
    division: "Alpha",
    topic: "Trigonometry",
    difficulty: 2,
    methods: ["Law of Cosines"],
    source: { competition: "2025 February King Statewide", event: "Precalculus Individual", questionNumber: 12 },
    question: String.raw`In \(\triangle RST\), angle \(R\) is acute, \(RS=4\), \(RT=10\), and \(\sin R=0.8\). Find the length of side \(\overline{ST}\).`,
    choices: [String.raw`\(2\sqrt{17}\)`, String.raw`\(2\sqrt{19}\)`, String.raw`\(2\sqrt{23}\)`, String.raw`\(2\sqrt{41}\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The identity \(\sin^2R+\cos^2R=1\) determines the magnitude of the cosine. Acuteness fixes its sign. Now \(R\) is the angle enclosed by the two known sides, so the cosine rule gives the opposite side without requiring the measure of \(R\) itself.
Since \(R\) is acute, \(\cos R=\sqrt{1-(4/5)^2}=3/5\). Use the Law of Cosines to get \((ST)^2=4^2+10^2-2(4)(10)\cos R=116-80(3/5)=68\). Taking the positive square root gives \(ST=2\sqrt{17}\). Only angle \(R\) was assumed acute. In fact, \(RT^2=100>16+68\), so angle \(S\) is obtuse.`,
  },
];
