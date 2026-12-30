import type { Question } from "@/types/question";

export const alphaBuchholz2022Questions: Question[] = [
  {
    id: 20811, number: 748, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`What is the amplitude of \(\tan(x)\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(\pi\)`, String.raw`\(2021\)`, "NOTA"], answer: "E",
    solution: String.raw`The amplitude of a bounded sinusoidal wave is half the distance between its maximum and minimum values. For tangent, look at what happens as \(x\) approaches \(\pi/2\) from the left.

In \(\tan x=\sin x/\cos x\), the numerator approaches \(1\) while the denominator approaches \(0\) through positive values. The quotient grows without bound. It also takes arbitrarily large negative values on the other side of \(\pi/2\). Tangent has no amplitude, so none of the listed numbers works.`,
  },
  {
    id: 20812, number: 749, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Combinatorics", difficulty: 2, methods: [],
    question: String.raw`How many positive palindromes are there less than \(2021\)?`,
    choices: [String.raw`\(116\)`, String.raw`\(117\)`, String.raw`\(118\)`, String.raw`\(119\)`, "NOTA"], answer: "D",
    solution: String.raw`A palindrome reads the same in both directions. Choose the digits on the left, including any middle digit, and the rest are forced. The first digit cannot be zero.

There are \(9\) one-digit palindromes and \(9\) two-digit palindromes of the form \(\overline{aa}\). A three-digit palindrome \(\overline{aba}\) has \(9\) choices for \(a\) and \(10\) for \(b\), giving \(90\).

Among four-digit palindromes, all \(10\) numbers of the form \(\overline{1bb1}\) work. The only one starting with \(2\) below the cutoff is \(2002\), since the next is \(2112\). The total is \(9+9+90+10+1=119\).`,
  },
  {
    id: 20813, number: 750, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Number Theory", difficulty: 1, methods: ["Difference of Squares"],
    question: String.raw`What is the sum of the prime factors of \(2021\)?`,
    choices: [String.raw`\(57\)`, String.raw`\(90\)`, String.raw`\(2021\)`, String.raw`\(2022\)`, "NOTA"], answer: "B",
    solution: String.raw`Look for a nearby perfect square. Since \(45^2=2025\), we can write \(2021=45^2-2^2\).

The difference of two squares factors as \((45-2)(45+2)=43\cdot47\). Both factors are prime. Their square roots are less than \(7\), and neither is divisible by \(2\), \(3\), or \(5\). The sum is \(43+47=90\).`,
  },
  {
    id: 20814, number: 751, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`The sum of the amplitude, phase shift, and period of \(y=2517\sin(3x+6)+2021\) is in the form \(\frac{a\pi}{b}+c\) where \(a\), \(b\), and \(c\) are all integers and \(a\) and \(b\) are relatively prime with \(b\) being positive. Use the signed phase shift obtained by factoring the given argument. What is \(a-b+c\)?`,
    choices: [String.raw`\(2026\)`, String.raw`\(2519\)`, String.raw`\(2520\)`, String.raw`\(2526\)`, "NOTA"], answer: "E",
    solution: String.raw`Factor the argument as \(3(x+2)\). In the form \(A\sin(B(x-h))+D\), the amplitude is \(\lvert A\rvert\), the phase shift is \(h\), and the period is \(2\pi/\lvert B\rvert\).

The amplitude is \(2517\), the shift is \(-2\) because the graph moves left, and the period is \(2\pi/3\). The vertical shift \(2021\) plays no role. Their sum is \(\frac{2\pi}{3}+2515\).

Thus \(a=2\), \(b=3\), and \(c=2515\). Subtracting \(b\) as requested gives \(2-3+2515=2514\), which is absent from the choices.`,
  },
  {
    id: 20815, number: 752, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Systems of Equations", difficulty: 1, methods: ["Substitution"],
    question: String.raw`“I was born the youngest baby ever” – Zach Hilman. However, Alex disagrees, and believes he was born the youngest baby ever. Right now, Alex is twice the age of Zach. In \(10\) years, Alex will be \(6\) years older than Zach. In \(5\) years, how old will Alex be?`,
    choices: [String.raw`\(8\)`, String.raw`\(12\)`, String.raw`\(13\)`, String.raw`\(17\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(A\) and \(Z\) be the current ages of Alex and Zach. We know \(A=2Z\). In ten years, the age difference will be \((A+10)-(Z+10)=6\).

Both ages increase by the same amount, so the difference is already \(A-Z=6\). Substituting \(A=2Z\) gives \(2Z-Z=6\), or \(Z=6\). Alex is \(12\) now and will be \(12+5=17\) in five years.`,
  },
  {
    id: 20816, number: 753, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`Kira is starting a garden! The border of her garden is defined by the equation \(36x^2+25y^2-72x+100y-764=0\). What is the area she has available to garden in?`,
    choices: [String.raw`\(30\pi\)`, String.raw`\(36\pi\)`, String.raw`\(150\pi\)`, String.raw`\(900\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`Group the variable terms to get \(36(x^2-2x)+25(y^2+4y)=764\). To complete the squares, add \(1\) inside the first parentheses and \(4\) inside the second. The coefficients mean we have added \(36+100\) to the left, so add that amount to the right as well.

This gives \(36(x-1)^2+25(y+2)^2=900\). Divide by \(900\) to obtain \(\frac{(x-1)^2}{25}+\frac{(y+2)^2}{36}=1\).

The denominators are the squares of the ellipse's semiaxis lengths. Those lengths are \(5\) and \(6\), so the area is \(\pi(5)(6)=30\pi\).`,
  },
  {
    id: 20817, number: 754, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Combinatorics", difficulty: 1, methods: [],
    question: "Find the number of distinct permutations in the word SLICKRICK.",
    choices: [String.raw`\(40320\)`, String.raw`\(45360\)`, String.raw`\(90720\)`, String.raw`\(362880\)`, "NOTA"], answer: "B",
    solution: String.raw`If we labeled each letter separately, we could place the nine letters in \(9!\) orders. But I, C, and K each occur twice. Swapping the two I's leaves the visible word unchanged, and the same is true independently for the C's and K's.

Each distinct arrangement was counted \(2!\cdot2!\cdot2!=8\) times. Dividing leaves \(9!/8=362880/8=45360\) arrangements.`,
  },
  {
    id: 20818, number: 755, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Number Theory", difficulty: 2, methods: ["Modular Arithmetic"],
    question: String.raw`How many points \((x,y)\) exist such that \(4x+5y=193\) and \(x\) and \(y\) are positive integers?`,
    choices: [String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(9\)`, String.raw`\(10\)`, "NOTA"], answer: "D",
    solution: String.raw`To get an integer \(x\), we need \(193-5y\) to be divisible by \(4\). Both \(193\) and \(5\) leave remainder \(1\) upon division by \(4\), so \(y\) must leave remainder \(1\) as well.

Start with \(y=1\), which gives \(x=47\). Each increase of \(4\) in \(y\) raises \(5y\) by \(20\), so \(x\) decreases by \(5\). All candidates therefore have \(y=1+4k\) and \(x=47-5k\) for integers \(k\ge0\).

The last positive \(x\) occurs at \(k=9\), when \(x=2\). Counting \(k=0\) through \(9\) gives \(10\) points.`,
  },
  {
    id: 20819, number: 756, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Algebra", difficulty: 1, methods: [],
    question: String.raw`Mr. Lu is whipping up some of his famous Mu Lu Juice. Right now, he has \(20\) liters of a solution that is \(35\%\) Mu Lu Juice and \(65\%\) water. He adds \(30\) liters of a different solution of Mu Lu Juice and water. He now has \(50\) liters of a solution that is \(20\%\) Mu Lu Juice and \(80\%\) water. What percentage of the \(30\) liters of solution was Mu Lu Juice?`,
    choices: [String.raw`\(5\%\)`, String.raw`\(7\%\)`, String.raw`\(10\%\)`, String.raw`\(20\%\)`, "NOTA"], answer: "C",
    solution: String.raw`Track just the amount of pure juice. Mr. Lu starts with \(20(0.35)=7\) liters of juice. The final mixture contains \(50(0.20)=10\) liters of juice.

The added solution must have supplied the difference, \(10-7=3\) liters. Those \(3\) liters came from the \(30\) liters added, so the concentration of the added solution is \(3/30=0.10\), or \(10\%\).`,
  },
  {
    id: 20820, number: 757, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Sequences and Series", difficulty: 3, methods: ["Partial Fractions", "Telescoping"],
    question: String.raw`What is the sum \(\sum_{n=2}^{\infty}\frac{1}{n^2+n-2}\)?`,
    choices: [String.raw`\(\frac59\)`, String.raw`\(\frac{11}{18}\)`, String.raw`\(\frac53\)`, String.raw`\(\frac{11}{6}\)`, "NOTA"], answer: "B",
    solution: String.raw`The denominator factors as \((n-1)(n+2)\). The factors differ by \(3\), so subtracting their reciprocals gives \(\frac1{n-1}-\frac1{n+2}=\frac3{(n-1)(n+2)}\). Multiply this difference by \(1/3\) to get the original term.

Sum from \(n=2\) to \(N\). Inside the factor \(1/3\), the positive reciprocals have denominators \(1\) through \(N-1\), and the negative ones have denominators \(4\) through \(N+2\). Every denominator in the overlap cancels.

The first three terms left are \(1+\frac12+\frac13\). The last three are \(-\frac1N-\frac1{N+1}-\frac1{N+2}\) and tend to zero. The infinite sum is therefore \(\frac13(1+\frac12+\frac13)=\frac{11}{18}\).`,
  },
  {
    id: 20821, number: 758, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`What is the value of \(\cos(13131^\circ)\sin(4869^\circ)\) \(+\sin(13131^\circ)\cos(4869^\circ)\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac{\sqrt2}{2}\)`, String.raw`\(\frac{\sqrt3}{2}\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`The two products have the pattern \(\cos A\sin B+\sin A\cos B\). The sine addition formula combines them into \(\sin(A+B)\).

The angle sum is \(13131^\circ+4869^\circ=18000^\circ\). Since this is exactly \(50\) full turns of \(360^\circ\), the value is \(\sin 0^\circ=0\).`,
  },
  {
    id: 20822, number: 759, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Trigonometry", difficulty: 3, methods: ["Pythagorean Theorem", "Trigonometric Identities"],
    question: String.raw`Triangle \(ABC\) has sides \(AB=30\), \(BC=72\) and \(AC=78\). Point \(D\) is placed on side \(BC\) such that \(BD=40\) and \(CD=32\). What is \(\sin(\angle CAD)\)?`,
    choices: [String.raw`\(\frac{16}{65}\)`, String.raw`\(\frac4{13}\)`, String.raw`\(\frac45\)`, String.raw`\(\frac{12}{13}\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(30^2+72^2=78^2\), triangle \(ABC\) is right at \(B\). Triangle \(ABD\) shares that right angle, so \(AD=\sqrt{30^2+40^2}=50\).

Let \(\alpha=\angle BAC\) and \(\beta=\angle BAD\). In the larger triangle, \(\sin\alpha=72/78=12/13\) and \(\cos\alpha=30/78=5/13\). In the smaller one, \(\sin\beta=40/50=4/5\) and \(\cos\beta=30/50=3/5\).

The ray \(AD\) lies inside \(\angle BAC\), so \(\angle CAD=\alpha-\beta\). Use \(\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta\). The result is \(\frac{12}{13}\cdot\frac35-\frac5{13}\cdot\frac45=\frac{16}{65}\).`,
  },
  {
    id: 20823, number: 760, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Function Analysis", difficulty: 2, methods: ["Asymptotes", "Removable Discontinuity"],
    question: String.raw`How many asymptotes does the function \(\frac{x^3+x^2-10x+8}{x^2+x-6}\) have?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`The denominator factors as \((x-2)(x+3)\). The numerator also vanishes at \(x=2\), and dividing it by \(x-2\) gives \(x^2+3x-4\).

After canceling \(x-2\), we have \(\frac{x^2+3x-4}{x+3}\). This has a finite value at \(2\), so the original graph has a hole there. At \(-3\), the numerator is \(-4\) while the denominator is zero, giving one vertical asymptote.

Divide to write the reduced function as \(x-\frac4{x+3}\). The fraction tends to zero at both ends, so the line \(y=x\) is the slant asymptote. Together with \(x=-3\), that makes \(2\) asymptotes.`,
  },
  {
    id: 20824, number: 761, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Simplify \((2\cos^2(x)-1)\left(\frac{2\tan(x)}{\frac{\cos(2x)}{\cos^2(x)}}\right)\), where defined.`,
    choices: [String.raw`\(\cos(x)\)`, String.raw`\(\cos(2x)\)`, String.raw`\(\sin(x)\)`, String.raw`\(\sin(2x)\)`, "NOTA"], answer: "D",
    solution: String.raw`The first factor is \(\cos(2x)\) by the cosine double-angle formula. To divide by \(\cos(2x)/\cos^2x\) in the other factor, multiply by \(\cos^2x/\cos(2x)\).

Where the original expression is defined, both \(\cos x\) and \(\cos(2x)\) are nonzero. Cancel \(\cos(2x)\) to leave \(2\tan x\cos^2x\).

Replacing \(\tan x\) with \(\sin x/\cos x\) leaves \(2\sin x\cos x\). The sine double-angle formula gives \(\sin(2x)\).`,
  },
  {
    id: 20825, number: 762, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms"],
    question: String.raw`What is the domain of the function \(\sqrt{\log_\pi(\log_3(\log_5(x)))}\)?`,
    choices: [String.raw`\([5,\infty)\)`, String.raw`\([\pi^3,\infty)\)`, String.raw`\([125,\infty)\)`, String.raw`\([\pi^{125},\infty)\)`, "NOTA"], answer: "C",
    solution: String.raw`Work inward from the square root. Its radicand must satisfy \(\log_\pi(\log_3(\log_5 x))\ge0\). All three bases exceed \(1\), so exponentiating at each step preserves the inequality.

The argument of the outer logarithm must be at least \(\pi^0=1\). Thus \(\log_3(\log_5 x)\ge1\), which gives \(\log_5 x\ge3^1=3\). In turn this requires \(x\ge5^3=125\).

At \(125\) the logarithms give \(3\), then \(1\), then \(0\), so the square root is defined there. Larger inputs also work, giving the domain \([125,\infty)\).`,
  },
  {
    id: 20826, number: 763, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square", "Asymptotes"],
    question: String.raw`What is an equation of an asymptote of the equation \(2x^2-3y^2+4x-18y-31=0\)?`,
    choices: [String.raw`\(y=\frac23x+\frac{11}3\)`, String.raw`\(y=\frac49x+\frac{31}9\)`, String.raw`\(y=-\frac49x+\frac{23}9\)`, String.raw`\(y=-\frac23x+\frac73\)`, "NOTA"], answer: "E",
    solution: String.raw`Group the terms as \(2(x^2+2x)-3(y^2+6y)=31\). Completing the squares adds \(2(1)-3(9)=-25\) to each side. This gives \(2(x+1)^2-3(y+3)^2=6\).

The hyperbola has center \((-1,-3)\). To find its asymptotes, replace the constant on the right by zero, giving \(3(y+3)^2=2(x+1)^2\).

Taking square roots gives the two lines \(y+3=\pm\sqrt{\frac23}(x+1)\). Both slopes are irrational, while all four listed slopes are rational. None of the choices A through D is an asymptote.`,
  },
  {
    id: 20827, number: 764, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Trigonometry", difficulty: 4, methods: ["Symmetry"],
    question: String.raw`How many times do the graphs \(y=\sin(x)\) and \(y=\frac{x}{100}\) intersect?`,
    choices: [String.raw`\(61\)`, String.raw`\(62\)`, String.raw`\(63\)`, String.raw`\(64\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(\lvert\sin x\rvert\le1\), all intersections satisfy \(-100\le x\le100\). Both functions are odd, so every positive solution has a negative partner. The origin is also an intersection.

For \(x>0\), only the positive arches of sine can contribute. These run from \(2k\pi\) to \((2k+1)\pi\). We have \(31\pi<100<32\pi\), so there are exactly \(16\) such arches, for \(k=0\) through \(15\). Each peak lies above the line since its height is \(1\) and its \(x\)-coordinate is less than \(100\).

At each nonzero endpoint, sine is zero and the line is above it. Consequently every arch after the first has a crossing on either side of its peak. There cannot be a third crossing on the same arch, since the arch curves strictly downward and lies above the chord joining any two points on it.

The first arch starts on the line at \(0\), so it contributes just one positive crossing, after the peak. The positive count is \(1+2(15)=31\). Including the negative partners and the origin gives \(2(31)+1=63\).`,
  },
  {
    id: 20828, number: 765, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Trigonometry", difficulty: 2, methods: ["Pythagorean Theorem", "Law of Cosines"],
    question: String.raw`Right triangle \(ZLU\) with a right angle at \(L\) has side \(ZL=7\) and side \(LU=24\). Point \(W\) is placed inside the triangle such that \(WZ=5\) and \(m\angle WZU=60^\circ\). What is the length of \(UW\)?`,
    choices: [String.raw`\(15\sqrt2\)`, String.raw`\(5\sqrt{19}\)`, String.raw`\(10\sqrt5\)`, String.raw`\(5\sqrt{21}\)`, "NOTA"], answer: "D",
    solution: String.raw`First use the right angle at \(L\) to find the hypotenuse \(ZU=\sqrt{7^2+24^2}=25\).

Now focus on triangle \(WZU\). We know two sides, \(WZ=5\) and \(ZU=25\), and the angle between them, \(60^\circ\). The law of cosines gives \(UW^2=5^2+25^2-2(5)(25)\cos60^\circ\).

With \(\cos60^\circ=1/2\), we get \(UW^2=25+625-125=525\). Take the positive square root to obtain \(UW=\sqrt{25\cdot21}=5\sqrt{21}\).`,
  },
  {
    id: 20829, number: 766, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Analytic Geometry", difficulty: 1, methods: ["Absolute Value", "Symmetry"],
    question: String.raw`What is the area of the shape defined by the inequality \(\lvert x\rvert+\lvert y\rvert<32\)?`,
    choices: [String.raw`\(32\)`, String.raw`\(64\)`, String.raw`\(1024\)`, String.raw`\(2048\)`, "NOTA"], answer: "D",
    solution: String.raw`In the first quadrant the inequality becomes \(x+y<32\). Its boundary line crosses the axes at \((32,0)\) and \((0,32)\), so the part in that quadrant is a right triangle with legs \(32\) and \(32\).

Absolute values make the region symmetric about both axes. The four congruent triangles have total area \(4\cdot\frac12\cdot32^2=2048\). Excluding the boundary lines does not change the area.`,
  },
  {
    id: 20830, number: 767, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`Simplify \(\frac{\sin^2(x)+\cos(2x)+2\cos^2(x)}{3\cos(x)}\), where defined.`,
    choices: [String.raw`\(\cos(x)\)`, String.raw`\(\sin(x)\)`, String.raw`\(\cos(2x)\)`, String.raw`\(3\cos(x)\)`, "NOTA"], answer: "A",
    solution: String.raw`Use the form of the double-angle identity that involves both squares, \(\cos(2x)=\cos^2x-\sin^2x\). Substituting this in the numerator cancels the original \(\sin^2x\) with \(-\sin^2x\).

The remaining numerator is \(\cos^2x+2\cos^2x=3\cos^2x\). Wherever the original denominator \(3\cos x\) is nonzero, division leaves \(\cos x\).`,
  },
  {
    id: 20831, number: 768, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Probability", difficulty: 3, methods: ["Conditional Probability"],
    question: String.raw`Jack has \(3\) coins with an equal chance of landing on either side. One coin has tails on both sides, one has heads on one side and tails on the other, and one has heads on both sides. He picks one at random and flips it. Given it is heads, what is the probability that the next flip of that coin is also heads?`,
    choices: [String.raw`\(\frac13\)`, String.raw`\(\frac12\)`, String.raw`\(\frac23\)`, String.raw`\(\frac56\)`, "NOTA"], answer: "D",
    solution: String.raw`Imagine labeling each of the six faces. Since Jack picks the coin at random and either side is equally likely, all six faces are equally likely to land face up.

Only three faces show heads. Two belong to the double-headed coin, and one belongs to the ordinary coin. Given the first head, the probability of having the double-headed coin is therefore \(2/3\), and the probability of having the ordinary coin is \(1/3\).

On the next flip, the double-headed coin gives heads with probability \(1\), and the ordinary coin gives heads with probability \(1/2\). Weighting by the chances of holding each coin gives \(\frac23\cdot1+\frac13\cdot\frac12=\frac56\).`,
  },
  {
    id: 20832, number: 769, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Function Analysis", difficulty: 2, methods: [],
    question: String.raw`How many of these functions are one-to-one?

I. \(y=\ln(\ln(x))\)

II. \(y=\cos(\sin(x))\)

III. \(y=2(x-1)^3\)

IV. \(y=x\cdot2^x\)

V. \(y=5\)`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`A function is one-to-one if distinct inputs always give distinct outputs. A strictly increasing function passes this test. To show that a function fails, a single pair of different inputs with equal outputs suffices.

I. On the domain \(x>1\), both applications of \(\ln\) preserve strict order. The composition is strictly increasing.

II. At both \(0\) and \(\pi\), the inner sine is \(0\), so the output is \(\cos0=1\).

III. Subtracting \(1\), cubing, and multiplying by \(2\) each preserve strict order. Thus this function is strictly increasing.

IV. At \(x=-1\) the value is \(-1/2\), and at \(x=-2\) it is \(-2/4=-1/2\) again.

V. Every input gives \(5\). Only I and III are one-to-one, for a total of \(2\).`,
  },
  {
    id: 20833, number: 770, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Simplification", difficulty: 1, methods: ["Completing the Square"],
    question: String.raw`Given \(f(x)=\frac{9x^2+30x+29}{3x+5}\), what is \(f(2021)\), rounded to the nearest integer?`,
    choices: [String.raw`\(2021\)`, String.raw`\(6068\)`, String.raw`\(6069\)`, String.raw`\(18{,}219\)`, "NOTA"], answer: "B",
    solution: String.raw`The square of the denominator is \((3x+5)^2=9x^2+30x+25\), just \(4\) less than the numerator. Rewrite the numerator as \((3x+5)^2+4\) and divide each term by \(3x+5\).

We now have \(f(x)=3x+5+\frac4{3x+5}\). At \(x=2021\), the integer part is \(3(2021)+5=6068\). The remaining fraction \(4/6068\) is less than \(1/2\), so the nearest integer is \(6068\).`,
  },
  {
    id: 20834, number: 771, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    question: String.raw`What is the value of the determinant of the matrix \(\begin{bmatrix}3&7&5\\2&4&1\\9&6&7\end{bmatrix}\)?`,
    choices: [String.raw`\(-124\)`, String.raw`\(-89\)`, String.raw`\(-56\)`, String.raw`\(-19\)`, "NOTA"], answer: "B",
    solution: String.raw`Expand along the first row, with signs \(+,-,+\). For each entry, delete its row and column and take the determinant of the remaining \(2\times2\) matrix. This smaller determinant is the main diagonal product minus the other diagonal product.

For the \(3\), we get \(4\cdot7-1\cdot6=22\). For the \(7\), we get \(2\cdot7-1\cdot9=5\). For the \(5\), we get \(2\cdot6-4\cdot9=-24\).

With the alternating signs, the determinant is \(3(22)-7(5)+5(-24)\). This gives \(66-35-120=-89\).`,
  },
  {
    id: 20835, number: 772, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Geometry", difficulty: 3, methods: ["Pythagorean Theorem"],
    question: String.raw`Circle \(O\) has two chords \(AB\) and \(CD\) that intersect at point \(E\). \(AE\) is \(12\), \(BE\) is \(2\), and \(CE\) is \(6\). \(AB\) and \(CD\) intersect at a right angle. How far away is point \(E\) from the center of circle \(O\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(\sqrt{24}\)`, String.raw`\(5\)`, String.raw`\(\sqrt{26}\)`, "NOTA"], answer: "D",
    solution: String.raw`The intersecting chords theorem gives \(AE\cdot BE=CE\cdot DE\). Thus \(12(2)=6\cdot DE\) and \(DE=4\).

Place \(E\) at the origin with the perpendicular chords on the coordinate axes. Take \(A=(-12,0)\) and \(B=(2,0)\), so their midpoint is \((-5,0)\). Similarly take \(C=(0,6)\) and \(D=(0,-4)\), whose midpoint is \((0,1)\).

The center lies on both perpendicular bisectors. The bisector of \(AB\) is \(x=-5\), and that of \(CD\) is \(y=1\), so \(O=(-5,1)\). Its distance from \(E\) is \(\sqrt{(-5)^2+1^2}=\sqrt{26}\).`,
  },
  {
    id: 20836, number: 773, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Probability", difficulty: 2, methods: ["Conditional Probability"],
    question: String.raw`Jeffery is playing on a game show where he is trying to win a car. There are \(4\) doors, one of which has a car behind it and the other three of which have trash cans behind them. Jeffery picks a door at random. The host always opens an unchosen door known to have a trash can behind it and offers Jeffery the option to switch doors. If he does not switch, what is the probability that the door he chose has the car behind it?`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac13\)`, String.raw`\(\frac38\)`, String.raw`\(\frac23\)`, "NOTA"], answer: "A",
    solution: String.raw`Jeffery's first choice has a \(1/4\) chance of being the car. If he chose the car, all three other doors have trash cans. If he chose a trash can, two of the other doors still have trash cans.

In either case the host can and always will show a trash can. Seeing that happen rules out none of the original possibilities for Jeffery's choice. Since he keeps his door, he wins exactly when his first choice was correct, with probability \(1/4\).`,
  },
  {
    id: 20837, number: 774, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Number Theory", difficulty: 3, methods: ["Difference of Squares"],
    question: String.raw`What is the sum of the digits of the greatest prime divisor of \(11^4+324\)?`,
    choices: [String.raw`\(5\)`, String.raw`\(10\)`, String.raw`\(13\)`, String.raw`\(23\)`, "NOTA"], answer: "B",
    solution: String.raw`Notice \(324=18^2\). We can turn the sum of squares \(121^2+18^2\) into a difference of squares by adding and subtracting the cross term \(2(121)(18)\). That cross term is \(66^2\) because \(121=11^2\) and \(2(18)=6^2\).

This gives \(139^2-66^2\), which factors as \((139-66)(139+66)=73\cdot205\). Since \(205=5\cdot41\), both of its factors are smaller than \(73\).

To check \(73\) is prime, it suffices to test the primes below \(9\) since \(9^2>73\). None of \(2,3,5,7\) divides it. The greatest prime divisor is \(73\), whose digits sum to \(7+3=10\).`,
  },
  {
    id: 20838, number: 775, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Trigonometry", difficulty: 3, methods: ["Law of Sines", "Trigonometric Identities"],
    question: String.raw`Triangle \(ABC\) has angles \(A=120^\circ\), \(B=45^\circ\), and \(C=15^\circ\). The angle bisector of angle \(A\) is drawn and extended to side \(BC\). It intersects side \(BC\) at point \(D\), and \(AD=6\). What is the area of triangle \(ABD\)? (Hint: you will need \(\sin(75^\circ)\) or \(\sin(15^\circ)\) in your computations. Consider angle addition or subtraction to find these.)`,
    choices: [String.raw`\(\frac{27-9\sqrt3}{2}\)`, String.raw`\(\frac{9\sqrt6-9\sqrt2}{2}\)`, String.raw`\(\frac{9\sqrt6+9\sqrt2}{2}\)`, String.raw`\(\frac{27+9\sqrt3}{2}\)`, "NOTA"], answer: "D",
    solution: String.raw`In triangle \(ABD\), the angle at \(A\) is half of \(120^\circ\), or \(60^\circ\). The angle at \(B\) is still \(45^\circ\), leaving \(75^\circ\) at \(D\).

The known side \(AD=6\) is opposite \(45^\circ\). The law of sines gives \(\frac{BD}{\sin60^\circ}=\frac6{\sin45^\circ}\). Hence \(BD=6\frac{\sqrt3/2}{\sqrt2/2}=3\sqrt6\).

The angle between \(AD\) and \(BD\) is \(75^\circ\). Use \(\sin(45^\circ+30^\circ)\) to get \(\sin75^\circ=\frac{\sqrt2}{2}\cdot\frac{\sqrt3}{2}+\frac{\sqrt2}{2}\cdot\frac12\). This is \((\sqrt6+\sqrt2)/4\).

The area is \(\frac12(6)(3\sqrt6)\sin75^\circ\). Multiplying out gives \(\frac{9(6+2\sqrt3)}4=\frac{27+9\sqrt3}2\).`,
  },
  {
    id: 20839, number: 776, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Matrices", difficulty: 1, methods: ["Determinant", "Matrix Inverse"],
    question: String.raw`Eric is having trouble finding the inverse of a matrix. Help him by finding the inverse of the matrix \(\begin{bmatrix}18&42\\15&35\end{bmatrix}\).`,
    choices: [String.raw`\(\begin{bmatrix}35&-42\\-15&18\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}7&-\frac{42}5\\-3&-\frac{18}5\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-18&15\\42&-35\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}\frac72&-\frac{21}5\\-\frac32&-\frac95\end{bmatrix}\)`, "NOTA"], answer: "E",
    solution: String.raw`A square matrix has an inverse exactly when its determinant is nonzero. For a \(2\times2\) matrix, subtract the product on the second diagonal from the product on the main diagonal.

Here \(18\cdot35=630\) and \(42\cdot15=630\). The determinant is \(630-630=0\), so the matrix is singular. In fact the first row is \(6/5\) times the second. No inverse exists, so none of the listed matrices works.`,
  },
  {
    id: 20840, number: 777, division: "Alpha",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Algebra", difficulty: 1, methods: [],
    question: String.raw`Mr. Frazer is cutting team sets from a sheet of paper. Every time he makes a cut, he separates one team set from the piece of paper. Each cut takes the same amount of time. It takes him \(2\) minutes to separate a sheet of paper with \(4\) team sets on it. How many minutes would it take him to separate a sheet of paper with \(10\) team sets on it?`,
    choices: [String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(8\)`, "NOTA"], answer: "C",
    solution: String.raw`Once Mr. Frazer has cut off all but one of the sets, the remaining piece is already the last set. Thus separating \(n\) sets takes \(n-1\) cuts.

Four sets require \(3\) cuts in \(2\) minutes, so each cut takes \(2/3\) of a minute. Ten sets require \(9\) cuts, for a total of \(9\cdot\frac23=6\) minutes.`,
  },
];
