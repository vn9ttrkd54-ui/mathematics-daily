import type { Question } from "@/types/question";

export const alphaNsu2023Questions: Question[] = [
  {
    id: 21021, number: 958, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Quadratics", difficulty: 1, methods: ["Completing the Square"],
    question: String.raw`Find the vertex of the parabola given by \(f(x)=x^2-6x+4\).`,
    choices: [String.raw`\((-3,-5)\)`, String.raw`\((-3,5)\)`, String.raw`\((3,-5)\)`, String.raw`\((3,5)\)`, "NOTA"], answer: "C",
    solution: String.raw`Complete the square by taking half of \(-6\) and squaring it. This gives \((-3)^2=9\), so rewrite \(4\) as \(9-5\).

Now \(f(x)=x^2-6x+9-5\), which factors as \((x-3)^2-5\). The square has a minimum value of \(0\) at \(x=3\). At that point \(f(3)=-5\), so the vertex is \((3,-5)\).`,
  },
  {
    id: 21022, number: 959, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 2, methods: ["Absolute Value", "Trigonometric Identities"],
    question: String.raw`Consider the equation \(\lvert\sin x\rvert+\lvert\cos x\rvert=\frac{\pi}{4}\). Which of the following statements is correct?`,
    choices: ["The equation has no real solution.", "The equation has exactly one real solution.", "The equation has exactly two real solutions.", "The equation has exactly three real solutions.", "NOTA"], answer: "A",
    solution: String.raw`For any number \(u\) between \(0\) and \(1\), multiplying by \(u\) gives \(u^2\le u\). Both \(\lvert\sin x\rvert\) and \(\lvert\cos x\rvert\) lie in this interval, so \(\sin^2 x\le\lvert\sin x\rvert\) and \(\cos^2 x\le\lvert\cos x\rvert\).

Adding shows that the left side is at least \(\sin^2 x+\cos^2 x=1\). Since \(\pi/4<1\), the equation has no real solution.`,
  },
  {
    id: 21023, number: 960, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`Which of the following is equal to \(\frac{(1-\cos^2 x)\sec x}{\sin x}\) wherever the expression is defined?`,
    choices: [String.raw`\(\sin x\)`, String.raw`\(\tan x\)`, String.raw`\(\cot x\)`, String.raw`\(\cos x\)`, "NOTA"], answer: "B",
    solution: String.raw`Use \(\sin^2 x+\cos^2 x=1\) to replace \(1-\cos^2 x\) by \(\sin^2 x\). The fraction becomes \(\frac{\sin^2 x\sec x}{\sin x}\).

The original expression requires both \(\sin x\ne0\) and \(\cos x\ne0\). Cancel one factor of \(\sin x\) and use \(\sec x=1/\cos x\). This gives \(\frac{\sin x}{\cos x}=\tan x\).`,
  },
  {
    id: 21024, number: 961, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Inverse Functions", difficulty: 1, methods: [],
    question: String.raw`If \(f(x)\) is an invertible function with inverse \(f^{-1}(x)=\frac{x+2}{x-2}\) for \(x\ne2\), then what is \(f(4)\)?`,
    choices: [String.raw`\(\frac32\)`, String.raw`\(\frac{10}3\)`, String.raw`\(3\)`, String.raw`\(\frac53\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(y=f(4)\). Applying the inverse gives \(f^{-1}(y)=4\), so \(\frac{y+2}{y-2}=4\).

Multiply by \(y-2\) to get \(y+2=4y-8\). Moving the variable terms to the right gives \(10=3y\), hence \(y=10/3\). This value differs from \(2\), so it is in the inverse's domain and \(f(4)=10/3\).`,
  },
  {
    id: 21025, number: 962, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Inequalities", difficulty: 3, methods: ["AM-GM", "Parity"],
    question: String.raw`If \(a=1{,}000{,}000{,}000\) (i.e., one billion), which of the following is correct?`,
    choices: [String.raw`\(a^a=(a+1)^{a-1}\)`, String.raw`\(a^a>(a+1)^{a-1}\)`, String.raw`\(a^a<(a+1)^{a-1}\)`, String.raw`\(a^a=(a-1)^{a+1}\)`, "NOTA"], answer: "B",
    solution: String.raw`The exponent \(a-1\) suggests taking \(a-1\) copies of \(a+1\). Include one more number, \(1\), so that there are \(a\) factors and their product is still \((a+1)^{a-1}\).

Their sum is \((a-1)(a+1)+1=a^2\), so their arithmetic mean is \(a\). By AM-GM, the geometric mean is strictly smaller because the numbers are positive and unequal. Thus \(\sqrt[a]{(a+1)^{a-1}}<a\).

Raise both sides to the power \(a\) to get \((a+1)^{a-1}<a^a\). The equality in D is also impossible because \(a^a\) is even and \((a-1)^{a+1}\) is odd.`,
  },
  {
    id: 21026, number: 963, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Functions", difficulty: 2, methods: ["Logarithms", "Parity"],
    question: String.raw`Let \(f(x)=\log\frac{1-x}{1+x}\). Which of the following statements is correct?`,
    choices: [String.raw`The domain of \(f\) is \((-1,1)\) and \(f\) is even.`, String.raw`The domain of \(f\) is \(\{x\in\mathbb R:x\ne-1\}\) and \(f\) is even.`, String.raw`The domain of \(f\) is \((-1,1)\) and \(f\) is odd.`, String.raw`The domain of \(f\) is \(\{x\in\mathbb R:x\ne-1\}\) and \(f\) is odd.`, "NOTA"], answer: "C",
    solution: String.raw`A real logarithm requires \(\frac{1-x}{1+x}>0\). The numerator and denominator are both positive when \(-1<x<1\). They cannot both be negative, since that would require \(x>1\) and \(x<-1\) at once. At the endpoints the fraction is undefined or zero.

Replacing \(x\) by \(-x\) turns the fraction into its reciprocal, so \(f(-x)=\log\frac{1+x}{1-x}=-f(x)\). Thus \(f\) is odd on \((-1,1)\). For example, \(f(1/2)=\log(1/3)\ne0\), so \(f\) cannot also be even.`,
  },
  {
    id: 21027, number: 964, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Find the least positive period of the function \(f(x)=\sin^4 x+\cos^4 x\).`,
    choices: [String.raw`\(2\pi\)`, String.raw`\(\pi\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\frac\pi4\)`, "NOTA"], answer: "C",
    solution: String.raw`Squaring \(\sin^2 x+\cos^2 x=1\) gives the two fourth powers plus the cross term \(2\sin^2 x\cos^2 x\). Therefore \(f(x)=1-2\sin^2 x\cos^2 x\).

Since \(\sin(2x)=2\sin x\cos x\), we get \(f(x)=1-\frac12\sin^2(2x)\). Use \(\sin^2(2x)=\frac{1-\cos(4x)}2\) to obtain \(f(x)=\frac34+\frac14\cos(4x)\).

The vertical shift and nonzero scale leave the period unchanged. The cosine argument must increase by \(2\pi\) for one full cycle, so \(4T=2\pi\) and \(T=\pi/2\).`,
  },
  {
    id: 21028, number: 965, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Matrices", difficulty: 1, methods: ["Matrix Inverse", "Determinant"],
    question: String.raw`Let \(A=\begin{pmatrix}1&2\\3&4\end{pmatrix}\). Then the inverse of \(A\) is`,
    choices: [String.raw`\(-\frac12\begin{pmatrix}1&-2\\-3&4\end{pmatrix}\)`, String.raw`\(\frac12\begin{pmatrix}-4&2\\3&1\end{pmatrix}\)`, String.raw`\(\begin{pmatrix}1&-2\\-3&4\end{pmatrix}\)`, String.raw`\(-\frac12\begin{pmatrix}4&2\\3&1\end{pmatrix}\)`, "NOTA"], answer: "E",
    solution: String.raw`The determinant is \(1\cdot4-2\cdot3=-2\). Since it is nonzero, the matrix has an inverse.

For a \(2\times2\) matrix, swap the diagonal entries, negate the other two entries and divide by the determinant. This gives \(A^{-1}=-\frac12\begin{pmatrix}4&-2\\-3&1\end{pmatrix}\).

Multiplying through gives \(\begin{pmatrix}-2&1\\3/2&-1/2\end{pmatrix}\). Only choice B has the correct first row and lower left entry, but its lower right entry is \(1/2\). None of the listed matrices is the inverse.`,
  },
  {
    id: 21029, number: 966, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    question: String.raw`Let \(A\) and \(B\) be \(n\times n\) matrices. If \(A^2=A\) and \(AB=2I_n\) (where \(I_n\) is the identity matrix), then what is \(\det A\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(-1\)`, "NOTA"], answer: "B",
    solution: String.raw`Write \(d=\det A\). The determinant of a product is the product of the determinants, so taking determinants in \(A^2=A\) gives \(d^2=d\). Factoring gives \(d(d-1)=0\), leaving \(0\) and \(1\) as possibilities.

Now \(AB=2I_n\) gives \(d\det B=2^n\), since the diagonal of \(2I_n\) contains \(n\) copies of \(2\). This product is nonzero, ruling out \(d=0\). Thus \(\det A=1\).`,
  },
  {
    id: 21030, number: 967, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities", "Vieta's Formulas"],
    question: String.raw`If \(\sin\theta+\cos\theta=\frac15\) and \(\theta\in[0,\pi]\), then what is \(\tan\theta\)?`,
    choices: [String.raw`\(-\frac43\)`, String.raw`\(-\frac34\)`, String.raw`\(\frac43\)`, String.raw`\(\frac34\)`, "NOTA"], answer: "A",
    solution: String.raw`Square the sum and use \(\sin^2\theta+\cos^2\theta=1\). This gives \(1+2\sin\theta\cos\theta=1/25\), so \(\sin\theta\cos\theta=-12/25\).

Two numbers with sum \(1/5\) and product \(-12/25\) are roots of \(t^2-\frac15t-\frac{12}{25}=0\). Factoring as \((t-\frac45)(t+\frac35)=0\) gives \(4/5\) and \(-3/5\).

On \([0,\pi]\) the sine is nonnegative, so \(\sin\theta=4/5\) and \(\cos\theta=-3/5\). Their quotient is \(\tan\theta=-4/3\).`,
  },
  {
    id: 21031, number: 968, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Functions", difficulty: 2, methods: ["Nested Functions", "Absolute Value"],
    question: String.raw`Let \(f(x)=\begin{cases}1-x,&x\le0\\1+x,&x>0\end{cases}\) and \(g(x)=\begin{cases}x^2,&x<0\\-x,&x\ge0.\end{cases}\) Which of the following statements is correct?`,
    choices: [String.raw`\(f(g(x))\) is even.`, String.raw`\(f(x)-g(f(x))\ge2\) for all \(x\).`, String.raw`\(f(g(x))=g(f(x))\) for all \(x\).`, String.raw`\(f(g(x))+g(f(x))=0\) for all \(x\).`, "NOTA"], answer: "B",
    solution: String.raw`The two branches of \(f\) give \(f(x)=1+\lvert x\rvert\). Since \(f(x)\ge1\), the input to \(g\) in \(g(f(x))\) is always positive. The second branch gives \(g(f(x))=-f(x)\).

Subtracting this from \(f(x)\) gives \(2f(x)\ge2\), proving B. To check the other claims, take \(x=-2\). Then \(f(g(-2))=f(4)=5\) and \(g(f(-2))=g(3)=-3\). These are unequal and their sum is \(2\), ruling out C and D.

At \(x=2\) we have \(f(g(2))=f(-2)=3\). This differs from the value \(5\) at \(-2\), so \(f(g(x))\) is not even.`,
  },
  {
    id: 21032, number: 969, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Trigonometry", difficulty: 1, methods: ["Arc Length"],
    question: String.raw`The minute hand of a clock is \(3\) inches long. How far does the tip of the minute hand move in \(35\) minutes?`,
    choices: [String.raw`\(\frac{\pi}3\) inches`, String.raw`\(\frac{7\pi}2\) inches`, String.raw`\(\frac{2\pi}7\) inches`, String.raw`\(\frac{5\pi}2\) inches`, "NOTA"], answer: "B",
    solution: String.raw`The tip traces a circle of radius \(3\) inches in \(60\) minutes. In \(35\) minutes it traces \(35/60=7/12\) of a full turn. The angle swept out is \(\theta=\frac7{12}(2\pi)=\frac{7\pi}6\) radians.

For an angle in radians the arc length is \(s=r\theta\). Multiplying by the radius gives \(3\cdot\frac{7\pi}6=\frac{7\pi}2\) inches.`,
  },
  {
    id: 21033, number: 970, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Geometry", difficulty: 1, methods: [],
    question: String.raw`An engineer is asked to design a water sprinkler that will cover a field of \(100\) square yards that is in the shape of a sector of a circle of radius \(15\) yards. Through what angle, in radians, should the sprinkler rotate?`,
    choices: [String.raw`\(\frac{3\pi}4\)`, String.raw`\(\frac34\)`, String.raw`\(\frac{8\pi}9\)`, String.raw`\(\frac89\)`, "NOTA"], answer: "D",
    solution: String.raw`A sector with angle \(\theta\) radians occupies the fraction \(\theta/(2\pi)\) of a circle. Multiplying this fraction by the area \(\pi r^2\) gives the sector area \(\frac12 r^2\theta\).

Substitute \(r=15\) and the area \(100\) to get \(100=\frac12(225)\theta\). Multiply by \(2\) and divide by \(225\). The angle is \(\theta=\frac{200}{225}=\frac89\) radians.`,
  },
  {
    id: 21034, number: 971, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Change of Base"],
    question: String.raw`How many of the following expressions are equivalent to \(\log_a(m^2)\) for all positive integers \(a\) and \(m\) with \(a>1\)?

i. \((\log_a m)^2\)

ii. \(\log_{\sqrt a}m\)

iii. \(2\log_a m\)

iv. \(\log_{a^2}m\)

v. \(\log_a(2m)\)`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "C",
    solution: String.raw`By the power rule, \(\log_a(m^2)=2\log_a m\), so iii works. For ii, change the base to \(a\). Since \(\log_a\sqrt a=1/2\), dividing \(\log_a m\) by this value also gives \(2\log_a m\).

One counterexample can eliminate all three remaining expressions. Take \(a=m=3\). The target is \(\log_3 9=2\). Expression i gives \(1^2=1\), iv gives \(\log_9 3=1/2\) and v gives \(\log_3 6<2\).

Only ii and iii work for every allowed pair, giving \(2\) expressions.`,
  },
  {
    id: 21035, number: 972, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Change of Base", "Telescoping"],
    question: String.raw`Find the positive integer \(n\) such that \(\log_2 3\cdot\log_3 4\cdots\log_n(n+1)=8\).`,
    choices: [String.raw`\(15\)`, String.raw`\(127\)`, String.raw`\(255\)`, String.raw`\(1023\)`, "NOTA"], answer: "C",
    solution: String.raw`Change each logarithm to a quotient of natural logarithms. The factor with base \(k\) is \(\frac{\ln(k+1)}{\ln k}\). The first two factors multiply to \(\frac{\ln3}{\ln2}\cdot\frac{\ln4}{\ln3}=\frac{\ln4}{\ln2}\).

Each subsequent denominator cancels the preceding numerator. The product reduces to \(\frac{\ln(n+1)}{\ln2}=\log_2(n+1)\). Setting this equal to \(8\) gives \(n+1=2^8=256\), so \(n=255\).

Alternatively, use the product as the exponent of \(2\). If the remaining factors multiply to \(p\), then \(2^{(\log_2 3)p}=3^p\). Each successive logarithm changes the base to the next integer in the same way, leaving \(n+1=2^8\).`,
  },
  {
    id: 21036, number: 973, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities", "Substitution"],
    question: String.raw`Let \(\theta\) be an angle in the first quadrant. If \(2\sin^2\theta+3\cos^2\theta=3\sin\theta\cos\theta+1\), find the maximum value of \(\cot\theta\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "A",
    solution: String.raw`Replace \(1\) by \(\sin^2\theta+\cos^2\theta\) and subtract these terms from both sides. The equation becomes \(\sin^2\theta+2\cos^2\theta=3\sin\theta\cos\theta\).

Since \(\theta\) is in the first quadrant, \(\sin\theta>0\). Divide by \(\sin^2\theta\) and let \(u=\cos\theta/\sin\theta=\cot\theta\). This gives \(1+2u^2=3u\).

The quadratic factors as \((2u-1)(u-1)=0\), so \(u=1/2\) or \(u=1\). Both are positive, and the larger value occurs at \(\theta=\pi/4\). Thus the maximum is \(1\).`,
  },
  {
    id: 21037, number: 974, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Solve \(3^{2x-1}-4\cdot3^x+12=0\) for real \(x\).`,
    choices: [String.raw`\(\log_3 6\)`, String.raw`\(0\)`, String.raw`\(\log_6 3\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(3^{2x-1}=(3^x)^2/3\). Now the equation is quadratic in \(3^x\). Let \(u=3^x\) to get \(\frac13u^2-4u+12=0\).

Multiply by \(3\) to obtain \(u^2-12u+36=0\). The left side is \((u-6)^2\), so the only possible value is \(u=6\). Returning to \(3^x=6\) gives \(x=\log_3 6\). This is unique because \(3^x\) is strictly increasing.`,
  },
  {
    id: 21038, number: 975, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Polar", difficulty: 1, methods: [],
    question: String.raw`The polar coordinates of a point are \((-6,-\frac{\pi}4)\). Find the rectangular coordinates of the point.`,
    choices: [String.raw`\((3\sqrt2,3\sqrt2)\)`, String.raw`\((3\sqrt2,-3\sqrt2)\)`, String.raw`\((-3\sqrt2,3\sqrt2)\)`, String.raw`\((-3\sqrt2,-3\sqrt2)\)`, "NOTA"], answer: "C",
    solution: String.raw`Use \(x=r\cos\theta\) and \(y=r\sin\theta\), keeping the sign of \(r\). At \(\theta=-\pi/4\), the cosine is \(\sqrt2/2\) and the sine is \(-\sqrt2/2\).

Multiplying each value by \(-6\) gives \(x=-3\sqrt2\) and \(y=3\sqrt2\). The point \((-3\sqrt2,3\sqrt2)\) lies in quadrant II because the negative radius reverses the direction of the quadrant IV ray.`,
  },
  {
    id: 21039, number: 976, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Inverse Functions", difficulty: 1, methods: ["Nested Functions"],
    question: String.raw`Let \(f^{-1}\) and \(g^{-1}\) be the inverse functions of \(f\) and \(g\), respectively. Let \(h(x)=(f\circ g)(x)\). Which expression gives \(h^{-1}(x)\) in general?`,
    choices: [String.raw`\((f^{-1}\circ g^{-1})(x)\)`, String.raw`\((f\circ g^{-1})(x)\)`, String.raw`\((f^{-1}\circ g)(x)\)`, String.raw`\(-(f\circ g)(x)\)`, "NOTA"], answer: "E",
    solution: String.raw`Start with \(y=f(g(x))\). Since \(f\) was applied last, undo it first to get \(f^{-1}(y)=g(x)\). Applying \(g^{-1}\) then gives \(g^{-1}(f^{-1}(y))=x\).

Thus \(h^{-1}=g^{-1}\circ f^{-1}\). Choice A puts the inverses in the wrong order. For example, if \(f(x)=x+1\) and \(g(x)=2x\), the inverse of \(2x+1\) is \((x-1)/2\), whereas A gives \(x/2-1\). For the same functions B gives \(x/2+1\), C gives \(2x-1\) and D gives \(-2x-1\). None of the choices gives the general formula.`,
  },
  {
    id: 21040, number: 977, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 1, methods: ["Law of Cosines"],
    question: String.raw`In \(\triangle ABC\), \(a=5\), \(b=6\) and \(c=7\). Find \(\cos A\).`,
    illustration: { src: "/questions/alpha-2023-nsu-20.svg", alt: "Triangle ABC has A at the lower left, horizontal base c, left side b and opposite side a.", width: 280, height: 190 },
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac57\)`, String.raw`\(\frac67\)`, String.raw`\(\frac56\)`, "NOTA"], answer: "B",
    solution: String.raw`Sides \(b\) and \(c\) meet at angle \(A\), and side \(a\) is opposite it. The law of cosines gives \(a^2=b^2+c^2-2bc\cos A\).

Move \(a^2\) and the cosine term to opposite sides and divide by \(2bc\). This gives \(\cos A=\frac{b^2+c^2-a^2}{2bc}\). Substitution yields \(\frac{36+49-25}{2\cdot6\cdot7}=\frac{60}{84}=\frac57\).`,
  },
  {
    id: 21041, number: 978, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant", "Parity"],
    question: String.raw`Find \(\displaystyle\sum_{k=1}^{2023}\det\begin{pmatrix}\cos\frac{k\pi}2&\sin\frac{k\pi}2\\-\sin\frac{k\pi}2&-\cos\frac{k\pi}2\end{pmatrix}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(-1\)`, String.raw`\(2023\)`, "NOTA"], answer: "B",
    solution: String.raw`Write \(t=k\pi/2\). The product of the diagonal entries is \(-\cos^2 t\) and the product of the other two entries is \(-\sin^2 t\). Subtract the second product from the first to get the determinant \(\sin^2 t-\cos^2 t\).

For odd \(k\), \(t\) is an odd multiple of \(\pi/2\), so \(\sin^2 t=1\) and \(\cos^2 t=0\). This gives \(1\). For even \(k\), \(t\) is a multiple of \(\pi\), so the squares are \(0\) and \(1\), giving \(-1\).

Pair \(k=1\) with \(2\), \(3\) with \(4\), and so on through \(2021\) with \(2022\). Each pair sums to \(0\). The last index, \(2023\), is odd, so the sum is \(1\).`,
  },
  {
    id: 21042, number: 979, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Functions", difficulty: 2, methods: ["Logarithms"],
    question: String.raw`Find the real domain of \(f(x)=\sqrt{\ln(e^x-1)+2}\).`,
    choices: [String.raw`\(x\le\ln(e^2-1)+2\)`, String.raw`\(x\ge\ln(e^2+1)-2\)`, String.raw`\(x\ge(e^2+1)+2\)`, String.raw`\(x\le\ln(e^2-1)-2\)`, "NOTA"], answer: "B",
    solution: String.raw`The logarithm requires \(e^x-1>0\), or \(x>0\). The square root also requires \(\ln(e^x-1)+2\ge0\), so \(\ln(e^x-1)\ge-2\).

Exponentiation preserves the inequality, giving \(e^x-1\ge e^{-2}\). Add \(1\) and take natural logarithms to obtain \(x\ge\ln(1+e^{-2})\). This already ensures \(x>0\) because \(1+e^{-2}>1\).

Rewrite \(1+e^{-2}\) as \((e^2+1)/e^2\). The quotient rule for logarithms gives \(x\ge\ln(e^2+1)-2\). The endpoint is included because the radicand is then zero.`,
  },
  {
    id: 21043, number: 980, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Sequences and Series", difficulty: 1, methods: [],
    question: String.raw`Find the sum \(\displaystyle\sum_{k=10}^{100}5k\).`,
    choices: [String.raw`\(25050\)`, String.raw`\(25025\)`, String.raw`\(25075\)`, String.raw`\(25055\)`, "NOTA"], answer: "B",
    solution: String.raw`Factor out \(5\). The sum of the integers from \(10\) through \(100\) is the sum from \(1\) through \(100\) minus the sum from \(1\) through \(9\).

The integers from \(1\) through \(n\) have average \((n+1)/2\), so their sum is \(n(n+1)/2\). The two sums are \(100(101)/2=5050\) and \(9(10)/2=45\). Restoring the factor of \(5\) gives \(5(5050-45)=25025\).`,
  },
  {
    id: 21044, number: 981, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Find the amplitude \(A\) and phase shift \(\Phi\), respectively, of \(y=5\cos(4x+3\pi)+5\sin(4x)\). Use the form \(y=A\sin(4(x-\Phi))\) with \(A>0\) and \(-\pi/4\le\Phi<\pi/4\).`,
    choices: [String.raw`\(5\sqrt2,-\frac{\pi}{16}\)`, String.raw`\(5\sqrt2,\frac{\pi}3\)`, String.raw`\(5,3\pi\)`, String.raw`\(5\sqrt2,\frac{\pi}{16}\)`, "NOTA"], answer: "D",
    solution: String.raw`Adding \(3\pi\) to the cosine argument adds one full turn and another half turn, so \(\cos(4x+3\pi)=-\cos(4x)\). We have \(y=5(\sin(4x)-\cos(4x))\).

The sine difference identity gives \(\sin(u-\pi/4)=\frac{\sqrt2}2(\sin u-\cos u)\) because \(\sin(\pi/4)=\cos(\pi/4)=\sqrt2/2\). Multiplying by \(5\sqrt2\) and taking \(u=4x\) gives \(y=5\sqrt2\sin(4x-\pi/4)\).

Factor out \(4\) inside the sine. The argument becomes \(4(x-\pi/16)\), so the amplitude is \(5\sqrt2\) and the shift is \(\pi/16\) to the right.`,
  },
  {
    id: 21045, number: 982, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Vectors", difficulty: 1, methods: ["Dot Product"],
    question: String.raw`Let \(\mathbf v=\hat{\mathbf i}+\hat{\mathbf j}\) and \(\mathbf w=\hat{\mathbf i}+2\hat{\mathbf j}\) be two vectors. Find the dot product of \(\mathbf v\) and \(\mathbf w\).`,
    choices: [String.raw`\(-3\)`, String.raw`\(3\)`, String.raw`\(\sqrt3\)`, String.raw`\(0\)`, "NOTA"], answer: "B",
    solution: String.raw`The coefficients of the horizontal and vertical unit vectors give the coordinates. Thus \(\mathbf v=\langle1,1\rangle\) and \(\mathbf w=\langle1,2\rangle\).

To take a dot product, multiply corresponding coordinates and add. The horizontal components contribute \(1\cdot1=1\) and the vertical components contribute \(1\cdot2=2\), so \(\mathbf v\cdot\mathbf w=3\).`,
  },
  {
    id: 21046, number: 983, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Logs and Exponents", difficulty: 3, methods: ["Substitution", "Quadratic Formula"],
    question: String.raw`Let \(a>0\) and \(b>0\) be distinct real numbers. Solve \(a^{2x}+(ab)^x=b^{2x}\) for real \(x\). Which formula gives the solution for every such pair \(a,b\)?`,
    choices: [String.raw`\(\frac{\ln(\sqrt5-1)+\ln2}{\ln a+\ln b}\)`, String.raw`\(\frac{\ln(\sqrt5+1)-\ln2}{\ln b-\ln a}\)`, String.raw`\(\frac{\ln b-\ln a}{\ln2+\ln(\sqrt5-1)}\)`, String.raw`\(\frac{\ln a+\ln b}{\ln2-\ln(\sqrt5-1)}\)`, "NOTA"], answer: "B",
    solution: String.raw`Divide by \(a^{2x}\), which is always positive. Since \((ab)^x/a^{2x}=(b/a)^x\), the equation becomes \(1+(b/a)^x=(b/a)^{2x}\).

Let \(u=(b/a)^x\). The quadratic \(u^2-u-1=0\) has roots \((1\pm\sqrt5)/2\). A positive base raised to a real power gives a positive value, so only \(u=(1+\sqrt5)/2\) works.

Take logarithms of \((b/a)^x=(1+\sqrt5)/2\). The left side gives \(x(\ln b-\ln a)\) and the right gives \(\ln(1+\sqrt5)-\ln2\). Since \(a\ne b\), division gives \(x=\frac{\ln(1+\sqrt5)-\ln2}{\ln b-\ln a}\). If the bases were equal, the divided equation would read \(1+1=1\), with no solution.`,
  },
  {
    id: 21047, number: 984, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Systems of Equations", difficulty: 2, methods: ["Difference of Squares"],
    question: String.raw`Find \(x+y\) if \(\begin{cases}\sqrt x+\sqrt y=12\\x-y=-24.\end{cases}\)`,
    choices: [String.raw`\(104\)`, String.raw`\(122\)`, String.raw`\(72\)`, String.raw`\(74\)`, "NOTA"], answer: "D",
    solution: String.raw`Use the difference of squares to factor \(x-y\) as \((\sqrt x-\sqrt y)(\sqrt x+\sqrt y)\). The second factor is \(12\), so \(12(\sqrt x-\sqrt y)=-24\). Dividing gives \(\sqrt x-\sqrt y=-2\).

Add this to \(\sqrt x+\sqrt y=12\) to obtain \(2\sqrt x=10\). Thus \(\sqrt x=5\) and \(\sqrt y=12-5=7\). Squaring gives \(x=25\) and \(y=49\), so \(x+y=74\).`,
  },
  {
    id: 21048, number: 985, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Inequalities", difficulty: 2, methods: [],
    question: String.raw`Let \(x>0\) and \(y>0\) be two real numbers. Choose the smallest of the following numbers.

\(A=\frac{x}{y+2}\), \(B=\frac{\sqrt5\,x}{\sqrt5\,y+\sqrt{26}}\), \(C=\frac{\sqrt7\,x}{\sqrt7\,y+\sqrt{34}}\), \(D=\frac{x}{y+\sqrt5}\).`,
    choices: [String.raw`\(A\)`, String.raw`\(B\)`, String.raw`\(C\)`, String.raw`\(D\)`, "NOTA"], answer: "B",
    solution: String.raw`Divide the numerator and denominator of \(B\) by \(\sqrt5\) and those of \(C\) by \(\sqrt7\). This gives \(B=\frac{x}{y+\sqrt{26/5}}\) and \(C=\frac{x}{y+\sqrt{34/7}}\).

All four fractions have the same positive numerator and positive denominators. The smallest fraction has the largest denominator. Each denominator is \(y\) plus a positive constant, so compare the squares of those constants.

For \(A,B,C,D\) the squares are \(4\), \(26/5\), \(34/7\) and \(5\), respectively. Since \(26/5>5\) while \(34/7<5\), the largest is \(26/5\). Thus \(B\) is the smallest fraction.`,
  },
  {
    id: 21049, number: 986, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Analytic Geometry", difficulty: 3, methods: [],
    question: String.raw`Find all numbers \(a\) for which the lines \(3x+12y=\frac{25}3\), \(3x-9y+1=0\), and \(ax+y=0\) do not form a triangle.`,
    choices: [String.raw`\(-\frac14\), \(\frac13\), and \(\frac49\)`, String.raw`\(\frac14\), \(-\frac13\), and \(-\frac49\)`, String.raw`\(\frac14\) and \(-\frac13\)`, String.raw`\(-\frac13\) and \(-\frac49\)`, "NOTA"], answer: "B",
    solution: String.raw`A triangle requires three distinct pairwise intersections. It fails to form if two lines are parallel or all three meet at one point. In slope-intercept form the lines are \(y=-\frac14x+\frac{25}{36}\), \(y=\frac13x+\frac19\) and \(y=-ax\).

The first two slopes are different. Matching \(-a\) to either slope makes the third line parallel to that line, giving \(a=1/4\) or \(a=-1/3\).

To see when all three lines meet, equate the first two expressions for \(y\) and multiply by \(36\). This gives \(-9x+25=12x+4\), so \(21x=21\). At \(x=1\) the second line gives \(y=1/3+1/9=4/9\).

The line \(y=-ax\) passes through \((1,4/9)\) when \(a=-4/9\). The full set is \(\{1/4,-1/3,-4/9\}\).`,
  },
  {
    id: 21050, number: 987, division: "Alpha",
    source: { competition: "2023 February NSU Statewide", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Tangency"],
    question: String.raw`The line \(-2x+y+26=0\) is tangent to a circle at \((13,0)\). The line \(2y=x-4\) is tangent to the same circle at \((10,3)\). Find the center of the circle.`,
    choices: [String.raw`\((11,1)\)`, String.raw`\((11,-1)\)`, String.raw`\((3,3)\)`, String.raw`\((23,3)\)`, "NOTA"], answer: "A",
    solution: String.raw`The radius at a point of tangency is perpendicular to the tangent. The tangents \(y=2x-26\) and \(y=x/2-2\) have slopes \(2\) and \(1/2\). Taking negative reciprocals gives the radius slopes \(-1/2\) and \(-2\), respectively.

The center lies on \(y=-\frac12(x-13)\) and \(y-3=-2(x-10)\). These simplify to \(x+2y=13\) and \(2x+y=23\). Twice the second equation minus the first gives \(3x=33\), so \(x=11\) and \(y=23-22=1\). The center is \((11,1)\).

Alternatively, the center is equidistant from the two points of tangency, so it lies on the perpendicular bisector of their chord. The chord has slope \(-1\) and midpoint \((11.5,1.5)\), giving the bisector \(y=x-10\). Inserting this into \(x+2y=13\) again gives \(3x=33\) and the center \((11,1)\).`,
  },
];
