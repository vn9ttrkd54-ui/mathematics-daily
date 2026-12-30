import type { Question } from "@/types/question";

export const alphaBuchholz2023Questions: Question[] = [
  {
    id: 21081, number: 1018, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Number Theory", difficulty: 1, methods: [],
    question: String.raw`Find the smallest prime greater than \(20\cdot23+20+23\).`,
    choices: [String.raw`\(503\)`, String.raw`\(507\)`, String.raw`\(509\)`, String.raw`\(521\)`, "NOTA"], answer: "C",
    solution: String.raw`The expression equals \(460+20+23=503\), so start at \(504\). Skip the even numbers \(504\), \(506\), and \(508\). The two intervening odd numbers are composite since \(505=5\cdot101\) and \(507=3\cdot169\).

To test \(509\), we only need prime divisors up to \(\sqrt{509}\). A composite number must have a factor at most its square root, and \(23^2=529>509\).

The last digit rules out \(2\) and \(5\), and the digit sum \(14\) rules out \(3\). Dividing by \(7,11,13,17,19\) gives remainders \(5,3,2,16,15\), respectively. Thus \(509\) is prime and is the first prime after \(503\).`,
  },
  {
    id: 21082, number: 1019, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Vectors", difficulty: 2, methods: ["Dot Product", "Cross Product"],
    question: String.raw`Let \(u=\langle1,2,4\rangle\), \(v=\langle-1,3,-2\rangle\). Compute \(u\cdot v+\lVert u\times v\rVert^2\).`,
    choices: [String.raw`\(90\)`, String.raw`\(122\)`, String.raw`\(282\)`, String.raw`\(314\)`, "NOTA"], answer: "C",
    solution: String.raw`Multiply corresponding components and add to get \(u\cdot v=-1+6-8=-3\).

For \(u\times v\), use the other two coordinates in cyclic order for each component. The first component is \(2(-2)-4(3)=-16\). The second is \(4(-1)-1(-2)=-2\), and the third is \(1(3)-2(-1)=5\).

The squared length is the sum of the squares, so \(\lVert u\times v\rVert^2=256+4+25=285\). Adding the dot product gives \(-3+285=282\).`,
  },
  {
    id: 21083, number: 1020, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Vectors", difficulty: 2, methods: ["Planes", "Cross Product"],
    question: String.raw`Let \(P\) be the plane containing the point \((0,3,2)\) and parallel to \(u=\langle1,2,4\rangle\) and \(v=\langle-1,3,-2\rangle\). If \(P\) can be written as \(Ax+By+Cz=D\), compute \(\frac{A+B+C}{D}\).`,
    choices: [String.raw`\(-\frac{23}{16}\)`, String.raw`\(\frac{23}{16}\)`, String.raw`\(\frac{17}{8}\)`, String.raw`\(\frac{13}{4}\)`, "NOTA"], answer: "E",
    solution: String.raw`A normal vector \(\langle A,B,C\rangle\) must be perpendicular to both directions in the plane. Their cross product gives such a vector. Its components are \(2(-2)-4(3)=-16\), \(4(-1)-1(-2)=-2\), and \(1(3)-2(-1)=5\).

The plane therefore has equation \(-16x-2y+5z=D\). Substituting \((0,3,2)\) gives \(D=-6+10=4\).

Multiplying the entire equation by a nonzero constant would scale the numerator and denominator equally. The ratio is \(\frac{-16-2+5}{4}=-\frac{13}{4}\). Choice D has the opposite sign, and none of the other choices matches.`,
  },
  {
    id: 21084, number: 1021, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Algebra", difficulty: 1, methods: ["Substitution"],
    question: String.raw`If \(20\%\) of \((a+20)\) is \(b\) and \(10\%\) of \((b+10)\) is \(c\), then \(x\%\) of \((a+y)\) is \(c\) regardless of the value of \(a\), where \(x,y\) are constants. Find \(x+y\).`,
    choices: [String.raw`\(72\)`, String.raw`\(90\)`, String.raw`\(120\)`, String.raw`\(4998.6\)`, "NOTA"], answer: "A",
    solution: String.raw`Convert the percentages to fractions. We have \(b=\frac{a+20}{5}\) and \(c=\frac{b+10}{10}\).

Substitute for \(b\). Adding \(10\) to \(\frac{a+20}{5}\) gives \(\frac{a+70}{5}\), so dividing by \(10\) gives \(c=\frac{a+70}{50}\).

In \(c=\frac{x}{100}(a+y)\), the coefficient of \(a\) must be \(\frac1{50}\) for every \(a\). Thus \(x=2\), and the constant term then forces \(y=70\). The sum is \(2+70=72\).`,
  },
  {
    id: 21085, number: 1022, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Modular Arithmetic"],
    question: String.raw`Evaluate \(i^{3^2}+i^{4^3}+i^{5^4}+i^{6^5}+i^{7^6}\).`,
    choices: [String.raw`\(i\)`, String.raw`\(3i\)`, String.raw`\(i+2\)`, String.raw`\(3i+2\)`, "NOTA"], answer: "D",
    solution: String.raw`Since \(i^4=1\), the remainder of each exponent upon division by \(4\) determines the power of \(i\).

Both \(4^3\) and \(6^5\) are divisible by \(4\), since each contains at least two factors of \(2\). For the odd bases, \(3\) and \(7\) are congruent to \(-1\) modulo \(4\), while \(5\) is congruent to \(1\). Their exponents \(2,4,6\) are even, so \(3^2\), \(5^4\), and \(7^6\) all have remainder \(1\).

The five terms therefore add to \(i+1+i+1+i=3i+2\).`,
  },
  {
    id: 21086, number: 1023, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Geometry", difficulty: 3, methods: ["Pythagorean Theorem"],
    question: String.raw`There are two triangles \(ABC\) such that \(AB=8\), \(BC=6\), \(\cos\angle A=\frac34\). The difference of the areas of the two triangles can be written as \(p\sqrt q\) where \(p\) and \(q\) are positive integers and \(q\) is not divisible by the square of any prime. Compute \(p+q\).`,
    choices: [String.raw`\(18\)`, String.raw`\(19\)`, String.raw`\(20\)`, String.raw`\(21\)`, "NOTA"], answer: "A",
    solution: String.raw`Fix \(A\) and \(B\) and drop the perpendicular \(BH\) to the ray \(AC\). The two possible locations of the third vertex are \(C\) and \(C'\), each \(6\) units from \(B\). The area between the two triangles is the area of \(\triangle CBC'\).

In right triangle \(ABH\), \(AH=8\cos A=6\). Since \(\sin A=\sqrt{1-(3/4)^2}=\sqrt7/4\), the common height is \(BH=8\sin A=2\sqrt7\).

The Pythagorean theorem gives \(CH^2=6^2-(2\sqrt7)^2\), or \(CH^2=36-28=8\). Thus \(CH=HC'=2\sqrt2\). As \(AH>CH\), both points lie on the ray, one on each side of \(H\).

The base \(CC'\) measures \(4\sqrt2\), so the area difference is \(\frac12(4\sqrt2)(2\sqrt7)=4\sqrt{14}\). Since \(14=2\cdot7\) is squarefree, \(p+q=4+14=18\).
[[solution-diagram:alpha-2023-buchholz-6]]`,
  },
  {
    id: 21087, number: 1024, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Given \(x=\arccos\left(-\frac35\right)\), \(y=\arctan\left(\frac{12}{5}\right)\), compute \(\csc\left(\frac{2023\pi}{2}+x-y\right)\).`,
    choices: [String.raw`\(-\frac{65}{33}\)`, String.raw`\(-\frac{65}{63}\)`, String.raw`\(\frac{65}{63}\)`, String.raw`\(\frac{65}{33}\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(2023=4\cdot505+3\), we can discard \(505\) full turns and use \(3\pi/2\) for the initial angle. The identity \(\sin(3\pi/2+t)=-\cos t\) turns the expression into \(-\sec(x-y)\).

The principal arccosine puts \(x\) in quadrant II, so \(\cos x=-3/5\) and \(\sin x=4/5\). The principal arctangent puts \(y\) in quadrant I. A right triangle with legs \(12\) and \(5\) has hypotenuse \(13\), giving \(\sin y=12/13\) and \(\cos y=5/13\).

The cosine difference identity expresses \(\cos(x-y)\) as \(\cos x\cos y+\sin x\sin y\). Substitution gives \(\frac{-3(5)+4(12)}{65}=\frac{33}{65}\). Taking the negative reciprocal gives \(-\frac{65}{33}\).`,
  },
  {
    id: 21088, number: 1025, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Limits", difficulty: 2, methods: ["Difference of Squares", "Trigonometric Identities"],
    question: String.raw`Find \(\displaystyle\lim_{x\to\pi/4}\frac{\sin^2(x)-\cos^2(x)}{1-\tan(x)}\).`,
    choices: [String.raw`\(-2\)`, String.raw`\(-\sqrt2\)`, String.raw`\(-1\)`, String.raw`\(-\frac{\sqrt2}{2}\)`, "NOTA"], answer: "C",
    solution: String.raw`At \(x=\pi/4\) both numerator and denominator vanish. Factor the numerator as \((\sin x-\cos x)(\sin x+\cos x)\) and write the denominator as \(\frac{\cos x-\sin x}{\cos x}\).

The first factor of the numerator is the negative of \(\cos x-\sin x\). For \(x\) close to but different from \(\pi/4\), we can cancel these factors, leaving \(-\cos x(\sin x+\cos x)\).

The simplified expression is continuous at \(\pi/4\). Both sine and cosine there equal \(\sqrt2/2\), so the limit is \(-\frac{\sqrt2}{2}\cdot\sqrt2=-1\).`,
  },
  {
    id: 21089, number: 1026, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Absolute Value"],
    question: String.raw`An enclosed region is bordered by \(x=-1\), \(x=2\), \(y=0\), and \(y=3-\sqrt{x^2-2x+1}\). Find the area of the region.`,
    choices: [String.raw`\(\frac92\)`, String.raw`\(\frac{13}{2}\)`, String.raw`\(\frac{17}{2}\)`, String.raw`\(\frac{21}{2}\)`, "NOTA"], answer: "B",
    solution: String.raw`The radicand is \((x-1)^2\), so its nonnegative square root is \(\lvert x-1\rvert\). The graph of \(y=3-\lvert x-1\rvert\) rises along \(y=x+2\) up to \(x=1\) and then falls along \(y=4-x\).

The heights at \(x=-1,1,2\) are \(1,3,2\), respectively. Split the region at its peak, \(x=1\), to form two trapezoids with vertical parallel sides.

Multiply the average of the parallel side lengths by the horizontal width in each piece. From \(-1\) to \(1\) the area is \(\frac{1+3}{2}\cdot2=4\). From \(1\) to \(2\) it is \(\frac{3+2}{2}\cdot1=\frac52\). The sum is \(\frac{13}{2}\).
[[solution-diagram:alpha-2023-buchholz-9]]`,
  },
  {
    id: 21090, number: 1027, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Polynomials", difficulty: 2, methods: [],
    question: String.raw`Given that the polynomial \(f(x)=x^4+8x^3+6x^2+ax+b\) has two double roots, compute \(a+b\).`,
    choices: [String.raw`\(-15\)`, String.raw`\(-5\)`, String.raw`\(25\)`, String.raw`\(45\)`, "NOTA"], answer: "A",
    solution: String.raw`If the double roots are \(r\) and \(s\), the monic polynomial factors as \((x-r)^2(x-s)^2\). Thus we can write \(f(x)=(x^2+cx+d)^2\).

The cubic term is \(2cx^3\), so \(2c=8\) and \(c=4\). The quadratic coefficient is \(c^2+2d\), giving \(16+2d=6\) and \(d=-5\).

The remaining terms of the square are \(2cdx+d^2\). Hence \(a=2(4)(-5)=-40\) and \(b=(-5)^2=25\). Their sum is \(-15\).`,
  },
  {
    id: 21091, number: 1028, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`Find the period of \(\sin\left(\frac{x}{4}\right)+\cos\left(\frac{x}{6}\right)+\tan\left(\frac{x}{8}\right)\).`,
    choices: [String.raw`\(12\pi\)`, String.raw`\(18\pi\)`, String.raw`\(24\pi\)`, String.raw`\(48\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`Sine and cosine repeat after an increase of \(2\pi\) in their arguments, while tangent repeats after \(\pi\). The individual periods in \(x\) are therefore \(8\pi\), \(12\pi\), and \(8\pi\). Their least common multiple is \(24\pi\), so this is a period of the sum.

To see why the sum cannot repeat sooner, consider where tangent is undefined. Those points are \(x=4\pi+8k\pi\) for integers \(k\). The other terms are bounded, so the sum still has a vertical asymptote at each of these points. Any period must shift them onto one another and hence be a multiple of \(8\pi\).

Such a shift already repeats the sine and tangent terms. To repeat the sum it must also repeat the cosine term, requiring a multiple of \(12\pi\). The least positive shift meeting both conditions is \(24\pi\).`,
  },
  {
    id: 21092, number: 1029, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant"],
    question: String.raw`Evaluate \(\begin{vmatrix}1&2&3&4\\2&0&2&3\\0&1&2&3\\1&0&0&1\end{vmatrix}\).`,
    choices: [String.raw`\(-6\)`, String.raw`\(-5\)`, String.raw`\(-4\)`, String.raw`\(-3\)`, "NOTA"], answer: "B",
    solution: String.raw`Subtract the first column from the last. Adding a multiple of one column to another leaves the determinant unchanged. The new last column is \((3,1,3,0)^{\mathsf T}\), making the bottom row \((1,0,0,0)\).

Expand along that row. The entry \(1\) in position \((4,1)\) has cofactor sign \((-1)^{4+1}=-1\). Deleting its row and column leaves \(-\begin{vmatrix}2&3&3\\0&2&1\\1&2&3\end{vmatrix}\).

Expand the smaller determinant along the first row. Its three contributions are \(2(6-2)=8\), \(-3(0-1)=3\), and \(3(0-2)=-6\). They sum to \(5\). Applying the outer minus sign gives \(-5\).`,
  },
  {
    id: 21093, number: 1030, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Combinatorics", difficulty: 2, methods: [],
    question: String.raw`How many ordered triples \((x,y,z)\) of nonnegative integers satisfy \(x+y+z\le5\)?`,
    choices: [String.raw`\(21\)`, String.raw`\(35\)`, String.raw`\(42\)`, String.raw`\(56\)`, "NOTA"], answer: "D",
    solution: String.raw`Introduce the unused amount \(w=5-x-y-z\). It is a nonnegative integer, and each allowed triple determines exactly one \(w\). Conversely, any nonnegative integer solution of \(x+y+z+w=5\) gives an allowed triple.

Use stars and bars to distribute five identical stars among the four variables. Three dividers separate the groups, and adjacent dividers allow groups of size zero.

Of the eight positions for the five stars and three dividers, choose three for the dividers. This gives \(\binom83=\frac{8\cdot7\cdot6}{3\cdot2\cdot1}=56\) triples.`,
  },
  {
    id: 21094, number: 1031, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Algebra", difficulty: 1, methods: [],
    question: String.raw`For how many integers \(x\) with \(|x|\le10\) is \(\sqrt{\begin{gathered}(9^x-9^9)(7^x-7^7)\\ {}\cdots(3^x-3^3)(1^x-1^1)\end{gathered}}\) real?`,
    choices: [String.raw`\(6\)`, String.raw`\(7\)`, String.raw`\(17\)`, String.raw`\(18\)`, "NOTA"], answer: "E",
    solution: String.raw`Check the last factor before considering the signs of the others. Every integer power of \(1\) is \(1\), including the zero and negative powers. Hence \(1^x-1^1=0\) for every allowed \(x\).

All the other factors are finite because the bases are positive. The entire product is zero, and \(\sqrt0=0\) is real. The integers from \(-10\) through \(10\) inclusive give \(10+1+10=21\) values, which is absent from the choices.`,
  },
  {
    id: 21095, number: 1032, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Matrices", difficulty: 3, methods: ["Eigenvalues", "Determinant"],
    question: String.raw`Find the sum of the eigenvalues of the matrix \(M=\begin{bmatrix}4&1\\2&3\end{bmatrix}^3\).`,
    choices: [String.raw`\(125\)`, String.raw`\(126\)`, String.raw`\(133\)`, String.raw`\(149\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(A=\begin{bmatrix}4&1\\2&3\end{bmatrix}\), so \(M=A^3\). The eigenvalues of \(A\) solve \(\det(A-\lambda I)=0\), or \((4-\lambda)(3-\lambda)-2=0\). This factors as \((\lambda-2)(\lambda-5)=0\).

If \(Av=\lambda v\) for a nonzero vector \(v\), applying \(A\) twice more gives \(A^3v=\lambda^3v\). The two distinct eigenvalues \(2\) and \(5\) therefore give both eigenvalues of \(M\), namely \(8\) and \(125\). Their sum is \(133\).

Alternatively, multiplying out gives \(M=\begin{bmatrix}86&39\\78&47\end{bmatrix}\). The sum of the eigenvalues equals the trace, which is \(86+47=133\).`,
  },
  {
    id: 21096, number: 1033, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Inequalities", difficulty: 3, methods: ["Absolute Value"],
    question: String.raw`Which of the following inequalities defines the region with the largest area in the first quadrant?

I. \(x^2+y^2\le4^2\)

II. \(x+y\le4\)

III. \(\sqrt x+\sqrt y\le\sqrt4\)

IV. \([x]+[y]\le4\), where \([x]\) is the greatest integer less than \(x\)

V. \(|x+y|+|x-y|\le4\cdot\frac32\)`,
    choices: ["I", "II", "III", "IV", "NOTA"], answer: "D",
    solution: String.raw`I. A quarter of a disk of radius \(4\) has area \(\pi(4^2)/4=4\pi\).

II. The intercepts are \((4,0)\) and \((0,4)\). The right triangle has area \(\frac12(4)(4)=8\).

III. Both sides are nonnegative, so squaring gives \(x+y+2\sqrt{xy}\le4\). Every such point satisfies \(x+y\le4\), so the area is at most \(8\).

IV. In the strip \(0<x\le1\), we have \([x]=0\), so \([y]\le4\) allows \(0<y\le5\). In the next strip, \(1<x\le2\), the height falls to \(4\). Continuing gives five strips of width \(1\) and heights \(5,4,3,2,1\). Their total area is \(15\). Including or excluding boundary lines does not affect area.

V. If \(x\ge y\), the left side is \(2x\), and if \(y\ge x\), it is \(2y\). Thus \(2\max(x,y)\le6\), a square of side \(3\) and area \(9\).

Since \(4\pi\) is about \(12.57\), the largest area is \(15\), from IV.`,
  },
  {
    id: 21097, number: 1034, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Polar", difficulty: 3, methods: ["Point-to-Line Distance Formula", "Trigonometric Identities"],
    question: String.raw`What is the shortest distance between the point \((1,0)\) and the graph of \(r=\csc\left(\theta-\frac{\pi}{6}\right)\)?`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac{2-\sqrt3}{2}\)`, String.raw`\(\frac{\sqrt3}{2}\)`, String.raw`\(\frac32\)`, "NOTA"], answer: "D",
    solution: String.raw`Multiply by the sine to obtain \(r\sin(\theta-\pi/6)=1\). The sine difference formula gives \(\frac{\sqrt3}{2}r\sin\theta-\frac12r\cos\theta=1\).

Substitute \(x=r\cos\theta\) and \(y=r\sin\theta\) and multiply by \(2\). The graph is the line \(-x+\sqrt3\,y-2=0\).

The perpendicular distance to \(Ax+By+C=0\) is the absolute value of the left side at the given point divided by the length of the normal vector \(\langle A,B\rangle\). Here this is \(\frac{|-1+0-2|}{\sqrt{1+3}}=\frac32\).

Geometrically, the line is \(y=1\) rotated counterclockwise by \(\pi/6\). It crosses the horizontal axis at \((-2,0)\), so the same distance is \((1-(-2))\sin(\pi/6)=3/2\).`,
  },
  {
    id: 21098, number: 1035, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Limits", difficulty: 2, methods: [],
    question: String.raw`The numbers \(a,b,c\) are chosen randomly and independently from the pool \(\{1,2,3,\ldots,n\}\). Let \(f(n)\) be the number of ordered triples \((a,b,c)\) such that at least two of \(a,b,c\) are equal. Compute \(\displaystyle\lim_{n\to\infty}\frac{f(n)}{n^2}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(\infty\)`, "NOTA"], answer: "C",
    solution: String.raw`Use complementary counting. There are \(n^3\) ordered triples in all, since each position has \(n\) choices. To make the entries all distinct, choose \(a\) in \(n\) ways, \(b\) in \(n-1\) ways, and \(c\) in \(n-2\) ways.

Subtracting these triples counts each triple with a repetition exactly once, including those with all three entries equal. Thus \(f(n)=n^3-n(n-1)(n-2)\).

The product expands to \(n^3-3n^2+2n\), leaving \(f(n)=3n^2-2n\). Dividing by \(n^2\) gives \(3-2/n\), whose limit is \(3\).`,
  },
  {
    id: 21099, number: 1036, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Trigonometry", difficulty: 2, methods: ["Substitution", "Double-Angle Identity"],
    question: String.raw`Often, when solving a trigonometric equation, calculators use the substitution \(t=\tan\left(\frac{x}{2}\right)\) to transform the equation. When doing so, what is \(\sin(x)+2\cos(x)\) in terms of \(t\)?`,
    choices: [String.raw`\(\frac{-2t^2+2+2t^{1/2}}{t^2+1}\)`, String.raw`\(\frac{-2t^2+2}{t^2+1}\)`, String.raw`\(\frac{-2t+2}{t+1}\)`, String.raw`\(\frac{-2t}{t+1}\)`, "NOTA"], answer: "E",
    solution: String.raw`Write \(u=x/2\). Wherever \(t=\tan u\) is defined, \(\sin u=t\cos u\) and \(1+t^2=\sec^2u\). Thus \(\cos^2u=1/(1+t^2)\).

Use the double-angle identities. We have \(\sin x=2\sin u\cos u=2t\cos^2u\), giving \(\sin x=\frac{2t}{1+t^2}\). Also \(\cos x=2\cos^2u-1=\frac{1-t^2}{1+t^2}\).

Combining the fractions gives \(\sin x+2\cos x=\frac{2+2t-2t^2}{1+t^2}\). Choice A uses \(2t^{1/2}\) in place of \(2t\), while B omits that term. At \(t=1\) the result is \(1\), whereas C and D give \(0\) and \(-1\). None matches.`,
  },
  {
    id: 21100, number: 1037, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Combinatorics", difficulty: 1, methods: [],
    question: String.raw`Erick, standing at the origin, is trying to send a letter to his lover at the point \((5,3)\). However, he must go through \((2,1)\) to pick up a flower. How many paths can Erick take, given he can only go to the right one unit or up one unit at a time?`,
    choices: [String.raw`\(26\)`, String.raw`\(28\)`, String.raw`\(30\)`, String.raw`\(32\)`, "NOTA"], answer: "C",
    solution: String.raw`Split the path at the flower. To reach \((2,1)\) from \((0,0)\), Erick must take two steps right and one step up. Choosing the position of the up step among three steps gives \(\binom31=3\) paths.

From \((2,1)\) to \((5,3)\) he needs three more steps right and two up. Choosing the two up steps among five positions gives \(\binom52=10\) paths.

Every first part can be followed by every second part, and each complete path has a unique split at \((2,1)\). Multiplying gives \(3\cdot10=30\) paths.`,
  },
  {
    id: 21101, number: 1038, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Combinatorics", difficulty: 2, methods: ["Multinomial Theorem"],
    question: String.raw`Erick has to come back from \((5,3)\) to \((2,1)\) to return a flower. After practice, Erick learned how to walk diagonally down and to the left. Given he can only go left one unit, down one unit, or diagonally down and to the left one unit at a time, how many paths can Erick take? For clarification, when he goes one unit diagonally, he goes one unit to the left and one unit down. \((5,3)\to(4,2)\) is an example.`,
    choices: [String.raw`\(25\)`, String.raw`\(27\)`, String.raw`\(30\)`, String.raw`\(33\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(a,b,c\) count left, down, and diagonal steps, respectively. Erick must move \(3\) units left and \(2\) units down. A diagonal step contributes to both totals, so \(a+c=3\) and \(b+c=2\). Thus \(c\) can only be \(0\), \(1\), or \(2\).

With no diagonals, order three left steps and two down steps in \(\frac{5!}{3!2!}=10\) ways.

With one diagonal, two left steps and one down step remain. Among these four steps only the left steps repeat, giving \(\frac{4!}{2!}=12\) orders.

With two diagonals, only one left step remains. It can go before, between, or after the diagonals, giving \(3\) orders. Adding the disjoint cases gives \(10+12+3=25\) paths.`,
  },
  {
    id: 21102, number: 1039, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Polynomials", difficulty: 2, methods: ["Modular Arithmetic", "Roots of Unity"],
    question: String.raw`Find the remainder when \(x^{2023}+x^{202}+x^3+x^{20}\) is divided by \(x^2+x+1\).`,
    choices: [String.raw`\(x\)`, String.raw`\(x+1\)`, String.raw`\(x^2\)`, String.raw`\(x^2+1\)`, "NOTA"], answer: "A",
    solution: String.raw`The factorization \(x^3-1=(x-1)(x^2+x+1)\) tells us that \(x^3\) and \(1\) have the same remainder. We can remove any factor of \(x^3\) from a power of \(x\) without changing its remainder.

Dividing \(2023,202,3,20\) by \(3\) gives remainders \(1,1,0,2\), respectively. The polynomial therefore reduces to \(x+x+1+x^2\). Subtract one copy of \(x^2+x+1\) to leave \(x\), whose degree is less than \(2\).

Alternatively, let \(\omega\) be a nonreal cube root of unity. Both \(\omega\) and \(\omega^2\) are roots of the divisor. Using \(\omega^3=1\) gives the value \(\omega\) for the dividend at \(\omega\) and \(\omega^2\) at \(\omega^2\). The linear remainder must agree with \(x\) at these two distinct points, so it equals \(x\).`,
  },
  {
    id: 21103, number: 1040, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Complex Numbers", difficulty: 4, methods: ["Roots of Unity"],
    question: String.raw`The roots of the equation \(x^3-3x^2+3x-5=0\) form a triangle in the Argand plane. The area of this triangle is \(2^p3^q\) where \(p,q\) are rational. If \(p^2+q^2=\frac{r}{s}\) in simplest form, compute \(r+s\).`,
    choices: [String.raw`\(109\)`, String.raw`\(133\)`, String.raw`\(181\)`, String.raw`\(225\)`, "NOTA"], answer: "B",
    solution: String.raw`Rewrite the equation as \(x^3-3x^2+3x-1=4\), or \((x-1)^3=4\). The three cube roots of \(4\) have modulus \(R=\sqrt[3]4\) and arguments \(0\), \(2\pi/3\), and \(4\pi/3\). Adding \(1\) shifts the center to \((1,0)\) without changing the distances.

Equal central angles of \(120^\circ\) give an equilateral triangle. Bisecting one central angle gives a right triangle with hypotenuse \(R\) and opposite leg half a side. The side length is therefore \(2R\sin60^\circ=R\sqrt3\).

An equilateral triangle of side \(d\) has altitude \(d\sqrt3/2\), so its area is \(d^2\sqrt3/4\). With \(d=R\sqrt3\) the area is \(3\sqrt3\,R^2/4\).

Since \(R^2=2^{4/3}\), the area is \(2^{-2/3}3^{3/2}\). Thus \(p=-2/3\) and \(q=3/2\). Their squares sum to \(\frac49+\frac94=\frac{97}{36}\), giving \(r+s=97+36=133\).`,
  },
  {
    id: 21104, number: 1041, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Probability", difficulty: 3, methods: ["Symmetry"],
    question: String.raw`A \(10\)-sided die numbered \(1\) through \(10\) has the property that the probability of getting a number is proportional to the number. Given Edward and Jake each roll the die independently, the probability that Edward's number is greater than or equal to Jake's is equal to \(\frac pq\) in simplest form. Compute \(p+q\).`,
    choices: [String.raw`\(79\)`, String.raw`\(86\)`, String.raw`\(103\)`, String.raw`\(117\)`, "NOTA"], answer: "B",
    solution: String.raw`The weights sum to \(1+2+\cdots+10=55\), so a roll shows \(k\) with probability \(k/55\). By independence, the probability that both roll \(k\) is \((k/55)^2\).

Let \(T\) be the probability of a tie. Sum over all ten possible common values to get \(T=\frac{1^2+2^2+\cdots+10^2}{55^2}\). The numerator is \(\frac{10\cdot11\cdot21}{6}=385\), so \(T=7/55\).

The players have identical distributions. Interchanging their names pairs each Edward win with an equally likely Jake win, so Edward wins outright with probability \((1-T)/2\). Including all ties gives \(\frac{1+T}{2}=\frac{31}{55}\). The fraction is reduced, and \(p+q=31+55=86\).`,
  },
  {
    id: 21105, number: 1042, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Functions", difficulty: 3, methods: ["Substitution", "AM-GM", "Symmetry"],
    question: String.raw`The range of the function \(\frac{2x^2+21x+70}{x+4}\) is \((-\infty,a]\cup[b,\infty)\). Find \(a+b\).`,
    choices: [String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(14\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(u=x+4\), so \(x=u-4\) and \(u\ne0\). Substitution turns the numerator into \(2u^2+5u+18\). Dividing by \(u\) gives \(g(u)=5+2u+\frac{18}{u}\).

For \(u>0\), the two variable terms are positive. By AM-GM, \(2u+\frac{18}{u}\ge2\sqrt{2u\cdot18/u}=12\). Equality holds when \(2u=18/u\), giving \(u=3\). The minimum on this branch is \(5+12=17\).

Replacing \(u\) by \(-u\) negates both variable terms, so \(g(-u)=10-g(u)\). The maximum on the negative branch is therefore \(10-17=-7\), attained at \(u=-3\).

The function is continuous on each branch and unbounded as \(u\) approaches \(0\) from either side. Thus \(a=-7\), \(b=17\), and \(a+b=10\).`,
  },
  {
    id: 21106, number: 1043, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Polynomial Equations", difficulty: 3, methods: ["Vieta's Formulas"],
    question: String.raw`Given the equation \(x^3-5x^2+12x+c=0\) has roots \(a,b,ab\), what is \(|c|\)? Here \(c\) is complex.`,
    choices: [String.raw`\(9\)`, String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(13\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(s=a+b\) and \(p=ab\). By Vieta's formulas, the sum of the three roots is \(s+p=5\). Their pairwise products sum to \(ab+a(ab)+b(ab)=p+sp\), which equals \(12\).

The product of the three roots is \(a\cdot b\cdot ab=p^2\). For a monic cubic that product is \(-c\), so \(c=-p^2\) and \(|c|=|p|^2\).

Substitute \(s=5-p\) into the pairwise sum to get \(p+p(5-p)=12\). Rearranging yields \(p^2-6p+12=0\), or \((p-3)^2=-3\).

Both possibilities \(p=3\pm i\sqrt3\) have the same squared modulus. Thus \(|c|=3^2+(\sqrt3)^2=12\).`,
  },
  {
    id: 21107, number: 1044, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 3, methods: ["Trigonometric Identities"],
    question: String.raw`Find the greatest integral value of \(k\) such that \(k\sin(x)-4\cos(x)-k=2023\) has a real solution.`,
    choices: [String.raw`\(-1012\)`, String.raw`\(-1011\)`, String.raw`\(1012\)`, String.raw`\(1013\)`, "NOTA"], answer: "A",
    solution: String.raw`Move the constant to obtain \(k\sin x-4\cos x=k+2023\). Let \(R=\sqrt{k^2+16}\). Since \((k/R)^2+(4/R)^2=1\), we can choose an angle \(\theta\) with \(\cos\theta=k/R\) and \(\sin\theta=4/R\).

By the sine difference formula, the left side is \(R\sin(x-\theta)\). Its range is the full interval \([-R,R]\), so a solution exists exactly when \(|k+2023|\le R\).

Squaring gives \((k+2023)^2\le k^2+16\). Cancel the \(k^2\) terms to get \(4046k\le16-2023^2\). Therefore \(k\le-\frac{2023}{2}+\frac{16}{4046}\).

This bound is slightly above \(-1011.5\) and still below \(-1011\). The greatest integer that satisfies it is \(-1012\).`,
  },
  {
    id: 21108, number: 1045, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Probability", difficulty: 4, methods: ["Symmetry"],
    question: String.raw`If \(a,b,c\) are independently and uniformly chosen real numbers between \(0\) and \(1\), the probability that \(a+b+c\) rounded to the nearest integer is \(1\) can be written as \(\frac mn\) in simplest form. Find \(m+n\).`,
    choices: [String.raw`\(5\)`, String.raw`\(11\)`, String.raw`\(17\)`, String.raw`\(35\)`, "NOTA"], answer: "E",
    solution: String.raw`The triple \((a,b,c)\) is uniform in the unit cube, whose volume is \(1\). Let \(S=a+b+c\). The target range is \(\frac12\le S<\frac32\), and the boundary planes have zero volume, so the tie convention does not matter.

Reflect each coordinate by replacing it with its complement to \(1\). This maps the cube onto itself, preserves volume, and sends \(S\) to \(3-S\). Thus exactly half the cube satisfies \(S<3/2\).

Now remove the part with \(S<1/2\). It is a tetrahedron with one vertex at the origin and the other three at distance \(1/2\) along the coordinate axes. Its base in the plane \(c=0\) is a right triangle of area \(\frac12(\frac12)^2=\frac18\), and its height is \(\frac12\).

The volume removed is \(\frac13\cdot\frac18\cdot\frac12=\frac1{48}\). The desired probability is \(\frac12-\frac1{48}=\frac{23}{48}\). Thus \(m+n=23+48=71\), which is absent from the choices.`,
  },
  {
    id: 21109, number: 1046, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Quadratics", difficulty: 4, methods: ["Absolute Value", "Completing the Square"],
    question: String.raw`Given \(|x^2+ax+5|=a\) has exactly \(3\) distinct real solutions in \(x\), the value of \(a\) can be written as \(p+\sqrt q\) for integers \(p,q\). Find \(p+q\).`,
    choices: [String.raw`\(20\)`, String.raw`\(22\)`, String.raw`\(24\)`, String.raw`\(26\)`, "NOTA"], answer: "D",
    solution: String.raw`Write \(f(x)=x^2+ax+5\). A negative \(a\) is impossible, and \(a=0\) would require \(x^2+5=0\). For \(a>0\), the solutions come from the two separate levels \(f(x)=a\) and \(f(x)=-a\).

An upward-opening parabola meets a horizontal line twice above its minimum, once at the minimum, and never below it. To get three intersections, the lower level \(-a\) must hit the vertex and the higher level \(a\) must cut the parabola twice. Taking the absolute value reflects the vertex up to the line \(y=a\), as shown.

Completing the square gives \(f(x)=(x+a/2)^2+5-a^2/4\). Its minimum must satisfy \(5-a^2/4=-a\), so \(a^2-4a-20=0\).

This gives \((a-2)^2=24\), hence \(a=2\pm\sqrt{24}\). Only \(2+\sqrt{24}\) is positive. In the requested form, \(p+q=2+24=26\).
[[solution-diagram:alpha-2023-buchholz-29]]`,
  },
  {
    id: 21110, number: 1047, division: "Alpha",
    source: { competition: "2023 March Buchholz Statewide", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Conic Sections", difficulty: 4, methods: ["Eccentricity", "Trigonometric Identities"],
    question: String.raw`The area of the conic formed by the equation \(r=\frac{22}{6+4\cos(\theta)+3\sin(\theta)}\) is equal to \(p\sqrt q\,\pi\) in simplest form. Find \(p+q\).`,
    choices: [String.raw`\(11\)`, String.raw`\(17\)`, String.raw`\(21\)`, String.raw`\(23\)`, "NOTA"], answer: "E",
    solution: String.raw`Choose the acute angle \(\alpha\) with \(\cos\alpha=3/5\) and \(\sin\alpha=4/5\). Then \(5\sin(\theta+\alpha)=3\sin\theta+4\cos\theta\). Setting \(\phi=\theta+\alpha\) rotates the graph without changing its area.

The equation becomes \(r=\frac{22}{6+5\sin\phi}\). Divide numerator and denominator by \(6\) to get the polar conic form \(r=\frac{\ell}{1+e\sin\phi}\) with eccentricity \(e=5/6\). Since \(0<e<1\), this is an ellipse with a focus at the pole.

The two vertices on the major axis lie in opposite directions where \(\sin\phi=1\) and \(\sin\phi=-1\). Their distances from the focus are \(\frac{22}{6+5}=2\) and \(\frac{22}{6-5}=22\). Thus \(2a=2+22=24\) and \(a=12\).

The center-to-focus distance is \(c=ae=10\). The other semiaxis is \(b=\sqrt{a^2-c^2}=\sqrt{44}=2\sqrt{11}\). The area is \(\pi ab=24\sqrt{11}\,\pi\), so \(p+q=24+11=35\). None of A through D matches.`,
  },
];
