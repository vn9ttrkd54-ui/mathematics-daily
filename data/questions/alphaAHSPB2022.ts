import type { Question } from "@/types/question";

export const alphaAHSPB2022Questions: Question[] = [
  {
    id: 20901, number: 838, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Sequences and Series", difficulty: 1, methods: [],
    question: String.raw`Given an arithmetic sequence where \(a_5=12\) and \(a_9=28\), find \(a_{14}\). Note that \(a_1\) is the first term.`,
    choices: [String.raw`\(44\)`, String.raw`\(48\)`, String.raw`\(52\)`, String.raw`\(56\)`, "NOTA"], answer: "B",
    solution: String.raw`Each step in an arithmetic sequence adds the same number, the common difference \(d\). From the fifth term to the ninth there are \(9-5=4\) steps. Together they increase the value by \(28-12=16\), so \(4d=16\) and \(d=4\).

Starting at \(a_9=28\), take \(14-9=5\) more steps. This gives \(a_{14}=28+5(4)=48\).`,
  },
  {
    id: 20902, number: 839, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Shoelace Theorem"],
    question: String.raw`The area that is enclosed by the triangle on the \(xy\)-plane with vertices \((7,1)\), \((a,b)\), and \((-2,-4)\) can be written in the form \(\frac{\lvert xa+yb+z\rvert}{2}\) where there is no nontrivial common divisor of the integers \(x,y,z\) and where \(x<0\). Find the units digit of the value of \(3\lvert x\rvert+2\lvert y\rvert-\lvert z\rvert\).`,
    choices: [String.raw`\(3\)`, String.raw`\(5\)`, String.raw`\(7\)`, String.raw`\(9\)`, "NOTA"], answer: "C",
    solution: String.raw`Use the shoelace formula. List the vertices in the order given and return to the first one. Multiply each horizontal coordinate by the next vertical coordinate and add. The sum is \(7b-4a-2\). Going the other way, each vertical coordinate times the next horizontal coordinate gives a total of \(a-2b-28\).

Twice the area is the absolute value of the difference of these sums. Subtracting the second from the first gives \(-5a+9b+26\). Its first coefficient is negative as required, and \(5\) and \(9\) already have no common factor greater than \(1\).

Thus \(x=-5\), \(y=9\), and \(z=26\). Taking the absolute values gives \(3(5)+2(9)-26=7\), whose units digit is \(7\).`,
  },
  {
    id: 20903, number: 840, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Analytic Geometry", difficulty: 1, methods: [],
    question: String.raw`The slope of the line that contains the set of all points \((a,b)\) where the area enclosed by the triangle on the \(xy\)-plane with vertices \((7,1)\), \((a,b)\), and \((-2,-4)\) is \(0\) can be written in the form \(\frac cd\) where \(c<d\) are relatively prime positive integers. Find the units digit of the expression \(c+2d\).`,
    choices: [String.raw`\(1\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Take the segment from \((-2,-4)\) to \((7,1)\) as the base. It has positive length, so the triangle has area zero exactly when the height from \((a,b)\) to the line through that base is zero. The line we want is therefore the one through the two fixed points.

Moving from \((-2,-4)\) to \((7,1)\), the rise is \(1-(-4)=5\) and the run is \(7-(-2)=9\). The slope \(\frac59\) is already reduced. Thus \(c+2d=5+2(9)=23\) and the units digit is \(3\).`,
  },
  {
    id: 20904, number: 841, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Sequences and Series", difficulty: 1, methods: ["Infinite Geometric Series"],
    question: String.raw`Find the sum of the following infinite geometric sequence. \(9,4,\frac{16}{9},\frac{64}{81},\frac{256}{729},\ldots\)`,
    choices: [String.raw`\(\frac{81}{4}\)`, String.raw`\(\frac{81}{5}\)`, String.raw`\(\frac{101}{4}\)`, String.raw`\(\frac{101}{5}\)`, "NOTA"], answer: "B",
    solution: String.raw`Divide the second term by the first to get the common ratio \(r=\frac49\). Multiplying \(4\) by \(\frac49\) does give the next term \(\frac{16}{9}\). Since \(\lvert r\rvert<1\), the infinite series converges.

Call its sum \(S\). Multiplying the series by \(\frac49\) shifts every term one place, so \(\frac49S\) is the entire sum after the initial \(9\). Subtracting gives \(\frac59S=9\). Therefore \(S=9\cdot\frac95=\frac{81}{5}\).`,
  },
  {
    id: 20905, number: 842, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Probability", difficulty: 2, methods: ["Inclusion-Exclusion"],
    question: String.raw`At DBHS Mr. Snow has a total of \(64\) math students. Every one of Mr. Snow’s math students takes zero, one, or more of the following foreign language classes — Spanish, French, and/or Japanese. \(39\) of Mr. Snow’s students take Spanish, \(25\) take French, \(13\) take Japanese, \(28\) take Spanish only, \(16\) take French only, and \(7\) take Japanese only. Only \(2\) students take all \(3\) foreign languages.

If Mr. Snow randomly selects one of his math students, what is the probability that they take \(2\) or more foreign language classes?`,
    choices: [String.raw`\(\frac{1}{64}\)`, String.raw`\(\frac{3}{16}\)`, String.raw`\(\frac{5}{16}\)`, String.raw`\(\frac38\)`, "NOTA"], answer: "B",
    solution: String.raw`In the Venn diagram, let \(a\), \(b\), and \(c\) count students in exactly two classes, and let \(d\) count those in none. For Spanish, subtract the \(28\) Spanish-only students and the \(2\) taking all three. This leaves \(a+b=39-28-2=9\).

Doing the same for French gives \(b+c=25-16-2=7\). For Japanese we get \(a+c=13-7-2=4\). Adding these three equations counts each student who takes exactly two classes twice, once for each language. Thus \(2(a+b+c)=9+7+4=20\) and \(10\) students take exactly two.

The \(2\) taking all three qualify as well. We have \(12\) favorable outcomes out of all \(64\) students, including anyone who takes no languages. The probability is \(\frac{12}{64}=\frac3{16}\).
[[solution-diagram:alpha-2022-ahs-5]]`,
  },
  {
    id: 20906, number: 843, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Probability", difficulty: 1, methods: ["Conditional Probability"],
    question: String.raw`At DBHS Mr. Snow has a total of \(64\) math students. Every one of Mr. Snow’s math students takes zero, one, or more of the following foreign language classes — Spanish, French, and/or Japanese. \(39\) of Mr. Snow’s students take Spanish, \(25\) take French, \(13\) take Japanese, \(28\) take Spanish only, \(16\) take French only, and \(7\) take Japanese only. Only \(2\) students take all \(3\) foreign languages.

The probability that Mr. Snow chooses a student who takes Spanish, given that he randomly chooses from the pool of students who take only one of these foreign language classes, can be written in the form \(\frac cd\) where \(c<d\) and \(\frac cd\) is in reduced fraction form with \(d>0\). Find the units digit of the expression \(2c-d\).`,
    choices: [String.raw`\(0\)`, String.raw`\(2\)`, String.raw`\(5\)`, String.raw`\(9\)`, "NOTA"], answer: "C",
    solution: String.raw`The condition limits the pool to students taking exactly one language. The three “only” groups have no overlap, so there are \(28+16+7=51\) eligible students.

Of these, exactly \(28\) take Spanish. The other Spanish students take multiple languages and are outside the pool. The probability is \(\frac{28}{51}\), already reduced because \(28=2^2\cdot7\) and \(51=3\cdot17\) have no common prime factor.

With \(c=28\) and \(d=51\), we get \(2c-d=56-51=5\). Its units digit is \(5\).`,
  },
  {
    id: 20907, number: 844, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Probability", difficulty: 3, methods: ["Conditional Probability"],
    question: String.raw`At DBHS Mr. Snow has a total of \(64\) math students. Every one of Mr. Snow’s math students takes zero, one, or more of the following foreign language classes — Spanish, French, and/or Japanese. \(39\) of Mr. Snow’s students take Spanish, \(25\) take French, \(13\) take Japanese, \(28\) take Spanish only, \(16\) take French only, and \(7\) take Japanese only. Only \(2\) students take all \(3\) foreign languages.

The probability that Mr. Snow chooses a math student who takes French, given that he randomly chooses from the pool of students who do not take Spanish, can be written in the form \(\frac mn\) where \(m<n\) and \(\frac mn\) is in reduced fraction form with \(n>0\). Find the units digit of the expression \(2n-m\).`,
    choices: [String.raw`\(0\)`, String.raw`\(3\)`, String.raw`\(5\)`, String.raw`\(9\)`, "NOTA"], answer: "B",
    solution: String.raw`There are \(64-39=25\) students who do not take Spanish. We need to count the French students in this group. They either take French alone or take French and Japanese only.

In the diagram, the counts for exactly two languages are \(a\) for Spanish and Japanese, \(b\) for Spanish and French, and \(c\) for French and Japanese. Remove the single-language students and the two who take all three from each language total. This gives \(a+b=39-28-2=9\), \(b+c=25-16-2=7\), and \(a+c=13-7-2=4\).

Add the French and Japanese equations and subtract the Spanish equation. The \(a\) and \(b\) terms disappear, leaving \(2c=7+4-9=2\), so \(c=1\).

That gives \(16+1=17\) French students in the eligible group. The reduced probability is \(\frac{17}{25}\). Thus \(2n-m=2(25)-17=33\), whose units digit is \(3\).
[[solution-diagram:alpha-2022-ahs-5]]`,
  },
  {
    id: 20908, number: 845, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`Find the length of the major axis of the conic section \(x^2+2y^2-4x+12y=14\).`,
    choices: [String.raw`\(3\)`, String.raw`\(6\)`, String.raw`\(9\)`, String.raw`\(12\)`, "NOTA"], answer: "D",
    solution: String.raw`Complete the square to see the size of the ellipse. We have \(x^2-4x=(x-2)^2-4\). For the \(y\) terms, first factor out \(2\) so that \(2(y^2+6y)=2(y+3)^2-18\).

Moving the constants to the right gives \((x-2)^2+2(y+3)^2=36\). Divide by \(36\) to get \(\frac{(x-2)^2}{36}+\frac{(y+3)^2}{18}=1\).

The denominators are the squares of the semiaxis lengths. The larger one is \(36\), so the horizontal semimajor axis has length \(6\). The full major axis extends \(6\) units on each side of the center for a length of \(12\).`,
  },
  {
    id: 20909, number: 846, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square", "Distance Formula"],
    question: String.raw`Find the distance between the origin and the center of the conic section \(x^2+2y^2-4x+12y=14\).`,
    choices: [String.raw`\(\sqrt2\)`, String.raw`\(\sqrt5\)`, String.raw`\(\sqrt{13}\)`, String.raw`\(\sqrt{17}\)`, "NOTA"], answer: "C",
    solution: String.raw`Group the terms as \(x^2-4x+2(y^2+6y)=14\). The \(x\) terms need an extra \(4\) to make \((x-2)^2\). Inside the parentheses the \(y\) terms need an extra \(9\), which contributes \(18\) because of the outside factor \(2\).

Adding the same amounts on the right gives \((x-2)^2+2(y+3)^2=36\). The ellipse is centered where the two squared expressions vanish, at \((2,-3)\).

From the origin the horizontal and vertical distances are \(2\) and \(3\). By the Pythagorean theorem the distance is \(\sqrt{2^2+(-3)^2}=\sqrt{13}\).`,
  },
  {
    id: 20910, number: 847, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`Find the distance from the center to either focus of the conic section \(x^2+2y^2-4x+12y=14\).`,
    choices: [String.raw`\(\frac{\sqrt2}{4}\)`, String.raw`\(\frac{3\sqrt2}{2}\)`, String.raw`\(\sqrt2\)`, String.raw`\(3\sqrt2\)`, "NOTA"], answer: "D",
    solution: String.raw`Complete both squares. The \(x\) terms are \((x-2)^2-4\) and the \(y\) terms are \(2(y+3)^2-18\). Adding \(4+18\) to both sides and dividing by \(36\) gives \(\frac{(x-2)^2}{36}+\frac{(y+3)^2}{18}=1\).

This ellipse has squared semiaxis lengths \(a^2=36\) and \(b^2=18\), with \(a>b\). To see how these determine the focal distance \(c\), consider the endpoint of the minor axis. It is equally far from the two foci, and the distances sum to \(2a\), so each distance is \(a\).

One focus, the center, and this endpoint form a right triangle with legs \(c\) and \(b\) and hypotenuse \(a\). Hence \(c^2=a^2-b^2=18\), giving \(c=3\sqrt2\).`,
  },
  {
    id: 20911, number: 848, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Functions", difficulty: 2, methods: ["Even Functions", "Nested Functions"],
    question: String.raw`If \(f(x)\) is an even function, \(g(x)\) is an odd function, and \(h(x)=f(g(x))\), which of the following statements must be true?

I. \(h(x)\) is an even function.

II. \(f(h(x))\) is an odd function.

III. There is not enough information to determine if \(h(x)\) is either odd or even.

IV. \(f(h(x))\) and \(g(h(x))\) are both not odd, and both are not even.`,
    choices: ["I only", "I and II only", "III only", "III and IV only", "NOTA"], answer: "A",
    solution: String.raw`By definition, \(g(-x)=-g(x)\) and \(f(-u)=f(u)\). Replacing \(x\) with \(-x\) in the composition first gives \(h(-x)=f(-g(x))\). Evenness of \(f\) removes the minus sign, leaving \(f(g(x))=h(x)\). Thus I must hold, and III is false.

Now \(h(-x)=h(x)\) means the outer functions \(f\) and \(g\) each get exactly the same input at \(x\) and \(-x\). Both \(f(h(x))\) and \(g(h(x))\) are therefore even, ruling out IV.

An even function can also be odd if it is identically zero, so check whether II is forced. Taking \(f(x)=x^2\) and \(g(x)=x\) gives \(f(h(x))=x^4\). It has value \(1\) at both \(1\) and \(-1\), so it is not odd. Only I must be true.`,
  },
  {
    id: 20912, number: 849, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Conic Sections", difficulty: 1, methods: ["Completing the Square"],
    question: String.raw`Find the vertex of the following parabola. \(x=y^2-6y+9\).`,
    choices: [String.raw`\((0,-3)\)`, String.raw`\((-3,0)\)`, String.raw`\((0,3)\)`, String.raw`\((3,0)\)`, "NOTA"], answer: "C",
    solution: String.raw`The right side is a perfect square because the middle term is \(-2(3)y\) and the constant is \(3^2\). Thus \(x=(y-3)^2\).

The square has minimum value \(0\), attained when \(y=3\). The parabola opens to the right, and this leftmost point is its vertex. Writing the \(x\)-coordinate first gives \((0,3)\).`,
  },
  {
    id: 20913, number: 850, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`Find the number of intersections between the functions \(y=x^2\) and \(y=\sin^2x+\cos^2x\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"], answer: "C",
    solution: String.raw`The Pythagorean identity \(\sin^2x+\cos^2x=1\) holds for every real \(x\), so the second graph is the horizontal line \(y=1\).

At an intersection the first graph must also have height \(1\). Solving \(x^2=1\) gives both \(x=1\) and \(x=-1\). These yield the distinct points \((1,1)\) and \((-1,1)\), so there are \(2\) intersections.`,
  },
  {
    id: 20914, number: 851, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`Solve the following equation for \(x\). \(\log(x^2)-\log(2x)=0\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`Both logarithms require positive arguments. In particular, \(2x>0\) forces \(x>0\), so we may safely cancel a factor of \(x\).

By the quotient rule for logarithms, the equation becomes \(\log\left(\frac{x^2}{2x}\right)=0\), or \(\log(x/2)=0\). A logarithm equals zero exactly when its argument equals \(1\). Thus \(x/2=1\) and \(x=2\). Both original arguments are then \(4\), so the difference is indeed zero.`,
  },
  {
    id: 20915, number: 852, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Polar", difficulty: 3, methods: ["Substitution"],
    question: String.raw`When the equation \(r=2\sin\theta-\cos^2\theta\), with \(r>0\), is converted to rectangular form, it can be written as \(ax^2+by^2+cx+dy+\frac{fx^2}{\sqrt{gx^2+hy^2}}=0\). Use integers \(a,b,c,d,f\) with \(a>0\) and \(\gcd(a,b,c,d,f)=1\). Let \(g,h\) be relatively prime positive integers. Find the value of \(a+2b+3c+4d+5f+6g+7h\).`,
    choices: [String.raw`\(13\)`, String.raw`\(16\)`, String.raw`\(25\)`, String.raw`\(28\)`, "NOTA"], answer: "A",
    solution: String.raw`The polar substitutions are \(x=r\cos\theta\), \(y=r\sin\theta\), and \(x^2+y^2=r^2\). Multiplying the equation by \(r\) gives \(r^2=2r\sin\theta-r\cos^2\theta\).

In the last term, group one cosine with \(r\) to make \(x\). The remaining cosine is \(x/r\), so \(r\cos^2\theta=x^2/r\). The assumption \(r>0\) allows us to write \(r=\sqrt{x^2+y^2}\) and divide by it.

Move all terms to the left to get \(x^2+y^2-2y+\frac{x^2}{\sqrt{x^2+y^2}}=0\). Thus \(a=b=1\), \(c=0\) because there is no linear \(x\) term, and \(d=-2\). The radical term gives \(f=g=h=1\). These coefficients meet both normalization conditions.

The first four weighted terms sum to \(1+2+0-8=-5\). The last three add \(5+6+7=18\), so the requested value is \(13\).`,
  },
  {
    id: 20916, number: 853, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Evaluate the period of the equation \(y=3\sin(2x-\pi)+2\).`,
    choices: [String.raw`\(\frac{\pi}{2}\)`, String.raw`\(\pi\)`, String.raw`\(\frac{3\pi}{2}\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`Sine completes one cycle when its input increases by \(2\pi\). Here the input is \(2x-\pi\), so increasing \(x\) by \(T\) increases the input by exactly \(2T\). The constant \(-\pi\) cancels in that difference.

Set \(2T=2\pi\) to get \(T=\pi\). The vertical stretch by \(3\) and the upward shift by \(2\) leave the length of a cycle unchanged.`,
  },
  {
    id: 20917, number: 854, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Evaluate the phase shift of the equation \(y=3\sin(2x-\pi)+2\) as written.`,
    choices: [String.raw`\(\frac{\pi}{2}\)`, String.raw`\(\pi\)`, String.raw`\(\frac{3\pi}{2}\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`Write the sine input in the form \(B(x-h)\) to read off the horizontal shift \(h\). Factoring out the coefficient of \(x\) gives \(2x-\pi=2(x-\pi/2)\).

The input is zero at \(x=\pi/2\), the point where the sine wave begins its upward crossing of the midline \(y=2\). Thus the phase shift is \(\frac{\pi}{2}\) to the right.`,
  },
  {
    id: 20918, number: 855, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Geometry", difficulty: 1, methods: [],
    question: String.raw`Find the area of the sector whose central angle is \(\frac{2\pi}{3}\) and whose radius is \(\sqrt2\).`,
    choices: [String.raw`\(\frac{2\pi}{3}\)`, String.raw`\(\frac{2\pi\sqrt2}{3}\)`, String.raw`\(\frac{4\pi}{3}\)`, String.raw`\(\frac{4\pi\sqrt2}{3}\)`, "NOTA"], answer: "A",
    solution: String.raw`A full circle subtends \(2\pi\) radians, so an angle of \(\frac{2\pi}{3}\) cuts out exactly one third of the circle. The sector occupies the same fraction of the area.

With radius \(\sqrt2\), the entire circle has area \(\pi(\sqrt2)^2=2\pi\). Taking one third gives a sector area of \(\frac{2\pi}{3}\) square units.`,
  },
  {
    id: 20919, number: 856, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Combinatorics", difficulty: 1, methods: [],
    question: "Find the number of distinct permutations of the letters in the word LEVELS.",
    choices: [String.raw`\(60\)`, String.raw`\(90\)`, String.raw`\(120\)`, String.raw`\(180\)`, "NOTA"], answer: "D",
    solution: String.raw`There are six letters. If we temporarily label the two L’s and the two E’s so we can tell them apart, there are \(6!=720\) arrangements.

Erasing the labels makes the \(2!\) orders of the L’s identical. Independently, the \(2!\) orders of the E’s also look identical. Thus each distinct arrangement was counted \(2!\cdot2!=4\) times. Dividing gives \(\frac{720}{4}=180\).`,
  },
  {
    id: 20920, number: 857, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Find the area of a triangle with side lengths \(4\) and \(6\) with an included angle of \(\frac{5\pi}{6}\).`,
    choices: [String.raw`\(6\)`, String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, "NOTA"], answer: "A",
    solution: String.raw`Take the side of length \(6\) as the base. The height is the perpendicular component of the side of length \(4\), so it equals \(4\sin(5\pi/6)\). For this obtuse angle the altitude lands on the extension of the base.

The supplementary angle is \(\pi/6\), with the same sine, \(\frac12\). Thus the height is \(4\cdot\frac12=2\). Half the base times the height gives an area of \(\frac12(6)(2)=6\).`,
  },
  {
    id: 20921, number: 858, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Function Analysis", difficulty: 2, methods: ["Removable Discontinuity", "Asymptotes"],
    question: String.raw`Let the graph of \(f(x)=\frac{x^3-x}{x^3+3x^2+2x}\) have \(2\) removable discontinuities (holes) at \(x=a\) and \(x=b\) where \(a>b\). It also has a vertical asymptote at \(x=c\) and a horizontal asymptote at \(y=d\). Find the value of the expression \(\lvert3a+2b+c-d\rvert\).`,
    choices: [String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(7\)`, String.raw`\(9\)`, "NOTA"], answer: "B",
    solution: String.raw`Factor the numerator as \(x(x-1)(x+1)\) and the denominator as \(x(x+1)(x+2)\). The original denominator excludes \(0,-1,-2\). Keep track of these values when canceling \(x(x+1)\) to get \(\frac{x-1}{x+2}\).

At \(0\) and \(-1\) the simplified fraction has finite values, so the original graph has holes there. Since \(a>b\), we get \(a=0\) and \(b=-1\). At \(-2\) the remaining denominator vanishes while the numerator is \(-3\), giving the vertical asymptote \(x=-2\) and \(c=-2\).

Writing the simplified fraction as \(1-\frac3{x+2}\) shows that it approaches \(1\) as \(x\) tends to either infinity. Thus \(d=1\). The requested value is \(\lvert3(0)+2(-1)-2-1\rvert=\lvert-5\rvert=5\).`,
  },
  {
    id: 20922, number: 859, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Trigonometry", difficulty: 2, methods: ["Law of Cosines"],
    question: String.raw`Triangle \(ROB\) has \(RO=6\), \(OB=12\), and \(BR=13\). The exact value of the cosine of angle \(R\) can be written in the form \(\frac ab\) where \(a<b\) are relatively prime positive integers. Find the units digit of \(a+b\).`,
    choices: [String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(7\)`, String.raw`\(9\)`, "NOTA"], answer: "C",
    solution: String.raw`The sides meeting at \(R\) have lengths \(6\) and \(13\), and the side opposite \(R\) has length \(12\). Use the Law of Cosines with the opposite side on the left. This gives \(12^2=6^2+13^2-2(6)(13)\cos R\).

Move the cosine term to the left and subtract \(12^2\). Then \(156\cos R=36+169-144=61\), so \(\cos R=\frac{61}{156}\).

The denominator factors as \(2^2\cdot3\cdot13\), and none of those primes divides \(61\). The fraction is reduced, so \(a+b=61+156=217\). The units digit is \(7\).`,
  },
  {
    id: 20923, number: 860, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Probability", difficulty: 1, methods: ["Inclusion-Exclusion"],
    question: String.raw`Given \(P(A)=0.3\), \(P(B)=0.5\), and \(P(A\cap B)=0.1\), find the value of \(P((A\cup B)^c)\). The superscript \(c\) denotes the complement of an event.`,
    choices: [String.raw`\(0.1\)`, String.raw`\(0.2\)`, String.raw`\(0.3\)`, String.raw`\(0.4\)`, "NOTA"], answer: "C",
    solution: String.raw`The event \(A\cup B\) means at least one of \(A\) and \(B\) happens. Adding \(P(A)\) and \(P(B)\) counts the overlap twice, so subtract its probability once. This gives \(P(A\cup B)=0.3+0.5-0.1=0.7\).

Its complement is the region outside both circles, labeled \(c\) in the diagram. The whole sample space has probability \(1\), so the probability of neither event is \(1-0.7=0.3\).
[[solution-diagram:alpha-2022-ahs-23]]`,
  },
  {
    id: 20924, number: 861, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`Given \(P(A)=0.3\), \(P(B)=0.5\), and \(P(A\cap B)=0.1\), find the value of \(P(A^c\cap B)-2P(A\cap B^c)\). The superscript \(c\) denotes the complement of an event.`,
    choices: [String.raw`\(0.1\)`, String.raw`\(0.2\)`, String.raw`\(0.3\)`, String.raw`\(0.4\)`, "NOTA"], answer: "E",
    solution: String.raw`The event \(A^c\cap B\) is the part of \(B\) outside \(A\), labeled \(b\) in the diagram. Remove the shared region from \(B\) to get \(b=0.5-0.1=0.4\).

Similarly, \(A\cap B^c\) is the part of \(A\) outside \(B\), labeled \(a\). Its probability is \(a=0.3-0.1=0.2\).

The requested difference is \(b-2a=0.4-2(0.2)=0\). None of the four numerical choices is zero, so the answer is NOTA.
[[solution-diagram:alpha-2022-ahs-23]]`,
  },
  {
    id: 20925, number: 862, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Sequences and Series", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\displaystyle\sum_{i=6}^{16}i\).`,
    choices: [String.raw`\(96\)`, String.raw`\(121\)`, String.raw`\(136\)`, String.raw`\(145\)`, "NOTA"], answer: "B",
    solution: String.raw`The sum includes both endpoints, so there are \(16-6+1=11\) terms. These consecutive integers form an arithmetic sequence.

Pair the first and last terms to get \(6+16=22\), the next pair to get \(7+15=22\), and continue inward. Each pair averages \(11\), and the unpaired middle term is itself \(11\). Thus all \(11\) terms have an average of \(11\), giving a sum of \(11(11)=121\).`,
  },
  {
    id: 20926, number: 863, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`Evaluate \(\tan 2x\) given that \(\tan x=\frac12\).`,
    choices: [String.raw`\(\frac43\)`, String.raw`\(1\)`, String.raw`\(\frac23\)`, String.raw`\(\frac13\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(2x=x+x\). In the tangent addition formula the numerator becomes \(\tan x+\tan x=2\tan x\), and the denominator becomes \(1-\tan^2x\).

Substituting \(\tan x=\frac12\) gives a numerator of \(2(\frac12)=1\) and a denominator of \(1-(\frac12)^2=\frac34\). Since the denominator is nonzero, \(\tan 2x=1\div\frac34=\frac43\).`,
  },
  {
    id: 20927, number: 864, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Convert \(45^\circ12'900''\) into degrees only, using decimal notation. Find the sum of the digits of the result. The given value is written in degrees, minutes, seconds.`,
    choices: [String.raw`\(9\)`, String.raw`\(12\)`, String.raw`\(15\)`, String.raw`\(18\)`, "NOTA"], answer: "D",
    solution: String.raw`Each degree contains \(60\) minutes, and each minute contains \(60\) seconds. Thus one degree contains \(60\cdot60=3600\) seconds.

The minutes contribute \(\frac{12}{60}=0.2\) degrees, and the seconds contribute \(\frac{900}{3600}=0.25\) degrees. Adding to the whole degrees gives \(45+0.2+0.25=45.45\).

The question asks for the digit sum, so add the digits on both sides of the decimal point. We get \(4+5+4+5=18\).`,
  },
  {
    id: 20928, number: 865, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Vectors", difficulty: 2, methods: ["Dot Product", "Rationalization"],
    question: String.raw`The angle between the vectors \(\langle5,-1\rangle\) and \(\langle4,-4\rangle\) can be written in the form \(\cos^{-1}\!\left(\frac{a\sqrt b}{c}\right)\) when fully simplified in reduced radical form, where \(a,b,c\) are positive integers. Find the value of \(2a+b+2c\).`,
    choices: [String.raw`\(15\)`, String.raw`\(25\)`, String.raw`\(36\)`, String.raw`\(45\)`, "NOTA"], answer: "D",
    solution: String.raw`For two nonzero vectors, the cosine of the angle between them is their dot product divided by the product of their lengths. Here the dot product is \(5(4)+(-1)(-4)=24\).

The lengths are \(\sqrt{5^2+(-1)^2}=\sqrt{26}\) and \(\sqrt{4^2+(-4)^2}=\sqrt{32}\). Their product is \(\sqrt{26\cdot32}=8\sqrt{13}\).

Thus the cosine is \(\frac{24}{8\sqrt{13}}=\frac3{\sqrt{13}}\). Multiply top and bottom by \(\sqrt{13}\) to get \(\frac{3\sqrt{13}}{13}\). Taking inverse cosine now gives the required form, with \(a=3\), \(b=13\), and \(c=13\).

The requested value is \(2(3)+13+2(13)=45\).`,
  },
  {
    id: 20929, number: 866, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Vectors", difficulty: 1, methods: ["Dot Product"],
    question: String.raw`Find the value of \(a\) such that the two vectors \(\langle2,-1\rangle\) and \(\langle a,6\rangle\) are perpendicular.`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "C",
    solution: String.raw`The dot product of two nonzero vectors is the product of their lengths times the cosine of their angle. A right angle has cosine zero, so set the dot product equal to zero.

Multiplying corresponding components and adding gives \(2a+(-1)(6)=0\). Hence \(2a=6\) and \(a=3\). Indeed, at this value the two products are \(6\) and \(-6\), which cancel.`,
  },
  {
    id: 20930, number: 867, division: "Alpha",
    source: { competition: "2022 February AHS-PB Invitational", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Vectors", difficulty: 1, methods: ["Dot Product"],
    question: String.raw`Evaluate the dot product \(\langle2,4\rangle\cdot\langle3,-2\rangle\).`,
    choices: [String.raw`\(-6\)`, String.raw`\(-2\)`, String.raw`\(2\)`, String.raw`\(6\)`, "NOTA"], answer: "B",
    solution: String.raw`A dot product pairs components in the same position. Multiply the first components to get \(2\cdot3=6\). Multiply the second components, keeping the negative sign, to get \(4\cdot(-2)=-8\).

Add those two products to obtain the single number \(6+(-8)=-2\). The negative result also tells us the angle between the vectors is obtuse.`,
  },
];
