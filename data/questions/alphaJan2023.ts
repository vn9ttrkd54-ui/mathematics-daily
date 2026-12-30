import type { Question } from "@/types/question";

export const alphaJan2023Questions: Question[] = [
  {
    id: 20961, number: 898, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Inequalities", difficulty: 2, methods: ["Discriminant Test"],
    question: String.raw`Solve the inequality \(\frac1x>\frac{2-x}{3+x}\) for \(x\).`,
    choices: [String.raw`\(x\in(-\infty,\infty)\)`, String.raw`\(x\in(-3,0)\)`, String.raw`\(x\in(-\infty,-3)\cup(0,\infty)\)`, String.raw`\(x\in(-\infty,-3)\cup(-3,0)\cup(0,\infty)\)`, "NOTA"], answer: "C",
    solution: String.raw`Group both terms on the left and use the common denominator \(x(x+3)\). The numerator becomes \(x+3-x(2-x)=x^2-x+3\), so we need \(\frac{x^2-x+3}{x(x+3)}>0\).

The numerator has discriminant \(1-12=-11\). It has no real zeros and is positive at \(x=0\), so it stays positive everywhere. Only the sign of the denominator matters.

For \(x<-3\) the factors \(x\) and \(x+3\) are both negative. For \(x>0\) both are positive. Between \(-3\) and \(0\) the signs differ. Neither endpoint is allowed because a denominator vanishes there. The solution is \((-\infty,-3)\cup(0,\infty)\).
[[solution-diagram:alpha-2023-jan-1]]`,
  },
  {
    id: 20962, number: 899, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Functions", difficulty: 2, methods: ["Absolute Value"],
    question: String.raw`How many of the following statements are true for all real values of \(x\)?

i. \(\sin(x-2\pi)=\sin(x)\)

ii. \(2\ln(x)=\ln(x^2)\)

iii. \(\sqrt{x^2}=x\)

iv. \(e^x>0\)

v. \(4^x>x^4\)`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`Statement i is true. Sine has period \(2\pi\), so subtracting a full turn leaves its value unchanged.

Statement ii holds for positive \(x\) only. At \(x=-1\), for example, \(\ln(x^2)=0\) while \(\ln(x)\) is undefined over the reals.

Statement iii fails at the same input. The principal square root gives \(\sqrt{x^2}=\lvert x\rvert\), which is \(1\) when \(x=-1\).

Statement iv is true because the exponential \(e^x\) is positive for every real \(x\).

For v, take \(x=-1\). Then \(4^{-1}=1/4\) while \((-1)^4=1\), so the claimed inequality is false. Only i and iv hold for all real \(x\), giving \(2\) true statements.`,
  },
  {
    id: 20963, number: 900, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Conic Sections", difficulty: 1, methods: ["Discriminant Test"],
    question: String.raw`The graph of the equation \(2x^2-3xy+5y^2-x-8y-16=0\) is which of the following conics?`,
    choices: ["Non-circular ellipse", "Circle", "Hyperbola", "Parabola", "NOTA"], answer: "A",
    solution: String.raw`For the quadratic terms \(Ax^2+Bxy+Cy^2\), the discriminant is \(B^2-4AC\). Here it equals \((-3)^2-4(2)(5)=-31\). Its negative sign puts the conic in the ellipse family.

The graph is a real ellipse because the expression is negative at the origin and positive for large \(\lvert x\rvert\) along \(y=0\), so it cuts the axis twice. A circle would require \(A=C\) and \(B=0\). Here \(2\ne5\) and the mixed term is present, so the ellipse is non-circular.`,
  },
  {
    id: 20964, number: 901, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Trigonometry", difficulty: 1, methods: ["Arc Length"],
    question: String.raw`A car is traveling on the highway at a constant speed. In one minute, the car travels \(2{,}400\) meters. What is the angular speed, in radians per second, of one of the car’s tires if the tire has a diameter of \(0.6\) meters? Assume the tire rolls without slipping.`,
    choices: [String.raw`\(100\)`, String.raw`\(\frac{400}{3}\)`, String.raw`\(200\)`, String.raw`\(\frac{800}{3}\)`, "NOTA"], answer: "B",
    solution: String.raw`The car travels \(2400/60=40\) meters each second. One full turn of the tire covers a distance equal to its circumference, \(\pi d=0.6\pi\) meters.

Dividing speed by circumference gives \(40/(0.6\pi)=200/(3\pi)\) revolutions per second. Each revolution is \(2\pi\) radians. Multiplying by \(2\pi\) gives an angular speed of \(\frac{200}{3\pi}\cdot2\pi=\frac{400}{3}\) radians per second.`,
  },
  {
    id: 20965, number: 902, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 2, methods: ["Pythagorean Theorem", "Trigonometric Identities"],
    question: String.raw`If \(\sec(\theta)<0\) and \(\tan(\theta)=0.75\), compute \(\cos(\pi-\theta)-\sin(\theta)+\tan(-\theta)\).`,
    choices: [String.raw`\(\frac15\)`, String.raw`\(\frac{13}{20}\)`, String.raw`\(\frac{19}{20}\)`, String.raw`\(\frac{43}{20}\)`, "NOTA"], answer: "B",
    solution: String.raw`Since secant is negative, cosine is negative. Tangent is positive, so sine and cosine have the same sign. Thus \(\theta\) lies in Quadrant III.

Use the ratio \(\tan\theta=3/4\) to draw a reference triangle with signed coordinates \((-4,-3)\). The hypotenuse is \(\sqrt{4^2+3^2}=5\), giving \(\sin\theta=-3/5\) and \(\cos\theta=-4/5\).

The cosine difference formula gives \(\cos(\pi-\theta)=-\cos\theta\). Tangent is odd, so \(\tan(-\theta)=-\tan\theta\). Substitution gives \(\frac45+\frac35-\frac34\), which is \(\frac{16+12-15}{20}=\frac{13}{20}\).
[[solution-diagram:alpha-2023-jan-5]]`,
  },
  {
    id: 20966, number: 903, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Which of the following is NOT equivalent to \(\sin(600^\circ)\)?`,
    choices: [String.raw`\(\cos\left(\frac{4\pi}{3}\right)\)`, String.raw`\(\cos(-150^\circ)\)`, String.raw`\(\sin\left(\frac{5\pi}{3}\right)\)`, String.raw`\(\sin(-120^\circ)\)`, "NOTA"], answer: "A",
    solution: String.raw`Subtract one full revolution to get \(600^\circ-360^\circ=240^\circ\). This angle has a \(60^\circ\) reference angle in Quadrant III, so \(\sin(600^\circ)=-\sqrt3/2\).

The angle \(4\pi/3\) is also \(240^\circ\), but its cosine is \(-1/2\). That makes A the exception.

To check the rest, \(\cos(-150^\circ)=\cos(150^\circ)=-\sqrt3/2\). The angles \(5\pi/3\) and \(-120^\circ\) are coterminal with \(300^\circ\) and \(240^\circ\), respectively. Both have sine \(-\sqrt3/2\).`,
  },
  {
    id: 20967, number: 904, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Inverse Functions", difficulty: 1, methods: ["Inverse Functions"],
    question: String.raw`Let \(f(x)=\frac{2x+1}{x-5}\). If \(h(x)\) is the inverse function of \(f\), compute \(h(0)\).`,
    choices: [String.raw`\(\frac15\)`, String.raw`\(-\frac15\)`, String.raw`\(\frac12\)`, String.raw`\(-\frac12\)`, "NOTA"], answer: "D",
    solution: String.raw`By the definition of an inverse function, \(h(0)\) is the input for which \(f(x)=0\). We can find that input directly without solving for all of \(h\).

A fraction is zero when its numerator is zero and its denominator is nonzero. Solve \(2x+1=0\) to get \(x=-1/2\). At this input \(x-5=-11/2\), so the fraction is defined and \(h(0)=-1/2\).`,
  },
  {
    id: 20968, number: 905, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Functions", difficulty: 2, methods: ["Nested Functions"],
    question: String.raw`Consider the functions \(f(x)=\frac1{x-1}\), \(g(x)=\frac{x+2}{x+3}\), and \(h(x)=1-\frac1{2x}\). Find \(f(h(g(x)))\) and its domain.`,
    choices: [String.raw`\(-\frac{2(x+2)}{x+3}\), domain \(x\ne-3\)`, String.raw`\(-\frac{2(x+2)}{x+3}\), domain \(x\ne-3,-2\)`, String.raw`\(-\frac{8x-1}{2x}\), domain \(x\ne0\)`, String.raw`\(-\frac{8x-1}{2x}\), domain \(x\ne0,\frac18\)`, "NOTA"], answer: "B",
    solution: String.raw`Work from the inside out, recording restrictions before any cancellation. The denominator of \(g(x)\) excludes \(x=-3\). Next, \(h(g(x))=1-\frac1{2g(x)}\) requires \(g(x)\ne0\), excluding \(x=-2\).

Finally, \(f\) requires its input to differ from \(1\). Since \(h(g(x))-1=-\frac1{2g(x)}\), that difference cannot be zero at any remaining input.

Taking its reciprocal gives \(f(h(g(x)))=-2g(x)\), or \(-\frac{2(x+2)}{x+3}\). Although the simplified formula gives a value at \(-2\), the original composition excludes both \(-3\) and \(-2\).`,
  },
  {
    id: 20969, number: 906, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`Find all real values of \(x\) that satisfy the equation \(\ln(x-2)+\ln(x+2)=0\).`,
    choices: [String.raw`\(-\sqrt5,\sqrt5\)`, String.raw`\(\sqrt5\)`, String.raw`\(-\sqrt{10},\sqrt{10}\)`, String.raw`\(\sqrt{10}\)`, "NOTA"], answer: "B",
    solution: String.raw`Both logarithms must have positive arguments. We need \(x-2>0\) and \(x+2>0\), so \(x>2\).

Use the product rule to obtain \(\ln((x-2)(x+2))=0\). Exponentiating gives \((x-2)(x+2)=e^0=1\). Thus \(x^2-4=1\), or \(x=\pm\sqrt5\).

Only the positive root exceeds \(2\). The sole solution is \(\sqrt5\).`,
  },
  {
    id: 20970, number: 907, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms", "Absolute Value"],
    question: String.raw`Find the sum of the solutions to the equation \((\ln(x))^2=e^2\).`,
    choices: [String.raw`\(e^e+\frac1{e^e}\)`, String.raw`\(e^e\)`, String.raw`\(e^2+\frac1{e^2}\)`, String.raw`\(e^2\)`, "NOTA"], answer: "A",
    solution: String.raw`Taking the principal square root of both sides gives \(\lvert\ln x\rvert=e\). A positive square can come from either sign, so we must solve both \(\ln x=e\) and \(\ln x=-e\).

Exponentiating gives \(x=e^e\) and \(x=e^{-e}\). Both are positive, so both lie in the domain of the logarithm. Their sum is \(e^e+\frac1{e^e}\).`,
  },
  {
    id: 20971, number: 908, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Trigonometry", difficulty: 1, methods: ["Inverse Functions"],
    question: String.raw`Evaluate \(\arccos\left(\cos\left(\frac{10\pi}{3}\right)\right)\).`,
    choices: [String.raw`\(\frac{\pi}{3}\)`, String.raw`\(-\frac{\pi}{3}\)`, String.raw`\(\frac{2\pi}{3}\)`, String.raw`\(-\frac{2\pi}{3}\)`, "NOTA"], answer: "C",
    solution: String.raw`First find an angle coterminal with \(10\pi/3\) in \([0,2\pi)\). Subtracting \(2\pi\) gives \(4\pi/3\). The cosine there is \(-1/2\).

The range of arccosine is \([0,\pi]\), so we need the angle in that interval whose cosine is \(-1/2\). Its reference angle is \(\pi/3\) and it lies in Quadrant II, giving \(\pi-\pi/3=2\pi/3\).`,
  },
  {
    id: 20972, number: 909, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Function Analysis", difficulty: 1, methods: ["Asymptotes"],
    question: String.raw`At what value of \(x\) does the graph of \(y=\frac1x+\frac1{x-3}\) intersect its horizontal asymptote?`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(\frac32\)`, String.raw`\(2\)`, "NOTA"], answer: "C",
    solution: String.raw`Combine the fractions to get \(y=\frac{2x-3}{x(x-3)}\). The denominator has degree \(2\) and the numerator has degree \(1\), so the quotient approaches zero as \(x\) tends to either infinity. The horizontal asymptote is \(y=0\).

At an intersection the numerator must vanish. Solving \(2x-3=0\) gives \(x=3/2\). This is different from both excluded inputs, \(0\) and \(3\), so the intersection exists.`,
  },
  {
    id: 20973, number: 910, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Inverse", "Determinant"],
    question: String.raw`Find a matrix \(\mathbf M\) that makes the equation true. \(\mathbf M\begin{bmatrix}2&4\\3&8\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}\).`,
    choices: [String.raw`\(\begin{bmatrix}-2&3\\4&-8\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}8&-4\\-3&2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-0.50&0.75\\1.00&-2.00\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}2.00&-1.00\\-0.75&0.50\end{bmatrix}\)`, "NOTA"], answer: "D",
    solution: String.raw`The product is the identity matrix, so \(\mathbf M\) must be the inverse of the given matrix. Its determinant is \(2(8)-4(3)=4\), which is nonzero, so the inverse exists.

For a \(2\times2\) inverse, swap the diagonal entries, negate both off-diagonal entries and divide by the determinant. This gives \(\mathbf M=\frac14\begin{bmatrix}8&-4\\-3&2\end{bmatrix}\).

Dividing each entry by \(4\) gives \(\begin{bmatrix}2&-1\\-0.75&0.50\end{bmatrix}\), which matches choice D.`,
  },
  {
    id: 20974, number: 911, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Polynomials", difficulty: 2, methods: ["Synthetic Division", "Remainder Theorem"],
    question: String.raw`Evaluate \(6^5-8\cdot6^4+15\cdot6^3-30\cdot6^2+76\cdot6-20\).`,
    choices: [String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(8\)`, "NOTA"], answer: "B",
    solution: String.raw`Replace each base \(6\) with \(x\) to get a polynomial \(P(x)\). The remainder theorem says \(P(6)\) equals the remainder after division by \(x-6\). Use synthetic division with the coefficients \(1,-8,15,-30,76,-20\).

Bring down \(1\). Each time, multiply the last result by \(6\) and add the next coefficient. The first two steps give \(6(1)-8=-2\) and \(6(-2)+15=3\).

Continue with \(6(3)-30=-12\), then \(6(-12)+76=4\) and finally \(6(4)-20=4\). The last number is the remainder, so the expression equals \(4\).
[[solution-diagram:alpha-2023-jan-14]]`,
  },
  {
    id: 20975, number: 912, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`For the sinusoidal function \(y=3\cos(\pi x)-1\), let \(A\) be the amplitude and \(B\) be the period. Find \(A^B-B^A\).`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "A",
    solution: String.raw`The amplitude is the absolute value of the coefficient of cosine, so \(A=\lvert3\rvert=3\). Subtracting \(1\) moves the midline down without changing the amplitude or period.

One cycle requires the argument \(\pi x\) to increase by \(2\pi\). Hence \(\pi B=2\pi\), giving \(B=2\). Substitute to get \(A^B-B^A=3^2-2^3=9-8=1\).`,
  },
  {
    id: 20976, number: 913, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Trigonometry", difficulty: 3, methods: ["Trigonometric Identities", "Double-Angle Identity"],
    question: String.raw`Which of the following is equivalent to the function \(y=\frac{\sin(x-\frac{\pi}{2})\sin(x+\frac{\pi}{2})}{\cos(x-\frac{\pi}{4})\cos(x+\frac{\pi}{4})}\)?`,
    choices: [String.raw`\(-\sec(2x)-1\)`, String.raw`\(\sec(2x)-1\)`, String.raw`\(-\cos(2x)-1\)`, String.raw`\(\cos(2x)-1\)`, "NOTA"], answer: "A",
    solution: String.raw`The two sine factors are \(-\cos x\) and \(\cos x\), so the numerator is \(-\cos^2x\).

For the denominator, use the cosine difference and sum formulas. The factors are \(\frac{\sqrt2}{2}(\cos x+\sin x)\) and \(\frac{\sqrt2}{2}(\cos x-\sin x)\). Their product is \(\frac12(\cos^2x-\sin^2x)\), which equals \(\frac12\cos(2x)\).

Thus \(y=-\frac{2\cos^2x}{\cos(2x)}\). Replace \(2\cos^2x\) by \(1+\cos(2x)\) and split the fraction to get \(y=-\sec(2x)-1\). Both forms exclude precisely the inputs where \(\cos(2x)=0\).`,
  },
  {
    id: 20977, number: 914, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Geometry", difficulty: 1, methods: ["Substitution"],
    question: String.raw`Find an expression for \(A(C)\), the area of a circle in terms of its circumference \(C\).`,
    choices: [String.raw`\(2\pi C^2\)`, String.raw`\(4\pi C^2\)`, String.raw`\(\frac{C^2}{2\pi}\)`, String.raw`\(\frac{C^2}{4\pi}\)`, "NOTA"], answer: "D",
    solution: String.raw`For a circle of radius \(r\), the area is \(A=\pi r^2\) and the circumference is \(C=2\pi r\). We want to eliminate \(r\).

Squaring the circumference gives \(C^2=4\pi^2r^2\), so \(r^2=C^2/(4\pi^2)\). Substituting this into the area formula gives \(A(C)=\pi\frac{C^2}{4\pi^2}=\frac{C^2}{4\pi}\).`,
  },
  {
    id: 20978, number: 915, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Geometry", difficulty: 3, methods: ["Pythagorean Theorem", "Double-Angle Identity"],
    question: String.raw`In the figure, \(\triangle ABC\) and \(\triangle CBD\) are similar triangles. Line segment \(\overline{AC}\) has a length of \(1\), and line segment \(\overline{AB}\) has a length of \(2\). Let \(h\) be the perpendicular distance between point \(D\) and line segment \(\overline{AB}\). What is the value of \(h\)?`,
    illustration: { src: "/questions/alpha-2023-jan-18.svg", alt: "A is a right angle, with C one unit above A and B two units to the right of A. CD is perpendicular to CB, and CB bisects angle ABD. The dashed altitude from D to AB has length h.", width: 268, height: 260 },
    choices: [String.raw`\(1.5\)`, String.raw`\(\sqrt3\)`, String.raw`\(2\)`, String.raw`\(\sqrt5\)`, "NOTA"], answer: "C",
    solution: String.raw`By the Pythagorean theorem in \(\triangle ABC\), \(BC=\sqrt{1^2+2^2}=\sqrt5\). The similarity sends \(AB\) to \(CB\) and \(BC\) to \(BD\), so the scale factor is \(CB/AB=\sqrt5/2\). Hence \(BD=\sqrt5\cdot\frac{\sqrt5}{2}=\frac52\).

Let \(\theta=\angle ABC=\angle CBD\). Then \(\angle ABD=2\theta\). Dropping the perpendicular from \(D\) to \(AB\) gives a right triangle with hypotenuse \(BD\) and opposite leg \(h\), so \(h=\frac52\sin(2\theta)\).

From \(\triangle ABC\), \(\sin\theta=1/\sqrt5\) and \(\cos\theta=2/\sqrt5\). The double-angle formula gives \(\sin(2\theta)=2\sin\theta\cos\theta=4/5\). Thus \(h=\frac52\cdot\frac45=2\).`,
  },
  {
    id: 20979, number: 916, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Quadratics", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`The range of the function \(y=-x(x-b)\) is \(\{y\mid y\le9\}\). Find the value of \(\lvert b\rvert\).`,
    choices: [String.raw`\(3\)`, String.raw`\(6\)`, String.raw`\(9\)`, String.raw`\(12\)`, "NOTA"], answer: "B",
    solution: String.raw`Expand to get \(y=-x^2+bx\). This parabola opens downward, so the largest output is the height of its vertex. The given range tells us that height is \(9\).

Completing the square gives \(y=-(x-b/2)^2+b^2/4\). The squared term vanishes at \(x=b/2\), and elsewhere it reduces the output. Thus the maximum is \(b^2/4\).

Setting \(b^2/4=9\) gives \(b^2=36\), so \(\lvert b\rvert=6\).`,
  },
  {
    id: 20980, number: 917, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`If \(\theta\) is some number in the interval \([0,2\pi)\) such that \(\sqrt2\sin\left(x-\frac\pi4\right)=\sin(x)+\sin(x-\theta)\) for all real \(x\), what is the value of \(\theta\)?`,
    choices: [String.raw`\(-\frac\pi4\)`, String.raw`\(-\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi2\)`, "NOTA"], answer: "D",
    solution: String.raw`Expand the left side using the sine difference formula. Both \(\sin(\pi/4)\) and \(\cos(\pi/4)\) equal \(\sqrt2/2\), so after multiplying by \(\sqrt2\) we get \(\sin x-\cos x\).

Subtracting \(\sin x\) from both sides leaves \(\sin(x-\theta)=-\cos x\). This must hold at \(x=0\), which gives \(-\sin\theta=-1\). The only angle in \([0,2\pi)\) with sine \(1\) is \(\theta=\pi/2\).

It works for every \(x\) because \(\sin(x-\pi/2)=-\cos x\) by the same difference formula.`,
  },
  {
    id: 20981, number: 918, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square", "Distance Formula"],
    question: String.raw`Circle A and Circle B are graphed on the Cartesian plane. Circle A is defined by the equation \((x-4)^2+(y-3)^2=1\) and Circle B is defined by \(x^2+y^2+4x+2y+1=0\). If point \(S\) lies on Circle A, and point \(T\) lies on Circle B, what is the shortest possible distance between points \(S\) and \(T\)?`,
    choices: [String.raw`\(2\sqrt{13}-3\)`, String.raw`\(2\sqrt{13}\)`, String.raw`\(4\sqrt2-2\)`, String.raw`\(4\sqrt2\)`, "NOTA"], answer: "A",
    solution: String.raw`Circle A has center \((4,3)\) and radius \(1\). For Circle B, move the constant to the right and add \(4\) and \(1\) to both sides to complete the squares. The equation becomes \((x+2)^2+(y+1)^2=4\), so its center is \((-2,-1)\) and its radius is \(2\).

The centers differ by \(6\) horizontally and \(4\) vertically. Their distance is \(\sqrt{6^2+4^2}=2\sqrt{13}\). This exceeds the sum of the radii, so the circles are disjoint.

On the segment joining the centers, the two radii pointing toward each other close as much of that distance as possible. The remaining gap is \(2\sqrt{13}-1-2=2\sqrt{13}-3\).
[[solution-diagram:alpha-2023-jan-21]]`,
  },
  {
    id: 20982, number: 919, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Trigonometry", difficulty: 3, methods: ["Trigonometric Identities", "Double-Angle Identity"],
    question: String.raw`The equation \(\tan(3\arctan(x))=\frac{x^3+Ax}{Bx^2+C}\) is true for all real \(x\) such that \(x\ne\pm\frac1{\sqrt3}\). Compute \(ABC\).`,
    choices: [String.raw`\(3\)`, String.raw`\(6\)`, String.raw`\(9\)`, String.raw`\(12\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(\theta=\arctan x\), so \(\tan\theta=x\). From the reference triangle for \(x>0\), \(\cos\theta=1/\sqrt{1+x^2}\) and \(\sin\theta=x/\sqrt{1+x^2}\). These formulas hold for all real \(x\) because arctangent returns an angle with positive cosine.

The double-angle identities give \(\sin(2\theta)=\frac{2x}{1+x^2}\) and \(\cos(2\theta)=\frac{1-x^2}{1+x^2}\). To avoid dividing by \(\cos(2\theta)\) when \(x=\pm1\), expand the sine and cosine of \(2\theta+\theta\) separately.

In \(\sin(3\theta)\) the numerator is \(2x+(1-x^2)x=3x-x^3\). In \(\cos(3\theta)\) it is \((1-x^2)-2x^2=1-3x^2\). Both have denominator \((1+x^2)^{3/2}\), which cancels in their quotient.

Thus \(\tan(3\theta)=\frac{3x-x^3}{1-3x^2}\). Negating numerator and denominator gives \(\frac{x^3-3x}{3x^2-1}\). Comparing coefficients yields \(A=-3\), \(B=3\) and \(C=-1\), so \(ABC=9\).
[[solution-diagram:alpha-2023-jan-22]]`,
  },
  {
    id: 20983, number: 920, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Conic Sections", difficulty: 4, methods: ["Asymptotes", "Substitution"],
    question: String.raw`An ellipse and hyperbola are graphed on the Cartesian plane as shown. Both conics are centered at the origin. The points are defined in the table. The following information about the conics is true.

• \(A=(0,14)\).

• \(J\) is the midpoint of \(I\) and \(D\).

• The hyperbola has an asymptote with equation \(2y=3x\).

• \(E,F,G,\) and \(H\) form the vertices of a square.

What is the area of the square?`,
    illustration: { src: "/questions/alpha-2023-jan-23.svg", alt: "An ellipse with top and bottom vertices A and B, left and right co-vertices C and D, and foci E and F on the y-axis. A horizontal hyperbola has foci G and H and vertices I and J. The x-axis points from left to right are C, G, I, J, H, D. The four foci form a square.", width: 320, height: 518 },
    choices: [String.raw`\(98\)`, String.raw`\(100\)`, String.raw`\(102\)`, String.raw`\(104\)`, "NOTA"], answer: "D",
    solution: String.raw`Write the ellipse as \(\frac{x^2}{a^2}+\frac{y^2}{14^2}=1\) since its upper vertex is \((0,14)\). Write the hyperbola as \(\frac{x^2}{c^2}-\frac{y^2}{d^2}=1\), taking all lengths positive.

On the horizontal axis, \(I=(-c,0)\), \(J=(c,0)\) and \(D=(a,0)\). Since \(J\) is the midpoint of \(ID\), the distances \(IJ=2c\) and \(JD=a-c\) are equal. Thus \(a=3c\). The positive asymptote has slope \(d/c=3/2\), giving \(d=3c/2\).

The square’s diagonals \(EF\) and \(GH\) are equal and bisect each other at the origin. Let \(f\) be the distance from the origin to any focus. For the ellipse, \(f^2=14^2-a^2\). For the hyperbola, \(f^2=c^2+d^2\).

Equating these gives \(196-9c^2=c^2+9c^2/4\). Thus \(196=49c^2/4\), so \(c=4\), \(a=12\) and \(d=6\). Now \(f^2=4^2+6^2=52\).

Each diagonal has length \(2f\). The area is half their product, \(\frac12(2f)^2=2f^2=104\).`,
  },
  {
    id: 20984, number: 921, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Function Analysis", difficulty: 3, methods: ["Removable Discontinuity"],
    question: String.raw`Find the domain of the function \(f(x)=\sqrt{\frac{x^2+x-2}{x^3+5x^2+6x}}\).`,
    choices: [String.raw`\(x\in(-3,0]\cup[1,\infty)\)`, String.raw`\(x\in(-3,-2)\cup(-2,0]\cup[1,\infty)\)`, String.raw`\(x\in(-3,-2)\cup(-2,0)\cup[1,\infty)\)`, String.raw`\(x\in(-\infty,-3)\cup(-3,-2)\cup(-2,0)\cup[1,\infty)\)`, "NOTA"], answer: "C",
    solution: String.raw`The radicand must be defined and nonnegative. Its numerator factors as \((x+2)(x-1)\) and its denominator as \(x(x+2)(x+3)\). Exclude \(-3,-2,0\) before canceling the common factor \(x+2\).

The remaining expression is \(\frac{x-1}{x(x+3)}\). For \(x<-3\) the numerator is negative and the denominator positive. Between \(-3\) and \(0\) both are negative, giving a positive quotient except at the hole \(x=-2\).

Between \(0\) and \(1\) the quotient is negative. At \(1\) it is zero, which is allowed, and above \(1\) every factor is positive. The domain is \((-3,-2)\cup(-2,0)\cup[1,\infty)\).
[[solution-diagram:alpha-2023-jan-24]]`,
  },
  {
    id: 20985, number: 922, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Trigonometry", difficulty: 2, methods: ["Removable Discontinuity"],
    question: String.raw`State the range of the function \(y=\sin(x)\cot(x)\).`,
    choices: [String.raw`\((-\infty,\infty)\)`, String.raw`\((-\pi,\pi)\)`, String.raw`\(\left[-\frac\pi2,\frac\pi2\right]\)`, String.raw`\([-1,1]\)`, "NOTA"], answer: "E",
    solution: String.raw`Write \(\cot x=\cos x/\sin x\). The original product is undefined at \(x=k\pi\) for every integer \(k\) because \(\sin x=0\) there. For all other inputs the sine factors cancel, giving \(y=\cos x\).

Cosine reaches \(1\) only at even multiples of \(\pi\) and \(-1\) only at odd multiples. All of those inputs were excluded. Every value strictly between \(-1\) and \(1\) occurs as \(x\) runs from \(0\) to \(\pi\) with both endpoints omitted.

Thus the range is \((-1,1)\), which is absent from the choices.`,
  },
  {
    id: 20986, number: 923, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Trigonometry", difficulty: 3, methods: ["Law of Sines", "Trigonometric Identities"],
    question: String.raw`In the triangle shown, \(x\) is the length of the longest side. What is the value of \(x\)?`,
    illustration: { src: "/questions/alpha-2023-jan-26.svg", alt: "Triangle with a 30° angle between sides x and √2, and opposite side 1. Image not to scale.", width: 254, height: 209 },
    choices: [String.raw`\(\frac{\sqrt6+\sqrt2}{4}\)`, String.raw`\(\frac{\sqrt6-\sqrt2}{4}\)`, String.raw`\(\frac{\sqrt6+\sqrt2}{2}\)`, String.raw`\(\frac{\sqrt6-\sqrt2}{2}\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(A\) be the angle opposite \(\sqrt2\) and \(B\) the angle opposite \(x\). The side of length \(1\) is opposite \(30^\circ\). The law of sines gives \(\sin A/\sqrt2=\sin(30^\circ)/1\), so \(\sin A=\sqrt2/2\).

The two possibilities are \(45^\circ\) and \(135^\circ\). If \(A=135^\circ\), the remaining angle \(B\) is only \(15^\circ\). That contradicts the fact that \(x\), opposite \(B\), is longest. Hence \(A=45^\circ\) and \(B=105^\circ\).

Use the law of sines again to get \(x=2\sin(105^\circ)\). Since \(105^\circ=45^\circ+60^\circ\), the sine addition formula gives \(\frac{\sqrt2}{2}\cdot\frac12+\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}\) for its sine. Doubling yields \(x=\frac{\sqrt6+\sqrt2}{2}\).
[[solution-diagram:alpha-2023-jan-26]]`,
  },
  {
    id: 20987, number: 924, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Logs and Exponents", difficulty: 2, methods: [],
    question: String.raw`Goku’s power level \(P\) after \(t\) seconds is given by \(P(t)=9\cdot2^{\lfloor t-3\rfloor}\). After how many seconds will Goku’s power level be over \(9{,}000\)? That is, find the least value \(t_0\) such that \(P(t)>9000\) for all \(t\ge t_0\). The symbol \(\lfloor x\rfloor\) denotes the greatest integer less than or equal to \(x\).`,
    choices: [String.raw`\(10\)`, String.raw`\(11\)`, String.raw`\(12\)`, String.raw`\(13\)`, "NOTA"], answer: "D",
    solution: String.raw`Divide \(9\cdot2^{\lfloor t-3\rfloor}>9000\) by \(9\) to get \(2^{\lfloor t-3\rfloor}>1000\). The exponent is an integer, and \(2^9=512\) while \(2^{10}=1024\). Thus the least exponent that works is \(10\).

The floor \(\lfloor t-3\rfloor\) reaches \(10\) exactly when \(t-3\) reaches \(10\), so the first such time is \(t=13\). At that point the power level is \(9(1024)=9216\), and it never decreases afterward. Hence \(t_0=13\) seconds.`,
  },
  {
    id: 20988, number: 925, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Algebra", difficulty: 3, methods: ["Partial Fractions"],
    question: String.raw`If the expression \(\frac{-6x^2+x+1}{x-x^3}\) is equivalent to \(\frac A x+\frac B{x-1}+\frac C{x+1}\) for all \(x\) in the domain \(\{x\mid x\ne-1,\ x\ne0,\ x\ne1\}\), compute \(A+B^C\).`,
    choices: [String.raw`\(9\)`, String.raw`\(10\)`, String.raw`\(11\)`, String.raw`\(12\)`, "NOTA"], answer: "A",
    solution: String.raw`Negate the numerator and denominator of the original fraction. The new numerator is \(6x^2-x-1\) and the denominator is \(x(x-1)(x+1)\).

Clear this denominator. With \(P(x)=6x^2-x-1\), the resulting equation is \(P(x)=A(x-1)(x+1)+Bx(x+1)+Cx(x-1)\). Both sides are polynomials that agree at infinitely many inputs, so the identity holds even at the three previously excluded values.

At \(x=0\) only the \(A\) term survives, giving \(-1=-A\). At \(x=1\) we get \(4=2B\), and at \(x=-1\) we get \(6=2C\). Thus \(A=1\), \(B=2\) and \(C=3\), so \(A+B^C=1+2^3=9\).`,
  },
  {
    id: 20989, number: 926, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Polynomials", difficulty: 3, methods: ["Nested Functions", "Substitution"],
    question: String.raw`\(f(x)\) is a first-degree polynomial and \(g(x)\) is a second-degree polynomial. If \(f(g(x))=4x^2-2x+11\) and \(g(f(x))=8x^2-10x+9\), find \(f(1)+g(1)\).`,
    choices: [String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(7\)`, String.raw`\(8\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(f(x)=Ax+B\) and \(g(x)=Cx^2+Dx+E\). In \(f(g(x))\) the leading coefficient is \(AC=4\). In \(g(f(x))\) it is \(A^2C=8\). Dividing the second by the first gives \(A=2\), so \(C=2\).

The coefficient of \(x\) in \(f(g(x))\) is \(AD=-2\), giving \(D=-1\). Now expand \(g(f(x))\) as \(2(2x+B)^2-(2x+B)+E\). Its linear coefficient is \(8B-2=-10\), so \(B=-1\).

The constant term of \(f(g(x))\) is \(AE+B=11\). Thus \(2E-1=11\) and \(E=6\). As a check, the other composition has constant term \(2(-1)^2-(-1)+6=9\).

We have \(f(1)=2-1=1\) and \(g(1)=2-1+6=7\), so the sum is \(8\).`,
  },
  {
    id: 20990, number: 927, division: "Alpha",
    source: { competition: "2023 January Regional", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Inverse Functions", difficulty: 1, methods: ["Inverse Functions"],
    question: String.raw`Consider the function \(f(x)=(4x-1)^3-2\). If \(f^{-1}(x)\) is the inverse function of \(f\), then find the value of \(f(f^{-1}(2112))\).`,
    choices: [String.raw`\(311\)`, String.raw`\(1984\)`, String.raw`\(2112\)`, String.raw`\(90125\)`, "NOTA"], answer: "C",
    solution: String.raw`The function \(4x-1\) increases through every real value, as does the cubing function. Subtracting \(2\) preserves those properties. Thus \(f\) is one-to-one and its range contains every real number, including \(2112\).

By definition, \(f^{-1}(2112)\) is the unique input that \(f\) sends to \(2112\). Applying \(f\) to that input gives \(f(f^{-1}(2112))=2112\).`,
  },
];
