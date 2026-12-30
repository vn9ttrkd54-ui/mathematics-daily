import type { Question } from "@/types/question";

export const alphaState2025EquationsInequalitiesQuestions: Question[] = [
  {
    id: 21381, number: 1318, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 1 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`If \(\sin^2(x)+\cos^2(x)=\tan^2(x)+\sec^2(x)\) where \(x\in(0,\pi]\), then \(x\) is equal to:`,
    choices: [String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`Apply the two Pythagorean identities \(\sin^2x+\cos^2x=1\) and \(\sec^2x=1+\tan^2x\). The equation becomes \(1=1+2\tan^2x\), so \(\tan x=0\). Tangent is zero at integer multiples of \(\pi\). The interval excludes \(0\) and includes \(\pi\), leaving only \(x=\pi\).`,
  },
  {
    id: 21382, number: 1319, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`What is the sum of all \(x\in(0,\pi]\) such that \(\cos^2(x)-\sin^2(x)=1-2\sin(x)\)?`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, String.raw`\(\frac{3\pi}2\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`Replacing \(\cos^2x\) by \(1-\sin^2x\) gives \(1-2\sin^2x=1-2\sin x\). Rearranging and factoring yields \(2\sin x(\sin x-1)=0\). In the given interval \(\sin x=0\) at \(\pi\) and \(\sin x=1\) at \(\pi/2\). The sum is \(\pi+\pi/2=3\pi/2\).`,
  },
  {
    id: 21383, number: 1320, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 3 },
    topic: "Trigonometry", difficulty: 2, methods: ["Logarithms"],
    question: String.raw`What is the sum of all \(x\in(0,2\pi]\) such that \(\log_{\cot(x)}(3)=2\)?`,
    choices: [String.raw`\(\frac{4\pi}3\)`, String.raw`\(\frac{5\pi}3\)`, String.raw`\(2\pi\)`, String.raw`\(4\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`By the definition of a logarithm, \((\cot x)^2=3\). The base of a real logarithm must be positive and different from \(1\), so only \(\cot x=\sqrt3\) is allowed. This means \(\tan x=1/\sqrt3\). With period \(\pi\), the two solutions are \(\pi/6\) and \(7\pi/6\), giving a sum of \(4\pi/3\).`,
  },
  {
    id: 21384, number: 1321, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 4 },
    topic: "Trigonometry", difficulty: 2, methods: ["Difference of Squares"],
    question: String.raw`What is the sum of all \(x\in(0,\pi]\) such that \(\frac{\sin(x)}{1+\cos(x)}=\frac{\cos(x)}{1+\sin(x)}\)?`,
    choices: [String.raw`\(\frac\pi4\)`, String.raw`\(\frac{3\pi}4\)`, String.raw`\(\frac{5\pi}4\)`, String.raw`\(\frac{7\pi}4\)`, "NOTA"], answer: "A",
    solution: String.raw`First exclude \(\pi\) because \(1+\cos\pi=0\). For \(0<x<\pi\) both denominators are positive. Cross multiplication gives \(\sin x+\sin^2x=\cos x+\cos^2x\). Factoring the difference of squares yields \((\sin x-\cos x)(1+\sin x+\cos x)=0\).

The second factor is positive since \(\sin x>0\) and \(1+\cos x>0\). Thus \(\sin x=\cos x\), whose only solution here is \(\pi/4\). It is also the requested sum.`,
  },
  {
    id: 21385, number: 1322, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`If \(\sin(x)+\cos(x)=1\) and \(x\) is in the interval \((0,\pi]\), find the exact value of \(\sin(2x)\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(-\frac12\)`, String.raw`\(0\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`Squaring gives \(\sin^2x+2\sin x\cos x+\cos^2x=1\). The two squared terms add to \(1\), so \(2\sin x\cos x=0\). This is precisely \(\sin(2x)\) by the double-angle identity. The given condition is attained at \(x=\pi/2\).`,
  },
  {
    id: 21386, number: 1323, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 6 },
    topic: "Trigonometry", difficulty: 2, methods: ["Sum-to-Product Identity"],
    question: String.raw`Find the maximum value of the expression \(\sin(x)+\sin(x+\frac{2\pi}3)+\sin(x+\frac{4\pi}3)\) over all real \(x\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`Apply the sum-to-product identity to the last two sines. Their average angle is \(x+\pi\) and their half-difference is \(-\pi/3\), so their sum is \(2\sin(x+\pi)\cos(-\pi/3)=-\sin x\). This cancels the first term for every real \(x\). The expression is constantly \(0\), so its maximum is \(0\).`,
  },
  {
    id: 21387, number: 1324, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 7 },
    topic: "Trigonometry", difficulty: 2, methods: ["Sum-to-Product Identity"],
    question: String.raw`If \(\frac{\sin(3x)-\sin(x)}{\cos(3x)+\cos(x)}=\tan(\alpha x)\) for all \(x\) such that the expressions are defined, what is the value of \(\alpha\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "A",
    solution: String.raw`The difference of sines is \(2\cos((3x+x)/2)\sin((3x-x)/2)=2\cos(2x)\sin x\). The sum of cosines is \(2\cos(2x)\cos x\). Wherever the fraction is defined, canceling gives \(\tan x\).

Thus \(\alpha=1\) works. It is unique because for sufficiently small positive \(x\), both \(x\) and \(\alpha x\) lie in \((-\pi/2,\pi/2)\), where tangent is one-to-one.`,
  },
  {
    id: 21388, number: 1325, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 8 },
    topic: "Trigonometry", difficulty: 1, methods: ["Substitution"],
    question: String.raw`For \(x=\frac\pi6\), what is the value of the following expression:

\(\frac{\sin^2(2x)}{\sin^2(x)}+\frac{\cos^2(2x)}{\cos^2(x)}\)`,
    choices: [String.raw`\(\frac53\)`, String.raw`\(2\)`, String.raw`\(\frac83\)`, String.raw`\(\frac{10}3\)`, "NOTA"], answer: "D",
    solution: String.raw`At \(x=\pi/6\), the squared sine and cosine are \(1/4\) and \(3/4\). At \(2x=\pi/3\) the values are reversed, so the two fractions are \(\frac{3/4}{1/4}=3\) and \(\frac{1/4}{3/4}=\frac13\). Their sum is \(3+\frac13=\frac{10}3\).`,
  },
  {
    id: 21389, number: 1326, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 9 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`If \(\sin^5(\theta)+\cos^5(\theta)=\frac1{2025}\), what is the value of \((\sin(\frac\theta5)+\cos(\frac\theta5))^2-\sin(\frac{2\theta}5)\)?`,
    choices: [String.raw`\(\frac{2022}{2025}\)`, String.raw`\(\frac{2023}{2025}\)`, String.raw`\(\frac{2024}{2025}\)`, String.raw`\(1\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(t=\theta/5\). Expanding the requested expression gives \(\sin^2t+\cos^2t+2\sin t\cos t-\sin(2t)\). The first two terms sum to \(1\) and the last two cancel by the double-angle identity. The result is \(1\) for every \(\theta\), so the fifth-power condition is unnecessary.`,
  },
  {
    id: 21390, number: 1327, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 10 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Solve for the value of \(x\in(0,\pi]\):

\(\begin{aligned}&\sin(\tfrac\pi6)+\sin^2(\tfrac\pi8)\\&+\sin^4(\tfrac\pi2)+\sin^8(2\pi)\\&+\cos(\tfrac\pi3)+\cos^2(\tfrac\pi8)\\&+\cos^4(\tfrac\pi2)+\cos^8(2\pi)\\&=4\sin(x)\end{aligned}\)`,
    choices: [String.raw`\(\frac\pi3\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, String.raw`\(\frac{4\pi}3\)`, "NOTA"], answer: "B",
    solution: String.raw`Group the terms in pairs. First \(\sin(\pi/6)+\cos(\pi/3)=1/2+1/2=1\), and the two squared terms at \(\pi/8\) add to \(1\). The fourth powers at \(\pi/2\) add to \(1+0=1\), while the eighth powers at \(2\pi\) add to \(0+1=1\). Thus \(4=4\sin x\), giving \(\sin x=1\) and \(x=\pi/2\) in the interval.`,
  },
  {
    id: 21391, number: 1328, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 11 },
    topic: "Function Analysis", difficulty: 2, methods: ["Even Functions"],
    question: String.raw`Find the sum of all real \(n\) which satisfy \(n^2+\cos(n)=2024\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(\pi\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`Both \(n^2\) and \(\cos n\) are even, so every solution \(n\) has a companion \(-n\). To see that this is a finite sum, \(\lvert\cos n\rvert\le1\) forces \(2023\le n^2\le2025\). On the positive interval the continuous function \(n^2+\cos n\) increases strictly because its derivative \(2n-\sin n\) is positive.

At \(\sqrt{2023}\) its value is at most \(2024\) and at \(45\) it is at least \(2024\). There is one positive solution and its negative, with sum \(0\).`,
  },
  {
    id: 21392, number: 1329, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 12 },
    topic: "Inequalities", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`How many integers satisfy the inequality \(\big\lvert\lvert x\rvert-25\big\rvert<25\)?`,
    choices: [String.raw`\(48\)`, String.raw`\(49\)`, String.raw`\(50\)`, String.raw`\(51\)`, "NOTA"], answer: "E",
    solution: String.raw`Remove the outer absolute value by writing \(-25<\lvert x\rvert-25<25\). Adding \(25\) to all three parts gives \(0<\lvert x\rvert<50\). This allows the \(49\) positive integers \(1\) through \(49\) and their \(49\) negatives. Zero and both endpoints are excluded, leaving \(98\) integers, which is absent from the choices.`,
  },
  {
    id: 21393, number: 1330, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 13 },
    topic: "Polar", difficulty: 1, methods: [],
    question: String.raw`Yusuf is enamored by the two following rose curves: for positive integer \(n\), \(r_1=3\cos((2n+1)\theta)\) and \(r_2=6\sin((2n)\theta)\). In terms of \(n\), if \(r_1\) has \(p_1\) petals and \(r_2\) has \(p_2\) petals, what is \(p_1-p_2\)?`,
    choices: [String.raw`\(1-2n\)`, String.raw`\(2n+2\)`, String.raw`\(3-6n\)`, String.raw`\(6\)`, "NOTA"], answer: "A",
    solution: String.raw`For an integer frequency \(k\), a sine or cosine rose has \(k\) petals when \(k\) is odd and \(2k\) when \(k\) is even. In the odd case increasing \(\theta\) by \(\pi\) reverses the sign of \(r\) and retraces the same points. In the even case the opposite petals are distinct.

Thus \(p_1=2n+1\) and \(p_2=2(2n)=4n\), so \(p_1-p_2=1-2n\).`,
  },
  {
    id: 21394, number: 1331, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 14 },
    topic: "Algebra", difficulty: 1, methods: [],
    question: String.raw`If \((a+b+c)^2-(a^2+b^2+c^2)=16\), what is the value of \(ab+bc+ac\)?`,
    choices: [String.raw`\(4\)`, String.raw`\(8\)`, String.raw`\(16\)`, String.raw`\(32\)`, "NOTA"], answer: "B",
    solution: String.raw`Expanding the square gives \(a^2+b^2+c^2+2ab+2bc+2ac\). Subtracting \(a^2+b^2+c^2\) cancels all three square terms and leaves \(2(ab+bc+ac)=16\). Divide both sides by \(2\) to obtain the requested sum \(ab+bc+ac=8\).`,
  },
  {
    id: 21395, number: 1332, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 15 },
    topic: "Polynomials", difficulty: 1, methods: ["Vieta's Formulas"],
    question: String.raw`Mr. Ariew particularly likes the following quartic for an unknown reason: \(x^4-4x^3+3x^2+10\alpha x+\alpha\) where \(\alpha\) is a constant. The roots of the quartic above are \(a,b,c,\) and \(d\).

What is the value of \(a+b+c+d\)?`,
    choices: [String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(8\)`, String.raw`\(10\)`, "NOTA"], answer: "A",
    solution: String.raw`The monic quartic factors as \((x-a)(x-b)(x-c)(x-d)\). A term of degree three arises by picking the constant from one factor and \(x\) from the other three. Thus its coefficient is \(-(a+b+c+d)\). Comparing with the given coefficient \(-4\) yields \(a+b+c+d=4\).`,
  },
  {
    id: 21396, number: 1333, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 16 },
    topic: "Polynomials", difficulty: 2, methods: ["Vieta's Formulas"],
    question: String.raw`Mr. Ariew particularly likes the following quartic for an unknown reason: \(x^4-4x^3+3x^2+10\alpha x+\alpha\) where \(\alpha\) is a constant. The roots of the quartic above are \(a,b,c,\) and \(d\).

What is the value of \(a^2+b^2+c^2+d^2\)?`,
    choices: [String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(14\)`, "NOTA"], answer: "B",
    solution: String.raw`By Vieta’s formulas, the \(x^3\) coefficient gives \(a+b+c+d=4\) and the \(x^2\) coefficient gives \(ab+ac+ad+bc+bd+cd=3\). Squaring the first sum counts every pairwise product twice. Subtracting twice the second sum leaves \(a^2+b^2+c^2+d^2=4^2-2(3)=10\).`,
  },
  {
    id: 21397, number: 1334, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 17 },
    topic: "Polynomials", difficulty: 3, methods: ["Vieta's Formulas"],
    question: String.raw`Mr. Ariew particularly likes the following quartic for an unknown reason: \(x^4-4x^3+3x^2+10\alpha x+\alpha\) where \(\alpha\) is a nonzero constant. The roots of the quartic above are \(a,b,c,\) and \(d\).

What is the value of \(\frac{a+b+c}d+\frac{a+b+d}c+\frac{a+c+d}b+\frac{b+c+d}a\)?`,
    choices: [String.raw`\(-38\)`, String.raw`\(-44\)`, String.raw`\(-52\)`, String.raw`\(-62\)`, "NOTA"], answer: "B",
    solution: String.raw`The roots sum to \(4\) by Vieta’s formulas. The first fraction becomes \((4-d)/d=4/d-1\), and similarly for the others. The entire sum is \(4(1/a+1/b+1/c+1/d)-4\).

Because \(\alpha\ne0\) none of the roots is zero. Substituting \(1/x\) into the original polynomial and multiplying by \(x^4\) gives \(\alpha x^4+10\alpha x^3+3x^2-4x+1\), whose roots are the reciprocals. Their sum is \(-10\alpha/\alpha=-10\), giving \(4(-10)-4=-44\).`,
  },
  {
    id: 21398, number: 1335, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 18 },
    topic: "Polynomials", difficulty: 4, methods: ["Vieta's Formulas"],
    question: String.raw`Mr. Ariew particularly likes the following quartic for an unknown reason: \(x^4-4x^3+3x^2+10\alpha x+\alpha\) where \(\alpha\) is a constant. The roots of the quartic above are \(a,b,c,\) and \(d\).

What is the value of \(a^4+b^4+c^4+d^4\)? (leave your answer in terms of \(\alpha\))`,
    choices: [String.raw`\(38-44\alpha\)`, String.raw`\(44-52\alpha\)`, String.raw`\(82-164\alpha\)`, String.raw`\(44-62\alpha\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(P_j=a^j+b^j+c^j+d^j\). By Vieta’s formulas \(P_1=4\), and the sum of pairwise products is \(3\), so \(P_2=4^2-2(3)=10\).

Newton’s identity for the cubes gives \(P_3-4P_2+3P_1+3(10\alpha)=0\). Substitution yields \(P_3=40-12-30\alpha=28-30\alpha\).

Each root satisfies the quartic. Adding those four equations gives \(P_4-4P_3+3P_2+10\alpha P_1+4\alpha=0\). Thus \(P_4=4(28-30\alpha)-30-40\alpha-4\alpha=82-164\alpha\).`,
  },
  {
    id: 21399, number: 1336, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 19 },
    topic: "Number Theory", difficulty: 3, methods: [],
    question: String.raw`For the integer value of \(n\) which satisfies \(n^3=(n+2)!!\), what is the remainder when \(n\) is divided by \(6\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`The double factorial multiplies every other positive integer starting at \(n+2\). It is positive, so \(n>0\). For \(n=1,2,3,4,5\), the cubes are \(1,8,27,64,125\), while the corresponding double factorials are \(3,8,15,48,105\). Only \(n=2\) works.

For \(n\ge6\), the first four factors give \((n+2)!!\ge(n+2)n(n-2)(n-4)\ge2n(n^2-4)>n^3\), since \(n^2>8\). There are no further solutions and the remainder is \(2\).`,
  },
  {
    id: 21400, number: 1337, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 20 },
    topic: "Number Theory", difficulty: 3, methods: [],
    question: String.raw`For the integer value of \(n\) which satisfies \(n!=n^3-n\), what is the remainder when \(n\) is divided by \(6\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`For \(n=0,1\) the right side vanishes but the factorial equals \(1\). For \(n\ge2\) factor \(n^3-n=n(n-1)(n+1)\) and cancel \(n(n-1)\) to obtain \((n-2)!=n+1\).

For \(n=2,3,4,5\) the left sides are \(1,1,2,6\) and the right sides are \(3,4,5,6\). Thus \(5\) works. At \(n=6\) the left side is \(24>7\). Thereafter increasing \(n\) by one multiplies the factorial by \(n-1\ge5\) while adding only one to the right side. The unique solution is \(5\), with remainder \(5\).`,
  },
  {
    id: 21401, number: 1338, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 21 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`For the integer value of \(n\) which satisfies \(n+\log_{10}(n)=1003\), what is the remainder when \(n\) is divided by \(6\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(n\) and \(1003\) are integers, \(\log_{10}n\) must be an integer. Try the nearby power of ten \(1000=10^3\). It gives \(1000+\log_{10}1000=1000+3=1003\). Both terms increase strictly for positive \(n\), so the solution is unique. Since \(1000=6\cdot166+4\), the remainder is \(4\).`,
  },
  {
    id: 21402, number: 1339, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 22 },
    topic: "Polynomial Equations", difficulty: 3, methods: ["Quadratic Formula"],
    question: String.raw`For the values of \(n\) which satisfy \((1-n)^2+(2-n)^3+(3-n)^4=2\), the greatest one can be expressed in simplest form as \(\frac{A+\sqrt B}C\) for positive integers \(A,B,C\). What is the remainder when \(A+B+C\) is divided by \(6\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`By substitution \(2\) and \(4\) both work. Subtracting \(2\) from the left and expanding gives \(n^4-13n^3+61n^2-122n+88\). Dividing out the known factors gives \((n-2)(n-4)(n^2-7n+11)=0\).

The quadratic formula gives the remaining roots \((7\pm\sqrt5)/2\). The larger exceeds \(4\) since \(\sqrt5>1\). Thus \(A+B+C=7+5+2=14\), whose remainder on division by \(6\) is \(2\).`,
  },
  {
    id: 21403, number: 1340, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 23 },
    topic: "Trigonometry", difficulty: 3, methods: ["Trigonometric Identities"],
    question: String.raw`It is well known that for \(z\ne1\), \(\sum_{i=0}^nz^i=\frac{1-z^{n+1}}{1-z}\).

A variation of this formula within trigonometry, for \(0<\theta<2\pi\), is the following:

\(\sum_{i=0}^n\cos(i\theta)=\frac12+\frac{\sin((2n+1)\frac\theta2)}{2\sin(\frac\theta2)}\)

Given that we can represent \(\frac{\sin(\frac{9\theta}2)}{\sin(\frac\theta2)}\) as \(A\cos^4(\theta)+B\cos^3(\theta)+C\cos^2(\theta)+D\cos(\theta)+E\) (for \(A,B,C,D,E\in\mathbb Z\) and positive \(A\)), what is the value of \(A+B+C+D+E\)?`,
    choices: [String.raw`\(9\)`, String.raw`\(11\)`, String.raw`\(13\)`, String.raw`\(15\)`, "NOTA"], answer: "A",
    solution: String.raw`Take \(n=4\) so \(2n+1=9\). The identity gives \(\frac{\sin(9\theta/2)}{\sin(\theta/2)}=1+2(\cos\theta+\cos2\theta+\cos3\theta+\cos4\theta)\).

Write \(t=\cos\theta\). The next three cosines are \(2t^2-1\), \(4t^3-3t\) and \(2(2t^2-1)^2-1=8t^4-8t^2+1\). Substitution gives \(16t^4+8t^3-12t^2-4t+1\). The sum of its coefficients is the value at \(t=1\), namely \(16+8-12-4+1=9\). Equivalently, let \(\theta\) approach \(0\) in the cosine sum to get \(1+2(4)=9\).`,
  },
  {
    id: 21404, number: 1341, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 24 },
    topic: "Inequalities", difficulty: 4, methods: ["AM-GM"],
    question: String.raw`Given that there exists exactly one solution, with \(0<x<\frac\pi2\), such that

\(\frac{(\sin(x))^{2y}}{(\cos(x))^{y^2/2}}+\frac{(\cos(x))^{2y}}{(\sin(x))^{y^2/2}}=\sin(2x)\)

What is the value of \(xy\)? (hint: AM-GM)`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi8\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(s=\sin x\) and \(c=\cos x\). Both are positive, and \(0<sc\le1/2\). By AM-GM the sum on the left is at least twice the square root of its product, giving \(2sc=\sin(2x)\ge2(sc)^{y-y^2/4}\).

Because \(0<sc<1\), powers decrease as the exponent increases. Thus \(y-y^2/4\ge1\). But \(y-y^2/4=1-(y-2)^2/4\le1\), so \(y=2\) and equality must hold throughout.

Equality in AM-GM now requires \(s^4/c^2=c^4/s^2\), hence \(s^6=c^6\) and \(s=c\). This gives \(x=\pi/4\) in the interval. Both sides are then \(1\), and \(xy=(\pi/4)2=\pi/2\).`,
  },
  {
    id: 21405, number: 1342, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 25 },
    topic: "Trigonometry", difficulty: 3, methods: ["Inverse Functions"],
    question: String.raw`In the world of quantitative finance, a copula is a function that allows us to understand the relationship between two or more variables, particularly how they are connected or “coupled” together. Imagine you have two different things, like the prices of two different stocks. A copula helps us describe how the prices of stock A may be related to the prices of stock B.

For this problem, consider the following function: \(C(u,v)=\frac1{2\pi}\arccos(\cos(2\pi u)\cos(2\pi v))\), where \(u,v\in[0,1]\).

Suppose \(u=\frac1{2\pi}\arccos(\theta)\) and \(v=\frac1{2\pi}\arctan(\theta)\) for \(\theta=\frac13\). What is \(\tan(2\pi C(u,v))\)?`,
    choices: [String.raw`\(\frac13\)`, String.raw`\(\frac{2\sqrt2}3\)`, String.raw`\(2\sqrt2\)`, String.raw`\(3\)`, "NOTA"], answer: "D",
    solution: String.raw`We have \(\cos(2\pi u)=\cos(\arccos\theta)=\theta\). For \(2\pi v=\arctan\theta\), use a right triangle with opposite side \(\theta\) and adjacent side \(1\). Then \(\cos(2\pi v)=1/\sqrt{1+\theta^2}\).

It follows that \(2\pi C(u,v)=\arccos(\theta/\sqrt{1+\theta^2})\). This acute angle has adjacent side \(\theta\) and opposite side \(1\) in the same triangle, so its tangent is \(1/\theta=3\).`,
  },
  {
    id: 21406, number: 1343, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 26 },
    topic: "Trigonometry", difficulty: 2, methods: ["Inverse Functions"],
    question: String.raw`In the world of quantitative finance, a copula is a function that allows us to understand the relationship between two or more variables, particularly how they are connected or “coupled” together. Imagine you have two different things, like the prices of two different stocks. A copula helps us describe how the prices of stock A may be related to the prices of stock B.

For this problem, consider the following function: \(C(u,v)=\frac1{2\pi}\arccos(\cos(2\pi u)\cos(2\pi v))\), where \(u,v\in[0,1]\).

Compute the following summation: \(2\pi\sum_{k=0}^4 C(\frac k4,\frac{4-k}4)\)`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, String.raw`\(\frac{3\pi}2\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`The outside \(2\pi\) cancels the coefficient in \(C\). The cosine arguments are \(k\pi/2\) and \(2\pi-k\pi/2\), which have equal cosines. Each term is therefore \(\arccos(\cos^2(k\pi/2))\).

For \(k=0,2,4\) the squared cosine is \(1\), giving \(\arccos1=0\). For \(k=1,3\) it is \(0\), giving \(\arccos0=\pi/2\). The sum is \(0+\pi/2+0+\pi/2+0=\pi\).`,
  },
  {
    id: 21407, number: 1344, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 4, methods: ["Product-to-Sum Identity"],
    question: String.raw`In the world of quantitative finance, a copula is a function that allows us to understand the relationship between two or more variables, particularly how they are connected or “coupled” together. Imagine you have two different things, like the prices of two different stocks. A copula helps us describe how the prices of stock A may be related to the prices of stock B.

For this problem, consider the following function: \(C(u,v)=\frac1{2\pi}\arccos(\cos(2\pi u)\cos(2\pi v))\), where \(u,v\in[0,1]\).

If \(C(u,v)=u-v=\frac13\), find the sum of all possible \(uv\).`,
    choices: [String.raw`\(\frac23\)`, String.raw`\(\frac34\)`, String.raw`\(\frac76\)`, String.raw`\(\frac{25}{18}\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(2\pi C(u,v)=2\pi/3\), \(\cos(2\pi u)\cos(2\pi v)=-1/2\). Product-to-sum gives \(\cos(2\pi(u+v))+\cos(2\pi(u-v))=-1\). The second cosine is \(-1/2\), so the first is also \(-1/2\).

The condition \(u-v=1/3\) with \(0\le u,v\le1\) gives \(1/3\le u+v\le5/3\). In this range the possible sums are \(1/3,2/3,4/3,5/3\). Solving for the two coordinates from their sum and difference gives \((1/3,0),\allowbreak(1/2,1/6),\allowbreak(5/6,1/2),\allowbreak(1,2/3)\).

The products sum to \(0+1/12+5/12+2/3=7/6\).`,
  },
  {
    id: 21408, number: 1345, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 28 },
    topic: "Algebra", difficulty: 2, methods: [],
    question: String.raw`The domain and range of \(f(N)=\sqrt{3^2+\sqrt{2^2+\sqrt{1^2+N}}}\) are contained within the positive integers. Find the sum of the digits of the smallest possible value of \(N\).`,
    choices: [String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(14\)`, "NOTA"], answer: "A",
    solution: String.raw`The outer radicand is greater than \(9\), so the smallest possible integer output is \(4\). Every square root here increases with its input, so if \(4\) is attained it yields the smallest \(N\).

Working inward, \(16=9+\sqrt{4+\sqrt{1+N}}\) gives \(\sqrt{4+\sqrt{1+N}}=7\). Square again to get \(\sqrt{1+N}=49-4=45\). Hence \(N=45^2-1=2024\), a positive integer that checks by substitution. Its digit sum is \(2+0+2+4=8\).`,
  },
  {
    id: 21409, number: 1346, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 29 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Distance Formula"],
    question: String.raw`A circle passes through the points \((1,3)\), \((7,15)\), and \((31,123)\). Which of the following is closest to its radius?`,
    choices: [String.raw`\(200\)`, String.raw`\(225\)`, String.raw`\(250\)`, String.raw`\(275\)`, "NOTA"], answer: "C",
    solution: String.raw`Connect the first point to each of the others. The resulting chords have midpoints \((4,9)\) and \((16,63)\) and slopes \(12/6=2\) and \(120/30=4\). The center lies on their perpendicular bisectors, which have slopes \(-1/2\) and \(-1/4\).

Using the midpoints gives \(y=-x/2+11\) and \(y=-x/4+67\). Equating these gives \(x=-224\), then \(y=123\). The radius to \((31,123)\) is horizontal and has length \(31-(-224)=255\). The closest choice is \(250\).`,
  },
  {
    id: 21410, number: 1347, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 30 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`If \(\tan(1)=x\), which of the following is a possible value of \(x\)?`,
    choices: [String.raw`\(\frac\pi4\)`, String.raw`\(\frac{11\pi}4\)`, String.raw`\(\frac{83\pi}4\)`, String.raw`\(\frac{845\pi}4\)`, "NOTA"], answer: "E",
    solution: String.raw`The argument is \(1\) radian. Since \(\pi/4<1<\pi/3\) and tangent increases on this interval, \(1=\tan(\pi/4)<x<\tan(\pi/3)=\sqrt3\). Choice A is less than \(1\), while the remaining numerical choices are all at least \(11\pi/4>\sqrt3\). None can equal \(x\).`,
  },
];
