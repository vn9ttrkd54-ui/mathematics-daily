import type { Question } from "@/types/question";

export const muFeb2022Questions: Question[] = [
  {
    id: 10892, number: 769, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 1 },
    topic: "Rate of Change", difficulty: 1, methods: ["Mean Value Theorem"],
    question: String.raw`Legosi is on a not-so-leisurely stroll through the Black Market. He walks in a straight line, and his position \(x(t)\) can be modeled by a differentiable function with respect to time. From \(t=4\) to \(t=6\), he walks from \(x=12\) to \(x=24\). There exists a unique velocity \(dx/dt\) at which Legosi necessarily walked at some point over this interval. Find this velocity.`,
    choices: [String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(2\)`, String.raw`\(12\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(x(t)\) is differentiable, it is continuous on \([4,6]\) and differentiable on \((4,6)\). By the Mean Value Theorem, at some \(c\in(4,6)\) his instantaneous velocity must equal his average velocity.

This gives \(x'(c)=\frac{x(6)-x(4)}{6-4}=\frac{24-12}2=6\). To see why no other velocity is guaranteed, imagine that Legosi walked at a constant velocity of \(6\) for the entire interval. That would satisfy both given positions.`,
  },
  {
    id: 10893, number: 770, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 2 },
    topic: "Derivatives", difficulty: 1, methods: ["Power Rule"],
    question: String.raw`The slope of the tangent line to the graph of \(y=x^2+20x+22\) at \(x=a\) is \(50\). Find \(a\).`,
    choices: [String.raw`\(15\)`, String.raw`\(8\)`, String.raw`\(4\)`, String.raw`\(30\)`, "NOTA"], answer: "A",
    solution: String.raw`The derivative gives the tangent slope at each input. Differentiating term by term yields \(y'=2x+20\), since the constant \(22\) contributes zero.

At \(x=a\) this slope must be \(50\). Solve \(2a+20=50\) to get \(2a=30\), and hence \(a=15\).`,
  },
  {
    id: 10894, number: 771, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 3 },
    topic: "Continuity", difficulty: 1, methods: ["Intermediate Value Theorem"],
    question: String.raw`A continuous function \(f\) satisfies \(f(3)=20\) and \(f(4)=22\). Which of the following is not a possible value of \(f(\pi)\)?`,
    choices: [String.raw`\(21\)`, String.raw`\(14+2\pi\)`, String.raw`\(61/3\)`, String.raw`\(6e+1\)`, "NOTA"], answer: "E",
    solution: String.raw`The Intermediate Value Theorem guarantees that every value between \(20\) and \(22\) occurs somewhere on \([3,4]\). It does not force the entire graph to stay between those heights.

To see this, pick any real number \(k\). Since \(3<\pi<4\), draw a line segment from \((3,20)\) to \((\pi,k)\) and another from \((\pi,k)\) to \((4,22)\). The segments meet at the same point, so this gives a continuous function with \(f(\pi)=k\). All four proposed values are possible.`,
  },
  {
    id: 10895, number: 772, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 4 },
    topic: "Function Analysis", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`Let \(g(x)=\sin(7x)\). At \(x=1\), classify \(g(x)\) as either increasing (I) or decreasing (D) and as either concave up (CU) or concave down (CD).`,
    choices: ["D; CU", "D; CD", "I; CU", "I; CD", "NOTA"], answer: "D",
    solution: String.raw`Use the first derivative to tell whether the graph rises or falls as \(x\) increases, and the second to determine concavity. Using the chain rule gives \(g'(x)=7\cos(7x)\) and \(g''(x)=-49\sin(7x)\).

At \(x=1\) the angle is \(7\) radians. Since \(2\pi<7<5\pi/2\), subtracting one full revolution places it in the first quadrant. Both sine and cosine are positive, so \(g'(1)>0\) and \(g''(1)<0\). The graph is increasing and concave down.`,
  },
  {
    id: 10896, number: 773, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 5 },
    topic: "Limits", difficulty: 1, methods: ["Exponential Limits"],
    question: String.raw`Compute \(\lim_{n\to\infty}\left(\frac{n+3}{n}\right)^{2n}\).`,
    choices: [String.raw`\(e\)`, String.raw`\(e^2\)`, String.raw`\(e^5\)`, String.raw`\(e^6\)`, "NOTA"], answer: "D",
    solution: String.raw`Divide both terms in the numerator by \(n\) and group the exponent to write the expression as \(\left[(1+\frac3n)^n\right]^2\).

The standard limit \((1+\frac an)^n\to e^a\) gives \(e^3\) for the expression in brackets. Squaring is continuous, so the limit is \((e^3)^2=e^6\).`,
  },
  {
    id: 10897, number: 774, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 6 },
    topic: "Derivatives", difficulty: 1, methods: ["Product Rule", "Chain Rule"],
    question: String.raw`If \(f(x)=x\sin(2x)\), compute \(f'(\pi/3)\).`,
    choices: [String.raw`\(\frac{\sqrt3}2-\frac\pi3\)`, String.raw`\(\frac{\sqrt3}2+\frac\pi3\)`, String.raw`\(\frac{\sqrt3}2+\frac\pi6\)`, String.raw`\(\frac{\sqrt3}2-\frac\pi6\)`, "NOTA"], answer: "A",
    solution: String.raw`By the product rule and the chain rule, \(f'(x)=\sin(2x)+2x\cos(2x)\). The factor of \(2\) comes from differentiating the angle \(2x\).

At \(x=\pi/3\) the angle is \(2\pi/3\), so the sine is \(\sqrt3/2\) and the cosine is \(-1/2\). Substituting gives \(f'(\pi/3)=\frac{\sqrt3}2+\frac{2\pi}3(-\frac12)=\frac{\sqrt3}2-\frac\pi3\).`,
  },
  {
    id: 10898, number: 775, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 7 },
    topic: "Limits", difficulty: 1, methods: ["Completing the Square"],
    question: String.raw`Let \(s(x)\) return \(-1\) if \(x<9\), \(0\) if \(x=9\), and \(1\) if \(x>9\). Evaluate \(\lim_{x\to3}s(6x-x^2)\) (here DNE is a shorthand for “does not exist”).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, "DNE", "NOTA"], answer: "A",
    solution: String.raw`Complete the square to rewrite \(6x-x^2=9-(x-3)^2\). For every \(x\ne3\) the square is positive, so the input to \(s\) is strictly less than \(9\).

Thus \(s(6x-x^2)=-1\) on both sides of \(3\). At \(x=3\) itself the function takes the value \(s(9)=0\), but that single value has no effect on the limit. The limit is \(-1\).`,
  },
  {
    id: 10899, number: 776, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 8 },
    topic: "Function Analysis", difficulty: 1, methods: ["Power Rule"],
    question: String.raw`Find the \(x\)-coordinate of the point of inflection of the graph of \(y=x^3-6x^2+9x\).`,
    choices: [String.raw`\(2\)`, String.raw`\(1\)`, String.raw`\(3\)`, String.raw`\(0\)`, "NOTA"], answer: "A",
    solution: String.raw`An inflection point requires a change of concavity. The first derivative is \(y'=3x^2-12x+9\), so the second derivative is \(y''=6x-12=6(x-2)\).

For \(x<2\) this is negative, giving concave down behavior. For \(x>2\) it is positive, giving concave up behavior. This sign change occurs only at \(x=2\), the requested coordinate.`,
  },
  {
    id: 10900, number: 777, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 9 },
    topic: "Derivatives", difficulty: 2, methods: ["Product Rule", "Chain Rule"],
    question: String.raw`If \(f(x)=\frac1{1+x^2}\), then compute \(f''(2)\).`,
    choices: [String.raw`\(-\frac{22}{125}\)`, String.raw`\(\frac6{125}\)`, String.raw`\(\frac{22}{125}\)`, String.raw`\(-\frac6{125}\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(f(x)=(1+x^2)^{-1}\). The chain rule gives \(f'(x)=-2x(1+x^2)^{-2}\).

Now use the product rule. Differentiating \(-2x\) contributes \(-2(1+x^2)^{-2}\). Differentiating the second factor contributes \(8x^2(1+x^2)^{-3}\) because the coefficient is \((-2x)(-2)(2x)=8x^2\).

At \(x=2\) the terms add to \(-\frac2{25}+\frac{32}{125}=\frac{22}{125}\).`,
  },
  {
    id: 10901, number: 778, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 10 },
    topic: "Limits", difficulty: 1, methods: ["Nested Functions"],
    question: String.raw`The function \(\lfloor x\rfloor\) returns the greatest integer less than or equal to \(x\). Evaluate \(\lim_{x\to3^-}\lfloor x\lfloor x\rfloor\rfloor\).`,
    choices: [String.raw`\(9\)`, String.raw`\(8\)`, String.raw`\(6\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`Approaching \(3\) from the left puts \(x\) between \(2\) and \(3\), so the inner floor is \(2\). The expression therefore becomes \(\lfloor2x\rfloor\).

For \(\frac52\le x<3\) we have \(5\le2x<6\), so the outer floor is constantly \(5\). This interval reaches arbitrarily close to \(3\) from below, giving the left-hand limit \(5\).`,
  },
  {
    id: 10902, number: 779, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 11 },
    topic: "Optimization", difficulty: 1, methods: ["Critical Points"],
    question: String.raw`Compute the maximum value of \(x^3-2x^2+x\) for \(0\le x\le1\).`,
    choices: [String.raw`\(\frac18\)`, String.raw`\(\frac9{48}\)`, String.raw`\(\frac9{64}\)`, String.raw`\(\frac4{27}\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(f(x)=x^3-2x^2+x\). The derivative is \(f'(x)=3x^2-4x+1=(3x-1)(x-1)\). It vanishes at \(x=\frac13\) and \(x=1\), the latter already an endpoint.

Since \(f\) is a polynomial on a closed interval, compare the interior critical value with both endpoint values. The form \(f(x)=x(1-x)^2\) gives \(f(0)=f(1)=0\) and \(f(\frac13)=\frac13(\frac23)^2=\frac4{27}\). Hence the maximum value is \(\frac4{27}\).`,
  },
  {
    id: 10903, number: 780, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 12 },
    topic: "Riemann Sums", difficulty: 1, methods: [],
    question: String.raw`Approximate \(\int_0^2(x^2+3x)\,dx\) using a left-handed Riemann sum with four equally sized subintervals.`,
    choices: [String.raw`\(\frac{25}2\)`, String.raw`\(\frac{45}4\)`, String.raw`\(\frac{45}2\)`, String.raw`\(\frac{25}4\)`, "NOTA"], answer: "D",
    solution: String.raw`Each of the four subintervals has width \(\Delta x=(2-0)/4=\frac12\). A left-handed sum uses the starting points \(0,\frac12,1,\frac32\) to determine the rectangle heights.

For \(f(x)=x^2+3x\) these heights are \(0,\frac74,4,\frac{27}4\). Multiply the sum of the heights by the common width to get \(\frac12(0+\frac74+4+\frac{27}4)=\frac{25}4\).`,
  },
  {
    id: 10904, number: 781, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 13 },
    topic: "Implicit Differentiation", difficulty: 1, methods: [],
    question: String.raw`Compute the slope of the tangent line to the graph of \(\sqrt x+x+y^2=3\) at the point \((1,1)\).`,
    choices: [String.raw`\(\frac34\)`, String.raw`\(-\frac34\)`, String.raw`\(\frac32\)`, String.raw`\(-\frac32\)`, "NOTA"], answer: "B",
    solution: String.raw`Differentiate both sides with respect to \(x\). Since \(y\) depends on \(x\), the chain rule gives \(\frac{d}{dx}(y^2)=2yy'\). The equation becomes \(\frac1{2\sqrt x}+1+2yy'=0\).

At \((1,1)\), substitute \(x=1\) and \(y=1\) to get \(\frac12+1+2y'=0\). Solving gives \(2y'=-\frac32\), so the tangent slope is \(-\frac34\).`,
  },
  {
    id: 10905, number: 782, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 14 },
    topic: "Optimization", difficulty: 2, methods: ["Determinant"],
    question: String.raw`Consider the parabola given by \(y=x^2\). Points \(A\) and \(B\) lie on the parabola at \((-1,1)\) and \((2,4)\). Point \(C\) lies on the parabola with \(x\)-coordinate strictly between \(-1\) and \(2\). Find the maximum possible area of triangle \(ABC\).`,
    choices: [String.raw`\(\frac{27}4\)`, String.raw`\(3\)`, String.raw`\(6\)`, String.raw`\(\frac{27}8\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(C=(x,x^2)\). Two side vectors starting at \(A\) are \((3,3)\) and \((x+1,x^2-1)\). The triangle’s area is half the absolute value of their determinant, so \(K=\frac12\lvert3(x^2-1)-3(x+1)\rvert\).

Inside the absolute value we have \(3(x-2)(x+1)\), which is negative on \(-1<x<2\). Thus \(K=\frac32(2+x-x^2)\).

The derivative \(K'=\frac32(1-2x)\) changes from positive to negative at \(x=\frac12\). The area increases up to that point and decreases thereafter, giving a maximum of \(\frac32(2+\frac12-\frac14)=\frac{27}8\).`,
  },
  {
    id: 10906, number: 783, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 15 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates", "Pythagorean Theorem"],
    question: String.raw`Durham is running at \(4\ \mathrm{m/s}\) in the \(+y\) direction along the line \(x=2\) (all units are in meters), while Miguno is watching him from the point \((0,0)\). At the instant Durham reaches the point \((2,-4)\), find the rate that the distance between Durham and Miguno is decreasing, in meters per second.`,
    choices: [String.raw`\(4\)`, String.raw`\(2\sqrt5-2\)`, String.raw`\(\frac{8\sqrt5}5\)`, String.raw`\(\frac{7\sqrt5}5\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(d\) denote the distance between Durham and Miguno. When Durham is at \((2,y)\), the distance satisfies \(d^2=4+y^2\). Differentiate with respect to time to get \(2d\,d'=2y\,y'\), so \(d'=yy'/d\).

Here \(y'=4\) because Durham is moving upward. At \(y=-4\), \(d=\sqrt{4+16}=2\sqrt5\). Thus \(d'=\frac{(-4)(4)}{2\sqrt5}=-\frac8{\sqrt5}\).

The negative sign indicates that the distance is shrinking. The rate of decrease is the positive magnitude \(\frac8{\sqrt5}=\frac{8\sqrt5}5\) meters per second.`,
  },
  {
    id: 10907, number: 784, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 16 },
    topic: "Geometric Series", difficulty: 2, methods: ["Chain Rule", "Infinite Geometric Series"],
    question: String.raw`Let \(f^{(n)}(x)\) denote the \(n\)th derivative of \(f\) evaluated at \(x\). Evaluate \(\sum_{i=1}^\infty f^{(i)}(1)\) if \(f(x)=e^{x/3}\).`,
    choices: [String.raw`\(\frac{\sqrt[3]{e}}2\)`, String.raw`\(\frac{\sqrt[3]{e}}3\)`, String.raw`\(\frac{\sqrt[3]{e}}{1-\sqrt[3]{e}}\)`, String.raw`\(\frac{\sqrt[3]{e}}{3-\sqrt[3]{e}}\)`, "NOTA"], answer: "A",
    solution: String.raw`Each time we differentiate \(e^{x/3}\), the exponential stays the same and the chain rule supplies a factor of \(\frac13\). Thus \(f^{(i)}(1)=(\frac13)^i\sqrt[3]{e}\).

The sum starts at \(i=1\), so its first term is \(\sqrt[3]{e}/3\). The common ratio is \(1/3\), whose absolute value is less than \(1\). Dividing the first term by one minus the ratio gives \(\frac{\sqrt[3]{e}/3}{1-1/3}=\frac{\sqrt[3]{e}}2\).`,
  },
  {
    id: 10908, number: 785, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 17 },
    topic: "Linear Approximation", difficulty: 1, methods: [],
    question: String.raw`Approximate \(\sqrt{2022}\) using a tangent-line approximation to the graph of \(y=\sqrt x\) at \((2025,45)\).`,
    choices: [String.raw`\(\frac{1351}{30}\)`, String.raw`\(\frac{1349}{30}\)`, String.raw`\(\frac{673}{15}\)`, String.raw`\(\frac{674}{15}\)`, "NOTA"], answer: "B",
    solution: String.raw`The derivative of \(\sqrt x\) is \(1/(2\sqrt x)\). At \(x=2025\) this gives a tangent slope of \(1/(2\cdot45)=1/90\).

To reach \(2022\) from \(2025\), move left \(3\) units. The tangent line changes by \(-3/90\), so the approximation is \(45-\frac3{90}=45-\frac1{30}=\frac{1349}{30}\).`,
  },
  {
    id: 10909, number: 786, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 18 },
    topic: "Limits", difficulty: 2, methods: ["Limit Definition of Derivatives", "Chain Rule"],
    question: String.raw`For \(a>1\) evaluate \(\lim_{h\to0}\left(\frac{a^{20h}-a^{22h}}h\right)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(2-2a^2\)`, String.raw`\(-2\ln(a)\)`, String.raw`\(2a^{20}-2a^{22}\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(F(x)=a^{20x}-a^{22x}\). Since \(F(0)=1-1=0\), the quotient is \(\frac{F(h)-F(0)}h\). Its limit is the derivative \(F'(0)\).

Use \(\frac{d}{dx}a^{kx}=k\ln(a)\,a^{kx}\) for each term. At \(x=0\) both exponentials equal \(1\), so \(F'(0)=20\ln a-22\ln a=-2\ln a\).`,
  },
  {
    id: 10910, number: 787, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 19 },
    topic: "Riemann Sums", difficulty: 2, methods: ["Reverse Power Rule"],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\sum_{i=0}^{n-1}\left(\sqrt{\frac i{n^3}}\right)\).`,
    choices: [String.raw`\(\frac23\)`, String.raw`\(1\)`, String.raw`\(\frac12\)`, String.raw`\(\frac13\)`, "NOTA"], answer: "A",
    solution: String.raw`Separate the factor \(n^2\) under the radical to get \(\sqrt{\frac i{n^3}}=\frac1n\sqrt{\frac in}\). Here \(\frac1n\) is the width of each of \(n\) equal subintervals of \([0,1]\), and \(\frac in\) runs over their left endpoints.

This is the left Riemann sum for the continuous function \(\sqrt x\) on \([0,1]\). Its limit is \(\int_0^1\sqrt x\,dx\). Increasing the exponent from \(\frac12\) to \(\frac32\) and dividing by \(\frac32\) gives \(\left[\frac23 x^{3/2}\right]_0^1=\frac23\).`,
  },
  {
    id: 10911, number: 788, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 20 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates"],
    question: String.raw`Regular heptagon \(H\) initially has side length \(1\) in, and its side length increases at a constant rate with respect to time. At one moment, the area of \(H\) is \(24\) in\(^2\) and increasing by \(6\) in\(^2\)/sec. At a later moment, the area of \(H\) is \(96\) in\(^2\) and increasing at a rate of \(k\) in\(^2\)/sec. Find \(k\).`,
    choices: [String.raw`\(24\)`, String.raw`\(6\)`, String.raw`\(18\)`, String.raw`\(12\)`, "NOTA"], answer: "D",
    solution: String.raw`All regular heptagons are similar. If the side length is \(s\), the area is \(A=Cs^2\) for some fixed positive constant \(C\). Differentiating with respect to time gives \(A'=2Cs\,s'\).

The side length grows at a constant rate, so \(s'\) is the same at both moments. The area multiplies by \(96/24=4\), which means \(s\) multiplies by \(\sqrt4=2\).

Since \(A'\) is proportional to \(s\), the area’s rate of increase also doubles. Hence \(k=2\cdot6=12\).`,
  },
  {
    id: 10912, number: 789, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 21 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Derivative of Inverse Functions", "Product Rule"],
    question: String.raw`For real \(x\ge0\), the Lambert \(W\) function \(W(x)\) returns the unique real value of \(w\) such that \(we^w=x\). Evaluate \(W'(e)\).`,
    choices: [String.raw`\(\frac1{2e}\)`, String.raw`\(\frac1e\)`, String.raw`\(\frac2e\)`, String.raw`\(\frac1{e+1}\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(w=W(x)\). At \(x=e\), the equation \(we^w=e\) is satisfied by \(w=1\), so \(W(e)=1\).

Differentiate \(we^w=x\) with respect to \(x\), remembering that \(w\) depends on \(x\). The product rule gives \(w'e^w+we^ww'=1\), hence \(w'=1/[e^w(1+w)]\).

At \(x=e\) we substitute \(w=1\) into this last expression to obtain \(W'(e)=\frac1{2e}\).`,
  },
  {
    id: 10913, number: 790, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 22 },
    topic: "Differentiability", difficulty: 2, methods: ["Power Rule"],
    question: String.raw`A function \(f(x)\) is defined piecewise by \(f(x)=\frac1{x+3}\) for \(x\ge0\) and \(f(x)=ax^2+bx+c\) for \(x<0\). If \(f\) is continuous and twice-differentiable everywhere, find \(a+b+c\).`,
    choices: [String.raw`\(\frac8{27}\)`, String.raw`\(\frac7{27}\)`, String.raw`\(\frac{13}{54}\)`, String.raw`\(\frac{13}{27}\)`, "NOTA"], answer: "B",
    solution: String.raw`Both formulas are smooth on their respective sides, so the only point to check is \(x=0\). The two formulas and their first two derivatives must agree there when extended to \(0\) from each side.

The right-hand formula gives \(f(0)=1/3\), so continuity forces \(c=1/3\). Its derivative is \(-(x+3)^{-2}\), giving \(-1/9\) at \(0\). The polynomial derivative \(2ax+b\) must agree, so \(b=-1/9\).

The second derivatives are \(2(x+3)^{-3}\) and \(2a\). Equating them at zero gives \(2a=2/27\), so \(a=1/27\). Finally \(a+b+c=\frac{1-3+9}{27}=\frac7{27}\).`,
  },
  {
    id: 10914, number: 791, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 23 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates"],
    question: String.raw`Jack has a container in the shape of an inverted cone of radius \(4\) in and height \(6\) in. He pours water into the cone at a constant rate of \(12\pi\) in\(^3\)/sec. When the cone is half full by height, the water level in the cone is increasing by \(k\) in/sec. Find \(k\).`,
    choices: [String.raw`\(6\)`, String.raw`\(3\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(h\) and \(r\) be the current depth and surface radius of the water. Similar triangles give \(r/h=4/6=2/3\), so \(r=2h/3\).

Substitute into the cone volume formula to express volume in terms of depth alone. We get \(V=\frac13\pi r^2h=\frac{4\pi}{27}h^3\). Differentiation gives \(\frac{dV}{dt}=\frac{4\pi}9h^2\frac{dh}{dt}\).

Half the container’s height is \(3\) inches. At this depth the given inflow gives \(12\pi=4\pi k\), so \(k=3\) inches per second.`,
  },
  {
    id: 10915, number: 792, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 24 },
    topic: "Optimization", difficulty: 3, methods: ["Tangency", "First Derivative Test"],
    question: String.raw`For \(0\le a<1\), the tangent line to the graph of \(y=(x-1)^2\) at \(x=a\) forms a non-degenerate right triangle with the coordinate axes. Find the maximum possible area of such a triangle.`,
    choices: [String.raw`\(\frac13\)`, String.raw`\(\frac14\)`, String.raw`\(\frac8{27}\)`, String.raw`\(\frac9{32}\)`, "NOTA"], answer: "C",
    solution: String.raw`The tangent passes through \((a,(a-1)^2)\) with slope \(2(a-1)\). Its equation is \(y=2(a-1)(x-a)+(a-1)^2\), or \(y=2(a-1)x+1-a^2\).

Setting \(x=0\) gives the vertical intercept \(1-a^2\). Setting \(y=0\) gives the horizontal intercept \(\frac{1-a^2}{2(1-a)}=\frac{1+a}2\), since \(a<1\). Both are positive, so the triangle has area \(A(a)=\frac14(1+a)(1-a^2)\).

Differentiate to obtain \(A'(a)=\frac14(1+a)(1-3a)\). On the given interval \(1+a\) is positive, so the area increases until \(a=\frac13\) and decreases afterward.

At the maximum the intercepts are \(\frac23\) and \(\frac89\). The area is \(\frac12\cdot\frac23\cdot\frac89=\frac8{27}\).`,
  },
  {
    id: 10916, number: 793, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 25 },
    topic: "Differentiability", difficulty: 3, methods: ["Absolute Value"],
    question: String.raw`Let \(p(x)\) be the polynomial of least degree with leading coefficient \(1\) such that \(\lvert(x-1)(x-2)^2(x-3)(x-4)^3\rvert\cdot p(x)\) is differentiable everywhere. Evaluate \(p(6)\).`,
    choices: [String.raw`\(120\)`, String.raw`\(30\)`, String.raw`\(60\)`, String.raw`\(15\)`, "NOTA"], answer: "D",
    solution: String.raw`Call the polynomial inside the absolute value \(q(x)\). Away from its roots, \(\lvert q(x)\rvert\) locally equals \(q(x)\) or \(-q(x)\), so only the four roots need checking.

Near a root \(r\) of multiplicity \(m\), write \(q(x)=(x-r)^m u(x)\) with \(u(r)\ne0\). At \(r\) the product is zero, so its difference quotient is \(\frac{\lvert x-r\rvert^m}{x-r}\lvert u(x)\rvert p(x)\).

If \(m\ge2\), the first factor has magnitude \(\lvert x-r\rvert^{m-1}\to0\). This handles \(2\) and \(4\), including the odd triple root. For \(m=1\), the first factor is \(-1\) on the left and \(1\) on the right. The two limits agree only if \(p(r)=0\), and then both are zero.

Thus \(p\) must vanish at \(1\) and \(3\). The monic polynomial of least degree doing so is \(p(x)=(x-1)(x-3)\), which gives \(p(6)=5\cdot3=15\).`,
  },
  {
    id: 10917, number: 794, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 26 },
    topic: "Optimization", difficulty: 3, methods: ["Pythagorean Theorem", "First Derivative Test"],
    question: String.raw`Find the smallest possible volume of a sphere that has an inscribed right circular cone of volume \(40\pi\).`,
    choices: [String.raw`\(160\pi\)`, String.raw`\(135\pi\)`, String.raw`\(120\pi\)`, String.raw`\(125\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`First fix the sphere’s radius \(R\) and find the largest fraction of its volume a cone can occupy. Write the cone’s height as \(R+h\), where \(-R\le h\le R\). The signed distance \(h\) is positive when the base is below the center as shown.

If \(r\) is the base radius, the right triangle in the cross section gives \(r^2+h^2=R^2\). Hence the cone’s volume is \(V(h)=\frac\pi3(R^2-h^2)(R+h)=\frac\pi3(R-h)(R+h)^2\).

Differentiate with \(R\) fixed to get \(V'(h)=\frac\pi3(R+h)(R-3h)\). The volume increases up to \(h=R/3\) and decreases afterward, with zero volume at either endpoint.

At \(h=R/3\) the maximum is \(\frac\pi3\cdot\frac{2R}3(\frac{4R}3)^2=\frac{32\pi R^3}{81}\). Dividing by the sphere’s volume \(\frac43\pi R^3\) gives the fraction \(8/27\).

A cone of volume \(40\pi\) therefore needs a sphere of volume at least \(\frac{27}8(40\pi)=135\pi\). The maximizing configuration \(h=R/3\) attains that bound.
[[solution-diagram:mu-2022-feb-26]]`,
  },
  {
    id: 10918, number: 795, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 27 },
    topic: "Polynomials", difficulty: 3, methods: ["Product Rule"],
    question: String.raw`Let the complex roots of the polynomial \(x^3-x^2+4x+1\) be \(a,b,\) and \(c\). Compute \(\frac1{a+b}+\frac1{a+c}+\frac1{b+c}\).`,
    choices: [String.raw`\(\frac65\)`, String.raw`\(\frac76\)`, String.raw`\(\frac56\)`, String.raw`\(\frac67\)`, "NOTA"], answer: "E",
    solution: String.raw`By Vieta’s formulas, \(a+b+c=1\). Thus the denominators \(a+b\), \(a+c\), and \(b+c\) are \(1-c\), \(1-b\), and \(1-a\), respectively.

Let \(f(x)=(x-a)(x-b)(x-c)\). Applying the product rule removes one factor in each of three terms. Dividing by \(f(x)\) then leaves \(\frac{f'(x)}{f(x)}=\frac1{x-a}+\frac1{x-b}+\frac1{x-c}\) whenever \(f(x)\ne0\).

At \(x=1\) the right side is exactly the desired sum. From the given polynomial \(f(1)=1-1+4+1=5\), and \(f'(1)=3-2+4=5\). The result is \(5/5=1\), which is absent from the choices.`,
  },
  {
    id: 10919, number: 796, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 28 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Power Rule"],
    question: String.raw`Consider the plane \(P(t)\) given by \(3x+2y+z=6t^2\). Let \(A(t)\) denote the area of the portion of \(P(t)\) satisfying \(x,y,z\ge0\). Evaluate \(A'(2)\).`,
    choices: [String.raw`\(12\sqrt{14}\)`, String.raw`\(96\sqrt{14}\)`, String.raw`\(48\sqrt{14}\)`, String.raw`\(24\sqrt{14}\)`, "NOTA"], answer: "B",
    solution: String.raw`Set two coordinates at a time equal to zero to get the three vertices of the triangle. They are \((2t^2,0,0)\), \((0,3t^2,0)\), and \((0,0,6t^2)\).

Starting at the last vertex, the two side vectors are \(u=t^2(2,0,-6)\) and \(v=t^2(0,3,-6)\). Their cross product is \(u\times v=t^4(18,12,6)\), where the two factors of \(t^2\) account for \(t^4\).

The magnitude of the cross product is the parallelogram area. Factoring out \(6t^4\) leaves a vector of length \(\sqrt{3^2+2^2+1^2}=\sqrt{14}\). The triangle occupies half the parallelogram, so \(A(t)=3t^4\sqrt{14}\).

Differentiate to get \(A'(t)=12t^3\sqrt{14}\), and then \(A'(2)=96\sqrt{14}\).`,
  },
  {
    id: 10920, number: 797, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 29 },
    topic: "Polynomials", difficulty: 3, methods: ["Tangency", "Vieta's Formulas"],
    question: String.raw`The normal lines to the graph of \(y=x^2\) at \(x=a\), \(x=b\), and \(x=c\), where \(a,b,c\) are distinct real numbers, intersect at \((20,22)\). Find \(a^2+b^2+c^2\).`,
    choices: [String.raw`\(45\)`, String.raw`\(43\)`, String.raw`\(86\)`, String.raw`\(90\)`, "NOTA"], answer: "B",
    solution: String.raw`At \((t,t^2)\) the tangent slope is \(2t\). For \(t\ne0\) the normal has slope \(-1/(2t)\), giving \(y-t^2=-\frac{x-t}{2t}\). Rearranging gives \(x+2ty=t+2t^3\). This equation also covers the vertical normal \(x=0\) at \(t=0\).

For the normal to pass through \((20,22)\), we need \(20+44t=t+2t^3\), or \(2t^3-43t-20=0\). The three distinct values \(a,b,c\) are therefore all the roots of this cubic.

By Vieta’s formulas the missing quadratic term means \(a+b+c=0\), while \(ab+ac+bc=-43/2\). Expand the square of the sum and subtract the cross terms to get \(a^2+b^2+c^2=0^2-2(-43/2)=43\).`,
  },
  {
    id: 10921, number: 798, division: "Mu",
    source: { competition: "2022 February Regional", event: "Calculus Individual", questionNumber: 30 },
    topic: "Sequences", difficulty: 4, methods: ["Recursion", "Half-Angle Identity"],
    question: String.raw`A sequence \(\{a_n\}_{n=1}^\infty\) is defined by \(a_1=\sqrt2\) and \(a_{n+1}=\sqrt{2+a_n}\) for all \(n\ge1\). Evaluate \(\lim_{n\to\infty}4^n(2-a_n)\).`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac{\pi^2}{16}\)`, String.raw`\(\frac{\pi^2}4\)`, "NOTA"], answer: "D",
    solution: String.raw`Divide the recursion by \(2\) to see the half-angle identity. If \(a_n/2=\cos\theta\), then \(a_{n+1}/2=\sqrt{(1+\cos\theta)/2}=\cos(\theta/2)\) for \(0\le\theta\le\pi\).

The starting value is \(a_1/2=\cos(\pi/4)\). Each step halves the angle, giving \(a_n=2\cos(\pi/2^{n+1})\). All these angles are in the range where the positive square root is correct.

Let \(u_n=\pi/2^{n+2}\), half the angle in \(a_n\). The identity \(1-\cos(2u)=2\sin^2 u\) gives \(2-a_n=4\sin^2 u_n\).

Now \(4^n(2-a_n)=4^{n+1}u_n^2(\frac{\sin u_n}{u_n})^2\). Since \(u_n^2=\pi^2/4^{n+2}\), the factor \(4^{n+1}u_n^2\) equals \(\pi^2/4\) exactly. As \(u_n\to0\), the sine quotient tends to \(1\), leaving \(\pi^2/4\).`,
  },
];
