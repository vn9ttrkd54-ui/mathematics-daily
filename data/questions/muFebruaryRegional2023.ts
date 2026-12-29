import type { Question } from "@/types/question";

export const muFebruaryRegional2023Questions: Question[] = [
  {
    id: 10712, number: 589, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 1 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to-2}(5+x-x^5)\).`,
    choices: [String.raw`\(-29\)`, String.raw`\(32\)`, String.raw`\(35\)`, String.raw`\(39\)`, "NOTA"], answer: "C",
    solution: String.raw`The expression is a polynomial, so there is no denominator or other restriction at \(-2\). Its limit is its value there. The fifth power keeps the negative sign because the exponent is odd, so \((-2)^5=-32\). Subtracting that value gives
\[5+(-2)-(-32)=3+32=35.\]`,
  },
  {
    id: 10713, number: 590, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 2 },
    topic: "Derivatives", difficulty: 1, methods: [],
    question: String.raw`Let \(f(x)\) be the derivative of \(\sin x\) and let \(g(x)\) be the derivative of \(\cos x\). What is \(f(x)+g(x)\)?`,
    choices: [String.raw`\(\sin x+\cos x\)`, String.raw`\(\sin x-\cos x\)`, String.raw`\(-\sin x+\cos x\)`, String.raw`\(-\sin x-\cos x\)`, "NOTA"], answer: "C",
    solution: String.raw`The two functions are already defined as derivatives, so we need just one differentiation of each original trigonometric function. In radians, sine differentiates to cosine and cosine to negative sine. Hence
\[f(x)+g(x)=\cos x+(-\sin x).\]
Reordering the terms gives \(-\sin x+\cos x\). The minus sign stays with the sine term.`,
  },
  {
    id: 10714, number: 591, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 3 },
    topic: "Derivatives", difficulty: 2, methods: ["Quotient Rule"],
    question: String.raw`What is the equation of the tangent line at \(x=1\) for the function \(f(x)=(x^2+2)/(x-2)\)?`,
    choices: [String.raw`\(y=-5x+1\)`, String.raw`\(y=-5x+2\)`, String.raw`\(y=5x-8\)`, String.raw`\(y=x-4\)`, "NOTA"], answer: "B",
    solution: String.raw`A tangent line needs a point and a slope. Substitution gives \(f(1)=(1+2)/(1-2)=-3\), so the point is \((1,-3)\). For the slope, both numerator and denominator vary with \(x\). The quotient rule gives
\[f'(x)=\frac{2x(x-2)-(x^2+2)(1)}{(x-2)^2}.\]
At \(x=1\) this is \([2(-1)-3]/(-1)^2=-5\). Point-slope form now gives \(y-(-3)=-5(x-1)\), or \(y=-5x+2\).`,
  },
  {
    id: 10715, number: 592, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 4 },
    topic: "Derivatives", difficulty: 2, methods: ["Chain Rule"],
    question: String.raw`For \(y=2\cos(x/2)\), what is \(d^5y/dx^5\)?`,
    choices: [String.raw`\(\frac1{16}\sin(x/2)\)`, String.raw`\(-\frac1{16}\sin(x/2)\)`, String.raw`\(\frac1{32}\sin(x/2)\)`, String.raw`\(-\frac1{32}\sin(x/2)\)`, "NOTA"], answer: "B",
    solution: String.raw`Set \(u=x/2\). Track the signs separately from the constant multipliers. Differentiating the trigonometric part with respect to \(u\) gives
\[\begin{aligned}
&\cos u\to-\sin u\to-\cos u\\
&\to\sin u\to\cos u\to-\sin u.
\end{aligned}\]
Each use of the chain rule contributes a factor of \(1/2\). Four derivatives return the trigonometric factor to cosine, and the fifth changes it to negative sine. Thus \(y^{(5)}=-2(1/2)^5\sin(x/2)=-\sin(x/2)/16\).`,
  },
  {
    id: 10716, number: 593, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 5 },
    topic: "Derivatives", difficulty: 2, methods: ["Chain Rule"],
    question: String.raw`Use the table for differentiable function \(f\) and the graph of \(g\). Find \(h'(1)\) if \(h(x)=f(g(2x))\).`,
    choices: [String.raw`\(-4\)`, String.raw`\(-2\)`, String.raw`\(0\)`, String.raw`\(2\)`, "NOTA"], answer: "A",
    solution: String.raw`Read the composition from the inside out. At \(x=1\) the input to \(g\) is \(2\). The rising line starts at \((1,2)\) and goes up one unit per unit to the right, so at \((2,3)\) its height and slope are \(3\) and \(1\), respectively. The height tells us which column to use for \(f'\).
Using the Chain Rule, \(h'(x)=f'(g(2x))\cdot g'(2x)\cdot2\). So \(h'(1)=2f'(g(2))g'(2)\). Since \(g(2)=3\) from the graph, \(f'(3)=-2\) from the table. The slope of \(g\) when \(x=2\) is 1 using the graph. So \(h'(1)=2(-2)(1)=-4\).`,
    illustration: { src: "/questions/mu-2023-feb-5-6.svg", alt: "Table: x = −1, 1, 3, 6; f = 2, 4, 5, −2; f prime = 0, 1, −2, 2. The graph of g descends with slope −2 to (−2,2), stays at 2 through (1,2), and then rises with slope 1.", width: 350, height: 399 },
  },
  {
    id: 10717, number: 594, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 6 },
    topic: "Fundamental Theorem of Calculus", difficulty: 2, methods: [],
    question: String.raw`Use the table for differentiable function \(f\) and the graph of \(g\). Find \(\int_{-1}^{1}(f'(x)+2g(x))\,dx\).`,
    choices: [String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(10\)`, "NOTA"], answer: "D",
    solution: String.raw`The table gives endpoint values of \(f\), which determine the net change in \(f\) even without a formula for \(f'\). For \(g\), the whole interval lies on the horizontal segment at height \(2\), with width \(1-(-1)=2\).
Split into two integrals: \(\int_{-1}^1 f'(x)\,dx+2\int_{-1}^1g(x)\,dx\). Using the Fundamental Theorem of Calculus, the first integral evaluates to \(f(1)-f(-1)=4-2=2\). The second can be found by analyzing the area under the graph of \(g\) on \([-1,1]\). This area is \(2(2)=4\) since it is the area of a rectangle. In total, the value of the integral is \(2+2(4)=10\).`,
    illustration: { src: "/questions/mu-2023-feb-5-6.svg", alt: "Table: x = −1, 1, 3, 6; f = 2, 4, 5, −2; f prime = 0, 1, −2, 2. The graph of g descends with slope −2 to (−2,2), stays at 2 through (1,2), and then rises with slope 1.", width: 350, height: 399 },
  },
  {
    id: 10718, number: 595, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 7 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates"],
    question: "For a sphere, at a certain instant, the rate of decrease of its volume is three times the rate of decrease of its surface area. What is the diameter of the sphere at this instant?",
    choices: ["1 unit", "4 units", "8 units", "12 units", "NOTA"], answer: "D",
    solution: String.raw`Both rates of decrease are positive magnitudes, so the equation is \(-V'=3(-S')\), or \(V'=3S'\). The radius varies with time, which is why differentiating each power of \(r\) brings down a factor of \(dr/dt\).
Since \(V=4\pi r^3/3\) and \(S=4\pi r^2\), we have \(V'=4\pi r^2r'\) and \(S'=8\pi rr'\). The stated rates give \(4\pi r^2r'=3(8\pi rr')\). The radius is decreasing, so division by \(4\pi rr'\) gives \(r=6\). The diameter is 12 units.`,
  },
  {
    id: 10719, number: 596, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 8 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Integral Properties"],
    question: String.raw`For continuous function \(f\), suppose \(\int_1^6 f(x)\,dx=-5\) and \(\int_6^3 f(x)\,dx=-2\). What is the value of \(\int_1^3(5-2f(x))\,dx\)?`,
    choices: [String.raw`\(19\)`, String.raw`\(16\)`, String.raw`\(11\)`, String.raw`\(-4\)`, "NOTA"], answer: "E",
    solution: String.raw`Use the given limits in their original order. Traveling from \(1\) to \(6\) and then back to \(3\) cancels the contribution on \([3,6]\) because reversing the bounds reverses the sign. Thus
\[\begin{aligned}
&\int_1^3 f(x)\,dx=\int_1^6 f(x)\,dx+\int_6^3 f(x)\,dx\\
&=-5-2=-7.
\end{aligned}\]
Linearity gives \(\int_1^3(5-2f(x))\,dx=5(3-1)-2(-7)=24\). That value is absent from A–D, so choose NOTA.`,
  },
  {
    id: 10720, number: 597, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 9 },
    topic: "Limits", difficulty: 2, methods: ["Rationalization"],
    question: String.raw`Determine \(\lim_{x\to3}(x^2-9)/(\sqrt{2x+3}-3)\).`,
    choices: [String.raw`\(9\)`, String.raw`\(16\)`, String.raw`\(18\)`, String.raw`\(36\)`, "NOTA"], answer: "C",
    solution: String.raw`Direct substitution produces \(0/0\). Factoring \(x^2-9=(x-3)(x+3)\) exposes a factor we can also produce in the denominator by multiplying by the conjugate. Since \((2x+3)-9=2(x-3)\), for \(x\ne3\) near \(3\) the expression equals
\[\begin{aligned}
&\frac{(x-3)(x+3)(\sqrt{2x+3}+3)}{2(x-3)}\\
&=\frac{(x+3)(\sqrt{2x+3}+3)}2.
\end{aligned}\]
The limit depends only on nearby values. The simplified expression is continuous at \(3\), giving \(6(3+3)/2=18\).`,
  },
  {
    id: 10721, number: 598, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 10 },
    topic: "Differentiability", difficulty: 2, methods: [],
    question: String.raw`What is the value of \(a+b\) so that \(f(x)=ax+2\) for \(x\le2\) and \(f(x)=3-bx^2\) for \(x>2\) is differentiable for all real \(x\)?`,
    choices: [String.raw`\(-\frac54\)`, String.raw`\(-\frac34\)`, String.raw`\(\frac34\)`, String.raw`\(\frac74\)`, "NOTA"], answer: "C",
    solution: String.raw`Each piece is a polynomial, so only the join at \(x=2\) needs checking. Differentiability requires both a common height and a common slope. From the heights we get \(2a+2=3-4b\). The left derivative is \(a\) and the right derivative approaches \(-2b(2)=-4b\), giving \(a=-4b\).
Substituting into the height equation gives \(-8b+2=3-4b\), so \(-4b=1\). Thus \(b=-1/4\), \(a=1\), and \(a+b=3/4\).`,
  },
  {
    id: 10722, number: 599, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 11 },
    topic: "Linear Approximation", difficulty: 2, methods: ["Product Rule"],
    question: String.raw`For the function \(f(x)=2^x\cos(x^2)\), let \(y=\ell(x)\) be the tangent line at \(x=0\). What is \(\ell(1)\)?`,
    choices: [String.raw`\(1-\ln2\)`, String.raw`\(1+\ln2\)`, String.raw`\(1+2\ln2\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`The line is tangent at \(0\), so use \(\ell(x)=f(0)+f'(0)(x-0)\). The value \(1\) is where we evaluate that line. In the derivative, differentiating \(2^x\) supplies \(\ln 2\), while differentiating \(\cos(x^2)\) supplies the inner derivative \(2x\).
The product and chain rules give \(f'(x)=2^x\ln(2)\cos(x^2)-2^x(2x)\sin(x^2)\). Thus \(f'(0)=\ln2\) and \(f(0)=1\). The tangent line is \(\ell(x)=1+x\ln2\), giving \(\ell(1)=1+\ln2\).`,
  },
  {
    id: 10723, number: 600, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 12 },
    topic: "Implicit Differentiation", difficulty: 2, methods: [],
    question: String.raw`Find all points on the graph of \(xy-y^2=4\) where there is a vertical tangent line.`,
    choices: [String.raw`\((2,4),(-2,4)\)`, String.raw`\((4,2),(-4,-2)\)`, String.raw`\((4,2),(-4,2)\)`, String.raw`\((2,4),(-2,-4)\)`, "NOTA"], answer: "B",
    solution: String.raw`Implicit differentiation gives \(y+xy'-2yy'=0\), so \(y'=y/(2y-x)\). The denominator is zero when \(x=2y\). Substitution into the curve gives \(y^2=4\). At both resulting points the numerator is nonzero, so both tangents are vertical.
Solving \(y^2=4\) gives \(y=2\) or \(-2\). Pair each with \(x=2y\) to get \((4,2)\) and \((-4,-2)\). These exhaust the possibilities because every point with \(2y-x\ne0\) has a finite slope.`,
  },
  {
    id: 10724, number: 601, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 13 },
    topic: "Indefinite Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\int\cos(4x)\sin^3(4x)\,dx\), where \(C\) is some real constant.`,
    choices: [String.raw`\(\frac14\sin^4(4x)+C\)`, String.raw`\(\frac1{16}\sin^4(4x)+C\)`, String.raw`\(\sin^4(4x)+C\)`, String.raw`\(-\frac1{16}\sin^4(4x)+C\)`, "NOTA"], answer: "B",
    solution: String.raw`The factor \(\cos(4x)\) matches the derivative of \(\sin(4x)\) up to a constant. Set \(u=\sin(4x)\). By the chain rule, \(du=4\cos(4x)\,dx\), so \(\cos(4x)\,dx=du/4\). Substituting and applying the power rule gives
\[\frac14\int u^3\,du=\frac14\cdot\frac{u^4}{4}+C.\]
One factor of \(1/4\) comes from the substitution and the other comes from integrating the cube. Replacing \(u\) gives \(\sin^4(4x)/16+C\).`,
  },
  {
    id: 10725, number: 602, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 14 },
    topic: "Function Analysis", difficulty: 2, methods: ["Asymptotes"],
    question: String.raw`Consider the statements about \(f(x)=(3^x+9)/(3-3^x)\). I. \(y=-1\) is a horizontal asymptote. II. \(x=1\) is a vertical asymptote. III. \(y=3\) is a horizontal asymptote. Which statements are true?`,
    choices: ["I only", "II only", "I and II only", "I and III only", "NOTA"], answer: "E",
    solution: String.raw`For the horizontal asymptotes check the two ends separately. At the positive end, dividing by \(3^x\) gives \((1+9/3^x)/(3/3^x-1)\). At the negative end, substitution of the limiting value \(0\) for \(3^x\) gives \(9/3\) directly.
\(3-3^x=0\) when \(x=1\), while the numerator is nonzero, so there is a vertical asymptote at \(x=1\), making II true. As \(x\to\infty\), \(f(x)\to-1\) since the dominant terms in numerator and denominator are \(3^x\) and \(-3^x\). This makes I true. As \(x\to-\infty\), \(3^x\to0\), so \(y=3\) is another horizontal asymptote making III true. So I, II, and III are all true, which is not a choice.`,
  },
  {
    id: 10726, number: 603, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 15 },
    topic: "Derivatives", difficulty: 1, methods: ["Power Rule"],
    question: String.raw`For \(f(x)=\sqrt{x}+6/\sqrt[3]{x}\), find \(f'(1)\).`,
    choices: [String.raw`\(-\frac52\)`, String.raw`\(-\frac32\)`, String.raw`\(-1\)`, String.raw`\(\frac32\)`, "NOTA"], answer: "B",
    solution: String.raw`The reciprocal cube root has exponent \(-1/3\). The power rule multiplies its coefficient by that exponent, giving \(6(-1/3)=-2\), and reduces its exponent by one to \(-4/3\). The square root similarly goes from exponent \(1/2\) to \(-1/2\).
Write \(f(x)=x^{1/2}+6x^{-1/3}\). The power rule gives \(f'(x)=\tfrac12x^{-1/2}-2x^{-4/3}\). At 1 the result is \(1/2-2=-3/2\).`,
  },
  {
    id: 10727, number: 604, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 16 },
    topic: "Derivatives", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`Which of the following is \(\frac{d}{dx}\sec(3x^2)\)?`,
    choices: [String.raw`\(\sec(6x)\)`, String.raw`\(-6x\sec(3x^2)\tan(3x^2)\)`, String.raw`\(-\sec(6x)\)`, String.raw`\(\sec(6x)\tan(6x)\)`, "NOTA"], answer: "E",
    solution: String.raw`To see the outer derivative, write \(\sec u=1/\cos u\). Differentiating the reciprocal gives \(-(-\sin u)/\cos^2u=\sec u\tan u\). Both factors must keep the original inner angle.
Use the chain rule with \(u=3x^2\). Since \((\sec u)'=\sec u\tan u\) with respect to \(u\), multiply by \(u'=6x\). The answer \(6x\sec(3x^2)\tan(3x^2)\) is absent from the listed expressions.`,
  },
  {
    id: 10728, number: 605, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 17 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Derivative of Inverse Functions"],
    question: String.raw`Let \(f\) be a differentiable function such that \(f(3)=15\), \(f(6)=3\), \(f'(3)=-8\), and \(f'(6)=-2\). The function \(g\) is differentiable and \(g=f^{-1}\). What is \(g'(3)\)?`,
    choices: [String.raw`\(-\frac12\)`, String.raw`\(-\frac18\)`, String.raw`\(\frac16\)`, String.raw`\(\frac18\)`, "NOTA"], answer: "A",
    solution: String.raw`The inverse undoes \(f\), so \(f(g(x))=x\). Applying the chain rule gives \(f'(g(x))g'(x)=1\). This tells us to look up the derivative of \(f\) at the input whose output is \(3\).
Derivatives of inverse functions are reciprocals at corresponding points. Since \(f(6)=3\), we have \(g(3)=6\). Hence \(g'(3)=1/f'(6)=-1/2\).`,
  },
  {
    id: 10729, number: 606, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 18 },
    topic: "Limits", difficulty: 2, methods: [],
    question: String.raw`The graph of \(f\) is shown. Consider the following three statements. I. \(\lim_{x\to-4}f(x)=-1\). II. \(\lim_{x\to4^+}f(x)=\infty\). III. \(\lim_{x\to1}f(x)=4\). Which statements are true?`,
    choices: ["I only", "II only", "III only", "II and III only", "NOTA"], answer: "D",
    solution: String.raw`A two-sided limit compares the heights approached from the two directions. For I those heights are \(1\) from the left and \(-1\) from the right, so the limit fails to exist. The filled dot only specifies \(f(-4)\).
For II the superscript \(+\) means to follow the branch with \(x>4\) toward \(4\). It rises without bound, as claimed. In III both branches approach height \(4\) as \(x\) approaches \(1\). The hole affects the value at the point but leaves the limit intact. Thus II and III alone are true.`,
    illustration: { src: "/questions/mu-2023-feb-18.svg", alt: "At −4 the left branch ends with an open point at height 1; the next branch starts with a filled point at −1. Both sides approach the open point (1,4). Both sides rise without bound at the vertical asymptote x=4.", width: 396, height: 282 },
  },
  {
    id: 10730, number: 607, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 19 },
    topic: "Riemann Sums", difficulty: 2, methods: [],
    question: String.raw`Let \(f(x)=x^2-6x+10\) for \(0\le x\le3\). Consider I. Left Riemann approximation with 4 equal subintervals. II. Right Riemann approximation with 4 equal subintervals. III. Trapezoidal approximation with 4 equal subintervals. Which will be an underestimate for \(\int_0^3 f(x)\,dx\)?`,
    choices: ["I only", "II only", "I and III only", "I, II, and III", "NOTA"], answer: "B",
    solution: String.raw`On \([0,3]\), \(f'(x)=2x-6\le0\), so \(f\) decreases. On each of the four subintervals the left endpoint gives the greatest height and the right endpoint the least. Thus the left rectangles lie above the curve and the right rectangles below it. I overestimates and II underestimates.
For III, \(f''(x)=2>0\). The secant joining the endpoints of each subinterval lies above a concave-up curve. The trapezoids therefore overestimate, leaving only II.`,
  },
  {
    id: 10731, number: 608, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 20 },
    topic: "Limits", difficulty: 2, methods: [],
    question: String.raw`Consider I. \(\lim_{x\to\infty}x^3/e^x\). II. \(\lim_{x\to\infty}(x^3-4x^2)/(x-2x^4)\). III. \(\lim_{x\to1}(x^2-1)/|x-1|\). Which of these limits evaluate to 0?`,
    choices: ["I only", "II only", "I and II only", "I and III only", "NOTA"], answer: "C",
    solution: String.raw`For I, three applications of L’Hôpital’s rule give successive ratios \(3x^2/e^x\), \(6x/e^x\), and \(6/e^x\). Each step before the last has form \(\infty/\infty\), and the final limit is \(0\).
For II, divide by \(x^4\) to get \((1/x-4/x^2)/(1/x^3-2)\), which tends to \(0/(-2)=0\).
For III, factor the numerator as \((x-1)(x+1)\). The factor \((x-1)/|x-1|\) is \(-1\) on the left and \(1\) on the right, so the limits are \(-2\) and \(2\). There is no two-sided limit. Only I and II give zero.`,
  },
  {
    id: 10732, number: 609, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 21 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`Find \(\int_1^3 dx/(x^2-2x+5)\).`,
    choices: [String.raw`\(\frac{\pi}{8}\)`, String.raw`\(\frac{\pi}{2}\)`, String.raw`\(\frac{\pi}{4}+1\)`, String.raw`\(\frac{\pi}{2}+1\)`, "NOTA"], answer: "A",
    solution: String.raw`Completing the square gives \(x^2-2x+5=(x-1)^2+4\). Choose \(u=(x-1)/2\) to turn this into \(4(1+u^2)\). Then \(dx=2\,du\), while \(x=1\) and \(x=3\) become \(u=0\) and \(u=1\). Thus
\[\int_1^3\frac{dx}{x^2-2x+5}
=\frac12\int_0^1\frac{du}{1+u^2}
=\frac12[\arctan u]_0^1.\]
The factor \(1/2\) comes from dividing the \(2\) in the differential by the \(4\) in the denominator. The antiderivative is \(\arctan u\) because its derivative is \(1/(1+u^2)\). Since \(\tan(\pi/4)=1\) and \(\arctan 0=0\), the value is \(\pi/8\).`,
  },
  {
    id: 10733, number: 610, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 22 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables"],
    question: String.raw`Let \(y=f(x)\) denote the particular solution to the differential equation \(dy/dx=xy^2\) satisfying the initial condition \(f(2)=2\). What is \(f(1)\)?`,
    choices: [String.raw`\(-\frac12\)`, String.raw`\(\frac12\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`The initial value is nonzero, so we can divide by \(y^2\) near \(x=2\). Separating variables gives \(y^{-2}\,dy=x\,dx\). The antiderivatives give \(-1/y=x^2/2+C\). At \((2,2)\) this reads \(-1/2=2+C\), so \(C=-5/2\).
Multiplying by \(-2\) gives \(2/y=5-x^2\), hence \(y=2/(5-x^2)\). The denominator is positive throughout \([1,2]\), so this same solution reaches \(x=1\). It gives \(f(1)=2/(5-1)=1/2\).`,
  },
  {
    id: 10734, number: 611, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 23 },
    topic: "Derivatives", difficulty: 2, methods: ["Mean Value Theorem"],
    question: String.raw`Consider the graph of \(f'(x)\) shown. What value of \(c\) in \((-3,1)\) satisfies the conclusion of the Mean Value Theorem if \(f(-3)=7\) and \(f(1)=-9\)?`,
    choices: [String.raw`\(c=-4\)`, String.raw`\(c=-1\)`, String.raw`\(c=1\)`, String.raw`\(c=3\)`, "NOTA"], answer: "B",
    solution: String.raw`The Mean Value Theorem equates the instantaneous slope at \(c\) to the average rate of change over the interval. The vertical coordinate on this particular graph already gives the instantaneous slope, so we look for a height on the line.
The secant slope is \((-9-7)/(1-(-3))=-4\). The theorem guarantees an interior point with \(f'(c)=-4\). On the given derivative graph the line passes through \((-1,-4)\), so \(c=-1\).`,
    illustration: { src: "/questions/mu-2023-feb-23.svg", alt: "The graph of f prime is the straight line passing through (−1,−4), (0,−2), (1,0), and (3,4).", width: 300, height: 302 },
  },
  {
    id: 10735, number: 612, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 24 },
    topic: "Continuity", difficulty: 2, methods: ["Intermediate Value Theorem"],
    question: String.raw`Use the table for continuous function \(f\). On the interval \([-4,1]\), what is the least possible number of solutions to \(f(x)=5\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "D",
    solution: String.raw`Compare every table entry to \(5\) by subtracting \(5\). The signs of the resulting values \(22,13,-16,1,-8,-3\) are \(+,+,-,+,-,-\). Each change of sign forces at least one zero of \(f(x)-5\) by the Intermediate Value Theorem.
The table crosses the level 5 between \(-3\) and \(-2\), between \(-2\) and \(-1\), and between \(-1\) and 0. Continuity gives a solution inside each of those disjoint intervals. Connecting successive data points by straight line segments gives exactly three crossings, so the minimum is three.`,
    illustration: { src: "/questions/mu-2023-feb-24-25.svg", alt: "x = −4, −3, −2, −1, 0, 1. The corresponding values of f are 27, 18, −11, 6, −3, 2.", width: 391, height: 96 },
  },
  {
    id: 10736, number: 613, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 25 },
    topic: "Rate of Change", difficulty: 1, methods: [],
    question: String.raw`Use the table for \(f\) and let \(g(x)=-x^2-4x-48\). Which function has a greater average rate of change for \(-4\le x\le-1\)?`,
    choices: ["g has an average rate of change 8 more than f.", "g has an average rate of change 6 more than f.", "g has an average rate of change 1 more than f.", "f has an average rate of change 6 more than g.", "NOTA"], answer: "A",
    solution: String.raw`For either function \(h\), the average rate is the slope \([h(-1)-h(-4)]/[-1-(-4)]\), so both changes use the same denominator \(3\). Substituting into the formula for \(g\) gives \(g(-4)=-16+16-48\) and \(g(-1)=-1+4-48\).
The average rate for \(f\) is \((6-27)/3=-7\). For \(g\), the endpoint values are \(-48\) and \(-45\), giving \((-45+48)/3=1\). Thus the average rate of change of \(g\) is \(1-(-7)=8\) more than that of \(f\).`,
    illustration: { src: "/questions/mu-2023-feb-24-25.svg", alt: "x = −4, −3, −2, −1, 0, 1. The corresponding values of f are 27, 18, −11, 6, −3, 2.", width: 391, height: 96 },
  },
  {
    id: 10737, number: 614, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 26 },
    topic: "Rate of Change", difficulty: 1, methods: [],
    question: String.raw`Timothy the sheep moves back and forth along the \(x\)-axis so that at \(t\ge0\) seconds, his velocity is \(v(t)=6t-24\) meters per second. If Timothy’s starting position is \(x(0)=2\) meters, in meters, what is Timothy’s position at \(t=1\)?`,
    choices: [String.raw`\(-19\)`, String.raw`\(-18\)`, String.raw`\(-17\)`, String.raw`\(-15\)`, "NOTA"], answer: "A",
    solution: String.raw`Velocity is the derivative of position, so integrating velocity gives the change in position. The velocity stays negative throughout the first second, which means the displacement should be negative.
Integrate to find the position \(x(t)=3t^2-24t+C\). Since \(x(0)=2\), \(C=2\). Therefore \(x(1)=3-24+2=-19\) meters.
The displacement is \(3-24=-21\) meters. Starting two meters to the right of the origin accounts for the final position of \(-19\) meters.`,
  },
  {
    id: 10738, number: 615, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 27 },
    topic: "Limits", difficulty: 3, methods: ["L'Hopital's Rule"],
    question: String.raw`Determine \(\lim_{x\to0}\frac{\int_1^{e^x}t^2\,dt}{\arctan(3x)}\).`,
    choices: [String.raw`\(\frac19\)`, String.raw`\(\frac16\)`, String.raw`\(\frac13\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`At \(x=0\) the integral has identical endpoints because \(e^0=1\), and \(\arctan 0=0\). When differentiating the integral, evaluate \(t^2\) at the moving upper endpoint and multiply by its rate of change. The lower endpoint is fixed.
Substitution gives \(0/0\). By the fundamental theorem and chain rule the numerator’s derivative is \((e^x)^2e^x=e^{3x}\). The denominator’s derivative is \(3/(1+9x^2)\). L’Hôpital’s rule gives the ratio at zero, \(1/3\).
Indeed the differentiated quotient is \(e^{3x}(1+9x^2)/3\), continuous at \(0\).`,
  },
  {
    id: 10739, number: 616, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 28 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Integration by Parts"],
    question: String.raw`The function \(f\) is twice differentiable and its derivatives are continuous. The table gives values of \(f,f',f''\) at \(x=0\) and \(x=1\). Find \(\int_0^1 xf''(x)\,dx\).`,
    choices: [String.raw`\(7\)`, String.raw`\(9\)`, String.raw`\(11\)`, String.raw`\(13\)`, "NOTA"], answer: "B",
    solution: String.raw`Choose the factor \(x\) to differentiate because its derivative is \(1\). Integrating the other factor once gives \(v=f'(x)\). This reduces the remaining integral to the change in \(f\), so the two endpoint columns of the table suffice.
Using integration by parts with \(u=x\), \(dv=f''(x)\,dx\), we get \(\int xf''(x)\,dx=xf'(x)-\int f'(x)\,dx\). By the Fundamental Theorem of Calculus an antiderivative is \(xf'(x)-f(x)\). Evaluating on \([0,1]\) yields \((1f'(1)-f(1))-(0f'(0)-f(0))=(4-(-3))-(-2)=9\) using the table given.`,
    illustration: { src: "/questions/mu-2023-feb-28.svg", alt: "At x=0, f=2, f prime=1 and f double prime=−1. At x=1, f=−3, f prime=4 and f double prime=2.", width: 306, height: 132 },
  },
  {
    id: 10740, number: 617, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 29 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Partial Fractions"],
    question: String.raw`Which is the area under the curve \(f(x)=1/(x^2-1)\) on the interval \([2,3]\)?`,
    choices: [String.raw`\(\frac12\ln(2/3)\)`, String.raw`\(\frac12\ln(3/2)\)`, String.raw`\(\ln(3/2)\)`, String.raw`\(\ln(2/3)\)`, "NOTA"], answer: "B",
    solution: String.raw`The factors are \(x-1\) and \(x+1\). Writing the fractions with numerators \(A\) and \(B\) and clearing denominators gives \(1=A(x+1)+B(x-1)\). Setting \(x=1\) gives \(A=1/2\), and setting \(x=-1\) gives \(B=-1/2\). Both logarithm arguments are positive on \([2,3]\).
The function is positive on the interval. Partial fractions give \(1/(x^2-1)=\tfrac12(1/(x-1)-1/(x+1))\). Evaluate the antiderivative \(\tfrac12\ln((x-1)/(x+1))\) at 3 and 2. The area is \(\tfrac12(\ln(1/2)-\ln(1/3))=\tfrac12\ln(3/2)\).`,
  },
  {
    id: 10741, number: 618, division: "Mu",
    source: { competition: "2023 February Regional", event: "Calculus Individual", questionNumber: 30 },
    topic: "Function Analysis", difficulty: 2, methods: [],
    question: String.raw`Use the graph of \(y=f'(x)\) shown. Which statement is false?`,
    choices: ["f is increasing on the open intervals −4 < x < 0 and x > 3.", "f has one relative minimum.", "f has two points of inflection.", "f is concave down on the open interval −2 < x < 2.", "NOTA"], answer: "B",
    solution: String.raw`A relative minimum of \(f\) occurs where \(f'\) changes from negative to positive. Reading left to right across the axis crossings, the signs are \(-,+,-,+\). The middle crossing at \(0\) gives a maximum. For concavity we instead check where the graph of \(f'\) rises or falls.
Choice A is true since \(f'(x)>0\) for \(-4<x<0\) and \(x>3\). Choice C is true since \(f'\) changes from increasing to decreasing at \(x=-2\) and decreasing to increasing at \(x=2\). Choice D is true since \(f'\) is decreasing on \(-2<x<2\). Choice B is false since \(f'\) changes from negative to positive both at \(x=-4\) and at \(x=3\), showing there are two relative minima.`,
    illustration: { src: "/questions/mu-2023-feb-30.svg", alt: "f prime crosses the horizontal axis at −4 and 0 on a downward-opening arc with maximum at x=−2. At (2,−3) it turns into a rising straight line crossing at x=3.", width: 319, height: 302 },
  },
];
