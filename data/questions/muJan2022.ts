import type { Question } from "@/types/question";

export const muJan2022Questions: Question[] = [
  {
    id: 10862, number: 739, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 1 },
    topic: "Derivatives", difficulty: 1, methods: ["Power Rule"],
    question: String.raw`What is the slope of the tangent line to the function \(f(x)=3x^2\) at \(x=1\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(3\)`, String.raw`\(6\)`, "NOTA"], answer: "D",
    solution: String.raw`The slope of the tangent line to a function \(f\) at \(x=a\) is \(f'(a)\). Since \(f(x)=3x^2\), the power rule gives \(f'(x)=3\cdot2x=6x\).

At \(x=1\) the slope is \(f'(1)=6\). The value \(f(1)=3\) tells us the height of the point of tangency, which is a different quantity.`,
  },
  {
    id: 10863, number: 740, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 2 },
    topic: "Derivatives", difficulty: 1, methods: ["Chain Rule", "Tangency"],
    question: String.raw`Which of the following is a normal line to \(f(x)=(3x-2)^2+2x\) at \(x=1\)?`,
    choices: [String.raw`\(x+4y=11\)`, String.raw`\(8x-y=5\)`, String.raw`\(x-8y=-23\)`, String.raw`\(x+8y=25\)`, "NOTA"], answer: "D",
    solution: String.raw`The normal line is perpendicular to the tangent at the given point. By the chain rule, \(f'(x)=2(3x-2)\cdot3+2\), so the tangent slope is \(f'(1)=8\). The normal slope is its negative reciprocal, \(-\frac18\).

Both lines pass through \((1,f(1))=(1,3)\). The normal therefore has equation \(y-3=-\frac18(x-1)\). Multiplying by \(8\) and collecting terms gives \(x+8y=25\).`,
  },
  {
    id: 10864, number: 741, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 3 },
    topic: "Derivatives", difficulty: 1, methods: ["Derivative of Inverse Functions"],
    question: String.raw`Determine \(f'(\frac12)\) if \(f(x)=\arcsin(x)\).`,
    choices: [String.raw`\(\frac{2\sqrt3}3\)`, String.raw`\(-\frac{4\sqrt3}3\)`, String.raw`\(-\frac{8\sqrt3}3\)`, String.raw`\(\frac{8\sqrt3}3\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(y=\arcsin x\), so \(\sin y=x\). Implicit differentiation gives \(\cos y\,y'=1\). On the interior of the principal range of arcsine, \(\cos y\) is positive, so \(\cos y=\sqrt{1-x^2}\).

Thus \(f'(x)=1/\sqrt{1-x^2}\). At \(x=\frac12\) the denominator is \(\sqrt{\frac34}=\frac{\sqrt3}2\). Its reciprocal is \(\frac2{\sqrt3}=\frac{2\sqrt3}3\).`,
  },
  {
    id: 10865, number: 742, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 4 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to0}\frac{5x^4+6x+12}{3x^4-2x^2+5x-2}\). Select DNE if you believe the limit does not exist.`,
    choices: [String.raw`\(-6\)`, String.raw`\(0\)`, String.raw`\(\frac53\)`, "DNE", "NOTA"], answer: "A",
    solution: String.raw`Both polynomials are continuous at \(x=0\). In the denominator all terms containing \(x\) vanish there, leaving \(-2\). Since this is nonzero, the quotient is also continuous at \(0\) and direct substitution is valid.

The numerator becomes \(12\), so the limit is \(\frac{12}{-2}=-6\).`,
  },
  {
    id: 10866, number: 743, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 5 },
    topic: "Optimization", difficulty: 2, methods: ["Critical Points"],
    question: String.raw`The function \(h(t)=t^3+3t^2-9t+6\) attains a maximum \(M\) and minimum \(m\) on the interval \([-6,2]\). What is \(M+m\)?`,
    choices: [String.raw`\(-40\)`, String.raw`\(-15\)`, String.raw`\(9\)`, String.raw`\(34\)`, "NOTA"], answer: "B",
    solution: String.raw`A polynomial is continuous and differentiable everywhere, so its extrema on a closed interval must occur at endpoints or at interior points where its derivative vanishes. Here \(h'(t)=3t^2+6t-9=3(t+3)(t-1)\).

Both critical points, \(-3\) and \(1\), lie in the interval. They give \(h(-3)=33\) and \(h(1)=1\). At the endpoints we get \(h(-6)=-48\) and \(h(2)=8\).

Comparing all four values gives \(M=33\) and \(m=-48\). Their sum is \(-15\).`,
  },
  {
    id: 10867, number: 744, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 6 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates", "Product Rule"],
    question: String.raw`A right circular cone has a fixed height of \(3\ \mathrm{cm}\). If the radius is increasing at a rate of \(1\ \mathrm{cm/s}\), find the rate of change of the total surface area when the volume is \(16\pi\ \mathrm{cm}^3\).`,
    choices: [String.raw`\(11\pi\ \mathrm{cm}^2/\mathrm{s}\)`, String.raw`\(13\pi\ \mathrm{cm}^2/\mathrm{s}\)`, String.raw`\(\frac{81\pi}5\ \mathrm{cm}^2/\mathrm{s}\)`, String.raw`\(\frac{16\pi}5\ \mathrm{cm}^2/\mathrm{s}\)`, "NOTA"], answer: "C",
    solution: String.raw`With height \(3\), the volume is \(V=\frac13\pi r^2(3)=\pi r^2\). Thus \(V=16\pi\) gives \(r=4\). The slant height is \(\ell=\sqrt{9+r^2}\), so at that instant \(\ell=5\).

The slant height also changes. Differentiating \(\ell^2=9+r^2\) with respect to time gives \(\ell'=rr'/\ell=4/5\) since \(r'=1\).

Add the base and lateral areas to get \(A=\pi r^2+\pi r\ell\). The product rule gives \(A'=2\pi rr'+\pi r'\ell+\pi r\ell'\). Substitution yields \(8\pi+5\pi+16\pi/5=81\pi/5\) square centimeters per second.`,
  },
  {
    id: 10868, number: 745, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 7 },
    topic: "Limits", difficulty: 1, methods: ["Exponential Limits"],
    question: String.raw`It is well known that the form \(1^{+\infty}\) is indeterminate. With this in mind, evaluate \(\lim_{n\to\infty}1^n\). Select DNE if you believe the limit does not exist.`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(n\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`An indeterminate form means that knowing only the limits of the base and exponent is insufficient. For instance, \((1+1/n)^n\) has a base approaching \(1\) and tends to \(e\).

Here the base equals \(1\) at every step, so \(1^n=1\) for every positive integer \(n\). The sequence is constant and its limit is \(1\).`,
  },
  {
    id: 10869, number: 746, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 8 },
    topic: "Differentiability", difficulty: 1, methods: ["Intermediate Value Theorem", "Mean Value Theorem"],
    question: String.raw`How many of the following theorems (if any) can be applied to the equation \(y=(2-x)^{2/3}\) on the interval \([0,3]\)?

I. Extreme Value Theorem

II. Intermediate Value Theorem

III. Rolle’s Theorem

IV. Mean Value Theorem for Derivatives`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`The function is the square of the real cube root of \(2-x\), so it is continuous throughout the closed interval. This is enough for both the Extreme Value Theorem and the Intermediate Value Theorem.

For \(x\ne2\) the derivative is \(-\frac{2}{3\sqrt[3]{2-x}}\). At \(x=2\) the difference quotient is \(\lvert h\rvert^{2/3}/h\), which has no finite limit. This interior cusp rules out both Rolle’s Theorem and the Mean Value Theorem for Derivatives. Rolle’s endpoint condition also fails since \(2^{2/3}\ne1\). Exactly two theorems apply.`,
  },
  {
    id: 10870, number: 747, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 9 },
    topic: "Riemann Sums", difficulty: 1, methods: [],
    question: String.raw`Using a left hand Riemann sum with three equal subintervals, approximate the area under the curve \(y=x^2\) on the interval \([3,4]\).`,
    choices: [String.raw`\(\frac{302}{81}\)`, String.raw`\(\frac{302}{27}\)`, String.raw`\(\frac{55}3\)`, String.raw`\(\frac{101}9\)`, "NOTA"], answer: "B",
    solution: String.raw`The width of each rectangle is \(\Delta x=(4-3)/3=\frac13\). Starting at \(3\) and adding this width twice gives the three left endpoints \(3,\frac{10}3,\frac{11}3\). The right boundary \(4\) is excluded.

Squaring the left endpoints gives heights \(\frac{81}9,\frac{100}9,\frac{121}9\). Multiply their sum by the common width to get \(\frac13(\frac{81+100+121}9)=\frac{302}{27}\).`,
  },
  {
    id: 10871, number: 748, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 10 },
    topic: "Limits", difficulty: 1, methods: ["Exponential Limits"],
    question: String.raw`Evaluate \(\lim_{n\to0}(1+n)^{\frac1{2n}}\). Select DNE if you believe the limit does not exist.`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(e\)`, "DNE", "NOTA"], answer: "E",
    solution: String.raw`The standard exponential limit is \(\lim_{n\to0}(1+n)^{1/n}=e\). To account for the extra \(2\) in the denominator of the exponent, write \((1+n)^{1/(2n)}=\sqrt{(1+n)^{1/n}}\). This is valid on both sides of zero for \(n\) sufficiently close to zero because \(1+n>0\).

The square root is continuous at \(e\), so the result is \(\sqrt e\). This is strictly between \(1\) and \(e\), and the limit exists. None of the listed answers applies.`,
  },
  {
    id: 10872, number: 749, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 11 },
    topic: "Optimization", difficulty: 2, methods: ["Mean Value Theorem"],
    question: String.raw`There exists a function \(f\) that is continuous and differentiable on \([0,5]\) with \(f(5)=20\) and \(\lvert f'(x)-1\rvert\le2\) for all \(x\) on \([0,5]\). Find the minimum possible value of \(f(0)\).`,
    choices: [String.raw`\(-5\)`, String.raw`\(0\)`, String.raw`\(5\)`, String.raw`\(25\)`, "NOTA"], answer: "C",
    solution: String.raw`The derivative bound means \(-2\le f'(x)-1\le2\), or \(-1\le f'(x)\le3\). To make the starting value small while ending at \(20\), we need the largest possible increase over the interval.

By the Mean Value Theorem, \(\frac{20-f(0)}5=f'(c)\) for some \(0<c<5\). The upper bound \(3\) gives \(20-f(0)\le15\), so \(f(0)\ge5\).

The line \(f(x)=3x+5\) achieves this bound. It satisfies \(f(5)=20\) and \(\lvert f'(x)-1\rvert=2\) everywhere, so the minimum is \(5\).`,
  },
  {
    id: 10873, number: 750, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 12 },
    topic: "Function Analysis", difficulty: 2, methods: ["First Derivative Test"],
    question: String.raw`A car is moving in a straight line on the \(x\)-axis with a position given by \(x(t)=2t^3-21t^2+60t+8\). Of the following time intervals \((t)\), on which intervals is the car only speeding up? Select all correct intervals.

I. \((0,1)\)

II. \((2,3)\)

III. \((4,5)\)

IV. \((5,6)\)`,
    choices: ["IV", "I and IV", "I and III", "II and IV", "NOTA"], answer: "D",
    solution: String.raw`A car speeds up when its velocity and acceleration have the same sign. Differentiate the position to get \(v(t)=6t^2-42t+60=6(t-2)(t-5)\). Differentiate again to get \(a(t)=12t-42=12(t-\frac72)\).

On I the velocity is positive and the acceleration is negative, so the car slows down. On II both are negative, so it speeds up while moving in the negative direction.

On III the velocity is negative and the acceleration is positive, so the car slows down. On IV both are positive, so it speeds up. The correct intervals are II and IV.`,
  },
  {
    id: 10874, number: 751, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 13 },
    topic: "Derivatives", difficulty: 3, methods: ["Mean Value Theorem", "Chain Rule", "Second Derivative Test"],
    question: String.raw`Use the following table to answer this question. The table shows a function \(f(x)\), and its derivatives, evaluated at select \(x\)-values. Assume \(f(x)\) and its derivatives are continuous and differentiable on the interval \([1,6]\).

Which of the following statements are true?

I. There is a local minimum at \(x=3\).

II. \(f'(x)\ge5\) at some \(x\) on the interval \([1,6]\).

III. Let \(g(x)=f(f(f'(x)))\). Then \(g'(5)=24\).`,
    illustration: { src: "/questions/mu-2022-jan-13.svg", alt: "For x = 1, 2, 3, 4, 5, 6 respectively, f(x) = −6, −5, 3, 4, 10, 12. The corresponding first derivatives are −1, 2, 0, 2, 4, −10 and the second derivatives are 5, 0, −3, 1, 6, 4.", width: 392, height: 116 },
    choices: ["II", "I and II", "II and III", "III", "NOTA"], answer: "C",
    solution: String.raw`For I, the table gives \(f'(3)=0\) and \(f''(3)=-3<0\). By the second derivative test, \(f\) has a strict local maximum there. I is false.

For II, none of the listed first derivatives reaches \(5\), but the table leaves out all the points between the integers. On \([2,5]\) the average slope is \(\frac{f(5)-f(2)}{5-2}=\frac{10-(-5)}3=5\). The Mean Value Theorem guarantees \(f'(c)=5\) for some \(c\in(2,5)\), so II is true.

For III, applying the chain rule twice gives \(g'(x)=f'(f(f'(x)))\,f'(f'(x))\,f''(x)\). Work from the inside out. We have \(f'(5)=4\) and \(f(4)=4\), so both first derivatives in the product are evaluated at \(4\). Thus \(g'(5)=2\cdot2\cdot6=24\). III is true as well.`,
  },
  {
    id: 10875, number: 752, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 14 },
    topic: "Implicit Differentiation", difficulty: 2, methods: ["Product Rule"],
    question: String.raw`Determine the slope of the tangent line to the curve \(x^2-xy\sqrt x+xy=4\) when \(x=4\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(4\)`, String.raw`\(\frac32\)`, "NOTA"], answer: "A",
    solution: String.raw`Start by finding the point on the curve. Substituting \(x=4\) gives \(16-8y+4y=4\), so \(y=3\).

Rewrite the equation as \(x^2+(x-x^{3/2})y=4\). Differentiate the product with \(y\) depending on \(x\) to obtain \(2x+(1-\frac32\sqrt x)y+(x-x^{3/2})y'=0\).

At \((4,3)\) this becomes \(8+(1-3)3+(4-8)y'=0\). Hence \(2-4y'=0\) and the tangent slope is \(\frac12\).`,
  },
  {
    id: 10876, number: 753, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 15 },
    topic: "Inverse Functions", difficulty: 1, methods: ["Derivative of Inverse Functions"],
    question: String.raw`It is known that \(h(x)=x^2+3x\). For all \(x\ge0\), the function \(h(x)\) is monotonic and has an inverse. Let \(g(x)=h^{-1}(x)\). Find \(g'(4)\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac15\)`, String.raw`\(1\)`, String.raw`\(3\)`, "NOTA"], answer: "B",
    solution: String.raw`To find \(g(4)\), solve \(h(x)=4\). Factoring \(x^2+3x-4=0\) gives \((x+4)(x-1)=0\). Only \(x=1\) is in the given domain, so \(g(4)=1\).

Since \(h(g(x))=x\), the chain rule gives \(h'(g(x))g'(x)=1\). We have \(h'(x)=2x+3\) and \(h'(1)=5\). At \(x=4\) this gives \(5g'(4)=1\), so \(g'(4)=\frac15\).`,
  },
  {
    id: 10877, number: 754, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 16 },
    topic: "Optimization", difficulty: 3, methods: ["Pythagorean Theorem", "First Derivative Test"],
    question: String.raw`Matt wants to place a cone inside of a sphere. What is the volume of the largest right circular cone that is completely contained by a sphere of radius \(2\)? Hint: find a relationship between the radius of the cone and the height of the cone in terms of the radius of the sphere.`,
    choices: [String.raw`\(\frac{32\pi}{81}\)`, String.raw`\(\frac{32\pi}{27}\)`, String.raw`\(\frac{32\pi}9\)`, String.raw`\(\frac{256\pi}{81}\)`, "NOTA"], answer: "D",
    solution: String.raw`For a fixed base plane, the largest possible base fills the circular cross section of the sphere. Its center lies on a diameter perpendicular to that plane. The greatest height is obtained by placing the vertex at the farther end of this diameter.

Let \(h\) be the height measured from the vertex and \(r\) the base radius. The base plane is \(\lvert h-2\rvert\) from the sphere’s center. In a cross section through the axis, the Pythagorean theorem gives \(r^2+(h-2)^2=4\), so \(r^2=4h-h^2\).

The volume is \(V=\frac\pi3r^2h=\frac\pi3(4h^2-h^3)\). Then \(V'(h)=\frac\pi3 h(8-3h)\). For \(0<h<4\), this changes from positive to negative at \(h=\frac83\), so that height maximizes the volume.

At this height \(r^2=\frac{32}9\). The maximum volume is \(\frac\pi3\cdot\frac{32}9\cdot\frac83=\frac{256\pi}{81}\).`,
  },
  {
    id: 10878, number: 755, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 17 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates"],
    question: String.raw`A particle \(P\) is traveling along the parabola \(y^2=x+2\). The particle remains above the \(x\)-axis and its \(y\)-coordinate is increasing at a rate of \(1\) unit per second. If the projection of the particle onto the \(x\)-axis is \(C\), determine the rate of change of the area of the triangle formed by \(P\), \(C\), and the origin when \(x=5\).`,
    choices: [String.raw`\(10\ \mathrm{units}^2/\mathrm{s}\)`, String.raw`\(\frac72\ \mathrm{units}^2/\mathrm{s}\)`, String.raw`\(\frac{19}2\ \mathrm{units}^2/\mathrm{s}\)`, String.raw`\(\frac{21}2\ \mathrm{units}^2/\mathrm{s}\)`, "NOTA"], answer: "C",
    solution: String.raw`Near \(x=5\) the triangle has positive base \(x\) and height \(y\), so its area is \(A=xy/2\). Since the given rate is \(\frac{dy}{dt}=1\), use \(x=y^2-2\) to write \(A=\frac12(y^3-2y)\).

Differentiating with respect to time gives \(\frac{dA}{dt}=\frac12(3y^2-2)\frac{dy}{dt}\). At \(x=5\) we have \(y^2=7\). Thus the area is increasing at \(\frac12(21-2)\cdot1=\frac{19}2\) square units per second.`,
  },
  {
    id: 10879, number: 756, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 18 },
    topic: "Linear Approximation", difficulty: 2, methods: [],
    question: String.raw`Use a linear approximation to determine \(\sin(63^\circ)\), given that \(\sin(60^\circ)=\frac{\sqrt3}2\).`,
    choices: [String.raw`\(\frac{\pi+60\sqrt3}{120}\)`, String.raw`\(\frac{\pi+20\sqrt3}{60}\)`, String.raw`\(\frac{3+\sqrt3}2\)`, String.raw`\(\frac{3-\sqrt3}2\)`, "NOTA"], answer: "A",
    solution: String.raw`The derivative formula \(\frac{d}{dx}\sin x=\cos x\) uses radians. Convert the starting angle to \(a=60^\circ=\pi/3\) and the change in angle to \(h=3^\circ=\pi/60\).

The tangent line approximation is \(\sin(a+h)\approx\sin a+h\cos a\). Since \(\cos(\pi/3)=1/2\), the correction to the given sine value is \(\frac{\pi}{60}\cdot\frac12=\frac\pi{120}\).

Adding gives \(\frac{\sqrt3}2+\frac\pi{120}=\frac{\pi+60\sqrt3}{120}\).`,
  },
  {
    id: 10880, number: 757, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 19 },
    topic: "Implicit Differentiation", difficulty: 3, methods: ["Tangency"],
    question: String.raw`Consider the ellipse \(x^2+2y^2=5\). There are two tangent lines to this ellipse that pass through the point \((3,0)\). Find the \(y\)-intercept of the line with negative slope.`,
    choices: [String.raw`\(\frac{5\sqrt5}4\)`, String.raw`\(\frac{3\sqrt{10}}4\)`, String.raw`\(\frac{5\sqrt2}2\)`, String.raw`\(\frac{3\sqrt2}2\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \((a,b)\) be the point of tangency. Implicit differentiation gives \(2x+4yy'=0\), so the tangent has slope \(-a/(2b)\). Because it also passes through \((3,0)\), its slope is \(b/(a-3)\).

Equating the two expressions and cross-multiplying gives \(3a-a^2=2b^2\). The point lies on the ellipse, so \(3a=a^2+2b^2=5\). Thus \(a=5/3\), and the ellipse equation gives \(b^2=10/9\).

A negative slope requires \(b>0\) since \(a>0\). Take \(b=\sqrt{10}/3\), giving slope \(-\frac{5}{2\sqrt{10}}=-\frac{\sqrt{10}}4\). The line is \(y=-\frac{\sqrt{10}}4(x-3)\), so at \(x=0\) its intercept is \(\frac{3\sqrt{10}}4\).`,
  },
  {
    id: 10881, number: 758, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 20 },
    topic: "Derivatives", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`Evaluate the derivative of the function \(f(x)=\lvert x^2-4\rvert+\lvert3x-4\rvert\) at \(x=\frac53\).`,
    choices: [String.raw`\(\frac13\)`, String.raw`\(-\frac13\)`, String.raw`\(\frac{19}3\)`, String.raw`\(-\frac{19}3\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(\frac43<\frac53<2\), on a whole neighborhood of the point we have \(x^2-4<0\) and \(3x-4>0\). The first expression changes sign when removing its absolute value, while the second stays the same.

Thus \(f(x)=(4-x^2)+(3x-4)=3x-x^2\) near \(\frac53\). Differentiate this expression to get \(f'(x)=3-2x\), so \(f'(\frac53)=3-\frac{10}3=-\frac13\).`,
  },
  {
    id: 10882, number: 759, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 21 },
    topic: "Function Analysis", difficulty: 1, methods: ["Power Rule"],
    question: String.raw`How many inflection points does \(f(x)=x^3+x+1\) have?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "B",
    solution: String.raw`An inflection point is where the graph changes concavity. Differentiate twice to get \(f'(x)=3x^2+1\) and \(f''(x)=6x\).

The second derivative is negative for \(x<0\) and positive for \(x>0\). Hence the graph changes from concave down to concave up at \(x=0\). There are no other sign changes, so there is exactly one inflection point, \((0,1)\).`,
  },
  {
    id: 10883, number: 760, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 22 },
    topic: "Optimization", difficulty: 3, methods: ["Tangency"],
    question: String.raw`There is a family of parabolas of the form \(y=ax^2+b\) for real numbers \(a\) and \(b\) that intersects the parabola \(y=x^2+1\) at right angles. If \(b\) lies in \([2,4]\), determine the maximum value of \(a\).`,
    choices: [String.raw`\(-\frac13\)`, String.raw`\(-\frac17\)`, String.raw`\(-\frac1{11}\)`, String.raw`\(\frac15\)`, "NOTA"], answer: "C",
    solution: String.raw`At an intersection with \(x\)-coordinate \(u\), the tangent slopes are \(2au\) and \(2u\). Perpendicular tangents have product \(-1\), so \(4au^2=-1\) and \(au^2=-\frac14\).

The two parabolas have equal heights at \(u\). Substituting gives \(u^2+1=au^2+b=b-\frac14\), so \(u^2=b-\frac54\). This is positive throughout the allowed interval.

Therefore \(a=-\frac1{4u^2}=-\frac1{4b-5}\). As \(b\) increases, the positive denominator grows and this negative value approaches zero. Its maximum occurs at \(b=4\), giving \(a=-\frac1{11}\).`,
  },
  {
    id: 10884, number: 761, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 23 },
    topic: "Optimization", difficulty: 2, methods: ["Second Derivative Test"],
    question: String.raw`Keith has taught physics for quite a few years, and he has an equation he needs you to minimize. Given that \(\ell\) is a nonzero real constant and \(x\ne0,\ell\), what value of \(x\) gives a local minimum of \(E(x)=\frac1{x^2}+\frac1{(\ell-x)^2}\)?`,
    choices: [String.raw`\(2\ell\)`, String.raw`\(\frac\ell4\)`, String.raw`\(\frac\ell3\)`, String.raw`\(\frac\ell2\)`, "NOTA"], answer: "D",
    solution: String.raw`Differentiate to obtain \(E'(x)=-\frac2{x^3}+\frac2{(\ell-x)^3}\). The plus sign arises because the power rule supplies a factor of \(-2\) and the inner derivative of \(\ell-x\) supplies another factor of \(-1\).

Setting the derivative to zero gives \(x^3=(\ell-x)^3\). Cubing is one-to-one over the reals, so \(x=\ell-x\), or \(x=\ell/2\). Since \(\ell\ne0\), this lies in the domain.

To check the type of critical point, compute \(E''(x)=\frac6{x^4}+\frac6{(\ell-x)^4}\). It is positive everywhere in the domain, confirming a local minimum at \(x=\ell/2\).`,
  },
  {
    id: 10885, number: 762, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 24 },
    topic: "Optimization", difficulty: 2, methods: ["Distance Formula", "Completing the Square"],
    question: String.raw`Lauren loves rivers. She is standing at the point \((5,0)\) and wants to know the point on the river \(y=\sqrt{4x}\) that is closest to her. What is the product of the \(x\) and \(y\) coordinates of this point?`,
    choices: [String.raw`\(6\sqrt3\)`, String.raw`\(6\sqrt2\)`, String.raw`\(6\)`, String.raw`\(12\)`, "NOTA"], answer: "A",
    solution: String.raw`For a point \((x,y)\) on the river, its squared distance to Lauren is \(d^2=(x-5)^2+y^2\). Since the square root is increasing, the point minimizing \(d^2\) also minimizes \(d\).

Use \(y^2=4x\) to get \(d^2=x^2-6x+25=(x-3)^2+16\). The square is smallest at \(x=3\), which is allowed since \(x\ge0\).

The river uses the positive square root, so the corresponding \(y\) is \(\sqrt{12}=2\sqrt3\). The product is \(3(2\sqrt3)=6\sqrt3\).`,
  },
  {
    id: 10886, number: 763, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 25 },
    topic: "Polynomials", difficulty: 2, methods: ["Tangency"],
    question: String.raw`Consider the equation \(y=ax^2+bx+c\) for real numbers \(a,b,\) and \(c\). It is known that the curve is tangent to the line \(10x-y=11\) at \((2,9)\) and passes through the point \((1,2)\). Find \(a-b+c\).`,
    choices: [String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, "NOTA"], answer: "D",
    solution: String.raw`Write the quadratic as \(p(x)\). The tangent line is \(y=10x-11\). Since it agrees with \(p\) in both value and slope at \(x=2\), the difference \(p(x)-(10x-11)\) has a double root there. Thus \(p(x)=10x-11+k(x-2)^2\) for some constant \(k\).

Substitute \((1,2)\) to find \(2=-1+k\), so \(k=3\). The quantity \(a-b+c\) is exactly \(p(-1)\). Evaluating directly gives \(-10-11+3(-3)^2=6\).`,
  },
  {
    id: 10887, number: 764, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 26 },
    topic: "Derivatives", difficulty: 2, methods: ["Chain Rule"],
    question: String.raw`Michelle knows how important it is to read carefully and check your work. Let \(A(x)=\frac{d}{dx}(x^3+x)\) and \(B(x)=\frac{d}{d\sqrt{x}}(x^3+x)\). Find \(A(4)-B(4)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(25\)`, String.raw`\(-147\)`, String.raw`\(13\)`, "NOTA"], answer: "C",
    solution: String.raw`The first derivative is with respect to \(x\), so \(A(x)=3x^2+1\) and \(A(4)=49\). In \(B(x)\), the variable of differentiation is \(u=\sqrt x\).

Since \(x=u^2\), we can rewrite \(x^3+x\) as \(u^6+u^2\). Its derivative with respect to \(u\) is \(6u^5+2u\). When \(x=4\) we have \(u=2\), so \(B(4)=6(2^5)+4=196\).

Finally, \(A(4)-B(4)=49-196=-147\).`,
  },
  {
    id: 10888, number: 765, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 27 },
    topic: "Indefinite Integrals", difficulty: 2, methods: ["Limit Definition of Derivatives"],
    question: String.raw`Let \(f\) be differentiable on \((-\frac\pi2,\frac\pi2)\). Define the function \(g(x)=\lim_{n\to\infty}n\left[f(x+\frac1n)-f(x)\right]\). If \(g(x)=\sin(x)+\sec(x)\tan(x)\) and \(f(0)=1\), then find \(f(\frac\pi4)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\frac{2+\sqrt2}2\)`, String.raw`\(\frac\pi4\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(h=1/n\). The expression inside the limit becomes \(\frac{f(x+h)-f(x)}h\) with \(h\to0\) through positive values. Since \(f\) is differentiable, this limit is \(f'(x)\).

Thus \(f'(x)=\sin x+\sec x\tan x\). Recognize the derivatives of \(-\cos x\) and \(\sec x\) to obtain \(f(x)=-\cos x+\sec x+C\). At \(x=0\) this gives \(1=-1+1+C\), so \(C=1\).

At \(x=\pi/4\), cosine is \(\sqrt2/2\) and secant is \(\sqrt2\). Thus \(f(\frac\pi4)=-\frac{\sqrt2}2+\sqrt2+1=\frac{2+\sqrt2}2\).`,
  },
  {
    id: 10889, number: 766, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 28 },
    topic: "Optimization", difficulty: 3, methods: ["Even Functions", "First Derivative Test"],
    question: String.raw`David decides to build his garden in the region bounded below by the \(x\)-axis and above by the function \(f(x)=e^{-x^2}(1+x^2)\). His garden must be rectangular with one side on the \(x\)-axis, and naturally, he wishes for his garden to be as large as possible. What is the area of David’s garden?`,
    choices: [String.raw`\(\frac1e\)`, String.raw`\(\frac2e\)`, String.raw`\(\frac4e\)`, String.raw`\(\frac4{e^2}\)`, "NOTA"], answer: "C",
    solution: String.raw`The function is even, and the product rule gives \(f'(x)=-2x^3e^{-x^2}\). Thus the graph is symmetric about the \(y\)-axis and drops as we move away from it in either direction.

For any fixed width \(2x\) with \(x>0\), at least one end of the base must be at least \(x\) units from the origin. That end limits the height to at most \(f(x)\). Centering the base on \([-x,x]\) attains this bound because all intermediate points have height at least \(f(x)\).

The largest area for that width is \(A(x)=2xf(x)\). Differentiation gives \(A'(x)=2e^{-x^2}(1+x^2-2x^4)\). Factor the polynomial as \((1-x^2)(1+2x^2)\).

Only \(1-x^2\) changes sign for positive \(x\), from positive to negative at \(x=1\). This gives a global maximum with width \(2\) and height \(f(1)=2/e\), hence area \(4/e\).`,
  },
  {
    id: 10890, number: 767, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 29 },
    topic: "Optimization", difficulty: 2, methods: [],
    question: String.raw`A car salesman realizes that when he sells less than or equal to \(50\) cars in a year, he makes a profit of $1000 per car. However, when he sells over \(50\) cars in a year, the profit per car decreases by $50 for each additional car. For example, if he sells \(50\) cars, he makes $1000 per car. If he sells \(51\) cars, he makes $950 per car. How many cars should he sell if he wants to maximize his total profit?`,
    choices: [String.raw`\(10\)`, String.raw`\(50\)`, String.raw`\(51\)`, String.raw`\(150\)`, "NOTA"], answer: "B",
    solution: String.raw`Up to \(50\) cars, each additional sale adds $1000 to the total profit. The most he can earn in that range is $50,000, by selling \(50\) cars.

Now let \(n>0\) be the number of additional sales beyond \(50\). All \(50+n\) cars earn the reduced profit of \(1000-50n\) dollars each. Multiplying gives total profit \((50+n)(1000-50n)=50000-1500n-50n^2\) in dollars.

Both deductions are positive for \(n>0\), so any additional sales reduce total profit below $50,000. The best number to sell is \(50\).`,
  },
  {
    id: 10891, number: 768, division: "Mu",
    source: { competition: "2022 January Regional", event: "Calculus Individual", questionNumber: 30 },
    topic: "Limits", difficulty: 2, methods: [],
    question: String.raw`Congratulations on making it to the final question! Given that \(\lim_{x\to1}\frac{f(x)-4}{x-1}=3\), determine the value of \(\lim_{x\to1}\frac{f(x)^2-16}{x-1}\).`,
    choices: [String.raw`\(3\)`, String.raw`\(9\)`, String.raw`\(12\)`, String.raw`\(24\)`, "NOTA"], answer: "D",
    solution: String.raw`First determine the limit of \(f(x)\). For \(x\ne1\) we can write \(f(x)-4=(x-1)\frac{f(x)-4}{x-1}\). The factors tend to \(0\) and \(3\), respectively, so \(f(x)\to4\). This conclusion does not require knowing \(f(1)\).

Factor the difference of squares as \(f(x)^2-16=(f(x)-4)(f(x)+4)\). Dividing by \(x-1\) leaves the given quotient times \(f(x)+4\). Their limits are \(3\) and \(8\), so the requested limit is \(3\cdot8=24\).`,
  },
];
