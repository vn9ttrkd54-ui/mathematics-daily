import type { Question } from "@/types/question";

export const muState2026IntegrationQuestions: Question[] = [
  {
    id: 11073, number: 950, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 1 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Reverse Power Rule"],
    question: String.raw`Evaluate \(\int_1^3(x^2-4x+6)\,dx\).`,
    choices: [String.raw`\(\frac{14}3\)`, String.raw`\(\frac{20}3\)`, String.raw`\(\frac{22}3\)`, String.raw`\(8\)`, "NOTA"], answer: "A",
    solution: String.raw`Integrate each term by increasing its exponent by one and dividing by the new exponent. An antiderivative is \(F(x)=x^3/3-2x^2+6x\). At the upper bound \(F(3)=9-18+18=9\), and at the lower bound \(F(1)=1/3-2+6=13/3\). Subtracting gives \(9-13/3=14/3\).`,
  },
  {
    id: 11074, number: 951, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 2 },
    topic: "Definite Integrals", difficulty: 1, methods: ["U-Substitution"],
    question: String.raw`Find the value of \(\int_0^{\pi/4}\frac{\sec^2 x}{1+\tan x}\,dx\).`,
    choices: [String.raw`\(\ln2\)`, String.raw`\(2\ln2\)`, String.raw`\(\ln(\sqrt2)\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`The numerator is the derivative of the denominator. Let \(u=1+\tan x\), so \(du=\sec^2 x\,dx\). At \(x=0\) we have \(u=1\), and at \(x=\pi/4\) we have \(u=2\). The integral becomes \(\int_1^2du/u=[\ln u]_1^2=\ln2-\ln1=\ln2\).`,
  },
  {
    id: 11075, number: 952, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 3 },
    topic: "Definite Integrals", difficulty: 1, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\int_0^1xe^{x^2}\,dx\).`,
    choices: [String.raw`\(e-1\)`, String.raw`\(\frac{e-1}2\)`, String.raw`\(\frac e2\)`, String.raw`\(2e\)`, "NOTA"], answer: "B",
    solution: String.raw`Choose \(u=x^2\) because the derivative of the exponent is \(2x\) and the integrand contains \(x\,dx\). Then \(x\,dx=du/2\) and the new bounds are \(0^2=0\) and \(1^2=1\). Hence the integral is \(\frac12\int_0^1 e^u\,du=\frac12(e^1-e^0)=(e-1)/2\).`,
  },
  {
    id: 11076, number: 953, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 4 },
    topic: "Area Between Curves", difficulty: 2, methods: ["Symmetry"],
    question: String.raw`Find the area of the region bounded by \(y=\sin x\) and \(y=\cos x\) on the interval \([0,\pi/2]\).`,
    choices: [String.raw`\(2\sqrt2-2\)`, String.raw`\(\sqrt2-1\)`, String.raw`\(2\sqrt2\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`The curves cross at \(x=\pi/4\), since \(\tan x=1\) there. Cosine is larger on the first half and sine is larger on the second. The areas are equal because replacing \(x\) by \(\pi/2-x\) exchanges sine and cosine.

Thus the area is \(2\int_0^{\pi/4}(\cos x-\sin x)\,dx=2[\sin x+\cos x]_0^{\pi/4}=2(\sqrt2-1)=2\sqrt2-2\).`,
  },
  {
    id: 11077, number: 954, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 5 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`Evaluate \(\int_0^\pi|\cos x|\,dx\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`Cosine is nonnegative from \(0\) to \(\pi/2\) and nonpositive from \(\pi/2\) to \(\pi\). Removing the absolute value therefore gives \(\int_0^{\pi/2}\cos x\,dx-\int_{\pi/2}^\pi\cos x\,dx\). Using \(\sin x\) as the antiderivative, this equals \((1-0)-(0-1)=2\).`,
  },
  {
    id: 11078, number: 955, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 6 },
    topic: "Fundamental Theorem of Calculus", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`Let \(F(x)=\int_0^{x^2}\sqrt{t^2+9}\,dt\). Find \(F'(2)\).`,
    choices: [String.raw`\(10\)`, String.raw`\(20\)`, String.raw`\(4\sqrt{13}\)`, String.raw`\(2\sqrt{13}\)`, "NOTA"], answer: "B",
    solution: String.raw`By the fundamental theorem of calculus, the derivative with respect to the upper limit is the integrand at that limit. Here the upper limit is \(x^2\), so the chain rule also gives a factor of \(2x\). Thus \(F'(x)=2x\sqrt{(x^2)^2+9}\) and \(F'(2)=4\sqrt{16+9}=4\cdot5=20\).`,
  },
  {
    id: 11079, number: 956, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 7 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Partial Fractions"],
    question: String.raw`Evaluate \(\int_0^1\frac1{x^2-x-2}\,dx\).`,
    choices: [String.raw`\(\ln2\)`, String.raw`\(\frac13\ln2\)`, String.raw`\(\frac23\ln2\)`, String.raw`\(-\frac23\ln2\)`, "NOTA"], answer: "D",
    solution: String.raw`Factor \(x^2-x-2=(x-2)(x+1)\). Subtracting \(1/(x+1)\) from \(1/(x-2)\) gives \(3/[(x-2)(x+1)]\), so the integrand is one third of that difference.

An antiderivative is \(\frac13(\ln|x-2|-\ln|x+1|)\). At \(x=1\) it is \(-\frac13\ln2\) and at \(x=0\) it is \(\frac13\ln2\). The difference is \(-\frac23\ln2\).`,
  },
  {
    id: 11080, number: 957, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 8 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution", "Trigonometric Identities"],
    question: String.raw`Compute \(\int_0^{\pi/2}\sin^3x\cos^2x\,dx\).`,
    choices: [String.raw`\(\frac1{15}\)`, String.raw`\(\frac2{15}\)`, String.raw`\(\frac4{15}\)`, String.raw`\(\frac15\)`, "NOTA"], answer: "B",
    solution: String.raw`Save one factor of \(\sin x\) for the differential and write \(\sin^2x=1-\cos^2x\). Let \(u=\cos x\), so \(du=-\sin x\,dx\). As \(x\) goes from \(0\) to \(\pi/2\), \(u\) decreases from \(1\) to \(0\).

Reversing the bounds absorbs the minus sign. The integral becomes \(\int_0^1(u^2-u^4)\,du=[u^3/3-u^5/5]_0^1=1/3-1/5=2/15\).`,
  },
  {
    id: 11081, number: 958, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 9 },
    topic: "Improper Integrals", difficulty: 1, methods: ["Completing the Square"],
    question: String.raw`Find the value of \(\int_0^\infty\frac{dx}{x^2+2x+2}\).`,
    choices: [String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\frac{3\pi}4\)`, String.raw`\(\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`Complete the square to get \(x^2+2x+2=(x+1)^2+1\). Since the derivative of \(\arctan u\) is \(1/(1+u^2)\), integration up to a finite upper bound \(b\) gives \(\arctan(b+1)-\arctan1\). As \(b\to\infty\), this approaches \(\pi/2-\pi/4=\pi/4\).`,
  },
  {
    id: 11082, number: 959, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 10 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Reflection"],
    question: String.raw`Evaluate \(\int_0^{\pi/2}\frac{\sqrt{\sin x}}{\sqrt{\sin x}+\sqrt{\cos x}}\,dx\).`,
    choices: [String.raw`\(\pi\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`Call the integral \(I\). Reflecting the interval by \(u=\pi/2-x\) interchanges sine and cosine and leaves the denominator unchanged. After reversing the bounds we have \(I=\int_0^{\pi/2}\frac{\sqrt{\cos u}}{\sqrt{\cos u}+\sqrt{\sin u}}\,du\).

Add the two versions of \(I\). The numerators now sum to the denominator, so \(2I=\int_0^{\pi/2}1\,dx=\pi/2\), giving \(I=\pi/4\).`,
  },
  {
    id: 11083, number: 960, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 11 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Integration by Parts"],
    question: String.raw`Evaluate \(\int_1^e\frac{\ln x}{x^2}\,dx\).`,
    choices: [String.raw`\(1-\frac2e\)`, String.raw`\(\frac1e\)`, String.raw`\(\frac2e\)`, String.raw`\(1-\frac1e\)`, "NOTA"], answer: "A",
    solution: String.raw`Integrate by parts with \(u=\ln x\) and \(dv=x^{-2}\,dx\), so \(du=dx/x\) and \(v=-1/x\). The integral becomes \([-\ln x/x]_1^e+\int_1^ex^{-2}\,dx\).

The boundary term is \(-1/e\) since \(\ln1=0\). The remaining integral is \([-1/x]_1^e=1-1/e\). Adding gives \(1-2/e\).`,
  },
  {
    id: 11084, number: 961, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 12 },
    topic: "Improper Integrals", difficulty: 2, methods: ["Trigonometric Substitution", "Half-Angle Identity"],
    question: String.raw`Find the value of \(\int_0^1\frac{x^2}{\sqrt{1-x^2}}\,dx\).`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi8\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "B",
    solution: String.raw`Set \(x=\sin\theta\) with \(0\le\theta<\pi/2\). Then \(dx=\cos\theta\,d\theta\) and the square root equals \(\cos\theta\), so these factors cancel. As \(x\to1^-\) the angle tends to \(\pi/2\).

The integral becomes \(\int_0^{\pi/2}\sin^2\theta\,d\theta=\frac12\int_0^{\pi/2}(1-\cos2\theta)\,d\theta\). The sine term in the antiderivative vanishes at both endpoints, leaving \(\pi/4\).`,
  },
  {
    id: 11085, number: 962, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 13 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Power Series", "Partial Fractions"],
    question: String.raw`Compute \(\int_0^1\ln(x)\ln(1-x)\,dx\).`,
    choices: [String.raw`\(2-\frac{\pi^2}6\)`, String.raw`\(\frac{\pi^2}6-2\)`, String.raw`\(2+\frac{\pi^2}6\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`Expand \(-\ln(1-x)=\sum_{n=1}^\infty x^n/n\) for \(0<x<1\). Multiplying by \(-\ln x\) gives nonnegative terms, so we may integrate term by term by monotone convergence. Integration by parts gives \(\int_0^1 x^n(-\ln x)\,dx=1/(n+1)^2\), since \(x^{n+1}\ln x\to0\) at zero.

We need \(\sum_{n=1}^\infty1/[n(n+1)^2]\). Split each term into \(1/n-1/(n+1)-1/(n+1)^2\). The first difference telescopes to \(1\), and the squares sum to \(\pi^2/6-1\). The answer is \(2-\pi^2/6\).`,
  },
  {
    id: 11086, number: 963, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 14 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Reflection", "U-Substitution"],
    question: String.raw`Find the value of \(I=\int_0^\pi\frac{x\sin x}{1+\cos^2x}\,dx\).`,
    choices: [String.raw`\(\frac{\pi^2}2\)`, String.raw`\(\frac{\pi^2}4\)`, String.raw`\(\frac{\pi^2}8\)`, String.raw`\(\frac\pi4\)`, "NOTA"], answer: "B",
    solution: String.raw`Substitute \(x=\pi-u\). Since \(\sin(\pi-u)=\sin u\) and \(\cos^2(\pi-u)=\cos^2u\), this replaces the factor \(x\) by \(\pi-x\) without changing the other factors. Adding the two forms gives \(2I=\pi\int_0^\pi\frac{\sin x}{1+\cos^2x}\,dx\).

Set \(v=\cos x\), so \(dv=-\sin x\,dx\). Then \(2I=\pi\int_{-1}^1\frac{dv}{1+v^2}=\pi(\pi/4+\pi/4)=\pi^2/2\), hence \(I=\pi^2/4\).`,
  },
  {
    id: 11087, number: 964, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 15 },
    topic: "Improper Integrals", difficulty: 2, methods: ["Completing the Square", "Gaussian Integral"],
    question: String.raw`Evaluate \(\int_{-\infty}^\infty e^{-x^2+4x}\,dx\).`,
    choices: [String.raw`\(\sqrt\pi\)`, String.raw`\(2\sqrt\pi\)`, String.raw`\(e^2\sqrt\pi\)`, String.raw`\(e^4\sqrt\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`Complete the square in the exponent. Since \(-x^2+4x=-(x-2)^2+4\), the integrand becomes \(e^4e^{-(x-2)^2}\). Pull out the constant \(e^4\) and substitute \(u=x-2\).

A translation leaves the infinite endpoints unchanged, so we obtain \(e^4\int_{-\infty}^\infty e^{-u^2}\,du\). The standard Gaussian integral equals \(\sqrt\pi\), giving \(e^4\sqrt\pi\).`,
  },
  {
    id: 11088, number: 965, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 16 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Changing the Order of Integration"],
    question: String.raw`Compute the integral \(\int_0^1\frac{x^7-1}{\ln x}\,dx\).`,
    choices: [String.raw`\(\ln7\)`, String.raw`\(\ln8\)`, String.raw`\(7\)`, String.raw`\(8\)`, "NOTA"], answer: "B",
    solution: String.raw`For \(0<x<1\), integrating \(x^t\) with respect to \(t\) gives \(\int_0^7 x^t\,dt=[x^t/\ln x]_0^7=(x^7-1)/\ln x\). The integrand of the resulting double integral is nonnegative, so the order of integration may be reversed.

Integrate with respect to \(x\) first to obtain \(\int_0^7(\int_0^1x^t\,dx)\,dt=\int_0^7\frac{dt}{t+1}=[\ln(t+1)]_0^7=\ln8\).`,
  },
  {
    id: 11089, number: 966, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 17 },
    topic: "Improper Integrals", difficulty: 3, methods: ["U-Substitution", "Symmetry"],
    question: String.raw`Evaluate \(\int_0^\infty\frac{\ln x}{x^2+a^2}\,dx\) for \(a>0\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac{\pi\ln a}{2a}\)`, String.raw`\(\frac{\ln a}a\)`, String.raw`\(\pi\ln a\)`, "NOTA"], answer: "B",
    solution: String.raw`Substitute \(x=at\). The integral becomes \(\frac1a\int_0^\infty\frac{\ln a+\ln t}{1+t^2}\,dt\). The constant part contributes \(\frac{\ln a}a[\arctan t]_0^\infty=\frac{\pi\ln a}{2a}\).

For \(J=\int_0^\infty\frac{\ln t}{1+t^2}\,dt\), use \(t=1/u\). Reversing bounds gives \(J=\int_0^\infty\frac{-\ln u}{1+u^2}\,du=-J\). This integral converges absolutely since \(|\ln t|\) is integrable near zero and the reciprocal substitution handles infinity. Thus \(J=0\), leaving just the constant part.`,
  },
  {
    id: 11090, number: 967, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 18 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Integration by Parts", "Double-Angle Identity"],
    question: String.raw`Find the value of \(\int_0^\infty\frac{\sin^2x}{x^2}\,dx\).`,
    choices: [String.raw`\(\pi\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(1\)`, "NOTA"], answer: "B",
    solution: String.raw`Integrate by parts with \(u=\sin^2x\) and \(dv=dx/x^2\). Then \(du=\sin(2x)\,dx\) and \(v=-1/x\). The boundary term \(-\sin^2x/x\) tends to zero at infinity by boundedness and at zero since \(\sin x\sim x\).

This leaves \(\int_0^\infty\frac{\sin(2x)}x\,dx\). Substitute \(t=2x\) to obtain the Dirichlet integral \(\int_0^\infty\sin t\,dt/t=\pi/2\).

To see the value, insert \(e^{-st}\) with \(s>0\) and call the result \(F(s)\). Differentiating gives \(F'(s)=-\int_0^\infty e^{-st}\sin t\,dt=-1/(1+s^2)\). Since \(|F(s)|\le1/s\), we get \(F(s)=\pi/2-\arctan s\). The tails beyond \(R\) are bounded by \(2/R\) uniformly for \(s\ge0\) by integration by parts, so letting \(s\downarrow0\) gives \(\pi/2\).`,
  },
  {
    id: 11091, number: 968, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 19 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Trigonometric Substitution", "Reflection"],
    question: String.raw`Compute \(\int_0^1\frac{\ln(1+x)}{1+x^2}\,dx\).`,
    choices: [String.raw`\(\frac{\pi\ln2}2\)`, String.raw`\(\frac{\pi\ln2}4\)`, String.raw`\(\frac{\pi\ln2}8\)`, String.raw`\(\frac\pi4\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(x=\tan t\) to cancel the denominator against \(dx=\sec^2t\,dt\). Thus \(I=\int_0^{\pi/4}\ln(1+\tan t)\,dt\). Reflect the interval by replacing \(t\) with \(\pi/4-t\).

Since \(\tan(\pi/4-t)=(1-\tan t)/(1+\tan t)\), the reflected logarithm is \(\ln(2/(1+\tan t))\). Adding the original and reflected forms gives \(2I=\int_0^{\pi/4}\ln2\,dt=\pi\ln2/4\). Hence \(I=\pi\ln2/8\).`,
  },
  {
    id: 11092, number: 969, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 20 },
    topic: "Improper Integrals", difficulty: 3, methods: ["U-Substitution", "Symmetry"],
    question: String.raw`Evaluate \(\int_0^\infty\frac{dx}{(1+x^2)(1+x^\pi)}\).`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(1\)`, String.raw`\(\frac\pi8\)`, "NOTA"], answer: "B",
    solution: String.raw`Call the integral \(I\). Under \(x=1/u\), the factor \(dx/(1+x^2)\) becomes \(-du/(1+u^2)\), and \(1/(1+x^\pi)\) becomes \(u^\pi/(1+u^\pi)\). Reversing the bounds removes the minus sign.

Add this version of \(I\) to the original. The two numerators sum to \(1+u^\pi\), canceling that factor. Thus \(2I=\int_0^\infty du/(1+u^2)=[\arctan u]_0^\infty=\pi/2\), so \(I=\pi/4\).`,
  },
  {
    id: 11093, number: 970, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 21 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Telescoping"],
    question: String.raw`Find the value of \(\int_0^1\left\{\frac1x\right\}\,dx\), where \(\{\cdot\}\) denotes the fractional part function. For the answer choices, define \(\gamma=\lim_{n\to\infty}\left[\left(\sum_{k=1}^n\frac1k\right)-\ln n\right]\).`,
    choices: [String.raw`\(1-\gamma\)`, String.raw`\(1+\gamma\)`, String.raw`\(\gamma\)`, String.raw`\(\ln(2\pi)\)`, "NOTA"], answer: "A",
    solution: String.raw`On \(1/(k+1)<x\le1/k\) the fractional part is \(1/x-k\). Its integral on that interval is \(\ln((k+1)/k)-k(1/k-1/(k+1))=\ln((k+1)/k)-1/(k+1)\).

Sum for \(k=1,\ldots,n-1\). The logarithms telescope to \(\ln n\), and the other terms sum to \(1-\sum_{k=1}^n1/k\). The omitted interval \((0,1/n)\) contributes at most \(1/n\) since fractional parts are bounded by \(1\). Letting \(n\to\infty\) gives \(1-\gamma\).`,
  },
  {
    id: 11094, number: 971, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 22 },
    topic: "Improper Integrals", difficulty: 3, methods: ["Reflection", "Double-Angle Identity"],
    question: String.raw`Compute \(\int_0^{\pi/2}\ln(\sin x)\,dx\).`,
    choices: [String.raw`\(-\pi\ln2\)`, String.raw`\(-\frac\pi2\ln2\)`, String.raw`\(\frac\pi2\ln2\)`, String.raw`\(0\)`, "NOTA"], answer: "B",
    solution: String.raw`Write the integral as \(I\). It converges because \(\sin x\sim x\) near zero and \(\ln x\) is integrable there. Reflecting about \(\pi/4\) gives \(I=\int_0^{\pi/2}\ln(\cos x)\,dx\).

Add the two expressions and use \(\sin x\cos x=\sin(2x)/2\). Then \(2I=\frac12\int_0^\pi\ln(\sin u)\,du-\frac\pi2\ln2\) after setting \(u=2x\). By symmetry about \(\pi/2\) the new integral is \(2I\). Thus \(2I=I-\frac\pi2\ln2\), giving \(I=-\frac\pi2\ln2\).`,
  },
  {
    id: 11095, number: 972, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 23 },
    topic: "Improper Integrals", difficulty: 3, methods: ["Geometric Series", "Integration by Parts"],
    question: String.raw`Evaluate \(\int_0^\infty\frac{x}{e^x-1}\,dx\).`,
    choices: [String.raw`\(\frac{\pi^2}3\)`, String.raw`\(\frac{\pi^2}6\)`, String.raw`\(\frac{\pi^2}{12}\)`, String.raw`\(1\)`, "NOTA"], answer: "B",
    solution: String.raw`For \(x>0\), \(1/(e^x-1)=e^{-x}/(1-e^{-x})=\sum_{n=1}^\infty e^{-nx}\). Since the terms are nonnegative, we may integrate the sum term by term.

For each \(n\), integration by parts gives \(\int_0^\infty xe^{-nx}\,dx=[-xe^{-nx}/n]_0^\infty+\frac1n\int_0^\infty e^{-nx}\,dx=1/n^2\). Summing yields the Basel series \(\sum_{n=1}^\infty1/n^2=\pi^2/6\).`,
  },
  {
    id: 11096, number: 973, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 24 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Reflection"],
    question: String.raw`Find the value of \(\int_0^{\pi/2}\frac1{1+\tan^{\sqrt{2026}}x}\,dx\).`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(1\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`Let \(p=\sqrt{2026}\) and call the integral \(I\). On the open interval the tangent is positive, so reflecting \(x\) to \(\pi/2-x\) changes \(\tan^p x\) into its reciprocal. Hence \(I=\int_0^{\pi/2}\frac{\tan^p x}{1+\tan^p x}\,dx\).

Adding this form to the original makes the integrand identically \(1\) in the interior. Both integrands are bounded, so the endpoint limits cause no difficulty. Thus \(2I=\pi/2\) and \(I=\pi/4\).`,
  },
  {
    id: 11097, number: 974, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 25 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Changing the Order of Integration", "U-Substitution"],
    question: String.raw`Compute \(\int_0^\infty\frac{\arctan(\pi x)-\arctan(x)}x\,dx\).`,
    choices: [String.raw`\(\frac\pi2\ln\pi\)`, String.raw`\(\pi\ln\pi\)`, String.raw`\(\ln\pi\)`, String.raw`\(0\)`, "NOTA"], answer: "A",
    solution: String.raw`The derivative of \(\arctan(tx)\) with respect to \(t\) is \(x/(1+t^2x^2)\). Thus the integrand equals \(\int_1^\pi\frac{dt}{1+t^2x^2}\). Since the integrand is nonnegative, we can switch the order of integration.

For fixed \(t\), substitute \(u=tx\) to obtain \(\int_0^\infty\frac{dx}{1+t^2x^2}=\frac1t[\arctan u]_0^\infty=\pi/(2t)\). Integrating this from \(1\) to \(\pi\) gives \(\frac\pi2\ln\pi\).`,
  },
  {
    id: 11098, number: 975, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 26 },
    topic: "Definite Integrals", difficulty: 3, methods: [],
    question: String.raw`Evaluate \(\int_0^1\frac{x^4(1-x)^4}{1+x^2}\,dx\).`,
    choices: [String.raw`\(\frac{22}7-\pi\)`, String.raw`\(\pi-\frac{22}7\)`, String.raw`\(\frac{22}7+\pi\)`, String.raw`\(0\)`, "NOTA"], answer: "A",
    solution: String.raw`Expanding the numerator gives \(x^8-4x^7+6x^6-4x^5+x^4\). Dividing by \(1+x^2\) gives the integrand \(x^6-4x^5+5x^4-4x^2+4-\frac4{1+x^2}\), which we can check by multiplying back.

Integrating term by term from \(0\) to \(1\) yields \(\frac17-\frac46+\frac55-\frac43+4-4\arctan1\). Since \(\arctan1=\pi/4\), this simplifies to \(22/7-\pi\).`,
  },
  {
    id: 11099, number: 976, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 27 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Reflection", "U-Substitution"],
    question: String.raw`Let \(I=\int_0^{\pi/2}\frac{\cos x}{1+\sin x\cos x}\,dx\). Find \(I\).`,
    choices: [String.raw`\(\frac\pi{3\sqrt3}\)`, String.raw`\(\frac{2\pi}{3\sqrt3}\)`, String.raw`\(\frac\pi{\sqrt3}\)`, String.raw`\(\frac{4\pi}{3\sqrt3}\)`, "NOTA"], answer: "E",
    solution: String.raw`Reflect \(x\) to \(\pi/2-x\) and add the resulting integral to the original. Then \(2I=\int_0^{\pi/2}\frac{\sin x+\cos x}{1+\sin x\cos x}\,dx\). Set \(u=\sin x-\cos x\), so \(du=(\sin x+\cos x)\,dx\) and \(u^2=1-2\sin x\cos x\).

The denominator becomes \((3-u^2)/2\). Thus \(I=\int_{-1}^1\frac{du}{3-u^2}=\left[\frac1{2\sqrt3}\ln\frac{\sqrt3+u}{\sqrt3-u}\right]_{-1}^1\). This equals \(\frac1{\sqrt3}\ln\frac{\sqrt3+1}{\sqrt3-1}=\frac{\ln(2+\sqrt3)}{\sqrt3}\), which is NOTA.`,
  },
  {
    id: 11100, number: 977, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 28 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Power Series"],
    question: String.raw`Evaluate \(\int_0^1\frac{\ln(1+x)}x\,dx\).`,
    choices: [String.raw`\(-\frac{\pi^2}6\)`, String.raw`\(-\frac{\pi^2}{12}\)`, String.raw`\(-\frac{\pi^2}8\)`, String.raw`\(-\frac{\pi^2}4\)`, "NOTA"], answer: "E",
    solution: String.raw`The integrand is positive for \(0<x\le1\) and has limit \(1\) at zero. Thus the integral is positive, ruling out all four negative choices.

For the exact value, expand \(\ln(1+x)/x=\sum_{n=1}^\infty(-1)^{n+1}x^{n-1}/n\). The alternating remainder is bounded by \(1/(N+1)\) uniformly on \([0,1]\), so integration gives \(\sum_{n=1}^\infty(-1)^{n+1}/n^2\). Subtract twice the even terms from the Basel sum to get \((1-2/4)\pi^2/6=\pi^2/12\). Choose NOTA.`,
  },
  {
    id: 11101, number: 978, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 29 },
    topic: "Improper Integrals", difficulty: 3, methods: ["U-Substitution", "Symmetry"],
    question: String.raw`Compute \(\int_0^\infty\frac{dx}{x^4+1}\).`,
    choices: [String.raw`\(\frac{\pi\sqrt2}2\)`, String.raw`\(\frac{\pi\sqrt2}4\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\pi\sqrt2\)`, "NOTA"], answer: "B",
    solution: String.raw`Let the integral be \(I\). Substitution of \(x=1/t\) gives \(I=\int_0^\infty t^2/(1+t^4)\,dt\). Add the two forms and divide numerator and denominator by \(x^2\) to obtain \(2I=\int_0^\infty\frac{1+1/x^2}{(x-1/x)^2+2}\,dx\).

Set \(u=x-1/x\). Its derivative is the numerator and its range is the entire real line. Thus \(2I=\int_{-\infty}^\infty\frac{du}{u^2+2}=\frac1{\sqrt2}[\arctan(u/\sqrt2)]_{-\infty}^\infty=\pi/\sqrt2\), giving \(I=\pi\sqrt2/4\).`,
  },
  {
    id: 11102, number: 979, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Integration", questionNumber: 30 },
    topic: "Limits", difficulty: 4, methods: ["Squeeze Theorem"],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\int_0^1nx^nf(x)\,dx\), where \(f(x)\) is continuous on \([0,1]\).`,
    choices: [String.raw`\(0\)`, String.raw`\(f(0)\)`, String.raw`\(f(1)\)`, String.raw`\(\int_0^1 f(x)\,dx\)`, "NOTA"], answer: "C",
    solution: String.raw`The weight has total integral \(\int_0^1nx^n\,dx=n/(n+1)\to1\). To replace \(f(x)\) by \(f(1)\), choose \(0<c<1\) so that \(|f(x)-f(1)|<\varepsilon\) for \(c\le x\le1\), using continuity.

On \([0,c]\) the difference is bounded by some \(M\), so the weighted error there is at most \(Mnc^{n+1}/(n+1)\to0\). On \([c,1]\) it is at most \(\varepsilon\) times the total weight, hence at most \(\varepsilon\). As \(\varepsilon\) is arbitrary the error tends to zero, leaving \(\lim_{n\to\infty}f(1)n/(n+1)=f(1)\).`,
  },
];
