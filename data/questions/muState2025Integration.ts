import type { Question } from "@/types/question";

export const muState2025IntegrationQuestions: Question[] = [
  {
    id: 11254, number: 1131, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 1 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Integration"],
    question: String.raw`Evaluate \(\displaystyle\int_{-1}^2(3x^5+2x^3+6)\,dx\).`,
    choices: [String.raw`\(48\)`, String.raw`\(43\)`, String.raw`\(57\)`, String.raw`\(52\)`, "NOTA"], answer: "C",
    solution: String.raw`Using the power rule, we can integrate each term separately. The first term contributes \(3x^6/6=x^6/2\), the second contributes \(2x^4/4=x^4/2\), and the constant contributes \(6x\).

Thus an antiderivative is \(F(x)=x^6/2+x^4/2+6x\). Both powers are even, so \(F(-1)=1/2+1/2-6=-5\). At the other endpoint, \(F(2)=32+8+12=52\). Subtract the lower value to obtain \(52-(-5)=57\).`,
  },
  {
    id: 11255, number: 1132, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 2 },
    topic: "Riemann Sums", difficulty: 2, methods: ["Riemann Sums", "Logarithms"],
    question: String.raw`Jaithra isn’t the best at integrals and needs your help! He knows you can find the actual solution to \(\int_3^{15}\ln(x)\,dx\) with pure integration but isn’t sure how. Instead, he decides to approximate the integral using a left-hand Riemann sum with four intervals of equal width. Help Jaithra out and find this approximation.`,
    choices: [String.raw`\(5\ln(3)+\ln(2)+\ln(5)\)`, String.raw`\(15\ln(3)+3\ln(2)+3\ln(5)\)`, String.raw`\(5\ln(3)+3\ln(2)\)`, String.raw`\(15\ln(3)+9\ln(2)\)`, "NOTA"], answer: "D",
    solution: String.raw`The width of each rectangle is \((15-3)/4=3\). Since it’s a left-hand Riemann sum, the only \(x\)-values we care about are \(3,6,9,\) and \(12\). The point \(15\) is the right endpoint of the last rectangle.

Adding the heights and multiplying by the width yields \(3(\ln3+\ln6+\ln9+\ln12)\). Factor \(6=2\cdot3\), \(9=3^2\), and \(12=2^2\cdot3\). The sum inside the parentheses is \(5\ln3+3\ln2\), so the approximation is \(15\ln3+9\ln2\).`,
  },
  {
    id: 11256, number: 1133, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 3 },
    topic: "Applications of Integration", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Anish has a goal in mind: to become the next integration bee champion. He only has a couple hours left until the competition begins and needs your help on a very confusing question! Find the average value of the function \(f(x)=x(x+1)^2\) over the interval \([-1,1]\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac{10}3\)`, String.raw`\(2\)`, String.raw`\(\frac{20}3\)`, "NOTA"], answer: "E",
    solution: String.raw`The average value is \(\frac1{b-a}\int_a^bf(x)\,dx\). The interval has length \(2\), so we need \(\frac12\int_{-1}^1x(x+1)^2\,dx\). Substitute \(u=x+1\), giving \(x=u-1\) and bounds \(0\) and \(2\).

Expand to obtain \(\frac12\int_0^2(u^3-u^2)\,du\). An antiderivative including the factor \(\frac12\) is \(u^4/8-u^3/6\). At \(u=2\) it equals \(2-8/6=2/3\), and at \(u=0\) both terms vanish. The average is \(2/3\), which is not listed.`,
  },
  {
    id: 11257, number: 1134, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 4 },
    topic: "Definite Integrals", difficulty: 1, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^4 xe^{x^2}\,dx\).`,
    choices: [String.raw`\(\frac{e^{16}-1}2\)`, String.raw`\(e^{16}-1\)`, String.raw`\(e^{16}\)`, String.raw`\(\frac{e^{16}}2\)`, "NOTA"], answer: "A",
    solution: String.raw`The derivative of the exponent \(x^2\) is \(2x\), so a substitution of \(u=x^2\) gives \(x\,dx=du/2\). The lower and upper limits become \(0^2=0\) and \(4^2=16\).

This transforms the integral to \(\frac12\int_0^{16}e^u\,du\). Since \(e^u\) is its own derivative, the result is \(\frac12(e^{16}-e^0)=(e^{16}-1)/2\). The \(1\) comes from the lower endpoint.`,
  },
  {
    id: 11258, number: 1135, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 5 },
    topic: "Improper Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^1\frac{x^2}{\sqrt{1-x^3}}\,dx\).`,
    choices: [String.raw`\(\frac23\)`, String.raw`\(\frac13\)`, String.raw`\(2\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`The denominator vanishes at \(1\), so first use an upper endpoint \(b<1\). Put \(u=x^3\) to absorb the factor \(x^2\,dx=du/3\). Then set \(v=1-u\), so \(dv=-du\). Reversing the bounds absorbs the minus sign.

We obtain \(\frac13\int_{1-b^3}^1v^{-1/2}\,dv=\frac23(1-\sqrt{1-b^3})\). As \(b\) increases to \(1\), the square root tends to zero. This proves that the improper integral converges and its value is \(2/3\).`,
  },
  {
    id: 11259, number: 1136, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 6 },
    topic: "Definite Integrals", difficulty: 1, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_1^{e^{\pi/2}}\frac{\sin(\ln(x))}{x}\,dx\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, "DNE", "NOTA"], answer: "C",
    solution: String.raw`A substitution of \(u=\ln x\) takes care of the factor \(1/x\), since \(du=dx/x\). The logarithms of the endpoints are \(\ln1=0\) and \(\ln(e^{\pi/2})=\pi/2\).

The integral becomes \(\int_0^{\pi/2}\sin u\,du\). An antiderivative is \(-\cos u\), so the value is \(-\cos(\pi/2)+\cos0=0+1=1\). The integrand is continuous throughout the original interval.`,
  },
  {
    id: 11260, number: 1137, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 7 },
    topic: "Area Between Curves", difficulty: 2, methods: ["Symmetry", "Integration"],
    question: String.raw`Find the area of the finite region bounded by the curves \(y=4-x^2\) and \(y=-8\).`,
    choices: [String.raw`\(16\sqrt3\)`, String.raw`\(32\sqrt3\)`, String.raw`\(48\sqrt3\)`, String.raw`\(24\sqrt3\)`, "NOTA"], answer: "B",
    solution: String.raw`Subtracting the bottom curve from the top gives a vertical height of \((4-x^2)-(-8)=12-x^2\). This is the same as shifting both curves up by \(8\) units. They meet when \(x^2=12\), or \(x=\pm2\sqrt3\).

The height is even, so the area is \(2\int_0^{2\sqrt3}(12-x^2)\,dx\). At \(a=2\sqrt3\) we have \(a^3=12a\), so \(2(12a-a^3/3)=16a=32\sqrt3\). This also equals two-thirds of the bounding rectangle’s area, \(\frac23(4\sqrt3)(12)\).`,
  },
  {
    id: 11261, number: 1138, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 8 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Solve the integral \(\displaystyle\int_2^3 2x\sqrt{x-1}\,dx\).`,
    choices: [String.raw`\(\frac{26}{15}\)`, String.raw`\(\frac{52}{15}\)`, String.raw`\(\frac{13}{15}\)`, String.raw`\(\frac{26}5\)`, "NOTA"], answer: "E",
    solution: String.raw`Take \(u=x-1\) to simplify the radical. Then \(x=u+1\), \(du=dx\), and the limits become \(1\) and \(2\). Expanding \(2(u+1)\sqrt u\) gives \(2u^{3/2}+2u^{1/2}\).

An antiderivative is \(\frac45u^{5/2}+\frac43u^{3/2}\). The upper value is \(\frac{16}5\sqrt2+\frac83\sqrt2=\frac{88}{15}\sqrt2\) because \(2^{5/2}=4\sqrt2\) and \(2^{3/2}=2\sqrt2\). The lower value is \(\frac45+\frac43=\frac{32}{15}\). Their difference is \((88\sqrt2-32)/15\). It is irrational, whereas choices A through D are rational.`,
  },
  {
    id: 11262, number: 1139, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 9 },
    topic: "Improper Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_{\ln(1/2)}^0\frac{e^x}{\sqrt{1-e^{2x}}}\,dx\).`,
    choices: [String.raw`\(\pi/3\)`, String.raw`\(\pi/6\)`, String.raw`\(\pi/4\)`, String.raw`\(\pi/2\)`, "NOTA"], answer: "A",
    solution: String.raw`Since we have \(e^x\) in the numerator and \(e^{2x}=(e^x)^2\), let \(u=e^x\) so that \(du=e^x\,dx\). The new lower limit is \(1/2\). At the upper endpoint \(u=1\) the denominator vanishes, so approach it from below.

The antiderivative of \(1/\sqrt{1-u^2}\) is \(\arcsin u\). Its limit as \(u\to1^-\) is \(\pi/2\). Subtracting \(\arcsin(1/2)=\pi/6\) gives \(\pi/3\). The finite limit also verifies convergence.`,
  },
  {
    id: 11263, number: 1140, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 10 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^{\pi/3}(\sin(x))(8\cos^3(x)+2)\,dx\).`,
    choices: [String.raw`\(\frac98\)`, String.raw`\(\frac{23}8-\sqrt3\)`, String.raw`\(\frac{23}8\)`, String.raw`\(\frac98+\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`The integrand is a polynomial in \(\cos x\) times a single factor of \(\sin x\), suggesting \(u=\cos x\). We have \(du=-\sin x\,dx\). As \(x\) runs from \(0\) to \(\pi/3\), \(u\) decreases from \(1\) to \(1/2\). Reversing those bounds cancels the minus sign.

Thus the integral becomes \(\int_{1/2}^1(8u^3+2)\,du\). The antiderivative \(2u^4+2u\) equals \(4\) at \(1\) and \(1/8+1=9/8\) at \(1/2\). The answer is \(4-9/8=23/8\).`,
  },
  {
    id: 11264, number: 1141, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 11 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Algebra Manipulation", "U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^1\frac{x^2}{x+1}\,dx\).`,
    choices: [String.raw`\(\frac72+\ln2\)`, String.raw`\(\frac72-\ln2\)`, String.raw`\(\ln2-\frac12\)`, String.raw`\(\ln2+\frac32\)`, "NOTA"], answer: "C",
    solution: String.raw`Recognize how \(u=x+1\) simplifies the denominator. With \(x=u-1\), the integral becomes \(\int_1^2 (u-1)^2/u\,du\). Dividing each term in the expanded numerator by \(u\) gives \(u-2+1/u\).

Integrating term by term gives \(u^2/2-2u+\ln u\) since \(u>0\) here. At \(2\) this equals \(-2+\ln2\), and at \(1\) it equals \(-3/2\). Subtracting gives \(\ln2-1/2\).`,
  },
  {
    id: 11265, number: 1142, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 12 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_2^e\frac{(\ln x)^2-1}{x(\ln x)^2}\,dx\).`,
    choices: [String.raw`\(2-\ln2\)`, String.raw`\(\ln2+\frac1{\ln2}\)`, String.raw`\(1-\ln2-\frac1{\ln2}\)`, String.raw`\(2-\ln2-\frac1{\ln2}\)`, "NOTA"], answer: "D",
    solution: String.raw`Split the integrand into \(1/x-1/[x(\ln x)^2]\). A substitution of \(u=\ln x\) handles both terms at once because \(du=dx/x\). The bounds change to \(\ln2\) and \(1\), and the new integrand is \(1-u^{-2}\).

An antiderivative is \(u+1/u\), since differentiating \(1/u\) produces the minus sign. The value at \(1\) is \(2\) and the value at \(\ln2\) is \(\ln2+1/\ln2\). Subtracting gives \(2-\ln2-1/\ln2\).`,
  },
  {
    id: 11266, number: 1143, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 13 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables", "U-Substitution"],
    question: String.raw`Given the differential equation \(\frac{dy}{dx}=\frac{e^y+1}{xe^y}\) and an initial condition of \(y=\ln3\) at \(x=1\), find \(y\) when \(x=4\).`,
    choices: [String.raw`\(\ln15\)`, String.raw`\(\ln2\)`, String.raw`\(4\ln2\)`, String.raw`\(2\ln3\)`, "NOTA"], answer: "A",
    solution: String.raw`Through separation of variables we get \(\frac{e^y}{1+e^y}\,dy=\frac{dx}{x}\). On the left, the numerator is the derivative of the denominator, so substituting \(u=1+e^y\) gives \(\ln(1+e^y)=\ln x+C\) on the positive \(x\) interval containing \(1\).

At \(x=1\) the left side is \(\ln(1+3)=\ln4\) and \(\ln1=0\), so \(C=\ln4\). Exponentiating gives \(1+e^y=4x\). When \(x=4\), \(e^y=16-1=15\), hence \(y=\ln15\).`,
  },
  {
    id: 11267, number: 1144, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 14 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Partial Fractions"],
    question: String.raw`Evaluate \(\displaystyle\int_0^1\frac{x^2+2x-2}{x^3+1}\,dx\).`,
    choices: [String.raw`\(0\)`, String.raw`\(2\ln2\)`, String.raw`\(\ln2\)`, String.raw`\(-\ln2\)`, "NOTA"], answer: "D",
    solution: String.raw`We can factor \(x^3+1=(x+1)(x^2-x+1)\), so use partial fractions. Write the integrand as \(A/(x+1)+(Bx+C)/(x^2-x+1)\). Clearing denominators and setting \(x=-1\) gives \(-3=3A\), so \(A=-1\). The remaining numerator must satisfy \((Bx+C)(x+1)=2x^2+x-1\), giving \(B=2\) and \(C=-1\).

The second numerator is the derivative of its denominator. An antiderivative is \(\ln(x^2-x+1)-\ln(x+1)\), since both arguments are positive here. The quadratic has value \(1\) at both endpoints, so its logarithms cancel and the result is \(-\ln2\).`,
  },
  {
    id: 11268, number: 1145, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 15 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Comparison Test"],
    question: String.raw`Which of the following integrals diverge?

I. \(\displaystyle\int_1^\infty\frac{1}{x^{1.5+\sin x}}\,dx\)

II. \(\displaystyle\int_0^1\frac{\sin(x)}{x^2}\,dx\)

III. \(\displaystyle\int_0^\infty\frac{1}{xe^x+1}\,dx\)`,
    choices: ["II only", "I and II", "II and III", "I, II, and III", "NOTA"], answer: "B",
    solution: String.raw`For I, the exponent varies between \(0.5\) and \(2.5\). To see why the low exponents matter, consider the intervals \([2k\pi+7\pi/6,2k\pi+11\pi/6]\) for integers \(k\ge0\). On each, \(\sin x\le-1/2\), so the integrand is at least \(1/x\). Each interval has length \(2\pi/3\) and lies below \(2(k+1)\pi\). It contributes at least \(1/[3(k+1)]\). These lower bounds have a divergent harmonic sum.

For II, the ratio of the integrand to \(1/x\) is \(\sin x/x\), which tends to \(1\) at zero. The integral of \(1/x\) diverges there, so II also diverges.

For III, the integrand is continuous on \([0,1]\). For \(x\ge1\) we have \(xe^x+1\ge e^x\), so it is bounded above by \(e^{-x}\), whose tail integral is finite. Thus exactly I and II diverge.`,
  },
  {
    id: 11269, number: 1146, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 16 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Trigonometric Substitution", "U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle \int_0^{\sqrt3}\frac{x}{\sqrt{1+x^2+\sqrt{(1+x^2)^3}}}\allowbreak\,dx\).`,
    choices: [String.raw`\(2\sqrt3-2\sqrt2\)`, String.raw`\(2\sqrt3-2\)`, String.raw`\(2\sqrt2\)`, String.raw`\(2\sqrt3\)`, "NOTA"], answer: "A",
    solution: String.raw`The bounds and the repeated \(1+x^2\) suggest setting \(x=\tan u\). Then \(dx=\sec^2u\,du\) and \(0\le u\le\pi/3\). On this interval \(\sec u>0\), so the denominator simplifies to \(\sqrt{\sec^2u+\sec^3u}=\sec u\sqrt{1+\sec u}\).

Cancel one factor of \(\sec u\). This leaves \(\int_0^{\pi/3}\frac{\sec u\tan u}{\sqrt{1+\sec u}}\,du\). Now let \(v=1+\sec u\), so \(dv=\sec u\tan u\,du\) and the limits are \(2\) and \(3\). Integrating \(v^{-1/2}\) gives \(2\sqrt v\), hence \(2\sqrt3-2\sqrt2\).`,
  },
  {
    id: 11270, number: 1147, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 17 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^2 (x+1)^3(2x^4+x^3)\,dx\).`,
    choices: [String.raw`\(420\)`, String.raw`\(324\)`, String.raw`\(\frac{569}6\)`, String.raw`\(648\)`, "NOTA"], answer: "B",
    solution: String.raw`Expanding the polynomial and using the power rule would work, but first factor \(2x^4+x^3=x^3(2x+1)\). Combining \(x^3\) with \((x+1)^3\) gives \((x^2+x)^3\). The remaining factor \(2x+1\) is the derivative of the expression being cubed.

Put \(u=x^2+x\). Then \(du=(2x+1)\,dx\), and the original limits \(0,2\) become \(0,6\). We get \(\int_0^6u^3\,du=6^4/4=1296/4=324\).`,
  },
  {
    id: 11271, number: 1148, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 18 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Reverse Product Rule"],
    question: String.raw`Evaluate \(\displaystyle \int_1^{\sqrt3}\Bigl(2x\ln(\arctan(x))+\frac{1}{\arctan(x)}\Bigr)\allowbreak\,dx\).`,
    choices: [String.raw`\(4\ln\frac{\pi}3+2\ln\frac{\pi}4\)`, String.raw`\(3\ln\frac{\pi}3-2\ln\frac{\pi}4\)`, String.raw`\(2\ln\frac{\pi}3\)`, String.raw`\(3\ln\frac{\pi}3-\ln\frac{\pi}4\)`, "NOTA"], answer: "E",
    solution: String.raw`Look for a product whose derivative gives these two terms. Put \(L(x)=\ln(\arctan x)\). Then \(L'(x)=1/[(1+x^2)\arctan x]\), so \(1/\arctan x=(1+x^2)L'(x)\). The first term is \(2xL(x)\), and \(2x\) is the derivative of \(1+x^2\).

By the product rule an antiderivative is \((1+x^2)L(x)\). Since \(\arctan\sqrt3=\pi/3\) and \(\arctan1=\pi/4\), the answer is \(4\ln(\pi/3)-2\ln(\pi/4)\). Neither the coefficient \(4\) at the upper bound nor the minus sign at the lower bound can be dropped. None of the listed expressions matches.`,
  },
  {
    id: 11272, number: 1149, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 19 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Trig-Identities Manipulation", "U-Substitution"],
    question: String.raw`The solution to the integral \(\displaystyle\int_0^{\pi/6}\tan(x)\cdot\tan(2x)\,dx\) can be written in the form \(\frac12\ln(A+\sqrt B)-C\pi\) for positive integers \(A,B\) with \(B\) squarefree and positive rational \(C\). Find \(A\cdot B\cdot C\).`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "C",
    solution: String.raw`Turning our tangents into sines and cosines gives \(\frac{\sin x}{\cos x}\frac{2\sin x\cos x}{\cos2x}\). Cancel \(\cos x\) and use \(2\sin^2x=1-\cos2x\) to obtain \(\sec2x-1\).

Since the derivative of \(\ln(\sec u+\tan u)\) is \(\sec u\) on this interval, substituting \(u=2x\) gives the antiderivative \(\frac12\ln(\sec2x+\tan2x)-x\). At zero the logarithm is \(\ln1=0\). At \(\pi/6\), the secant is \(2\) and the tangent is \(\sqrt3\).

The integral is \(\frac12\ln(2+\sqrt3)-\pi/6\). Thus \(A=2\), \(B=3\), and \(C=1/6\), giving \(2\cdot3\cdot(1/6)=1\).`,
  },
  {
    id: 11273, number: 1150, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 20 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Inversion"],
    question: String.raw`Evaluate \(\displaystyle\int_0^\infty\frac{\ln(1-x+x^2)}{(1+x^2)\ln(x)}\,dx\).`,
    choices: [String.raw`\(\pi/4\)`, String.raw`\(\pi/2\)`, String.raw`\(\pi\)`, String.raw`\(0\)`, "NOTA"], answer: "B",
    solution: String.raw`Let the integral be \(I\). The log argument is \((x-1/2)^2+3/4>0\). At \(x=1\) the ratio of the two logarithms has limit \(1\) by L’Hôpital’s rule. At zero the integrand tends to zero, and at infinity it behaves like \(2/x^2\). Thus the integral converges.

Substitute \(x=1/u\). Reversing the limits cancels the minus sign from \(dx\), leaving the factor \(du/(1+u^2)\). The numerator becomes \(\ln(1-u+u^2)-2\ln u\) and the denominator’s logarithm becomes \(-\ln u\). The new ratio is \(2-\ln(1-u+u^2)/\ln u\).

Add this form to the original using the same variable. The logarithmic ratios cancel, so \(2I=\int_0^\infty2/(1+u^2)\,du=2(\pi/2)=\pi\). Hence \(I=\pi/2\).`,
  },
  {
    id: 11274, number: 1151, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 21 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Partial Fractions", "Taylor Series"],
    question: String.raw`Evaluate \(\displaystyle\int_0^1\frac{\ln(1+x)}{x^2+x}\,dx\).`,
    choices: [String.raw`\(\frac{\pi^2}6+\frac{\ln^22}2\)`, String.raw`\(\frac{\pi^2}{12}+\frac{\ln^22}2\)`, String.raw`\(\frac{\pi^2}6-\frac{\ln^22}2\)`, String.raw`\(\frac{\pi^2}{12}-\frac{\ln^22}2\)`, "NOTA"], answer: "D",
    solution: String.raw`Factor \(x^2+x=x(1+x)\) and split its reciprocal into \(1/x-1/(1+x)\). The first integral is \(\int_0^1\ln(1+x)/x\,dx\), whose integrand has limit \(1\) at zero. The second integral is \(\int_0^1\ln(1+x)/(1+x)\,dx\).

For the first, expand \(\ln(1+x)=\sum_{n=1}^\infty(-1)^{n+1}x^n/n\). After division by \(x\), the absolute integrals of the terms sum to \(\sum_{n=1}^\infty1/n^2<\infty\), so we can integrate term by term. This gives \(\sum_{n=1}^\infty(-1)^{n+1}/n^2\). Subtracting twice the even terms from the Basel sum yields \((1-2/4)\pi^2/6=\pi^2/12\).

For the second, let \(u=\ln(1+x)\). The value is \(\int_0^{\ln2}u\,du=(\ln2)^2/2\). Subtract to obtain \(\pi^2/12-(\ln2)^2/2\).`,
  },
  {
    id: 11275, number: 1152, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 22 },
    topic: "Improper Integrals", difficulty: 5, methods: ["Symmetry", "Series", "Integration by Parts"],
    question: String.raw`Which of the following summations is equivalent to the integral \(\displaystyle\int_{-\infty}^{\infty}\frac{\lvert x\rvert e^x}{e^{2x}+2+e^{-2x}}\,dx\)?`,
    choices: [String.raw`\(\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{(2n+1)^3}\)`, String.raw`\(\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{(2n+1)^2}\)`, String.raw`\(\displaystyle\sum_{n=0}^\infty\frac1{(2n+1)^3}\)`, String.raw`\(\displaystyle\sum_{n=0}^\infty\frac1{(2n+1)^2}\)`, "NOTA"], answer: "B",
    solution: String.raw`Reflect the negative half by replacing \(x\) with \(-x\). On \(x>0\) the two numerators add to \(x(e^x+e^{-x})\), and the denominator factors as \((e^x+e^{-x})^2\). Cancel a factor and multiply top and bottom by \(e^{-x}\) to get \(\int_0^\infty\frac{xe^{-x}}{1+e^{-2x}}\,dx\). This is bounded by \(\int_0^\infty xe^{-x}\,dx\).

For \(x>0\), the geometric expansion of the reciprocal gives terms \((-1)^nxe^{-(2n+1)x}\). To integrate each term, set \(t=(2n+1)x\). One factor of \(1/(2n+1)\) comes from \(x\) and another from \(dx\). Integration by parts yields \(\int_0^\infty te^{-t}\,dt=1\), since \(-(t+1)e^{-t}\) tends to zero.

The absolute integrals sum to \(\sum_{n\ge0}1/(2n+1)^2<\infty\), justifying termwise integration. Restoring the alternating signs gives \(\sum_{n\ge0}(-1)^n/(2n+1)^2\).`,
  },
  {
    id: 11276, number: 1153, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 23 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Series"],
    question: String.raw`Evaluate \(\displaystyle\int_0^1\frac{dx}{\lfloor1-\log_2x\rfloor}\), where \(\lfloor u\rfloor\) is the greatest integer less than or equal to \(u\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac{\ln2}2\)`, String.raw`\(\ln2\)`, String.raw`\(2\ln2\)`, "NOTA"], answer: "C",
    solution: String.raw`The denominator is constant on each interval between successive powers of \(1/2\). For an integer \(n\ge1\), the floor equals \(n\) exactly when \(n\le1-\log_2 x<n+1\). Solving these inequalities gives \(2^{-n}<x\le2^{1-n}\).

This interval has length \(2^{1-n}-2^{-n}=2^{-n}\) and the integrand equals \(1/n\) there. The intervals cover \((0,1]\), so the integral equals \(\sum_{n=1}^\infty 1/(n2^n)\). The integrand tends to zero at the missing endpoint.

Integrating the geometric series for \(1/(1-u)\) from \(0\) to \(z\) gives \(\sum_{n=1}^\infty z^n/n=-\ln(1-z)\) for \(0\le z<1\). Take \(z=1/2\) to get \(-\ln(1/2)=\ln2\).`,
  },
  {
    id: 11277, number: 1154, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 24 },
    topic: "Improper Integrals", difficulty: 5, methods: ["U-Substitution", "Trig-Identities Manipulation"],
    question: String.raw`Evaluate \(\displaystyle\int_0^{\pi/2}\frac{dx}{\sqrt[3]{\cos^2(x)\cdot(1+\sin(x))}}\).`,
    choices: [String.raw`\(3\)`, String.raw`\(\sqrt[3]2\)`, String.raw`\(2\)`, String.raw`\(2\sqrt[3]3\)`, "NOTA"], answer: "A",
    solution: String.raw`For \(0\le x<\pi/2\), \(\cos x\) is positive. Use \(1+\sin x=\cos x(\sec x+\tan x)\) to turn the expression under the cube root into \(\cos^3x(\sec x+\tan x)\). The integrand becomes \(\sec x/(\sec x+\tan x)^{1/3}\).

Recall the substitution for integrating \(\sec x\). Let \(u=\sec x+\tan x\). Then \(du=(\sec x\tan x+\sec^2x)\,dx=u\sec x\,dx\). Hence \(\sec x\,dx=du/u\). As \(x\) goes from zero to \(\pi/2\) from below, \(u\) goes from \(1\) to infinity.

We obtain \(\int_1^\infty u^{-4/3}\,du\). Its antiderivative is \(-3u^{-1/3}\), which tends to zero at infinity and equals \(-3\) at \(1\). The integral converges to \(3\).`,
  },
  {
    id: 11278, number: 1155, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 25 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Trigonometric Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^1\frac{\arctan\sqrt{\frac{x}{1-x}}}{\sqrt{x-x^2}}\,dx\).`,
    choices: [String.raw`\(\frac{\pi}2\)`, String.raw`\(\frac{\pi}4\)`, String.raw`\(\frac{\pi^2}2\)`, String.raw`\(\frac{\pi^2}4\)`, "NOTA"], answer: "D",
    solution: String.raw`The square roots of \(x\) and \(1-x\) suggest \(x=\sin^2u\) with \(0<u<\pi/2\). Here \(\sin u\) and \(\cos u\) are positive. Thus \(\sqrt{x-x^2}=\sin u\cos u\) while \(dx=2\sin u\cos u\,du\), leaving a factor of \(2\).

Also \(\sqrt{x/(1-x)}=\tan u\). Our choice of interval ensures that \(\arctan(\tan u)=u\). As the original endpoints are approached, \(u\) tends to \(0\) and \(\pi/2\). The transformed integrand \(2u\) has finite endpoint limits, so the integral is \(\int_0^{\pi/2}2u\,du=(\pi/2)^2=\pi^2/4\).`,
  },
  {
    id: 11279, number: 1156, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 26 },
    topic: "Definite Integrals", difficulty: 5, methods: ["Infinite Functions", "Inverse Functions"],
    question: String.raw`Evaluate \(\displaystyle\int_0^6\sqrt[3]{x+\sqrt[3]{x+\sqrt[3]{x+\cdots}}}\,dx\), where the radical is the limit of its finite truncations.`,
    choices: [String.raw`\(18\)`, String.raw`\(10\)`, String.raw`\(6\)`, String.raw`\(\frac{39}4\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(y\) denote the nested radical. For \(0<x\le6\), start at \(y_0=0\) and put \(y_{n+1}=\sqrt[3]{x+y_n}\). The terms increase because the first step increases and the cube root is increasing. They are bounded by \(2\), since \(x+y_n\le6+2=8\) whenever \(y_n\le2\). Thus a limit exists and satisfies \(y^3=x+y\).

Instead of solving the cubic for \(y\), use \(x=y^3-y\). For \(x>0\) we must have \(y>1\), and \(3y^2-1>0\) on this branch. As \(x\) approaches zero from above, \(y\) approaches \(1\). The value at the single point \(x=0\) is \(0\) and does not affect the integral. At \(x=6\), \(y=2\).

Substitute \(dx=(3y^2-1)\,dy\) to get \(\int_1^2y(3y^2-1)\,dy\). An antiderivative is \(3y^4/4-y^2/2\). Its endpoint values are \(10\) and \(1/4\), so the integral equals \(39/4\).`,
  },
  {
    id: 11280, number: 1157, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 27 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Power Substitution"],
    question: String.raw`The solution to the integral \(\displaystyle\int_{1/2}^\infty\frac{dx}{x^2\cdot(x^4+1)^{3/4}}\) can be written in the form \(A\sqrt[4]{B}+C\), where \(A,B\) are positive integers, \(B\) is fourth-power-free, and \(C\) is an integer. Find \(A\cdot B+C\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "E",
    solution: String.raw`Since \(x\) is positive, factoring \(x^4\) out of \(x^4+1\) gives \((x^4+1)^{3/4}=x^3(1+x^{-4})^{3/4}\). Thus the integrand becomes \(x^{-5}(1+x^{-4})^{-3/4}\).

Set \(u=x^{-4}\), so \(du=-4x^{-5}\,dx\). At \(x=1/2\) we get \(u=(1/2)^{-4}=16\). At infinity \(u\) tends to \(0\). Reversing the bounds gives \(\frac14\int_0^{16}(1+u)^{-3/4}\,du\).

An antiderivative including the \(1/4\) is \((1+u)^{1/4}\), so the answer to the integral is \(\sqrt[4]{17}-1\). Hence \(A=1\), \(B=17\) and \(C=-1\). The requested value is \(17-1=16\), so choose NOTA.`,
  },
  {
    id: 11281, number: 1158, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 28 },
    topic: "Improper Integrals", difficulty: 5, methods: ["Inversion", "U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^{\pi/2}\frac{\tan(x)}{4(\ln(\tan(x)))^2+\pi^2}\,dx\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac12\)`, String.raw`\(\frac14\)`, String.raw`\(\frac18\)`, "NOTA"], answer: "C",
    solution: String.raw`Write the integral as \(I\). Set \(t=\tan x\), so \(dx=dt/(1+t^2)\) and \(t\) runs from \(0\) to infinity. Next put \(u=t^2\). Since \(t\,dt=du/2\) and \(4(\ln t)^2=(\ln u)^2\), we get \(I=\frac12\int_0^\infty\frac{du}{(1+u)((\ln u)^2+\pi^2)}\).

Under \(u=1/v\), the squared logarithm stays unchanged, while \(du/(1+u)\) becomes \(dv/[v(1+v)]\) after reversing limits. Add the two expressions for \(I\). The identity \(1/(1+u)+1/[u(1+u)]=1/u\) yields \(I=\frac14\int_0^\infty\frac{du}{u((\ln u)^2+\pi^2)}\).

Both integrands were nonnegative, and their sum has a finite integral. Indeed, set \(w=\ln u\) to obtain \(\frac14\int_{-\infty}^\infty\frac{dw}{w^2+\pi^2}\). The antiderivative inside the factor \(1/4\) is \(\arctan(w/\pi)/\pi\). Its endpoint difference is \(1\), so \(I=1/4\).`,
  },
  {
    id: 11282, number: 1159, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 29 },
    topic: "Definite Integrals", difficulty: 5, methods: ["Complexifying the Integral", "Integration by Parts"],
    question: String.raw`Evaluate \(\displaystyle\int_0^{\pi/2}e^{\cos(x)}\cdot\cos(\sin(x)+2x)\cdot\cos(x)\,dx\). Hint: This question seems to be quite complex!`,
    choices: [String.raw`\(\sin1-\cos1\)`, String.raw`\(\frac{\sin1-\cos1}2\)`, String.raw`\(\sin1-2\cos1\)`, String.raw`\(\frac{\sin1-2\cos1}2\)`, "NOTA"], answer: "A",
    solution: String.raw`The hint suggests taking a real part. Write \(z=e^{ix}=\cos x+i\sin x\). Then \(e^{\cos x}\cos(\sin x+2x)\) is the real part of \(e^zz^2\). The remaining factor is \(\cos x=(z+z^{-1})/2\), and \(dz=iz\,dx\).

Combining these factors gives \(\frac1{2i}e^z(z^2+1)\,dz\) along the quarter circle from \(1\) to \(i\). Integrating the polynomial times \(e^z\) by parts twice gives \(F(z)=e^z(z^2-2z+3)\). Check by differentiation that \(F'(z)=e^z(z^2+1)\).

We want the real part of \((F(i)-F(1))/(2i)\), which is half the imaginary part of \(F(i)-F(1)\). Since \(F(1)=2e\) is real and \(F(i)=(2-2i)(\cos1+i\sin1)\), the imaginary part is \(2\sin1-2\cos1\). Halving gives \(\sin1-\cos1\).`,
  },
  {
    id: 11283, number: 1160, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Integration", questionNumber: 30 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Feynman Technique"],
    question: String.raw`A pretty neat trick that Tom Wu showed me is what I like to call the “Incomplete Feynman’s Trick.” Here’s an example integral to show you how it’s done.

Let’s look at \(\int_0^\infty x^4e^{-x^2}\,dx\). A classic way to do this question is through integration by parts, but that can get annoying pretty quick. Instead, let’s call a function \(I(a)\) and set it equal to \(\int_0^\infty e^{-ax^2}\,dx\) for \(a>0\). We can solve this integral in terms of \(a\) to get \(I(a)=\frac{\sqrt\pi}2 a^{-1/2}\).

Now watch what happens once we continue through Feynman’s technique and take the derivative with respect to \(a\). We get \(I'(a)=\int_0^\infty -x^2e^{-ax^2}\,dx=-\frac{\sqrt\pi}4a^{-3/2}\). And then repeat again. We get \(I''(a)=\int_0^\infty x^4e^{-ax^2}\,dx=\frac{3\sqrt\pi}8a^{-5/2}\). Now we can solve for our original integral by simply plugging in \(a=1\) to get \(\int_0^\infty x^4e^{-x^2}\,dx=\frac{3\sqrt\pi}8\).

Using this technique, evaluate \(\displaystyle\int_0^\infty x^2e^{-x}\cos(x)\,dx\).`,
    choices: [String.raw`\(1\)`, String.raw`\(-\frac12\)`, String.raw`\(0\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "B",
    solution: String.raw`To generate \(x^2\) by differentiating twice, define \(I(a)=\int_0^\infty e^{-ax}\cos x\,dx\) for \(a>0\). Also put \(J(a)=\int_0^\infty e^{-ax}\sin x\,dx\). Integrating by parts with \(dv=e^{-ax}dx\) gives \(I=1/a-J/a\) and \(J=I/a\). The boundary terms at infinity vanish by exponential decay. Solving gives \(I(a)=a/(1+a^2)\).

Around \(a=1\), the first two derivatives of the integrand are bounded in absolute value by \((x+x^2)e^{-x/2}\) for \(1/2<a<3/2\). This bound is integrable, so differentiating under the integral sign is valid. Each differentiation contributes a factor of \(-x\).

The quotient rule gives \(I'(a)=(1-a^2)/(1+a^2)^2\) and \(I''(a)=(2a^3-6a)/(1+a^2)^3\). At \(a=1\), this is \((2-6)/8=-1/2\), the requested integral.`,
  },
];
