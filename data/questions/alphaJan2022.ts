import type { Question } from "@/types/question";

export const alphaJan2022Questions: Question[] = [
  {
    id: 20841, number: 778, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Number Theory", difficulty: 1, methods: [],
    question: String.raw`What is the sum of the digits of the value of \(2^{2022}\cdot5^{2024}\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(5\)`, String.raw`\(7\)`, String.raw`\(9\)`, "NOTA"], answer: "C",
    solution: String.raw`Each pair of a factor \(2\) and a factor \(5\) gives a factor of \(10\). There are \(2022\) such pairs, leaving \(2024-2022=2\) factors of \(5\).

Thus the product is \(10^{2022}\cdot5^2=25\cdot10^{2022}\). In decimal form this is \(25\) followed by \(2022\) zeros. Only the first two digits contribute to the sum, giving \(2+5=7\).`,
  },
  {
    id: 20842, number: 779, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 2, methods: ["Substitution"],
    question: String.raw`For \(0\le\theta\le\frac\pi2\), give the value of \(\cos\theta\), given that \(10\sin\theta-3\sin^2\theta=3\).`,
    choices: [String.raw`\(\frac13\)`, String.raw`\(\frac{\sqrt3}{2}\)`, String.raw`\(\frac{\sqrt2}3\)`, String.raw`\(\frac{2\sqrt2}3\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(u=\sin\theta\). Rearranging the equation gives \(3u^2-10u+3=0\), which factors as \((3u-1)(u-3)=0\). The two candidates are \(1/3\) and \(3\).

Sine cannot exceed \(1\), so \(\sin\theta=1/3\). The Pythagorean identity gives \(\cos^2\theta=1-1/9=8/9\). Cosine is nonnegative throughout the given interval, so take the positive square root to obtain \(\cos\theta=2\sqrt2/3\).`,
  },
  {
    id: 20843, number: 780, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Quadratics", difficulty: 1, methods: ["Completing the Square"],
    question: String.raw`What is the maximum value of the function \(f(x)=-x^2+12x+3\)?`,
    choices: [String.raw`\(111\)`, String.raw`\(105\)`, String.raw`\(96\)`, String.raw`\(39\)`, "NOTA"], answer: "D",
    solution: String.raw`Factor out the negative sign from the variable terms to get \(-(x^2-12x)+3\). Since \((x-6)^2=x^2-12x+36\), we can rewrite this as \(f(x)=39-(x-6)^2\).

The square is always at least zero, so subtracting it cannot give a value above \(39\). At \(x=6\) the square is exactly zero. The maximum value is therefore \(39\).`,
  },
  {
    id: 20844, number: 781, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`For \(\cos x=\frac13\), and \(0<x<\pi\), give the value of \(\sin(2x)\).`,
    choices: [String.raw`\(\frac{4\sqrt2}9\)`, String.raw`\(\frac29\)`, String.raw`\(\frac{2\sqrt3}3\)`, String.raw`\(\frac{2\sqrt3}9\)`, "NOTA"], answer: "A",
    solution: String.raw`The double-angle identity \(\sin(2x)=2\sin x\cos x\) requires both sine and cosine. Use \(\sin^2x=1-\cos^2x\) to get \(\sin^2x=1-1/9=8/9\).

Because \(0<x<\pi\), sine is positive. Thus \(\sin x=2\sqrt2/3\), and substituting gives \(\sin(2x)=2\cdot\frac{2\sqrt2}3\cdot\frac13=\frac{4\sqrt2}9\).`,
  },
  {
    id: 20845, number: 782, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    question: String.raw`In right triangle \(PQR\), \(PR=10\), \(QR=8\) and \(Q\) is a right angle. \(S\) is on \(\overline{PQ}\). \(\tan(\angle SRQ)\) is \(0.1\) less than \(\sin(\angle PRQ)\). Give the length of \(\overline{PS}\).`,
    illustration: { src: "/questions/alpha-2022-jan-5.svg", alt: "Right triangle PQR has Q at the lower left, P above Q, and R to the right. S lies on PQ and is joined to R. PR is labeled 10 and QR is labeled 8.", width: 282, height: 219 },
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\sqrt2\)`, String.raw`\(3\sqrt3\)`, "NOTA"], answer: "B",
    solution: String.raw`In the large triangle, \(PR\) is the hypotenuse. The Pythagorean theorem gives \(PQ=\sqrt{10^2-8^2}=6\). The side opposite \(\angle PRQ\) is \(PQ\), so \(\sin(\angle PRQ)=6/10\).

In the smaller right triangle \(SQR\), tangent uses the opposite leg \(SQ\) and the adjacent leg \(QR=8\). Thus \(\frac{SQ}8=\frac6{10}-\frac1{10}=\frac12\), giving \(SQ=4\).

Since \(S\) lies between \(P\) and \(Q\), the remaining segment has length \(PS=PQ-SQ=6-4=2\).`,
  },
  {
    id: 20846, number: 783, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Given \(\sin x=-\frac35\) for \(\pi<x<\frac{3\pi}2\), and \(\cos y=\frac{12}{13}\) for \(0<y<\frac\pi2\), find the value of \(\cos(x-y)\).`,
    choices: [String.raw`\(-\frac{63}{65}\)`, String.raw`\(-\frac{33}{65}\)`, String.raw`\(\frac{33}{65}\)`, String.raw`\(\frac{63}{65}\)`, "NOTA"], answer: "A",
    solution: String.raw`Use the quadrants to choose the signs of the missing ratios. Since \(x\) is in quadrant III, \(\cos x=-\sqrt{1-9/25}=-4/5\). Since \(y\) is in quadrant I, \(\sin y=\sqrt{1-144/169}=5/13\).

The cosine difference formula is \(\cos(x-y)=\cos x\cos y+\sin x\sin y\). Here the cosine product is \((-4/5)(12/13)=-48/65\) and the sine product is \((-3/5)(5/13)=-15/65\). Adding gives \(-63/65\).`,
  },
  {
    id: 20847, number: 784, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Number Theory", difficulty: 1, methods: [],
    question: String.raw`\(\begin{array}{rrrr}&7&a&3\\-&4&8&b\\\hline &c&7&4\end{array}\)

In the subtraction problem above, \(a\), \(b\) and \(c\) are single digits. Give the value of \(a+b+c\).`,
    choices: [String.raw`\(18\)`, String.raw`\(17\)`, String.raw`\(16\)`, String.raw`\(15\)`, "NOTA"], answer: "B",
    solution: String.raw`Start in the ones column. Since \(3-b\) cannot equal \(4\) for a digit \(b\), borrow a ten. Now \(13-b=4\), giving \(b=9\).

The tens digit has been reduced to \(a-1\). Even the largest digit \(a=9\) would give \((a-1)-8=0\), so we must borrow again to get \(7\). This gives \(a-1+10-8=7\), so \(a=6\).

The hundreds column now gives \(c=7-1-4=2\). As a check, \(763-489=274\). The requested sum is \(6+9+2=17\).`,
  },
  {
    id: 20848, number: 785, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Functions", difficulty: 2, methods: ["Absolute Value", "Symmetry"],
    question: String.raw`The graphs of \(y=\lvert x-a\rvert+b\) and \(y=-\lvert x-a\rvert+c\) intersect at the points \((2,1)\) and \((8,1)\). Give the value of \(abc\).`,
    choices: [String.raw`\(-40\)`, String.raw`\(-20\)`, String.raw`\(20\)`, String.raw`\(40\)`, "NOTA"], answer: "A",
    solution: String.raw`The points have the same height on the first graph, so \(\lvert2-a\rvert=\lvert8-a\rvert\). This says that \(a\) is equally far from \(2\) and \(8\), placing it at their midpoint \(a=(2+8)/2=5\).

Both points are \(3\) units horizontally from \(x=5\). In the first equation this gives \(1=3+b\), so \(b=-2\). In the second it gives \(1=-3+c\), so \(c=4\).

Multiplying the three values gives \(abc=5(-2)(4)=-40\).`,
  },
  {
    id: 20849, number: 786, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square", "Tangency", "Distance Formula"],
    question: String.raw`The graph of \(C_1\) has equation \(x^2+y^2-4x+10y+13=0\). The graph of \(C_2\) has equation \((x-14)^2+(y+10)^2=k\). If \(C_1\) and \(C_2\) intersect at exactly one point, give the least possible value of \(k\).`,
    choices: [String.raw`\(4\)`, String.raw`\(9\)`, String.raw`\(16\)`, String.raw`\(81\)`, "NOTA"], answer: "D",
    solution: String.raw`Complete the squares in \(C_1\) by adding \(4\) and \(25\) after moving \(13\) to the right. This gives \((x-2)^2+(y+5)^2=16\), a circle with center \((2,-5)\) and radius \(4\).

The second center is \((14,-10)\), at distance \(\sqrt{12^2+(-5)^2}=13\) from the first. Its radius is \(\sqrt k\).

Starting at the second center, the nearest point of \(C_1\) is \(13-4=9\) units away. A circle of radius \(9\) touches \(C_1\) at exactly that point. Internal tangency would require the larger radius \(13+4=17\), so the least possible \(k\) is \(9^2=81\).`,
  },
  {
    id: 20850, number: 787, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Analytic Geometry", difficulty: 2, methods: [],
    question: String.raw`Consider the graph of \(y=mx+b\) where \(m\) and \(b\) are real numbers and \(mb<0\). The graph cannot contain which point?`,
    choices: [String.raw`\((-2,10)\)`, String.raw`\((10,0)\)`, String.raw`\((-2,-6)\)`, String.raw`\((-10,0)\)`, "NOTA"], answer: "D",
    solution: String.raw`The product \(mb<0\) means \(m\) and \(b\) have opposite signs, and neither is zero. At an \(x\)-intercept, \(0=mx+b\) gives \(x=-b/m\). Since \(b/m\) is negative, this intercept must be positive. Thus \((-10,0)\) is impossible.

To check the other choices, the line \(y=-x+8\) contains \((-2,10)\), and \(y=x-10\) contains \((10,0)\). Finally \(y=x-4\) contains \((-2,-6)\). Each example has slope and intercept of opposite signs.
[[solution-diagram:alpha-2022-jan-10]]`,
  },
  {
    id: 20851, number: 788, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square", "Asymptotes"],
    question: String.raw`Which of the following is an equation of an asymptote of \(4x^2-9y^2-8x-54y-113=0\)?`,
    choices: [String.raw`\(2x-3y=-11\)`, String.raw`\(3x+2y=-3\)`, String.raw`\(2x+3y=-7\)`, String.raw`\(3x-2y=-9\)`, "NOTA"], answer: "C",
    solution: String.raw`Group the terms as \(4(x^2-2x)-9(y^2+6y)=113\). Completing both squares changes the right side to \(113+4-81=36\). This gives \(4(x-1)^2-9(y+3)^2=36\).

To find the asymptotes, set the difference of squares equal to zero. We obtain \(2(x-1)=\pm3(y+3)\). These lines cross at the center \((1,-3)\).

The positive sign gives \(2x-3y=11\), and the negative sign gives \(2x+3y=-7\). Only the second equation appears among the choices.`,
  },
  {
    id: 20852, number: 789, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms"],
    question: String.raw`The graphs of \(f(x)=\log_2(x+1)\) and \(g(x)=2\log_2(x-1)\) intersect at the point \((m,n)\). Give the value of \((m+n)\).`,
    choices: [String.raw`\(5\)`, String.raw`\(4\)`, String.raw`\(3\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "A",
    solution: String.raw`Both logarithm arguments must be positive, so we need \(x>1\). On this domain, use the power rule to rewrite \(2\log_2(x-1)\) as \(\log_2((x-1)^2)\).

At the intersection the logarithms are equal. Since they have the same base, their arguments must agree, giving \(x+1=(x-1)^2\). Expanding and rearranging yields \(x^2-3x=x(x-3)=0\).

The candidate \(0\) is outside the domain, so \(m=3\). Then \(n=\log_2(3+1)=2\), and \(m+n=3+2=5\).`,
  },
  {
    id: 20853, number: 790, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Quadratics", difficulty: 1, methods: ["Discriminant Test"],
    question: String.raw`The roots of the quadratic function \(y=4x^2-kx+1\) are rational and distinct. Which is the least possible positive integer value of \(k\)?`,
    choices: [String.raw`\(6\)`, String.raw`\(5\)`, String.raw`\(4\)`, String.raw`\(3\)`, "NOTA"], answer: "B",
    solution: String.raw`By the quadratic formula the roots are \(\frac{k\pm\sqrt{k^2-16}}8\). To get distinct real roots, \(k^2-16\) must be positive. To get rational roots as well, this integer must be a perfect square.

A positive \(k\) must therefore exceed \(4\). Try the smallest candidate, \(k=5\). Then \(k^2-16=9=3^2\), giving the two rational roots \((5+3)/8=1\) and \((5-3)/8=1/4\). Thus \(5\) works and is minimal.`,
  },
  {
    id: 20854, number: 791, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Statistics", difficulty: 1, methods: [],
    question: String.raw`Mr. Jones made a presentation to an auditorium of visiting teachers. Mr. Jones talked for \(60\) minutes. Of all of the audience, forty percent heard the entire presentation (\(60\) minutes) and ten percent played on their phones and heard nothing. Half of the remainder of the audience heard one-fourth of the talk, and the other half of the remainder of the audience heard three-fourths of the talk. What was the average (mean) number of minutes heard by the audience members?`,
    choices: [String.raw`\(40\)`, String.raw`\(39\)`, String.raw`\(36\)`, String.raw`\(34\)`, "NOTA"], answer: "B",
    solution: String.raw`After the \(40\%\) who heard everything and the \(10\%\) who heard nothing, \(50\%\) of the audience remains. Splitting this group in half gives two groups of \(25\%\) each.

One group heard \(60/4=15\) minutes, and the other heard \(3(60)/4=45\) minutes. Together their average was \((15+45)/2=30\) minutes because the groups were equally large.

Weight each average by the fraction of the whole audience it represents. The result is \(0.40(60)+0.10(0)+0.50(30)\), or \(24+0+15=39\) minutes.`,
  },
  {
    id: 20855, number: 792, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Parametric", difficulty: 2, methods: ["Substitution"],
    question: String.raw`For \(t\ge0\), \(x(t)=4+t^2\) and \(y(t)=t-1\). Which is NOT true of these equations?`,
    choices: [String.raw`The graph has no \(x\)-intercept.`, String.raw`The graph has no \(y\)-intercept.`, "The graph is a function.", String.raw`The range is \([-1,\infty)\).`, "NOTA"], answer: "A",
    solution: String.raw`An \(x\)-intercept occurs when \(y=0\). Setting \(t-1=0\) gives \(t=1\), which is allowed. Then \(x=4+1^2=5\), so the graph has the \(x\)-intercept \((5,0)\). That makes statement A false.

To check the other statements, \(x=4+t^2\ge4\), so there is no \(y\)-intercept. Since \(t\ge0\), the equation for \(x\) gives just one value \(t=\sqrt{x-4}\) for each \(x\ge4\). Hence \(y=\sqrt{x-4}-1\) is a function of \(x\).

As \(t\) runs from \(0\) upward, \(t-1\) takes every value from \(-1\) upward, so the stated range is correct.`,
  },
  {
    id: 20856, number: 793, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Polynomials", difficulty: 1, methods: [],
    question: String.raw`The graph of \(f(x)=ax^4+bx^3+cx^2+dx+n\) shown has roots at \(x=-3\), \(x=0\) and \(x=4\) (a double root). The \(y\)-intercept of \(f(x+1)\) is \(2\). Give the sum of the coefficients of \(f\). That is, what is \(a+b+c+d+n\)?`,
    illustration: { src: "/questions/alpha-2022-jan-16.svg", alt: "An upward-opening quartic crosses the horizontal axis at −3 and 0 and touches it at 4. The graph rises at both ends.", width: 332, height: 216 },
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"], answer: "C",
    solution: String.raw`To add the coefficients of a polynomial, evaluate it at \(1\). All powers of \(1\) are \(1\), so \(f(1)=a+b+c+d+n\).

The \(y\)-intercept of the shifted graph \(y=f(x+1)\) is found by setting \(x=0\). This gives \(f(0+1)=f(1)\), which the problem tells us is \(2\). This is exactly the required sum, so we do not need to recover the coefficients from the roots.`,
  },
  {
    id: 20857, number: 794, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms"],
    question: String.raw`What is the sum of the real values of \(x\) satisfying \(\log_3(x-4)+\log_3(2x-3)=2+\log_3(2)\)? (If there is only one value of \(x\), let that be your answer.)`,
    choices: [String.raw`\(-\frac{55}9\)`, String.raw`\(\frac{11}2\)`, String.raw`\(6\)`, String.raw`\(\frac{13}2\)`, "NOTA"], answer: "C",
    solution: String.raw`First require \(x-4>0\) and \(2x-3>0\). Together these mean \(x>4\). Combine the logarithms on the left using the product rule. On the right, write \(2=\log_3 9\), so the sum there becomes \(\log_3 18\).

Equating the arguments gives \((x-4)(2x-3)=18\). Expanding yields \(2x^2-11x+12=18\), or \(2x^2-11x-6=0\).

The left side factors as \((2x+1)(x-6)\). Of the two candidates \(-1/2\) and \(6\), only \(6\) satisfies \(x>4\). Thus the sum of the valid solutions is \(6\).`,
  },
  {
    id: 20858, number: 795, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Logs and Exponents", difficulty: 1, methods: [],
    question: String.raw`Solve \(\sqrt2\cdot8^{4x+2}=0.25\) over the real numbers.`,
    choices: [String.raw`\(-\frac58\)`, String.raw`\(-\frac98\)`, String.raw`\(-\frac{19}{12}\)`, String.raw`\(-\frac{17}{24}\)`, "NOTA"], answer: "D",
    solution: String.raw`Write each number as a power of \(2\). The square root is \(2^{1/2}\), the base \(8\) is \(2^3\), and \(0.25=1/4=2^{-2}\).

Raising \(2^3\) to the power \(4x+2\) multiplies the exponents. Then multiplying by \(2^{1/2}\) adds \(1/2\) to the exponent. Equality of the powers of \(2\) gives \(\frac12+3(4x+2)=-2\).

Multiply by \(2\) to get \(1+24x+12=-4\). Therefore \(24x=-17\), giving \(x=-17/24\).`,
  },
  {
    id: 20859, number: 796, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`The solutions of \(\sin(2\theta)=\sin\theta\) on \((0,2\pi]\) are \(a,b,c\) and \(d\) with \(a<b<c<d\). Find the value of \(12a+2b+3c+6d\).`,
    choices: [String.raw`\(27\pi\)`, String.raw`\(25\pi\)`, String.raw`\(23\pi\)`, String.raw`\(21\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`Use \(\sin(2\theta)=2\sin\theta\cos\theta\). Subtract \(\sin\theta\) and factor to get \(\sin\theta(2\cos\theta-1)=0\). Factoring preserves the solutions we would lose by dividing by \(\sin\theta\).

The first factor gives \(\pi\) and \(2\pi\), since \(0\) is excluded. The second gives \(\cos\theta=1/2\), which occurs at \(\pi/3\) and \(5\pi/3\).

In increasing order we have \(a=\pi/3\), \(b=\pi\), \(c=5\pi/3\) and \(d=2\pi\). The weighted sum is \(4\pi+2\pi+5\pi+12\pi=23\pi\).`,
  },
  {
    id: 20860, number: 797, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 1, methods: ["Law of Cosines"],
    question: String.raw`\(\triangle RST\) has side lengths \(SR=6\), \(RT=8\) and \(ST=12\). Give the value of \(\cos(\angle T)\).`,
    illustration: { src: "/questions/alpha-2022-jan-20.svg", alt: "Triangle RST has horizontal base ST of length 12. R is above the base, with SR labeled 6 and RT labeled 8.", width: 316, height: 150 },
    choices: [String.raw`\(\frac6{43}\)`, String.raw`\(\frac{31}{43}\)`, String.raw`\(\frac{41}{43}\)`, String.raw`\(\frac{43}{48}\)`, "NOTA"], answer: "D",
    solution: String.raw`The two sides meeting at \(T\) have lengths \(8\) and \(12\). The side opposite \(T\) is \(SR\), of length \(6\). The law of cosines therefore gives \(6^2=8^2+12^2-2(8)(12)\cos T\).

Move the cosine term to one side to obtain \(192\cos T=64+144-36=172\). Divide by \(192\) and reduce by \(4\) to get \(\cos T=172/192=43/48\).`,
  },
  {
    id: 20861, number: 798, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Number Theory", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Let \(S\) equal the least of the real solutions of \(4(x-192)^{2/3}+12=76\). Find the number of positive integer factors of \(S\).`,
    choices: [String.raw`\(8\)`, String.raw`\(7\)`, String.raw`\(6\)`, String.raw`\(0\)`, "NOTA"], answer: "A",
    solution: String.raw`Subtract \(12\) and divide by \(4\) to obtain \((x-192)^{2/3}=16\). Set \(u=\sqrt[3]{x-192}\). Then \(u^2=16\), so \(u\) can be either \(4\) or \(-4\).

Cubing gives \(x-192=64\) or \(x-192=-64\). Both values work because a real cube root can be negative. The lesser solution is \(S=192-64=128\).

Since \(128=2^7\), every positive factor has the form \(2^j\) for some integer \(j\) from \(0\) through \(7\). Including both \(2^0=1\) and \(2^7=128\) gives \(8\) factors.`,
  },
  {
    id: 20862, number: 799, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`For \(f(x)=-2\sin(x)+10\) and \(g(x)=2\cos(x)+10\), which must be true?`,
    choices: [String.raw`\(f\left(x-\frac\pi2\right)=g(x)\)`, String.raw`\(f(x)-g(x)=2\)`, String.raw`\(\lvert f(x)\rvert=\lvert g(x)\rvert-2\)`, String.raw`\(f(\lvert x\rvert)=g(\lvert x\rvert)-2\)`, "NOTA"], answer: "A",
    solution: String.raw`The sine difference formula gives \(\sin(x-\pi/2)=\sin x\cos(\pi/2)-\cos x\sin(\pi/2)\). Since the cosine of \(\pi/2\) is zero and its sine is \(1\), this reduces to \(-\cos x\).

Substituting into \(f\) gives \(f(x-\pi/2)=-2(-\cos x)+10\). This equals \(2\cos x+10=g(x)\) for every real \(x\).

To check the other options, take \(x=\pi/4\). Then \(f(x)=10-\sqrt2\) and \(g(x)=10+\sqrt2\). The difference is \(-2\sqrt2\), ruling out B. Both values and \(x\) are positive, so C and D would each require a difference of \(-2\), also false.`,
  },
  {
    id: 20863, number: 800, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Reflection"],
    question: String.raw`The point \((5,-4)\) is graphed on the \(xy\)-coordinate plane, and then reflected over the line \(y=2x-4\). What are the coordinates of the reflected point?`,
    illustration: { src: "/questions/alpha-2022-jan-23.svg", alt: "A coordinate grid shows (5, −4) below the rising line y = 2x − 4. A parallel line is drawn above it. A cartoon asks “do mathematicians reflect on their graphs?”", width: 425, height: 244 },
    choices: [String.raw`\((-4,1)\)`, String.raw`\((-3,0)\)`, String.raw`\((-1,4)\)`, String.raw`\((-2,3)\)`, "NOTA"], answer: "B",
    solution: String.raw`A point and its reflection are joined by a segment perpendicular to the mirror line. The mirror has slope \(2\), so the perpendicular through \((5,-4)\) has slope \(-1/2\). Its equation is \(y+4=-\frac12(x-5)\), or \(x+2y=-3\).

Find where this perpendicular meets the mirror. Substituting \(y=2x-4\) gives \(x+2(2x-4)=-3\). Thus \(5x=5\), so \(x=1\) and \(y=-2\).

The intersection \((1,-2)\) is the midpoint between the point and its reflection. From \((5,-4)\) we moved \(4\) units left and \(2\) up to reach it. Moving the same way once more gives \((1-4,-2+2)=(-3,0)\).`,
  },
  {
    id: 20864, number: 801, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Conic Sections", difficulty: 3, methods: [],
    question: String.raw`The graph of \(E_1\) has equation \(16(x-8)^2+25y^2=400\) and its left-most focus (the focus with the least \(x\)-coordinate) is at the center of the graph of ellipse \(E_2\). The two graphs have the same range. The minor axis of \(E_2\) has length \(4\) and is parallel to a coordinate axis. What is the domain of \(E_2\)?`,
    choices: [String.raw`\([-2,2]\)`, String.raw`\([-7,3]\)`, String.raw`\([2,6]\)`, String.raw`\([3,7]\)`, "NOTA"], answer: "D",
    solution: String.raw`Divide the equation by \(400\) to get \(\frac{(x-8)^2}{25}+\frac{y^2}{16}=1\). The center of \(E_1\) is \((8,0)\) and its horizontal and vertical semiaxes have lengths \(5\) and \(4\).

The distance from the center to a focus is \(\sqrt{5^2-4^2}=3\). The major axis is horizontal, so the left focus is \((8-3,0)=(5,0)\). This is the center of \(E_2\).

The shared range is \([-4,4]\), giving \(E_2\) a full vertical axis of length \(8\). Since the minor axis has length \(4\), it must be horizontal. Its half-length is \(2\), so the \(x\)-values run from \(5-2\) to \(5+2\). The domain is \([3,7]\).`,
  },
  {
    id: 20865, number: 802, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Trigonometry", difficulty: 3, methods: ["Law of Cosines"],
    question: String.raw`Consider \(\triangle RUS\) with \(T\) on \(\overline{SU}\). \(RT=5\), \(RU=\sqrt{241}\), \(ST=9\) and \(TU=12\). Find the length of \(\overline{SR}\).`,
    illustration: { src: "/questions/alpha-2022-jan-25.svg", alt: "Triangle RUS with S, T and U in that order along the horizontal base. ST is 9, TU is 12, RT is 5 and RU is the square root of 241.", width: 340, height: 149 },
    choices: [String.raw`\(4\sqrt5\)`, String.raw`\(9\)`, String.raw`\(2\sqrt{30}\)`, String.raw`\(2\sqrt{13}\)`, "NOTA"], answer: "D",
    solution: String.raw`Start with triangle \(RTU\), whose three sides are known. Let \(\theta=\angle RTU\). By the law of cosines, \(241=5^2+12^2-2(5)(12)\cos\theta\). Rearranging gives \(\cos\theta=(169-241)/120=-3/5\).

Because \(S,T,U\) are collinear with \(T\) between the endpoints, \(\angle RTS\) is supplementary to \(\theta\). Its cosine is therefore \(-\cos\theta=3/5\).

Now apply the law of cosines in triangle \(RTS\). We get \(SR^2=5^2+9^2-2(5)(9)(3/5)\). This is \(106-54=52\), so \(SR=\sqrt{52}=2\sqrt{13}\).`,
  },
  {
    id: 20866, number: 803, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Systems of Equations", difficulty: 2, methods: [],
    question: String.raw`Abby and Bill are cyclists, starting at two points \(k\) miles apart. They would meet in \(8\) hours if they traveled in the same direction. If they traveled in opposite directions (cycling directly toward each other), they would meet in \(5\) hours. What is the ratio of their speeds (greatest mph to least mph)?`,
    choices: [String.raw`\(13:3\)`, String.raw`\(4:1\)`, String.raw`\(11:3\)`, String.raw`\(20:13\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(a\) be the faster speed and \(b\) the slower. When they travel in the same direction, the faster cyclist gains \(a-b\) miles each hour. Closing a gap of \(k\) miles in \(8\) hours means \(a-b=k/8\).

When they ride toward each other, both speeds help close the gap. Now \(a+b=k/5\). Express the two equations with denominator \(40\) to get \(a-b=5k/40\) and \(a+b=8k/40\).

Adding gives \(2a=13k/40\). Subtracting the first from the second gives \(2b=3k/40\). Dividing these equations cancels the common factors and gives \(a:b=13:3\).
[[solution-diagram:alpha-2022-jan-26]]`,
  },
  {
    id: 20867, number: 804, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 1, methods: ["Inverse Functions"],
    question: String.raw`Find \(\tan^{-1}(\sqrt3)-\cos^{-1}\left(-\frac12\right)\), given that both terms use arc-functions with the traditional restricted range.`,
    choices: [String.raw`\(\frac{2\pi}3\)`, String.raw`\(0\)`, String.raw`\(-\frac\pi3\)`, String.raw`\(-\frac{5\pi}6\)`, "NOTA"], answer: "C",
    solution: String.raw`The principal range of arctangent is \((-\pi/2,\pi/2)\). The angle in this interval with tangent \(\sqrt3\) is \(\pi/3\).

Arccosine takes values in \([0,\pi]\). The cosine is negative, so the angle lies in quadrant II. The reference angle for a cosine of magnitude \(1/2\) is \(\pi/3\), giving \(\pi-\pi/3=2\pi/3\).

Subtracting in the given order gives \(\pi/3-2\pi/3=-\pi/3\).`,
  },
  {
    id: 20868, number: 805, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Polynomial Equations", difficulty: 2, methods: [],
    question: String.raw`\(f(x)=x(x^2-16x+64)-7(8-x)\) has roots \(a\), \(b\) and \(c\), for \(a\le b\le c\). Give the value of \(a+2b+3c\).`,
    choices: [String.raw`\(39\)`, String.raw`\(37\)`, String.raw`\(28\)`, String.raw`\(14\)`, "NOTA"], answer: "A",
    solution: String.raw`Recognize \(x^2-16x+64\) as \((x-8)^2\). Also, \(-7(8-x)=7(x-8)\), so both terms share a factor of \(x-8\).

Factoring it out gives \(f(x)=(x-8)(x^2-8x+7)\). The numbers \(1\) and \(7\) add to \(8\) and multiply to \(7\), so the quadratic factors as \((x-1)(x-7)\).

The roots in increasing order are \(a=1\), \(b=7\) and \(c=8\). The requested sum is \(1+2(7)+3(8)=39\).`,
  },
  {
    id: 20869, number: 806, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`The logarithm, base \(3\), of \(81\left(\sqrt[3]9\right)\left(\sqrt[4]{27}\right)\) is what?`,
    choices: [String.raw`\(\frac{53}{12}\)`, String.raw`\(\frac{65}{12}\)`, String.raw`\(\frac{63}8\)`, String.raw`\(15\)`, "NOTA"], answer: "B",
    solution: String.raw`Express each factor as a power of the logarithm's base. We have \(81=3^4\), \(\sqrt[3]9=(3^2)^{1/3}=3^{2/3}\) and \(\sqrt[4]{27}=(3^3)^{1/4}=3^{3/4}\).

Multiplying powers of \(3\) adds the exponents, and the base-\(3\) logarithm returns that total exponent. With common denominator \(12\), it is \(4+\frac23+\frac34=\frac{48+8+9}{12}=\frac{65}{12}\).`,
  },
  {
    id: 20870, number: 807, division: "Alpha",
    source: { competition: "2022 January Regional", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Logarithms"],
    question: String.raw`\(f(x)=12e^{x-1}\) has inverse function \(g(x)=f^{-1}(x)=\ln(x+a)-\ln b+c\). \(a\), \(b\) and \(c\) are non-negative integers. Give the value of \(a+b+c\).`,
    choices: [String.raw`\(15\)`, String.raw`\(14\)`, String.raw`\(13\)`, String.raw`\(12\)`, "NOTA"], answer: "C",
    solution: String.raw`To find the inverse, interchange input and output to get \(x=12e^{y-1}\). Divide by \(12\) and take the natural logarithm. For \(x>0\), this gives \(\ln(x/12)=y-1\).

Adding \(1\) and using the logarithm quotient rule yields \(y=\ln x-\ln12+1\). This matches the given form with \(a=0\), \(b=12\) and \(c=1\).

To see why these integers are unique, first note that \(b>0\) because of \(\ln b\). As \(x\) approaches zero from the right, the inverse tends to \(-\infty\). If \(a>0\), then \(\ln(x+a)\) would instead have a finite limit, so \(a=0\).

The constant terms must therefore satisfy \(-\ln b+c=-\ln12+1\), giving \(b=12e^{c-1}\). If \(c-1\) were a nonzero integer, \(e\) raised to the positive power \(\lvert c-1\rvert\) would equal the rational number \(b/12\) or \(12/b\). This is impossible because \(e\) is transcendental, meaning it satisfies no nonzero polynomial equation with integer coefficients. Thus \(c=1\) and \(b=12\). The sum is \(0+12+1=13\).`,
  },
];
