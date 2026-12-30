import type { Question } from "@/types/question";

export const alphaMar2023Questions: Question[] = [
  {
    id: 21051, number: 988, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Trigonometry", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`Determine all real values of \(x\) that satisfy the equation \(\lvert\tan x\rvert=\frac{\sqrt3}{3}\).`,
    choices: [String.raw`\(\{\frac{\pi}{6}\}\)`, String.raw`\(\{\frac{\pi}{6},\frac{7\pi}{6}\}\)`, String.raw`\(\{\frac{5\pi}{6},\frac{11\pi}{6}\}\)`, String.raw`\(\{\frac{\pi}{6},\frac{5\pi}{6},\frac{7\pi}{6},\frac{11\pi}{6}\}\)`, "NOTA"], answer: "E",
    solution: String.raw`The absolute value allows either \(\tan x=\sqrt3/3\) or \(\tan x=-\sqrt3/3\). Since \(\tan(\pi/6)=\sqrt3/3\), the two angles in \([0,\pi)\) are \(\pi/6\) and \(5\pi/6\).

Tangent has period \(\pi\). Thus all solutions are \(x=\pi/6+n\pi\) or \(x=5\pi/6+n\pi\), where \(n\) is any integer. Choice D lists the solutions in \([0,2\pi)\) only. No finite list contains every real solution, so choose NOTA.`,
  },
  {
    id: 21052, number: 989, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Evaluate the simplified numerical value of the quotient \(\frac{\tan A\tan B\tan C}{\tan A+\tan B+\tan C}\), where \(A+B+C=\pi\) and \(0<A,B,C<\pi\). Assume the tangents are defined and the denominator is nonzero.`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "Undefined", "NOTA"], answer: "B",
    solution: String.raw`Since \(A+B=\pi-C\), we have \(\tan(A+B)=-\tan C\). By the tangent addition formula, \(\frac{\tan A+\tan B}{1-\tan A\tan B}=-\tan C\). The denominator here cannot vanish because \(\tan(\pi-C)\) is defined.

Multiplying through gives \(\tan A+\tan B=-\tan C+\tan A\tan B\tan C\). Add \(\tan C\) to both sides. The numerator of the original quotient equals its denominator, which is nonzero by assumption. Hence the quotient is \(1\).`,
  },
  {
    id: 21053, number: 990, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`If \(\tan x+\cot x=2\), what is the value of \(\frac{1}{\tan x}+\frac{1}{\cot x}\)? Assume nonzero denominators.`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(2\)`, "Undefined", "NOTA"], answer: "C",
    solution: String.raw`The answer is \(2\). Notice that the two expressions are identical since \(\tan x\) and \(\cot x\) are reciprocals. In fact, \(1/\tan x=\cos x/\sin x=\cot x\), and \(1/\cot x=\sin x/\cos x=\tan x\).

The requested sum is therefore \(\cot x+\tan x\). Reversing the order of the terms in the given sum does not change its value.`,
  },
  {
    id: 21054, number: 991, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Probability", difficulty: 3, methods: ["Trigonometric Identities"],
    question: String.raw`Given the set \(S=\{\sin,\cos,\tan,\cot,\sec,\csc\}\), what is the probability of picking a pair of trigonometric functions uniformly at random (without replacement) whose graphs intersect at least once? The order you choose the functions is irrelevant.`,
    choices: [String.raw`\(\frac23\)`, String.raw`\(\frac{11}{15}\)`, String.raw`\(\frac45\)`, String.raw`\(\frac{13}{15}\)`, "NOTA"], answer: "B",
    solution: String.raw`We will use complementary counting. There are \(\binom62=15\) unordered pairs. Write \(s=\sin x\) and \(c=\cos x\). An intersection must occur at a point where both functions are defined.

For \(\sin\) and \(\sec\), or for \(\cos\) and \(\csc\), equality would give \(sc=1\). This is impossible since \(2sc=\sin(2x)\) has magnitude at most \(1\). For \(\tan=\sec\) we would need \(s=1\) with \(c\ne0\), and for \(\cot=\csc\) we would need \(c=1\) with \(s\ne0\). Both are impossible.

To check that these are the only four exclusions, at \(\pi/4\) the pairs \((\sin,\cos)\), \((\tan,\cot)\) and \((\sec,\csc)\) agree. At \(0\) we get \((\sin,\tan)\) and \((\cos,\sec)\). At \(\pi/2\) we get \((\cos,\cot)\) and \((\sin,\csc)\).

The four remaining pairs also intersect. In the first quadrant, \(s^2=c\) gives both \(\sin=\cot\) and \(\tan=\csc\). Likewise \(c^2=s\) gives both \(\cos=\tan\) and \(\cot=\sec\). Each equation has a solution because the difference of its sides is continuous and changes sign between \(0\) and \(\pi/2\). Thus the probability is \(1-4/15=11/15\).`,
  },
  {
    id: 21055, number: 992, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Conic Sections", difficulty: 1, methods: [],
    question: "Which of the following conics is the locus of points in a plane for which the absolute difference of the distances to two fixed foci is a positive constant less than the distance between the foci?",
    choices: ["Circle", "Ellipse", "Parabola", "Hyperbola", "NOTA"], answer: "D",
    solution: String.raw`This is the defining property of a hyperbola. If the foci are \(F_1\) and \(F_2\), a point \(P\) lies on the hyperbola when \(\lvert PF_1-PF_2\rvert=2a\), where \(2a\) is the length of the transverse axis.

The absolute value includes both branches because either focus can be closer. An ellipse instead keeps the sum of the two distances constant, and a parabola uses a focus and a directrix.`,
  },
  {
    id: 21056, number: 993, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Conic Sections", difficulty: 2, methods: ["Discriminant Test"],
    question: String.raw`How many different nonempty types of degenerate real conics can a quadratic equation of parabolic type produce? Assume \(Ax^2+Bxy+Cy^2+Dx+Ey+F=0\), with \(B^2-4AC=0\) and a nonzero quadratic part. Count coincident lines as one type.`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "Infinitely many", "NOTA"], answer: "B",
    solution: String.raw`The condition \(B^2-4AC=0\) makes the quadratic part a multiple of the square of one linear expression. Rotate the axes to put that expression along the \(u\)-axis. After completing the square and shifting the origin, the equation has the form \(a u^2+bv+c=0\) with \(a\ne0\).

If \(b\ne0\), solving for \(v\) gives an ordinary parabola. For a degenerate graph we must have \(b=0\), leaving \(u^2=-c/a\). A positive right side gives two distinct parallel lines, zero gives one double line, and a negative value gives no real points. Only the first two are nonempty, so the count is \(2\).`,
  },
  {
    id: 21057, number: 994, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Quadratics", difficulty: 1, methods: [],
    question: String.raw`A parabola \(f(x)=ax^2+bx+c\) has vertex \((4,2)\). If the parabola passes through \((2,0)\), find the product \(abc\).`,
    choices: [String.raw`\(-24\)`, String.raw`\(-12\)`, String.raw`\(12\)`, String.raw`\(24\)`, "NOTA"], answer: "C",
    solution: String.raw`The vertex form is \(f(x)=a(x-4)^2+2\). Since the parabola passes through \((2,0)\), we have \(0=a(2-4)^2+2=4a+2\), giving \(a=-1/2\).

Expanding \(-\frac12(x^2-8x+16)+2\) gives \(-\frac12x^2+4x-6\). Thus \(b=4\) and \(c=-6\), and their product with \(a\) is \((-1/2)(4)(-6)=12\).`,
  },
  {
    id: 21058, number: 995, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Parametric", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Evaluate the sum of the abscissa and the ordinate of the vertex of the part of the parabola determined by the parametric equations \(x=2\cos t+1\) and \(y=2\sin^2t+1\), \(0\le t<2\pi\).`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "D",
    solution: String.raw`Solving for the parameter in \(x(t)\) gives \(\cos t=(x-1)/2\). Plugging this value into \(y(t)\) and recognizing that \(\sin^2t=1-\cos^2t\) gives \(y=2(1-(x-1)^2/4)+1\).

This simplifies to \(y=3-\frac12(x-1)^2\). The maximum occurs at \(x=1\) and equals \(3\). This vertex is on the traced part of the parabola since \(t=\pi/2\) gives \((1,3)\). The sum of the coordinates is \(1+3=4\).`,
  },
  {
    id: 21059, number: 996, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Polar", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`Consider the polar curve generated by \(r(\theta)=\sin\theta+\frac14\). Determine the smallest possible value of the ordinate of the curve.`,
    choices: [String.raw`\(-\frac1{64}\)`, String.raw`\(-\frac1{32}\)`, String.raw`\(-\frac3{64}\)`, String.raw`\(-\frac18\)`, "NOTA"], answer: "A",
    solution: String.raw`Multiplying the polar radius by \(\sin\theta\) gives the ordinate \(y=r\sin\theta=\sin^2\theta+\frac14\sin\theta\). Let \(u=\sin\theta\), so \(-1\le u\le1\).

Complete the square to obtain \(y=(u+1/8)^2-1/64\). The square can never be negative, and it vanishes when \(u=-1/8\). This lies in the range of sine, so the lower bound \(-1/64\) is actually attained.`,
  },
  {
    id: 21060, number: 997, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Conic Sections", difficulty: 3, methods: ["Optimization", "Completing the Square"],
    question: String.raw`Consider the graph given by the equation \(4x^2-32x+9y^2-90y+253=0\). Three points \(A,B,C\) are randomly chosen on the graph such that they form an inscribed triangle. Determine the maximum possible area of triangle \(ABC\). Hint: The conic section described above can be thought of as a stretched-out circle. You can multiply the area by a scale factor by letting \(a=2x\) and \(b=3y\) and completing the square.`,
    choices: [String.raw`\(\frac{3\sqrt3}{4}\)`, String.raw`\(\frac{3\sqrt3}{2}\)`, String.raw`\(\frac{9\sqrt3}{4}\)`, String.raw`\(\frac{9\sqrt3}{2}\)`, "NOTA"], answer: "D",
    solution: String.raw`Let’s complete the square to simplify the problem. We get \(4(x-4)^2+9(y-5)^2=36\), or \(\frac{(x-4)^2}{9}+\frac{(y-5)^2}{4}=1\). Stretching a unit circle by \(3\) horizontally and \(2\) vertically and translating its center to \((4,5)\) produces this ellipse. Every triangle’s area is multiplied by \(3\cdot2=6\), so it suffices to maximize the area in the unit circle.

To see why the largest triangle is equilateral, hold any side fixed. Its opposite vertex must be as far from the line of that side as possible, since the area is half the base times the height. The farthest point on the circle lies on the perpendicular bisector of the side. Thus the other two sides have equal length. Applying this argument to each side of a maximizing triangle makes all three equal.

The sides of an inscribed equilateral triangle are chords subtending \(120^\circ\), so the side length is \(2\sin60^\circ=\sqrt3\). Its area is \(\sqrt3(\sqrt3)^2/4=3\sqrt3/4\). Multiplying by \(6\) gives \(9\sqrt3/2\).

Alternatively, the suggested substitution gives \((a-8)^2+(b-15)^2=36\). This circle has radius \(6\), so its largest triangle has area \(6^2(3\sqrt3/4)=27\sqrt3\). The substitution enlarged area by \(2\cdot3\), so dividing by \(6\) recovers the same result.`,
  },
  {
    id: 21061, number: 998, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Polynomial Equations", difficulty: 2, methods: ["Rational Root Theorem"],
    question: String.raw`Consider the cubic polynomial \(f(x)=2x^3+kx^2+3x+1\), where \(k\) is a rational number. As \(k\) ranges over all rational numbers, how many distinct rational numbers can occur as roots of \(f(x)\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "E",
    solution: String.raw`The Rational Root Theorem requires integer coefficients. If \(k\) were an integer, we would try \(\pm1\) and \(\pm1/2\). But if \(k=m/n\) in lowest terms, clearing denominators changes the leading coefficient to \(2n\) and the constant term to \(n\). The candidate list depends on \(n\).

In fact, take any nonzero rational number \(r\). Solving \(2r^3+kr^2+3r+1=0\) for \(k\) gives \(k=-(2r^3+3r+1)/r^2\). This is rational and makes \(r\) a root. Zero cannot be a root because \(f(0)=1\).

There are infinitely many possible rational roots across the family, even though each fixed cubic has at most three roots. Choose NOTA.`,
  },
  {
    id: 21062, number: 999, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Sequences and Series", difficulty: 1, methods: ["Difference of Squares"],
    question: String.raw`In the series \(15^2-14^2+13^2-12^2+\cdots+3^2-2^2+1^2\) the signs alternate between squares of consecutive integers. What is the sum of this series?`,
    choices: [String.raw`\(120\)`, String.raw`\(150\)`, String.raw`\(200\)`, String.raw`\(220\)`, "NOTA"], answer: "A",
    solution: String.raw`This series can be evaluated multiple ways. I prefer to use the difference of squares approach. Pair consecutive terms starting on the left. For example, \(15^2-14^2=(15-14)(15+14)=29\), and \(13^2-12^2=25\).

Each pair gives a sum four smaller than the previous one, and the unpaired term is \(1^2=1\). We obtain \(29+25+21+17+13+9+5+1\). The eight terms have average \((29+1)/2=15\), so the sum is \(8(15)=120\).`,
  },
  {
    id: 21063, number: 1000, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Functions", difficulty: 2, methods: ["Substitution"],
    question: String.raw`How many real-valued functions \(f\) on \(\mathbb R\) satisfy the functional equation \(f(xy)=f(x+y)=f(x)f(y)\) for every pair of real numbers \(x,y\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, "More than one, but finitely many", "Infinitely many", "NOTA"], answer: "C",
    solution: String.raw`We begin by plugging in \(x=0\). This gives \(f(0)=f(y)=f(0)f(y)\) for every real \(y\). The first equality forces \(f\) to be constant because \(f(y)\) has the same value for every input.

Write \(f(y)=c\). The last equality now reads \(c=c^2\), or \(c(c-1)=0\). Therefore \(c=0\) or \(c=1\). Substituting either constant function into the original equation makes all three expressions equal. There are exactly two functions, so C applies.`,
  },
  {
    id: 21064, number: 1001, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Inverse Functions", difficulty: 1, methods: ["Binomial Theorem"],
    question: String.raw`Mrs. Tuttle asks Sanjoy, her most stellar student, to consider the function \(f(x)=x^3+3x^2+3x\) and evaluate \(f^{-1}(1)\). Sanjoy does not know a purely algebraic way of inverting the function as it is written, but loves the Binomial Theorem! Can you help him evaluate \(f^{-1}(1)\)?`,
    choices: [String.raw`\(-1\)`, String.raw`\(2\)`, String.raw`\(\sqrt[3]{2}-1\)`, String.raw`\(\sqrt[3]{10}-6\)`, "NOTA"], answer: "C",
    solution: String.raw`Notice that \(f(x)+1=x^3+3x^2+3x+1=(x+1)^3\). So then, \(f(x)=(x+1)^3-1\).

To find the inverse, write \(y=(x+1)^3-1\). Adding \(1\) and taking the real cube root gives \(x+1=\sqrt[3]{y+1}\). There is a unique real cube root, so \(f^{-1}(y)=\sqrt[3]{y+1}-1\). Then \(f^{-1}(1)=\sqrt[3]{2}-1\).`,
  },
  {
    id: 21065, number: 1002, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Logs and Exponents", difficulty: 3, methods: [],
    question: String.raw`Sanjoy asks Kayla out on a date. Kayla says she’ll only go out with Sanjoy if he can find the sum of zeros of the function \(K(B,x)=(x^2-7x+10+B)^{x^2-6x-6-B}-B\), when \(B=1\). Though Sanjoy has no idea how to solve this question, Kayla tells him to consider all the cases! Can you help Sanjoy find the sum of the distinct real zeros? Use real powers wherever defined, including integer powers of negative bases.`,
    choices: [String.raw`\(13\)`, String.raw`\(14\)`, String.raw`\(16\)`, String.raw`\(20\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(B=1\). We need \(u^v=1\) with \(u=x^2-7x+11\) and \(v=x^2-6x-7\). A zero base never gives \(1\). For a nonzero base, either \(v=0\) or \(\lvert u\rvert=1\), since a positive magnitude other than \(1\) raised to a nonzero real power cannot equal \(1\).

First, \(v=0\) gives \((x+1)(x-7)=0\). Both \(-1\) and \(7\) have nonzero bases, so both work.

Next, \(u=1\) gives \(x^2-7x+10=(x-2)(x-5)=0\). This adds \(2\) and \(5\), since any real power of \(1\) is \(1\).

Finally, \(u=-1\) gives \((x-3)(x-4)=0\). The exponents at \(3\) and \(4\) are \(-16\) and \(-15\). Only the even exponent gives \(1\), so only \(3\) works here. The sum is \(-1+7+2+5+3=16\).`,
  },
  {
    id: 21066, number: 1003, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant"],
    question: String.raw`A binary matrix is a matrix that is composed of entries consisting only of \(0\) or \(1\). Determine the minimum possible value of the determinant of a \(3\times3\) binary matrix.`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`The determinant expansion has three positive products and three subtracted products. Each product is \(0\) or \(1\), so the result cannot be below \(-3\).

To get \(-3\), all three subtracted products would have to be \(1\). For rows \((a,b,c)\), \((d,e,f)\) and \((g,h,i)\) those three products are \(ceg\), \(bdi\) and \(afh\). Together they use all nine entries. This would force every entry to be \(1\), making all three positive products \(1\) too. The determinant would then be \(0\), a contradiction.

Thus the integer determinant is at least \(-2\). The matrix shown below has first-row expansion \(1(1-0)-1(0-1)=2\). Swapping its first two rows reverses the sign while keeping the entries binary, attaining \(-2\).
[[solution-diagram:alpha-2023-mar-16]]`,
  },
  {
    id: 21067, number: 1004, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Vectors", difficulty: 2, methods: ["Dot Product", "Cross Product"],
    question: String.raw`Which of the following statements necessarily imply the vectors \(u,v\in\mathbb R^3\) are orthogonal?

I. \(u\cdot v=0\)

II. \(\lVert u+v\rVert=\lVert u-v\rVert\)

III. \(\lVert u\times v\rVert=\lVert u\rVert\lVert v\rVert\)`,
    choices: ["I only", "I and II only", "I and III only", "I, II, and III", "NOTA"], answer: "D",
    solution: String.raw`Statement I is true by definition of orthogonality. For II, square the two nonnegative lengths. Expanding gives \(\lVert u\rVert^2+2u\cdot v+\lVert v\rVert^2\) on the left and \(\lVert u\rVert^2-2u\cdot v+\lVert v\rVert^2\) on the right. Equality gives \(4u\cdot v=0\).

For III, use \(\lVert u\times v\rVert^2=\lVert u\rVert^2\lVert v\rVert^2-(u\cdot v)^2\). Squaring the stated equality forces \((u\cdot v)^2=0\), so again \(u\cdot v=0\). This argument also covers a zero vector without dividing by its length. All three statements suffice.`,
  },
  {
    id: 21068, number: 1005, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Conic Sections", difficulty: 1, methods: [],
    question: String.raw`What is the area enclosed by the following conic?

\(\frac{(x-4)^2}{9}+\frac{(y-5)^2}{4}=1\)`,
    choices: [String.raw`\(6\)`, String.raw`\(9\pi\)`, String.raw`\(6\pi\)`, String.raw`\(4\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`The given conic is in standard ellipse form. The center \((4,5)\) determines its position. Taking square roots of the denominators gives the semiaxes \(a=3\) and \(b=2\).

A unit disk has area \(\pi\). Stretching it horizontally by \(3\) and vertically by \(2\) multiplies its area by \(3\cdot2\). Thus \(A=\pi ab=\pi(3)(2)=6\pi\).`,
  },
  {
    id: 21069, number: 1006, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Statistics", difficulty: 1, methods: ["Z-Score"],
    question: String.raw`On a particularly challenging test in Mrs. Tuttle’s Pre-Calculus class, Kaylee the Koala fails. If the average on the exam is a \(70\) and her score was a \(5\) (she’s really bad at math), determine what the standard deviation of the exam was if Kaylee’s z-score was \(-5\).`,
    choices: [String.raw`\(11\)`, String.raw`\(13\)`, String.raw`\(15\)`, String.raw`\(17\)`, "NOTA"], answer: "B",
    solution: String.raw`A z-score counts how many standard deviations the score lies above or below the mean. Substitute the score \(5\) and mean \(70\) into \(z=(x-\mu)/\sigma\) to get \(-5=(5-70)/\sigma=-65/\sigma\).

Multiplying by \(\sigma\) and dividing by \(-5\) gives \(\sigma=13\). As a check, five standard deviations below \(70\) is \(70-5(13)=5\).`,
  },
  {
    id: 21070, number: 1007, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Probability", difficulty: 1, methods: [],
    question: String.raw`Suppose you roll a fair die numbered \(1\)–\(6\) and record the result. Which of the following is the expected value (average) of your die roll?`,
    choices: [String.raw`\(2\)`, String.raw`\(2.5\)`, String.raw`\(3\)`, String.raw`\(3.5\)`, "NOTA"], answer: "D",
    solution: String.raw`Each face has probability \(1/6\). To calculate the expected value, multiply each possible result by its probability and add. Thus \(E[X]=(1+2+3+4+5+6)/6=21/6=3.5\).

The expectation is the long-run average. It can fall between two faces even though a single roll always gives an integer.`,
  },
  {
    id: 21071, number: 1008, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`Find the probability that the Ace of Spades lies next to the Jack of Hearts in a uniformly shuffled standard deck of \(52\) playing cards.`,
    choices: [String.raw`\(\frac1{26}\)`, String.raw`\(\frac1{13}\)`, String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "A",
    solution: String.raw`There are \(52!\) equally likely ways to order the cards. To count the ways that two specific cards can be adjacent, we consider the two cards as a unit. Together with the other \(50\) cards this gives \(51\) objects, which we can order in \(51!\) ways.

Since the two cards can be ordered in two ways within the unit, the desired probability is \(\frac{2(51!)}{52!}=\frac2{52}=\frac1{26}\). The block can occupy either end of the deck as well as any interior position.`,
  },
  {
    id: 21072, number: 1009, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`The Joy Particle starts at the origin \((0,0,0)\) in three-dimensional space. Each second, it independently selects one of the eight lattice points at a distance of \(\sqrt3\) from its current location, uniformly at random, and moves to that point. What is the probability that, after two seconds (i.e., two moves), the Joy Particle is at a distance of \(2\sqrt2\) from its original location at \((0,0,0)\)?`,
    choices: [String.raw`\(\frac38\)`, String.raw`\(\frac12\)`, String.raw`\(\frac58\)`, String.raw`\(\frac34\)`, "NOTA"], answer: "A",
    solution: String.raw`The squared length of a move is \(3\). The only way for three integer squares to sum to \(3\) is \(1+1+1\), so each coordinate changes by \(+1\) or \(-1\).

Fix the first move. After the second move, each coordinate is \(0\) if its sign reversed, or \(\pm2\) if its sign stayed the same. The required squared distance is \((2\sqrt2)^2=8\). This needs two coordinates contributing \(4\) each and one contributing \(0\).

We can choose the coordinate that reverses in three ways. The other two signs must repeat. Thus three of the eight equally likely second moves work for every first move, giving probability \(3/8\).`,
  },
  {
    id: 21073, number: 1010, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms", "Substitution"],
    question: String.raw`Trevor the Turtle loves base-10 logarithms and harmonic means. Find the harmonic mean of all real solutions of \(x^{\log_{10} x}=\frac{x^3}{100}\). Note: The harmonic mean is defined as the reciprocal of the arithmetic mean of the reciprocals of a given set of observations.`,
    choices: [String.raw`\(10\)`, String.raw`\(100\)`, String.raw`\(\frac{100}{11}\)`, String.raw`\(\frac{200}{11}\)`, "NOTA"], answer: "D",
    solution: String.raw`The logarithm requires \(x>0\), so both sides are positive. Taking the base-10 logarithm of both sides gives \((\log_{10}x)^2=3\log_{10}x-2\) because \(\log_{10}100=2\).

Setting \(u=\log_{10}x\) gives \(u^2-3u+2=(u-1)(u-2)=0\). The solutions \(u=1,2\) give \(x=10,100\).

The average of the reciprocals is \((1/10+1/100)/2=11/200\). Taking its reciprocal gives the harmonic mean \(200/11\).`,
  },
  {
    id: 21074, number: 1011, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Substitution"],
    question: String.raw`If \(\ln(x^4)=(\ln x)^3\), then find the product of all real values of \(x\) that satisfy the equation.`,
    choices: [String.raw`\(1\)`, String.raw`\(4\)`, String.raw`\(e^2\)`, String.raw`\(e^4\)`, "NOTA"], answer: "A",
    solution: String.raw`The right side requires \(x>0\), so we may write \(\ln(x^4)=4\ln x\). Setting \(u=\ln x\), the equation transforms to \(4u=u^3\).

Move all terms to one side and factor to get \(u(u+2)(u-2)=0\). This keeps the root \(u=0\), which dividing by \(u\) would lose. Thus \(u=-2,0,2\) and \(x=e^{-2},1,e^2\), respectively. The product is \(e^{-2}(1)e^2=e^{-2+0+2}=1\).`,
  },
  {
    id: 21075, number: 1012, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Functions", difficulty: 1, methods: ["Substitution"],
    question: String.raw`If \(f(x)=1-f(x-1)\) for all real \(x\), express \(f(x+1)\) in terms of \(f(x-1)\).`,
    choices: [String.raw`\(\frac{f(x-1)}2\)`, String.raw`\(f(x-1)\)`, String.raw`\(2f(x-1)\)`, "We need more information", "NOTA"], answer: "B",
    solution: String.raw`Replace \(x\) with \(x+1\) in the given equation. Since \((x+1)-1=x\), this gives \(f(x+1)=1-f(x)\).

Now substitute the original formula for \(f(x)\). We obtain \(f(x+1)=1-[1-f(x-1)]=f(x-1)\). Applying the rule twice returns the original value because subtracting from \(1\) twice undoes the first subtraction.`,
  },
  {
    id: 21076, number: 1013, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Geometry", difficulty: 2, methods: [],
    question: String.raw`An equilateral \(12\)-gon has a side length of \(10\) and the consecutive interior angle measures follow the pattern \(90^\circ,90^\circ,270^\circ\) repeated four times. Compute the area of this \(12\)-gon.`,
    choices: [String.raw`\(300\)`, String.raw`\(400\)`, String.raw`\(500\)`, String.raw`\(600\)`, "NOTA"], answer: "C",
    solution: String.raw`Trace the boundary counterclockwise. At each \(90^\circ\) interior angle turn left by \(90^\circ\), and at each \(270^\circ\) interior angle turn right by \(90^\circ\).

Each run of three equal sides joined by two left turns forms three sides of a square of side \(10\). A right turn starts the next arm. The four repeats form a cross with four such arms around one central square, as shown by the dashed lines.

The five squares have disjoint interiors and each has area \(10^2=100\). Hence the total area is \(5(100)=500\).
[[solution-diagram:alpha-2023-mar-26]]`,
  },
  {
    id: 21077, number: 1014, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Pythagorean Theorem"],
    question: String.raw`Aaron the Alligator is a master of Complex Numbers. He plots a square in an Argand diagram whose vertices have imaginary parts \(0,1,4\), and \(5\). Determine the area of Aaron’s square.`,
    choices: [String.raw`\(16\)`, String.raw`\(17\)`, String.raw`\(25\)`, String.raw`\(26\)`, "NOTA"], answer: "B",
    solution: String.raw`The imaginary parts are the vertical coordinates. Opposite vertices of a square have a common midpoint, so their vertical coordinates must have the same sum. The only pairing is \(0+5=1+4\).

Thus the two sides starting at the lowest vertex rise by \(1\) and \(4\). The second side is a quarter-turn of the first, so its vertical displacement equals the magnitude of the first side’s horizontal displacement. That magnitude is \(4\).

By the Pythagorean Theorem, the side length is \(\sqrt{4^2+1^2}=\sqrt{17}\). The area is its square, \(17\).`,
  },
  {
    id: 21078, number: 1015, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Inequalities", difficulty: 2, methods: ["Substitution"],
    question: String.raw`For how many integers \(x\) is the number \(x^4-51x^2+50\) negative?`,
    choices: [String.raw`\(12\)`, String.raw`\(14\)`, String.raw`\(16\)`, String.raw`\(18\)`, "NOTA"], answer: "A",
    solution: String.raw`Notice that \(50+1=51\) and \(50\cdot1=50\). Treating the polynomial as a quadratic in \(x^2\) gives \((x^2-50)(x^2-1)\).

In order for this expression to be negative, one term must be negative and the other positive. The first factor is smaller, so \(x^2-50<0<x^2-1\). Thus \(1<x^2<50\).

Since \(7^2=49\) and \(8^2=64\), the possible absolute values are \(2,3,4,5,6,7\). Each allows two signs, giving \(6\cdot2=12\) integers.`,
  },
  {
    id: 21079, number: 1016, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Combinatorics", difficulty: 3, methods: ["Symmetry"],
    question: String.raw`Blake the Barracuda is a huge fan of Combinatorics. He arranges the numbers \(1,2,3,4,5\) in a circle. Blake calls an arrangement “based” if there is at least one integer \(n\) from \(1\) to \(15\) that cannot be obtained as the sum of consecutive numbers on the circle. A block may wrap around and may use each position at most once. Arrangements that differ only by a rotation or a reflection are considered the same. Blake wants to determine how many different “based” arrangements there are. Can you help him find out?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`The five singletons give \(1\) through \(5\), and the whole circle gives \(15\). Omitting one number gives \(10\) through \(14\). A consecutive block of sum \(s<15\) leaves a consecutive block of sum \(15-s\), so we need only check whether \(6\) or \(7\) is missing.

A sum of \(7\) can come from a pair totaling \(7\) or from the complement of a pair totaling \(8\). To miss \(7\), forbid the adjacencies \((2,5)\), \((3,4)\) and \((3,5)\). Thus \(5\) must be between \(1\) and \(4\). The other neighbor of \(4\) cannot be \(3\), so it must be \(2\). This forces the circular order \(3,1,5,4,2\), which avoids all three pairs.

Similarly, to miss \(6\) we must forbid pairs totaling \(6\) or \(9\), namely \((1,5)\), \((2,4)\) and \((4,5)\). Thus \(5\) must be between \(2\) and \(3\). The other neighbor of \(2\) must be \(1\), leaving the order \(1,2,5,3,4\). It avoids all three forbidden pairs.

The two circles have different neighbors of \(5\), so no rotation or reflection identifies them. Each case forced one arrangement, for a total of \(2\).`,
  },
  {
    id: 21080, number: 1017, division: "Alpha",
    source: { competition: "2023 March Regional", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Logan the Leopard needs your help to finish this test! Because Ben the Baboon is a trickster, he asks Logan to evaluate the following two-sided real limit, requiring both one-sided limits to exist and agree: \(\lim_{x\to0}\sqrt{x}\).

Ben gives a small hint: “Although the limit may seem obvious at first glance, the answer may, in fact, surprise you! Can you see why?”`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(\infty\)`, "NOTA"], answer: "E",
    solution: String.raw`From the right, \(\sqrt{x}\) approaches \(0\) as \(x\) decreases to \(0\). However, the real square root has domain \([0,\infty)\), so there are no negative inputs in its domain from which to approach \(0\) on the left.

Under the stated two-sided convention the left-hand limit is unavailable, so the required limit does not exist. Choose NOTA. If the limit were taken only within the domain of the function, the right-hand behavior would suffice and the value would be \(0\).`,
  },
];
