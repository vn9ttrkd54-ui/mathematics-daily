import type { Question } from "@/types/question";

export const alphaFeb2022Questions: Question[] = [
  {
    id: 20871, number: 808, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Polar", difficulty: 1, methods: ["Pythagorean Theorem"],
    question: String.raw`Which of the following represents the distance between the polar coordinate points \(\left(3\sqrt3,\frac\pi3\right)\) and \(\left(\sqrt5,\frac{5\pi}6\right)\)?`,
    choices: [String.raw`\(2\sqrt2\)`, String.raw`\(4\sqrt2\)`, String.raw`\(\sqrt{235}\)`, String.raw`\(\sqrt{305}\)`, "NOTA"], answer: "B",
    solution: String.raw`Join each point to the pole. The lengths of these two segments are the given radii, \(3\sqrt3\) and \(\sqrt5\). The angle between the segments is the difference of the polar angles, \(\frac{5\pi}6-\frac\pi3=\frac\pi2\).

This makes the distance between the two points the hypotenuse of a right triangle. Its square is \((3\sqrt3)^2+(\sqrt5)^2=27+5=32\). Taking the square root gives \(\sqrt{32}=4\sqrt2\).`,
  },
  {
    id: 20872, number: 809, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Shoelace Theorem", "Absolute Value"],
    question: String.raw`The area of a triangle is \(56\) and it is formed with vertices \((3,3)\), \((x,y)\), and \((6,2)\). Given that \(x\) and \(y\) are positive integers, which of the following represents the number of possible distinct values for \(y\)?`,
    choices: [String.raw`\(41\)`, String.raw`\(42\)`, String.raw`\(75\)`, String.raw`\(123\)`, "NOTA"], answer: "A",
    solution: String.raw`The shoelace formula gives twice the area as the absolute difference of two sums of products. In the given vertex order, the forward products sum to \(3y+2x+18\) and the reverse products sum to \(3x+6y+6\).

The area condition becomes \(\lvert12-x-3y\rvert=112\). Thus \(x+3y\) is either \(12+112=124\) or \(12-112=-100\). Positive \(x\) and \(y\) rule out the negative value.

We need \(x=124-3y\ge1\), so \(3y\le123\) and \(y\le41\). Every integer from \(1\) through \(41\) gives a positive integer \(x\) by this formula, so there are exactly \(41\) possible values.`,
  },
  {
    id: 20873, number: 810, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Polynomial Equations", difficulty: 1, methods: [],
    question: String.raw`Find the number of distinct complex solutions for \(x\) to \(x^3=-8\), including real solutions.`,
    choices: [String.raw`\(6\)`, String.raw`\(3\)`, String.raw`\(2\)`, String.raw`\(1\)`, "NOTA"], answer: "B",
    solution: String.raw`Move \(8\) to the left and use the sum of cubes formula to factor \(x^3+8=(x+2)(x^2-2x+4)\). The linear factor gives \(x=-2\).

For the quadratic, complete the square to get \((x-1)^2+3=0\). Thus \(x-1=\pm i\sqrt3\), giving the two nonreal roots \(1+i\sqrt3\) and \(1-i\sqrt3\). Together with \(-2\) these make \(3\) distinct solutions.`,
  },
  {
    id: 20874, number: 811, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Polar", difficulty: 1, methods: ["Eccentricity"],
    question: String.raw`Consider the conic defined by the equation \(r=\frac6{4-3\sin(\theta)}\). Which of the following represents the shape of the conic?`,
    choices: ["Parabola", "Hyperbola", "Ellipse", "Circle", "NOTA"], answer: "C",
    solution: String.raw`The polar form of a conic with a focus at the pole and a horizontal directrix is \(r=\frac{ep}{1\pm e\sin\theta}\), where \(e\) is the eccentricity and \(p\) is the distance from the pole to the directrix.

Divide the numerator and denominator by \(4\) to get \(r=\frac{3/2}{1-(3/4)\sin\theta}\). The magnitude of the sine coefficient is \(e=3/4\). Since \(0<e<1\), this conic is an ellipse.`,
  },
  {
    id: 20875, number: 812, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Polar", difficulty: 2, methods: ["Eccentricity"],
    question: String.raw`Consider the conic defined by the equation \(r=\frac6{4-3\sin(\theta)}\). Which of the following is an equation of a directrix of this conic?`,
    choices: [String.raw`\(x=-2\)`, String.raw`\(y=-2\)`, String.raw`\(x=2\)`, String.raw`\(y=2\)`, "NOTA"], answer: "B",
    solution: String.raw`The denominator is always positive, so \(r\) is the distance to the pole. Multiply through to obtain \(4r-3r\sin\theta=6\). Since \(r\sin\theta=y\), we have \(4r=3y+6\), or \(r=\frac34(y+2)\).

Because \(r>0\), all these points have \(y>-2\). Thus \(y+2\) is exactly the perpendicular distance from a point on the conic to the line \(y=-2\).

The distance to the pole is always \(3/4\) of the distance to that line. This is the focus-directrix definition with focus at the pole and directrix \(y=-2\).`,
  },
  {
    id: 20876, number: 813, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Trigonometry", difficulty: 2, methods: ["Half-Angle Identity"],
    question: String.raw`Compute \(\sin\left(\frac\pi{12}\right)\cos\left(\frac{5\pi}{12}\right)\).`,
    choices: [String.raw`\(\frac{\sqrt6-\sqrt2}4\)`, String.raw`\(\frac{\sqrt{2-\sqrt3}}2\)`, String.raw`\(\frac{2-\sqrt3}4\)`, String.raw`\(\frac{2+\sqrt3}4\)`, "NOTA"], answer: "C",
    solution: String.raw`The two angles add to \(\pi/2\). The cosine of one is the sine of its complement, so \(\cos(5\pi/12)=\sin(\pi/12)\). This makes the product \(\sin^2(\pi/12)\).

Use the half-angle identity \(\sin^2 u=\frac{1-\cos(2u)}2\). Doubling \(\pi/12\) gives \(\pi/6\), whose cosine is \(\sqrt3/2\). The product is therefore \(\frac{1-\sqrt3/2}{2}=\frac{2-\sqrt3}4\).`,
  },
  {
    id: 20877, number: 814, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Geometry", difficulty: 1, methods: ["Pythagorean Theorem"],
    question: String.raw`Find the length of the shortest altitude in a triangle with side lengths \(9\), \(12\), and \(15\).`,
    choices: [String.raw`\(\frac{36}5\)`, String.raw`\(9\)`, String.raw`\(12\)`, String.raw`\(\frac{72}5\)`, "NOTA"], answer: "A",
    solution: String.raw`The side lengths satisfy \(9^2+12^2=15^2\), so this is a right triangle with legs \(9\) and \(12\). Its area is \(\frac12(9)(12)=54\).

For any choice of base \(b\), the corresponding altitude satisfies \(h=2A/b\). Since the area stays fixed, the longest base gives the shortest altitude. Using the side of length \(15\) gives \(h=2(54)/15=36/5\).`,
  },
  {
    id: 20878, number: 815, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Polynomial Equations", difficulty: 3, methods: [],
    question: String.raw`Solve for the sum of the distinct rational real values of \(x\) satisfying \((x^2-3x-17)^{x^2+x-6}=1\). Treat \(0^0\) as undefined.`,
    choices: [String.raw`\(8\)`, String.raw`\(7\)`, String.raw`\(6\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`Call the base \(B\) and the exponent \(p\). If \(p=0\), any nonzero base works. Factoring \(x^2+x-6=(x+3)(x-2)\) gives \(x=-3\) or \(2\). The bases are \(1\) and \(-19\), respectively, so both solutions are valid.

For nonzero rational \(p=m/n\) in lowest terms with \(n>0\), raising the equation to the \(n\)th power gives \(B^m=1\). A real base then has to be \(1\) or \(-1\), since its absolute value raised to a nonzero integer power must be \(1\).

Setting \(B=1\) gives \(x^2-3x-18=0\), or \((x-6)(x+3)=0\). This adds \(6\) to our list, since \(-3\) was already counted.

Setting \(B=-1\) gives \(x^2-3x-16=0\). Its discriminant is \(9+64=73\), which is not a square, so it gives no rational candidates. The distinct rational solutions sum to \(-3+2+6=5\).`,
  },
  {
    id: 20879, number: 816, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Rationalization"],
    question: String.raw`If \(z_A=4+8i\), what is the value of \(\left\lvert\frac1{z_A}\right\rvert\)?`,
    choices: [String.raw`\(\frac{\sqrt5}{32}\)`, String.raw`\(\frac{\sqrt5}{20}\)`, String.raw`\(\frac{2\sqrt5}{35}\)`, String.raw`\(\frac{\sqrt5}{12}\)`, "NOTA"], answer: "B",
    solution: String.raw`Complex moduli multiply. Since \(z_A(1/z_A)=1\), taking moduli gives \(\lvert z_A\rvert\cdot\lvert1/z_A\rvert=1\). Thus we need the reciprocal of the modulus of \(z_A\).

The modulus of \(4+8i\) is \(\sqrt{4^2+8^2}=\sqrt{80}=4\sqrt5\). Taking its reciprocal and rationalizing gives \(\frac1{4\sqrt5}\cdot\frac{\sqrt5}{\sqrt5}=\frac{\sqrt5}{20}\).`,
  },
  {
    id: 20880, number: 817, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Vectors", difficulty: 2, methods: ["Dot Product"],
    question: String.raw`Which of the following represents the acute angle formed by the intersection of lines \(L_1\colon\begin{cases}x=4+8t\\y=1-4t\end{cases}\) and \(L_2\colon\begin{cases}x=1+6t\\y=3t-4\end{cases}\)?`,
    choices: [String.raw`\(\arccos(-1)\)`, String.raw`\(\arccos\left(-\frac7{30}\right)\)`, String.raw`\(\arccos\left(\frac35\right)\)`, String.raw`\(\arccos\left(\frac{18}{25}\right)\)`, "NOTA"], answer: "C",
    solution: String.raw`The coefficients of \(t\) tell us how each point moves when its parameter increases by one. Thus the lines have direction vectors \(\langle8,-4\rangle\) and \(\langle6,3\rangle\). Divide by \(4\) and \(3\), respectively, to use the simpler directions \(\mathbf u=\langle2,-1\rangle\) and \(\mathbf v=\langle2,1\rangle\).

The dot product is \(2(2)+(-1)(1)=3\). Each vector has length \(\sqrt{2^2+1^2}=\sqrt5\). Dividing the dot product by the product of the lengths gives \(\cos\theta=3/5\).

The cosine is positive, so these directions already make the acute angle. It is \(\arccos(3/5)\).`,
  },
  {
    id: 20881, number: 818, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Given \(\sin(\theta)-\cos(\theta)=\frac12\) and \(\theta\) is on the interval \(\left(-\frac\pi2,\frac\pi2\right)\), what is the value of \(\cos(2\theta)\)?`,
    choices: [String.raw`\(\frac34\)`, String.raw`\(\frac{\sqrt7}4\)`, String.raw`\(\frac{\sqrt7}{16}\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "E",
    solution: String.raw`Square the given equation to obtain \(\sin^2\theta-2\sin\theta\cos\theta+\cos^2\theta=1/4\). The two squares add to \(1\), and the middle product is \(-\sin(2\theta)\). Thus \(1-\sin(2\theta)=1/4\), giving \(\sin(2\theta)=3/4\).

Now \(\cos^2(2\theta)=1-(3/4)^2=7/16\), so the magnitude of \(\cos(2\theta)\) is \(\sqrt7/4\). We still need its sign.

Throughout the given interval, \(\cos\theta>0\). The original equation says \(\sin\theta=\cos\theta+1/2\), so \(\sin\theta>\cos\theta>0\). It follows that \(\cos^2\theta-\sin^2\theta\) is negative. Hence \(\cos(2\theta)=-\sqrt7/4\), which is missing from the choices.`,
  },
  {
    id: 20882, number: 819, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Which of the following is coterminal with \(3120^\circ\)?`,
    choices: [String.raw`\(120^\circ\)`, String.raw`\(140^\circ\)`, String.raw`\(240^\circ\)`, String.raw`\(340^\circ\)`, "NOTA"], answer: "C",
    solution: String.raw`Coterminal angles end on the same ray, so their measures differ by a whole number of full \(360^\circ\) turns. Remove as many full turns as possible while keeping a nonnegative angle.

Eight turns account for \(8(360^\circ)=2880^\circ\). Subtracting gives \(3120^\circ-2880^\circ=240^\circ\), which is already between \(0^\circ\) and \(360^\circ\).`,
  },
  {
    id: 20883, number: 820, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant", "Double-Angle Identity"],
    question: String.raw`Compute \(\displaystyle\sum_{n=1}^8\begin{vmatrix}\sin\left(\frac{n\pi}4\right)&\cos\left(\frac{n\pi}4\right)\\\sin\left(-\frac{n\pi}4\right)&\cos\left(-\frac{n\pi}4\right)\end{vmatrix}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(2\sqrt2\)`, String.raw`\(4\)`, String.raw`\(4\sqrt2\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(u=n\pi/4\). Since sine is odd and cosine is even, the second row is \((-\sin u,\cos u)\). The determinant is the main diagonal product minus the other diagonal product, giving \(\sin u\cos u-\cos u(-\sin u)\).

The two products combine to \(2\sin u\cos u=\sin(2u)\). Each summand is therefore \(\sin(n\pi/2)\).

For \(n=1,2,3,4\), the values are \(1,0,-1,0\), with sum zero. Increasing \(n\) by \(4\) adds \(2\pi\) to the angle, so the same four values repeat for \(n=5,6,7,8\). The full sum is \(0\).`,
  },
  {
    id: 20884, number: 821, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`Find the period of the function \(f(\theta)=2-2\cos^2(\theta)\).`,
    choices: [String.raw`\(\frac\pi8\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`The double-angle identity \(\cos(2\theta)=2\cos^2\theta-1\) gives \(2\cos^2\theta=1+\cos(2\theta)\). Thus \(f(\theta)=1-\cos(2\theta)\).

The vertical shift and reflection leave the period unchanged. Cosine completes a cycle when its argument increases by \(2\pi\), so we need \(2\theta\) to increase by \(2\pi\). The least positive increase in \(\theta\) that does this is \(\pi\).`,
  },
  {
    id: 20885, number: 822, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Inverse", "Determinant"],
    question: String.raw`Which of the following is equivalent to the inverse of the matrix \(\begin{bmatrix}28&-16\\8&-4\end{bmatrix}\)?`,
    choices: [String.raw`\(\begin{bmatrix}-\frac74&-1\\\frac12&\frac14\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-\frac14&1\\-\frac12&\frac74\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-\frac14&-1\\\frac12&\frac74\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}\frac74&1\\-\frac12&-\frac14\end{bmatrix}\)`, "NOTA"], answer: "B",
    solution: String.raw`For a \(2\times2\) matrix the determinant is the product of the main diagonal entries minus the product of the other two. Here it is \(28(-4)-(-16)(8)=-112+128=16\). This is nonzero, so the inverse exists.

Swap the main diagonal entries and negate the off-diagonal entries. That gives \(\begin{bmatrix}-4&16\\-8&28\end{bmatrix}\). Divide each entry by the determinant \(16\) to obtain the inverse \(\begin{bmatrix}-\frac14&1\\-\frac12&\frac74\end{bmatrix}\).`,
  },
  {
    id: 20886, number: 823, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Trigonometry", difficulty: 1, methods: ["Inverse Functions"],
    question: String.raw`Evaluate \(\cos\left(\operatorname{arccot}\left(-\frac{\sqrt3}3\right)\right)\), using the range \((0,\pi)\) for \(\operatorname{arccot}\).`,
    choices: [String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(-\frac{\sqrt3}2\)`, String.raw`\(\frac12\)`, String.raw`\(-\frac12\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(\alpha\) be the angle returned by arccotangent. Its cotangent is \(-\sqrt3/3=-1/\sqrt3\). Since \(\cot\alpha=\cos\alpha/\sin\alpha\) and sine is positive on \((0,\pi)\), cosine must be negative. Thus \(\alpha\) is in quadrant II.

The reference angle is \(\pi/3\), since \(\cot(\pi/3)=1/\sqrt3\). Hence \(\alpha=\pi-\pi/3=2\pi/3\), and the requested cosine is \(-1/2\).`,
  },
  {
    id: 20887, number: 824, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Polar", difficulty: 1, methods: [],
    question: String.raw`How many petals are in the graph of \(r=3\cos(2020\theta)\)?`,
    choices: [String.raw`\(4040\)`, String.raw`\(3030\)`, String.raw`\(2020\)`, String.raw`\(1010\)`, "NOTA"], answer: "A",
    solution: String.raw`For a polar rose \(r=a\cos(n\theta)\) with even positive integer \(n\), there are \(2n\) petals. To see the doubling, each of the \(n\) full cosine cycles over one full turn has a positive peak and a negative peak.

A negative radius plots the point on the opposite ray. The negative peaks fall halfway between consecutive positive peaks in angle. Since \(n\) is even, a half-turn covers exactly \(n/2\) full cycles. Flipping each negative peak to its opposite ray still places it halfway between two positive tips, giving a separate petal.

Here \(2020\) is even, so the total is \(2(2020)=4040\). The factor \(3\) sets the petal length.`,
  },
  {
    id: 20888, number: 825, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Complex Numbers", difficulty: 2, methods: ["De Moivre's Theorem"],
    question: String.raw`Express \((\sqrt6-i\sqrt2)^8\) in Cartesian form.`,
    choices: [String.raw`\(-1024+1024\sqrt3i\)`, String.raw`\(-4096+4096\sqrt3i\)`, String.raw`\(2048\sqrt3-2048i\)`, String.raw`\(-2048+2048\sqrt3i\)`, "NOTA"], answer: "D",
    solution: String.raw`The base has modulus \(\sqrt{6+2}=2\sqrt2\). Dividing the real and imaginary parts by the modulus gives \(\sqrt3/2\) and \(-1/2\), respectively. These are the cosine and sine of \(-\pi/6\).

By De Moivre's theorem, raising a complex number to the eighth power raises its modulus to the eighth power and multiplies the angle by \(8\). The new modulus is \((2\sqrt2)^8=8^4=4096\). The new angle is \(-4\pi/3\), coterminal with \(2\pi/3\).

At \(2\pi/3\) the cosine is \(-1/2\) and the sine is \(\sqrt3/2\). Multiplying both by \(4096\) gives \(-2048+2048\sqrt3i\).`,
  },
  {
    id: 20889, number: 826, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Optimization", difficulty: 2, methods: ["Double-Angle Identity", "Completing the Square"],
    question: String.raw`What is the maximum possible value of the function \(f(x)=2\sin(x)+\cos(2x)\)?`,
    choices: [String.raw`\(3\)`, String.raw`\(\frac32\)`, String.raw`\(\frac{11}8\)`, String.raw`\(-3\)`, "NOTA"], answer: "B",
    solution: String.raw`Use \(\cos(2x)=1-2\sin^2x\) to express the function entirely in terms of sine. If \(u=\sin x\), then \(-1\le u\le1\) and \(f(x)=-2u^2+2u+1\).

Complete the square to get \(f(x)=\frac32-2(u-\frac12)^2\). The subtracted term is nonnegative, so the largest possible value is at most \(3/2\).

Equality requires \(u=1/2\). This is attainable, for example at \(x=\pi/6\), where \(\sin x=1/2\). Therefore the maximum is \(3/2\).`,
  },
  {
    id: 20890, number: 827, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`What is the area of the region formed by the graph \(\lvert z+3\rvert=2\lvert z-2i\rvert\), where \(z=x+yi\), on the complex plane?`,
    choices: [String.raw`\(\frac{52}9\pi\)`, String.raw`\(\frac{56}9\pi\)`, String.raw`\(14\pi\)`, String.raw`\(60\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`The squared modulus of \(a+bi\) is \(a^2+b^2\). Substitute \(z=x+yi\) and square both sides, remembering to square the factor \(2\) as well. The equation becomes \((x+3)^2+y^2=4[x^2+(y-2)^2]\).

Expand and collect terms to obtain \(3x^2-6x+3y^2-16y=-7\). Divide by \(3\) so the two squared terms each have coefficient \(1\). This gives \(x^2-2x+y^2-\frac{16}3y=-\frac73\).

Complete the squares by adding \(1\) and \(64/9\) to both sides. The right side becomes \(-7/3+1+64/9=52/9\). Thus the graph is the circle \((x-1)^2+(y-\frac83)^2=\frac{52}9\).

The right side is already the radius squared. Multiplying by \(\pi\) gives the enclosed area \(\frac{52}9\pi\).`,
  },
  {
    id: 20891, number: 828, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`The function \(g(x)=A\cos\left(Bx+\frac\pi6\right)+D\) has a fundamental period of \(\frac\pi8\) and \(g\left(\frac\pi3\right)=14\). If the vertical distance from the top of the graph to the bottom of the graph is \(16\) and \(B\) is positive, then compute \(\lvert AD\rvert\).`,
    choices: [String.raw`\(32\)`, String.raw`\(48\)`, String.raw`\(112\)`, String.raw`\(224\)`, "NOTA"], answer: "C",
    solution: String.raw`The highest and lowest values are \(D+\lvert A\rvert\) and \(D-\lvert A\rvert\). Their difference is \(2\lvert A\rvert=16\), so \(\lvert A\rvert=8\).

Since \(B>0\), the period satisfies \(2\pi/B=\pi/8\), giving \(B=16\). At \(x=\pi/3\), the angle in the cosine becomes \(\frac{16\pi}3+\frac\pi6=\frac{11\pi}2\).

Subtracting two full turns leaves \(3\pi/2\), whose cosine is zero. Hence \(g(\pi/3)=D=14\). Regardless of the sign of \(A\), we have \(\lvert AD\rvert=8\cdot14=112\).`,
  },
  {
    id: 20892, number: 829, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`Evaluate \(\log_{49}(343)+\log_{49}(7)-\log_2 512\).`,
    choices: [String.raw`\(-9\)`, String.raw`\(-7\)`, String.raw`\(-6\)`, String.raw`\(-1\)`, "NOTA"], answer: "B",
    solution: String.raw`The first two logarithms have the same base. By the product rule their sum is \(\log_{49}(343\cdot7)\). Since \(343=7^3\), the product is \(7^4=(7^2)^2=49^2\), so this logarithm equals \(2\).

The remaining logarithm asks for the power of \(2\) that gives \(512\). Since \(2^9=512\), we subtract \(9\) from \(2\), obtaining \(-7\).`,
  },
  {
    id: 20893, number: 830, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Arguments of Complex Numbers"],
    question: String.raw`Let \(z_1=2-4i\) and \(z_2=4+2i\). The argument of a complex number is the directed angle from the positive real axis to the vector of the complex number. Which of the following gives an argument of \(z_1z_2\)?`,
    choices: [String.raw`\(\arctan\left(-\frac34\right)\)`, String.raw`\(\arctan\left(-\frac54\right)\)`, String.raw`\(\arctan\left(\frac23\right)\)`, String.raw`\(\arctan\left(\frac54\right)\)`, "NOTA"], answer: "A",
    solution: String.raw`Multiply the numbers first. Distributing gives \((2-4i)(4+2i)=8+4i-16i-8i^2\). Since \(i^2=-1\), this simplifies to \(16-12i\).

The corresponding point \((16,-12)\) is in quadrant IV. For an argument \(\theta\), the tangent is the imaginary part divided by the real part, so \(\tan\theta=-12/16=-3/4\).

The principal arctangent of this negative number is between \(-\pi/2\) and \(0\), placing it in the correct quadrant. Thus an argument is \(\arctan(-3/4)\).`,
  },
  {
    id: 20894, number: 831, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Arguments of Complex Numbers"],
    question: String.raw`Let \(z_1=2-4i\) and \(z_2=4+2i\). Express \(\frac{z_2}{z_1}\) in polar form, where \(\operatorname{cis}(\theta)=\cos(\theta)+i\sin(\theta)\).`,
    choices: [String.raw`\(\operatorname{cis}\left(\frac\pi4\right)\)`, String.raw`\(\operatorname{cis}\left(\frac\pi2\right)\)`, String.raw`\(\operatorname{cis}\left(\frac{3\pi}2\right)\)`, String.raw`\(\operatorname{cis}(0)\)`, "NOTA"], answer: "B",
    solution: String.raw`Notice what happens when we multiply the denominator by \(i\). We get \(i(2-4i)=2i-4i^2=4+2i\), exactly the numerator. Because \(z_1\ne0\), it follows that \(z_2/z_1=i\).

The point representing \(i\) is \((0,1)\), one unit from the origin on the positive imaginary axis. Its modulus is \(1\) and its angle is \(\pi/2\), so the polar form is \(\operatorname{cis}(\pi/2)\).`,
  },
  {
    id: 20895, number: 832, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Inequalities", difficulty: 2, methods: ["Absolute Value"],
    question: String.raw`Solve for the possible values of \(x\) satisfying \(\lvert x+3\rvert-\lvert x-1\rvert>1\).`,
    choices: [String.raw`\(\left(-\frac12,3\right)\)`, String.raw`\((-3,\infty)\)`, String.raw`\(\left(-\frac12,\infty\right)\)`, String.raw`\(\left(-\infty,-\frac32\right)\cup\left(-\frac12,\infty\right)\)`, "NOTA"], answer: "C",
    solution: String.raw`The expressions inside the absolute values change sign at \(x=-3\) and \(x=1\). Split the number line there.

For \(x<-3\), both expressions are negative. The difference becomes \((-x-3)-(1-x)=-4\), which never exceeds \(1\).

For \(-3\le x<1\), the first expression is nonnegative and the second is negative. We need \((x+3)-(1-x)>1\), or \(2x+2>1\). This gives \(x>-1/2\), contributing \((-1/2,1)\).

For \(x\ge1\), the difference is \((x+3)-(x-1)=4\), so every such \(x\) works. Combining the last two intervals gives \((-1/2,\infty)\). The endpoint \(-1/2\) is excluded because it gives equality.`,
  },
  {
    id: 20896, number: 833, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Vectors", difficulty: 2, methods: ["Planes"],
    question: String.raw`Which of the following vector(s) is/are perpendicular to the plane \(5x-4z=6y+11\)?

I. \(\langle6,3,3\rangle\)

II. \(\langle4,8,-7\rangle\)

III. \(\langle-2,5,-4\rangle\)`,
    choices: ["I and II", "II and III", "I only", "I, II, and III", "NOTA"], answer: "E",
    solution: String.raw`Put the equation in standard form \(5x-6y-4z=11\). The vector of coefficients \(\mathbf n=\langle5,-6,-4\rangle\) is normal to the plane. Every nonzero vector perpendicular to the plane must be a scalar multiple of \(\mathbf n\).

Compare the first two components. In I and II both are positive, whereas in any nonzero multiple of \(\mathbf n\) they must have opposite signs. For III, its first component would require a multiplier of \(-2/5\). That would give a second component of \(12/5\), not \(5\).

None of the listed vectors is perpendicular to the plane. In particular, a zero dot product with \(\mathbf n\) would describe a direction parallel to the plane. The answer is none of the above.`,
  },
  {
    id: 20897, number: 834, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Simplification", difficulty: 1, methods: ["Difference of Squares"],
    question: String.raw`Compute \(\frac{2^6-3^6}{2^3+3^3}\).`,
    choices: [String.raw`\(35\)`, String.raw`\(-1\)`, String.raw`\(-5\)`, String.raw`\(-19\)`, "NOTA"], answer: "D",
    solution: String.raw`The sixth powers in the numerator are squares of cubes. Rewrite the numerator as \((2^3)^2-(3^3)^2\) and use the difference of squares identity to factor it as \((2^3-3^3)(2^3+3^3)\).

The second factor equals the denominator, which is \(8+27=35\ne0\), so it cancels. The remaining factor is \(2^3-3^3=8-27=-19\).`,
  },
  {
    id: 20898, number: 835, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Polynomial Equations", difficulty: 1, methods: ["Conjugates"],
    question: String.raw`Find the sum of the non-real roots of \(f(x)=x^3-3x^2+5x-15\).`,
    choices: [String.raw`\(0\)`, String.raw`\(3\)`, String.raw`\(10i\)`, String.raw`\(13\)`, "NOTA"], answer: "A",
    solution: String.raw`Group the first two terms and the last two terms. Factoring each pair gives \(x^2(x-3)+5(x-3)\), so \(f(x)=(x-3)(x^2+5)\).

The first factor gives the real root \(3\), which we leave out. The second gives \(x^2=-5\), so the nonreal roots are \(i\sqrt5\) and \(-i\sqrt5\). Their real parts are both zero and their imaginary parts cancel, giving a sum of \(0\).`,
  },
  {
    id: 20899, number: 836, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Conic Sections", difficulty: 2, methods: ["Discriminant Test", "Completing the Square"],
    question: String.raw`Classify the conic \(5x^2+4xy-3y^2+6y+23=0\).`,
    choices: ["Parabola", "Hyperbola", "Ellipse", "Circle", "NOTA"], answer: "B",
    solution: String.raw`For a conic whose quadratic terms are \(Ax^2+Bxy+Cy^2\), the discriminant is \(B^2-4AC\). Here \(A=5\), \(B=4\) and \(C=-3\), so it equals \(4^2-4(5)(-3)=76\). A positive discriminant indicates a hyperbola or a degenerate pair of intersecting lines.

To rule out the pair of lines, complete the square in \(x\). The equation becomes \(5(x+\frac25y)^2-\frac{19}5y^2+6y+23=0\). Let \(u=x+\frac25y\). Moving the \(y\) terms to the other side gives \(\frac{19}5y^2-6y=5u^2+23\).

Complete the square on the left by adding \(\frac{19}5(\frac{15}{19})^2=\frac{45}{19}\) to both sides. With \(v=y-\frac{15}{19}\), the equation is \(\frac{19}5v^2-5u^2=\frac{482}{19}\).

The difference of these squares equals a nonzero constant, so the conic is nondegenerate. It is a hyperbola.`,
  },
  {
    id: 20900, number: 837, division: "Alpha",
    source: { competition: "2022 February Regional", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Multiplication", "Substitution"],
    question: String.raw`Determine \((x-y)\) if \(\begin{bmatrix}3&-1\\2&4\end{bmatrix}\begin{bmatrix}x&2\\y&5\end{bmatrix}=\begin{bmatrix}11&1\\26&24\end{bmatrix}\).`,
    choices: [String.raw`\(9\)`, String.raw`\(\frac97\)`, String.raw`\(1\)`, String.raw`\(-3\)`, "NOTA"], answer: "C",
    solution: String.raw`The unknowns are in the first column of the second matrix. Multiply each row of the first matrix by that column and match the two outputs with the first column on the right. This gives \(3x-y=11\) and \(2x+4y=26\).

Solve the first equation for \(y=3x-11\). Substitution into the second gives \(2x+4(3x-11)=26\), or \(14x-44=26\). Thus \(14x=70\) and \(x=5\).

Substituting back gives \(y=3(5)-11=4\). The second column also checks, since \(3(2)-5=1\) and \(2(2)+4(5)=24\). The requested difference is \(5-4=1\).`,
  },
];
