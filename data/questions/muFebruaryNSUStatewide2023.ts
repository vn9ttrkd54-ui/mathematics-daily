import type { Question } from "@/types/question";

export const muFebruaryNSUStatewide2023Questions: Question[] = [
  {
    id: 10742, number: 619, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 1 },
    topic: "Continuity", difficulty: 3, methods: [],
    question: String.raw`Let \(f(x)=\sin(1/x)\), \(g(x)=x^2\sin(1/x)\), and \(h(x)=x\sin(1/x)\) for \(x\ne0\), and let \(f(0)=g(0)=h(0)=0\). Which of the following is correct?`,
    choices: ["f, g, and h are continuous on ℝ.", "None of f, g, and h is continuous on ℝ.", "g is continuous and g′ is not continuous on ℝ.", "g and g′ are continuous on ℝ.", "NOTA"], answer: "C",
    solution: String.raw`Away from zero all three formulas are smooth. At zero, the bounds \(|g(x)|\le x^2\) and \(|h(x)|\le |x|\) force both limits to be zero. For differentiability we must divide each function by \(x\) because its value at zero is zero.
\(f\) is discontinuous at 0 because \(\sin(1/x)\) oscillates. Both \(g\) and \(h\) tend to 0 there by the squeeze theorem. The difference quotient for \(g\) at 0 is \(x\sin(1/x)\to0\), so \(g'(0)=0\). For \(x\ne0\), \(g'(x)=2x\sin(1/x)-\cos(1/x)\) has no limit at 0. Thus \(g\) is continuous everywhere, while its derivative is discontinuous at 0.
For \(h\) this division leaves \(\sin(1/x)\), which oscillates between \(1\) and \(-1\). For \(g'\) the oscillation comes from the cosine term. Along \(x=1/(k\pi)\) the sine vanishes and \(g'(x)=-(-1)^k\) alternates in sign.`,
  },
  {
    id: 10743, number: 620, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 2 },
    topic: "Differentiability", difficulty: 2, methods: ["Limit Definition of Derivatives"],
    question: String.raw`Let \(f(x)=|x^3|+\sqrt{x^3}\) for \(x\ge0\). Then the right-hand derivative of \(f(x)\) at \(x=0\) . . .`,
    choices: ["is 0", "does not exist", "is 3/2", "is 3", "NOTA"], answer: "A",
    solution: String.raw`At \(x=0\) the domain allows only positive steps \(h\). For such a step \(|h^3|=h^3\) and \(\sqrt{h^3}=h^{3/2}\). Use \(f(0)=0\) in the right-hand difference quotient.
\[\frac{f(h)-f(0)}h=\frac{h^3+h^{3/2}}h=h^2+h^{1/2}.\]
Both exponents are positive, so both terms tend to zero as \(h\to0^+\). The right-hand derivative is therefore 0.`,
  },
  {
    id: 10744, number: 621, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 3 },
    topic: "Derivatives", difficulty: 2, methods: ["Power Rule"],
    question: String.raw`Let \(f(x)=2/x\). Then the \(n\)th derivative \(f^{(n)}(x)\) is . . .`,
    choices: [String.raw`\(\frac2{x^{n+1}}\)`, String.raw`\((-1)^n\frac{(2n)!}{x^{n+1}}\)`, String.raw`\((-1)^n\frac{2(n!)}{x^{n+1}}\)`, String.raw`\((-1)^n\frac{2^nn!}{x^{n+1}}\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(f(x)=2x^{-1}\). Each derivative lowers the exponent by 1 and multiplies by the old exponent. After \(n\) derivatives the coefficient is \(2(-1)(-2)\cdots(-n)=2(-1)^nn!\) and the power is \(x^{-1-n}\).
For example, \(f'=-2x^{-2}\), \(f''=4x^{-3}\) and \(f'''=-12x^{-4}\). Differentiating the general expression multiplies it by \(-(n+1)\) and lowers the exponent once more, turning \(n!\) into \((n+1)!\) and reversing the sign. This verifies the pattern for every \(n\) and \(x\ne0\).`,
  },
  {
    id: 10745, number: 622, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 4 },
    topic: "Limits", difficulty: 2, methods: ["Squeeze Theorem"],
    question: String.raw`Let \(f_k(x)=\sin(kx)/\sqrt{k}\) for \(k=1,2,\ldots\), and let \(f(x)=\lim_{k\to\infty}f_k(x)\). Then \(f'(0)\) . . .`,
    choices: ["is 0", String.raw`\(\frac{\cos(kx)}{\sqrt{k}}\)`, String.raw`\(\sqrt{k}\cos(kx)\)`, "does not exist", "NOTA"], answer: "A",
    solution: String.raw`Take the limit of the functions first. Since \(-1\le\sin(kx)\le1\) for every \(k\) and \(x\), the increasing frequency has no effect on the bound.
For every \(x\), \(|f_k(x)|\le1/\sqrt{k}\to0\). Hence the limit function is identically zero and its derivative at zero is zero.
Indeed \([f(h)-f(0)]/h=(0-0)/h=0\) for \(h\ne0\). Differentiating first would give \(f_k'(0)=\sqrt k\), illustrating why taking a limit and differentiating cannot automatically be interchanged.`,
  },
  {
    id: 10746, number: 623, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 5 },
    topic: "Derivatives", difficulty: 2, methods: ["Determinant"],
    question: String.raw`Let \[f(x)=\begin{vmatrix}1&1&1\\2&x&3\\2^2&x^2&3^2\end{vmatrix}\]. Find \(f(0)+f'(0)+f''(0)\).`,
    choices: [String.raw`\(3\)`, String.raw`\(-3\)`, String.raw`\(13\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`In a first-row expansion the signs are \(+,-,+\). Delete the first row and the column of each entry, then compute each remaining determinant by \(ad-bc\). The middle minor, for example, is \(2\cdot9-3\cdot4=6\).
Expanding the determinant across the first row gives \((9x-3x^2)-(18-12)+(2x^2-4x)=-x^2+5x-6\). The three values at zero are \(-6\), \(5\), and \(-2\), respectively. Their sum is \(-3\).
In particular \(f'(x)=-2x+5\) and \(f''(x)=-2\). The quadratic coefficient contributes twice its value to the sum.`,
  },
  {
    id: 10747, number: 624, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 6 },
    topic: "Sequences", difficulty: 2, methods: [],
    question: String.raw`Let \(a_n=n^2+\lambda n\), where \(n\) is a positive integer and \(\lambda\) is a real constant. If \(a_{n+1}>a_n\) for \(n=1,2,\ldots\), which of the following intervals best characterizes all possible values of \(\lambda\)?`,
    choices: [String.raw`\((0,3)\)`, String.raw`\([-3,\infty)\)`, String.raw`\([-1,1]\)`, String.raw`\((-3,\infty)\)`, "NOTA"], answer: "D",
    solution: String.raw`The condition must hold at every positive integer, so look for the most restrictive inequality. Subtract consecutive terms to remove the common quadratic and linear terms.
The increment is \((n+1)^2+\lambda(n+1)-n^2-\lambda n=2n+1+\lambda\). It is smallest at \(n=1\), so all increments are positive exactly when \(3+\lambda>0\). Equality at \(-3\) would make the first increment zero.
Conversely, for any \(\lambda>-3\) the difference equals \((3+\lambda)+2(n-1)>0\). Thus the full interval is \((-3,\infty)\).`,
  },
  {
    id: 10748, number: 625, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 7 },
    topic: "Telescoping Series", difficulty: 4, methods: ["Telescoping"],
    question: String.raw`Let \(f_n(x)=\frac{x}{1-x^2}+\frac{x^2}{1-x^4}+\frac{x^4}{1-x^8}+\cdots+\frac{x^{2^{n-1}}}{1-x^{2^n}}\), where \(n\) is a positive integer and \(x\ne\pm1\). Find \(\lim_{n\to\infty}f_n(2023)\).`,
    choices: [String.raw`\(-\frac{2022}{2023}\)`, String.raw`\(\frac1{2024}\)`, String.raw`\(-\frac1{2022}\)`, String.raw`\(-\frac1{2023}\)`, "NOTA"], answer: "C",
    solution: String.raw`Each denominator factors as \((1-u)(1+u)\), and the next numerator is the square of the current one. That suggests a difference whose second fraction cancels with the first fraction of the next term.
Note that \(\frac{u}{1-u^2}=\frac{1+u}{1-u^2}-\frac1{1-u^2}=\frac1{1-u}-\frac1{1-u^2}\). Substitute \(u=x^{2^{k-1}}\) for term \(k\). Thus \(f_n(x)=1/(1-x)-1/(1-x^{2^n})\) after the intermediate terms cancel. For \(|x|>1\) the final term tends to zero. Substitute \(x=2023\) to get \(-1/2022\).
For example, the first two terms reduce to
\[\left(\frac1{1-x}-\frac1{1-x^2}\right)+\left(\frac1{1-x^2}-\frac1{1-x^4}\right).\]
Only the first and last fractions survive, however many terms are used.`,
  },
  {
    id: 10749, number: 626, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 8 },
    topic: "Implicit Differentiation", difficulty: 1, methods: [],
    question: String.raw`The slope of the curve \(\sqrt{x}+\sqrt{y}=2\) at \((1,1)\) in the \(xy\)-plane is . . .`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "E",
    solution: String.raw`The curve defines \(y\) as a function of \(x\) near \((1,1)\). The derivative of \(\sqrt u\) is \(1/(2\sqrt u)\) with respect to \(u\), so differentiating \(\sqrt y\) with respect to \(x\) introduces the additional factor \(dy/dx\).
Differentiate implicitly to get \(1/(2\sqrt{x})+y'/(2\sqrt{y})=0\). Thus \(y'=-\sqrt{y}/\sqrt{x}\). At \((1,1)\) this is \(-1\), which is absent from choices A–D.
A check is to solve locally for \(y=(2-\sqrt x)^2\). Its derivative \(1-2/\sqrt x\) also gives \(-1\) at 1.`,
  },
  {
    id: 10750, number: 627, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 9 },
    topic: "Implicit Differentiation", difficulty: 2, methods: [],
    question: String.raw`Find \(d^2y/dx^2\) if \(x^2+y^2=5^2\), where \(y\ne0\).`,
    choices: [String.raw`\(\frac5{y^3}\)`, String.raw`\(-\frac5{y^3}\)`, String.raw`\(-\frac{25}{y^3}\)`, String.raw`\(-\frac9{y^3}\)`, "NOTA"], answer: "C",
    solution: String.raw`Treat \(y\) as a function of \(x\). Differentiating \(x^2+y^2=25\) and dividing by 2 gives \(x+yy'=0\), hence \(y'=-x/y\) since \(y\ne0\).
Differentiate the first relation again. The product rule gives
\[1+(y')^2+yy''=0.\]
Substitute the first derivative and solve for the second.
\[y''=-\frac{1+x^2/y^2}{y}=-\frac{x^2+y^2}{y^3}=-\frac{25}{y^3}.\]
Keeping the sign of \(y\) allows the formula to describe both halves of the circle.`,
  },
  {
    id: 10751, number: 628, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 10 },
    topic: "Differential Equations", difficulty: 2, methods: [],
    question: String.raw`If \(y'=y^2\) and \(y=0\) when \(x=20\), what is \(y\) when \(x=23\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "A",
    solution: String.raw`Dividing by \(y^2\) to separate variables would exclude \(y=0\), the very value specified at \(x=20\). Check the constant function \(y(x)=0\) first. Its derivative and its square are both zero everywhere, so it satisfies the equation and the initial condition.
Could another solution start at zero and then leave it? The derivative of \(y^2\) with respect to \(y\) is \(2y\), which is continuous everywhere. The uniqueness theorem therefore gives a unique solution near every point on the zero solution, ruling out any such departure. The constant solution extends to \(x=23\), so \(y(23)=0\).`,
  },
  {
    id: 10752, number: 629, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 11 },
    topic: "Function Analysis", difficulty: 3, methods: [],
    question: String.raw`Let \(e=2.718\ldots\) and \(\pi=3.14\ldots\) be the famous irrational numbers. Which of the following is correct?`,
    choices: [String.raw`\(e^\pi>\pi^e\)`, String.raw`\(e^\pi<\pi^e\)`, String.raw`\(e^\pi=\pi^e\)`, String.raw`\(e^e=\pi^\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`To compare the powers, take their positive \(e\)th roots. It suffices to show \(e^{\pi/e}>\pi\). Dividing by \(e\) turns this into \(e^{t-1}>t\) with \(t=\pi/e>1\), a comparison of the exponential with its tangent at zero.
Let \(f(x)=e^x-x-1\). Then \(f'(x)=e^x-1>0\) for \(x>0\). Since \(f(0)=0\), we have \(e^x>x+1\) for \(x>0\). Replacing \(x\) by \(\pi/e-1\) gives \(e^{\pi/e-1}>\pi/e\). So \(e^{\pi/e}>\pi\) and, raising both sides to the power \(e\), \(e^\pi>\pi^e\).`,
  },
  {
    id: 10753, number: 630, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 12 },
    topic: "Definite Integrals", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\int_0^3\sqrt{9-x^2}\,dx\).`,
    choices: [String.raw`\(9\)`, String.raw`\(9\pi\)`, String.raw`\(\frac{9\pi}{2}\)`, String.raw`\(\frac{9\pi}{4}\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(y=\sqrt{9-x^2}\). Squaring gives \(x^2+y^2=9\), and the original square root requires \(y\ge0\). The bounds also give \(x\ge0\), so the arc goes from \((0,3)\) to \((3,0)\).
The integrand is the upper semicircle \(x^2+y^2=9\). Between \(x=0\) and \(x=3\) the region is one quarter of a disk of radius 3, so its area is \(\pi(3)^2/4=9\pi/4\).
No subtraction is needed because the arc stays above the axis and the integral measures the entire first-quadrant sector.`,
  },
  {
    id: 10754, number: 631, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 13 },
    topic: "Power Series", difficulty: 3, methods: [],
    question: String.raw`Consider the polynomial \(P(x)=a_nx^n+\cdots+a_1x\) with real coefficients, and let \(e^{P(x)}=b_0+b_1x+b_2x^2+\cdots\). Over all such polynomials, what is the smallest possible nonnegative integer \(k\) for which \(b_k=0\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(3\)`, String.raw`\(17\)`, String.raw`\(23\)`, "NOTA"], answer: "E",
    solution: String.raw`The question asks for the earliest coefficient that can vanish for at least one polynomial. A lower bound must work for every allowed \(P\), but one example suffices to attain it.
Since \(P(0)=0\), the constant coefficient is always \(b_0=e^0=1\). But \(P(x)=x^2\) gives \(e^{x^2}=1+x^2+x^4/2!+\cdots\), whose coefficient of \(x\) vanishes. Thus the minimum is 1, giving NOTA.
Equivalently \(b_1=(e^{P(x)})'|_{x=0}=P'(0)e^{P(0)}=a_1\), and the problem allows \(a_1=0\).`,
  },
  {
    id: 10755, number: 632, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 14 },
    topic: "Definite Integrals", difficulty: 5, methods: [],
    question: String.raw`Evaluate \[\int_{(\sqrt{\pi^2+36}-\pi)/6}^{(\sqrt{\pi^2+36}+\pi)/6}\cos(x-1/x)\,dx\].`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(\frac{\sqrt3}{2}\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`The product of the endpoints is \([(\pi^2+36)-\pi^2]/36=1\), so taking reciprocals interchanges them. This is useful because the derivative of \(x-1/x\) contains the missing term \(1/x^2\).
Call the endpoints \(L,U\). They satisfy \(LU=1\) and \(U-L=\pi/3\). Substituting \(x=1/t\) and using evenness of cosine shows that the integral \(I\) also equals the integral of \(\cos(t-1/t)/t^2\) over the same bounds. Add the two forms. Then \[\begin{aligned}
&2I=\int_L^U(1+1/x^2)\cos(x-1/x)\,dx\\
&=[\sin(x-1/x)]_L^U=2\sin(\pi/3)
\end{aligned}\]. Hence \(I=\sqrt3/2\).
Under the substitution, \(dx=-dt/t^2\) and the exchanged limits remove the minus sign. The endpoint arguments in the last sine are \(U-1/U=U-L=\pi/3\) and \(L-1/L=L-U=-\pi/3\), which explains the factor of two.`,
  },
  {
    id: 10756, number: 633, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 15 },
    topic: "Limits", difficulty: 2, methods: ["Exponential Limits"],
    question: String.raw`\(\lim_{x\to0}|x|^{2x^2}\) . . .`,
    choices: ["equals 2", "equals 1", "equals 0", "does not exist", "NOTA"], answer: "B",
    solution: String.raw`Both sides of zero give positive \(x^2\), so one substitution handles both one-sided limits. Rewrite the variable power as \((|x|^2)^{x^2}\) to bring the exponent down with a logarithm.
Let \(u=x^2\). Then \(|x|^{2x^2}=u^u=e^{u\ln u}\). As \(u\to0^+\), \(u\ln u=\ln u/(1/u)\to0\) by L’Hôpital’s rule. Exponentiating gives 1.
The quotient of derivatives is \((1/u)/(-1/u^2)=-u\to0\). Continuity of the exponential then gives \(e^0=1\) even though the original power has form \(0^0\) in the limit.`,
  },
  {
    id: 10757, number: 634, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 16 },
    topic: "Optimization", difficulty: 3, methods: ["Reflection"],
    question: String.raw`Let \(y=\sqrt{x^2-2x+2}+\sqrt{x^2-4x+8}\). The minimum value of \(y\) is . . .`,
    choices: [String.raw`\(3\)`, String.raw`\(\sqrt{10}\)`, String.raw`\(1+\sqrt5\)`, String.raw`\(\sqrt2+2\)`, "NOTA"], answer: "B",
    solution: String.raw`Complete the squares to get \((x-1)^2+1\) and \((x-2)^2+4\). Interpret the two radicals as distances from \(P=(x,0)\) to fixed points on opposite sides of the axis. The triangle inequality bounds their sum below by the distance between those fixed points.
Write \(y=\sqrt{(x-1)^2+(0-1)^2}+\sqrt{(x-2)^2+(0+2)^2}\). The minimum value of \(y\) is the distance between \((1,1)\) and \((2,-2)\): \(\sqrt{(2-1)^2+(-2-1)^2}=\sqrt{10}\). Indeed, the segment between the points crosses \(y=0\), giving an \(x\) for which the two lengths add to this distance.
The joining segment drops 3 units while moving right 1. It reaches height zero after one third of that trip, so \(x=1+1/3=4/3\) actually attains the bound.`,
  },
  {
    id: 10758, number: 635, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 17 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Symmetry"],
    question: String.raw`Evaluate the integral \(\int_0^{\pi/2}\frac{dx}{1+\tan^{2023}x}\).`,
    choices: [String.raw`\(\frac{\pi}{2}\)`, String.raw`\(\frac{\pi}{4}\)`, String.raw`\(\frac1{2023}\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "B",
    solution: String.raw`Call the integral \(I\). Reflect the interval by setting \(u=\pi/2-x\). The bounds reverse and \(dx=-du\), so the new bounds after canceling the minus sign are again \(0\) and \(\pi/2\). Since \(\tan x=\cot u=1/\tan u\), multiplying the numerator and denominator by \(\tan^{2023}u\) gives
\[I=\int_0^{\pi/2}\frac{\tan^{2023}u}{1+\tan^{2023}u}\,du.\]
Adding this to the original integral, with \(u\) as the variable in both, makes the numerator equal to the denominator. Thus \(2I=\int_0^{\pi/2}1\,du=\pi/2\) and \(I=\pi/4\). The original integrand tends to zero at the upper endpoint, so the undefined tangent there causes no divergence.`,
  },
  {
    id: 10759, number: 636, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 18 },
    topic: "Implicit Differentiation", difficulty: 2, methods: [],
    question: String.raw`Find an equation of the tangent line to the ellipse \(x^2/2+y^2/8=1\) at \((1,2)\).`,
    choices: [String.raw`\(y-2=-2(x-1)\)`, String.raw`\(y-2=2(x-1)\)`, String.raw`\(y-2=\frac12(x-1)\)`, String.raw`\(y-2=-\frac12(x-1)\)`, "NOTA"], answer: "A",
    solution: String.raw`First check the point lies on the ellipse. Substitution gives \(1/2+4/8=1\). Because \(y\) varies with \(x\), the chain rule gives \((y^2/8)'=2yy'/8\).
Differentiate the ellipse equation: \(x+yy'/4=0\). Thus the slope at \((1,2)\) is \(-4(1)/2=-2\). The point-slope equation is \(y-2=-2(x-1)\).
This uses \(y-y_0=m(x-x_0)\) with the slope evaluated at the point. A one-unit increase in \(x\) along the tangent lowers \(y\) by two.`,
  },
  {
    id: 10760, number: 637, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 19 },
    topic: "Definite Integrals", difficulty: 2, methods: [],
    question: String.raw`Let \(f(x)\) be a continuous function that satisfies \(f(x)=3x^2-\int_0^2 f(t)\,dt-2\). Find \(f(x)\).`,
    choices: [String.raw`\(f(x)=3x^2-2\)`, String.raw`\(f(x)=3x^2-\frac43\)`, String.raw`\(f(x)=3x^2-\frac{10}3\)`, String.raw`\(f(x)=3x^2\)`, "NOTA"], answer: "C",
    solution: String.raw`The integral has fixed endpoints and a dummy variable \(t\), so it represents a single constant \(I\) for every \(x\). To determine it, integrate both sides over the interval that defines \(I\).
\[I=[x^3]_0^2-\int_0^2 I\,dx-\int_0^2 2\,dx.\]
Write \(I=\int_0^2f(t)\,dt\). Integrate the equation to get \(I=8-2I-4\), so \(3I=4\). Substituting \(I=4/3\) into the equation yields \(f(x)=3x^2-10/3\).
The factor 2 in \(2I\) is the interval length. Checking the result gives \(\int_0^2(3x^2-10/3)\,dx=8-20/3=4/3\), as required.`,
  },
  {
    id: 10761, number: 638, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 20 },
    topic: "Sequences", difficulty: 4, methods: ["Double-Angle Identity"],
    question: String.raw`Let \(a_n=\cos(\theta/2)\cos(\theta/2^2)\cdots\cos(\theta/2^n)\), where \(\theta=\pi/2\). Find \(\lim_{n\to\infty}a_n\).`,
    choices: [String.raw`\(\frac1\pi\)`, String.raw`\(\frac{\pi}{2}\)`, String.raw`\(\frac2\pi\)`, String.raw`\(\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`First expand \(\sin\theta\) as \(2\sin(\theta/2)\cos(\theta/2)\). Applying the same identity to the remaining sine gives
\[4\sin(\theta/4)\cos(\theta/4)\cos(\theta/2).\]
Each repetition supplies the next cosine in the product.
Repeatedly applying \(\sin(2u)=2\sin u\cos u\) gives \(\sin\theta=2^n\sin(\theta/2^n)a_n\). Since \(\sin u/u\to1\), the denominator \(2^n\sin(\theta/2^n)\) tends to \(\theta\). The product therefore tends to \(\sin\theta/\theta=2/\pi\).
Indeed, with \(u=\theta/2^n\) the denominator equals \(\theta(\sin u/u)\). At \(\theta=\pi/2\) the numerator equals 1.`,
  },
  {
    id: 10762, number: 639, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 21 },
    topic: "Continuity", difficulty: 3, methods: ["Rationalization"],
    question: String.raw`Assume the function \(f(x)=(\sqrt{1-a\sin^2x}-b)/x^2\) for \(x\ne0\), with \(f(0)=2\), is continuous at 0. Find \(a+b\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(-2\)`, String.raw`\(-3\)`, String.raw`\(-4\)`, "NOTA"], answer: "C",
    solution: String.raw`Continuity means the quotient must approach 2. Since its denominator goes to zero, the numerator must also vanish. After choosing \(b\) to ensure that cancellation, rationalizing makes the order of vanishing visible.
A finite limit requires \(\sqrt1-b=0\), so \(b=1\). Multiply by the conjugate to get \(f(x)=-a(\sin x/x)^2/(\sqrt{1-a\sin^2x}+1)\). Its limit is \(-a/2=2\), giving \(a=-4\) and \(a+b=-3\).
The key simplification is \((\sqrt{1-a\sin^2 x})^2-1=-a\sin^2x\). The conjugate tends to 2, and \(\sin x/x\) tends to 1 from both sides.`,
  },
  {
    id: 10763, number: 640, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 22 },
    topic: "Limits", difficulty: 3, methods: [],
    question: String.raw`Read the following statements. (a) Assume \(u_n\to a\), \(v_n\to b\), and \(a>b\). Then \(u_n>v_n\) for every \(n\ge1\). (b) Assume \(u_n>v_n\) for every \(n\ge1\), \(u_n\to a\), and \(v_n\to b\). Then \(a>b\). (c) Assume \(u_n\le x_n\le v_n\) for every \(n\ge1\), and \(u_n-v_n\to0\). Then \(\lim x_n\) exists. The number of correct statements is . . .`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "A",
    solution: String.raw`(a) fails because any finite number of early terms can be changed without affecting a limit. (b) fails for \(u_n=1/n\), \(v_n=0\): both limits are 0. (c) fails for \(u_n=x_n=v_n=(-1)^n\). Their differences are zero but none converges. Thus all three statements are false.
For a concrete failure of (a), let \(v_n=0\) throughout and take \(u_1=-1\) but \(u_n=1\) thereafter. Then \(a=1>b=0\) although the first inequality fails. In (c), the squeeze theorem requires the bounds themselves to converge to a common limit. A shrinking gap alone permits them to oscillate together.`,
  },
  {
    id: 10764, number: 641, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 23 },
    topic: "Improper Integrals", difficulty: 5, methods: [],
    question: String.raw`Suppose a positive continuous function \(f\) on \((0,\infty)\) has the property that \(\int_0^\infty e^{-af(x)}\,dx=1/a^2\) for every positive real number \(a\). Find \(\int_0^\infty e^{-2023f(x)}/f(x)\,dx\).`,
    choices: [String.raw`\(4092529\)`, String.raw`\(2023\)`, String.raw`\(\frac1{2023}\)`, String.raw`\(\frac1{4092529}\)`, "NOTA"], answer: "C",
    solution: String.raw`The extra factor \(1/f(x)\) suggests treating \(f(x)\) as a positive constant and integrating with respect to \(a\). The antiderivative is \(-e^{-af(x)}/f(x)\), whose upper endpoint is zero because \(f(x)>0\).
For each \(x>0\), integrate the exponential in the parameter: \(e^{-2023f(x)}/f(x)=\int_{2023}^\infty e^{-af(x)}\,da\). The integrand is nonnegative, so we can interchange the two integrals. The prescribed identity then gives \(\int_{2023}^\infty a^{-2}\,da=1/2023\). The hypotheses are achievable: \(f(x)=\sqrt{2x}\) gives the stated identity by substitution.
Tonelli's theorem permits the interchange for a nonnegative integrand. After it, the inner integral is exactly the given function of \(a\), leaving \([-1/a]_{2023}^{\infty}=0-(-1/2023)\).`,
  },
  {
    id: 10765, number: 642, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 24 },
    topic: "Telescoping Series", difficulty: 4, methods: [],
    question: String.raw`Let \(x_0,x_1,x_2,\ldots\) be the sequence such that \(x_0=1\) and for \(n\ge0\), \(x_{n+1}=\ln(e^{x_n}-x_n)\). Find \(\sum_{k=0}^\infty x_k\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(e-1\)`, String.raw`\(e\)`, "NOTA"], answer: "C",
    solution: String.raw`The first inequality comes from \(e^x>1+x\) for \(x>0\), while subtracting a positive \(x\) gives the upper bound. Taking logarithms preserves both inequalities. Since \(x_0=1\), this keeps every term positive and makes the sequence decreasing.
For \(x>0\), \(1<e^x-x<e^x\). Hence \(0<x_{n+1}<x_n\) and the sequence converges to some \(L\ge0\). In the recurrence \(e^L=e^L-L\), so \(L=0\). Since \(x_n=e^{x_n}-e^{x_{n+1}}\), summing from 0 through \(N\) leaves \(e-e^{x_{N+1}}\), which tends to \(e-1\).
To see the cancellation, exponentiate the recurrence. Then \(x_0+x_1=(e^{x_0}-e^{x_1})+(e^{x_1}-e^{x_2})\). All inner exponential terms cancel in exactly this way, and \(e^{x_{N+1}}\to e^0=1\).`,
  },
  {
    id: 10766, number: 643, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 25 },
    topic: "Continuity", difficulty: 2, methods: ["Intermediate Value Theorem"],
    question: String.raw`Choose all statements that are not true about the Intermediate Value Theorem (IVT). A. If \(f\) is continuous on \([a,b]\), then \(f\) satisfies the conclusion of the IVT. B. The IVT states that if \(f\) is continuous on \([a,b]\) with \(a<b\), then for every number \(M\) strictly between \(f(a)\) and \(f(b)\), there is exactly one number \(c\) in \((a,b)\) such that \(f(c)=M\). C. The IVT states that if \(f\) is not continuous on \([a,b]\), then \(f\) does not satisfy the conclusion of the IVT. D. If \(f\) is continuous on \([a,b]\) with \(a<b\), then for every number \(M\) strictly between \(f(a)\) and \(f(b)\), there is at least one number \(c\) in \((a,b)\) such that \(f(c)=M\).`,
    choices: ["A, B", "B, C", "B, C, D", "A, D", "NOTA"], answer: "B",
    solution: String.raw`A and D state the theorem. B incorrectly adds uniqueness: a continuous curve can cross the same horizontal line repeatedly. C incorrectly asserts a converse. For example, start with \(f(x)=x\) on \([0,2]\) and change only \(f(0)\) to 1. The resulting function is discontinuous at 0 but still takes every value strictly between its endpoint values 1 and 2.
To test B, use \(f(x)=\sin x\) on \([0,5\pi/2]\). The endpoint values are 0 and 1, and the intermediate value \(1/2\) occurs at both \(\pi/6\) and \(5\pi/6\). This disproves uniqueness, making B and C the two false statements.`,
  },
  {
    id: 10767, number: 644, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 26 },
    topic: "Optimization", difficulty: 3, methods: ["Critical Points"],
    question: String.raw`Find the volume of the right circular cylinder of maximum volume that can be inscribed in a sphere of radius \(1/2\).`,
    choices: [String.raw`\(\frac{\pi}{6\sqrt3}\)`, String.raw`\(\frac{\pi}{3\sqrt6}\)`, String.raw`\(\frac{4\pi}{3\sqrt6}\)`, String.raw`\(\frac{2\pi}{3\sqrt3}\)`, "NOTA"], answer: "A",
    solution: String.raw`Cut through the common axis. The cylinder becomes a rectangle of width \(2r\) and height \(h\) whose opposite corners lie on a diameter of the circle. Applying the Pythagorean theorem to this rectangle eliminates \(r\) from \(\pi r^2h\).
Let \(r\) and \(h\) be the cylinder’s radius and height. Its axial cross-section has diagonal 1, so \(4r^2+h^2=1\). Then \(V=\pi(1-h^2)h/4\), with \(0\le h\le1\). The derivative \(\pi(1-3h^2)/4\) changes from positive to negative at \(h=1/\sqrt3\). Substitution gives \(\pi/(6\sqrt3)\).
At the critical height, \(r^2=(1-1/3)/4=1/6\). Both extreme heights give zero volume, so the positive interior value is the global maximum.`,
  },
  {
    id: 10768, number: 645, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 27 },
    topic: "Geometric Series", difficulty: 2, methods: [],
    question: String.raw`Consider the sequence \((x_n)\) defined by \(x_0=3\) and \(x_n=\sum_{k=0}^{n-1}x_k\) for \(n\ge1\). Compute \(\sum_{n=1}^\infty1/x_n\).`,
    choices: [String.raw`\(3\)`, String.raw`\(6\)`, String.raw`\(\frac{19}3\)`, String.raw`\(\frac73\)`, "NOTA"], answer: "E",
    solution: String.raw`For \(n\ge1\), split the defining sum for \(x_{n+1}\) just before the last term.
\[x_{n+1}=\left(\sum_{k=0}^{n-1}x_k\right)+x_n=x_n+x_n.\]
The first terms are \(x_1=3\), \(x_2=6\), \(x_3=12\). For \(n\ge1\), \(x_{n+1}=x_n+x_n=2x_n\), so \(x_n=3\cdot2^{n-1}\). The requested sum starts at \(n=1\) and equals \((1/3)/(1-1/2)=2/3\), which is NOTA.
Taking reciprocals turns the doubling into a geometric ratio of \(1/2\). Since the index starts at 1, the equal initial terms \(x_0=x_1=3\) contribute only one \(1/3\).`,
  },
  {
    id: 10769, number: 646, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 28 },
    topic: "Differential Equations", difficulty: 3, methods: ["Separation of Variables"],
    question: String.raw`Find the solution of the initial value problem \(y'=-(y^{33}/32)\sin t\), \(y(0)=1\).`,
    choices: [String.raw`\(\sqrt[32]{\frac1{2-\sin t}}\)`, String.raw`\(\sqrt[32]{\frac1{2-\cos t}}\)`, String.raw`\(\sqrt[34]{\frac1{2+\cos t}}\)`, String.raw`\(\sqrt[34]{\frac1{2+\sin t}}\)`, "NOTA"], answer: "B",
    solution: String.raw`The power \(33\) suggests differentiating \(y^{-32}\) because the chain rule produces \(-32y^{-33}y'\). This cancels both the power of \(y\) and the factor \(-1/32\) in the equation.
Near \(t=0\) the solution is positive. Multiplying by \(-32y^{-33}\) gives \((y^{-32})'=\sin t\). Thus \(y^{-32}=-\cos t+C\). Setting \(t=0\) gives \(C=2\). The positive root \(y=(2-\cos t)^{-1/32}\) is well-defined for all real \(t\) and satisfies the initial condition.
Here \(1\le 2-\cos t\le3\). The denominator never vanishes, and the negative even root would violate \(y(0)=1\).`,
  },
  {
    id: 10770, number: 647, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 29 },
    topic: "Definite Integrals", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`You start filling your empty water bottle from a water fountain. Suppose that the rate of water flow is \(r(t)=\frac1{(t+1)^2\sqrt{1/(t+1)+1/3}}\) in units of volume per minute. Starting from \(t=0\), what is the total volume of water in your bottle after 30 seconds?`,
    choices: [String.raw`\(\frac1{3\sqrt2}\)`, String.raw`\(3\sqrt2\)`, String.raw`\(\frac{4-2\sqrt3}{\sqrt3}\)`, String.raw`\(\frac{4+2\sqrt3}{\sqrt3}\)`, "NOTA"], answer: "C",
    solution: String.raw`Accumulated volume is the integral of flow rate over elapsed time because the bottle starts empty. Convert the time to minutes before choosing the upper bound. The expression inside the square root is a useful substitution because its derivative gives the other factor in the rate, up to sign.
Thirty seconds is half a minute. Substitute \(u=1/(t+1)+1/3\), so \(du=-dt/(t+1)^2\). The bounds \(0,1/2\) become \(4/3,1\). Reversing them, the volume is \[\int_1^{4/3}u^{-1/2}\,du=2(\sqrt{4/3}-1)=(4-2\sqrt3)/\sqrt3\].
The new lower endpoint after reversal is \(1/(1+1/2)+1/3=2/3+1/3=1\). The power rule gives the antiderivative \(2\sqrt u\).`,
  },
  {
    id: 10771, number: 648, division: "Mu",
    source: { competition: "2023 February NSU Statewide", event: "Calculus Individual", questionNumber: 30 },
    topic: "Fundamental Theorem of Calculus", difficulty: 3, methods: ["L'Hopital's Rule"],
    question: String.raw`Suppose \(f\) is a continuous function on \((0,2)\) and \(f(1)\ne0\). Find \[\lim_{x\to1}\frac{\int_x^{x^2}f(t)\,dt}{\int_x^{x^4}f(t)\,dt}\].`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac13\)`, String.raw`\(\frac14\)`, "does not exist", "NOTA"], answer: "B",
    solution: String.raw`Both limits of integration move. For an antiderivative \(F\) of \(f\), the numerator is \(F(x^2)-F(x)\) and the denominator is \(F(x^4)-F(x)\). Each lower bound therefore contributes the term \(-f(x)\) after differentiation.
At \(x=1\) both integrals vanish. By the fundamental theorem, their derivatives are \(2xf(x^2)-f(x)\) and \(4x^3f(x^4)-f(x)\). The latter tends to \(3f(1)\ne0\), so L’Hôpital’s rule applies. The ratio tends to \(f(1)/(3f(1))=1/3\).
Continuity makes \(f(x)\), \(f(x^2)\) and \(f(x^4)\) approach the same \(f(1)\). This leaves the factors \(2-1\) and \(4-1\), and the given nonzero value allows cancellation.`,
  },
];
