import type { Question } from "@/types/question";

const chilesStatewide2025Source = {
  competition: "2025 Chiles Statewide",
  event: "Algebra 2 Individual",
};

// Chiles Statewide Competition, January 11, 2025. Source #9 uses the corrected edition.
export const thetaQuestions: Question[] = [
  {
    id: 30001, number: 1, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: ["Tangency"],
    source: { ...chilesStatewide2025Source, questionNumber: 1 },
    question: String.raw`When graphed on the real \(xy\)-plane, the graphs of \((x-1)^2+(y+3)^2=4\) and \(x=3\) intersect at how many distinct points?`,
    choices: ["0", "1", "2", "3", "NOTA"], answer: "B",
    solution: String.raw`The line is vertical, so compare its horizontal distance from the center with the radius. At a distance of exactly one radius, the horizontal displacement uses up the entire squared distance, leaving zero vertical displacement.
The first equation is a circle whose center is at \((1,-3)\) and radius \(2\). That means the circle contains the point \((3,-3)\), through which \(x=3\) passes. To check that this is the only intersection, substitute \(x=3\):
\[(3-1)^2+(y+3)^2=4\quad\Longrightarrow\quad(y+3)^2=0.\]
Thus \(y=-3\) is the only possibility. The line \(x=3\) is tangent to the circle at \((3,-3)\), so there is \(\boxed{1}\) distinct intersection point.`,
  },
  {
    id: 30002, number: 2, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Remainder Theorem"],
    source: { ...chilesStatewide2025Source, questionNumber: 2 },
    question: String.raw`The polynomial \(P=3x^3-9x^2+kx-18\) has \((x-3)\) as a factor. Which is also a factor of the polynomial \(P\)?`,
    choices: [String.raw`\(x^2+2\)`, String.raw`\(3x+6\)`, String.raw`\(3x^2-6\)`, String.raw`\(x^2-2x\)`, "NOTA"], answer: "A",
    solution: String.raw`The first two terms already give \(3x^2(x-3)\). The remaining linear expression \(kx-18\) must therefore also be a multiple of \(x-3\). Its constant term tells us that multiple is \(6(x-3)\).
Since \((x-3)\) is a factor, \(P(3)=0\). Thus \(81-81+3k-18=0\), and \(k=6\).
\[\begin{aligned}
&P=3x^3-9x^2+6x-18\\
&=3x^2(x-3)+6(x-3)=3(x^2+2)(x-3).
\end{aligned}\]
Of the choices, \(\boxed{x^2+2}\) is a factor.`,
  },
  {
    id: 30003, number: 3, division: "Theta", topic: "Rate of Change", difficulty: 1, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 3 },
    question: String.raw`A car travels \(\frac{x}{12}\) feet in \(y\) seconds. If this rate is maintained, then in \(6\) seconds, how many yards does the car travel?`,
    choices: [String.raw`\(\frac{x}{6y}\)`, String.raw`\(\frac{x}{36y}\)`, String.raw`\(\frac{xy}{36}\)`, String.raw`\(\frac{4x}{y}\)`, "NOTA"], answer: "A",
    solution: String.raw`The rate is \(\frac{x}{12y}\) feet per second. In \(6\) seconds the car travels \(\frac{x}{2y}\) feet. Dividing by \(3\) feet per yard gives \(\boxed{\frac{x}{6y}}\) yards.
As a unit check, write the whole calculation as \[\frac{x}{12}\,\text{ft}\cdot\frac{6\,\text{s}}{y\,\text{s}}\cdot\frac{1\,\text{yd}}{3\,\text{ft}}.\] Both seconds and feet cancel, leaving yards.`,
  },
  {
    id: 30004, number: 4, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: ["Change of Base"],
    source: { ...chilesStatewide2025Source, questionNumber: 4 },
    question: String.raw`For \(y=\log16\div\log\left(\frac18\right)\), give the value of \(120-12y\).`,
    choices: ["140", "136", "104", "98", "NOTA"], answer: "B",
    solution: String.raw`Both logarithms have the same base. Using \(16=2^4\) and \(\frac18=2^{-3}\), the logarithm power rule gives
\[y=\frac{\log(2^4)}{\log(2^{-3})}=\frac{4\log2}{-3\log2}=-\frac43.\]
So \(120-12y=120-12\left(-\frac43\right)=\boxed{136}\).
Change of base gives a second interpretation. The value of \(y\) is the exponent satisfying \((1/8)^y=16\). In powers of two this reads \(2^{-3y}=2^4\), which explains the negative sign.`,
  },
  {
    id: 30005, number: 5, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 5 },
    question: String.raw`A jar contains \(n\) ounces of a solution which is \(n\%\) sugar. Assume \(0<n<50\), and all ounces and percentages are measured by mass. How many ounces of pure sugar must be added to make the resultant solution \(2n\%\) sugar?`,
    choices: [String.raw`\(\frac{50n}{50-n}\)`, String.raw`\(\frac n{50}\)`, String.raw`\(\frac{100n}{100-n}\)`, String.raw`\(\frac{n^2}{100-2n}\)`, "NOTA"], answer: "D",
    solution: String.raw`Adding pure sugar leaves the mass of everything else unchanged. This gives a second way to set up the problem. If \(x\) ounces are added, then \(n(1-n/100)=(n+x)(1-2n/100)\).
If there are \(n\) ounces, and \(n\%\) is sugar, then there is \(\frac{n}{100}(n)=\frac{n^2}{100}\) ounces of sugar. If we add \(x\) ounces of pure sugar, the sugar mass becomes \(\frac{n^2}{100}+x\) and the total mass becomes \(n+x\). Therefore
\[\frac{n^2/100+x}{n+x}=\frac{2n}{100}.\]
Multiplying by \(100(n+x)\) gives
\[n^2+100x=2n^2+2nx,\qquad x(100-2n)=n^2.\]
Thus \(x=\boxed{\frac{n^2}{100-2n}}\) ounces. The assumption \(0<n<50\) makes this a positive, finite amount and keeps the target percentage below \(100\%\).`,
  },
  {
    id: 30006, number: 6, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 6 },
    question: String.raw`Fifteen of the first \(20\) questions of a test were answered correctly by Ralph. On the rest of the test, Ralph answered \(\frac13\) of the questions correctly. He answered \(50\%\) correctly in all, of the \(T\) total questions. If he had answered \(X\) more of the questions correctly (out of the \(T\) total) he would have gotten \(60\%\) correct. Find the value of \(X\).`,
    choices: ["5", "8", "10", "12", "NOTA"], answer: "A",
    solution: String.raw`Compare each section to a score of half right. Ralph was \(15-10=5\) ahead on the first section. Each remaining question costs him an average of \(\frac12-\frac13=\frac16\) of a correct answer relative to that benchmark, so the remaining section has \(5\div\frac16=30\) questions.
Ralph got correct \(15+\frac13(T-20)=\frac12T\), for total number of questions \(T\). Expanding and collecting terms gives
\[15+\frac13T-\frac{20}{3}=\frac12T,\qquad \frac{25}{3}=\frac16T.\]
Thus \(T=50\) questions. He answered correctly \(15+10=25\) questions. If he had answered \(X\) more correctly, then he would have had \(X+25\) correct out of \(50\):
\[\frac{X+25}{50}=\frac35\quad\Longrightarrow\quad X+25=30.\]
\(X\) would be \(\boxed5\) more questions.`,
  },
  {
    id: 30007, number: 7, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 7 },
    question: String.raw`A balanced scale is available to weigh packages which may weigh from \(1\) lb to \(9\) pounds, inclusive. All packages have integral weights. If you can use a \(1\) lb, a \(3\) lb, and/or a \(5\) lb weight on either plate of the scale, in addition to the object to be weighed, how many distinct pound weights \(\{1,2,\ldots,9\}\) of packages can you accurately determine? (Note: the weights can be put on either or both plates of the scale.)`,
    choices: ["5", "6", "8", "9", "NOTA"], answer: "D",
    solution: String.raw`A weight opposite the package contributes positively to the package weight. A weight beside it contributes negatively. With just \(1\) and \(3\), the differences and sums cover \(1,2,3,4\). Putting \(5\) opposite the package shifts the range \(0\) through \(4\) up to \(5\) through \(9\).
All are possible. Keep the object on the left plate and put the available weights on either plate as shown. Every row balances using each of the \(1\), \(3\), and \(5\) lb weights at most once.
[[solution-diagram:theta-7]]
For example, a \(2\) lb package together with the \(1\) lb weight balances the \(3\) lb weight, and a \(7\) lb package together with the \(1\) lb weight balances the \(5\) lb and \(3\) lb weights. The table covers every integer weight from \(1\) to \(9\), so all \(\boxed9\) package weights can be determined.`,
    illustration: {
      src: "/questions/theta-7-balance-scale.svg",
      alt: "A two-pan balance scale with an object on the lower left pan, alongside separate 1-pound, 3-pound, and 5-pound weights; no object weight is specified by the illustration.",
      width: 600,
      height: 230,
    },
  },
  {
    id: 30008, number: 8, division: "Theta", topic: "Simplification", difficulty: 2, methods: ["Difference of Squares"],
    source: { ...chilesStatewide2025Source, questionNumber: 8 },
    question: String.raw`The expression,
\[\frac{x^2+y^2-z^2+2xy}{x^2+z^2-y^2+2xz},\]
where defined, can be reduced to which of the following?`,
    choices: [String.raw`\(\frac{x(x+y)}{z(x-y)}\)`, String.raw`\(-1\)`, String.raw`\(\frac{x+y-z}{x+z-y}\)`, String.raw`\(\frac{x-y+z}{x+y-z}\)`, "NOTA"], answer: "C",
    solution: String.raw`Group the numerator as \((x+y)^2-z^2\) and the denominator as \((x+z)^2-y^2\). Use difference of squares:
\[\frac{(x+y-z)(x+y+z)}{(x+z-y)(x+z+y)}
=\boxed{\frac{x+y-z}{x+z-y}},\]
The second factor cancels because \(x+y+z=x+z+y\). This cancellation is valid only where the original expression is defined: \(x+y+z\ne0\) and \(x+z-y\ne0\). Simplifying does not restore any originally excluded values.
For instance, \((x,y,z)=(1,1,-2)\) makes the canceled factor zero. The shorter fraction gives \(4/(-2)\) there, while the original gives \(0/0\). This is why the original restrictions matter.`,
  },
  {
    id: 30009, number: 9, division: "Theta", topic: "Polynomials", difficulty: 1, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 9 },
    question: String.raw`The binomial \(x^2+4x\) is a factor of \(P=x^3+2x^2-8x\). When \(P\) is divided by \(x^2+4x\), the resulting polynomial is a binomial \(Q\). What is \(Q\) when evaluated at \(x=8\)?`,
    choices: ["48", "10", "8", "6", "NOTA"], answer: "D",
    solution: String.raw`Factor \(x\) out of both polynomials. The remaining quadratic in the dividend factors because \(4\) and \(-2\) have product \(-8\) and sum \(2\).
\[P=x(x^2+2x-8)=x(x+4)(x-2).\]
The divisor is \(x^2+4x=x(x+4)\), so \(P=(x^2+4x)(x-2)\). The quotient is \(Q(x)=x-2\) with no remainder. At \(x=8\), \(Q(8)=8-2=\boxed{6}\).
Since the division is exact and the divisor at \(8\) is nonzero, you can also evaluate first. Then \(Q(8)=P(8)/(8^2+4\cdot8)=576/96=6\).`,
  },
  {
    id: 30010, number: 10, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 10 },
    question: String.raw`The expression \(84k\), for positive integer \(k\), can be divided into three parts which are in the ratio of \(1:\frac13:\frac16\). If each of the parts are integers, then what is the least possible value of the largest part?`,
    choices: ["112", "142", "152", "168", "NOTA"], answer: "D",
    solution: String.raw`Clearing fractions in the ratio gives six shares, two shares, and one share. If the smallest part is an integer, the other two automatically are as well. The total must be a multiple of both \(9\) and \(84\), so the smallest possible total is \(\operatorname{lcm}(9,84)=252\).
Since the ratio is \(1:\frac13:\frac16\), let the parts be \(x,\frac x3,\frac x6\). Their sum is \(84k\):
\[x+\frac13x+\frac16x=84k.\]
Multiply by \(6\): \(6x+2x+x=504k\), so \(9x=504k\) and \(x=56k\). The parts are therefore
\[56k,\quad\frac{56k}{3},\quad\frac{28k}{3}.\]
Since neither \(56\) nor \(28\) is divisible by \(3\), these are all integers exactly when \(k\) is a multiple of \(3\). The least positive choice is \(k=3\), giving parts \(168,56,28\). The largest is \(\boxed{168}\). Larger positive \(k\) only increases it.`,
  },
  {
    id: 30011, number: 11, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 11 },
    question: String.raw`The sum of the real solutions of \(\sqrt{3x+1}+\sqrt{x-4}=5\) is ...`,
    choices: ["45", "40", "35", "5", "NOTA"], answer: "D",
    solution: String.raw`Both square roots increase strictly as \(x\) increases on their common domain. Consequently, finding even one value that works proves uniqueness. Trying \(x=5\) is promising because \(x-4\) and \(3x+1\) are then both perfect squares.
The radicals require \(x\ge4\). Isolate one radical and square:
\[\sqrt{3x+1}=5-\sqrt{x-4},\]
\[3x+1=25-10\sqrt{x-4}+x-4.\]
Collecting terms gives \(5\sqrt{x-4}=10-x\). Its left side is nonnegative, so any solution also satisfies \(x\le10\). Square again:
\[25(x-4)=(10-x)^2,\]
\[x^2-45x+200=0,\qquad(x-5)(x-40)=0.\]
This produces candidates \(x=5\) and \(x=40\). At \(x=5\), the original left side is \(\sqrt{16}+\sqrt1=5\). At \(x=40\), it is \(11+6=17\ne5\); that candidate is extraneous. The only real solution is \(5\), so the sum is \(\boxed5\).`,
  },
  {
    id: 30012, number: 12, division: "Theta", topic: "Analytic Geometry", difficulty: 3, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 12 },
    question: String.raw`A circle is graphed on the \(xy\)-plane so that it passes through the points \((0,1)\), \((0,3)\) and \((5,8)\). Find the radius of the circle.`,
    choices: [String.raw`\(\sqrt{37}\)`, "6", String.raw`\(\sqrt{35}\)`, String.raw`\(5\sqrt{2}\)`, "NOTA"], answer: "A",
    solution: String.raw`Geometrically, a center equidistant from \((0,1)\) and \((0,3)\) must lie on their perpendicular bisector \(y=2\). Writing the center as \((h,2)\) leaves just one equation from comparing squared distances to the first and third points, \(h^2+1=(5-h)^2+36\).
Let the circle have equation \(x^2+y^2+ax+by+c=0\). From \((0,1)\), we get \(1+b+c=0\), or \(b+c=-1\). From \((0,3)\), we have \(9+3b+c=0\), or \(3b+c=-9\). Subtract \(b+c=-1\) to get \(2b=-8\), so \(b=-4\) and \(c=3\). Use \((5,8)\) to get
\[25+64+5a+8b+c=0,\]
\[25+64+5a-32+3=0,\qquad a=-12.\]
Thus the circle's equation becomes \(x^2+y^2-12x-4y+3=0\). Completing the square,
\[(x-6)^2+(y-2)^2=37,\]
so its center is \((6,2)\) and its radius is \(\boxed{\sqrt{37}}\).`,
  },
  {
    id: 30013, number: 13, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 13 },
    question: String.raw`\(f(x)=\frac{x-2}{x+5}\) and \(g(x)=\frac{x+10}{x-8}\). The domain of the function \(y=g(f(x))\) is all real numbers with the exception of which values?`,
    choices: [String.raw`\(5,8\)`, String.raw`\(-5,8\)`, String.raw`\(-5,-6\)`, String.raw`\(-8,-5\)`, "NOTA"], answer: "C",
    solution: String.raw`For \(g(f(x))\) to be defined, \(f\) must be defined, so \(x\ne-5\). Then the function \(f\) cannot be equal to \(8\), since this would make the denominator of \(g(f(x))\) zero. Solve for this additional excluded input:
\[\begin{aligned}&\frac{x-2}{x+5}=8\\&\quad\Longrightarrow\quad x-2=8x+40\quad\Longrightarrow\quad x=-6.\end{aligned}\]
For every other real input both stages are defined. Thus the excluded values are \(\boxed{-5,-6}\). The exclusion \(x=-5\) remains even if an algebraically simplified composite cancels the factor \(x+5\).
In particular, \(8\) itself is an allowed input. The inner function sends it to \(f(8)=6/13\), which the outer function accepts. The forbidden \(8\) applies to the intermediate value.`,
  },
  {
    id: 30014, number: 14, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 14 },
    question: String.raw`\(\sqrt{8a}\cdot\sqrt{2a}\), for real \(a<0\), is equal to which of the following expressions? Use principal square roots.`,
    choices: [String.raw`\(-2a\)`, String.raw`\(-4|a|\)`, String.raw`\(4|a|\)`, String.raw`\(4i|a|\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(a<0\), \(\sqrt{8a}=i\sqrt{8|a|}\) and \(\sqrt{2a}=i\sqrt{2|a|}\). Their product is
\[i^2\sqrt{16a^2}=\boxed{-4|a|}.\]
The identity \(\sqrt{u}\sqrt{v}=\sqrt{uv}\) cannot be applied indiscriminately to negative radicands: here the two factors of \(i\) produce a minus sign. The absolute value is needed because \(\sqrt{a^2}=|a|\). For \(a<0\), choices A and C are positive, while D is nonreal; only B is the required negative real number.
For a quick sign check, take \(a=-1\). The product becomes \((2\sqrt2\,i)(\sqrt2\,i)=-4\), whereas combining the radicands first would incorrectly give \(+4\).`,
  },
  {
    id: 30015, number: 15, division: "Theta", topic: "Number Theory", difficulty: 2, methods: ["Modular Arithmetic"],
    source: { ...chilesStatewide2025Source, questionNumber: 15 },
    question: String.raw`Find the remainder when \(3^{21}+4^{22}+5^{23}\) is divided by \(10\).`,
    choices: ["0", "3", "4", "7", "NOTA"], answer: "C",
    solution: String.raw`Keeping just the last digit works because multiplying \(10q+r\) by any integer \(m\) gives \(10qm+rm\). Only \(rm\) affects the next units digit. Once a digit repeats for a fixed base, the entire pattern repeats.
The units digits of successive positive powers of \(3\) cycle through \(3,9,7,1\). Every power whose exponent is a multiple of \(4\) has units digit \(1\). Since \(21\equiv1\pmod4\), \(3^{21}\) has units digit \(3\).

Similarly, the units digits of powers of \(4\) alternate \(4,6\). Since \(22\) is even, \(4^{22}\) ends with \(6\). All positive powers of \(5\) end with \(5\), so \(5^{23}\) ends with \(5\). Thus the sum has the same remainder modulo \(10\) as \(3+6+5=14\). The remainder is \(\boxed4\).`,
  },
  {
    id: 30016, number: 16, division: "Theta", topic: "Polynomials", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 16 },
    question: String.raw`Two complex numbers have a sum of \(2\). The two numbers have a product of \(2\). What is the sum of the cubes of the two numbers?`,
    choices: [String.raw`\(-8\)`, String.raw`\(-4\)`, String.raw`\(4i\)`, String.raw`\(8i\)`, "NOTA"], answer: "B",
    solution: String.raw`Let the numbers be \(a\) and \(b\), so \(a+b=2\) and \(ab=2\). Expanding the cube of their sum gives
\[(a+b)^3=a^3+3a^2b+3ab^2+b^3\]
\[=a^3+b^3+3ab(a+b).\]
Hence
\[a^3+b^3=(a+b)^3-3ab(a+b)\]
\[=2^3-3(2)(2)=8-12=\boxed{-4}.\]
Such numbers do exist over the complex numbers: they are the roots \(1+i\) and \(1-i\) of \(t^2-2t+2=0\). There is no real pair with the stated sum and product.
The root equation also gives a shortcut. Either number \(t\) satisfies \(t^2=2t-2\), so \(t^3=2t^2-2t=2t-4\). Adding this relation for both roots gives \(2(a+b)-8=-4\).`,
  },
  {
    id: 30017, number: 17, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: ["Completing the Square"],
    source: { ...chilesStatewide2025Source, questionNumber: 17 },
    question: String.raw`The conic with equation \(9x^2-4y^2-18x+16y+29=0\) has foci on points \(P\) and \(Q\). Which could be the coordinates of \(P\)?`,
    choices: [String.raw`\((1,2-\sqrt{13})\)`, String.raw`\((1+\sqrt{13},2)\)`, String.raw`\((1+\sqrt{13},-2)\)`, String.raw`\((-1,2+\sqrt{13})\)`, "NOTA"], answer: "A",
    solution: String.raw`Move the constant and group the \(x\) and \(y\) terms:
\[9(x^2-2x)-4(y^2-4y)=-29.\]
Completing the square gives
\[9(x-1)^2-4(y-2)^2=-29+9-16=-36.\]
Divide by \(-36\) to obtain
\[\frac{(y-2)^2}{9}-\frac{(x-1)^2}{4}=1.\]
The hyperbola has center \((1,2)\) and a transverse axis that is vertical. For a hyperbola, \(c^2=a^2+b^2=9+4=13\), so \(c=\sqrt{13}\). Therefore the foci are \((1,2\pm\sqrt{13})\), and \(\boxed{(1,2-\sqrt{13})}\) could be \(P\).
To see which coordinate changes, set \(x=1\) in the standard form. The vertices have \(y=2\pm3\), so the foci lie on that same vertical line, slightly farther from the center because \(\sqrt{13}>3\).`,
  },
  {
    id: 30018, number: 18, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 18 },
    question: String.raw`The operation \(@\) is defined by \(x@y=x^2-2xy+y^2\). Find the value of \((2027@2025)\).`,
    choices: ["16", "4", String.raw`\(-8\)`, String.raw`\(-16\)`, "NOTA"], answer: "B",
    solution: String.raw`Expanding \((x-y)(x-y)\) gives the two identical cross terms \(-xy\) and \(-xy\). This explains the coefficient \(-2\) and lets us work with the small difference between the inputs.
Since \(x^2-2xy+y^2=(x-y)^2\), \((2027@2025)=(2027-2025)^2=\boxed4\).`,
  },
  {
    id: 30019, number: 19, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 19 },
    question: String.raw`The population of Logville is \(P>0\) on January 1, 2021. In the following years, on January 1 of each year, the population is measured and the results show an increase of \(25\%\), a decrease of \(25\%\), an increase of \(25\%\), and a decrease of \(25\%\), in that order. Each increase or decrease is from the previous year's population. On January 1, 2025, express the amount by which the population has decreased as a fraction of its original population, in lowest terms. What is the numerator of that fraction?`,
    choices: ["25", "31", "75", "225", "NOTA"], answer: "B",
    solution: String.raw`In \(2021\), the population is \(P\). An increase of \(25\%\) multiplies the preceding population by \(\frac54\), while a decrease of \(25\%\) multiplies it by \(\frac34\). Thus
\[\begin{aligned}
\text{2022: }&\frac54P,\\
\text{2023: }&\frac54P\cdot\frac34=\frac{15}{16}P,\\
\text{2024: }&\frac{15}{16}P\cdot\frac54=\frac{75}{64}P,\\
\text{2025: }&\frac{75}{64}P\cdot\frac34=\frac{225}{256}P.
\end{aligned}\]
The population decreased by \(P-\frac{225}{256}P=\frac{31}{256}P\). Divide by the original population \(P\) to obtain the fractional decrease \(\frac{31}{256}\). Since \(31\) and \(256\) are relatively prime, the numerator is \(\boxed{31}\). Equal percentage increases and decreases do not cancel because they apply to different populations.
Each two-year cycle loses \(1/16\) of its starting population. As fractions of the original population, the two losses are \(\frac1{16}\) and \(\frac{15}{16}\cdot\frac1{16}\). Their sum is \(\frac{16+15}{256}\), which gives the numerator directly.`,
  },
  {
    id: 30020, number: 20, division: "Theta", topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    source: { ...chilesStatewide2025Source, questionNumber: 20 },
    question: String.raw`\[\begin{vmatrix}1&3&-1\\4&x&y\\1&2&5\end{vmatrix}=15\]
and \(y=x+6\). Find the value of \(x\).`,
    choices: ["11", "9", "5", "2", "NOTA"], answer: "A",
    solution: String.raw`For each first-row entry, cross out its row and column and take the determinant of the remaining square. For example, crossing out the column containing \(3\) leaves \(\begin{pmatrix}4&y\\1&5\end{pmatrix}\), whose determinant is \(4\cdot5-y\cdot1\).
Expanding the determinant along its first row gives
\[1(5x-2y)-3(20-y)+(-1)(8-x)=15.\]
The signs of the first-row cofactors alternate plus, minus, plus; the third entry itself is \(-1\). Collecting terms,
\[5x-2y-60+3y-8+x=15,\]
\[6x+y=83.\]
Since \(y=x+6\), we have \(6x+x+6=83\), so \(7x=77\) and \(x=\boxed{11}\). This gives \(y=17\), which checks in the determinant.`,
  },
  {
    id: 30021, number: 21, division: "Theta", topic: "Systems of Equations", difficulty: 1, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 21 },
    question: String.raw`\[\frac{x-1}{6}=\frac{z}{-18}=\frac y3.\]
If \(y=12\), then give the value of \(x+z\).`,
    choices: ["97", "49", String.raw`\(-47\)`, String.raw`\(-72\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(y=12\), the common ratio is \(\frac y3=\frac{12}{3}=4\). Therefore
\[\frac{x-1}{6}=4\quad\Longrightarrow\quad x-1=24\quad\Longrightarrow\quad x=25,\]
\[\frac{z}{-18}=4\quad\Longrightarrow\quad z=-72.\]
Thus \(x+z=25-72=\boxed{-47}\).
If \(r\) denotes the common ratio, adding the two numerator equations gives \((x-1)+z=(6-18)r\). Thus \(x+z=1-12r\), where the extra \(1\) comes from shifting \(x-1\) back to \(x\).`,
  },
  {
    id: 30022, number: 22, division: "Theta", topic: "Functions", difficulty: 3, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 22 },
    question: String.raw`For \(f(2x-5)=x^2-2x-3\), which is NOT an integral factor of the value of \(f(2025)\)?`,
    choices: ["2032", "1012", "936", "8", "NOTA"], answer: "C",
    solution: String.raw`The argument of \(f\) is the entire expression \(2x-5\). Once that argument matches \(2025\), keep the output factored. The numbers \(-3\) and \(1\) multiply to \(-3\) and add to \(-2\), so \(x^2-2x-3=(x-3)(x+1)\).
Set \(2x-5=2025\), giving \(x=1015\). Then
\[\begin{aligned}
&f(2025)=(1015-3)(1015+1)\\
&=(1012)(1016).
\end{aligned}\]
Choice A is a factor because \(2032=2(1016)\) and \(1012\) is even: the quotient is \(506\). Choice B, \(1012\), is visibly a factor. Choice D, \(8\), divides \(1016=8\cdot127\), so it is also a factor.

But \(936\) is divisible by \(3\), while the digit sums of \(1012\) and \(1016\) are \(4\) and \(8\), respectively. Neither factor is divisible by \(3\), so their product is not divisible by \(3\). It cannot be divisible by \(936\). Therefore \(\boxed{936}\) is not an integral factor.`,
  },
  {
    id: 30023, number: 23, division: "Theta", topic: "Complex Numbers", difficulty: 1, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 23 },
    question: String.raw`Consider the following numbers:
\[\text{I. }\pi\qquad \text{II. }8-\sqrt{-8}\qquad \text{III. }\frac3{\sqrt{16}}\qquad \text{IV. }5+\sqrt3.\]
Which of the following above is/are complex numbers?`,
    choices: ["I, II only", "I only", "III, IV only", "I, III only", "NOTA"], answer: "E",
    solution: String.raw`Picture a complex number \(a+bi\) as the point \((a,b)\). The horizontal axis \(b=0\) is part of the complex plane, and either coordinate can be irrational.
All of the given numbers are complex. Every real number is also a complex number with imaginary part \(0\): \(\pi=\pi+0i\), \(\frac3{\sqrt{16}}=\frac34+0i\), and \(5+\sqrt3=(5+\sqrt3)+0i\). For II, \(\sqrt{-8}=2\sqrt2\,i\), so \(8-\sqrt{-8}=8-2\sqrt2\,i\), a nonreal complex number.

Thus I, II, III, and IV are all complex. That combination is not listed, so the answer is \(\boxed{\text{NOTA}}\). Complex does not mean exclusively nonreal.`,
  },
  {
    id: 30024, number: 24, division: "Theta", topic: "Number Theory", difficulty: 3, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 24 },
    question: String.raw`The integer value of \(202!\) is evenly divisible by \(6^n\). What is the greatest possible integer value of \(n\)?`,
    choices: ["99", "98", "97", "96", "NOTA"], answer: "B",
    solution: String.raw`Think of a number like \(27\) in the factorial. It contributes once for being a multiple of \(3\), again for being a multiple of \(9\), and once more for being a multiple of \(27\). These three counts represent its three separate factors of \(3\).
\(202!=202(201)(200)\cdots(2)(1)\). To get a factor of \(6\), we need a \(3\) and a \(2\). Count the prime factors separately.

There are \(\lfloor202/3\rfloor=67\) multiples of \(3\). Multiples of \(9\) supply an additional \(22\) factors of \(3\), multiples of \(27\) supply \(7\) more, and multiples of \(81\) supply \(2\) more. There are no multiples of \(243\). Hence
\[v_3(202!)=67+22+7+2=98.\]
Likewise, counting multiples of successive powers of \(2\) gives
\[\begin{aligned}
&v_2(202!)=101+50+25\\
&+12+6+3+1=198.
\end{aligned}\]
Since \(6^n=2^n3^n\), both prime exponents must be at least \(n\). The largest possible value is therefore \(\min(198,98)=\boxed{98}\). A factor \(6^{99}\) would require a ninety-ninth factor of \(3\), which is not available.`,
  },
  {
    id: 30025, number: 25, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 25 },
    question: String.raw`Give the sum of the integral values of \(x\) for which
\[\left(x^2-2x-4\right)^{x^2-6x+9}=1.\]`,
    choices: ["4", "3", "2", "1", "NOTA"], answer: "C",
    solution: String.raw`Completing the square in the base gives \((x-1)^2-5\). For this to equal \(1\) or \(-1\), the integer square \((x-1)^2\) would have to equal \(6\) or \(4\), respectively. Only the latter is possible. The exponent still needs its own check in case it vanishes.
For integral \(x\), the exponent is the nonnegative integer \((x-3)^2\), and the base is an integer. If the exponent is \(0\), and the base is not zero, we have a solution. This happens for \(x=3\): the base is \(-1\), so \((-1)^0=1\).

For \(x\ne3\), the exponent is positive. An integer base can have a positive integral power equal to \(1\) only if it is \(1\), or if it is \(-1\) and the exponent is even. A base of absolute value greater than \(1\) gives absolute value greater than \(1\); a zero base gives \(0\).

If the base is \(1\), we have \(x^2-2x-4=1\), so \(x=1\pm\sqrt6\), neither of which is an integer. For base \(-1\),
\[x^2-2x-4=-1\quad\Longrightarrow\quad(x-3)(x+1)=0.\]
This gives \(x=3\) again and \(x=-1\); at \(x=-1\), the exponent is \(16\), which is even. The distinct integral solutions are \(-1\) and \(3\), whose sum is \(\boxed2\).`,
  },
  {
    id: 30026, number: 26, division: "Theta", topic: "Functions", difficulty: 1, methods: ["Absolute Value"],
    source: { ...chilesStatewide2025Source, questionNumber: 26 },
    question: String.raw`Give the greatest value of \(x\) for which \(4-|x-5|=-1\).`,
    choices: ["10", "8", "2", "0", "NOTA"], answer: "A",
    solution: String.raw`The absolute value \(|x-5|\) measures distance from \(5\) on the number line. Subtracting \(4\) gives \(-|x-5|=-5\), so we want the farther-right of the two points five units from \(5\).
The equation is equivalent to \(|x-5|=5\), so \(x=0\) or \(x=10\). The greatest value is \(\boxed{10}\).`,
  },
  {
    id: 30027, number: 27, division: "Theta", topic: "Functions", difficulty: 3, methods: ["Absolute Value"],
    source: { ...chilesStatewide2025Source, questionNumber: 27 },
    question: String.raw`Which of the following equations has a graph that intersects \(y=|x-3|\) at an infinite number of points?
\[\begin{aligned}\text{I. }&y=|x|-3\\\text{II. }&y=|3-x|\\\text{III. }&y=|x-6|+3\\\text{IV. }&y=3-x\\\text{V. }&y=-|3-x|\end{aligned}\]`,
    choices: ["I, II, III, IV, V", "I, II, III, IV only", "II, IV, V only", "I, II, IV, V only", "NOTA"], answer: "B",
    solution: String.raw`For each graph, split the absolute value at the point where its argument changes sign. On any interval between such points the graphs are straight lines, so infinitely many intersections require matching slope and intercept on some interval of positive length.
The graph \(y=|x-3|\) has two branches: \(y=x-3\) for \(x\ge3\), and \(y=3-x\) for \(x\le3\). Sharing a whole ray gives infinitely many intersection points.

I. For \(x\ge3\), \(|x|-3=x-3=|x-3|\). Thus I shares the right-hand ray.

II. \(|3-x|=|x-3|\) for every real \(x\), so II is the same graph.

III. For \(x\ge6\), \(|x-6|+3=x-6+3=x-3=|x-3|\). Thus III shares a right-hand ray.

IV. For \(x\le3\), \(3-x=|x-3|\). Thus IV shares the left-hand ray.

V. The graph of V coincides only at \((3,0)\): since \(-|3-x|=-|x-3|\), equality would require \(|x-3|=-|x-3|\), or \(|x-3|=0\). This gives just \(x=3\).

The answer is \(\boxed{\text{I, II, III, IV only}}\).`,
  },
  {
    id: 30028, number: 28, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 28 },
    question: String.raw`For complex numbers \(x\) and \(y\), \(x\ne y\), \(x^2=19x+y\) and \(y^2=x+19y\). Find the value of \(\sqrt{x^2+y^2+1}\).`,
    choices: ["16", "17", "18", "19", "NOTA"], answer: "D",
    solution: String.raw`Adding the equations gives the exact sum of squares under the radical, but in terms of \(x+y\). Subtraction is useful because the difference of the squares contains that same sum as a factor.
Subtract \(y^2=x+19y\) from \(x^2=19x+y\):
\[\begin{aligned}
&x^2-y^2=18x-18y,\\
&\qquad(x-y)(x+y)=18(x-y).
\end{aligned}\]
Since \(x\ne y\), we may divide by the nonzero factor \(x-y\) to obtain \(x+y=18\). Now add the same two equations:
\[x^2+y^2=20x+20y=20(x+y)=360.\]
Therefore \(\sqrt{x^2+y^2+1}=\sqrt{361}=\boxed{19}\). The radical denotes the principal square root, not both signs. The hypotheses are consistent; for example, the distinct real (and hence complex) numbers \(9+3\sqrt{11}\) and \(9-3\sqrt{11}\) satisfy them.`,
  },
  {
    id: 30029, number: 29, division: "Theta", topic: "Systems of Equations", difficulty: 3, methods: [],
    source: { ...chilesStatewide2025Source, questionNumber: 29 },
    question: String.raw`Each balloon/pattern represents a positive integral value. Each pattern is distinct in value. For example, a striped balloon pattern is not equal in value to a dotted pattern. Which could be the value of the last row in the diagram?`,
    choices: ["85", "110", "190", "250", "NOTA"], answer: "C",
    solution: String.raw`There are two dotted balloons in the last row. Once the known values are removed, the remainder must be positive and even. Its half must also avoid every value already assigned to another pattern.
The first row gives the checker balloons are \(100\) each, since \(3c=300\). The second row gives \(2g+100=140\), so the gray balloons are \(20\) each. The third row gives
\[20+100+2s=180\quad\Longrightarrow\quad s=30.\]
Thus the striped balloons are \(30\) each. If \(d\) is the dotted-balloon value, the last row equals \(20+2d+30=50+2d\).

Choice A, \(85\), makes \(d=(85-50)/2=17.5\), not an integer. Choice B, \(110\), makes \(d=30\), equal to the striped value, which is not allowed. Choice C, \(190\), makes \(d=70\), a positive integer different from \(100\), \(20\), and \(30\); this is possible. Choice D, \(250\), makes \(d=100\), equal to the checker value, which is not allowed. Thus \(\boxed{190}\) could be the last row's value.`,
    illustration: { src: "/questions/theta-29-balloons.svg", alt: "Three checker balloons equal 300. Gray plus checker plus gray equals 140. Gray plus striped plus checker plus striped equals 180. Gray plus dotted plus dotted plus striped equals an unknown value.", width: 600, height: 350 },
  },
  {
    id: 30030, number: 30, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: ["Asymptotes"],
    source: { ...chilesStatewide2025Source, questionNumber: 30 },
    question: String.raw`The graph of \(y=\frac{2x^2-4x}{x^2+2x-8}\) has vertical asymptote with equation \(x=P\) and horizontal asymptote with equation \(y=Q\). Give the value of \(P+Q\).`,
    choices: [String.raw`\(-2\)`, "2", "4", "6", "NOTA"], answer: "A",
    solution: String.raw`Factoring gives
\[y=\frac{2x(x-2)}{(x-2)(x+4)}.\]
For \(x\ne2,-4\), this simplifies to \(y=\frac{2x}{x+4}\). At \(x=2\) the canceled factor creates a hole, not a vertical asymptote: the simplified expression approaches \(\frac23\). At \(x=-4\), the denominator still vanishes while the simplified numerator is \(-8\ne0\). This gives a vertical asymptote at \(x=-4\), so \(P=-4\).

The numerator and denominator of the original rational function have the same degree. The horizontal asymptote is the ratio of their leading coefficients, \(y=\frac21=2\), so \(Q=2\). Therefore \(P+Q=-4+2=\boxed{-2}\).
Rewriting the simplified fraction as \(2-\frac8{x+4}\) shows both behaviors directly. The correction term shrinks to zero as \(|x|\) grows and becomes arbitrarily large in magnitude near \(-4\).`,
  },
  {
    id: 30031, number: 31, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`Evaluate \((2^{3^2})(-2^{-2})\).`,
    choices: ["−512", "−128", "−64", "128", "NOTA"], answer: "B",
    solution: String.raw`In the first factor, the exponent itself is \(3^2=9\). In the second, the minus sign sits outside the power, so \(-2^{-2}=-(1/2^2)\). Parentheses around the base, as in \((-2)^{-2}\), would instead give a positive value.
Combining the powers yields \[2^9\left(-\frac1{2^2}\right)=-2^{9-2}=-2^7=\boxed{-128}.\]`,
  },
  {
    id: 30032, number: 32, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Given that \(f(x)=x^3-5x^2+1\) and \(g(x)=2x+5\), determine \(f(g(f(1)))\).`,
    choices: ["−71", "−5", "−3", "−1", "NOTA"], answer: "B",
    solution: String.raw`Work from the inside out: \(f(1)=1^3-5(1)^2+1=-3\). \(g(-3)=2(-3)+5=-1\). \(f(-1)=(-1)^3-5(-1)^2+1=-5\).
The sign in the last step matters. At \(x=-1\) the cube is \(-1\) and the square is \(1\), so the terms are \(-1-5+1\). The coefficient \(-5\) stays outside the square.`,
  },
  {
    id: 30033, number: 33, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: ["Discriminant Test"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`For how many values of \(a\) does \(f(x)=ax^2-5x+6\) have one and only one real root?`,
    choices: ["0", "1", "2", "Infinitely many", "NOTA"], answer: "C",
    solution: String.raw`Split the cases by degree. At \(a=0\) the quadratic term vanishes, leaving the linear equation \(-5x+6=0\), which has exactly one root \(x=6/5\).
For \(a\ne0\) the quadratic formula gives \[x=\frac{5\pm\sqrt{25-24a}}{2a}.\] A positive discriminant gives two distinct roots and a negative one gives no real roots. The two signs yield the same real number exactly when \(25-24a=0\), or \(a=25/24\). The two allowed values of \(a\) give a count of \(\boxed{2}\).`,
  },
  {
    id: 30034, number: 34, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`The following table represents select values of an odd, one-to-one function \(f(x)\). Determine the following: \(af(a)f(b)\).`,
    choices: ["−56", "35", "56", "70", "NOTA"], answer: "D",
    solution: String.raw`For an odd function, a table entry \((u,v)\) guarantees the entry \((-u,-v)\). Keep track of which row contains each unknown. Here \(a\) is an input giving the output \(-7\), while \(b\) is itself an output that will then be used as an input.
Given that \(f(x)\) is odd, \(f(-x)=-f(x)\). Since \(f(-2)=7\), \(f(2)=-7\), so \(a=2\). The one-to-one assumption ensures that no other input can have the same output \(-7\). Additionally, \(f(7)=4\), therefore \(f(-7)=-4\), so \(b=-4\). Additionally, since \(f(4)=5\), \(f(-4)=-5\), thus we have
\[\begin{aligned}
&af(a)f(b)=(2)(f(2))(f(-4))\\
&=(2)(-7)(-5)=70.
\end{aligned}\]`,
    illustration: {"src":"/questions/theta-january-statewide-2026-table.svg","alt":"Table: x values negative 7, negative 2, 4, a, 7; corresponding f(x) values b, 7, 5, negative 7, 4.","width":660,"height":120},
  },
  {
    id: 30035, number: 35, division: "Theta", topic: "Binomial Expansion", difficulty: 2, methods: ["Binomial Theorem"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`Given that \(f(x)=(2x^3-3)^5\), determine the coefficient of the \(12^{\text{th}}\) degree term if \(f(x)\) is fully expanded.`,
    choices: ["−240", "−120", "32", "720", "NOTA"], answer: "A",
    solution: String.raw`Think of multiplying five copies of the binomial. Each copy contributes either three degrees or zero. Degree \(12\) requires four cubic choices, and there are five ways to choose the copy that supplies the constant \(-3\). This accounts for the multiplier \(5\).
Use the binomial theorem and Pascal's triangle to expand the binomial, giving us the general form:
\[\begin{aligned}
&(a+b)^5=a^5+5a^4b+10a^3b^2\\
&+10a^2b^3+5ab^4+b^5.
\end{aligned}\]
Therefore the 12th degree term will happen when \(2x^3\) is raised to the 4th power, so plugging in to \(5a^4b\), we get
\[5(2x^3)^4(-3)=(-15)(16)x^{12}=-240x^{12}.\]`,
  },
  {
    id: 30036, number: 36, division: "Theta", topic: "Complex Numbers", difficulty: 3, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Given that \((1-i)^3+(1-i)^5+(1-i)^7=a+bi\), determine the product of \(a\) and \(b\).`,
    choices: ["−12", "4", "20", "84", "NOTA"], answer: "C",
    solution: String.raw`The exponents differ by two, so the terms form a geometric progression with ratio \((1-i)^2\). Factoring out \((1-i)^3\) leaves \(1+(-2i)+(-2i)^2=-3-2i\), reducing the sum to one complex multiplication.
Given that \((1-i)^2=1-2i+i^2=1-2i-1=-2i\), rewrite the expression as
\[\begin{aligned}
&(-2i)(1-i)+(-2i)^2(1-i)+(-2i)^3(1-i)\\
&=-2i+2i^2+4i^2(1-i)-8i^3(1-i)\\
&=-2i-2-4(1-i)+8i(1-i)\\
&=-2i-2-4+4i+8i-8i^2\\
&=2+10i.
\end{aligned}\]
\(a=2\), \(b=10\), \(ab=2(10)=20\).`,
  },
  {
    id: 30037, number: 37, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Rational Root Theorem", "Vieta's Formulas"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`Determine the sum of the non-real roots of \(f(x)=x^7+3x^6+2x^5+5x^3+11x^2+8x+2\).`,
    choices: ["1", "2", "4", "6", "NOTA"], answer: "B",
    solution: String.raw`Testing rational roots given the rational root theorem, we have all possible rational roots \(\pm1,\pm2\). Looking at the fact that all coefficients are positive, we'll try \(x=-1\) first.
\[\begin{aligned}
&(-1)^7+3(-1)^6+2(-1)^5+5(-1)^3\\
&+11(-1)^2+8(-1)+2=0,
\end{aligned}\]
therefore \(-1\) is a root of \(f(x)\). Using long division by \((x+1)\), we get the quotient \(x^6+2x^5+5x^2+6x+2\). Testing \(x=-1\) again results in a 2nd root of \(-1\) so dividing again by \((x+1)\) gives us a quotient of \(x^5+x^4-x^3+x^2+4x+2\). If we keep going, we will notice we can divide by \((x+1)\) five times, resulting in
\[f(x)=(x+1)^5(x^2-2x+2).\]
Only the quadratic factor will result in non-real roots, giving us \(1+i\) and \(1-i\). Adding those together we get \(1+i+1-i=2\). Alternatively, we can see by Vieta that the sum of all roots is \(-3\), then subtract five \(-1\)'s for the real roots giving us the sum of the non-real roots or \(-3-(-5)=2\).
To check the intermediate divisions, the quotients after removing the third and fourth copies of \(x+1\) are \(x^4-x^2+2x+2\) and \(x^3-x^2+2\). Each vanishes at \(-1\). After the fifth division the quotient is \((x-1)^2+1\), strictly positive for real \(x\).`,
  },
  {
    id: 30038, number: 38, division: "Theta", topic: "Systems of Equations", difficulty: 4, methods: ["Discriminant Test"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`Which of the following values of \(a\) guarantee that the following parabolic system has only one solution:
\[y=ax^2-2x-5\]
\[y=2x^2+6x+5+\sqrt5\]`,
    choices: [String.raw`\(\frac25\)`, String.raw`\(\frac{30+16\sqrt5}{95}\)`, String.raw`\(\frac{30+8\sqrt5}{95}\)`, String.raw`\(\frac{350+16\sqrt5}{95}\)`, "NOTA"], answer: "B",
    solution: String.raw`For any listed value of \(a\), the two parabolas intersect once exactly when their difference has one distinct real zero. Setting the curves equal to each other we have
\[ax^2-2x-5=2x^2+6x+5+\sqrt5.\]
Setting equal to zero and reorganizing: \((a-2)x^2-8x-10-\sqrt5=0\). Setting the discriminant equal to zero we have
\[(-8)^2-4(a-2)(-10-\sqrt5)=0.\]
Simplifying, we have \((a-2)(-10-\sqrt5)=16\), then
\[a-2=\frac{16}{-10-\sqrt5},\qquad a=\frac{4+2\sqrt5}{10+\sqrt5}.\]
Rationalizing, we have
\[\frac{4+2\sqrt5}{10+\sqrt5}\cdot\frac{10-\sqrt5}{10-\sqrt5}
=\frac{30+16\sqrt5}{95}.\]
The special case \(a=2\) deserves a separate check. The squared terms cancel and \(-8x-10-\sqrt5=0\) has exactly one solution, so \(2\) also works mathematically. Among the listed choices only the discriminant calculation supplies a match.`,
  },
  {
    id: 30039, number: 39, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`Evaluate \(\left(\frac{7!!}{90}\right)^{-1}\).`,
    choices: [String.raw`\(\frac67\)`, String.raw`\(\frac{67}{76}\)`, String.raw`67`, String.raw`\(6^{-7}\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The double factorial of a positive odd integer multiplies all the odd integers from that number down to one, so \(7!!=7\cdot5\cdot3\cdot1\). The exponent \(-1\) applies to the whole fraction and reverses the numerator and denominator. Thus \[\left(\frac{7!!}{90}\right)^{-1}=\frac{90}{7\cdot5\cdot3}=\boxed{\frac67},\] since \(90=6\cdot5\cdot3\).`,
  },
  {
    id: 30040, number: 40, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`Given a parabola in the form \(f(x)=ax^2+bx+c\) that passes through the points \((1,2)\), \((3,4)\), and \((5,3)\), determine the product of \(a\), \(b\), and \(c\).`,
    choices: [String.raw`\(-\frac{15}{128}\)`, String.raw`\(\frac{15}{64}\)`, String.raw`\(\frac{15}{16}\)`, String.raw`\(\frac{16}{15}\)`, "NOTA"], answer: "E",
    solution: String.raw`Substituting the points gives \[\begin{aligned}
&a+b+c=2,\qquad 9a+3b+c=4,\\
&\qquad 25a+5b+c=3.
\end{aligned}\] Subtract adjacent equations to remove \(c\). The results are \(8a+2b=2\) and \(16a+2b=-1\). Both contain \(2b\) because the inputs are equally spaced. Subtract again to obtain \(8a=-3\).
Now \(a=-3/8\), so \(-3+2b=2\) gives \(b=5/2\), and \(c=2-a-b=-1/8\). Thus \[abc=\left(-\frac38\right)\left(\frac52\right)\left(-\frac18\right)=\frac{15}{128}.\] This product is absent from the choices, so the answer is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30041, number: 41, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`Choose the answer that correctly simplifies the expression
\[\frac{\log_7(5^9)\cdot\log_5(3^8)\cdot\log_3(2^6)}{\log_7(3^4)\cdot\log_3(5^3)\cdot\log_5(2^2)}.\]`,
    choices: ["9", "18", String.raw`\(\log_7(5^9\cdot3^8\cdot2^6)\)`, String.raw`\(5^6\cdot3^4\cdot2^4\)`, "NOTA"], answer: "B",
    solution: String.raw`Look for the pattern \(\log_a b\cdot\log_b c=\log_a c\). The intermediate base cancels by change of base. After pulling out the exponents, both rows start at base \(7\) and end at argument \(2\), even though they pass through \(3\) and \(5\) in different orders.
Use the exponent property of logarithms, then simplify the coefficients:
\[\begin{aligned}
&\frac{9\log_7(5)\cdot8\log_5(3)\cdot6\log_3(2)}
{4\log_7(3)\cdot3\log_3(5)\cdot2\log_5(2)}\\
&=18\frac{\log_7(5)\log_5(3)\log_3(2)}
{\log_7(3)\log_3(5)\log_5(2)}.
\end{aligned}\]
Using change of base, then canceling:
\[18\frac{\frac{\ln5}{\ln7}\cdot\frac{\ln3}{\ln5}\cdot\frac{\ln2}{\ln3}}
{\frac{\ln3}{\ln7}\cdot\frac{\ln5}{\ln3}\cdot\frac{\ln2}{\ln5}}
=18\frac{\ln2/\ln7}{\ln2/\ln7}=18.\]`,
  },
  {
    id: 30042, number: 42, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Vieta's Formulas"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`Given a polynomial \(p(x)\) with roots \(x=1\), \(x=2-i\), and \(x=\pm\sqrt2\), determine the value of the constant term if the polynomial is written in standard form: \(p(x)=x^5+bx^4+cx^3+dx^2+ex+f\) where \(b,c,d,e,\) and \(f\) are integers.`,
    choices: ["−4", "−5", "5", "10", "NOTA"], answer: "D",
    solution: String.raw`By Vieta's formulas, the product of the roots would be \(-f\). Since \(2-i\) is a root, \(2+i\) must also be a root. A 5th degree polynomial must have 5 complex roots; therefore, the product of the roots will be:
\[\begin{aligned}
&1(2-i)(2+i)(\sqrt2)(-\sqrt2)\\
&=(4-i^2)(-2)=(5)(-2)=-10.
\end{aligned}\]
Since \(-f=-10\), \(f=10\).
To check the sign directly, integer coefficients are real, so conjugating the equation \(p(2-i)=0\) gives \(p(2+i)=0\). Pairing roots now gives \(p(x)=(x-1)((x-2)^2+1)(x^2-2)\). Its constant term is \(p(0)=(-1)(5)(-2)=10\).`,
  },
  {
    id: 30043, number: 43, division: "Theta", topic: "Matrices", difficulty: 4, methods: ["Matrix Multiplication", "Determinant", "Vieta's Formulas"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`Given that matrix \(A=\begin{pmatrix}x&3\\5&-1\end{pmatrix}\) and matrix \(B=\begin{pmatrix}1&-5\\x^2&2x\end{pmatrix}\), the product \(A\cdot B\) results in an invertible matrix with a determinant equal to \(-42x^2\). Determine the product of all values of \(x\) that satisfies these conditions.`,
    choices: ["−7", "−1", "0", "6", "NOTA"], answer: "D",
    solution: String.raw`Multiplying
\[\begin{aligned}&\begin{pmatrix}x&3\\5&-1\end{pmatrix}
\begin{pmatrix}1&-5\\x^2&2x\end{pmatrix}
\\&=\begin{pmatrix}x+3x^2&x\\5-x^2&-25-2x\end{pmatrix}.\end{aligned}\]
Given that the resulting matrix is invertible, the determinant must not be equal to zero.
\[(x+3x^2)(-25-2x)-x(5-x^2)=-42x^2.\]
Simplifying, we have \(-25x-2x^2-75x^2-6x^3-(5x-x^3)=-42x^2\). Setting equal to zero we have \(-5x^3-35x^2-30x=0\). Since zero can't be a solution, divide through by \(-5x\), resulting in \(x^2+7x+6=0\). By Vieta, the product of the roots would be \(\frac61=6\). Note, \(\det(AB)=\det(A)\det(B)\) so this would be an alternate approach.
Using the determinant shortcut gives \((-x-15)x(2+5x)=-42x^2\). Invertibility requires \(x\ne0\), so division by \(-x\) gives \((x+15)(2+5x)=42x\). This simplifies to \(5(x+1)(x+6)=0\). Both roots are nonzero, so each gives a nonzero determinant as required.`,
  },
  {
    id: 30044, number: 44, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: ["Modular Arithmetic"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`Find the value of \(|7-i^{6767}|\).`,
    choices: ["6", String.raw`\(4\sqrt3\)`, String.raw`\(5\sqrt2\)`, "8", "NOTA"], answer: "C",
    solution: String.raw`Since \(i^4=1\), write \(6767=4(1691)+3\). The remaining factor \(i^3=i^2i=-i\) is imaginary. The absolute value bars around the resulting complex number ask for its distance from the origin.
Dividing the power of \(i\) by 4 and looking at the remainder, we have \(i^{6767}=i^3=-i\). Thus,
\[|7-i^{6767}|=|7+i|=\sqrt{7^2+1^2}=\sqrt{50}=5\sqrt2.\]`,
  },
  {
    id: 30045, number: 45, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`Which of the following is the minimum possible value for \(x\) given the expression \(\ln(\ln(\ln(\ln x)))\).`,
    choices: ["0", "1", String.raw`\(e\)`, String.raw`\(e^e\)`, "NOTA"], answer: "E",
    solution: String.raw`Work backward from the outermost logarithm. Its argument must be strictly positive, and exponentiating preserves inequalities. Thus \[\begin{aligned}&\ln(\ln(\ln x))>0\iff\ln(\ln x)>1\\&\iff\ln x>e\iff x>e^e.\end{aligned}\] At the endpoint the outer logarithm would take the input \(0\). For any admissible \(x\), the midpoint \((x+e^e)/2\) is smaller and still admissible. Therefore no minimum exists. Choose E, none of the above.`,
  },
  {
    id: 30046, number: 46, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`Determine the only real root for \(f(x)=x^9-8\).`,
    choices: [String.raw`\(2^{1/9}\)`, String.raw`\(2^{1/3}\)`, String.raw`\(2^{1/2}\)`, "2", "NOTA"], answer: "B",
    solution: String.raw`A direct route uses the fact that the ninth power is strictly increasing on all real numbers. Taking the real ninth root gives \(x=8^{1/9}=(2^3)^{1/9}=2^{1/3}\), and strict increase rules out a second real solution.
Factoring by the difference of cubes we have \(f(x)=(x^3-2)(x^6+2x^3+4)\), and again
\[\begin{aligned}&f(x)=(x-2^{1/3})(x^2+2^{1/3}x+2^{2/3})\\&\quad\cdot(x^6+2x^3+4).\end{aligned}\]
The quadratic in \(x\) and the quadratic in \(x^3\) have negative discriminants, so neither can vanish for real \(x\). The only real solution comes from the first factor \(x-2^{1/3}=0\), so \(x=2^{1/3}\).`,
  },
  {
    id: 30047, number: 47, division: "Theta", topic: "Functions", difficulty: 4, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`Given \(f(x)=\frac{x}{x^2-1}\), \(g(x)=\frac{x+1}{x-3}\), and \(h(x)=\sqrt{x-1}\), for which of the following integers is \(f(g(h(x)))\) undefined?
\[\text{I. }1\qquad\text{II. }2\qquad\text{III. }3\qquad\text{IV. }10\]`,
    choices: ["I, II, and III only", "II and III only", "II and IV only", "I, II, III, and IV", "NOTA"], answer: "C",
    solution: String.raw`Testing each value,
\[f(g(h(1)))=f(g(0))=f\left(-\frac13\right),\]
which is defined.
\[\begin{aligned}
&f(g(h(2)))=f(g(1))\\
&=f(-1)=\frac{-1}{(-1)^2-1}=\frac{-1}{0},
\end{aligned}\]
which is undefined.
\[f(g(h(3)))=f(g(\sqrt2))=f\left(\frac{\sqrt2+1}{\sqrt2-3}\right),\]
which is defined: the input to \(f\) is neither \(1\) nor \(-1\).
\[f(g(h(10)))=f(g(3)),\]
which is undefined as \(g(3)=\frac{3+1}{3-3}=\frac40\), which is not defined. Thus II and IV only.
To find all exclusions at once, set \(t=\sqrt{x-1}\) with \(x\ge1\). The function \(g\) excludes \(t=3\). For the next stage, \(g(t)=1\) would require \(t+1=t-3\), which is impossible, while \(g(t)=-1\) gives \(t+1=3-t\) and \(t=1\). Translating back with \(x=t^2+1\) gives precisely \(10\) and \(2\).`,
  },
  {
    id: 30048, number: 48, division: "Theta", topic: "Systems of Equations", difficulty: 3, methods: ["Determinant"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`Given the system:
\[x+2y-z=3\]
\[2x-y+3z=1\]
\[ax+y+z=5\]
For what value of \(a\) does this system have no unique solution?`,
    choices: ["−3", "−1", "0", "2", "NOTA"], answer: "D",
    solution: String.raw`A linear system has no unique solution if the determinant of its coefficient matrix is zero, therefore:
\[\begin{aligned}
\begin{vmatrix}1&2&-1\\2&-1&3\\a&1&1\end{vmatrix}
&=1((-1)(1)-(3)(1))\\
&\quad-2((2)(1)-(3)(a))\\
&\quad+(-1)((2)(1)-(-1)(a))\\
&=-4-2(2-3a)-(2+a)\\
&=5a-10=0.
\end{aligned}\]
Thus \(5a=10\) or \(a=2\). A zero determinant need not mean no solution; it means no unique solution, as the question asks.
In fact this system is inconsistent at \(a=2\). Four times the first equation plus three times the second gives \(10x+5y+5z=15\). Five times the third gives the same left side equal to \(25\). These cannot both hold.`,
  },
  {
    id: 30049, number: 49, division: "Theta", topic: "Simplification", difficulty: 4, methods: ["Binomial Theorem"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Which of the following correctly simplifies the expression
\[\frac{x^5-5x^4+10x^3-10x^2+5x-1}{x^7+3x^6+x^5-5x^4-5x^3+x^2+3x+1}\]
where defined, given the fact that the expression is undefined at \(x=1\).`,
    choices: [String.raw`\(\frac1{(x+1)^2}\)`, String.raw`\(\frac{(x-1)^3}{(x+1)^3}\)`, String.raw`\(\frac{(x-1)^3}{(x+1)^5}\)`, String.raw`\(\frac{(x-1)^5}{(x+1)^5}\)`, "NOTA"], answer: "C",
    solution: String.raw`After the first division, test the new quotient at \(1\). Its coefficients add to \(1+4+5-5-4-1=0\), so the factor theorem guarantees another copy of \(x-1\). This explains why it is worth dividing twice.
The numerator is the binomial expansion of \((x-1)^5\). Additionally, \((x-1)\) must be a factor of the denominator as we have been told the expression is undefined at \(x=1\). Dividing the denominator by \((x-1)\) results in \(x^6+4x^5+5x^4-5x^2-4x-1\). We can now use the rational root theorem; however, looking at the answer choices suggests we should try to divide by \((x-1)\) again, resulting in \(x^5+5x^4+10x^3+10x^2+5x+1\) which is the binomial expansion of \((x+1)^5\). Thus:
\[\frac{(x-1)^5}{(x-1)^2(x+1)^5}=\frac{(x-1)^3}{(x+1)^5}.\]
The original restrictions \(x\ne1,-1\) still apply.`,
  },
  {
    id: 30050, number: 50, division: "Theta", topic: "Number Theory", difficulty: 3, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`Which of the following correctly writes \(0.00\overline{76}\) as a fraction?`,
    choices: [String.raw`\(\frac{19}{2475}\)`, String.raw`\(\frac{19}{2250}\)`, String.raw`\(\frac{38}{4995}\)`, String.raw`\(\frac{76}{9999}\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(u=0.00767676\ldots\). Shift the decimal point until the repeating block begins immediately after it, then shift by one more complete block. This gives \[\begin{aligned}
&100u=0.767676\ldots,\\
&\qquad10000u=76.767676\ldots.
\end{aligned}\] The fractional parts now match exactly. Subtracting cancels the repeating tails, so \(9900u=76\) and \(u=76/9900=\boxed{19/2475}\) after dividing both terms by \(4\).`,
  },
  {
    id: 30051, number: 51, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`The population of Boringville can be represented by \(450p\) people where \(p\) represents some positive integer. Let \(A\) represent the number of people in Boringville that are under the age of 18, let \(B\) represent the number of people who are between 18 and 35, let \(C\) represent the number of people between 36 and 50, \(D\) represent the number of people between 51 and 65, \(E\) represent the number of people over 65. Given that the ratio of \(A:B:C\) is \(1:3:7\) and the ratio of \(C:D:E\) is \(2:5:6\), what is the minimum possible value for \(p\) that guarantees an integer number of people in each category, \(A,B,C,D,\) and \(E\)?`,
    choices: ["1", "11", "23", "99", "NOTA"], answer: "B",
    solution: String.raw`The shared category \(C\) must have the same size in both ratios. The least common multiple of \(7\) and \(2\) is \(14\), so multiply the first ratio by \(2\) and the second by \(7\). Counting \(C\) once, the five sizes are \(2k,6k,14k,35k,42k\). The common scale \(k\) must itself be integral. For instance, the difference \(D-17A=35k-17(2k)=k\) is an integer because both counts are integers.
The total gives \(99k=450p\), or \(11k=50p\). Because \(11\) and \(50\) are relatively prime, \(p\) must be a multiple of \(11\). Taking \(p=11\) gives \(k=50\), so every category has an integer size. The least positive \(p\) is \(\boxed{11}\). The five counts are then \(100,300,700,1750,2100\), with total \(4950=450(11)\). In particular, the shared group of \(700\) people is counted just once in that total.`,
  },
  {
    id: 30052, number: 52, division: "Theta", topic: "Systems of Equations", difficulty: 4, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`Determine the value of \(y\) given that
\[\frac1{x-y}+\frac1{x+y}=\frac13\qquad\text{and}\qquad\frac1x=x-\frac{y^2}{x}.\]`,
    choices: ["0", String.raw`\(\frac16\)`, String.raw`\(\frac{\sqrt{35}}6\)`, "6", "NOTA"], answer: "E",
    solution: String.raw`The denominators require \(x\ne0\) and \(x\ne\pm y\). The useful link between the equations is \((x-y)(x+y)=x^2-y^2\). Once this product equals \(1\), neither of its factors can be zero.
Multiplying the 2nd equation through by \(x\), we have \(1=x^2-y^2\). Taking the left side of the 1st equation and finding a common denominator we have
\[\begin{aligned}
&\frac1{x-y}\cdot\frac{x+y}{x+y}+\frac1{x+y}\cdot\frac{x-y}{x-y}\\
&=\frac{x+y+x-y}{x^2-y^2}=\frac{2x}{x^2-y^2}.
\end{aligned}\]
Substituting \(1=x^2-y^2\), we have \(\frac{2x}{1}=\frac13\), or \(x=\frac16\). Plugging into \(1=x^2-y^2\) gets us \(1=\frac1{36}-y^2\), and then \(-\frac{35}{36}=y^2\) which has no real solution. If complex solutions are allowed, \(y=\pm i\sqrt{35}/6\); neither is listed. In either interpretation, the answer is NOTA.`,
  },
  {
    id: 30053, number: 53, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`Determine the slope of the line that passes through the focus of the parabola \(y^2+2y-x=1\) and the origin.`,
    choices: [String.raw`\(-\frac74\)`, String.raw`\(\frac12\)`, String.raw`\(\frac47\)`, String.raw`\(\frac23\)`, "NOTA"], answer: "C",
    solution: String.raw`The squared variable is \(y\), so the axis is horizontal. Completing the square locates the vertex. Moving along the axis by one quarter of the coefficient of \(x\) in the completed equation then locates the focus.
Rewrite \(y^2+2y-x=1\) as \(y^2+2y=x+1\), then complete the square to write in focus/directrix form \(y^2+2y+1=x+1+1\), and then \((y+1)^2=x+2\). A parabola written in the form \((y-k)^2=4p(x-h)\) has a focus at \((h+p,k)\). Therefore, the focus is found at \((-2+\frac14,-1)=(-\frac74,-1)\). The line going through this point and the origin would have a slope of
\[\frac{-1-0}{-7/4-0}=\frac1{7/4}=\frac47.\]`,
  },
  {
    id: 30054, number: 54, division: "Theta", topic: "Conic Sections", difficulty: 5, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`How many of the following conics are degenerate?
\[x^2+4xy+4y^2-2x+4y=-1.\]
\[9x^2+16y^2-54x+64y+145=0.\]
\[x^2-y^2-4x-6y+13=0.\]`,
    choices: ["0", "1", "2", "3", "NOTA"], answer: "B",
    solution: String.raw`The first equation contains a mixed term. Factoring its quadratic part gives \((x+2y)^2-2x+4y=-1\). The direction \((-2,1)\) makes the squared part constant but has nonzero linear coefficient \((-2,4)\cdot(-2,1)=8\), so this is a genuine rotated parabola, not a degenerate pair of lines.

For the second equation, add \(9(3^2)=81\) and \(16(2^2)=64\) to complete both squares. These additions bring the right side to \(-145+81+64=0\).
\[\begin{aligned}
9x^2+16y^2-54x+64y+145&=0,\\
9(x^2-6x)+16(y^2+4y)&=-145,\\
9(x-3)^2+16(y+2)^2&=0.
\end{aligned}\]
This is the single point \((3,-2)\), so it is degenerate.
\[\begin{aligned}
x^2-y^2-4x-6y+13&=0,\\
(x^2-4x)-(y^2+6y)&=-13,\\
(x-2)^2-(y+3)^2&=-13+4-9=-18.
\end{aligned}\]
Note that the negative value from the last conic is not a problem: dividing by \(-18\) gives a nondegenerate hyperbola. So only one of the conics is degenerate.
For another check on the first conic, set \(u=x+2y\) and \(v=x-2y\). These determine \(x=(u+v)/2\) and \(y=(u-v)/4\), so the change of coordinates is reversible. The equation becomes \(v=(u^2+1)/2\), visibly a parabola.`,
  },
  {
    id: 30055, number: 55, division: "Theta", topic: "Inequalities", difficulty: 4, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`How many integer solutions are there to the inequality \(2|3x-1|-|2-x|<5\)?`,
    choices: ["0", "1", "2", "3", "NOTA"], answer: "C",
    solution: String.raw`The absolute value equation has critical values where each absolute value term equals zero, so we will bound our intervals by \(x=\frac13\) and \(x=2\).

When \(x<\frac13\), our inequality becomes \(2(1-3x)-(2-x)<5\) which simplifies to \(-5x<5\), and then \(x>-1\). The only integer on the interval \(-1<x<\frac13\) is 0.

When \(\frac13\le x<2\), we can just test \(x=1\) as this is the only integer in this interval: \(2|3(1)-1|-|2-1|=4-1=3<5\), therefore 1 is also a solution.

For \(x\ge2\), our inequality becomes \(2(3x-1)-(x-2)<5\) which simplifies to \(6x-2-x+2<5\), and then \(5x<5\), and then \(x<1\), which is not within \(x\ge2\) so there are no additional integer solutions here.

Therefore, the only integer solutions are \(x=0\) and \(x=1\), or 2 solutions.
As a check on the strict inequality, the middle interval gives \(2(3x-1)-(2-x)=7x-4\), so the cutoff there is \(x<9/7\). Combining all three intervals gives the real solution set \((-1,9/7)\), containing just the integers \(0\) and \(1\).`,
  },
  {
    id: 30056, number: 56, division: "Theta", topic: "Function Analysis", difficulty: 3, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`Given that \(f(x)=\frac1{x-2}+\frac2{x+1}-\frac3{x^2-x-2}\), how many vertical asymptotes does \(f(x)\) have?`,
    choices: ["0", "1", "2", "3", "NOTA"], answer: "B",
    solution: String.raw`The original expression excludes \(2\) and \(-1\). Combine all three terms over a common denominator to see which factors cancel.
\[\begin{aligned}
&\frac1{x-2}+\frac2{x+1}-\frac3{(x+1)(x-2)}
\\&=\frac{x+1+2x-4-3}{(x+1)(x-2)}\\
&=\frac{3x-6}{(x+1)(x-2)}\\
&=\frac{3(x-2)}{(x+1)(x-2)}.
\end{aligned}\]
Canceling \(x-2\) leaves a hole at \(x=2\), since that input remains excluded. The uncanceled denominator \(x+1\) gives the only vertical asymptote, \(x=-1\). Away from the two excluded inputs, \(f(x)=3/(x+1)\). Near \(2\) this approaches \(1\), so the missing point is \((2,1)\). Near \(-1\) the denominator approaches zero while the numerator stays \(3\), making the magnitude unbounded.`,
  },
  {
    id: 30057, number: 57, division: "Theta", topic: "Systems of Equations", difficulty: 5, methods: ["Substitution"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`Given that \(xy=6\) and \(x^3y+xy^3-2x^2y^2-2x-2y=16\), which of the following is a possible value of \(x^2+y^2\)?`,
    choices: [String.raw`\(\frac{148}{9}\)`, String.raw`\(\frac{202}{9}\)`, String.raw`\(\frac{68}{3}\)`, String.raw`\(\frac{74}{3}\)`, "NOTA"], answer: "A",
    solution: String.raw`We can start by substituting \(xy=6\) into the larger equation, giving us \(6x^2+6y^2-72-2x-2y=16\). Reorganizing, we have \(6(x^2+y^2)-2(x+y)-88=0\). Divide by 2 and we have \(3(x^2+y^2)-(x+y)-44=0\). Now note that \((x+y)^2=x^2+2xy+y^2\), or \((x+y)^2-12=x^2+y^2\). Substituting again, we have \(3((x+y)^2-12)-(x+y)-44=0\). Now simplify:
\[3(x+y)^2-(x+y)-80=0.\]
Let's set \(x+y=Q\), then we see we have a simple quadratic
\[3Q^2-Q-80=(3Q-16)(Q+5)=0,\]
so \(Q=\frac{16}{3}\) and \(Q=-5\). Looking at the answer choices, we will focus on \(Q=x+y=\frac{16}{3}\). Since
\[\begin{aligned}
&(x+y)^2-12=x^2+y^2\\
&=\left(\frac{16}{3}\right)^2-12=\frac{256}{9}-\frac{108}{9}=\frac{148}{9}.
\end{aligned}\]
The other branch gives \(x^2+y^2=13\), not listed. Both sums are compatible with real \(x,y\), since the discriminants of \(t^2-Qt+6\) are nonnegative.
To verify the listed value is attainable, use \((t-x)(t-y)=t^2-(x+y)t+xy\). For the sum \(16/3\) the equation is \(3t^2-16t+18=0\), with roots \((8\pm\sqrt{10})/3\). These two numbers have the required product \(6\).`,
  },
  {
    id: 30058, number: 58, division: "Theta", topic: "Polynomial Equations", difficulty: 4, methods: ["Substitution", "Vieta's Formulas"],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`Find the sum of all solutions to the equation \(2^{4x}+70(2^{2x})+64=15(2^{3x})+120(2^x)\).`,
    choices: ["5", "6", "7", "15", "NOTA"], answer: "B",
    solution: String.raw`Make \(u=2^x\), then rewrite the equation as \(u^4+70u^2+64=15u^3+120u\). Setting equal to zero we have
\[u^4-15u^3+70u^2-120u+64=0.\]
This factors as \((u-1)(u-2)(u-4)(u-8)=0\), so all four roots are positive and correspond to real \(x\). If we call the roots of the original equation \(x_1,x_2,x_3,x_4\), each root has the relationship with the \(u\) equation as \(x=\log_2(u)\). Therefore, the sum of the roots of the original equation equals
\[\log_2(u_1)+\log_2(u_2)+\log_2(u_3)+\log_2(u_4),\]
which, using properties of logarithms becomes \(\log_2(u_1u_2u_3u_4)\). By Vieta, \(u_1u_2u_3u_4=64\), therefore \(x_1+x_2+x_3+x_4=\log_2 64=6\).
To discover the factorization, try \(u=1\) first. Division by \(u-1\) gives \(u^3-14u^2+56u-64\), which vanishes at \(2\). Dividing by \(u-2\) leaves \(u^2-12u+32=(u-4)(u-8)\). The corresponding exponents are \(0,1,2,3\), including \(0\) because \(2^0=1\).`,
  },
  {
    id: 30059, number: 59, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: { competition: "2026 January Statewide", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`\[\frac{10\%}{5\%}=\_\_\_\]`,
    choices: ["0.5", "2%", "20%", "200%", "NOTA"], answer: "D",
    solution: String.raw`Both percentages are measured in hundredths, so those units cancel in the quotient. The question asks how many times as large \(10\%\) is as \(5\%\). One whole is \(100\%\), so two wholes are \(200\%\).
\[\frac{10\%}{5\%}=\frac{1/10}{1/20}=2=200\%.\]`,
  },
  {
    id: 30060, number: 60, division: "Theta", topic: "Number Theory", difficulty: 1, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`How many of these four sets below are CLOSED under the given operation?
\[\begin{array}{ll}
\{\text{Odd Integers}\}\text{ Addition} & \{\text{Integers}\}\text{ Multiplication}\\
\{\text{Rational Numbers}\}\text{ Division} & \{\text{Natural Numbers}\}\text{ Subtraction}
\end{array}\] Here CLOSED requires the operation to be defined and stay in the set for every ordered pair, including a zero divisor when testing division.`,
    choices: ["1", "2", "3", "4", "NOTA"], answer: "A",
    solution: String.raw`To disprove closure, finding even one failed pair suffices. For example, \(1+1=2\) takes two odd inputs outside the odd integers, while \(1\div0\) fails before it can produce any output at all. Proving closure requires a reason that works for every pair.
Odd + odd = even, so the odd integers are not closed under addition. Division by \(0\) (which is rational) is undefined, so the rational numbers are not closed under division. Since \(3-8=-5\) the Natural numbers are not closed under subtraction. However, the product of two integers will always result in another integer. Thus only \(\boxed1\) of the sets is closed under its given operation. Here closure requires that the operation be defined and remain in the set for every ordered pair, including a zero divisor in the division test.`,
  },
  {
    id: 30061, number: 61, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Rational Root Theorem"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Find the number of rational zeros of \(P(x)=x^3+2x^2-4x+5\).`,
    choices: ["1", "2", "3", "4", "NOTA"], answer: "E",
    solution: String.raw`If a rational zero is \(p/q\) in lowest terms with \(q>0\), then \(p\) must divide the constant \(5\) and \(q\) must divide the leading coefficient \(1\). Hence \(q=1\), so testing integer divisors of \(5\) covers every rational possibility.
By the Rational Zero's Theorem, the set of potential rational zeros of \(P(x)\) is \(\{\pm1,\pm5\}\). Testing each of these values one at a time we get:
\[\begin{aligned}
P(-1)&=(-1)^3+2(-1)^2-4(-1)+5=10,\\
P(1)&=1^3+2(1)^2-4(1)+5=4,\\
P(-5)&=(-5)^3+2(-5)^2-4(-5)+5=-50,\\
P(5)&=5^3+2(5)^2-4(5)+5=160.
\end{aligned}\]
Therefore, \(P(x)\) has no rational zeros, so the answer is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30062, number: 62, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`Write the equation of a line in standard form passing through the point \((3,-5)\) and perpendicular to the line \(y=\frac34x+2\).`,
    choices: [String.raw`\(3x-4y=29\)`, String.raw`\(3x+4y=-11\)`, String.raw`\(4x+3y=-3\)`, String.raw`\(4x-3y=27\)`, "NOTA"], answer: "C",
    solution: String.raw`The line \(y=\frac34x+2\) has slope \(\frac34\). A perpendicular line has slope \(-\frac43\), so write it as \(4x+3y=C\). Substituting \((3,-5)\) gives
\[4(3)+3(-5)=12-15=-3.\]
The answer is \(\boxed{4x+3y=-3}\), or \(4x+3y+3=0\).
The point-slope equation makes the conversion explicit. From \(y+5=-\frac43(x-3)\), multiply by \(3\) to obtain \(3y+15=-4x+12\). Moving the variables to the left gives \(4x+3y=12-15\).`,
  },
  {
    id: 30063, number: 63, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`Given \(f(x)=3x+7\) and \(g(x)=x^2+2x-1\), then \(g(g(g(f(-2))))=?\)`,
    choices: ["-7", "2", "7", "62", "NOTA"], answer: "D",
    solution: String.raw`One way to keep track of the three applications is to rewrite \(g(t)=(t+1)^2-2\). Starting with \(f(-2)=1\), each round adds one to the previous result, squares that sum, then subtracts two.
\[\begin{aligned}
&f(-2)=3(-2)+7=1,\\
&\qquad g(1)=1^2+2(1)-1=2.
\end{aligned}\]
\[\begin{aligned}&g(2)=2^2+2(2)-1=7,\\&\qquad g(7)=7^2+2(7)-1=49+14-1=\boxed{62}.\end{aligned}\]`,
  },
  {
    id: 30064, number: 64, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: ["Row Operations"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Given \(x-2y+3z=3\), \(2x+y+5z=8\), and \(3x-y-3z=-22\), solve for \((x,y,z)\). What is \(x+y+z\)?`,
    choices: ["-4", "0", "1", "3", "NOTA"], answer: "B",
    solution: String.raw`The first two left sides add to \(3x-y+8z\), which matches the third in both the \(x\) and \(y\) terms. Subtracting the third equation from that sum therefore isolates \(z\) immediately as \(11z=3+8-(-22)\).
Add the equations \(2x+y+5z=8\) and \(3x-y-3z=-22\) to eliminate \(y\):
\[5x+2z=8-22=-14.\]
Add twice \(2x+y+5z=8\) to \(x-2y+3z=3\):
\[5x+13z=3+2(8)=19.\]
Subtracting gives \(11z=33\), so \(z=3\). Then
\[5x+2(3)=-14\ \Longrightarrow\ x=-4,\]
\[2(-4)+y+5(3)=8\ \Longrightarrow\ y=1.\]
Therefore, \(x+y+z=-4+1+3=\boxed0\).`,
  },
  {
    id: 30065, number: 65, division: "Theta", topic: "Inequalities", difficulty: 3, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`When the following system is graphed, there are no solutions in which quadrant(s)?
\[2x+y\le4\]
\[x-2y\le-2\]`,
    choices: ["I, II", "II", "II, III", "IV", "NOTA"], answer: "D",
    solution: String.raw`A quick sign test singles out the impossible quadrant. In Quadrant IV, \(x>0\) and \(-2y>0\), so \(x-2y\) is positive and cannot be at most \(-2\). To prove this is the only missing quadrant, it suffices to exhibit one valid point in each of the other three.
Shade below \(2x+y\le4\), shade above \(x-2y\le-2\). In slope-intercept form, these are
\[y\le4-2x,\qquad y\ge\frac{x}{2}+1.\]
Both boundary lines are solid because equality is included. Their intersection satisfies \(4-2x=x/2+1\), giving \((x,y)=(6/5,8/5)\). The overlap is the wedge to the left of this point.
[[solution-diagram:theta-feb-2026-6]]
The overlap contains points in Quadrants I, II, and III, for example \((1,2)\), \((-1,1)\), and \((-4,-1/2)\). If \(x>0\), the second inequality forces \(y\ge x/2+1>0\), so no point in Quadrant \(\boxed{\text{IV}}\) satisfies the system.`,
  },
  {
    id: 30066, number: 66, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`For the function \(y=2x^2-8x+3\), determine the equation of the axis of symmetry \((x=a)\) and the minimum value \((y=b)\). What is \(a+b\)?`,
    choices: ["-3", "1", "2", "5", "NOTA"], answer: "A",
    solution: String.raw`\[y=2x^2-8x+3=2(x^2-4x)+3.\]
To complete the square, \(\left(\frac12(-4)\right)^2=(-2)^2=4\). Hence
\[y=2(x^2-4x+4)+3-4(2)=2(x-2)^2-5.\]
Thus \(a=2\), \(b=-5\), and \(a+b=2+(-5)=\boxed{-3}\).
The square \((x-2)^2\) is always nonnegative and vanishes exactly at \(2\), so the lowest output is \(-5\). For any distance \(d\), both \(2-d\) and \(2+d\) give \(2d^2-5\), proving that the symmetry line is \(x=2\).`,
  },
  {
    id: 30067, number: 67, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: ["Discriminant Test"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`What are the \(x\)-coordinates of the \(x\)-intercepts of \(f(x)=x^2-3x+15\)?`,
    choices: ["3, 5", "-3, 5", "3, -5", "-3, -5", "NOTA"], answer: "E",
    solution: String.raw`The discriminant \((b^2-4ac)\) is
\[(-3)^2-4(1)(15)=9-60=-51.\]
\(b^2-4ac<0\) implies no real root (no \(x\)-intercepts), so the answer is \(\boxed{\text{NOTA}}\).
The same conclusion follows by completing the square. Since \(f(x)=(x-\frac32)^2+\frac{51}{4}\), even the lowest point of the graph is above the \(x\)-axis.`,
  },
  {
    id: 30068, number: 68, division: "Theta", topic: "Complex Numbers", difficulty: 1, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`In what quadrant does the point \(-3+5i\) lie on the argand plane (the complex number plane)?`,
    choices: ["I", "II", "III", "IV", "NOTA"], answer: "B",
    solution: String.raw`Read \(a+bi\) as the ordered pair \((a,b)\). Quadrants are numbered counterclockwise starting in the upper right, so a negative real part and a positive imaginary part place the point in the second quadrant.
Move left \(3\) on the real number axis and up \(5\) on the imaginary axis (like graphing \((-3,5)\)). This is in Quadrant \(\boxed{\text{II}}\).`,
  },
  {
    id: 30069, number: 69, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: ["Row Operations"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`Find the quadratic function \(f(x)=ax^2+bx+c\) that passes through the points \((-2,9)\), \((1,-6)\), \((3,4)\). What is the sum \(a+b+c\)?`,
    choices: ["-12", "-9", "-6", "0", "NOTA"], answer: "C",
    solution: String.raw`The requested sum is immediately available because \(f(1)=a(1)^2+b(1)+c=a+b+c\). The point \((1,-6)\) already fixes that sum. The other two points determine the individual coefficients.
Substituting the three points into \(y=Ax^2+Bx+C\) gives
\[\begin{aligned}
9A+3B+C&=4 &&\text{from }(3,4),\\
4A-2B+C&=9 &&\text{from }(-2,9),\\
A+B+C&=-6 &&\text{from }(1,-6).
\end{aligned}\]
Subtracting the second equation from the first gives \(5A+5B=-5\), or \(A+B=-1\). Subtracting the third equation from the second gives \(3A-3B=15\), or \(A-B=5\). Adding these yields \(2A=4\), so \(A=2\). Then \(2+B=-1\), giving \(B=-3\), and \(2-3+C=-6\), giving \(C=-5\).
\[A+B+C=2-3-5=\boxed{-6}.\]`,
  },
  {
    id: 30070, number: 70, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`How many pounds of salt must be added to 80 pounds of a \(5\%\) salt solution to make a \(24\%\) salt solution?`,
    choices: ["5 lbs.", "15 lbs.", "20 lbs.", "30 lbs.", "NOTA"], answer: "C",
    solution: String.raw`Let \(x\) be the number of pounds of pure salt added. The table organizes the mixture; its last column is \(100\) times the salt mass, so the percentages can be used without decimal factors.
[[solution-diagram:theta-feb-2026-11]]
\[\begin{aligned}&400+100x=24x+1920\\&\ \Longrightarrow\ 76x=1520\\&\ \Longrightarrow\ x=20.\end{aligned}\]
The answer is \(\boxed{20}\) pounds of salt.
A second method tracks the mass of everything except salt. Initially this is \(80(0.95)=76\) pounds. In the final mixture that same mass is \(76\%\) of the total, so the total must be \(76/0.76=100\) pounds. The increase is \(100-80=20\) pounds.`,
  },
  {
    id: 30071, number: 71, division: "Theta", topic: "Simplification", difficulty: 3, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`When simplifying the expression
\[\frac{(6x^{2/7}y^{-4}z^0)^3}{9x^2y^5z^{-8}},\]
the final result is of the form \(Kx^ay^bz^c\) where \(K,a,b,\) and \(c\) are some rational numbers. What is \(a+b+c\)?`,
    choices: [String.raw`\(-\frac{71}{7}\)`, String.raw`\(-\frac{92}{7}\)`, String.raw`\(-\frac{99}{7}\)`, String.raw`\(-\frac{101}{7}\)`, "NOTA"], answer: "A",
    solution: String.raw`To check only the exponent sum, set \(x=y=z=t>0\). The final power of \(t\) is \(a+b+c\). In the original expression this exponent is \(3(2/7-4+0)-(2+5-8)\). Subtracting the denominator exponent adds \(1\) here.
Apply the power rule to each factor in the numerator, then subtract denominator exponents:
\[\frac{(6x^{2/7}y^{-4}z^0)^3}{9x^2y^5z^{-8}}
=\frac{216x^{6/7}y^{-12}}{9x^2y^5z^{-8}}
=24x^{-8/7}y^{-17}z^8.\]
Thus
\[a+b+c=-\frac87-17+8=\boxed{-\frac{71}{7}}.\]`,
  },
  {
    id: 30072, number: 72, division: "Theta", topic: "Logs and Exponents", difficulty: 5, methods: ["Logarithms"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`Which of the following expressions is equal to \(\log_2x\), if \(x>0\) satisfies the following equation?
\[\frac{\log_2(\sqrt{x})+\log_{\sqrt2}(x)}{\sqrt{\log_2(x)}}
=
\frac{\log_4(\sqrt[4]{x})+\log_{\sqrt[4]{4}}(x)}{\sqrt[4]{\log_4(x)}}\]`,
    choices: [String.raw`\(8\left(\frac5{17}\right)^4\)`, String.raw`\(2\left(\frac{17}{5}\right)^4\)`, String.raw`\(8\left(\frac{17}{5}\right)^4\)`, String.raw`\(8\left(\frac{10}{17}\right)^4\)`, "NOTA"], answer: "D",
    solution: String.raw`A root in the logarithm's argument and a root in its base have opposite effects. By change of base, \(\log_b(x^{1/n})=\frac1n\log_b x\), while \(\log_{b^{1/n}}x=\frac{\ln x}{(\ln b)/n}=n\log_b x\). This explains the reciprocal multipliers on each side.
By log properties, we can rewrite the equation as
\[\frac{\frac12\log_2x+2\log_2x}{\sqrt{\log_2x}}
=\frac{\frac14\log_4x+4\log_4x}{\sqrt[4]{\log_4x}}.\]
The real radicals and nonzero denominators require \(x>1\). Thus both logarithms are positive, and simplifying gives
\[\frac52(\log_2x)^{1/2}=\frac{17}{4}(\log_4x)^{3/4}.\]
Since \(\log_4x=\frac12\log_2x\), we can rearrange to get
\[\frac{10}{17}(\log_2x)^{1/2}=2^{-3/4}(\log_2x)^{3/4},\]
\[(\log_2x)^{1/4}=\frac{10}{17}\sqrt[4]{8}.\]
Raise both positive sides to the fourth power:
\[\log_2x=\left(\frac{10}{17}\sqrt[4]{8}\right)^4=\boxed{8\left(\frac{10}{17}\right)^4}.\]`,
  },
  {
    id: 30073, number: 73, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`Given \(x=\log_2(\log_3(\log_4 64))\), then \(x=?\)`,
    choices: ["1", "2", "3", "4", "NOTA"], answer: "E",
    solution: String.raw`Each logarithm asks for an exponent. Reading from the inside out, the three facts needed are \(4^3=64\), \(3^1=3\), and \(2^0=1\). The last logarithm takes the positive input \(1\) and can legitimately return zero.
\[\begin{aligned}
&x=\log_2(\log_3(\log_4 64))\\
&=\log_2(\log_3 3)=\log_2 1=0.
\end{aligned}\]
Since \(0\) is not listed, the answer is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30074, number: 74, division: "Theta", topic: "Probability", difficulty: 4, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`A real number \(x\) is chosen uniformly at random from the interval \((0,10)\). What is the probability that
\[(x^2-5x+6)(x^2-9x+18)(x^2-9x+14)(x^2-7x+12)\]
is positive?`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac35\)`, String.raw`\(\frac7{10}\)`, String.raw`\(\frac45\)`, "NOTA"], answer: "D",
    solution: String.raw`A factor \((x-r)^m\) changes sign across \(r\) exactly when \(m\) is odd. All factors with other roots retain their signs sufficiently close to \(r\). This lets us work backward from the interval above the largest root without choosing a test point in every interval.
Factoring each quadratic gives
\[\begin{aligned}&(x-2)(x-3)(x-3)(x-6)\\&\quad\cdot(x-2)(x-7)(x-3)(x-4),\end{aligned}\]
or \((x-2)^2(x-3)^3(x-4)(x-6)(x-7)\). This expression is positive when \(x>7\), and then changes signs at \(x=3,4,6,\) and \(7\). It does not change sign at \(x=2\), but equals zero there. Thus, within \((0,10)\), the expression is positive for
\[x\in(0,2)\cup(2,3)\cup(4,6)\cup(7,10).\]
The isolated zero at \(2\) has no effect on length. These intervals have total length \(8\), while \((0,10)\) has length \(10\). Thus, the probability is \(\frac8{10}=\boxed{\frac45}\).`,
  },
  {
    id: 30075, number: 75, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`Factor: \((3x-4)^2-(2x+5)^2\). Which of the following is one of the factors?`,
    choices: [String.raw`\(x-1\)`, String.raw`\(x-9\)`, String.raw`\(5x-1\)`, String.raw`\(5x-9\)`, "NOTA"], answer: "B",
    solution: String.raw`Treat each parenthesis as a single quantity in \(A^2-B^2=(A+B)(A-B)\). In forming the difference, distribute the minus sign over both terms of \(2x+5\), giving \(3x-4-2x-5\).
\[\begin{aligned}&(3x-4)^2-(2x+5)^2\\&=(3x-4+2x+5)\\&\quad\cdot(3x-4-2x-5)\\&=(5x+1)(x-9).\end{aligned}\]
The answer is \(\boxed{x-9}\).`,
  },
  {
    id: 30076, number: 76, division: "Theta", topic: "Function Analysis", difficulty: 1, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`What is(are) the equation(s) of the horizontal asymptote(s) for the following rational function?
\[f(x)=\frac{6x^2-3x+2}{4x^2-9}\]`,
    choices: [String.raw`\(y=\pm\frac32\)`, String.raw`\(x=\pm\frac32\)`, String.raw`\(y=\frac32\)`, String.raw`\(x=\frac32\)`, "NOTA"], answer: "C",
    solution: String.raw`When the degree of the numerator and denominator are equal, the horizontal asymptote is the quotient of the leading coefficients:
\[y=\frac64=\boxed{\frac32}.\]
Divide both numerator and denominator by \(x^2\) for large \(|x|\). The fraction becomes \(\frac{6-3/x+2/x^2}{4-9/x^2}\). In both directions all terms involving \(1/x\) or \(1/x^2\) approach zero, giving the same horizontal asymptote.`,
  },
  {
    id: 30077, number: 77, division: "Theta", topic: "Polynomials", difficulty: 2, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`When multiplied, what is the coefficient of the \(x^3\) term for \((x^2-x+2)(x^3+3x^2-5x+4)\)?`,
    choices: ["-6", "-1", "-8", "-3", "NOTA"], answer: "A",
    solution: String.raw`Exponents add when powers of \(x\) are multiplied. Starting from the degrees \(2,1,0\) in the first factor, the only matching degrees in the second factor are \(1,2,3\), respectively. This identifies every contribution without expanding the whole product.
The terms contributing to \(x^3\) are
\[\begin{aligned}
&(x^2)(-5x)+(-x)(3x^2)+2(x^3)\\
&=(-5-3+2)x^3=-6x^3.
\end{aligned}\]
The answer is \(\boxed{-6}\).`,
  },
  {
    id: 30078, number: 78, division: "Theta", topic: "Polynomials", difficulty: 3, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`Factor by completing the square: \(x^4+2x^2+9\). Which of the following is one of the factors?`,
    choices: [String.raw`\(x^2+3\)`, String.raw`\(x^2+x+3\)`, String.raw`\(x^2-x+3\)`, String.raw`\(x^2-2x+3\)`, "NOTA"], answer: "D",
    solution: String.raw`The end terms \(x^4\) and \(9\) are squares of \(x^2\) and \(3\). Their binomial square has middle term \(2(x^2)(3)=6x^2\). The given middle term falls short by \(4x^2\), itself a square, which suggests a difference of squares.
\[\begin{aligned}
x^4+2x^2+9
&=x^4+2x^2+4x^2+9-4x^2\\
&=(x^4+6x^2+9)-4x^2\\
&=(x^2+3)^2-(2x)^2\\
&=(x^2+3+2x)(x^2+3-2x)\\
&=(x^2+2x+3)(x^2-2x+3).
\end{aligned}\]
Thus \(\boxed{x^2-2x+3}\) is a factor.`,
  },
  {
    id: 30079, number: 79, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`What is the least common multiple, plus the greatest common factor of 126 and 140?`,
    choices: ["14", "648", "1274", "1310", "NOTA"], answer: "C",
    solution: String.raw`\[126=6\times21=2\times3\times7\times3=2\times3^2\times7,\]
\[140=10\times14=2^2\times5\times7.\]
The LCM uses the largest exponent of each prime, and the GCF uses the smallest:
\[\operatorname{LCM}=2^2\times3^2\times5\times7=1260,\]
\[\operatorname{GCF}=2\times7=14.\]
The sum is \(1260+14=\boxed{1274}\).
A quick check uses the difference \(140-126=14\). Every common factor divides this difference, and \(14\) divides both numbers, so it is the GCF. The remaining factors \(9\) and \(10\) are relatively prime, so the LCM is \(14\cdot9\cdot10\).`,
  },
  {
    id: 30080, number: 80, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Remainder Theorem"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`What is the remainder when \(x^4+7x^3+5x^2-8x-14\) is divided by \(x+6\)?`,
    choices: ["-6", "-2", "4", "6", "NOTA"], answer: "B",
    solution: String.raw`Writing the dividend as \((x+6)Q(x)+r\) explains the substitution \(x=-6\). It makes the entire quotient term vanish, leaving only the constant remainder \(r\). Direct evaluation gives \(1296-1512+180+48-14=-2\).
Use synthetic division, \(x+6=0\ \Longrightarrow\ x=-6\).
[[solution-diagram:theta-feb-2026-21]]
Bring down the leading \(1\), then repeatedly multiply by \(-6\) and add in the next column. The quotient is \(x^3+x^2-x-2\); the final entry is the remainder, \(\boxed{-2}\).`,
  },
  {
    id: 30081, number: 81, division: "Theta", topic: "Systems of Equations", difficulty: 4, methods: ["Substitution"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`Given \(3x^2-5y^2=22\) and \(3x^2-y^2-6x=8\), solve the system for all real ordered pairs \((x,y)\) that satisfy the system. What is the sum of all the real coordinates of the ordered pair solutions? That is, what is \(x_1+y_1+x_2+y_2+\cdots\) where each \(x_k\) and \(y_k\) corresponds to a real ordered pair solution \((x_k,y_k)\).`,
    choices: ["8", "6", "5", "4", "NOTA"], answer: "B",
    solution: String.raw`Since only \(y^2\) appears, every nonzero real \(y\) comes with its opposite at the same \(x\). The two \(y\) values will cancel in the sum, while the corresponding \(x\) will be counted twice. We must still reject any \(x\) that forces \(y^2<0\).
\[3x^2-5y^2=22\ \Longrightarrow\ y^2=\frac{3x^2-22}{5}.\]
Substitute this into the other equation:
\[3x^2-\frac{3x^2-22}{5}-6x=8,\]
\[15x^2-3x^2+22-30x=40,\]
\[12x^2-30x-18=0\ \Longrightarrow\ 2x^2-5x-3=0.\]
The correct factorization is
\[(2x+1)(x-3)=0,\]
giving \(x=3\) or \(x=-\frac12\). For \(x=3\), \(y^2=1\), so \(y=1,-1\). For \(x=-\frac12\), \(y^2=-17/4<0\), so there is no real \(y\). The real ordered pairs that satisfy the system are \((3,1)\) and \((3,-1)\). The final answer is
\[3+1+3+(-1)=\boxed6.\]`,
  },
  {
    id: 30082, number: 82, division: "Theta", topic: "Sequences", difficulty: 3, methods: ["Recursion"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`Define a sequence such that \(a_1=1\) and \(a_{n+1}=1+ia_n\) for all \(n\ge1\) and \(i=\sqrt{-1}\). Compute \(a_{1066}\). (By the way, the year 1066 is when the Battle of Hastings was fought in England.)`,
    choices: ["1", "-1", String.raw`\(i\)`, String.raw`\(-i\)`, "NOTA"], answer: "E",
    solution: String.raw`The first few terms are \(a_1=1\), \(a_2=1+i\), \(a_3=i\), \(a_4=0\), \(a_5=1\), and from there it repeats every \(4\) terms. Since \(1066\equiv2\pmod4\), \(a_{1066}=1+i\). This is not listed, so the answer is \(\boxed{\text{NOTA}}\).
Repetition follows from the recurrence itself. Four successive applications give \(a_{n+4}=1+i+i^2+i^3+i^4a_n=a_n\). Thus subtracting \(4\cdot266\) from the index preserves the term and leaves index \(2\).`,
  },
  {
    id: 30084, number: 84, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: ["Point-to-Line Distance Formula"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`The shortest distance between a point \((x_0,y_0)\) and a line \(Ax+By+C=0\) is given by
\[\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}.\]
Compute the shortest distance between the lines \(x+2y=20\) and \(x+2y=25\).`,
    choices: ["5", String.raw`\(\sqrt5\)`, "1", String.raw`\(\frac{\sqrt5}{5}\)`, "NOTA"], answer: "B",
    solution: String.raw`To compute the distance between the lines, it suffices to consider one point on one of the lines and find the distance from that point to the other line (since the lines are equally spaced everywhere). Picking \((20,0)\) from the first line, the formula gives
\[\frac{|1(20)+2(0)-25|}{\sqrt{1^2+2^2}}=\frac5{\sqrt5}=\boxed{\sqrt5}.\]
For any point \((x_0,y_0)\) on the first line, \(x_0+2y_0=20\). Thus the numerator in the distance formula is always \(|20-25|\). This proves that the choice of point cannot change the answer.`,
  },
  {
    id: 30085, number: 85, division: "Theta", topic: "Analytic Geometry", difficulty: 5, methods: ["Point-to-Line Distance Formula"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`The shortest distance between a point \((x_0,y_0)\) and a line \(Ax+By+C=0\) is given by
\[\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}.\]
Let \(S\) be the set of all points \(P\) such that the distance from \(P\) to \((0,0)\) is half the distance from \(P\) to the line \(3x+4y=5\). There exist real numbers \(A,B,C,D,\) and \(E\) such that \(S\) is modeled by the equation
\[Ax^2+Bxy+Cy^2+Dx+Ey=1.\]
Compute \(A+B+C+D+E\).`,
    choices: [String.raw`\(\frac{67}{50}\)`, String.raw`\(\frac{81}{25}\)`, String.raw`\(-\frac{213}{50}\)`, String.raw`\(\frac{221}{25}\)`, "NOTA"], answer: "D",
    solution: String.raw`For a point \((x,y)\), the distance to \((0,0)\) is \(\sqrt{x^2+y^2}\), while the distance to the line \(3x+4y=5\) is \(\frac{|3x+4y-5|}{\sqrt{3^2+4^2}}\). So, we're interested in points such that
\[\sqrt{x^2+y^2}=\frac1{10}|3x+4y-5|.\]
Multiplying both sides by \(10\) and squaring gives
\[\begin{aligned}
&100x^2+100y^2\\
&=9x^2+16y^2+25+24xy-30x-40y.
\end{aligned}\]
Rearranging and dividing by \(25\),
\[\frac{91}{25}x^2-\frac{24}{25}xy+\frac{84}{25}y^2+\frac{30}{25}x+\frac{40}{25}y=1.\]
Adding the coefficients on the LHS (left-hand side) gives
\[\frac{91-24+84+30+40}{25}=\boxed{\frac{221}{25}}.\]
A shortcut avoids expanding the square. The normalized left side is \(F(x,y)=1+\frac{100(x^2+y^2)-(3x+4y-5)^2}{25}\), whose constant term cancels. Evaluating at \((1,1)\) adds its coefficients, giving \(1+(200-4)/25=221/25\). This evaluates a polynomial and does not require \((1,1)\) to belong to \(S\).`,
  },
  {
    id: 30086, number: 86, division: "Theta", topic: "Conic Sections", difficulty: 5, methods: ["Discriminant Test"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`The shortest distance between a point \((x_0,y_0)\) and a line \(Ax+By+C=0\) is given by
\[\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}.\]
Let \(S\) be the set of all points \(P\) such that the product of the distance from \(P\) to the line \(y=x\) and the distance from \(P\) to the line \(y=-\frac34x\) is \(\frac1{5\sqrt2}\). Set \(S\) consists of two slightly rotated hyperbolas such that one of which has a transverse axis with a positive slope (call this hyperbola \(H\)). Compute the smallest positive \(x\)-coordinate of any point on \(H\).`,
    choices: [String.raw`\(\frac47\)`, String.raw`\(\frac35\)`, String.raw`\(\frac59\)`, String.raw`\(\frac23\)`, "NOTA"], answer: "A",
    solution: String.raw`\(S\) is defined via
\[\frac{|x-y|}{\sqrt2}\cdot\frac{|3x+4y|}{5}=\frac1{5\sqrt2},\]
or \(|x-y|\cdot|3x+4y|=1\). The two different hyperbolas correspond to whether or not the absolute values introduce a negative sign, so they have equations
\[\begin{aligned}
&(x-y)(3x+4y)=1,\\
&\qquad(x-y)(3x+4y)=-1.
\end{aligned}\]
We can expand the LHS out to \(3x^2+xy-4y^2\). Recalling (or observing) that the axes of a hyperbola correspond to the angle bisectors of the asymptotes, and noting that \(y=x\) is steeper positive than \(y=-\frac34x\) is negative, the hyperbola with positive-slope transverse axis corresponds to the rightwards and leftwards portions between these lines. On its right branch, \(x-y>0\) and \(3x+4y>0\), so we are interested in \(3x^2+xy-4y^2=1\) (the purple curve below).
[[solution-diagram:theta-feb-2026-27]]
To find the smallest positive \(x\)-coordinate, we are interested in a positive real number \(x\) such that \(3x^2+xy-4y^2=1\) has a real solution for \(y\). Taking the discriminant of \(-4y^2+xy+(3x^2-1)=0\) gives
\[x^2-4(-4)(3x^2-1)=49x^2-16.\]
To have a solution, we need this to be non-negative, so \(x^2\ge16/49\). Since \(x\) must be positive, \(x\ge4/7\), giving a minimum value of \(\boxed{\frac47}\). Equality is attained at \(y=x/8=1/14\), so this bound is actually reached.
Completing the square in \(y\) gives a second way to see the bound. For fixed \(x\), \[3x^2+xy-4y^2=\frac{49x^2}{16}-4\left(y-\frac{x}{8}\right)^2.\] Its largest possible value is \(49x^2/16\). To reach \(1\) that maximum must be at least \(1\), and at equality the vertical line touches the curve at \(y=x/8\).`,
  },
  {
    id: 30087, number: 87, division: "Theta", topic: "Polynomials", difficulty: 3, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`According to Descartes' Rule of Signs, there are a few possible candidates for the numbers of positive real, negative real, and non-real complex roots of the following function:
\[f(x)=x^4-2x^3-x+1.\]
Which of the following is one such candidate? Answers are in the form of an ordered triple as follows: (positive real, negative real, non-real complex).`,
    choices: ["(2, 1, 1)", "(2, 0, 2)", "(1, 2, 1)", "(2, 2, 0)", "NOTA"], answer: "B",
    solution: String.raw`\(P(x)=x^4-2x^3-x+1\). There are \(2\) sign changes: from \(x^4\) to \(-2x^3\) and from \(-x\) to \(1\). Thus, there are two or no positive roots. \(P(-x)=x^4+2x^3+x+1\). Since there are no sign changes, there are no negative roots. Since \(P(x)\) is degree \(4\), there are four total complex roots, counting multiplicity.
[[solution-diagram:theta-feb-2026-28]]
Of the possible choices from above, only one listed is \(\boxed{(2,0,2)}\).
The missing \(x^2\) term contributes no sign. In fact the candidate with two positive roots occurs here. We have \(f(0)=1\), \(f(1)=-1\), and \(f(3)=25\). Continuity gives one root in each of \((0,1)\) and \((1,3)\), which exhausts the two allowed by the rule.`,
  },
  {
    id: 30088, number: 88, division: "Theta", topic: "Rate of Change", difficulty: 2, methods: [],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`A plane can fly 200mph in still air. Flying with the wind, it can fly 960 miles. Flying against the wind, it can fly only two-thirds of the distance in the same amount of time. Find the speed of the wind in mph.`,
    choices: ["20", "40", "60", "80", "NOTA"], answer: "B",
    solution: String.raw`Since both trips take equal time, their speeds have the same ratio as their distances. Write the speeds as \(3k\) and \(2k\). Their average is the still-air speed \(200\), so \(5k=400\). The wind speed is half the difference between the two speeds.
Let \(w\) be the speed of the wind in mph. The distance against the wind is \(\frac23(960)=640\) miles.
[[solution-diagram:theta-feb-2026-29]]
The times are equal, so
\[\frac{960}{200+w}=\frac{640}{200-w}\ \Longrightarrow\ \frac3{200+w}=\frac2{200-w}.\]
Cross-multiplying gives
\[\begin{aligned}&400+2w=600-3w\\&\ \Longrightarrow\ 5w=200\\&\ \Longrightarrow\ w=\boxed{40\text{ mph}}.\end{aligned}\]`,
  },
  {
    id: 30089, number: 89, division: "Theta", topic: "Systems of Equations", difficulty: 1, methods: ["Row Operations"],
    source: { competition: "2026 February Regional", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`Solve this system: \(3x+4y=1\) and \(5x+9y=2\). What is \(x+y\)?`,
    choices: [String.raw`\(\frac27\)`, String.raw`\(\frac49\)`, String.raw`\(\frac73\)`, String.raw`\(\frac45\)`, "NOTA"], answer: "A",
    solution: String.raw`Solve by using Cramer's rule. For
\[Ax+By=C,\qquad Dx+Ey=F,\]
when \(AE-BD\ne0\), the solution is
\[(x,y)=\left(\frac{CE-BF}{AE-BD},\frac{AF-CD}{AE-BD}\right).\]
For \(3x+4y=1\) and \(5x+9y=2\), \(AE-BD=3(9)-4(5)=7\), so
\[\begin{aligned}
&x=\frac{1(9)-4(2)}7=\frac17,\\
&\qquad y=\frac{3(2)-1(5)}7=\frac17.
\end{aligned}\]
Therefore \(x+y=\boxed{\frac27}\). You can always use elimination and have fun working with fractions.
Elimination can isolate the sum directly. Multiply the first equation by \(4\) to get \(12x+16y=4\), then subtract \(5x+9y=2\). This gives \(7x+7y=2\), so \(x+y=2/7\).`,
  },
  {
    id: 30090, number: 90, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`Let's get familiar with coordinates. In what quadrant is the coordinate \(\left(-e,\frac{2\pi}{7}\right)\) located?`,
    choices: ["Quadrant 1", "Quadrant 2", "Quadrant 3", "Quadrant 4", "NOTA"], answer: "B",
    solution: String.raw`Only the signs matter. Both \(e\) and \(\pi\) are positive, so \(-e\) lies left of zero and \(2\pi/7\) lies above zero. The angle-like expression here is just the vertical coordinate.
Since the \(x\)-coordinate is negative, it must be in either Quadrant 2 or 3. Since the \(y\)-coordinate is positive, the point must be in Quadrant 2.`,
  },
  {
    id: 30091, number: 91, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: ["Distance Formula"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Consider the distance between the coordinate \(\left(-e,\frac{2\pi}{7}\right)\) and the origin. Which of the following best represents this distance, \(d\)?`,
    choices: [String.raw`\(0<d<1\)`, String.raw`\(1<d<2\)`, String.raw`\(2<d<3\)`, String.raw`\(3<d<4\)`, "NOTA"], answer: "C",
    solution: String.raw`The horizontal and vertical displacements are the two legs of a right triangle. Squaring removes the minus sign from the horizontal displacement \(-e\). By the Pythagorean theorem, the distance satisfies \(d^2=e^2+(2\pi/7)^2\). Use bounds that keep the direction of the inequalities clear. Since \(2<e<2.8\) and \(0<2\pi/7<1\), \[4<e^2<d^2<2.8^2+1=8.84<9.\] Taking positive square roots gives \(\boxed{2<d<3}\).`,
  },
  {
    id: 30092, number: 92, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`Let's introduce our very special coordinate for this test: \((h,k)\). Consider the line \(f(x)=x\). What is the \(y\)-intercept of the transformed function \(f(x-h)+k\)?`,
    choices: [String.raw`\(k\)`, String.raw`\(h+k\)`, String.raw`\(-h+k\)`, String.raw`\(-h-k\)`, "NOTA"], answer: "C",
    solution: String.raw`The transformed function is \(y=f(x-h)+k=(x-h)+k\). In other words, \(y=(0-h)+k\) has value \(-h+k\) at the \(y\)-intercept.
Geometrically, the translated line passes through \((h,k)\) with slope \(1\). Moving from \(x=h\) to \(x=0\) changes the horizontal coordinate by \(-h\), so the vertical coordinate also changes by \(-h\). The new intercept is \((0,k-h)\).`,
  },
  {
    id: 30093, number: 93, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`The line \(2x-4y=5\) is shifted horizontally by \(h\) and vertically by \(k\). If the transformed function is mapped onto the original function for all points \((x,y)\), what could be the values of \(h\) and \(k\)?`,
    choices: [String.raw`\(h=3,k=6\)`, String.raw`\(h=-4,k=8\)`, String.raw`\(h=10,k=-5\)`, String.raw`\(h=5,k=\frac52\)`, "NOTA"], answer: "D",
    solution: String.raw`\(2(x-h)-4(y-k)=5\) results in the function \(y=\frac12x-\frac54-\frac12h+k\). When setting this transformed equation equal to the original function, this gives the equivalency \(k=\frac12h\). A translation parallel to a line leaves that line unchanged. Among the choices, \(h=5,\ k=\frac52\) satisfies this relation.
Equivalently, translating \((x,y)\) to \((x+h,y+k)\) changes the quantity \(2x-4y\) by \(2h-4k\). Keeping the line fixed as a set requires this change to be zero, even though the individual points may move.`,
  },
  {
    id: 30094, number: 94, division: "Theta", topic: "Inverse Functions", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Consider linear function \(g(x)\) where \(g(2)=3\) and \(g(-4)=10\). Find \(g^{-1}(-4)\).`,
    choices: ["-10", "-4", "8", "10", "NOTA"], answer: "C",
    solution: String.raw`From \((-4,10)\) to \((2,3)\) the input increases by \(6\) while the output decreases by \(7\). Linearity means another increase of \(6\) lowers the output to \(3-7=-4\). The inverse asks for the input at that output.
\(m=-\frac76\), so \(y=-\frac76(x-2)+3\). Then, since we are looking for the inverse function's value at \(-4\), substitute \(-4\) for \(y\) on the given function:
\[-4=-\frac76(x-2)+3.\]
This gives \(x-2=6\) and \(x=8\), so \(g^{-1}(-4)=8\).`,
  },
  {
    id: 30095, number: 95, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`Consider two perpendicular lines graphed on a coordinate plane. Which of the following must be true?
\[\begin{array}{ll}
\text{I.} & \text{Two perpendicular lines will always intersect exactly once}\\
\text{II.} & \text{For any line, there is exactly one possible perpendicular line}\\
\text{III.} & \text{Two perpendicular lines are inverses of each other}\\
\text{IV.} & \text{If a line is a function, then a line perpendicular to it must also be a function.}
\end{array}\]`,
    choices: ["I only", "I, III", "I, III, IV", "I, II, IV", "NOTA"], answer: "A",
    solution: String.raw`The first option is true; when two lines that are not parallel are graphed on a coordinate plane, they must intersect once (and only once). The second choice is not true; for any given line, there are infinitely many perpendicular lines through different points. For a nonzero finite slope \(m\), they have slope \(-\frac1m\) and different \(y\)-intercepts. The third choice is sometimes true but not always true; the inverse relation of a horizontal line \((y=a,\ m=0)\) is a vertical line \((x=a,\ m\text{ undefined})\), but the inverse of many other linear functions (including \(y=x\)) is not perpendicular. The fourth option is sometimes true; consider vertical and horizontal lines. Therefore, I is the only statement that must be true.
One example settles all three false claims. Both \(x=1\) and \(x=2\) are perpendicular to \(y=0\), disproving II. The inverse relation of \(y=0\) is \(x=0\), so \(x=1\) disproves III. That same vertical line fails the vertical line test, disproving IV.`,
  },
  {
    id: 30096, number: 96, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Let's take another look at our special coordinate \((h,k)\). The quadratic function \(y=4x^2+6x-5\) can be rewritten as \(y=4(x-h)^2+k\). Find \(h+k\).`,
    choices: ["-8", String.raw`\(-\frac{23}{4}\)`, String.raw`\(-\frac{21}{2}\)`, String.raw`\(-\frac64\)`, "NOTA"], answer: "A",
    solution: String.raw`Expanding the target form gives \(4x^2-8hx+4h^2+k\). Matching the linear term yields \(-8h=6\), so \(h=-3/4\). This is why the plus sign inside the completed square corresponds to a negative horizontal coordinate.
Complete the square to write the given quadratic in vertex form.
\[y=4\left(x^2+\frac32x+\frac9{16}\right)-5-\frac94\]
\[y=4\left(x+\frac34\right)^2-\frac{29}{4}\]
\[-\frac34-\frac{29}{4}=-8.\]`,
  },
  {
    id: 30097, number: 97, division: "Theta", topic: "Function Analysis", difficulty: 1, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`Which of the following correctly describes the translations that occurred to \(y=4x^2\) to create the function \(y=4\left(x-\frac34\right)^2-\frac{17}{4}\)?`,
    choices: [
      String.raw`Translation to the right by \(\frac34\), translation down by \(\frac{17}{4}\)`,
      String.raw`Translation to the left by \(\frac34\), translation down by \(\frac{17}{4}\)`,
      String.raw`Translation to the right by \(\frac34\), translation up by \(\frac{17}{4}\)`,
      String.raw`Translation to the left by \(\frac34\), translation up by \(\frac{17}{4}\)`,
      "NOTA",
    ], answer: "A",
    solution: String.raw`Consider the general form \(y=a(x-h)^2+k\) which has been translated horizontally \(h\) units and vertically \(k\) units from \(y=ax^2\). The function given has been translated \(\frac34\) units to the right and \(\frac{17}{4}\) units down.
Track the vertex to check the direction. The original square is zero at \(x=0\). The translated square is zero at \(x=3/4\), where the new height is \(-17/4\). The coefficient \(4\) stays fixed, so the shape is unchanged.`,
  },
  {
    id: 30098, number: 98, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`A quadratic relation has an axis of symmetry of \(y=5\), an \(x\)-intercept of \((48,0)\) and intersects with the coordinate \((6,3)\). Find the sum of the coefficients \((a,b,\text{ and }c)\) of this relation when it is written in the form \(x=ay^2+by+c\).`,
    choices: ["-60", "30", "60", "70", "NOTA"], answer: "B",
    solution: String.raw`The horizontal axis \(y=5\) suggests writing \(x=a(y-5)^2+h\). The points give \[48=25a+h,\qquad 6=4a+h.\] Subtract to get \(42=21a\), hence \(a=2\). Substituting back yields \(h=6-4(2)=-2\).
In \(x=ay^2+by+c\), setting \(y=1\) gives the sum \(a+b+c\) directly. Using the vertex form, that value is \(2(1-5)^2-2=\boxed{30}\).`,
  },
  {
    id: 30099, number: 99, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Vieta's Formulas"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`Given \(f(x)=ax^2+bx+c\) where \(a,b,c\in\mathbb Z\), which of the following must be true?
\[\begin{array}{ll}
\text{I.} & \text{The sum of the roots is an integer.}\\
\text{II.} & \text{The roots are integers.}\\
\text{III.} & f(x)\text{ is defined for all integer values of }x.
\end{array}\]`,
    choices: ["I only", "II only", "III only", "I, III", "NOTA"], answer: "C",
    solution: String.raw`By Vieta's formulae, the sum of the roots of this polynomial is \(-\frac ba\) which may not be an integer. By the quadratic formula and the discriminant, if \(b^2-4ac\) is not a perfect square, the roots may not be rational (and therefore not integers). Yes, quadratic functions with integer coefficients are certainly defined for all values of \(x\). This means that only III is necessarily true.
A single example disproves both I and II. Take \(f(x)=2x^2-x=x(2x-1)\). The roots are \(0\) and \(1/2\), so one root and their sum both fail to be integers. Every integer input still gives an integer output by closure under multiplication and addition.`,
  },
  {
    id: 30100, number: 100, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`Given \(f(x)=ax^2+bx+c\) where \(a,b,c\in\mathbb Z\), Dorin rewrites the function in vertex form, giving \(f(x)=a(x-h)^2+11\). Which of the following must be true?
\[\begin{array}{ll}
\text{I.} & f(x)\text{ must have two non-real, complex roots}\\
\text{II.} & f(x)\text{ must have a double root at }x=h\\
\text{III.} & f(x)\text{ must have an axis of symmetry at }x=11
\end{array}\]`,
    choices: ["I, II", "I, III", "II, III", "I, II, and III", "NOTA"], answer: "E",
    solution: String.raw`If \(a\) is negative, \(f(x)\) would have two real roots. With a vertex \(y\)-coordinate at 11, there cannot be a double root at \(x=h\). Based on the equation in vertex form, \(f(x)\) must have an axis of symmetry at \(x=h\), which may be at \(x=11\) but does not have to be. This results in none of the above answers.
For example, \(f(x)=-x^2+11\) has integer coefficients and the required vertex form. It has two distinct real roots \(\pm\sqrt{11}\), takes value \(11\) at \(h=0\), and is symmetric about \(x=0\). All three proposed statements fail for this one example.`,
  },
  {
    id: 30101, number: 101, division: "Theta", topic: "Conic Sections", difficulty: 4, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`Given \(f(x)=ax^2+bx+c\) where \(a,b,c\in\mathbb Z\), Dorin rewrites the function in vertex form as \(f(x)=a(x-h)^2+11\). Through further inspection, Dorin finds the focus of the function at \((3,10.75)\). Find \(a+b+c\).`,
    choices: ["6", "-6", "7", "15", "NOTA"], answer: "C",
    solution: String.raw`The standard focus form is \((x-h)^2=4p(y-11)\), with focus \((h,11+p)\). Comparing that form with \((x-h)^2=(y-11)/a\) gives \(4p=1/a\). Once \(a\) and \(h\) are known, evaluating at \(x=1\) gives the coefficient sum directly.
This last bit of information reveals that the quadratic has a negative leading coefficient, focal length \(|p|=\frac14\), and axis of symmetry \(x=3\). The signed focal parameter is \(p=10.75-11=-\frac14\), so \(a=\frac1{4p}=-1\). This results in:
\[y=-1(x-3)^2+11,\]
which, written in standard form, \(y=-x^2+6x+2\), where \(a+b+c=7\).`,
  },
  {
    id: 30102, number: 102, division: "Theta", topic: "Polynomial Equations", difficulty: 4, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`Our coordinate is back again! This time, a cubic function \(c(x)\) has roots at \(x=-1\) and \(x=4\), \(c(1)=2\), and \(c(x)\ge0\) on the interval \([-1,\infty)\). What is the \(y\)-intercept of the function \(c(x+3)-1\)?`,
    choices: ["-1", String.raw`\(-\frac59\)`, String.raw`\(\frac19\)`, String.raw`\(\frac59\)`, "NOTA"], answer: "B",
    solution: String.raw`A root of odd multiplicity changes the sign of a polynomial. Since \(4\) lies inside the interval where \(c\) stays nonnegative, it must have even multiplicity. A cubic with another root at \(-1\) has room for exactly two copies of \(x-4\). The endpoint \(-1\) can have odd multiplicity because values to its left are unrestricted.
Since \(c(x)\ge0\) on the interval \([-1,\infty)\), there must be a double root at \(x=4\) and positive leading coefficient, resulting in the equation \(y=a(x+1)(x-4)^2\). By substituting the coordinate \((1,2)\), we can find \(a=\frac19\). Then, considering the transformations given, the equation
\[c(x+3)-1=\frac19(x+4)(x-1)^2-1,\]
which has a \(y\)-intercept of \(-\frac59\).`,
  },
  {
    id: 30103, number: 103, division: "Theta", topic: "Functions", difficulty: 4, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`This coordinate helps us change and move functions, no matter their behavior. Consider the parent cubic function \(f(x)=x^3\) with point \(A(0,0)\). Point \(A\) (and all other coordinates of \(f(x)\)) has been translated to create function \(g(x)=f(x-h)+k\). Similarly, exponential function \(d(x)=2^x\) has been translated to create \(p(x)=d(x-h)+k\). Find \(p(1)-g(1)\) in terms of \(h\).`,
    choices: [
      String.raw`\(\frac1{2^h}-(h+1)^3\)`,
      String.raw`\((h-1)^3+\frac2{2^h}\)`,
      String.raw`\(h^3+\frac1{2^h}\)`,
      String.raw`\(h^3-3h^2-3h-1+\frac2{2^h}\)`,
      "NOTA",
    ], answer: "B",
    solution: String.raw`The same translation is applied to both graphs. At any new input \(x\), their vertical separation with sign is \(p(x)-g(x)=d(x-h)-f(x-h)\). Thus the question asks for the original difference at the input \(1-h\).
\(p(1)=2^{1-h}+k\) and \(g(1)=(1-h)^3+k\). Subtracting \(g(1)\) from \(p(1)\) eliminates the \(k\) and can be written as \(2^{1-h}-(1-h)^3\). By recalling laws of negative exponents, and by factoring out a negative from the second expression, this can be rewritten as
\[\frac{2^1}{2^h}-((-1)(h-1))^3,\]
which is equivalent to \((h-1)^3+\frac2{2^h}\).`,
  },
  {
    id: 30104, number: 104, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Rational Root Theorem"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`Consider \(y=3x^5+7x^4-x^2+x-12\). The rational root theorem defines a set of possible rational roots of certain polynomial functions. How many unique integer roots are contained in this set of possible roots of \(y\)?`,
    choices: ["5", "6", "12", "18", "NOTA"], answer: "C",
    solution: String.raw`Read this question carefully! While the rational root theorem does establish a set of possible rational roots (in this case,
\[\begin{gathered}
\pm1,\pm2,\pm3,\pm4,\pm6,\pm12,\\
\pm\frac13,\pm\frac23,\pm\frac43
\end{gathered}\]
) only a subset of those potential roots are integers. There are 12 integer candidates within the set \(\{\pm(1,2,3,4,6,12)\}\). This counts possible roots, not actual zeros of the polynomial.
A candidate in lowest terms can have denominator \(1\) or \(3\). An integer always reduces to denominator \(1\), so numbers such as \(6/3\) add no new candidates. Since \(12=2^2\cdot3\), there are \((2+1)(1+1)=6\) positive divisors and six negative counterparts.`,
  },
  {
    id: 30105, number: 105, division: "Theta", topic: "Simplification", difficulty: 3, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`The radical \(\sqrt{a+\sqrt{bc}}\) can be simplified into \(\sqrt{\frac b2}+\sqrt{\frac c2}\). If \(x^3-64=(x-b)(x^2+bx+c)\), what is \(a\)?`,
    choices: ["2", "10", "16", "32", "NOTA"], answer: "B",
    solution: String.raw`Based on the difference of cubes, \(b=4\) and \(c=16\). \(\sqrt{a+\sqrt{64}}=\sqrt2+\sqrt8\), then \(\sqrt{a+8}=3\sqrt2\). By squaring both sides, \(a+8=18\), so \(a=10\).
Squaring the proposed simplification symbolically gives \(\left(\sqrt{b/2}+\sqrt{c/2}\right)^2=(b+c)/2+\sqrt{bc}\). The mixed radical matches exactly, leaving \(a=(b+c)/2\). This explains why averaging \(4\) and \(16\) works.`,
  },
  {
    id: 30106, number: 106, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Remainder Theorem"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`Consider the following functions:
\[f(x)=3x^3-2x+10,\quad g(x)=x-\frac13,\quad h(x)=2x+4,\quad j(x)=x+2,\quad k(x)=3x-1.\]
Which order below shows the remainders of the polynomial divisions in order from least to greatest?`,
    choices: [
      String.raw`\(\frac{f(x)}{g(x)},\frac{f(x)}{h(x)},\frac{f(x)}{j(x)},\frac{f(x)}{k(x)}\)`,
      String.raw`\(\frac{f(x)}{j(x)},\frac{f(x)}{k(x)},\frac{f(x)}{g(x)},\frac{f(x)}{h(x)}\)`,
      String.raw`\(\frac{f(x)}{j(x)},\frac{f(x)}{h(x)},\frac{f(x)}{k(x)},\frac{f(x)}{g(x)}\)`,
      String.raw`\(\frac{f(x)}{k(x)},\frac{f(x)}{g(x)},\frac{f(x)}{h(x)},\frac{f(x)}{j(x)}\)`,
      "NOTA",
    ], answer: "C",
    solution: String.raw`Possibly most obvious using long division, but remainders can be found using synthetic division in all four cases. A linear divisor's remainder is \(f(r)\), where \(r\) is its zero. Since \(h(x)=2j(x)\), \(h\) and \(j\) have the same zero, \(-2\), and both remainders are \(f(-2)=-10\). Since \(k(x)=3g(x)\), \(k\) and \(g\) have the same zero, \(\frac13\), and both remainders are \(f(\frac13)=\frac{85}{9}\). Scaling a divisor changes the quotient, not the constant remainder. The appropriate order of remainders is
\[\frac{f(x)}{j(x)},\ \frac{f(x)}{h(x)},\ \frac{f(x)}{k(x)},\ \frac{f(x)}{g(x)}.\]
For a linear divisor \(m(x-r)\), write \(f(x)=m(x-r)Q(x)+R\). Setting \(x=r\) leaves \(R\) regardless of \(m\). The tied remainders mean that either order within each pair is acceptable, but both divisors with zero \(-2\) must come first.`,
  },
  {
    id: 30107, number: 107, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`The following questions (#18-19) consider the function
\[h(x)=\frac{ax^2+bx+c}{x^2-2x-35},\qquad a,b,c\in\mathbb Z.\]
If it is known that \(h(x)\) has no vertical asymptotes, what is the value of \(h(x)\) on its domain?`,
    choices: [String.raw`\(h(x)=a\)`, String.raw`\(h(x)=b\)`, String.raw`\(h(x)=c\)`, String.raw`\(h(x)=1\)`, "NOTA"], answer: "A",
    solution: String.raw`If \(h(x)\) has no vertical asymptotes, the denominator (entirely) must be a factor of the numerator, leaving the value of \(a\). Indeed, the denominator is \((x-7)(x+5)\); the numerator of degree at most 2 must vanish at both roots. It is therefore \(a(x-7)(x+5)\), including the zero-polynomial case \(a=0\). On the original domain \(x\ne7,-5\), \(h(x)=a\).
For a coefficient check, the numerator must satisfy \(49a+7b+c=0\) and \(25a-5b+c=0\). Subtracting gives \(24a+12b=0\), hence \(b=-2a\). Substitution gives \(c=-35a\), exactly the coefficients of \(a\) times the denominator.`,
  },
  {
    id: 30108, number: 108, division: "Theta", topic: "Function Analysis", difficulty: 4, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`The following questions (#18-19) consider the function
\[h(x)=\frac{ax^2+bx+c}{x^2-2x-35},\qquad a,b,c\in\mathbb Z.\]
If it is known that \(h(x)\) has exactly one removable discontinuity, which of the following could be true?
\[\begin{array}{ll}
\text{I.} & c\text{ is divisible by 7 but is not divisible by 5}\\
\text{II.} & c\text{ has a 0 as its units digit}\\
\text{III.} & c\text{ is divisible by both 7 and 5}
\end{array}\]`,
    choices: ["I only", "III only", "I and II", "I, II, and III", "NOTA"], answer: "D",
    solution: String.raw`Each statement asks for a possible constant term, so examples suffice. A multiple of \(35\) in the constant term alone does not force two holes. The entire numerator must vanish at each input where a cancellation is claimed.
Since the denominator of \(h(x)\) can be factored as \((x-7)(x+5)\), then exactly one of these distinct factors must cancel to give exactly one removable discontinuity. The first option could be true; the numerator factors could be \((x-7)(x+7)\), giving \(c=-49\). The second option could be true; the factors could be \((x-7)(x+10)\), giving \(c=-70\). The third option could be true; the factors could be \((x-14)(x+5)\), also giving \(c=-70\). Each example cancels exactly one denominator factor. So all three (I, II, III) could be true.`,
  },
  {
    id: 30109, number: 109, division: "Theta", topic: "Function Analysis", difficulty: 3, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Don't worry, \((h,k)\) is back again! Consider \(f(x)=\frac{4x-8}{x^2-4}\) and \(g(x)=f(x+h)-k\) where \(h,k\in\mathbb N\). If \(g(x)\) has a vertical asymptote at \(x=-8\) and horizontal asymptote at \(y=-1\), what is the value of \(h+k\)?`,
    choices: ["-9", "-7", "7", "11", "NOTA"], answer: "C",
    solution: String.raw`Factor first to distinguish the two excluded inputs. We get \(f(x)=4(x-2)/[(x-2)(x+2)]\), so \(2\) gives a hole and \(-2\) gives the vertical asymptote. In \(g\), the asymptote therefore occurs when the inside input satisfies \(x+h=-2\).
Simplifying \(f(x)\) reveals a vertical asymptote at \(x=-2\) and horizontal asymptote at \(y=0\). To result in the new function \(g(x)\), we must translate the original function to the left 6 units and down 1 unit. So, \(g(x)=f(x+6)-1\) and \(h+k=7\).`,
  },
  {
    id: 30110, number: 110, division: "Theta", topic: "Vectors", difficulty: 1, methods: ["Distance Formula"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`Let's look at \((h,k)\) in a slightly different light. Consider point \(A_0(x,y)\) on any function \(f(x)\) corresponding to point \(A_1\) on function \(g(x)\), where \(g(x)=f(x-h)+k\). What is the magnitude of the displacement from \(A_0\) to \(A_1\) in terms of \(h\) and \(k\)?`,
    choices: [String.raw`\(h+k\)`, String.raw`\(\sqrt{h^2+k^2}\)`, String.raw`\(h-k\)`, String.raw`\(\sqrt{h^2-k^2}\)`, "NOTA"], answer: "B",
    solution: String.raw`To recover the old input \(x\) inside \(f\), evaluate the new function at \(x+h\). Then \(g(x+h)=f((x+h)-h)+k=f(x)+k=y+k\). This identifies the matching point even when several points on the original graph have the same height.
This is the distance formula/Pythagorean Theorem at work. The corresponding point is \(A_1=(x+h,y+k)\), so the displacement vector is \(\langle h,k\rangle\), and its magnitude is \(\sqrt{h^2+k^2}\).`,
  },
  {
    id: 30111, number: 111, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`A vector is a quantity that has both magnitude and direction. When functions are translated by horizontal and vertical shifts, the change in each coordinate's position can be modeled by a vector \((h,k)\). If function \(f(x)=\ln(x+1)-10\) is translated by \((3,-2)\), which of the following coordinates lies on the transformed function?`,
    choices: ["(0, -10)", "(-3, -2)", "(3, -12)", "(-3, -12)", "NOTA"], answer: "C",
    solution: String.raw`Parent function \(y=\ln x\) has an \(x\)-intercept at \((1,0)\). When it is transformed to the function given, with a shift left of 1 and shift down 10, there is a corresponding point located at \((0,-10)\). Finally, when transformed by the vector \(\langle3,-2\rangle\), that same corresponding point becomes \((3,-12)\).
An equation check gives \(g(x)=f(x-3)-2=\ln(x-2)-12\). Its domain is \(x>2\), and \(x=3\) makes the logarithm's argument \(1\). Thus \(g(3)=0-12=-12\).`,
  },
  {
    id: 30112, number: 112, division: "Theta", topic: "Vectors", difficulty: 1, methods: ["Distance Formula"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`If \(f(x)=\log_2x\) is first translated by \((-3,4)\), then translated again by \((8,15)\), find the magnitude of the total displacement of any point on \(f(x)\) to its corresponding translated point.`,
    choices: [String.raw`\(\sqrt{146}\)`, "17", String.raw`\(\sqrt{386}\)`, "22", "NOTA"], answer: "C",
    solution: String.raw`Combine the horizontal changes and the vertical changes separately before measuring length. The first \(3\) units left cancel \(3\) of the \(8\) units right, while both upward shifts add. Adding the two separate distances would measure the length of the path through the intermediate point.
These two vectors working together will cause a final displacement along the vector \(\langle5,19\rangle\) of a point on the parent function to a corresponding point on the transformed function. This results in a total displacement magnitude of \(\sqrt{25+361}=\sqrt{386}\).`,
  },
  {
    id: 30113, number: 113, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`Steven likes logarithms. He realizes that dilations and translations aren't so different when dealing with functions like \(y=\log_5x\). Which of the following functions have equivalent translations to \((2,-3)\)?`,
    choices: [
      String.raw`\(\log_5\frac{x-2}{5}\)`,
      String.raw`\(\log_5(125x-25)\)`,
      String.raw`\(\log_5\frac{x-2}{125}\)`,
      String.raw`\(\log_5(125(x-25))\)`,
      "NOTA",
    ], answer: "C",
    solution: String.raw`These transformations would first be written as \(\log_5(x-2)-3\), which can also be written as \(\log_5(x-2)-\log_5 125\). By the quotient rule for logarithms, this can be written as \(\log_5\frac{x-2}{125}\).
The transformed domain provides a check. A right shift by \(2\) moves the vertical asymptote to \(x=2\). Dividing the argument \(x-2\) by the positive constant \(125\) keeps precisely the domain \(x>2\).`,
  },
  {
    id: 30114, number: 114, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`Translations still have applications to non-functions. Consider \(16x=8(y-20)^2+2\). What translation would map the focus of this relation to its vertex?`,
    choices: [String.raw`\(\left\langle-\frac12,0\right\rangle\)`, String.raw`\(\left\langle\frac12,0\right\rangle\)`, String.raw`\(\left\langle0,\frac12\right\rangle\)`, String.raw`\(\left\langle0,-\frac12\right\rangle\)`, "NOTA"], answer: "A",
    solution: String.raw`In \((y-k)^2=4p(x-h)\) the focus is \(p\) horizontal units from the vertex, with the sign indicating direction. The requested displacement starts at the focus and ends at the vertex, so its horizontal component is \(h-(h+p)=-p\).
Rewrite the relation as \((y-20)^2=2(x-\frac18)\). This quadratic relation has a vertex at \((\frac18,20)\) and a focal length of \(p=\frac12\). Its focus is \((\frac58,20)\). To map its focus onto its vertex, the relation would have to be translated \(\langle-\frac12,0\rangle\).`,
  },
  {
    id: 30115, number: 115, division: "Theta", topic: "Conic Sections", difficulty: 4, methods: ["Eccentricity"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`Consider \(2x^2+8x=-y^2-y+10\). Tahir finds the center of this ellipse, then translates the relation so that the center is located at the origin. Find the eccentricity of this ellipse.`,
    choices: [String.raw`\(\frac{\sqrt2}{4}\)`, String.raw`\(\frac{\sqrt2}{2}\)`, "1", String.raw`\(\frac{\sqrt2}{8}\)`, "NOTA"], answer: "B",
    solution: String.raw`Begin by completing the square to find this ellipse in standard form:
\[2\left(x^2+4x+4\right)+\left(y^2+y+\frac14\right)=10+8+\frac14\]
\[2(x+2)^2+\left(y+\frac12\right)^2=\frac{73}{4}\]
\[\frac{(x+2)^2}{73/8}+\frac{(y+1/2)^2}{73/4}=1.\]
The translation changes the center but does not change the eccentricity of the ellipse, which can be found by \(\frac ca\). \(a=\sqrt{\frac{73}{4}}=\frac{\sqrt{73}}2\) and \(a^2-b^2=c^2\), so \(\frac{73}{4}-\frac{73}{8}=c^2\) and \(c=\sqrt{\frac{73}{8}}=\frac{\sqrt{73}}{2\sqrt2}\). Simplifying \(\frac ca\) gives \(\frac{\sqrt2}{2}\).
Only the ratio of the squared semiaxes matters. After centering, \(2X^2+Y^2=C\) has \(b^2=C/2\) and \(a^2=C\). Consequently \(e^2=c^2/a^2=1-b^2/a^2=1/2\), independent of the center and the common scale.`,
  },
  {
    id: 30116, number: 116, division: "Theta", topic: "Binomial Expansion", difficulty: 3, methods: ["Binomial Theorem"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`Even binomials can be translated! Consider the expansion of \((x+2)^4\). Find the difference between the coefficient of the cubic term of \((x+2)^4\) and the coefficient of the cubic term of \(((x-h)+2)^4\) (original minus translated), in terms of \(h\).`,
    choices: ["0", "-4h", "4h", "8 - 4h", "NOTA"], answer: "C",
    solution: String.raw`In \((x+t)^4\), a cubic term comes from selecting \(x\) from three copies and \(t\) from the fourth. There are four choices for the copy that supplies \(t\), so a decrease of \(h\) in the constant decreases the cubic coefficient by \(4h\).
The cubic term of \((x+2)^4\) is \(\binom41x^3 2^1=8x^3\). The cubic term of the translated binomial is similar; \(((x-h)+2)^4=(x+(2-h))^4\), where the cubic term is \(\binom41x^3(2-h)=(8-4h)x^3\). The difference between their coefficients is \(4h\), since \(8-(8-4h)=4h\). The full difference of the terms would be \(4hx^3\). Only the coefficient is requested.`,
  },
  {
    id: 30117, number: 117, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`Which of the following is equivalent to \(424_6\)?`,
    choices: [String.raw`\(160_9\)`, String.raw`\(311_7\)`, String.raw`\(242_8\)`, String.raw`\(2200_4\)`, "NOTA"], answer: "D",
    solution: String.raw`\(424_6=4(6^0)+2(6^1)+4(6^2)=160\) (in base 10). Through inspection of the answer choices:
\[\begin{aligned}
160_9&=0(9^0)+6(9^1)+1(9^2)=135,\\
311_7&=1(7^0)+1(7^1)+3(7^2)=155,\\
242_8&=2(8^0)+4(8^1)+2(8^2)=162,\\
2200_4&=0(4^0)+0(4^1)+2(4^2)+2(4^3)=160.
\end{aligned}\]
You can convert \(160\) directly to base four using the place values \(64,16,4,1\). Two copies of \(64\) leave \(32\), and two copies of \(16\) use up the rest. The last two digits must therefore be zeros.`,
  },
  {
    id: 30118, number: 118, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Substitution"],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`Find the sum of the solutions to \(2^{2x-1}-4=2^x\).`,
    choices: ["1", "2", "3", String.raw`\(\frac32\)`, "NOTA"], answer: "B",
    solution: String.raw`Using laws of exponents, we can rewrite the first term as \(\frac12(2^x)^2\). This is a quadratic which can be represented using the substitution \(a=2^x\):
\[\frac12a^2-a-4=0\]
\[\left(\frac12a-2\right)(a+2)=0\]
\[a=4,\quad a=-2.\]
Considering the original substitution, one of these solutions is extraneous as \(2^x\ne-2\). However, by solving the equation \(2^x=4\), we find \(x=2\).
The substitution must satisfy \(a>0\) for every real \(x\). Of the two algebraic roots only \(4\) lies in that range, and the increasing function \(2^x\) reaches \(4\) exactly once. Checking \(x=2\) gives \(2^3-4=4\) on the left and \(2^2=4\) on the right.`,
  },
  {
    id: 30119, number: 119, division: "Theta", topic: "Probability", difficulty: 1, methods: [],
    source: { competition: "2026 King February Statewide", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`What is the difference between the number of distinct arrangements of the word "LIONS" and the number of distinct arrangements of the letters "ROOAR"?`,
    choices: ["0", "90", "105", "120", "NOTA"], answer: "B",
    solution: String.raw`The number of possible arrangements of the word "LIONS" is \(5!=120\) (all of which are distinct, since each letter is different). The number of distinct arrangements of "ROOAR" is \(\frac{5!}{2!\cdot2!}=30\) since the letters "O" and "R" are doubled. The difference between the two arrangements \((120-30)\) is 90.
Alternatively, count arrangements of ROOAR by positions. Choose two of five slots for the R's and two of the remaining three for the O's. The A fills the last slot. This gives \(\binom52\binom32=10\cdot3=30\), with each visible arrangement counted once.`,
  },
  {
    id: 30120, number: 120, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`One of the most celebrated traditions of March is "March Madness" when people fill out their NCAA Division I men's basketball tournament brackets to predict who will win. Which of the following is a root of the following polynomial equation, which uses brackets to group terms together?
\[\left[4x^3-8x^2+3x-6\right]\left[9x^2-4\right]=0\]`,
    choices: ["-2", String.raw`\(-\frac{i\sqrt3}{2}\)`, String.raw`\(\frac{1-i\sqrt5}{2}\)`, String.raw`\(\frac32\)`, "NOTA"], answer: "B",
    solution: String.raw`Factor the first as \(4x^2(x-2)+3(x-2)=(4x^2+3)(x-2)\), so the roots are \(x=2\) and \(x=\pm\frac{i\sqrt3}{2}\). Factor the second as \((3x+2)(3x-2)\), so its roots are \(x=-\frac23\) and \(x=\frac23\). From this, only \(x=-\frac{i\sqrt3}{2}\) is a root among the choices.
The zero-product property means just one factor needs to vanish. For the listed imaginary candidate, \(\left(-i\sqrt3/2\right)^2=-3/4\), so \(4x^2+3=4(-3/4)+3=0\). This checks the sign under the square root.`,
  },
  {
    id: 30121, number: 121, division: "Theta", topic: "Systems of Equations", difficulty: 1, methods: ["Row Operations"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`How fast can you "march" through this problem? Find the sum of \(x\) and \(y\), which are the solutions to the following system of equations.
\[2x-3y=-39\]
\[-4x+5y=73\]`,
    choices: ["-11", "-9", "-7", "-5", "NOTA"], answer: "C",
    solution: String.raw`Adding twice the top equation \((4x-6y=-78)\) to the bottom equation gives \(-y=-5\), so \(y=5\). Solving \(2x-15=-39\) gives \(x=-12\). The sum \(x+y=-12+5=-7\).
To isolate the requested sum in a single step, multiply the first equation by \(9\) and the second by \(5\). Adding gives \(-2x-2y=9(-39)+5(73)=14\). Dividing by \(-2\) yields \(x+y=-7\).`,
  },
  {
    id: 30122, number: 122, division: "Theta", topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`Beware the Ides of March and large matrices! If \(D\) is determinant of the following matrix, find the remainder when \(|D|\) is divided by 10.
\[\begin{bmatrix}
1&5&1&5\\
0&15&15&9\\
0&15&15&5\\
0&0&0&9
\end{bmatrix}\]`,
    choices: ["1", "3", "5", "9", "NOTA"], answer: "E",
    solution: String.raw`Taking the determinant by minors along row 4, the determinant of the matrix is \(+9\) times the determinant of the upper 3-by-3 matrix. Using minors again along column 1, the determinant of that is \(+1\) times \(\begin{vmatrix}15&15\\15&15\end{vmatrix}\), which is 0, so the overall matrix has determinant 0.
There is also a direct dependence among the columns. The second column minus the third is \((4,0,0,0)^T\), exactly four times the first column. This forces \(D=0\). Since \(0=10\cdot0+0\), the remainder is \(0\), which is missing from the choices. The answer is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30123, number: 123, division: "Theta", topic: "Logs and Exponents", difficulty: 4, methods: ["Logarithms"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`Spring is in the air, and the bunnies are multiplying exponentially! Megan's farm has 5 bunnies at the end of March 1st and 600 bunnies at the end of March 10th. If \(a=\ln2\), \(b=\ln3\), and \(c=\ln5\), then which expression below represents the continuous rate of growth per day for the bunny population on the farm in terms of \(a\), \(b\), and \(c\)?`,
    choices: [
      String.raw`\(\frac{3a+b+c}{e^{2b}}\)`,
      String.raw`\(\frac{3a+b+c}{e^{a+c}}\)`,
      String.raw`\(\frac{3a+b+3c}{e^{2b}}\)`,
      String.raw`\(\frac{3a+b+3c}{e^{a+c}}\)`,
      "NOTA",
    ], answer: "A",
    solution: String.raw`Set \(t=0\) at the end of March 1. The end of March 10 is \(t=9\), since the dates mark the endpoints of nine full daily intervals. In the continuous model \(600=5e^{9r}\), so taking natural logs after dividing by \(5\) isolates \(9r\).
The number of bunnies multiplies by \(\frac{600}{5}=120\) in 9 days, so the continuous growth rate is
\[\frac{\ln120}{9}=\frac{\ln8+\ln3+\ln5}{e^{\ln9}}=\frac{3a+b+c}{e^{2b}}.\]
Here the exponential model is \(P(t)=P_0e^{rt}\); the daily percentage increase in a discrete model would instead be \(e^r-1\).`,
  },
  {
    id: 30124, number: 124, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Randall is chasing after one of the bunnies on the farm, which got loose and is now hopping along the bunny trail! The bunny takes one gigantic bounce whose height during the hop can be modeled by the equation \(y=-3t^2+25.5t-45\), where \(t\) is time in seconds. How many seconds pass while the bunny has jumped in the air? You may assume \(y=0\) is the ground.`,
    choices: ["3.5", "4.5", "6", "6.5", "NOTA"], answer: "A",
    solution: String.raw`Takeoff and landing both occur at ground level, so set \(y=0\). Because the leading coefficient is negative, the height is positive between the two roots. The model's clock starts before takeoff, making the duration the difference of the two times.
Multiplying the equation by \(-\frac23\), \(2t^2-17t+30=0\). This factors as \((2t-5)(t-6)\), so the bunny is in the air from \(t=\frac52\) to \(t=6\). The time in the air \(6-2.5=3.5\) seconds.`,
  },
  {
    id: 30125, number: 125, division: "Theta", topic: "Analytic Geometry", difficulty: 4, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`One of the best holidays in March is, of course, Pi Day! Find the \(x\)-coordinate of the \(x\)-intercept of the line that perpendicularly bisects the segment with endpoints \((\pi,1)\) and \((-3\pi,-5)\).`,
    choices: [String.raw`\(1-\pi\)`, "-2", String.raw`\(\frac9{2\pi}-\pi\)`, String.raw`\(\pi\)`, "NOTA"], answer: "E",
    solution: String.raw`The midpoint of the line segment is \(\left(\frac{\pi-3\pi}{2},\frac{1-5}{2}\right)=(-\pi,-2)\). The slope of the line is \(\frac{1+5}{\pi+3\pi}=\frac3{2\pi}\). The slope of the perpendicular bisector is \(-\frac{2\pi}{3}\), so the equation is
\[y=-\frac{2\pi}{3}x-\left(2+\frac{2\pi^2}{3}\right).\]
The \(x\)-intercept of this is
\[\frac3{2\pi}\left(-2-\frac{2\pi^2}{3}\right)=-\pi-\frac3\pi.\]
This is not listed, so the answer is NOTA.
You can also use the defining property of the perpendicular bisector. A point \((u,0)\) on it has equal squared distances to the endpoints, so \((u-\pi)^2+1=(u+3\pi)^2+25\). Canceling \(u^2\) gives \(-8\pi u=8\pi^2+24\), or \(u=-\pi-3/\pi\).`,
  },
  {
    id: 30126, number: 126, division: "Theta", topic: "Probability", difficulty: 2, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Before 150 B.C.E., March was the first month of the calendar! You can still see traces of this in the modern calendar. For example, December is named after the Latin word for ten. Find the number of distinct permutations of the letters in the word DECEMBER.`,
    choices: ["720", "6720", "13440", "20160", "NOTA"], answer: "B",
    solution: String.raw`There are 8 letters in DECEMBER, 3 of which are E; all others are unique: \(\frac{8!}{3!}=\frac{40320}{6}=6720\).
To see why the three E's lead to division by \(3!\), temporarily label them \(E_1,E_2,E_3\). Each visible arrangement corresponds to all six permutations of those labels. Alternatively, choose their three positions and arrange the remaining letters in \(\binom83\,5!=56\cdot120\) ways.`,
  },
  {
    id: 30127, number: 127, division: "Theta", topic: "Polynomials", difficulty: 5, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`March was named for the Roman god of war, Mars. Suppose Mars is arranging his soldiers in rows so that the \(n\)th row of soldiers contains \(f(n)\) soldiers for some degree-4 polynomial \(f(n)\). The first five rows contain 8, 27, 64, 125, and 336 soldiers, respectively. How many soldiers are there in the ninth row?`,
    choices: ["9400", "14824", "17280", "20683", "NOTA"], answer: "A",
    solution: String.raw`The first four values are consecutive cubes \(2^3,3^3,4^3,5^3\), while the fifth exceeds \(6^3\) by \(120\). Subtracting the cubic pattern isolates a correction term which must vanish at the first four inputs. The factor theorem supplies one factor for each, already accounting for all four degrees.
Noting that \(f(n)=(n+1)^3\) for \(n\in\{1,2,3,4\}\), \(f(n)-(n+1)^3\) is a quartic polynomial with roots 1, 2, 3, and 4;
\[\begin{aligned}
&f(x)=(x+1)^3\\
&+A(x-1)(x-2)(x-3)(x-4).
\end{aligned}\]
Plugging in \(x=5\), \(336=216+24A\), so \(A=5\).
\[\begin{aligned}
&f(9)=10^3+5\cdot8\cdot7\cdot6\cdot5\\
&=1000+40\cdot7\cdot30=9400.
\end{aligned}\]`,
  },
  {
    id: 30128, number: 128, division: "Theta", topic: "Binomial Expansion", difficulty: 2, methods: ["Binomial Theorem"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`NASA astronaut Scott Kelly returned to Earth after one full year in space on March 2nd, 2016. In honor of Scott, find the coefficient of the \(x^3y^2\) term in the expansion of \((2y-x)^5\).`,
    choices: ["-80", "-40", "40", "80", "NOTA"], answer: "B",
    solution: String.raw`Imagine choosing one term from each of the five copies of \(2y-x\). Exactly three copies must supply \(-x\). Choosing their positions determines the other two automatically. Each selection contributes a negative sign from the three minus signs and a factor of \(2^2\) from the two \(y\) terms.
\[\binom53(-x)^3(2y)^2=10\cdot(-x^3)\cdot4y^2=-40x^3y^2.\]
The requested coefficient is \(-40\).`,
  },
  {
    id: 30129, number: 129, division: "Theta", topic: "Probability", difficulty: 1, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`On March 17th, 1973, Pink Floyd's album "The Dark Side of the Moon" first hit the Billboard Top 200 album chart at number 95. If the claim made at the closing of the album that, "There is no dark side of the moon...as a matter of fact, it's all dark." is true, in other words, all sides of the moon are actually dark; then, what is the probability of randomly selecting a point on the moon that is on the dark side of the moon?`,
    choices: ["0", String.raw`\(\frac12\)`, "1", String.raw`\(\frac23\)`, "NOTA"], answer: "C",
    solution: String.raw`Given that all sides of the moon are dark, then the probability of randomly selecting a point on the moon that is on the dark side of the moon is 1.
Under the stated assumption, the complement of the event would be selecting a point that is illuminated. There are no such points, so the complement has probability zero. Subtracting from one gives \(1-0=1\).`,
  },
  {
    id: 30130, number: 130, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`As the saying goes, March comes "in like a lion, out like a lamb." That was certainly true on March 1st, 2007, when a detachment of 170 Swiss infantrymen accidentally invaded neighboring Liechtenstein when they got lost on a training mission. Rewrite the logarithmic expression \(\log_3 170\) in terms of \(a=\log3\) and \(b=\log289\).`,
    choices: [String.raw`\(1+\frac{b}{2a}\)`, String.raw`\(\frac{1+a}{b}\)`, String.raw`\(1+\frac b2+\frac1a\)`, String.raw`\(\frac{2+b}{2a}\)`, "NOTA"], answer: "D",
    solution: String.raw`The link between \(170\) and \(289\) is \(17\). Since \(289=17^2\), the power rule gives \(b=2\log17\). The other factor of \(170=10\cdot17\) contributes exactly \(1\) to its common logarithm.
Using Change of Base,
\[\begin{aligned}
\log_3 170&=\frac{\log170}{\log3}\\
&=\frac{\log10+\log17}{\log3}\\
&=\frac{1+\log17}{\log3}\\
&=\frac{1+b/2}{a}=\frac{2+b}{2a}.
\end{aligned}\]`,
  },
  {
    id: 30131, number: 131, division: "Theta", topic: "Matrices", difficulty: 3, methods: ["Matrix Inverse"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`Find \(A_{12}\) if \(A^{-1}=\begin{bmatrix}2&3\\5&7\end{bmatrix}\). Note \(A_{12}\) means the entry in the first row and second column.`,
    choices: ["-5", "-3", "3", "5", "NOTA"], answer: "C",
    solution: String.raw`\(A=(A^{-1})^{-1}\). The determinant of \(A^{-1}\) is \(2\cdot7-3\cdot5=-1\).
\[A=-\begin{bmatrix}7&-3\\-5&2\end{bmatrix}
=\begin{bmatrix}-7&3\\5&-2\end{bmatrix},\]
so \(A_{12}=3\).
A check using only the first row avoids the full inverse. Let the row be \((u,v)\). Since \(AA^{-1}=I\), we have \(2u+5v=1\) and \(3u+7v=0\). Subtract twice the second equation from three times the first to get \(v=3\).`,
  },
  {
    id: 30132, number: 132, division: "Theta", topic: "Sequences and Series", difficulty: 3, methods: ["Infinite Geometric Series"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`A University of Miami player drops a basketball beginning at a point 10 feet in the air and it begins bouncing off the ground. After the initial bounce off the ground, the ball continues bouncing straight up and down vertically returning to a height that is \(\frac45\) of the height of the bounce before it. If this ball could continue bouncing forever, find the sum of the vertical distances (both up and down) the ball travels beginning with the initial drop, in feet.`,
    choices: ["40", "50", "80", "90", "NOTA"], answer: "D",
    solution: String.raw`The initial drop contributes \(10\) feet once. Every later peak contributes its height twice, once on the way up and once on the way back down. The total therefore starts as \(10+2(8+8\cdot\frac45+8\cdot(\frac45)^2+\cdots)\). The ratio is less than \(1\), so the infinite sum converges.
The distance going down is a geometric series with first term 10 and ratio \(\frac45\) and has sum \(\frac{10}{1-4/5}=50\). The distance going up is a geometric series with first term \(10\cdot\frac45=8\) (coming off the first bounce) and has sum \(\frac8{1-4/5}=40\), for a total distance of 90.`,
  },
  {
    id: 30133, number: 133, division: "Theta", topic: "Simplification", difficulty: 4, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`March is a radical month! Simplify
\[(\sqrt[3]{36}-\sqrt[3]{6}+1)(\sqrt{56}-\sqrt{24})(\sqrt[3]{6}+1)(\sqrt{56}+\sqrt{24}).\]`,
    choices: ["160", "224", "400", "560", "NOTA"], answer: "B",
    solution: String.raw`Let \(u=\sqrt[3]6\). Then \(\sqrt[3]{36}=u^2\), so the two factors involving cube roots become \((u^2-u+1)(u+1)\). Multiplying cancels both the quadratic and linear terms, leaving \(u^3+1\).
Swapping the second and third factors gives the sum of cubes factorization for \((\sqrt[3]6)^3+1^3=7\) multiplied by the difference of squares factorization for \((\sqrt{56})^2-(\sqrt{24})^2=32\). Then \(7\cdot32=224\).`,
  },
  {
    id: 30134, number: 134, division: "Theta", topic: "Probability", difficulty: 1, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`On March 5, 1981, Clive Sinclair launched the ZX81 computer, the first British model to sell more than a million units. It cost just €70, and nobody who uses its peculiar keyboard will ever forget it. The ZX81 uses an 8-bit processor, meaning it uses strings of 8 values, each of which is either a 0 or a 1. How many different 8-bit strings are possible?`,
    choices: ["127", "128", "255", "256", "NOTA"], answer: "D",
    solution: String.raw`A string can start with either digit, including \(0\). Each time a bit is appended, every shorter string produces two distinct longer strings, one ending in \(0\) and one in \(1\). Starting with one empty string gives eight doublings.
Each of the eight bits can independently take one of 2 values. \(2^8=256\).`,
  },
  {
    id: 30135, number: 135, division: "Theta", topic: "Probability", difficulty: 3, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`Blaise Pascal time-travels to the future along with a 23-bit processor. He inputs a value into the computer to generate a 23-bit string, but due to the time travel, the processor is faulty, and up to 3 bits may be processed as the wrong values. How many possible values might the computer have stored incorrectly after Blaise's input?`,
    choices: ["2023", "2024", "2047", "2048", "NOTA"], answer: "C",
    solution: String.raw`For a fixed input, selecting the erroneous positions uniquely determines the stored string because each wrong bit must flip to the other binary value. Different sets of positions produce different strings. Thus the count of incorrect outcomes is \(\binom{23}1+\binom{23}2+\binom{23}3=23+253+1771\).
Of the 23 bits, you can choose 0, 1, 2, or 3 of them to be incorrect.
\[\binom{23}{0}+\binom{23}{1}+\binom{23}{2}+\binom{23}{3}\]
can be simplified using the principles of Pascal's Triangle.
\[\begin{aligned}
&\binom{24}{1}+\binom{24}{3}
=24+\frac{24\cdot23\cdot22}{3\cdot2}\\
&=24+4\cdot23\cdot22=24+2024=2048;
\end{aligned}\]
however, since \(\binom{23}{0}\) actually represents the case where there are no incorrectly stored values, we should not count it in the total. The case with no incorrectly processed bits is excluded. So, the final answer is \(2048-1=2047\).`,
  },
  {
    id: 30136, number: 136, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`Read Across America is celebrated on Dr. Seuss's birthday, March 2. What would you be reading about if you saw the statement "Every polynomial equation with complex coefficients and degree \(\ge1\) has at least one complex root."?`,
    choices: ["Descartes's Rule of Signs", "Fundamental Theorem of Algebra", "Fundamental Theorem of Arithmetic", "Rational Root Theorem", "NOTA"], answer: "B",
    solution: String.raw`This is another formulation of the Fundamental Theorem of Algebra, which also states that a degree-\(n\ge1\) polynomial with complex coefficients has exactly \(n\) complex roots, counting multiplicity.
To see how the two formulations connect, let \(r\) be a guaranteed root. The factor theorem gives \(P(x)=(x-r)Q(x)\), with \(Q\) one degree lower. Applying the same result repeatedly produces one linear factor per degree. Repeated factors account for multiplicity.`,
  },
  {
    id: 30137, number: 137, division: "Theta", topic: "Inequalities", difficulty: 4, methods: ["Rational Root Theorem"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`March is Women's History Month. Help fight the inequality and give the interval of real values for \(x\) such that
\[x^5-5x^4+4x^3+4x^2+3x+9>0.\]`,
    choices: [
      String.raw`\((-\infty,-3)\cup(3,\infty)\)`,
      String.raw`\((-3,1)\)`,
      String.raw`\((-1,3)\cup(3,\infty)\)`,
      String.raw`\((-1,\infty)\)`,
      "NOTA",
    ], answer: "C",
    solution: String.raw`To find the factors, substitution gives \(P(-1)=0\). Dividing by \(x+1\) leaves \(x^4-6x^3+10x^2-6x+9\). Group this as \(x^2(x^2-6x+9)+(x^2-6x+9)\). Both groups contain \((x-3)^2\), so that root will remove a point without reversing the sign.
The Rational Root Theorem narrows down the roots to be tested; the given polynomial factors as \((x+1)(x-3)^2(x^2+1)\). The second two factors are always non-negative, so the relaxed inequality would solve as \([-1,\infty)\). Eliminating the roots of \(-1\) and 3 gives the strict inequality solution as \((-1,3)\cup(3,\infty)\).`,
  },
  {
    id: 30138, number: 138, division: "Theta", topic: "Conic Sections", difficulty: 5, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`March 31 is the International Transgender Day of Visibility. The rectangular transgender pride flag consists of five congruent rectangles (colored blue, pink, white, pink, and blue) stacked on top of each other. This flag is placed on the coordinate plane such that each of its vertices has an \(x\)-coordinate of \(\pm5\) and a \(y\)-coordinate of \(\pm3\). An ellipse is drawn around the flag such that it passes through each vertex of the flag and the points \((\sqrt5,\sqrt{21})\) and \((2\sqrt5,\sqrt{k})\). Find \(k\).`,
    choices: ["6", "8", "10", "12", "NOTA"], answer: "D",
    solution: String.raw`By symmetry, the center of the ellipse is the origin, so the ellipse has the equation \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\). More explicitly, substituting all four corners \((\pm5,\pm3)\) into a general conic forces the \(xy\), \(x\), and \(y\) coefficients to vanish. We have a system of equations
\[\frac{25}{a^2}+\frac9{b^2}=1,\qquad\frac5{a^2}+\frac{21}{b^2}=1,\]
which solves as \(a=\sqrt{40}\) and \(b=\sqrt{24}\). The solution to \(\frac{20}{40}+\frac{k}{24}=1\) is \(k=12\).
To solve the intermediate system, put \(u=1/a^2\) and \(v=1/b^2\). Subtracting the equations yields \(20u-12v=0\), so \(v=5u/3\). The first equation becomes \(25u+15u=1\), giving \(u=1/40\) and \(v=1/24\). At the last point the squared coordinates are \(20\) and \(k\).`,
  },
  {
    id: 30139, number: 139, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Which of the following is an asymptote of the graph of the equation \(y=\frac{x^3-1}{x-1}\)?`,
    choices: [String.raw`\(x=-1\)`, String.raw`\(x=1\)`, String.raw`\(y=1\)`, String.raw`\(y=x^2\)`, "NOTA"], answer: "E",
    solution: String.raw`Using Difference of Cubes, this is the parabola \(y=x^2+x+1\) with a hole at \((1,3)\). Thus, there are no straight-line asymptotes. The listed curve \(y=x^2\) is not an asymptote either, since the difference \(x+1\) does not tend to zero. The answer is NOTA.
At \(x=1\) the simplified expression approaches the finite value \(3\), ruling out a vertical asymptote. For any proposed line \(y=mx+b\), the vertical difference is \(x^2+(1-m)x+(1-b)\). Its leading term forces it to grow without bound as \(|x|\) increases.`,
  },
  {
    id: 30140, number: 140, division: "Theta", topic: "Function Analysis", difficulty: 3, methods: ["Symmetry"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`How many of the following describe the graph of \(xy=1\)?
\[\begin{array}{lll}
\text{i.} & \text{Relation}\\
\text{ii.} & \text{Function}\\
\text{iii.} & \text{One-to-one}\\
\text{iv.} & \text{Symmetric about the }x\text{-axis}\\
\text{v.} & \text{Symmetric about the }y\text{-axis}\\
\text{vi.} & \text{Symmetric about the line }y=x
\end{array}\]`,
    choices: ["2", "3", "4", "5", "NOTA"], answer: "C",
    solution: String.raw`\(y=\frac1x\) is a relation that describes a rotated hyperbola. It passes both the horizontal- and vertical-line tests, so it is a one-to-one function that is also its own inverse, so it is symmetric about the line \(y=x\). Graphing shows it is not symmetric about either axis, so the number of true statements is 4.
Test each reflection directly in \(xy=1\). Swapping \(x\) and \(y\) gives \(yx=1\), the same relation. Negating just one coordinate gives product \(-1\), so neither reflection across a coordinate axis preserves the graph. Negating both would give symmetry about the origin.`,
  },
  {
    id: 30141, number: 141, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: ["Discriminant Test"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`Which of the following equations describes a parabola?`,
    choices: [
      String.raw`\(x^2+6xy+9y^2+20x+24y+311838=0\)`,
      String.raw`\(3x^2+6xy+7y^2+20x+24y+311838=0\)`,
      String.raw`\(5x^2+6xy+5y^2+20x+24y+311838=0\)`,
      String.raw`\(7x^2+6xy+3y^2+20x+24y+311838=0\)`,
      "NOTA",
    ], answer: "A",
    solution: String.raw`If the discriminant of a nondegenerate conic is 0, then it is a parabola. By inspection, \(6^2-4\cdot1\cdot9=0\), so
\[x^2+6xy+9y^2+20x+24y+311838=0\]
is a parabola. Nondegeneracy matters: its squared quadratic part is \((x+3y)^2\), and along the perpendicular direction \((-3,1)\) the linear term has coefficient \(20(-3)+24=-36\ne0\). Thus it is a genuine parabola, not parallel lines or an empty conic. The other choices have \(B^2-4AC<0\).
An explicit change of variables makes the rotation visible. Let \(u=x+3y\) and \(v=-3x+y\), whose coordinate directions are perpendicular. Then \(20x+24y=(46u-18v)/5\), so the equation becomes \(18v=5u^2+46u+5(311838)\). This is quadratic in \(u\) and linear in \(v\).`,
  },
  {
    id: 30142, number: 142, division: "Theta", topic: "Systems of Equations", difficulty: 4, methods: ["Substitution"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`The Easter Bunny takes a parabolic hop starting at \(t=0\) seconds and a height of 0 cm. At time \(t=3\) seconds, he is at a height of 60 cm, and at \(t=4\) seconds he is at a height of 66 cm. At what time (in seconds) will he land at a height of 0 cm again?`,
    choices: ["7", String.raw`\(\frac{51}{7}\)`, "8", String.raw`\(\frac{61}{7}\)`, "NOTA"], answer: "D",
    solution: String.raw`The parabola passes through \((0,0)\), \((3,60)\), and \((4,66)\). Because of the first point, the parabola can be written as \(y=at^2+bt\) for coefficients \(a\) and \(b\). Plugging in the other points, \(9a+3b=60\) and \(16a+4b=66\). The solution to this system is \(a=-\frac72\) and \(b=\frac{61}{2}\). The other root of the polynomial is \(\frac{61}{7}\).
Divide the two equations by \(3\) and \(4\), respectively, to obtain \(3a+b=20\) and \(4a+b=33/2\). Subtracting gives \(a=-7/2\), then \(b=20-3a=61/2\). Factoring the height as \(t(61-7t)/2\) distinguishes the landing time from the initial time \(0\).`,
  },
  {
    id: 30143, number: 143, division: "Theta", topic: "Sequences", difficulty: 2, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`St. Patrick's Day is famous for its green attire. In the year 2010, 712 students wore green shirts to the IMAO National Convention. In the year 2019, 1027 students wore green shirts to the IMAO National Convention. If the number of students who wear green shirts follows an arithmetic progression every year, how many students are predicted to be wearing green in the year 2038?`,
    choices: ["1622", "1657", "1692", "1787", "NOTA"], answer: "C",
    solution: String.raw`The number of students wearing green increases 315 in 9 years, meaning there are 35 more students wearing green per year, specifically \(712+35n\) students \(n\) years after 2010. Plugging in \(n=28\) gives 1692 students predicted to wear green in 2038.
Checking from the later data point, there are \(2038-2019=19\) yearly increases after the count of \(1027\). This gives \(1027+19(35)=1027+665=1692\). Each increase corresponds to a gap between consecutive years.`,
  },
  {
    id: 30144, number: 144, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`March 9 is a date such that the number of the month is the square root of the number of the day - nice! Find the digit \(M\) such that the five-digit integer formed by \(3M9M2\) is divisible by 12. What is \(M\)?`,
    choices: ["1", "5", "8", "9", "NOTA"], answer: "B",
    solution: String.raw`Since \(12=3\cdot4\) and the two factors are relatively prime, both divisibility tests must hold. The digit sum \(3+M+9+M+2=14+2M\) is divisible by \(3\) exactly for \(M\in\{2,5,8\}\).
The last two digits form \(10M+2=2(5M+1)\). This is divisible by \(4\) precisely when \(5M+1\) is even, so \(M\) must be odd. The only odd digit among \(2,5,8\) is \(\boxed5\). As a check, \(35952\) has digit sum \(24\) and ends in \(52\), a multiple of \(4\).`,
  },
  {
    id: 30145, number: 145, division: "Theta", topic: "Probability", difficulty: 4, methods: ["Complement Rule"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`March is Red Cross Month. Every 8 minutes, the American Red Cross responds to an emergency. One of the ways people at least 17 years old can help the Red Cross is to donate blood. The 8 blood types are \(O^-,O^+,A^-,A^+,B^-,B^+,AB^-,\) and \(AB^+\), where the positive and negative signs indicate the presence of the rhesus factor on the surface of red blood cells. Suppose you randomly select 3 out of those 8 blood types. Let \(X\) represent the probability that your 3 randomly selected blood types are not all positive and not all negative for the rhesus factor when the selections are done without replacement. Let \(Y\) represent the probability that your 3 randomly selected blood types are not all positive and not all negative for the rhesus factor when the selections are done with replacement. What is \(X-Y\)?`,
    choices: [String.raw`\(\frac3{28}\)`, String.raw`\(\frac67\)`, String.raw`\(\frac14\)`, String.raw`\(\frac{17}{28}\)`, "NOTA"], answer: "A",
    solution: String.raw`There are \(\binom83=56\) ways to choose 3 distinct blood types when sampling without replacement. There are \(\binom43\binom40=4\) ways to select three positive and no negative types, and another 4 ways to select three negative and no positive types. Therefore,
\[X=\frac{56-2(4)}{56}=\frac{48}{56}=\frac67.\]
Now, there are \(2^3=8\) ways of randomly selecting 3 blood types with respect to each one being either rhesus factor positive or rhesus factor negative when sampling with replacement; and we want neither one of the two cases where all 3 blood types are either all rhesus factor positive or all rhesus factor negative. Thus, \(Y=\frac{8-2}{8}=\frac68=\frac34\). Finally, \(X-Y=\frac67-\frac34=\frac3{28}\).
A shorter comparison conditions on the first sign. Without replacement, the next two signs both match it with probability \(\frac37\cdot\frac26=\frac17\). With replacement the probability is \(\frac12\cdot\frac12=\frac14\). Taking complements gives \(X-Y=(1-\frac17)-(1-\frac14)=\frac3{28}\).`,
  },
  {
    id: 30146, number: 146, division: "Theta", topic: "Logs and Exponents", difficulty: 4, methods: ["Logarithms"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`March is Fire Prevention Month. A wood fire burns at \(600^\circ\text{C}\). Newton's Law of Cooling states that the difference in temperature between an object and its ambient environment experiences exponential decay; despite being named after the case when an object is cooling down, it also applies when an object is heating up! An object at \(80^\circ\text{C}\) at time \(t=0\) minutes has a temperature of \(470^\circ\text{C}\) at \(t=4\) minutes. Assuming Newton's Law of Cooling to be true, at an integer \(t=T\) minutes, the temperature of the object will be closest to \(599^\circ\text{C}\). Find \(T\).`,
    choices: ["11", "14", "18", "19", "NOTA"], answer: "C",
    solution: String.raw`The quantity that decays exponentially is the gap between \(600^\circ\text{C}\) and the object's temperature. It shrinks from \(600-80=520\) degrees to \(600-470=130\) degrees in four minutes. The four-minute multiplier is \(130/520=1/4\), so the two-minute multiplier is \(\sqrt{1/4}=1/2\).
The gap at time \(t\) is therefore \(G(t)=520\cdot2^{-t/2}\). The target temperature corresponds to \(G(t)=1\). The gap decreases strictly, with \(G(18)=520/512=65/64>1\) and \(G(19)=65/(64\sqrt2)<1\). Only these two integer times can be closest.
At \(18\) minutes the error is \(65/64-1=1/64\approx0.016\) degrees. At \(19\) minutes it is \(1-65/(64\sqrt2)\approx0.282\) degrees. The closer time is \(\boxed{18}\) minutes.`,
  },
  {
    id: 30147, number: 147, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: ["De Moivre's Theorem"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`The zodiac signs for the month of March are Pisces and Aries. If \(i=\sqrt{-1}\), find \((1+i)^{10}\).`,
    choices: [String.raw`\(-32i\)`, "-32", "32", String.raw`\(32i\)`, "NOTA"], answer: "D",
    solution: String.raw`Squaring first makes the real terms cancel because \(i^2=-1\). We get \((1+i)^2=1+2i+i^2=2i\). Grouping ten copies of the original quantity into pairs gives five copies of the square, so \[(1+i)^{10}=(2i)^5=2^5i^4i=\boxed{32i},\] using \(i^4=(-1)^2=1\).`,
  },
  {
    id: 30148, number: 148, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: ["Eccentricity"],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`Spring into this problem and find the eccentricity of the following hyperbola.
\[2x^2-y^2-6y=-4\]`,
    choices: [String.raw`\(\frac{\sqrt6}{2}\)`, String.raw`\(\sqrt2\)`, String.raw`\(\frac32\)`, String.raw`\(\sqrt3\)`, "NOTA"], answer: "A",
    solution: String.raw`In standard form the positive squared term identifies the transverse axis. Here it is the \(y\) term, so its denominator is \(a^2=13\). For a hyperbola \(c^2=a^2+b^2\), hence \(e^2=c^2/a^2=1+b^2/a^2\). The result must exceed \(1\).
Rewrite the hyperbola as \(2x^2-(y^2+6y+9)=-13\), so
\[\frac{(y+3)^2}{13}-\frac{x^2}{13/2}=1.\]
The eccentricity is
\[\frac{\sqrt{13+13/2}}{\sqrt{13}}=\sqrt{1+\frac12}=\frac{\sqrt6}{2}.\]`,
  },
  {
    id: 30149, number: 149, division: "Theta", topic: "Simplification", difficulty: 2, methods: [],
    source: { competition: "2026 March Regional", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`Time goes on eternally, much like the following infinitely nested radical. Find its value.
\[\sqrt{3+\sqrt{3+\sqrt{3+\sqrt{3+\cdots}}}}\]`,
    choices: ["2", String.raw`\(\frac12+\sqrt3\)`, String.raw`\(\frac{1+\sqrt{13}}2\)`, "3", "NOTA"], answer: "C",
    solution: String.raw`Let the nested radical equal \(x\). Then \(x=\sqrt{3+x}\). Squaring, \(x^2=3+x\), so \(x^2-x-3=0\) and \(x=\frac{1\pm\sqrt{13}}2\). Obviously, \(x\) is positive, so \(x=\frac{1+\sqrt{13}}2\). To justify that the infinite radical exists, its finite truncations start at \(\sqrt3\), increase, and remain bounded above by this positive fixed point; their limit therefore satisfies the displayed equation.
For the convergence step, let \(u_1=\sqrt3\) and \(u_{n+1}=\sqrt{3+u_n}\). We have \(u_2>u_1\), and the increasing square-root function preserves this inequality at each step. Also \(u_1<3\), and \(u_n<3\) implies \(u_{n+1}<\sqrt6<3\). Thus the truncations increase but remain bounded.`,
  },
  {
    id: 30150, number: 150, division: "Theta", topic: "Inverse Functions", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`What is the range of the function \(f^{-1}(x)\) if \(f(x)=\frac{\ln(x+1)}{\sqrt{x-13}}\)?`,
    choices: [String.raw`\(y>-1\)`, String.raw`\(y>13\)`, String.raw`\(-1<x<13\)`, String.raw`\(x>-1\)`, "NOTA"], answer: "B",
    solution: String.raw`The range of \(f^{-1}(x)\) is the same as the domain of \(f(x)\). To solve for the domain of \(f(x)\), note on the top of the fraction that we have \(\ln(x+1)\) which means that \(x+1>0\); and so, \(x>-1\). On the bottom of the fraction, we have \(\sqrt{x-13}\), which means \(x\ge13\) for the square root and \(x\ne13\) for the denominator, so \(x>13\). So, we need \(x>-1\) and \(x>13\) at the same time, which means we just need \(x>13\). Since we're talking about the range of \(f^{-1}(x)\), this translates into \(y>13\).
To check that the inverse is single-valued, one can use the derivative. For \(x>13\), \[f'(x)=\frac{2(x-13)/(x+1)-\ln(x+1)}{2(x-13)^{3/2}}.\] The first term in the numerator is less than \(2\), while \(\ln(x+1)>\ln14>2\). Hence \(f\) is strictly decreasing and takes each of its output values only once.`,
  },
  {
    id: 30151, number: 151, division: "Theta", topic: "Simplification", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Express the following as a single simplified radical expression without rationalizing the denominator:
\[\sqrt[12]{x^5y}\div\sqrt[8]{x^3y^5}\]`,
    choices: [String.raw`\(\sqrt[24]{\frac{x}{y^{13}}}\)`, String.raw`\(\sqrt{\frac{x}{y^2}}\)`, String.raw`\(\sqrt[4]{\frac{x}{y^2}}\)`, String.raw`\(\sqrt[48]{\frac{x}{y^2}}\)`, "NOTA"], answer: "A",
    solution: String.raw`The twelfth root is like a \(\frac1{12}\)th power, and the eighth root is like a \(\frac18\)th power. The least common multiple of 12 and 8 is 24, so we should express each of these roots as an equivalent twenty-fourth root. That gives us \(\sqrt[24]{x^{10}y^2}\div\sqrt[24]{x^9y^{15}}\). Combining these roots and using the properties of exponents we get \(\sqrt[24]{\frac{x}{y^{13}}}\). The original denominator requires \(x^3y^5>0\); keep that restriction when simplifying.
The restriction \(x^3y^5>0\) means \(x\) and \(y\) are nonzero with the same sign. This includes two negative inputs. Converting the whole radicands to a common index works in both cases because \(x^5y\) and \(x^3y^5\) are each positive, even when the individual variables are negative.`,
  },
  {
    id: 30152, number: 152, division: "Theta", topic: "Functions", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`The function \(y=g(x)\) has the property that \(f(g(x))=x+2\) for all values of \(x\). If \(f(x)=\sqrt[3]{x-1}\), and \(g(x)=x^3+bx^2+cx+d\), then give the value of \(\frac{b+c}{d}\).`,
    choices: ["-1", "0", "1", "2", "NOTA"], answer: "D",
    solution: String.raw`Since \(f(x)=\sqrt[3]{x-1}\), then \(f(g(x))=\sqrt[3]{g(x)-1}\), so \(\sqrt[3]{g(x)-1}=x+2\). Cubing both sides gives \(g(x)-1=x^3+6x^2+12x+8\), which means that \(g(x)=x^3+6x^2+12x+9\), so \(b=6\), \(c=12\) and \(d=9\). Therefore, \(\frac{b+c}{d}=2\).
There is a shortcut to the coefficient combination. From \(g(x)=(x+2)^3+1\), we get \(d=g(0)=9\) and \(1+b+c+d=g(1)=28\). Subtracting gives \(b+c=28-1-9=18\), so the ratio is \(18/9\).`,
  },
  {
    id: 30153, number: 153, division: "Theta", topic: "Rate of Change", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`Pat can cut and split a cord of firewood in 6 fewer hours than Jesse can. When they work together, it takes them 4 hr. How long would it take Jesse to do the job alone?`,
    choices: ["2 hr.", "6 hr.", "7 hr.", "12 hr.", "NOTA"], answer: "D",
    solution: String.raw`An individual completion time of \(J\) hours means Jesse finishes \(1/J\) of the cord per hour. In four hours Jesse does \(4/J\) and Pat does \(4/(J-6)\). Both times must be positive, giving the restriction \(J>6\) before solving.
Since Pat (\(P\)) can do the job in 6 less hours than Jesse (\(J\)), this sets up the equation \(P=J-6\). The working together/apart equation is represented in this case by \(\frac{t}{P}+\frac{t}{J}=1\). Using that the total time together \(t=4\) and \(P=J-6\), this becomes \(\frac4{J-6}+\frac4J=1\). Multiplying everything by the common denominator \(J(J-6)\) we get \(4J+4(J-6)=J^2-6J\). Rearranging, we get \(0=J^2-14J+24\), and factoring we get \(0=(J-12)(J-2)\). This gives either \(J=2\) (impossible since it takes them 4 hours working together) or the correct answer of \(J=12\).`,
  },
  {
    id: 30154, number: 154, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Which mathematical symbol best compares \(|x+y|\) and \(|x|+|y|\) over all real numbers \(x\) and \(y\) (that is, replace "and" with one of the following symbols to make a true mathematical statement in all cases)?`,
    choices: ["<", String.raw`\(\le\)`, "=", String.raw`\(\ge\)`, "NOTA"], answer: "B",
    solution: String.raw`Both quantities are nonnegative, so comparing their squares preserves their order. In the first square the cross term is \(2|xy|\), while in the second it is \(2xy\). The \(x^2\) and \(y^2\) terms cancel. The difference is \[(|x|+|y|)^2-|x+y|^2=2(|xy|-xy)\ge0,\] because the absolute value of any real number is at least the number itself. Thus \(\boxed{|x+y|\le |x|+|y|}\).
Equality holds when \(xy\ge0\), including when either number is zero. Opposite nonzero signs give strict inequality, as in \(|3-2|=1<3+2\).`,
  },
  {
    id: 30155, number: 155, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: ["Substitution"],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`How many real number solutions does the following equation have?
\[\left(\frac1x+2\right)^2+5\left(\frac1x+2\right)-14=0\]`,
    choices: ["0", "1", "2", "3", "NOTA"], answer: "B",
    solution: String.raw`Let \(u=\frac1x+2\) so that the equation reads \(u^2+5u-14=0\). This can factor into \((u+7)(u-2)=0\) or you can use the quadratic formula to find that \(u=-7\) and \(u=2\). Since \(u=\frac1x+2\), this means \(\frac1x+2=-7\), which has solution \(x=-\frac19\) and \(\frac1x+2=2\), which has no solution. So, this equation has one solution.
You can see the inadmissible value directly from the substitution. Solving \(u=1/x+2\) for \(x\) gives \(x=1/(u-2)\), which is defined for every real \(u\) except \(2\). The root \(-7\) therefore corresponds to exactly one real input.`,
  },
  {
    id: 30156, number: 156, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`For a given line \(l_1\) with nonzero slope \(m\), we'll call a perpendicular line \(l_2\) and the "inverse" line to \(l_1\) we'll call \(l_3\) where the "inverse" line is defined as \(y=\frac1m x-\frac bm\). What is the product of the slopes of \(l_2\) and \(l_3\)?`,
    choices: ["We cannot determine", "-1", String.raw`\(\frac1m\)`, String.raw`\(-\frac1m\)`, "NOTA"], answer: "E",
    solution: String.raw`Perpendicularity and inversion act differently on slope. Swapping \(x\) and \(y\) interchanges rise and run, while turning a line by a right angle also introduces a minus sign. The product \(-1\) applies to the original slope and its perpendicular slope, a different pair from the one requested.
For a line \(y=mx+b\), the perpendicular line has slope \(-\frac1m\), while the inverse line is \(y=\frac1m x-\frac bm\) and therefore has slope \(\frac1m\). Therefore, the product of the two slopes is \(-\frac1{m^2}\), which is not listed.`,
  },
  {
    id: 30157, number: 157, division: "Theta", topic: "Rate of Change", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`The current in a river moves at a rate of 3 ft/sec. Rowing his kayak with the current, Pat travels 150 ft forward in the time it takes to travel 50 ft in the opposite direction. How fast can Pat row in still water?`,
    choices: ["5 ft/sec.", "10 ft/sec.", "12 ft/sec.", "15 ft/sec.", "NOTA"], answer: "E",
    solution: String.raw`This sets up the distance = rate * time equation \(d=r*t\). In the first scenario, Pat is getting a boost from the current, so the new rate is \(r+3\). Against the current gives \(r-3\). So, the first scenario becomes \(150=(r+3)*t\) and the second scenario is \(50=(r-3)*t\). One thing to do is to divide the first scenario by the second, which eliminates time and gives us \(3=\frac{r+3}{r-3}\). Solving for \(r\) then gives that \(r=6\) ft/sec. This is not listed, so the answer is NOTA.
A quick check uses the common travel time. At a still-water speed of \(6\) feet per second, the ground speeds are \(9\) downstream and \(3\) upstream. Both legs take \(150/9=50/3\) seconds, and the positive upstream speed confirms that Pat can make headway.`,
  },
  {
    id: 30158, number: 158, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Geometric Sequence"],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`The number of poodles in Pat's Pet Palace doubles every three months. If after nine months, Pat has \(p\) poodles, which expression below represents how many poodles will Pat have after \(y\) years?`,
    choices: [String.raw`\((2p)^{4y}\)`, String.raw`\(p(2^{3y-2})\)`, String.raw`\(p(2^{4y-3})\)`, String.raw`\((2p)^3(4y-3)\)`, "NOTA"], answer: "C",
    solution: String.raw`In nine months, Pat's poodles have doubled three times, so Pat began with \(\frac{p}{2^3}\) poodles. Since \(y\) years is \(12y\) months, in terms of the doubling time, this is \(4y*3\) months, so after \(y\) years, Pat will have \(p\left(\frac1{2^3}\right)(2^{4y})=p(2^{4y-3})\) poodles.
Measure time directly from the known count. The change from month \(9\) to month \(12y\) is \(12y-9\) months, or \((12y-9)/3=4y-3\) doubling periods. At \(y=3/4\) the exponent is zero, recovering exactly \(p\).`,
  },
  {
    id: 30159, number: 159, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms"],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`What is the domain of the relation \(y=\log_2\left(\frac{\sqrt{6-2x}}{x-5}\right)\) in interval notation?`,
    choices: [String.raw`\((5,\infty)\)`, String.raw`\((-\infty,3]\)`, String.raw`\([3,5)\)`, String.raw`\((-\infty,3]\cup(5,\infty)\)`, "NOTA"], answer: "E",
    solution: String.raw`To make the log part work, the inside of the parentheses must be greater than 0. Since the inside of the parentheses is a fraction, that means the numerator and the denominator must both be negative or both be positive. Since the numerator is a square root, it is always nonnegative but only exists when \(x\le3\), while the denominator is positive when \(x>5\). Since no number satisfies these two conditions, there is no number that satisfies the domain of this function. In particular, at \(x=3\) the logarithm's argument is zero, also forbidden. The domain is empty, so the answer is NOTA.
Splitting at the radical's endpoint makes the sign issue explicit. For \(x<3\) the numerator is positive and \(x-5<0\), so the fraction is negative. At \(x=3\) it equals zero, and for \(x>3\) the square root is nonreal. None gives a positive real logarithm argument.`,
  },
  {
    id: 30160, number: 160, division: "Theta", topic: "Optimization", difficulty: 1, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`Over all integers, what integer will minimize \(f(x)=5x^2-7x+11\)?`,
    choices: ["-1", "0", "1", "2", "NOTA"], answer: "C",
    solution: String.raw`For this quadratic equation, the vertex occurs at \(h=-\frac b{2a}=-\frac{-7}{2*5}=\frac7{10}\). Since this is an upward facing quadratic, the vertex corresponds to a minimum for the function. Since \(\frac7{10}\) isn't an integer, the closest integer will minimize the function. The closest integer is \(x=1\).
Completing the square makes the nearest-integer rule precise. Since \(f(x)=5(x-7/10)^2+171/20\), increasing the distance to \(7/10\) increases the output. The distances from \(1\) and \(0\) are \(3/10\) and \(7/10\), respectively, and all other integers lie farther away.`,
  },
  {
    id: 30161, number: 161, division: "Theta", topic: "Inequalities", difficulty: 5, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`What is the solution set to the following inequality in interval notation?
\[\frac{x^7(x-2)^4}{(x+5)^3(x+8)^6(x-9)^{11}}\le0\]`,
    choices: [
      String.raw`\((-\infty,-5)\cup[0,9)\)`,
      String.raw`\((-\infty,-8)\cup(-8,-5)\cup[0,9)\)`,
      String.raw`\((-\infty,-8)\cup(-8,-5)\cup[0,2)\cup(2,9)\)`,
      String.raw`\((-\infty,-8)\cup(-8,-5)\cup(0,2)\cup(2,9)\)`,
      "NOTA",
    ], answer: "B",
    solution: String.raw`The easiest way to solve is to draw a number line with the zeros of the terms in parentheses labelled. When you do this and label the intervals where each part is positive or negative (the terms raised to an even power are positive away from their zeros), you find that the intervals \((-\infty,-8)\), \((-8,-5)\), \([0,2]\), and \([2,9)\) work with the inequality. The values of \(-8\) and \(-5\) are not allowed since it will make you divide by 0, but the values of 0 and 2 are fine. Since we are taking the union of two intervals at the end containing 2, those just become one interval \([0,9)\). Thus the answer is \((-\infty,-8)\cup(-8,-5)\cup[0,9)\).
Away from zeros and undefined inputs, only the odd powers affect the sign. The sign is therefore that of \(\frac{x}{(x+5)(x-9)}\), positive to the right of \(9\) and reversing at \(9\), \(0\), and \(-5\). The even powers still matter at their own zeros. The denominator excludes \(-8\), while the numerator allows \(2\) because equality is permitted.`,
  },
  {
    id: 30162, number: 162, division: "Theta", topic: "Functions", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`For \(f(x)=\frac{x-1}{x-2}\) and \(g(x)=\frac{x-3}{x-2}\), where \(x\) is over the real numbers, what is the domain of \(f\circ g\) in set notation?`,
    choices: [
      String.raw`\(\{x\mid x\ne2\}\)`,
      String.raw`\(\{x\mid x\ne1,x\ne2\}\)`,
      String.raw`\(\{x\mid x\ne1,x\ne3\}\)`,
      String.raw`\(\{x\mid x\ne1,x\ne2,x\ne3\}\)`,
      "NOTA",
    ], answer: "B",
    solution: String.raw`Write the composite function without simplifying to find
\[f\circ g(x)=f(g(x))=\frac{\frac{x-3}{x-2}-1}{\frac{x-3}{x-2}-2}.\]
The value \(x=2\) will right away make you divide by zero, while \(x=1\) will make the denominator \(\frac{x-3}{x-2}-2\) equal zero, so that's out too. Anything else is fine, as it will not make you divide by zero. The domain is \(\{x\in\mathbb R\mid x\ne1,\ x\ne2\}\).
For \(x\ne2\), the outer denominator simplifies to \(g(x)-2=\frac{x-3-2(x-2)}{x-2}=\frac{1-x}{x-2}\). This vanishes exactly at \(1\). The composite reduces to \(1/(x-1)\), but \(2\) remains excluded because the first step \(g(2)\) is undefined.`,
  },
  {
    id: 30163, number: 163, division: "Theta", topic: "Inequalities", difficulty: 4, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`Solve the inequality \(|x+2|+|2x+10|>4\) in interval notation.`,
    choices: [
      String.raw`\((-\infty,-\frac{16}{3})\cup(\frac83,\infty)\)`,
      String.raw`\((-\infty,-\frac{16}{3})\cup(-4,\infty)\)`,
      String.raw`\((-\infty,-\frac{16}{3})\cup(-4,-2)\cup(\frac83,\infty)\)`,
      String.raw`\((-4,-2)\cup(\frac83,\infty)\)`,
      "NOTA",
    ], answer: "B",
    solution: String.raw`In each interval replace a negative argument by its opposite and keep a nonnegative argument unchanged. For example, between \(-5\) and \(-2\) the first argument is negative and the second is positive. Thus the sum is \(-(x+2)+(2x+10)=x+8\) there.
Split the real line at the zeros \(x=-5\) and \(x=-2\) of the expressions inside the absolute values.
\[\begin{aligned}&
|x+2|+|2x+10|\\&=
\begin{cases}
-3x-12,&x<-5,\\
x+8,&-5\le x<-2,\\
3x+12,&x\ge-2.
\end{cases}
\end{aligned}\]
In the first case, \(-3x-12>4\) gives \(x<-\frac{16}{3}\). In the second, \(x+8>4\) gives \(-4<x<-2\). In the third, \(3x+12>4\) holds for all \(x\ge-2\). The above results now give us the interval
\[\left(-\infty,-\frac{16}{3}\right)\cup(-4,\infty)\]
as the solution set in interval notation. The graph below also confirms this is indeed the correct solution:
[[solution-diagram:theta-nsu-2026-14]]`,
  },
  {
    id: 30164, number: 164, division: "Theta", topic: "Simplification", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`Simplify \(\sqrt{27x-18}+\sqrt{3x^3-2x^2}-\sqrt{12x-8}\) by collecting radical terms so that you are only left with one radical expression. Assume all expressions under all radicals represent nonnegative real numbers and \(x\) is a nonnegative real number as well.`,
    choices: [
      String.raw`\((x+1)\sqrt{3x-2}\)`,
      String.raw`\(x\sqrt{3x-2}\)`,
      String.raw`\(\sqrt{3x^3-2x^2+15x-10}\)`,
      String.raw`\((x^2+5)\sqrt{3x-2}\)`,
      "NOTA",
    ], answer: "A",
    solution: String.raw`Treat each square root as its own expression. For the first square root, you can factor out a 9, which becomes a 3 outside the square root. For the second square root, you can factor out an \(x^2\), which becomes an \(x\) outside the square root (since we assume \(x\) is nonnegative). For the third square root, you can factor out a 4, which becomes a 2 outside the square root. Inside each square root is now \(3x-2\), so that becomes a common term you can factor out. Putting together like terms and not combining unlike terms, you get \((x+1)\) times the common factor of \(\sqrt{3x-2}\).
The common domain starts at \(x=2/3\) since \(3x-2\ge0\). On this domain \(\sqrt{x^2}=|x|=x\), so the coefficient calculation is \(3+x-2=x+1\). At the endpoint all three original radicals and the simplified expression vanish.`,
  },
  {
    id: 30165, number: 165, division: "Theta", topic: "Sequences and Series", difficulty: 2, methods: ["Telescoping"],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`What is \(\sum_{n=1}^{100}\left(\frac1n-\frac1{n+1}\right)\)?`,
    choices: ["1", String.raw`\(\frac12\)`, String.raw`\(\frac{99}{100}\)`, String.raw`\(\frac{100}{101}\)`, "NOTA"], answer: "D",
    solution: String.raw`As we start writing out the sum
\[\begin{aligned}
&\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\left(\frac13-\frac14\right)\\
&+\cdots+\left(\frac1{99}-\frac1{100}\right)+\left(\frac1{100}-\frac1{101}\right)
\end{aligned}\]
we see that the middle terms all cancel out, leaving us with just the end terms \(1-\frac1{101}\), which is \(\frac{100}{101}\).
The cancellation works for any positive last index \(N\). Each \(1/k\) with \(2\le k\le N\) appears negatively at \(n=k-1\) and positively at \(n=k\). This leaves \(1-1/(N+1)=N/(N+1)\), explaining why the final denominator is one greater than the upper index.`,
  },
  {
    id: 30166, number: 166, division: "Theta", topic: "Simplification", difficulty: 4, methods: ["Partial Fractions"],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`If
\[\frac{x^2+7x}{(x-1)(x^2+1)}=\frac{A}{x-1}+\frac{Bx+C}{x^2+1},\]
then what is \(\frac{AB}{C}\)?`,
    choices: ["-3", "-12", "6", "9", "NOTA"], answer: "A",
    solution: String.raw`We multiply what's needed to each fraction to get the common denominator of \((x-1)(x^2+1)\) and then equate the numerators: \(x^2+7x=A(x^2+1)+(Bx+C)(x-1)\). By distributing, we get \(x^2+7x=Ax^2+A+Bx^2-Bx+Cx-C\). By looking at the like terms for \(x^2\), \(x\) and the constants, it builds the system of equations:
\[\begin{aligned}1&=A+B\\7&=-B+C\\0&=A-C.\end{aligned}\]
Solving this system of equations gives \(A=4\), \(B=-3\), \(C=4\), which leads to answer A, since \(\frac{AB}{C}=-3\).
To solve the coefficient equations efficiently, the constant terms give \(C=A\), so \(AB/C\) will reduce to \(B\) if \(A\ne0\). Adding \(A+B=1\) and \(A-B=7\) yields \(2A=8\), confirming \(A=C=4\) and giving \(B=1-4=-3\).`,
  },
  {
    id: 30167, number: 167, division: "Theta", topic: "Inequalities", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`If \(f(x)=x^2-8x+23\) and \(g(x)=2x-13\), find all values of \(a\) such that \(g(a)<f(x)\) for all values of \(x\). Express your answer in interval notation.`,
    choices: [String.raw`\((-\infty,4)\)`, String.raw`\((4,\infty)\)`, String.raw`\((-\infty,10)\)`, String.raw`\((10,\infty)\)`, "NOTA"], answer: "C",
    solution: String.raw`The phrase “for all values of \(x\)” includes the input where \(f\) is smallest. Writing \(f(x)=(x-4)^2+7\) shows that \(x=4\) attains this minimum. At \(a=10\) we get \(g(10)=7=f(4)\), so the strict inequality excludes that endpoint.
For \(f(x)=x^2-8x+23\), we can find the \(y\) value of the vertex by either using the formula \(k=c-\frac{b^2}{4a}\) or by completing the square to find that the vertex has \(y\) value 7. Therefore, \(f(x)\) is a quadratic with range \([7,\infty)\). So, we need \(g(a)=2a-13<7\), which gives \(a<10\), which is displayed in interval notation in answer choice C.`,
  },
  {
    id: 30168, number: 168, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`If \(f(x)=x^2-8x+23\) and \(g(x)=2x-13\) as in the problem above, find all values of \(a\) such that \(g(a)<f(x)\) for some value \(x\). Express your answer in interval notation.`,
    choices: [String.raw`\((-\infty,\infty)\)`, String.raw`\([7,\infty)\)`, String.raw`\((-\infty,10)\)`, String.raw`\((4,\infty)\)`, "NOTA"], answer: "A",
    solution: String.raw`Here \(x\) may depend on \(a\). Once \(a\) is fixed, \(2a-13\) is just one finite height, while \((x-4)^2+7\) grows without bound as \(x\) increases. This guarantees a suitable \(x\) even when \(2a-13\) exceeds the minimum of the parabola.
Since the range of \(f(x)\) is \([7,\infty)\), and the range of the line \(g(x)\) is \((-\infty,\infty)\), for any \(a\) we can find at least one \(x\) such that \(g(a)<f(x)\). For example, if \(a=x\) it is always true that \(g(a)=g(x)<f(x)\); i.e., the graph of the parabola is always above the graph of the line. Indeed, \(f(x)-g(x)=x^2-10x+36=(x-5)^2+11>0\). Thus every real \(a\) works.`,
  },
  {
    id: 30169, number: 169, division: "Theta", topic: "Probability", difficulty: 4, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Angela has exactly one $1 bill, one $5 bill, one $10 bill, one $20 bill, one $50 bill and one $100 bill. She wants to give Bob and Casey all of her money so that the difference in the amounts she gives them differs by $25 or less. How many different ways can Angela give Bob and Casey her money?`,
    choices: ["8", "6", "4", "2", "NOTA"], answer: "B",
    solution: String.raw`The minimum amount that either Bob or Casey can receive is \(\frac{186-25}{2}=80.5\), so \(\$81\). The maximum amount that either one can receive is \(\$186-\$81=\$105\). The only values within this range that are possible to form from the given set of bills are listed below for a total of 6 ways when we consider that either Bob or Casey can receive either amount listed:
\[\begin{aligned}
50+20+10+1&=81,\quad100+5=105,\\
50+20+10+5&=85,\quad100+1=101,\\
50+20+10+5+1&=86,\quad100=100.
\end{aligned}\]
Their respective differences are \(|81-105|=24\), \(|85-101|=16\), and \(|86-100|=14\). To see completeness, the recipient without the \(\$100\) bill has at most \(\$86\), so must receive between \(\$81\) and \(\$86\). Omitting any of the \(\$50,\$20,\$10\) bills makes that impossible; the optional \(\$5,\$1\) bills give exactly \(81,85,86\). Each split has two assignments to the two named recipients.
A shorter count starts with the person holding the 100-dollar bill. If that person receives another \(u\) dollars, the amounts are \(100+u\) and \(86-u\). The difference \(14+2u\) must be at most \(25\), so \(u\le5.5\). The possible extras are \(0\), \(1\), or \(5\) dollars, each realized in one way. Either person can hold the large bill, giving \(2\cdot3\) assignments.`,
  },
  {
    id: 30170, number: 170, division: "Theta", topic: "Polynomials", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`When the cubic function \(f(x)=9x^3-x+5\) is divided by \(g(x)=3x-2\), it approaches a quadratic function as \(x\) goes to positive infinity. What is the smallest positive integer value for \(x\) such that the height difference between \(f(x)\div g(x)\) and the quadratic equation it approaches is less than one?`,
    choices: ["2", "3", "4", "5", "NOTA"], answer: "C",
    solution: String.raw`When we long divide \(f(x)=9x^3-x+5\) by \(g(x)=3x-2\), we get
\[3x^2+2x+1+\frac7{3x-2}.\]
Therefore, the quadratic equation \(f\div g\) approaches is \(3x^2+2x+1\), with error/remainder \(\frac7{3x-2}\). Therefore, we want the absolute height difference to be less than 1. For positive integer \(x\), \(3x-2>0\), so solving \(\frac7{3x-2}<1\) gives \(x>3\), and thus, we need \(x=4\).
The constant remainder can be checked by substituting the divisor's root. We have \(f(2/3)=8/3-2/3+5=7\). At \(x=3\) the height difference is \(7/7=1\), exactly the excluded boundary. At \(x=4\) it drops to \(7/10\), which meets the strict requirement.`,
  },
  {
    id: 30171, number: 171, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`A mold grows exponentially and doubles its size every 4 years. If there is 100 grams of mold to begin with, which value or expression below represents how many grams of mold there will be after 7 years?`,
    choices: [String.raw`\(200\sqrt[4]{8}\)`, "350", String.raw`\(175\ln2\)`, "275", "NOTA"], answer: "A",
    solution: String.raw`Seven years contain one complete doubling and three quarters of the next one. The first four years bring the mass to \(200\) grams. The remaining three years contribute a multiplier of \(2^{3/4}=\sqrt[4]{8}\), since each year contributes the same factor \(2^{1/4}\).
Since the doubling time is every 4 years, this creates the exponential equation \(2=e^{4k}\), where \(k\) is the growth rate. Solving for \(k\), we get \(k=\frac{\ln2}{4}\). Now, using the exponential growth equation \(P(t)=P_0e^{kt}\), with \(P_0=100\), after 7 years we get
\[P(7)=100e^{\frac{\ln2}{4}(7)},\]
which, after properties of logs, simplifies to \(100e^{\ln(2^{7/4})}=100(2^{7/4})\), which simplifies finally to \(200\sqrt[4]{8}\).`,
  },
  {
    id: 30172, number: 172, division: "Theta", topic: "Function Analysis", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`What is the range of the function \(f(x)=\frac1{x^2-6x+14}-7\)?`,
    choices: [String.raw`\((-\frac{34}{5},\infty)\)`, String.raw`\([-7,\infty)\)`, String.raw`\([-\frac{34}{5},\infty)\)`, String.raw`\((-\frac{34}{5},-7)\)`, "NOTA"], answer: "E",
    solution: String.raw`We can either complete the square in the denominator or figure out the coordinates of the vertex to find \(x^2-6x+14=(x-3)^2+5\). This means that the denominator is at least 5 (since \((x-3)^2\ge0\)) and can go to infinity. So, the fraction can go down to 0 (but never actually reach 0) since the quadratic can go up to infinity, and the fraction can be \(\frac15\) at its biggest (and can actually reach \(\frac15\)). So, subtracting 7 at the end means that \(f(x)\) will go between \(\frac15-7=-\frac{34}{5}\) and \(0-7=-7\). It will actually reach \(-\frac{34}{5}\) but will never reach \(-7\). So, the answer is \(\left(-7,-\frac{34}{5}\right]\), which is not any of the choices.
To verify that every intermediate height occurs, solve \(y+7=1/((x-3)^2+5)\) for the square. We obtain \((x-3)^2=1/(y+7)-5\). For \(0<y+7\le1/5\) the right side is nonnegative, so every claimed output has a real input.`,
  },
  {
    id: 30173, number: 173, division: "Theta", topic: "Geometry", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`What is the area between the \(x\)-axis and the function \(f(x)=|6-2x|\) between the \(x\) values (vertical lines) of \(x=-1\) and \(x=5\)?`,
    choices: ["12", "20", "24", "40", "NOTA"], answer: "B",
    solution: String.raw`Rewrite the function as \(2|x-3|\). The vertex at \((3,0)\) splits the interval into widths \(3-(-1)=4\) and \(5-3=2\). Each outer height is twice its corresponding width, so each triangle of width \(w\) has area \(\frac12w(2w)=w^2\).
We can draw this function and see that it makes two triangles, one starting at height 8 when \(x=-1\) and then going down to height 0 when \(x=3\). That's when the other triangle begins, going until \(x=5\), when the height becomes 4. So, the first triangle has height 8 and base 4, which means area \(\frac12*8*4=16\), and the second triangle has height 4 and base 2, which means area \(\frac12*4*2=4\). Adding these areas together gives total area 20.`,
  },
  {
    id: 30174, number: 174, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: ["Substitution"],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`Alex was digging a hole in her yard when she thought: "I've dug half of the depth of this hole. I'm 70 inches tall, and right now my head is above ground-level by a certain amount when I stand in the hole. When I am done digging this hole and stand in it, my head will be twice as far below ground-level as it is now above." What will be the hole's final depth?`,
    choices: ["100 inches", "105 inches", "110 inches", "115 inches", "NOTA"], answer: "B",
    solution: String.raw`Let \(d\) be the final depth in inches. Halfway through, Alex's head extends \(70-d/2\) inches above ground. At the end her head is \(d-70\) inches below ground. Both distances are measured as positive lengths, so \[d-70=2(70-d/2)=140-d.\] Thus \(2d=210\), giving a final depth of \(\boxed{105}\) inches. Halfway down, her head is \(17.5\) inches above ground. At full depth it is \(35\) inches below, exactly twice as far.`,
  },
  {
    id: 30175, number: 175, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`The outer edge of a picture frame measures 14 cm by 20 cm and the picture inside the frame measures \(160\text{ cm}^2\). The frame forms a border that is the same width all around the picture in that there is a border of uniform width between the outer edge of the picture frame and the outer edge of the picture that is inside the frame. What is the width of this border?`,
    choices: ["1 cm", "2 cm", "3 cm", "4 cm", "NOTA"], answer: "B",
    solution: String.raw`Since the frame takes up space on both sides of the picture, as well as above and below the picture, this sets up the equation \((14-2x)(20-2x)=160\). Expanding and moving things around gives \(4x^2-68x+120=0\), which simplifies to \(x^2-17x+30=0\), which factors into \((x-15)(x-2)=0\). This means either \(x=15\) cm (an impossibility since one entire side of the picture frame is 14 cm) or \(x=2\) cm, which is the correct answer.
A physical border leaves both inner dimensions positive, so \(14-2x>0\) and \(20-2x>0\) force \(0<x<7\). The root \(15\) makes both dimensions negative even though their product is positive. At \(x=2\) the picture measures \(10\) by \(16\) centimeters, confirming its area.`,
  },
  {
    id: 30176, number: 176, division: "Theta", topic: "Inequalities", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`Find all values of \(x\) (in interval notation) such that
\[-x^2+10x-18>|3x-18|.\]`,
    choices: [String.raw`\((0,7)\)`, String.raw`\((4,7)\)`, String.raw`\((4,9)\)`, String.raw`\([0,7]\)`, "NOTA"], answer: "B",
    solution: String.raw`The expression \(|3x-18|\) is \(-3x+18\) when \(x<6\) and \(3x-18\) when \(x\ge6\). Solving the equation \(-x^2+10x-18=-3x+18\) gives that either \(x=4\) or \(x=9\); and so, only \(x=4\) works on the branch \(x<6\). Similarly, solving \(-x^2+10x-18=3x-18\) gives either \(x=0\) or \(x=7\); and so, only \(x=7\) works on the branch \(x\ge6\). So, strictly between \(x=4\) and \(x=7\), the downward opening parabola is above the V-shaped absolute value function. The solution is \((4,7)\).
Another approach uses \(A>|B|\) exactly when both \(A>B\) and \(A>-B\). Here those tests simplify to \(x(7-x)>0\) and \((x-4)(9-x)>0\). The intervals are \((0,7)\) and \((4,9)\), whose intersection is \((4,7)\).`,
  },
  {
    id: 30177, number: 177, division: "Theta", topic: "Simplification", difficulty: 3, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`Which of the following expressions is equivalent to \(\sqrt{a\cdot\sqrt[3]{a\cdot\sqrt[4]{a}}}\)?`,
    choices: [String.raw`\(a^{15/16}\)`, String.raw`\(a^{1/24}\)`, String.raw`\(a^{17/24}\)`, String.raw`\(a^4\)`, "NOTA"], answer: "C",
    solution: String.raw`This can be rewritten in ways to make this more obvious, such as
\[\sqrt a\cdot\sqrt{\sqrt[3]a}\cdot\sqrt{\sqrt[3]{\sqrt[4]a}},\]
which is \(a^{1/2}\cdot a^{(1/2)(1/3)}\cdot a^{(1/2)(1/3)(1/4)}\), which is \(a^{1/2}\cdot a^{1/6}\cdot a^{1/24}\), which is \(a^{1/2+1/6+1/24}=a^{17/24}\). The real radical domain requires \(a\ge0\), including \(a=0\).
Working from the inside out gives another way to track the powers. The inner product is \(a\cdot a^{1/4}=a^{5/4}\). The cube root changes this to \(a^{5/12}\). Multiplying by the outer \(a\) gives \(a^{17/12}\), and taking the final square root halves the exponent.`,
  },
  {
    id: 30178, number: 178, division: "Theta", topic: "Rate of Change", difficulty: 2, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`Alex is trying to fill her pool with water using 2 hoses. The first hose could fill her pool in 2 hours working alone and the second hose could fill her pool in 3 hours working alone. Suppose Alex uses both hoses to fill her pool, but she also leaves the drain open which can empty her entire pool in 4 hours. How many hours does it take for her pool to fill up under these conditions?`,
    choices: [String.raw`\(\frac7{12}\)`, String.raw`\(\frac{12}{7}\)`, String.raw`\(\frac56\)`, String.raw`\(\frac65\)`, "NOTA"], answer: "B",
    solution: String.raw`Measure rates in pools per hour. The hoses add \(1/2\) and \(1/3\) of a pool per hour, while the drain removes \(1/4\). The net rate is \[\frac12+\frac13-\frac14=\frac{6+4-3}{12}=\frac7{12}.\] At that rate, filling one pool takes \(1\div\frac7{12}=\boxed{\frac{12}{7}}\) hours.`,
  },
  {
    id: 30179, number: 179, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: [],
    source: { competition: "2026 NSU March Statewide", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`There are two numbers such that each one is sixteen times as large as four times its multiplicative inverse. What is the smaller of the two values of these two numbers?`,
    choices: ["-64", "-8", "8", "64", "NOTA"], answer: "B",
    solution: String.raw`The multiplicative inverse of a nonzero \(x\) is \(1/x\). Four times that inverse is \(4/x\), and sixteen times this amount gives the equation \(x=16(4/x)\). A negative input is allowed because its reciprocal is negative as well.
This sets up the equation \(\frac{x}{16}=\frac4x\). Cross-multiplying, we get \(x^2=64\), which gives us that \(x=\pm8\). So, the smaller value is \(x=-8\).`,
  },
  {
    id: 30180, number: 180, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`The following diagram contains several circles that are connected by lines, with 3 circles to each line. The integers from 1 to 7 must be inserted, one number to a circle, such that the sum of the three numbers in each line is the same. Which number cannot be placed in the lower left circle?`,
    choices: ["3", "7", "2", "4", "NOTA"], answer: "D",
    solution: String.raw`If we represent the numbers in the circles with letters \(A\) through \(G\), and let the sum of each line be \(S\), the numbers 1 through 7 sum to 28. Therefore,
\[\begin{aligned}
&(A+B+E)+(A+C+F)+(A+D+G)\\
&=3S\Longrightarrow 2A+28=3S,
\end{aligned}\]
and
\[\begin{aligned}
&(B+C+D)+(E+F+G)\\
&=2S\Longrightarrow 28-A=2S.
\end{aligned}\]
Solving this system gives \(A=4\). Since the top circle must contain 4, no other circle, including the lower left circle, can contain 4.
To finish the elimination explicitly, double \(2A+28=3S\) and triple \(28-A=2S\). Equating the results gives \(4A+56=84-3A\), hence \(7A=28\). With \(A=4\), the line sum is \(12\). The opposite pairs must each sum to \(8\). Rows \((1,5,6)\) and \((7,3,2)\) work, and swapping the rows or permuting their columns together lets any number except \(4\) occupy the lower-left position.`,
    illustration: {
      src: "/questions/theta-180-circle-sum.svg",
      alt: "Seven empty circles connected along the sides and interior lines of a triangle.",
      width: 420,
      height: 230,
    },
  },
  {
    id: 30181, number: 181, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`Solve for the sum of the values of \(x\):
\[x+9+4\sqrt{2x+3}=0\]`,
    choices: ["0", "3", "11", "14", "NOTA"], answer: "A",
    solution: String.raw`For the radical to be real, \(2x+3\ge0\), or \(x\ge-3/2\). This forces \(x+9\ge15/2>0\). Adding \(4\sqrt{2x+3}\ge0\) leaves the entire left side strictly positive, so the equation has no real solutions.
Squaring \(4\sqrt{2x+3}=-(x+9)\) would produce \((x-11)(x-3)=0\), but the two sides before squaring have incompatible signs. Neither candidate works. The sum over an empty set is \(0\) by the empty-sum convention, so the requested sum is \(\boxed0\).`,
  },
  {
    id: 30182, number: 182, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`The combined area of the congruent two triangles, which each have two vertices on the circle and one vertex at the center of the circle, is \(5\sqrt3\). If \(m\widehat{BC}=m\widehat{AD}=60^\circ\), then what is the circumference of the circle?`,
    choices: [String.raw`\(5\pi\)`, String.raw`\(\pi\sqrt5\)`, String.raw`\(2\pi\sqrt{10}\)`, String.raw`\(\pi\sqrt{10}\)`, "NOTA"], answer: "C",
    solution: String.raw`Given the triangles are congruent, the central angles intercept congruent arcs. Since the remaining arcs of the circle \(m\widehat{BC}=m\widehat{AD}\) sum to \(120^\circ\), our two central angles are \(120^\circ\) each. If we drop a perpendicular from the center, we get four \(30^\circ-60^\circ-90^\circ\) triangles. For one of these triangles, \(2b=r\) and \(b\sqrt3=h\). Thus,
\[\begin{aligned}
&A=\frac{bh}{2}\Longrightarrow\frac{5\sqrt3}{4}=\frac{b^2\sqrt3}{2}\\
&\Longrightarrow\frac52=b^2\Longrightarrow b=\frac{\sqrt{10}}2.
\end{aligned}\]
Therefore, the radius is \(\sqrt{10}\), and the circumference is \(2\pi\sqrt{10}\).
A direct area check uses two radii and their included angle. Each triangle has area \(\frac12r^2\sin120^\circ=\frac{\sqrt3}{4}r^2\). Equating the combined area to \(5\sqrt3\) gives \(\frac{\sqrt3}{2}r^2=5\sqrt3\), hence \(r^2=10\). The radius is the positive square root.`,
    illustration: {
      src: "/questions/theta-182-circle-chords.svg",
      alt: "A circle with upper chord BA, lower chord CD, and crossed segments BD and CA.",
      width: 380,
      height: 270,
    },
  },
  {
    id: 30183, number: 183, division: "Theta", topic: "Matrices", difficulty: 1, methods: ["Determinant"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`Find the determinant of the matrix:
\[\begin{bmatrix}4&3\\-9&10\end{bmatrix}\]`,
    choices: ["13", "-66", "-6", "-13", "NOTA"], answer: "E",
    solution: String.raw`For a two-by-two matrix, subtract the product on the upward diagonal from the product on the downward diagonal. The upward product contains exactly one negative entry here, so subtracting it increases the determinant.
The determinant of the \(2\times2\) matrix is
\[\begin{aligned}&\begin{vmatrix}4&3\\-9&10\end{vmatrix}\\&=(4)(10)-(3)(-9)=40-(-27)=67.\end{aligned}\]
Since 67 is not listed, the answer is NOTA.`,
  },
  {
    id: 30184, number: 184, division: "Theta", topic: "Functions", difficulty: 4, methods: ["Substitution"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`Suppose \(f(x)\) is a real-valued function such that
\[5f\left(\frac1x\right)+\frac{f(2x)}{x^2}=x\]
for \(x\ne0\). Find \(f(1)\).`,
    choices: [String.raw`\(\frac3{10}\)`, String.raw`\(\frac1{21}\)`, String.raw`\(\frac17\)`, String.raw`\(\frac3{14}\)`, "NOTA"], answer: "D",
    solution: String.raw`The first substitution \(x=1\) introduces \(f(1)\) and \(f(2)\). Choose \(x=1/2\) next because it swaps the two arguments, giving \(1/x=2\) and \(2x=1\). The multiplier \(1/x^2\) then equals \(4\).
The equations are \[5f(1)+f(2)=1,\qquad 4f(1)+5f(2)=\frac12.\] Multiply the first by \(5\) and subtract the second to eliminate \(f(2)\). This gives \(21f(1)=5-\frac12=\frac92\), so \(f(1)=\boxed{\frac3{14}}\).`,
  },
  {
    id: 30185, number: 185, division: "Theta", topic: "Polynomials", difficulty: 1, methods: ["Remainder Theorem"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`If the function \(g(x)=x^3-4x^2+ax-12\) is divisible by \((x-3)\), find \(a^2\).`,
    choices: ["25", "49", "441", "625", "NOTA"], answer: "B",
    solution: String.raw`By the Remainder Theorem, \(g(3)=0\):
\[g(3)=3^3-4\cdot3^2+3a-12=-21+3a=0.\]
Thus \(a=7\), so \(a^2=49\).
Check the parameter by reconstructing the factors. With \(a=7\), the first two terms can be grouped as \(x^2(x-3)-x^2\). Combining the leftover terms gives \(-x^2+7x-12=-(x-3)(x-4)\), so \(g(x)=(x-3)(x^2-x+4)\).`,
  },
  {
    id: 30186, number: 186, division: "Theta", topic: "Statistics", difficulty: 2, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`For \(1<x<y\), let \(S=\{1,x,y,x+y\}\). Compute the absolute value of the difference between the mean and median of the set \(S\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac{y-1}{2}\)`, String.raw`\(x\)`, "1", "NOTA"], answer: "A",
    solution: String.raw`The order is \(1<x<y<x+y\) because \(x\) is positive. Pairing the extremes gives \(1+x+y\), exactly one more than the sum of the middle pair \(x+y\). Spreading that extra unit across the four entries raises the mean by \(1/4\) above the median.
The mean is
\[\frac{1+x+y+(x+y)}4=\frac14+\frac{x+y}{2},\]
and the median is \(\frac{x+y}{2}\), so their absolute difference is \(\frac14\).`,
  },
  {
    id: 30187, number: 187, division: "Theta", topic: "Functions", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`Let \([x]\) represent the greatest integer function, also known as the floor function, which outputs the greatest integer less than or equal to \(x\). Compute the number of first quadrant ordered pairs \((x,y)\) that are solutions to the following system:
\[\begin{cases}x+[y]=5.3\\y+[x]=5.7\end{cases}\]`,
    choices: ["2", "4", "5", "6", "NOTA"], answer: "D",
    solution: String.raw`Subtracting an integer does not change a number's fractional part. Since \(x=5.3-[y]\) and \(y=5.7-[x]\), the fractional parts must be \(0.3\) and \(0.7\), respectively. Either integer part may be zero while its coordinate remains strictly positive.
Let \(x=n+0.3\) and \(y=m+0.7\) for two nonnegative integers \(m\) and \(n\). Then \(m+n=5\), which gives 6 pairs: \((0.3,5.7)\), \((1.3,4.7)\), \((2.3,3.7)\), \((3.3,2.7)\), \((4.3,1.7)\), and \((5.3,0.7)\).`,
  },
  {
    id: 30188, number: 188, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`What is the domain of the function below?
\[f(x)=\frac{(x^2-4)\sqrt{9x^2-9}}{x-2}\]`,
    choices: [String.raw`\((-1,1)\)`, String.raw`\((-\infty,-1]\cup[1,\infty)\)`, String.raw`\((-\infty,-1]\cup[1,2)\cup(2,\infty)\)`, String.raw`\((1,2)\cup(2,\infty)\)`, "NOTA"], answer: "C",
    solution: String.raw`We can factor:
\[\begin{aligned}
&f(x)=\frac{(x-2)(x+2)\cdot3\sqrt{(x-1)(x+1)}}{x-2}\\
&=3(x+2)\sqrt{(x-1)(x+1)},\qquad x\ne2.
\end{aligned}\]
The radicand requires \((x-1)(x+1)\ge0\), and the original denominator requires \(x\ne2\). Therefore, the domain is
\[(-\infty,-1]\cup[1,2)\cup(2,\infty).\]
The radical condition can also be written \(x^2\ge1\), or \(|x|\ge1\). The endpoints \(-1\) and \(1\) make the radical zero and the denominator nonzero, so both belong. At \(2\) the original fraction is \(0/0\), which explains the open endpoints within the positive interval.`,
  },
  {
    id: 30189, number: 189, division: "Theta", topic: "Geometry", difficulty: 2, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`A right cone's ratio of its height to its radius is \(8:1\). The cone and a sphere have the same volume. What is the ratio of the radius of the sphere to the radius of the cone?`,
    choices: [String.raw`\(\sqrt[3]{2}\)`, String.raw`\(\sqrt2\)`, String.raw`\(\sqrt[3]{4}\)`, String.raw`\(\frac1{\sqrt[3]{2}}\)`, "NOTA"], answer: "A",
    solution: String.raw`Compare the cone with a sphere having the cone's own radius. Their volumes would be \(\frac83\pi r^3\) and \(\frac43\pi r^3\), respectively. To match the cone, the sphere's volume must double. Since volume scales as the cube of radius, the radius scales by \(\sqrt[3]2\).
Let the cone have radius \(r\) and height \(h=8r\). Then
\[V_{\text{cone}}=\frac13\pi r^2h=\frac83\pi r^3.\]
If the sphere has radius \(R\), then \(V_{\text{sphere}}=\frac43\pi R^3\). Equal volumes give
\[\frac83\pi r^3=\frac43\pi R^3\Longrightarrow2r^3=R^3
\Longrightarrow\frac Rr=\sqrt[3]{2}.\]`,
  },
  {
    id: 30190, number: 190, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Remainder Theorem"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`Let \(Q(x)\) be the quotient when \(20x^{26}-26x^{20}+6\) is divided by \(x-1\). Compute the sum of the coefficients of \(Q(x)\).`,
    choices: ["6", "20", "0", "520", "NOTA"], answer: "C",
    solution: String.raw`A polynomial's coefficient sum is its value at \(1\), because every power of \(1\) is \(1\). Directly substituting into the original fraction produces \(0/0\). Splitting the constant as \(6=-20+26\) creates two differences of powers so we can divide out \(x-1\) first.
Write
\[P(x)=20(x^{26}-1)-26(x^{20}-1).\]
Using \(x^n-1=(x-1)(x^{n-1}+x^{n-2}+\cdots+1)\),
\[\begin{aligned}
&Q(x)=20(x^{25}+x^{24}+\cdots+1)\\
&-26(x^{19}+x^{18}+\cdots+1).
\end{aligned}\]
The sum of the coefficients is
\[Q(1)=20(26)-26(20)=0.\]`,
  },
  {
    id: 30191, number: 191, division: "Theta", topic: "Conic Sections", difficulty: 4, methods: ["Distance Formula"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`Let \(P\) be the parabola with vertex at the origin and directrix of \(y=-1\). Compute the number of lattice points on \(P\) whose distance to \((0,1)\) is less than or equal to 2026.`,
    choices: ["90", "46", "91", "181", "NOTA"], answer: "C",
    solution: String.raw`The vertex lies halfway between the directrix and the focus, so the focus is \((0,1)\). Every point on the parabola is equally distant from these two objects. Its distance to the focus is therefore \(y+1\). Also, \(x^2=4y\) forces \(x\) to be even at a lattice point, explaining the substitution \(x=2k\).
The equation of the parabola is
\[y=\frac{x^2}{4}.\]
Its lattice points can be written as \((2k,k^2)\), where \(k\) is an integer. The distance from \((2k,k^2)\) to \((0,1)\) is
\[\begin{aligned}
&d=\sqrt{(2k)^2+(k^2-1)^2}\\
&=\sqrt{k^4+2k^2+1}=k^2+1.
\end{aligned}\]
Thus \(k^2+1\le2026\), so \(-45\le k\le45\). There are 91 values of \(k\).`,
  },
  {
    id: 30192, number: 192, division: "Theta", topic: "Sequences", difficulty: 5, methods: ["Geometric Sequence"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`Three integers, \(a,b,\) and \(c\), form a sequence where there exists some ratio \(r\) such that \(ar=b\), \(br=c\). If
\[a+b+c=21\qquad\text{and}\qquad\frac1a+\frac1b+\frac1c=\frac7{12},\]
what is the sum of all possible values of \(a\)?`,
    choices: ["3", "9", "12", "15", "NOTA"], answer: "D",
    solution: String.raw`Rewrite the sequence in terms of \(b\): \(a=\frac br\) and \(c=br\). Factoring the common terms in the two given equations gives
\[b\left(\frac1r+1+r\right)=21\]
and
\[\frac1b\left(r+1+\frac1r\right)=\frac7{12}.\]
Therefore,
\[\frac{21}{b}=\frac1r+1+r=\frac{7b}{12},\]
so \(b^2=36\). The value \(b=-6\) would make \(r\) irrational and cannot produce integer \(a\) and \(c\), so \(b=6\). Now
\[\frac{21}{6}=\frac1r+1+r
\Longrightarrow2r^2-5r+2=0,\]
giving \(r=\frac12\) or \(r=2\). Since \(a=\frac br\), the possible values of \(a\) are 12 and 3, whose sum is 15.
To check the discarded sign without solving for \(r\), the geometric sequence gives \(ac=b^2=36\). If \(b=-6\), then \(a+c=27\), so \((a-c)^2=27^2-4(36)=585\). This lies strictly between \(24^2\) and \(25^2\), impossible for integer \(a,c\). With \(b=6\), the pair \(3,12\) has sum \(15\) and product \(36\), and both orders work.`,
  },
  {
    id: 30193, number: 193, division: "Theta", topic: "Geometry", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`Two concentric circles, shown below, are made such that a chord of the larger circle is trisected by the smaller circle. The length of the chord is 36, and the sum of the radii of the two circles is also 36. Find the smaller radius.`,
    choices: ["14", "12", "16", "15", "NOTA"], answer: "A",
    solution: String.raw`A perpendicular from the center to a chord bisects it. Because the circles share a center, the same perpendicular bisects both the full chord of length \(36\) and the middle segment of length \(12\). The two right triangles therefore share one leg and have other legs \(18\) and \(6\).
Let \(R\) be the radius of the larger circle, \(r\) the radius of the smaller circle, and \(a\) the perpendicular distance from the common center to the chord. The chord is divided into lengths \(12,12,12\), so
\[a^2+6^2=r^2,\qquad a^2+18^2=R^2.\]
Thus
\[\begin{aligned}&r^2-6^2=R^2-18^2
\\&\Longrightarrow288=R^2-r^2=(R+r)(R-r).\end{aligned}\]
Since \(R+r=36\), \(R-r=8\). Solving the two equations gives \(r=14\).`,
    illustration: {
      src: "/questions/theta-193-concentric-chord.svg",
      alt: "Two concentric circles and a chord divided into three portions labeled 12.",
      width: 440,
      height: 310,
    },
  },
  {
    id: 30194, number: 194, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`For a function \(f(x)=ab^x\), it is given that \(f(3)=6\) and \(f(6)=3\). Find \(b^{-a}\).`,
    choices: ["4", "8", "16", "32", "NOTA"], answer: "C",
    solution: String.raw`Because of the exponential nature of the function,
\[\frac{f(6)}{f(3)}=b^3=\frac12,\]
so \(b=2^{-1/3}\). Also, \(a=\frac6{b^3}=12\). Therefore,
\[b^{-a}=(2^{-1/3})^{-12}=2^4=16.\]
Each increase of three in the input halves the output. Stepping back from \(f(3)=6\) gives \(a=f(0)=12\). Then \(b^{-a}=b^{-12}=(b^3)^{-4}=(1/2)^{-4}=16\). Using three-step changes avoids finding \(b\) separately.`,
  },
  {
    id: 30195, number: 195, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`In base-\(n\), \(524_n+312_n=1240_n\). If the same equation in base-10 is \(a+b=c\), find the sum of the digits of \(a\), \(b\), and \(c\).`,
    choices: ["18", "21", "24", "30", "NOTA"], answer: "D",
    solution: String.raw`Converting each number to base 10 gives
\[\begin{aligned}
&524_n=5n^2+2n+4,\quad312_n=3n^2+n+2,\\
&\quad1240_n=n^3+2n^2+4n.
\end{aligned}\]
Therefore,
\[8n^2+3n+6=n^3+2n^2+4n,\]
so
\[n^3-6n^2+n-6=(n^2+1)(n-6)=0.\]
The only valid base is \(n=6\). Thus
\[524_6=196,\qquad312_6=116,\qquad1240_6=312.\]
The sum of all digits of \(a\), \(b\), and \(c\) is 30.
The units column alone determines the base. Since \(4+2=6\) ends in \(0\) in base \(n\), the base divides \(6\). The digit \(5\) requires \(n\ge6\), leaving only \(6\). The decimal digit sums are \(1+9+6=16\), \(1+1+6=8\), and \(3+1+2=6\), giving \(16+8+6=30\).`,
  },
  {
    id: 30196, number: 196, division: "Theta", topic: "Sequences", difficulty: 5, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`The sum of 2027 positive numbers in an increasing arithmetic progression is 1. If the width of the smallest interval that contains all possible values of the common difference is equal to \(\frac1K\), find the value of the last two digits of \(K\).`,
    choices: ["1", "51", "81", "21", "NOTA"], answer: "B",
    solution: String.raw`Suppose \(x\) is the first term and \(d\) is the common difference. Then
\[x+(x+d)+\cdots+(x+2026d)=1,\]
so
\[\frac{2027}{2}(2x+2026d)=1
\Longrightarrow x+1013d=\frac1{2027}.\]
Because all terms are positive and the progression is increasing,
\[0<d<\frac1{2027\cdot1013}.\]
The width is \(\frac1K=\frac1{2027\cdot1013}\). Therefore,
\[K\equiv27\cdot13\equiv51\pmod{100}.\]
To see why the entire interval works, pick any \(d\) inside it and set \(x=1/2027-1013d\). This makes even the smallest term positive and gives the required sum. The lower endpoint would give a constant sequence and the upper endpoint would give \(x=0\). Excluding both endpoints leaves the width unchanged.`,
  },
  {
    id: 30197, number: 197, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`A semicircle with radius \(\overline{DC}\) is inscribed in a right triangle \(ABC\) as shown. The semicircle is tangent to \(\overline{AB}\). If \(AB=10\) and \(AC=4\), find the length of \(\overline{BD}-\overline{DC}\).`,
    choices: [String.raw`\(\frac67\sqrt{21}\)`, String.raw`\(\frac76\sqrt{21}\)`, "18", String.raw`\(\frac37\sqrt{21}\)`, "NOTA"], answer: "A",
    solution: String.raw`First compute the length of \(BC\):
\[BC=\sqrt{AB^2-AC^2}=\sqrt{10^2-4^2}=2\sqrt{21}.\]
For this configuration,
\[BD-DC=BC\cdot\frac{AB-AC}{AB+AC}.\]
This follows from similar triangles formed using the point where the semicircle is tangent to \(\overline{AB}\). Substituting,
\[BD-DC=2\sqrt{21}\cdot\frac{10-4}{10+4}
=\frac67\sqrt{21}.\]
For the similarity step, call the tangency point \(T\). The radius \(DT\) is perpendicular to \(AB\), and triangles \(BDT\) and \(BAC\) share angle \(B\). Hence \(DC/BD=DT/BD=AC/AB\). Write \(BD=k\cdot AB\) and \(DC=k\cdot AC\). Their sum is \(BC\), so \(k=BC/(AB+AC)\). Their difference is then \(k(AB-AC)\).`,
    illustration: {
      src: "/questions/theta-197-semicircle-triangle.svg",
      alt: "Right triangle ABC containing a semicircle on segment DC tangent to side AB.",
      width: 390,
      height: 380,
    },
  },
  {
    id: 30198, number: 198, division: "Theta", topic: "Systems of Equations", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`Given the system
\[\begin{cases}xy+9=y^2\\xy+7=x^2,\end{cases}\]
find the sum of the absolute values of all coordinates of the solutions.`,
    choices: ["4", "8", String.raw`\(\frac{17}{4}\)`, "0", "NOTA"], answer: "B",
    solution: String.raw`Subtracting the equations gives
\[y^2-x^2=2\Longrightarrow(x+y)(x-y)=-2.\]
Adding the equations gives
\[2xy+16=x^2+y^2\Longrightarrow(x-y)^2=16,\]
so \(x-y=\pm4\). The solutions are
\[\left(\frac74,-\frac94\right)\quad\text{and}\quad\left(-\frac74,\frac94\right).\]
The sum of the absolute values of all coordinates is 8.
To recover the coordinates, if \(x-y=4\) then \(x+y=-2/4=-1/2\). Adding these gives \(2x=7/2\), and subtracting gives \(2y=-9/2\). Choosing \(x-y=-4\) reverses both signs. Since the coordinates in each pair have opposite signs, each pair contributes \(|x-y|=4\) to the sum.`,
  },
  {
    id: 30199, number: 199, division: "Theta", topic: "Logs and Exponents", difficulty: 4, methods: ["Logarithms"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`Find the product of all solutions to the equation
\[\sqrt{\frac{\log\sqrt{3x}}{\log x}}\cdot\frac{\log x}{\log3}=-1.\]`,
    choices: ["1", String.raw`\(\frac13\)`, String.raw`\(\frac19\)`, "3", "NOTA"], answer: "C",
    solution: String.raw`The radical must be strictly positive for the product to equal \(-1\). Consequently \(\log x/\log 3\) must be negative, so \(0<x<1\). This gives a quick way to screen the candidates after squaring.
Squaring and simplifying gives
\[\frac{\log\sqrt{3x}}{\log x}=\left(\frac{\log3}{\log x}\right)^2.\]
Let \(a=\frac{\log3}{\log x}\). Since
\[\frac{\log\sqrt{3x}}{\log x}=\frac12(a+1),\]
we get
\[a+1=2a^2\Longrightarrow(2a+1)(a-1)=0.\]
Thus \(a=-\frac12\) or \(a=1\), giving \(x=\frac19\) or \(x=3\). However, \(x=3\) is extraneous in the original equation because its left side is positive. The product of all solutions is \(\frac19\).`,
  },
  {
    id: 30200, number: 200, division: "Theta", topic: "Polynomials", difficulty: 5, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`A quartic polynomial \(P(x)\) with real coefficients satisfies \(P(1)=0\) and attains a maximum value of 3 at both \(x=2\) and \(x=3\). Compute \(P(5)\).`,
    choices: ["-24", "-21", "-12", "-6", "NOTA"], answer: "A",
    solution: String.raw`The graph stays at or below the line \(y=3\) on both sides of each maximum. Thus \(P(x)-3\) cannot change sign at either zero. An odd power of a linear factor would change sign, so each zero has even multiplicity. Two such zeros already use up all four degrees.
Consider \(Q(x)=P(x)-3\). It has roots at \(x=2\) and \(x=3\). Because both points are maxima, each is a double root, so
\[Q(x)=a(x-2)^2(x-3)^2.\]
Hence \(P(x)=a(x-2)^2(x-3)^2+3\). Since \(P(1)=0\), \(a=-\frac34\). Therefore,
\[P(5)=-\frac34(5-2)^2(5-3)^2+3=-24.\]`,
  },
  {
    id: 30201, number: 201, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Tangency"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`Two circles \(O_1\) and \(O_2\) are tangent to each other, and the radius of circle \(O_1\) is 1. Points \(A\), \(B\), and \(P\) are such that \(P\) lies on line \(O_1O_2\), ray \(PA\) is tangent to circle \(O_1\) at \(A\) and to circle \(O_2\) at \(B\), and \(A\) is the midpoint of \(PB\). Find the area of quadrilateral \(AO_1O_2B\).`,
    choices: ["3", String.raw`\(2\sqrt3\)`, String.raw`\(3\sqrt2\)`, String.raw`\(2\sqrt6\)`, "NOTA"], answer: "C",
    solution: String.raw`Radii \(\overline{O_1A}\) and \(\overline{O_2B}\) are both perpendicular to ray \(PA\), so \(\triangle PO_1A\sim\triangle PO_2B\). Since \(PA=AB=\frac{PB}{2}\), the constant of proportionality is \(\frac12\). Thus \(PO_1=O_1O_2=3\), and
\[PA=\sqrt{PO_1^2-O_1A^2}=\sqrt{3^2-1^2}=2\sqrt2.\]
Quadrilateral \(AO_1O_2B\) is a trapezoid with bases 1 and 2 and height \(2\sqrt2\), so its area is
\[\frac{1+2}{2}\cdot2\sqrt2=3\sqrt2.\]
The scale factor gives \(O_2B=2\) and \(PO_2=2PO_1\). The centers lie on the same ray from \(P\) because their perpendicular projections \(A\) and \(B\) lie on the same ray. Thus \(O_1O_2=PO_2-PO_1=PO_1\). The two distinct points of contact on the common tangent rule out internal tangency, so the center distance is the sum of the radii, \(1+2=3\).`,
    illustration: {
      src: "/questions/theta-201-tangent-circles.svg",
      alt: "Two externally tangent circles with centers O1 and O2 and common rays from P through the centers and tangent points A and B.",
      width: 620,
      height: 300,
    },
  },
  {
    id: 30202, number: 202, division: "Theta", topic: "Number Theory", difficulty: 3, methods: ["Modular Arithmetic"],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`If the number \(A8640543981270644B\) is divisible by 99, compute \(A^2+B^2\).`,
    choices: ["81", "82", "100", "32", "NOTA"], answer: "B",
    solution: String.raw`Since \(99=9\cdot11\) and these factors are relatively prime, test the digit sum for divisibility by nine and the alternating sum for divisibility by eleven. The alternating sum satisfies
\[\begin{aligned}&(A+6+0+4+9+1+7+6+4)\\&\quad-(8+4+5+3+8+2+0+4+B)\\&=(A+37)-(34+B)\\&\equiv0\pmod{11},\end{aligned}\]
which gives \(A-B\equiv8\pmod{11}\). Divisibility by 9 gives
\[71+A+B\equiv0\pmod9,\]
so \(A+B\equiv1\pmod9\). Since \(A\) and \(B\) are digits, the only possibility is \(A=9\) and \(B=1\). Therefore, \(A^2+B^2=82\).
Here \(-9\le A-B\le9\), so the possible differences are \(8\) and \(-3\). The possible digit sums are \(1\) and \(10\). Sum and difference must have the same parity since they add to \(2A\). A sum of \(1\) cannot accommodate a difference of \(-3\), leaving \(A+B=10\) and \(A-B=8\).`,
  },
  {
    id: 30203, number: 203, division: "Theta", topic: "Simplification", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`For complex numbers \(a\) and \(b\), if \((a^2+b^2)^3=(a^3+b^3)^2\) and \(ab\ne0\), find the numerical value of
\[\frac ab+\frac ba.\]`,
    choices: ["1", String.raw`\(\frac23\)`, String.raw`\(\frac8{27}\)`, "Cannot Be Determined", "NOTA"], answer: "B",
    solution: String.raw`Expanding gives
\[a^6+3a^4b^2+3a^2b^4+b^6=a^6+2a^3b^3+b^6,\]
so \(3a^4b^2+3a^2b^4=2a^3b^3\). Since \(ab\ne0\), divide by \(a^2b^2\):
\[3a^2+3b^2=2ab.\]
Dividing by \(3ab\) gives
\[\frac ab+\frac ba=\frac23.\]
The complex domain matters. For real numbers, rearranging gives \(2a^2+2b^2+(a-b)^2=0\), which would force \(a=b=0\). The stated value is attainable over the complex numbers, where \(t=a/b\) satisfies \(3t^2-2t+3=0\) and \(t=(1\pm2i\sqrt2)/3\).`,
  },
  {
    id: 30204, number: 204, division: "Theta", topic: "Probability", difficulty: 2, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`A lottery cost \(\$7\) to play. The probability of winning a \(\$28\) payout is \(\frac27\). Otherwise, there is no payout. What is the expected value of the lottery?`,
    choices: ["$0.80", "$1.00", "$1.40", "$3.00", "NOTA"], answer: "B",
    solution: String.raw`The net payout for winning is \(\$21\), while the net payout for losing is \(-\$7\). Therefore, the expected value is
\[21\cdot\frac27+(-7)\cdot\frac57=\$1.00.\]
A second way to handle the entry cost is to average the gross payouts first. In seven plays you expect two winning tickets, worth \(2\cdot28=56\) dollars in total. The seven tickets cost \(49\) dollars, leaving an average profit of \(7/7=1\) dollar per play.`,
  },
  {
    id: 30205, number: 205, division: "Theta", topic: "Probability", difficulty: 3, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`A card game is played with these rules: a card is drawn from a standard deck (no jokers). If the card is a face card, you win \(\$10\). If the card is a prime number, you win \(\$8\). Otherwise, you lose \(\$12\). Find the expected value of the game.`,
    choices: ["$0", String.raw`\(-\$\frac{10}{13}\)`, String.raw`\(-\$\frac5{13}\)`, String.raw`\(\$\frac8{13}\)`, "NOTA"], answer: "B",
    solution: String.raw`In a standard deck, the face cards are \(J,Q,K\): 3 per suit, so 12 total. Prime number cards are \(2,3,5,7\): 4 ranks times 4 suits, so 16 cards. These categories do not overlap. The remaining 24 cards lose. Therefore,
\[E=10\cdot\frac{12}{52}+8\cdot\frac{16}{52}-12\cdot\frac{24}{52}
=-\frac{10}{13}\text{ dollars}.\]
You can check the count using one suit because all four suits pay the same way. The losing ranks are ace, \(4,6,8,9,10\), since \(1\) is not prime. The thirteen ranks together pay \(3(10)+4(8)-6(12)=-10\) dollars, so an equally likely rank averages \(-10/13\) dollars.`,
  },
  {
    id: 30206, number: 206, division: "Theta", topic: "Probability", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`A digital watch displays the digits from 0 to 9 as shown below by displaying some subset of the seven segments which make up an 8 as shown at the right. If a randomly chosen segment fails to light up, compute the expected value of the number of digits that can still be displayed.`,
    choices: ["3", String.raw`\(\frac{19}{7}\)`, String.raw`\(\frac{18}{7}\)`, String.raw`\(\frac{22}{7}\)`, "NOTA"], answer: "D",
    solution: String.raw`A digit survives exactly when the broken segment is one it never uses. For example, a \(1\) lights two segments, leaving five safe failures. Counting unused segments for every digit tells us how many times digits survive across all seven possible failures.
The \(9\) in this display uses five segments. The bottom and lower-left segments are dashed, so either can fail without affecting this digit. Reading the unused segments for each digit gives
\[\begin{array}{c|cccccccccc}
\text{Digit}&0&1&2&3&4&5&6&7&8&9\\\hline
\text{Unused}&1&5&2&2&3&2&1&4&0&2
\end{array}\]
Because only one segment fails, the denominator is the number of possible failures, seven. The expected number of digits that still work is
\[\frac{1+5+2+2+3+2+1+4+0+2}{7}=\frac{22}{7}.\]`,
    illustration: {
      src: "/questions/theta-206-seven-segment.svg",
      alt: "Seven-segment digits 0 through 9. Solid lines are lit and dashed lines are unused. The 9 has no bottom or lower-left bar.",
      width: 900,
      height: 245,
    },
  },
  {
    id: 30207, number: 207, division: "Theta", topic: "Probability", difficulty: 4, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`A six-sided die has these markings on its sides: \(\$12\), \(\$12\), \(\$16\), \(\$16\), \(\$26\), and \(\$26\). The following game is played. The die is rolled and the player wins whatever amount of money comes up. The player keeps rolling the die and winning money until a money amount comes up a second time, in which case the game ends. A sample game would be rolls of \(\$16\), \(\$12\), and \(\$16\), in which case the player wins \(\$44\). Compute the expected winnings by the player in this game.`,
    choices: ["36", "44", "52", "60", "NOTA"], answer: "C",
    solution: String.raw`The expected amount earned per throw is \(\$18\), the average of the values on the faces. The game ends in 2 to 4 throws. Two throws occur with probability \(\frac13\). Three throws occur with probability \(\frac49\), and four throws occur with probability
\[1-\frac13-\frac49=\frac29.\]
Thus, the expected number of throws is
\[2\cdot\frac13+3\cdot\frac49+4\cdot\frac29=\frac{26}{9}.\]
The expected winnings are \(\frac{26}{9}\cdot18=\$52\).
A third roll is needed if the second amount differs from the first, with probability \(2/3\). Given that, two amounts would end the game on roll three, giving \((2/3)(2/3)=4/9\) for exactly three rolls. The remaining amount forces a fourth roll. Since the decision to take each roll depends only on earlier rolls, every roll that is reached still has mean payout \(18\), including the last roll in the total.`,
  },
  {
    id: 30208, number: 208, division: "Theta", topic: "Number Theory", difficulty: 5, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`What is the greatest possible integer that always divides \(n^3(n^2-1)(n^2-4)\), given \(n\) is a positive integer greater than 2026?`,
    choices: ["360", "180", "120", "40", "NOTA"], answer: "A",
    solution: String.raw`Factoring in a particular way gives
\[\begin{aligned}
&n^3(n^2-1)(n^2-4)\\
&=n^2(n-2)(n-1)n(n+1)(n+2).
\end{aligned}\]
This contains five consecutive integers, so it is divisible by 5. It contains four consecutive integers and an extra factor of \(n\), ensuring divisibility by 8, and the factors \((n-2)(n-1)n\) and \(n(n+1)(n+2)\) each ensure a factor of 3, so the product is divisible by 9. Therefore, it is always divisible by \(5\cdot8\cdot9=360\). The greatest common divisor of the expression's values at \(n=2027,2028,\ldots,2032\) is 360, so no larger integer can always divide it.
There is also a short way to prove the upper bound without computing six large values. If \(g\) divides every allowed value of the polynomial \(F\), choose a large integer \(k\) so \(3+kg>2026\). Then \(0\equiv F(3+kg)\equiv F(3)\pmod g\). Since \(F(3)=27\cdot8\cdot5=1080\) and similarly \(F(4)=64\cdot15\cdot12=11520\), \(g\) divides \(\gcd(1080,11520)=360\).`,
  },
  {
    id: 30209, number: 209, division: "Theta", topic: "Number Theory", difficulty: 3, methods: [],
    source: { competition: "2026 FAMAT State Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`Chloe informed me that it was perfect square day on September 16th, 2025, because the date reads \(9/16/25\) in order! I retorted that it wouldn't be in order in most of the world. However, September 27th, 2025 would be an even more perfect square day because the numbers \(9{,}272{,}025\) and \(27{,}092{,}025\) are both perfect squares and most countries that use the Gregorian calendar could celebrate. What is the sum of the square roots of those numbers?`,
    choices: ["8,110", "8,250", "8,350", "9,150", "NOTA"], answer: "B",
    solution: String.raw`Start with nearby round squares. The first number exceeds \(3000^2\) by \(272025\). In \((3000+t)^2\), the increase is \(6000t+t^2\), and \(6000(45)+45^2=272025\). The trial value \(45\) comes from dividing the increase by \(6000\), then checking the square term. For the second, \(5200^2=27040000\) leaves \(52025=10400(5)+5^2\).
\[\begin{aligned}&\sqrt{9{,}272{,}025}=3045\\&\qquad
\sqrt{27{,}092{,}025}=5205.\end{aligned}\]
Therefore, \(3045+5205=8250\).`,
  },
  // FAMAT State Convention 2025, Theta Individual.
  {
    id: 30210, number: 210, division: "Theta", topic: "Systems of Equations", difficulty: 1, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`If \(8x-4y=7\) and \(x-2y=5\), find the value of \(x+y\).`,
    choices: [String.raw`\(-\frac{15}{7}\)`, String.raw`\(-\frac{13}{4}\)`, String.raw`\(\frac{15}{7}\)`, String.raw`\(\frac{13}{4}\)`, "NOTA"], answer: "B",
    solution: String.raw`Subtracting twice the second equation from the first equation eliminates the \(y\), leaving
\[6x=-3\Longrightarrow x=-\frac12.\]
Plugging this into the first equation yields \(-4y=11\Longrightarrow y=-\frac{11}{4}\). Thus
\[-\frac12+\left(-\frac{11}{4}\right)=\boxed{-\frac{13}{4}}.\]
You can also target the sum directly. Subtracting \(k\) copies of the second equation makes the coefficients \(8-k\) and \(-4+2k\). Equating these gives \(12=3k\), so subtract four copies to get \(4x+4y=7-20=-13\).`,
  },
  {
    id: 30211, number: 211, division: "Theta", topic: "Functions", difficulty: 1, methods: ["Inverse Functions", "Nested Functions"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`If \(f(x)=4x^2-12x\), \(g(x)=47-3x\), and \(h(x)=\sqrt{x}\), find the value of \(f\bigl(g(h^{-1}(4))\bigr)\).`,
    choices: ["16", "-8", "4", "6232", "NOTA"], answer: "A",
    solution: String.raw`Work from the innermost function outward. The inverse asks which input has square root \(4\), so \(h^{-1}(4)=4^2=16\). Then \(47-3(16)=-1\). In the last substitution, \((-1)^2\) is positive and \(-12(-1)\) contributes another \(12\).
\[f\bigl(g(h^{-1}(4))\bigr)=f(g(16))=f(-1)=\boxed{16}.\]`,
  },
  {
    id: 30212, number: 212, division: "Theta", topic: "Geometry", difficulty: 4, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`A right triangle has one interior angle that is four times as large as another interior angle. Find the largest possible value, in degrees, of the smallest interior angle of such a triangle.`,
    choices: [String.raw`\(15^\circ\)`, String.raw`\(16^\circ\)`, String.raw`\(18^\circ\)`, String.raw`\(20^\circ\)`, "NOTA"], answer: "E",
    solution: String.raw`Call the two angles mentioned in the problem \(x\) and \(4x\). The angle \(4x\) is either the larger acute angle or the right angle. In the first scenario, \(4x+x+90^\circ=180^\circ\), so \(x=18^\circ\), which is the smallest interior angle. In the second scenario, \(4x=90^\circ\), so \(x=22.5^\circ\), which is the smallest interior angle. Therefore, the largest possible smallest interior angle is \(22.5^\circ\), so the answer is \(\boxed{\text{NOTA}}\).
The two possible angle triples in increasing order are \((18^\circ,72^\circ,90^\circ)\) and \((22.5^\circ,67.5^\circ,90^\circ)\). Listing the third angle confirms that \(22.5^\circ\) really is the smallest in the second triangle. The wording allows the right angle to participate in the ratio.`,
  },
  {
    id: 30213, number: 213, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`Solve for \(x\): \(x+x+\cdots+x=1369\), where \(x\) copies of \(x\) are being summed on the left side of the equation.`,
    choices: ["31", "33", "37", "39", "NOTA"], answer: "C",
    solution: String.raw`This equation is \(x^2=1369\), and since \(x\) is being used as a quantity number, \(x\ge0\). Therefore, \(\boxed{x=37}\).
For example, \(x=3\) would mean \(3+3+3=3\cdot3\), so the same variable really does play both roles. To check the square root mentally, \((40-3)^2=1600-240+9=1369\).`,
  },
  {
    id: 30214, number: 214, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`Take a complex number with positive imaginary part, and consider four new complex numbers: the original number added to itself, the original number subtracted from itself, the original number multiplied by itself, and the original number divided by itself. When the four new complex numbers are added together, the result is \(-4\). What was the original complex number?`,
    choices: [String.raw`\(2i\)`, String.raw`\(1+2i\)`, String.raw`\(-1+2i\)`, String.raw`\(1+i\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(x\) be the original complex number; the four new complex numbers would then be \(x+x=2x\), \(x-x=0\), \(x\cdot x=x^2\), and \(x/x=1\). Thus
\[-4=2x+0+x^2+1=(x+1)^2,\]
so \(x+1=2i\) since the imaginary part was positive. Therefore, \(\boxed{x=-1+2i}\).
The condition on the imaginary part does two jobs. It ensures \(x\ne0\), making \(x/x\) valid, and it selects one of the two square roots of \(-4\). Adding a real number leaves the imaginary part unchanged, so \(x+1\) must be \(2i\) rather than \(-2i\).`,
  },
  {
    id: 30215, number: 215, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`\(ABCD\) is a square, \(E\) is the midpoint of side \(BC\), and \(F\) is the intersection of line segment \(DE\) and diagonal \(AC\). Find the ratio of the area enclosed by triangle \(CEF\) to that of quadrilateral \(ABEF\).`,
    choices: ["2:9", "1:6", "2:11", "1:5", "NOTA"], answer: "D",
    solution: String.raw`Let \(A,B,C,D\) be at \((0,2),(2,2),(2,0),(0,0)\), respectively; this puts \(E\) at \((2,1)\), and line segment \(DE\) has equation \(y=\frac12x\). Diagonal \(AC\) has equation \(y=2-x\), so for \(F\), \(\frac12x=2-x\Longrightarrow x=\frac43\Longrightarrow y=\frac23\). The area enclosed by triangle \(CEF\) is \(\frac13\), and the area enclosed by quadrilateral \(ABEF\) is \(\frac53\), so the ratio of those areas is \(\frac13:\frac53=\boxed{1:5}\).
For the area calculation use the vertical base \(CE=1\). The perpendicular distance from \(F\) to the line \(x=2\) is \(2-4/3=2/3\), giving \([CEF]=\frac12(1)(2/3)=1/3\). The diagonal cuts the square into two triangles of area \(2\) each. Removing \(CEF\) from \(ABC\) leaves \(ABEF\) with area \(2-1/3=5/3\).`,
  },
  {
    id: 30216, number: 216, division: "Theta", topic: "Geometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`A right triangle has legs with lengths 476 and 765. Find the length of the triangle's hypotenuse.`,
    choices: ["881", "899", "901", "919", "NOTA"], answer: "C",
    solution: String.raw`\(476=28\cdot17\) and \(765=45\cdot17\), and since \(28\text{-}45\text{-}53\) is a primitive Pythagorean triple, the hypotenuse has length \(53\cdot17=\boxed{901}\).
You can find the smaller triple without memorizing it. After removing the common factor \(17\), the Pythagorean theorem gives \(28^2+45^2=784+2025=2809\). Compare this with \((50+3)^2=2500+300+9=2809\). Scaling the two legs back by \(17\) scales the hypotenuse by the same factor.`,
  },
  {
    id: 30217, number: 217, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Asymptotes"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`Find the non-linear asymptote of the function \(y=\frac{x^4}{(x+1)(x-2)}\).`,
    choices: [String.raw`\(y=x^2+x+3\)`, String.raw`\(y=x^2-x+3\)`, String.raw`\(y=x^2+x-3\)`, String.raw`\(y=x^2-x-3\)`, "NOTA"], answer: "A",
    solution: String.raw`Expand the denominator to \(x^2-x-2\). The leading term of the quotient is \(x^2\). Subtracting \(x^2(x^2-x-2)\) leaves \(x^3+2x^2\), then subtracting \(x(x^2-x-2)\) leaves \(3x^2+2x\). One more subtraction gives \[\frac{x^4}{(x+1)(x-2)}=x^2+x+3+\frac{5x+6}{x^2-x-2}.\] The last fraction tends to zero as \(x\) tends to either infinity because the denominator has higher degree than the numerator. The vertical gap between the graph and the parabola therefore approaches zero, making the asymptote \(\boxed{y=x^2+x+3}\).`,
  },
  {
    id: 30218, number: 218, division: "Theta", topic: "Derivatives", difficulty: 1, methods: ["Power Rule"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`A significant topic in calculus is that of derivatives of functions. One important result in the study of derivatives is that if \(f(x)=x^n\), where \(n\) is a real number, then the derivative \(f'(x)\) of this function is given by \(f'(x)=n\cdot x^{n-1}\). If \(f(x)=x^4\), find the value of \(f'(-2)\).`,
    choices: ["16", "64", "-16", "-64", "NOTA"], answer: "E",
    solution: String.raw`Apply the power rule before replacing \(x\) with \(-2\). The original exponent becomes the multiplier, and decreasing the exponent by one gives \(4-1=3\). This odd exponent means the derivative is negative at a negative input even though \(x^4\) itself is positive there.
\[f'(x)=4x^3\Longrightarrow f'(-2)=4(-2)^3=-32.\]
Thus the answer is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30219, number: 219, division: "Theta", topic: "Derivatives", difficulty: 3, methods: ["Power Rule"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`A significant topic in calculus is that of derivatives of functions. One important result in the study of derivatives is that if \(f(x)=x^n\), where \(n\) is a real number, then the derivative \(f'(x)\) of this function is given by \(f'(x)=n\cdot x^{n-1}\). If \(g(x)=\frac{1}{x\sqrt[3]{x}}\), find the value of \(g'(-8)\).`,
    choices: [String.raw`\(\frac38\)`, String.raw`\(-\frac38\)`, String.raw`\(\frac1{96}\)`, String.raw`\(-\frac1{96}\)`, "NOTA"], answer: "C",
    solution: String.raw`\[\begin{aligned}
&g(x)=x^{-4/3}\Longrightarrow g'(x)=-\frac43x^{-7/3}\\
&\Longrightarrow g'(-8)=-\frac43(-8)^{-7/3}=\frac1{96}.
\end{aligned}\]
The denominator has exponent \(1+1/3=4/3\), which becomes negative when moved upstairs. For the final evaluation take the cube root first. Since \(\sqrt[3]{-8}=-2\), we have \((-8)^{-7/3}=1/(-2)^7=-1/128\). Multiplying by \(-4/3\) gives a positive result.`,
  },
  {
    id: 30220, number: 220, division: "Theta", topic: "Sequences", difficulty: 3, methods: ["Recursion"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`A sequence of integers is defined by the rule that any term in the sequence is the sum of the two immediate preceding terms, similarly to how the Fibonacci sequence is defined. The 532nd term in this sequence is 10, and the 537th term in this sequence is 15. Find the least possible absolute value of a term in this sequence.`,
    choices: ["0", "1", "3", "4", "NOTA"], answer: "C",
    solution: String.raw`Call the 533rd term of the sequence \(a\). Then the 534th through 537th terms are \(10+a\), \(10+2a\), \(20+3a\), and \(30+5a\), respectively. Therefore, \(30+5a=15\Longrightarrow a=-3\), which makes the sequence \(\ldots,10,-3,7,4,11,15,\ldots\). Going forward in the sequence, terms are all positive and continue to get larger. Going backward, terms alternate between positive and negative, and their magnitudes continue to get larger. Therefore, the least possible absolute value is \(\boxed3\).
To justify the backward pattern, reverse the recurrence as \(u_{n-1}=u_{n+1}-u_n\). The terms immediately before \(10\) are \(-3-10=-13\), then \(10-(-13)=23\). Whenever the two known terms have opposite signs, this subtraction adds their magnitudes and flips the sign relative to \(u_n\). That keeps every earlier magnitude above \(3\).`,
  },
  {
    id: 30221, number: 221, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`Two integers \(a\) and \(b\) satisfy the condition \(ab=6a+8b\). How many such ordered pairs \((a,b)\) of integers exist?`,
    choices: ["16", "20", "28", "32", "NOTA"], answer: "B",
    solution: String.raw`\[\begin{aligned}&ab=6a+8b\\&\Longrightarrow ab-6a-8b+48=48\\&\Longrightarrow(a-8)(b-6)=48.\end{aligned}\]
Since \(48=2^4\cdot3\), there are \((4+1)(1+1)=10\) ordered pairs of positive factors. Both factors can be negative as well, so there are \(\boxed{20}\) ordered pairs of integers \((a,b)\).
Choosing a signed divisor \(d\) of \(48\) completely determines \((a,b)=(8+d,6+48/d)\). For instance, \(d=1\) and \(d=48\) already count both orders of the factors. Multiplying by another factor of two for order would count each pair twice.`,
  },
  {
    id: 30222, number: 222, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`Two integers \(a\) and \(b\) satisfy the condition \(ab=6a+8b\). Among these ordered pairs, what is the least possible product \(ab\)?`,
    choices: ["-294", "-200", "-108", "-64", "NOTA"], answer: "A",
    solution: String.raw`Since \((a-8)(b-6)=48\), a negative product \(ab\) requires one of \(a\) and \(b\) to be positive and the other negative. Checking the negative factor pairs of 48 gives the possible products
\[\begin{aligned}
&-294,-108,-50,-24,\\
&-4,0,-8,-24,-64,-200.
\end{aligned}\]
The least possible product is \(\boxed{-294}\).
To generate the list, write \(a-8=-d\) and \(b-6=-48/d\) for a positive divisor \(d\) of \(48\). Then \(ab=(8-d)(6-48/d)\). For example, \(d=1\) gives \((a,b)=(7,-42)\) and \(d=48\) gives \((-40,5)\). Positive shifted factors would give \(a>8\) and \(b>6\), so they cannot improve on a negative product.`,
  },
  {
    id: 30223, number: 223, division: "Theta", topic: "Logs and Exponents", difficulty: 5, methods: ["Change of Base"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`The function \(y=a\cdot x^b\), where \(a\) and \(b\) are real numbers, passes through the points \((6,5)\) and \((18,25)\). If \(\log_5a=\log_3c\), find the value of \(c\).`,
    choices: [String.raw`\(\frac52\)`, String.raw`\(\frac25\)`, "2", String.raw`\(\frac12\)`, "NOTA"], answer: "D",
    solution: String.raw`The two points give \(25=a(18)^b\) and \(5=a(6)^b\). Dividing yields \(5=3^b\), so \(b=\log_3 5\). Then
\[\log_5a=\log_5\left(\frac5{6^b}\right)=1-\log_3 6=\log_3\left(\frac12\right).\]
Therefore, \(\log_3c=\log_3\left(\frac12\right)\), and \(\boxed{c=\frac12}\).
The logarithm simplification uses a cancellation of bases. In detail, \[b\log_5 6=(\log_3 5)(\log_5 6)=\frac{\ln5}{\ln3}\frac{\ln6}{\ln5}=\log_3 6.\] Now \(1\) is \(\log_3 3\), so subtracting \(\log_3 6\) divides \(3\) by \(6\) inside a single logarithm.`,
  },
  {
    id: 30224, number: 224, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms", "Rational Root Theorem"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`Find the sum of the solutions to the equation \(\log_x(6x^2-3x-10)=3\).`,
    choices: ["6", "7", "8", "10", "NOTA"], answer: "B",
    solution: String.raw`The exponential form of this equation is
\[\begin{aligned}&x^3=6x^2-3x-10\\&\Longrightarrow x^3-6x^2+3x+10\\&=(x-5)(x-2)(x+1)=0.\end{aligned}\]
The logarithm's base must be positive and cannot equal 1, so only 2 and 5 are solutions. Their sum is \(\boxed7\).
To find the factors, try the small divisors of the constant \(10\). Substituting \(2\) gives \(8-24+6+10=0\), so division by \(x-2\) leaves \(x^2-4x-5=(x-5)(x+1)\). For each positive candidate the logarithm's argument equals \(x^3>0\), so the argument condition is satisfied as well.`,
  },
  {
    id: 30225, number: 225, division: "Theta", topic: "Geometry", difficulty: 3, methods: ["Tangency"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`In this diagram, three congruent circles are all pairwise externally tangent to each other, and all three are contained within and tangent to a rectangle. The two lower circles are tangent to exactly two sides of the rectangle, and the upper circle is tangent to exactly one side of the rectangle. If the circles each have a radius of length \(\sqrt3-1\) inches, find the area, in square inches, enclosed by the rectangle.`,
    choices: [String.raw`\(6\sqrt3\)`, String.raw`\(8\sqrt3\)`, "6", "8", "NOTA"], answer: "D",
    solution: String.raw`Call the radius of any of the circles \(r\). The horizontal side length of the rectangle is \(4r\). The centers form an equilateral triangle of side \(2r\), whose altitude is \(r\sqrt3\), so the vertical side length of the rectangle is \((2+\sqrt3)r\). Thus its area is
\[4(2+\sqrt3)r^2=4(2+\sqrt3)(\sqrt3-1)^2=\boxed8.\]
The height includes one radius below the lower centers and one above the upper center. For the simplification, \(r^2=4-2\sqrt3=2(2-\sqrt3)\). This pairs with \(2+\sqrt3\) in the height factor to give \((2-\sqrt3)(2+\sqrt3)=4-3=1\).`,
    illustration: {
      src: "/questions/theta-225-three-circles.svg",
      alt: "Three congruent pairwise tangent circles inside a rectangle, with two circles along the bottom and one centered above them touching the top.",
      width: 520,
      height: 470,
    },
  },
  {
    id: 30226, number: 226, division: "Theta", topic: "Analytic Geometry", difficulty: 3, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`Find the area of the region enclosed by the graphs of \(y=x\), \(y=-x\), and \(y=-6x-10\).`,
    choices: [String.raw`\(\frac{20}{7}\)`, String.raw`\(\frac{24}{7}\)`, String.raw`\(\frac{30}{7}\)`, String.raw`\(\frac{34}{7}\)`, "NOTA"], answer: "A",
    solution: String.raw`The lines \(y=x\) and \(y=-x\) meet at the origin and have slopes with product \(-1\), making them perpendicular. For the intersection of \(y=-x\) and the third line, solve \(-x=-6x-10\), giving \((-2,2)\). On \(y=x\), the equation is \(x=-6x-10\), giving \(\left(-\frac{10}{7},-\frac{10}{7}\right)\).
The two legs run from the origin to these points. Each has equal horizontal and vertical displacements in magnitude, so the lengths are \(2\sqrt2\) and \(10\sqrt2/7\). The area is \[\frac12(2\sqrt2)\left(\frac{10\sqrt2}{7}\right)=\boxed{\frac{20}{7}}.\]`,
  },
  {
    id: 30227, number: 227, division: "Theta", topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`Evaluate:
\[\begin{vmatrix}4&-2&1\\-5&-2&0\\0&3&5\end{vmatrix}.\]`,
    choices: ["5", "-5", "105", "-105", "NOTA"], answer: "D",
    solution: String.raw`Expand along the third column to take advantage of the zero. The first and third entries both have positive cofactor signs, so the two contributions are \[1\big((-5)(3)-(-2)(0)\big)+5\big(4(-2)-(-2)(-5)\big).\] The two smaller determinants are \(-15\) and \(-18\).
Expanding the determinant gives
\[(-40)+0+(-15)-0-0-50=\boxed{-105}.\]`,
  },
  {
    id: 30228, number: 228, division: "Theta", topic: "Algebra", difficulty: 3, methods: ["Absolute Value"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`Consider the equation \(\left|\left|\left|\left|x-1\right|-2\right|-3\right|-2\right|=1\). How many real numbers satisfy the equation?`,
    choices: ["8", "9", "15", "16", "NOTA"], answer: "B",
    solution: String.raw`Set \(u=|x-1|\), \(v=|u-2|\) and \(w=|v-3|\). All three are nonnegative. Now \(|w-2|=1\) gives \(w=1\) or \(3\). Thus \(v=3\pm1\) or \(3\pm3\), giving \(v\in\{0,2,4,6\}\).
Next take \(u=2\pm v\), discarding negative results and counting repeated values only once. This gives \(u\in\{0,2,4,6,8\}\). Each positive distance \(u\) gives two points \(x=1\pm u\), while distance zero gives only \(x=1\). There are \(\boxed{1+2(4)=9}\) solutions.`,
  },
  {
    id: 30229, number: 229, division: "Theta", topic: "Algebra", difficulty: 3, methods: ["Absolute Value"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`Consider the equation \(\left|\left|\left|\left|x-1\right|-2\right|-3\right|-2\right|=1\). Find the sum of the real solutions to the equation.`,
    choices: ["8", "9", "15", "16", "NOTA"], answer: "B",
    solution: String.raw`Every occurrence of \(x\) is inside \(|x-1|\), so solutions come in pairs centered at \(1\). To find the distances, let \(u=|x-1|\). Undoing the outer absolute value gives \(\bigl|\,|u-2|-3\bigr|\in\{1,3\}\), hence \(|u-2|\in\{0,2,4,6\}\). Taking only nonnegative \(u\) leaves \(0,2,4,6,8\). Each nonzero distance contributes \((1-u)+(1+u)=2\) to the sum, and the center contributes \(1\) once.
The solutions are \(1,-1,3,-3,5,-5,7,-7,9\). Their sum is \(\boxed9\).`,
  },
  {
    id: 30230, number: 230, division: "Theta", topic: "Polynomials", difficulty: 5, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`The polynomial \(3x^4-8x^3-5x^2+16x-5\) can be factored as \((ax^2+bx+c)(dx^2+ex+f)\), where \(a,b,c,d,e,\) and \(f\) are all integers, and \(a,d>0\). Additionally, both quadratic factors are irreducible over integers. Find the value of \(a+b+c+d+e+f\).`,
    choices: ["-2", "-1", "1", "2", "NOTA"], answer: "A",
    solution: String.raw`To find the factors, put the leading coefficients in the order \(3,1\). The constants must multiply to \(-5\). Trying \(-5,1\) gives \((3x^2+bx-5)(x^2+ex+1)\). Comparing the cubic and linear coefficients gives \(3e+b=-8\) and \(b-5e=16\). Subtraction yields \(8e=-24\), so \(e=-3\) and \(b=1\). The middle coefficient checks since \(3+be-5=-5\). The discriminants \(61\) and \(5\) are nonsquares, so the factors are irreducible and unique up to order with positive leading coefficients.
The factorization is
\[\begin{aligned}
&3x^4-8x^3-5x^2+16x-5\\
&=(3x^2+x-5)(x^2-3x+1).
\end{aligned}\]
Both factors are irreducible over the integers, and the requested sum is
\[3+1-5+1-3+1=\boxed{-2}.\]`,
  },
  {
    id: 30231, number: 231, division: "Theta", topic: "Applications of Integration", difficulty: 4, methods: ["Riemann Sums"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`In calculus, we sometimes use rectangles to estimate the area of a region. For example, if I wanted to estimate the area in the first quadrant bounded by the \(x\)- and \(y\)-axes and the graph of \(x^2+y^2=100\), I might create five non-overlapping rectangles whose bases, all of which have length 2 units, lie on the \(x\)-axis. The heights of these rectangles will extend from the \(x\)-axis to the graph of \(x^2+y^2=100\) as measured from the left endpoint of each of the rectangle's bases. Determine this approximation for the area of this region.`,
    choices: [String.raw`\(28+8\sqrt6+4\sqrt{21}\)`, String.raw`\(36+12\sqrt6+4\sqrt{21}\)`, String.raw`\(48+8\sqrt6+4\sqrt{21}\)`, String.raw`\(36+8\sqrt6+6\sqrt{21}\)`, "NOTA"], answer: "C",
    solution: String.raw`In the first quadrant the circle gives \(y=\sqrt{100-x^2}\). For example, the rectangle over \([2,4]\) uses \(x=2\) and has height \(\sqrt{96}=4\sqrt6\). Since the arc decreases as \(x\) increases, the left endpoint gives the greatest height in each interval, so this sum will overestimate the quarter-circle area.
The bases are \([0,2],[2,4],[4,6],[6,8],\) and \([8,10]\), so the left-endpoint heights are \(10,4\sqrt6,2\sqrt{21},8,\) and \(6\), respectively. Since each base has length 2, the approximation is
\[\begin{aligned}
&2(10+4\sqrt6+2\sqrt{21}+8+6)\\
&=\boxed{48+8\sqrt6+4\sqrt{21}}.
\end{aligned}\]`,
  },
  {
    id: 30232, number: 232, division: "Theta", topic: "Matrices", difficulty: 4, methods: ["Matrix Inverse", "Matrix Multiplication"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`Solve for matrix \(A\):
\[A\begin{bmatrix}5&1\\2&1\end{bmatrix}=\begin{bmatrix}7&-1\\9&3\end{bmatrix}.\]`,
    choices: [String.raw`\(\begin{bmatrix}-\frac23&-\frac43\\\frac{31}{3}&\frac{17}{3}\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-12&5\\-14&5\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-\frac{17}{3}&\frac{11}{3}\\-\frac23&-\frac43\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}\frac{17}{3}&-\frac{11}{3}\\\frac23&\frac43\end{bmatrix}\)`, "NOTA"], answer: "E",
    solution: String.raw`The inverse of \(\begin{bmatrix}5&1\\2&1\end{bmatrix}\) is \(\frac13\begin{bmatrix}1&-1\\-2&5\end{bmatrix}\). Thus
\[A=\begin{bmatrix}7&-1\\9&3\end{bmatrix}\frac13\begin{bmatrix}1&-1\\-2&5\end{bmatrix}=\begin{bmatrix}3&-4\\1&2\end{bmatrix}.\]
This is not among choices A through D, so the answer is \(\boxed{\text{NOTA}}\).
A row check also explains why the inverse belongs on the right. A row \((p,q)\) of \(A\) becomes \((5p+2q,p+q)\) in the product. Subtracting twice the second entry from the first gives \(3p\). For the top row this is \(7-2(-1)=9\) and for the bottom row it is \(9-2(3)=3\). Then \(p+q\) determines the other entry of each row.`,
  },
  {
    id: 30233, number: 233, division: "Theta", topic: "Conic Sections", difficulty: 4, methods: ["Eccentricity"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`A hyperbola has focal width (length of a latus rectum) 6 and eccentricity \(\frac74\). Find the distance between the two vertices of this hyperbola.`,
    choices: [String.raw`\(\frac{24}{13}\)`, String.raw`\(\frac{32}{13}\)`, String.raw`\(\frac{24}{11}\)`, String.raw`\(\frac{32}{11}\)`, "NOTA"], answer: "D",
    solution: String.raw`For a horizontal hyperbola \(x^2/a^2-y^2/b^2=1\), the vertices are \((\pm a,0)\) and the foci are \((\pm c,0)\). The chord through a focus perpendicular to the vertex axis lies on \(x=c\). Substitution gives \(y^2/b^2=c^2/a^2-1=b^2/a^2\), so its endpoints have heights \(\pm b^2/a\). This explains the factor of two in the focal width.
Using the notation common to conic sections, \(\frac{2b^2}{a}=6\), so \(b^2=3a\). Since the eccentricity is \(\frac74\), \(c^2=\frac{49}{16}a^2\). For a hyperbola, \(a^2+b^2=c^2\), so
\[a^2+3a=\frac{49}{16}a^2\Longrightarrow a=\frac{16}{11}.\]
Therefore, the distance between the vertices is \(2a=\boxed{\frac{32}{11}}\).`,
  },
  {
    id: 30234, number: 234, division: "Theta", topic: "Probability", difficulty: 5, methods: ["Conditional Probability"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`Suppose that two bags contain solid white and solid black marbles only. The first bag initially contains exactly 16 marbles: 10 white and 6 black. The second bag initially contains exactly 14 marbles: 5 white and 9 black. A marble is selected at random from the first bag and transferred to the second bag without looking to see what color it is; a marble is then drawn from the second bag. If the marble drawn from the second bag is white, what is the probability that the marble transferred from the first bag to the second bag was also white?`,
    choices: [String.raw`\(\frac{15}{23}\)`, String.raw`\(\frac{12}{19}\)`, String.raw`\(\frac6{11}\)`, String.raw`\(\frac23\)`, "NOTA"], answer: "D",
    solution: String.raw`The transferred marble is white with probability \(\frac58\) and black with probability \(\frac38\). The probability of then drawing white is \(\frac25\) after a white transfer and \(\frac13\) after a black transfer. Therefore, the requested conditional probability is
\[\frac{\frac58\cdot\frac25}{\frac58\cdot\frac25+\frac38\cdot\frac13}=\boxed{\frac23}.\]
You can see the conditioning by counting ordered draws. Label the marbles so there are \(16\cdot15\) equally likely outcomes. A white transfer gives \(10\cdot6=60\) ways to draw white, and a black transfer gives \(6\cdot5=30\). Knowing the second draw was white restricts the sample to these \(90\) outcomes, of which \(60\) began with white.`,
  },
  {
    id: 30235, number: 235, division: "Theta", topic: "Sequences", difficulty: 4, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`An arithmetic sequence has 519 as its 207th term and 471 as its 315th term. What is the term number of the term in this sequence that is closest to 0?`,
    choices: ["1375", "1442", "1502", "1598", "NOTA"], answer: "A",
    solution: String.raw`The common difference is
\[d=\frac{519-471}{207-315}=-\frac49,\]
so \(a_n=471-\frac49(n-315)=\frac{5499-4n}{9}\). Setting this equal to 0 gives \(n=1374.75\). The adjacent terms are \(a_{1374}=\frac13\) and \(a_{1375}=-\frac19\), so the closest term to 0 is the \(\boxed{1375\text{th}}\) term.
The term formula can be written \(a_n=-\frac49(n-1374.75)\). Thus the absolute value is exactly \(4/9\) times the distance of the index from \(1374.75\). This explains why checking the two neighboring integers suffices and why a slightly negative term can be closest to zero.`,
  },
  {
    id: 30236, number: 236, division: "Theta", topic: "Functions", difficulty: 4, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`There is a positive real solution to the equation \(x\lfloor x\rfloor=2026\) \(\left(x=45\frac1{45}\right)\) and a positive real solution to the equation \(x\lfloor x\rfloor=2025\) \((x=45)\), but there is no positive real solution to the equation \(x\lfloor x\rfloor=2024\). What is the greatest integer \(a\) less than 2025 for which \(x\lfloor x\rfloor=a\) has a positive real solution?`,
    choices: ["1964", "1979", "1996", "2005", "NOTA"], answer: "B",
    solution: String.raw`Let \(x=n+f\), where \(n\) is a positive integer and \(0\le f<1\). Then
\[x\lfloor x\rfloor=(n+f)n=n^2+fn,\]
which ranges from \(n^2\) through values strictly less than \(n^2+n\). For \(n=44\), every integer from 1936 through 1979 occurs, while \(n=45\) begins at 2025. Therefore, the greatest qualifying integer less than 2025 is \(\boxed{1979}\).
The endpoint \(44\cdot45=1980\) cannot be reached on the interval \(44\le x<45\) because at \(45\) the floor jumps. In contrast, \(x=44+43/44\) stays below \(45\) and gives \(44x=1936+43=1979\). Any smaller floor has an even smaller upper endpoint.`,
  },
  {
    id: 30237, number: 237, division: "Theta", topic: "Geometry", difficulty: 4, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`Let \(D_n\) equal the total number of diagonals of a regular \(n\)-gon, \(E_n\) be the number of degrees in one exterior angle of a regular \(n\)-gon, and \(I_n\) be the number of degrees in the sum of the interior angles of a regular \(n\)-gon. If \(\frac{D_mE_m}{I_m}=0.998\) and \(\frac{D_kE_k}{I_k}=0.999\), find the value of \(k-m\).`,
    choices: ["250", "500", "1000", "2000", "NOTA"], answer: "B",
    solution: String.raw`From each vertex there are \(n-3\) possible diagonal endpoints after excluding itself and its two neighbors. Dividing the total by two corrects for counting both endpoints. The exterior angles make one full turn, and drawing diagonals from one vertex splits the polygon into \(n-2\) triangles. These observations give all three formulas used below.
Since \(D_n=\frac{n(n-3)}2\), \(E_n=\frac{360}{n}\), and \(I_n=180(n-2)\),
\[\frac{D_nE_n}{I_n}=\frac{n-3}{n-2}=1-\frac1{n-2}.\]
Thus \(1-\frac1{m-2}=\frac{499}{500}\) gives \(m=502\), and \(1-\frac1{k-2}=\frac{999}{1000}\) gives \(k=1002\). Therefore, \(k-m=\boxed{500}\).`,
  },
  {
    id: 30238, number: 238, division: "Theta", topic: "Geometry", difficulty: 5, methods: ["Point-to-Line Distance Formula"],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`A right triangle has sides of length 5, 12, and 13. A point \(P\) is located in the region bounded by the triangle such that the distances from \(P\) to all three sides of the triangle are at least 1. Find the minimum value of the sum of those three distances.`,
    choices: [String.raw`\(\frac{43}{13}\)`, "3", String.raw`\(\frac{69}{13}\)`, "6", "NOTA"], answer: "C",
    solution: String.raw`Place the vertices at \((0,0),(0,5),\) and \((12,0)\), so the hypotenuse is \(5x+12y=60\). If \((a,b)\) is an eligible point, then \(a,b\ge1\), and its distance sum is
\[a+b+\frac{60-5a-12b}{13}=\frac{60+8a+b}{13}.\]
This is minimized at \(a=b=1\), which is feasible, and the minimum is \(\boxed{\frac{69}{13}}\).
The numerator \(60-5a-12b\) is nonnegative on the triangle, and the normal vector \((5,12)\) has length \(13\), explaining the distance formula. At \((1,1)\) the third distance is \((60-5-12)/13=43/13>1\). Increasing either coordinate from there increases the sum because both coefficients in \(60+8a+b\) are positive.`,
  },
  {
    id: 30239, number: 239, division: "Theta", topic: "Functions", difficulty: 5, methods: [],
    source: { competition: "2025 FAMAT State Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`Find the area of the region in the first quadrant enclosed by the graphs of \(y=\lfloor11-x\rfloor\), \(x=\lfloor11-y\rfloor\), the \(x\)-axis, the \(y\)-axis, and the set \(\{(x,y)\mid x\text{ and }y\text{ are positive integers with }x+y=10\}\).`,
    choices: ["55", "60", "66", "70", "NOTA"], answer: "A",
    solution: String.raw`The first equation gives the horizontal portions of the staircase, the second gives the vertical portions, and the listed integer points fill the remaining holes. Working from left to right, the region consists of strips with areas
\[10+9+8+7+6+5+4+3+2+1=\boxed{55}.\]
For \(0<x<1\), the number \(11-x\) lies strictly between \(10\) and \(11\), so the height is \(10\). More generally, for \(j<x<j+1\) the height is \(10-j\). Each strip has width \(1\) and the isolated boundary points do not change its area, giving \(10(10+1)/2\).`,
  },
  // FAMAT State Convention 2024, Theta Individual.
  {
    id: 30240, number: 240, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Heron's Formula"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`The diagonals of a parallelogram are 20 and 16 units long and one side of the parallelogram is 12 units. Find the area of the parallelogram.`,
    choices: [String.raw`\(60\sqrt3\)`, String.raw`\(60\sqrt5\)`, String.raw`\(60\sqrt7\)`, "Not enough information", "NOTA"], answer: "C",
    solution: String.raw`The diagonals bisect each other, so the triangle formed by their intersection and the endpoints of the known side has sides \(20/2=10\), \(16/2=8\), and \(12\). Its semiperimeter is \(15\), and Heron's formula gives \[\begin{aligned}
&\sqrt{15(15-10)(15-8)(15-12)}\\
&=\sqrt{15\cdot5\cdot7\cdot3}=15\sqrt7.
\end{aligned}\] Each diagonal halves the parallelogram's area, and the other diagonal splits each half into two triangles with equal bases and a shared altitude. Thus all four small triangles have equal area even if their third side lengths differ. The area is \(4(15\sqrt7)=\boxed{60\sqrt7}\).`,
  },
  {
    id: 30241, number: 241, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`Snow started counting the number of digits for the page number of his favorite book, “Math for beginners”. He counted 2025 digits. If the book begins on page 1 and ends on page \(R\), find \(R\).`,
    choices: ["612", "675", "711", "712", "NOTA"], answer: "C",
    solution: String.raw`Pages 1 through 9 use 9 digits, and pages 10 through 99 use \(2\cdot90=180\) digits. This leaves \(2025-189=1836\) digits, enough for \(1836\div3=612\) three-digit page numbers. Therefore, \(R=99+612=\boxed{711}\).
The \(612\) counts only pages with three-digit labels. The first is page \(100\), so the last is \(100+(612-1)\), with one subtracted because page \(100\) is already included. The result stays below \(1000\), confirming that no four-digit pages were needed.`,
  },
  {
    id: 30242, number: 242, division: "Theta", topic: "Simplification", difficulty: 4, methods: ["Absolute Value"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`Simplify: \(\sqrt{(5-2\sqrt7)^2}+\sqrt{(5+2\sqrt7)^2}\).`,
    choices: ["0", "10", String.raw`\(4\sqrt7\)`, String.raw`\(4\sqrt7+10\)`, "NOTA"], answer: "C",
    solution: String.raw`The principal square root is always nonnegative, so \(\sqrt{t^2}=|t|\). To determine the sign without estimating a radical, compare the squares of the two positive numbers. Since \((2\sqrt7)^2=28>25=5^2\), the first absolute value becomes \(2\sqrt7-5\) and the second becomes \(5+2\sqrt7\).
Since \(2\sqrt7>5\),
\[\begin{aligned}
&\sqrt{(5-2\sqrt7)^2}+\sqrt{(5+2\sqrt7)^2}\\
&=|5-2\sqrt7|+|5+2\sqrt7|=\boxed{4\sqrt7}.
\end{aligned}\]`,
  },
  {
    id: 30243, number: 243, division: "Theta", topic: "Number Theory", difficulty: 3, methods: ["Difference of Squares"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`How many of the prime numbers below are factors of \(3^{128}-2^{128}\)?
\[\text{I. }2\qquad\text{II. }5\qquad\text{III. }13\qquad\text{IV. }97\]`,
    choices: ["0", "1", "2", "3", "NOTA"], answer: "D",
    solution: String.raw`Repeatedly factor as a difference of squares:
\[3^{128}-2^{128}=(3^{64}-2^{64})(3^{64}+2^{64})=\cdots.\]
The resulting factors include \(3^4-2^4=65=5\cdot13\) and \(3^4+2^4=97\). The number is odd, so 2 is not a factor. Thus exactly \(\boxed3\) listed primes are factors.
The useful stopping point is exponent \(8\). Since \(128=8\cdot16\), the identity \(u-v\mid u^{16}-v^{16}\) with \(u=3^8\) and \(v=2^8\) ensures that \(3^8-2^8\) divides the original number. One further split gives \((81-16)(81+16)\), exhibiting all three odd primes at once.`,
  },
  {
    id: 30244, number: 244, division: "Theta", topic: "Geometry", difficulty: 3, methods: ["Angle Chasing"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`Right triangle \(WIG\) has a right angle at \(G\) and median \(\overline{GM}\) and altitude \(\overline{GU}\). If \(m\angle MGU=\frac12m\angle W\), \(m\angle W>m\angle I\), then the degree measure of \(\angle MGU\) is?`,
    choices: ["18", "30", "34", "36", "NOTA"], answer: "B",
    solution: String.raw`Let \(m\angle W=x\), so \(m\angle I=90^\circ-x\). The midpoint of the hypotenuse is equidistant from the three vertices, so \(GM=WM\) and \(m\angle WGM=x\). Also, triangle \(WGU\) is right at \(U\), so \(m\angle WGU=90^\circ-x\). Therefore,
\[m\angle MGU=x-(90^\circ-x)=2x-90^\circ.\]
The given condition yields \(2x-90^\circ=\frac{x}{2}\), so \(x=60^\circ\) and \(m\angle MGU=\boxed{30^\circ}\).
Both angles at \(G\) are measured from the same ray \(GW\). The condition \(x>90^\circ-x\) places \(GU\) between \(GW\) and \(GM\), so the angle between the two rays is obtained by subtracting in that order. Without the inequality one would have to use \(|2x-90^\circ|\).`,
  },
  {
    id: 30245, number: 245, division: "Theta", topic: "Inequalities", difficulty: 4, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`How many integers between -10 and 10 inclusive satisfy the inequality \(\frac1{k-1}+\frac{k}{k+2}\le\frac32\)?`,
    choices: ["16", "17", "18", "19", "NOTA"], answer: "B",
    solution: String.raw`Combining terms gives
\[\frac1{k-1}+\frac{k}{k+2}-\frac32
=-\frac{(k+5)(k-2)}{2(k-1)(k+2)}\le0.\]
A sign chart gives \(( -\infty,-5]\cup(-2,1)\cup[2,\infty)\). Intersecting with the integers from -10 through 10 gives \(6+2+9=\boxed{17}\).
To build the sign chart, start to the right of \(2\), where each linear factor is positive and the leading minus sign makes the expression negative. Crossing any of \(2,1,-2,-5\) changes the sign because each factor occurs once. Include the zeros \(-5,2\) but exclude the undefined values \(-2,1\). Only \(-1\) and \(0\) lie in the middle interval.`,
  },
  {
    id: 30246, number: 246, division: "Theta", topic: "Functions", difficulty: 4, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`Find the greatest integer \(x\) such that \(\left\lfloor\sqrt{\left\lfloor\sqrt{\left\lfloor\sqrt{x}\right\rfloor}\right\rfloor}\right\rfloor=2\). Here, \(\lfloor\ \rfloor\) denotes the greatest integer less than or equal to its argument. What is the sum of the digits of \(x\)?`,
    choices: ["13", "17", "18", "19", "NOTA"], answer: "B",
    solution: String.raw`Working outward from \(2\le\sqrt{\lfloor\sqrt{\lfloor\sqrt{x}\rfloor}\rfloor}<3\) gives
\[\begin{aligned}
&4\le\lfloor\sqrt{\lfloor\sqrt{x}\rfloor}\rfloor\le8,\\
&\quad16\le\lfloor\sqrt{x}\rfloor\le80,
\quad256\le x<6561.
\end{aligned}\]
Thus the greatest integer is 6560, whose digits sum to \(\boxed{17}\).
For a nonnegative integer \(t\), the largest input giving \(\lfloor\sqrt t\rfloor=m\) is \((m+1)^2-1\), just before the next perfect square. Starting at the required output \(2\) and using this rule three times gives \(3^2-1=8\), then \(9^2-1=80\), then \(81^2-1=6560\). Increasing the last input by one would produce \(81\), then \(9\), then \(3\).`,
  },
  {
    id: 30247, number: 247, division: "Theta", topic: "Geometric Series", difficulty: 2, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`Mr. Wiggins needs \(\$40.95\) to buy a new 3-volume set of romance novels. He puts a penny in his piggy bank on day 1, 2 cents in on day 2, 4 cents in on day 3, 8 cents in on day 4, and he continues this doubling pattern until he has enough money. On what day will it be when he has exactly enough money to purchase this 3-volume set?`,
    choices: ["10", "11", "12", "13", "NOTA"], answer: "C",
    solution: String.raw`In cents, the total after \(n\) days is
\[1+2+\cdots+2^{n-1}=2^n-1.\]
Since \(4095=2^{12}-1\), he has exactly enough money on day \(\boxed{12}\).
To derive the total, call the sum \(S\). Doubling it gives \(2S=2+4+\cdots+2^n\). Subtracting \(S\) cancels every power except the new last term and the original first term, leaving \(S=2^n-1\). Thus the day number is the exponent in \(4095+1=4096\), even though the deposit on that day is only \(2^{11}\) cents.`,
  },
  {
    id: 30248, number: 248, division: "Theta", topic: "Binomial Expansion", difficulty: 3, methods: ["Binomial Theorem"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`Find the coefficient of the 4th term of the binomial expansion of \(\left(2x-\frac12\right)^n\) when terms are written in order of decreasing power of \(x\) if it is known the middle term is the 6th term.`,
    choices: ["-1920", "-252", String.raw`\(-\frac{15}{2}\)`, "840", "NOTA"], answer: "A",
    solution: String.raw`If the 6th term is the middle term, the expansion has 11 terms, so \(n=10\). The 4th term has coefficient
\[\binom{10}{3}2^7\left(-\frac12\right)^3=\boxed{-1920}.\]
The leading term uses the constant zero times. Each step to the next term replaces one \(2x\) by \(-1/2\), so the fourth term uses three constants and seven copies of \(2x\). There are \(\binom{10}{3}=120\) ways to choose those three positions. The numerical factor in each is \(2^7(-1/2)^3=-16\).`,
  },
  {
    id: 30249, number: 249, division: "Theta", topic: "Analytic Geometry", difficulty: 3, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`Find an equation of a line perpendicular to \(5x-y=1\) and is such that the area of the triangle formed by the line, the \(x\)-axis and the \(y\)-axis is equal to 5.`,
    choices: [String.raw`\(x-5y=10\)`, String.raw`\(5x-y=10\)`, String.raw`\(x+5y=10\)`, String.raw`\(5x+y=10\)`, "NOTA"], answer: "E",
    solution: String.raw`A perpendicular line must have slope \(-\frac15\), so among choices A through D only \(x+5y=10\) has the correct slope. Its intercepts are 10 and 2, which form a triangle of area \(\frac12(10)(2)=10\), not 5. Therefore, the answer is \(\boxed{\text{NOTA}}\).
To find both actual lines, write \(x+5y=c\). The intercepts are \(c\) and \(c/5\), so the triangle's area is \(\frac12|c|\cdot|c/5|=c^2/10\). Equating this to \(5\) gives \(c=\pm5\sqrt2\). The two signs place the triangles in opposite quadrants.`,
  },
  {
    id: 30250, number: 250, division: "Theta", topic: "Logs and Exponents", difficulty: 4, methods: ["Logarithms"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`Find the sum of the solutions to \(\log_{x+1}(9x^2+22x-83)=3\).`,
    choices: ["3", "6", "7", "10", "NOTA"], answer: "D",
    solution: String.raw`Writing the equation in exponential form gives
\[\begin{aligned}&(x+1)^3=9x^2+22x-83,
\\&\quad x^3-6x^2-19x+84\\&=(x-3)(x-7)(x+4)=0.\end{aligned}\]
The value \(x=-4\) is extraneous because it gives a negative logarithm base. The valid solutions are 3 and 7, whose sum is \(\boxed{10}\).
To factor the cubic, testing \(x=3\) gives \(27-54-57+84=0\). Dividing by \(x-3\) leaves \(x^2-3x-28=(x-7)(x+4)\). The allowed bases satisfy \(x+1>0\) and \(x+1\ne1\). For any root meeting those conditions the argument is automatically positive because it equals \((x+1)^3\).`,
  },
  {
    id: 30251, number: 251, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`In right triangle \(ROB\), with right angle at \(R\), \(RB=3\) and \(RO=4\), point \(S\) is on \(\overline{OB}\) so that triangles \(RBS\) and \(ROS\) have equal perimeters. What is the area of triangle \(SOR\)?`,
    choices: ["1.5", "2", "2.4", "2.5", "NOTA"], answer: "C",
    solution: String.raw`Since \(OB=5\), equal perimeters give \(3+BS=4+OS\), while \(BS+OS=5\). Hence \(BS=3\) and \(OS=2\). Triangles \(ROB\) and \(ROS\) share the altitude from \(R\), so their areas are in the ratio \(OB:OS=5:2\). Since \([ROB]=6\),
\[[ROS]=\frac25\cdot6=\boxed{2.4}.\]
The common side \(RS\) cancels when the perimeters are equated. Since \(RO\) is one unit longer than \(RB\), \(OS\) must be one unit shorter than \(BS\). For a numerical area check, the altitude from \(R\) to \(OB\) is \(2[ROB]/OB=12/5\). Using \(OS=2\) as the base gives \(\frac12(2)(12/5)=12/5\).`,
  },
  {
    id: 30252, number: 252, division: "Theta", topic: "Functions", difficulty: 3, methods: ["Removable Discontinuity"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`Given \(f(x)=\frac{x^3-2x^2+cx+d}{(x+1)(x-3)}\), where \(c\) and \(d\) are real numbers. If we know that \(f(x)\) has no vertical asymptotes, what is the value of \(f(1)\)?`,
    choices: ["-4", "-1", "1", "3", "NOTA"], answer: "C",
    solution: String.raw`To avoid vertical asymptotes, the numerator must be zero at \(x=3\) and \(x=-1\). These conditions give \(c=-3\) and \(d=0\). Thus
\[f(x)=\frac{x(x-3)(x+1)}{(x+1)(x-3)}=x\]
where defined, and \(f(1)=\boxed1\).
One can determine the quotient directly. Both simple denominator factors must cancel, so the monic cubic is \((x^2-2x-3)(x+t)\) for some constant \(t\). Comparing \(x^2\) coefficients gives \(t-2=-2\), hence \(t=0\). The resulting line has holes at \(-1\) and \(3\), neither of which affects evaluation at \(1\).`,
  },
  {
    id: 30253, number: 253, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Pick's Theorem"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`Find the number of integral coordinates in the interior of the triangle with vertices \((0,0)\), \((0,17)\), and \((17,0)\).`,
    choices: ["120", "136", "153", "171", "NOTA"], answer: "A",
    solution: String.raw`The area is \(\frac12(17)(17)=\frac{289}{2}\), and the boundary contains \(17+17+17=51\) lattice intervals. By Pick's theorem,
\[I=\frac{289}{2}-\frac{51}{2}+1=\boxed{120}.\]
A direct count uses \(x>0\), \(y>0\) and \(x+y<17\) to exclude all three edges. At \(x=1\), the possible integers \(y\) run from \(1\) through \(15\). Each step to the right removes one possibility, ending at \(x=15\) with only \(y=1\). The count is \(15+14+\cdots+1=15\cdot16/2=120\).`,
  },
  {
    id: 30254, number: 254, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`What is the largest integer \(k\) for which \(5^k\) is a factor of \(98!+99!+100!\)?`,
    choices: ["23", "24", "25", "26", "NOTA"], answer: "D",
    solution: String.raw`\[\begin{aligned}
&98!+99!+100!\\
&=98!(1+99+9900)=98!\cdot10{,}000.
\end{aligned}\]
The exponent of 5 in \(98!\) is \(\lfloor98/5\rfloor+\lfloor98/25\rfloor=19+3=22\), and \(10{,}000\) contributes four more factors of 5. Therefore, \(k=\boxed{26}\).
The first count includes all multiples of \(5\) from \(5\) to \(95\) once. The multiples \(25,50,75\) each carry a second factor of \(5\), and none reaches \(125=5^3\). Factoring out \(98!\) before counting matters because the sum of the remaining multipliers, \(10000=2^4\cdot5^4\), supplies additional factors.`,
  },
  {
    id: 30255, number: 255, division: "Theta", topic: "Geometry", difficulty: 5, methods: ["Angle Bisector Theorem", "Pythagorean Theorem"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`Circle \(K\) has diameter \(\overline{JW}\), \(Z\) lies on the circle and \(U\) is on \(\overline{JW}\) such that \(\overline{ZU}\) bisects \(\angle JZW\). If \(JK=13\), \(ZW=10\), and \(KU=\frac ab\), where \(a\) and \(b\) are relatively prime, what is \(a+b\)?`,
    choices: ["13", "18", "54", "108", "NOTA"], answer: "D",
    solution: String.raw`Since \(JK=13\), the diameter \(JW=26\). By Thales' theorem and the Pythagorean theorem, \(JZ=24\). Let \(KU=x\), so \(JU=13+x\) and \(UW=13-x\). The angle bisector theorem gives
\[\frac{10}{13-x}=\frac{24}{13+x},\]
so \(x=\frac{91}{17}\). Therefore, \(a+b=91+17=\boxed{108}\).
To determine which side of \(K\) contains \(U\), the angle bisector gives \(JU/UW=JZ/ZW=24/10\). Thus \(JU>UW\), placing \(U\) closer to \(W\). Dividing the diameter in the ratio \(12\) to \(5\) gives \(UW=26(5/17)=130/17\), so \(KU=13-130/17=91/17\).`,
  },
  {
    id: 30256, number: 256, division: "Theta", topic: "Algebra", difficulty: 4, methods: ["Quadratic Formula"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`If \(a^2=ab+12b^2\) and \(a\) and \(b\) are non-zero real numbers, how many possible values exist for \(\frac ab\)?`,
    choices: ["1", "2", "4", "Infinitely many", "NOTA"], answer: "B",
    solution: String.raw`Dividing by \(b^2\) and setting \(t=\frac ab\) gives
\[t^2-t-12=(t-4)(t+3)=0.\]
Thus \(\frac ab\) can equal 4 or -3, for \(\boxed2\) possible values.
Each root corresponds to an actual pair, since one may take \(b=1\) and choose \(a=4\) or \(a=-3\). Scaling either pair by any nonzero number preserves the equation because every term has degree two. This creates infinitely many pairs but leaves their two ratios unchanged.`,
  },
  {
    id: 30257, number: 257, division: "Theta", topic: "Rate of Change", difficulty: 2, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`Wiggie the pool man needs to empty a dirty pool for cleaning. He turned on pump one and after 3 hours he turned on a second pump and the pool was emptied in 8 more hours. The first pump could have done the job alone in 20 hours. How many hours would it take for the second pump to empty the pool working alone?`,
    choices: [String.raw`\(\frac{40}{3}\)`, String.raw`\(\frac{124}{9}\)`, String.raw`\(\frac{52}{3}\)`, String.raw`\(\frac{160}{9}\)`, "NOTA"], answer: "D",
    solution: String.raw`Measure the work in whole pools. The first pump empties \(1/20\) of a pool per hour and keeps running during the eight hours the pumps work together, for \(3+8=11\) hours in total. If the second pump takes \(x\) hours alone, it contributes \(8/x\) of the pool.
Let the second pump's time be \(x\) hours. The work equation is
\[\frac{11}{20}+\frac8x=1.\]
Thus \(\frac8x=\frac9{20}\), so \(x=\boxed{\frac{160}{9}}\) hours.`,
  },
  {
    id: 30258, number: 258, division: "Theta", topic: "Geometry", difficulty: 4, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`A sphere is inscribed in a cube with a surface area of 24 square units. A second cube is then inscribed within the sphere. What is the surface area of the inner cube, in square units?`,
    choices: ["4", "8", "12", "16", "NOTA"], answer: "B",
    solution: String.raw`The outer cube has side length 2, so the sphere has diameter 2. If the inner cube has side length \(L\), its space diagonal is the sphere's diameter:
\[L\sqrt3=2\Longrightarrow L^2=\frac43.\]
Its surface area is \(6L^2=\boxed8\).
For the outer cube each face has area \(24/6=4\). Its opposite faces are therefore \(2\) units apart. For the inner cube, opposite vertices lie at opposite ends of a diameter. A face diagonal has squared length \(2L^2\), and using the third dimension gives squared space diagonal \(2L^2+L^2=3L^2\).`,
  },
  {
    id: 30259, number: 259, division: "Theta", topic: "Probability", difficulty: 3, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`Three fair six-sided dice are rolled. The probability that the sum of the 3 numbers is 9 is \(\frac{L}{216}\). What does \(L\) equal?`,
    choices: ["25", "26", "27", "28", "NOTA"], answer: "A",
    solution: String.raw`The number of positive integer solutions to \(a+b+c=9\) is \(\binom82=28\). Three of these have one variable equal to 7 or more and are invalid for a die. Hence \(L=28-3=\boxed{25}\).
Think of nine marks in a row with eight gaps. Choosing two gaps for dividers splits the marks into three positive counts in die order. If one count reaches \(7\), the other two must each be \(1\), since the total is \(9\). Hence the only forbidden outcomes are the three placements of the \(7\) in \((7,1,1)\).`,
  },
  {
    id: 30260, number: 260, division: "Theta", topic: "Number Theory", difficulty: 4, methods: ["Completing the Square"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`How many ordered pairs of positive integers \((J,W)\) satisfy \(J^2+W^2-8J+4W-5=0\)?`,
    choices: ["3", "4", "12", "16", "NOTA"], answer: "B",
    solution: String.raw`Completing the square gives
\[(J-4)^2+(W+2)^2=25.\]
The positive integer solutions are \((4,3),(1,2),(7,2),\) and \((8,1)\), so there are \(\boxed4\) ordered pairs.
Since \(W\ge1\), the integer \(W+2\) must be at least \(3\), and its square cannot exceed \(25\). Trying \(3,4,5\) leaves \((J-4)^2=16,9,0\) respectively. The first gives \(J=0\) or \(8\), with zero excluded. The second gives \(1\) or \(7\) and the last gives just \(4\).`,
  },
  {
    id: 30261, number: 261, division: "Theta", topic: "Complex Numbers", difficulty: 4, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`In the complex plane, a square is centered at the origin with a diagonal of length 6. The sides of the square are parallel to the coordinate axes with vertices \(z_1,z_2,z_3\) and \(z_4\). What does \(z_1z_2z_3z_4\) equal?`,
    choices: ["-324", "20.25", "81", "324", "NOTA"], answer: "C",
    solution: String.raw`Each vertex is distance 3 from the origin, and the four arguments sum to a multiple of \(2\pi\). Therefore,
\[z_1z_2z_3z_4=3^4=\boxed{81}.\]
A way to avoid angles is to pair each upper vertex with its reflection across the real axis. These are complex conjugates, and \(z\overline z=|z|^2=3^2=9\) for each pair. The two pairs therefore contribute \(9\cdot9\).`,
  },
  {
    id: 30262, number: 262, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`How many positive integers less than 100 can be represented as the product of exactly 3 different primes?`,
    choices: ["1", "3", "4", "8", "NOTA"], answer: "E",
    solution: String.raw`Order the three primes as \(p<q<r\) to count each product once. If \(p\ge3\), the smallest product is \(3\cdot5\cdot7=105\), so \(p=2\). With \(q=3\) we need \(5\le r<100/6\), and with \(q=5\) we need \(5<r<10\). Taking \(q\ge7\) would give at least \(2\cdot7\cdot11=154\).
The qualifying products are
\[\begin{aligned}
&2\cdot3\cdot5=30,
\quad2\cdot3\cdot7=42,
\quad2\cdot3\cdot11=66,\\
&\quad2\cdot3\cdot13=78,
\quad2\cdot5\cdot7=70.
\end{aligned}\]
There are 5 such integers, which is not listed, so the answer is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30263, number: 263, division: "Theta", topic: "Geometry", difficulty: 5, methods: ["Pythagorean Theorem"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`The length of the base of an isosceles triangle and the length of the height to that base sum to 62. If the perimeter of the triangle is 100, what is the sum of all the possible values for the height of the triangle to the base?`,
    choices: ["30", "35", "45", "50", "NOTA"], answer: "D",
    solution: String.raw`Let the base be \(b\), height be \(h\), and equal side length be \(x\). Then \(b+h=62\) and \(2x+b=100\). The altitude bisects the base, so
\[h^2=x^2-\left(\frac b2\right)^2.\]
Substitution gives \(h^2-50h+600=0\), so \(h=20\) or 30. Their sum is \(\boxed{50}\).
To fill in the substitution, \(b=62-h\) and \(x=(38+h)/2\). Then \[4h^2=(38+h)^2-(62-h)^2=100(2h-24).\] Dividing by four yields the quadratic above. The two heights give \((b,x)=(42,29)\) and \((32,34)\), respectively. Both satisfy \(0<b<2x\), so neither solution is degenerate.`,
  },
  {
    id: 30264, number: 264, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: ["Completing the Square"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`Find the distance from the directrix to the vertex for: \(4x=2y^2+2y+3\).`,
    choices: ["0.125", "0.5", "2", "8", "NOTA"], answer: "B",
    solution: String.raw`Completing the square gives
\[2x-\frac54=\left(y+\frac12\right)^2.\]
In the form \((y-k)^2=4p(x-h)\), this has \(4p=2\), so \(p=\frac12\). The vertex-to-directrix distance is \(\boxed{0.5}\).
Factoring the right side gives \((y+1/2)^2=2(x-5/8)\). Thus the vertex is \((5/8,-1/2)\) and the parabola opens rightward. Its directrix lies \(p\) units to the left at \(x=5/8-1/2=1/8\). The distance is the difference between the two \(x\) coordinates.`,
  },
  {
    id: 30265, number: 265, division: "Theta", topic: "Area Between Curves", difficulty: 3, methods: ["Absolute Value"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`Find the area of the region bounded by the graphs: \(y=|x+2|+|x-3|\), \(x=-2\), \(x=3\), and \(y=0\).`,
    choices: ["10", "12.5", "15", "25", "NOTA"], answer: "D",
    solution: String.raw`For \(-2\le x\le3\),
\[|x+2|+|x-3|=(x+2)+(3-x)=5.\]
The bounded region is a rectangle of width 5 and height 5, so its area is \(\boxed{25}\).
Geometrically the two absolute values are the distances from \(x\) to \(-2\) and \(3\) on the number line. As long as \(x\) lies between them, those distances partition the same segment of length \(5\). This is why the graph is flat across the entire region in question.`,
  },
  {
    id: 30266, number: 266, division: "Theta", topic: "Combinatorics", difficulty: 4, methods: ["Complement Rule"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`Point \(W\), \(J\), and \(F\) lie on the sides of triangle \(ROB\) so that segments \(RW\), \(OJ\), and \(BF\), if drawn, would intersect at one interior point \(S\). Using 3 of these 7 points as vertices, how many triangles can be formed?`,
    choices: ["28", "29", "32", "34", "NOTA"], answer: "B",
    solution: String.raw`There are \(\binom73=35\) triples of points. Six triples are collinear: three lie on the sides of triangle \(ROB\), and three lie on the concurrent segments \(RW\), \(OJ\), and \(BF\). Therefore, \(35-6=\boxed{29}\) triangles can be formed.
To check that the six exclusions are exhaustive, a line through three boundary points must contain a whole side, since any other line meets the triangle's boundary at most twice. A line through \(S\) and any of the six boundary points is already one of the three given segments extended. This accounts for every possible collinear triple.`,
  },
  {
    id: 30267, number: 267, division: "Theta", topic: "Rate of Change", difficulty: 3, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`In Snowman's most recent triathlon, he ran 15 miles at 6 mph, he biked 6 miles in 15 minutes, and he swam for 10 minutes at 1.5 mph. His average speed can be represented as \(\frac RS\), where \(R\) and \(S\) are relatively prime. What is \(R+S\)?`,
    choices: ["58", "64", "117", "127", "NOTA"], answer: "A",
    solution: String.raw`Use hours throughout. The bike time is \(15/60=1/4\) hour and the swim time is \(10/60=1/6\) hour, so the swim covers \((3/2)(1/6)=1/4\) mile. Each activity takes a different amount of time, so the combined speed must use total miles divided by total hours.
The total distance is \(15+6+\frac14=\frac{85}{4}\) miles. The total time is \(\frac{15}{6}+\frac14+\frac16=\frac{35}{12}\) hours. Thus the average speed is
\[\frac{85/4}{35/12}=\frac{51}{7},\]
so \(R+S=\boxed{58}\).`,
  },
  {
    id: 30268, number: 268, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Angle Chasing"],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`In \(\triangle WIG\), point \(U\) is on \(\overline{GI}\) and point \(L\) is on \(\overline{WI}\). Triangles \(WIG\), \(WGU\), \(WUL\), and \(ILU\) are isosceles with bases \(\overline{WG}\), \(\overline{UG}\), \(\overline{WL}\), and \(\overline{IU}\), respectively. The degree measure of \(\angle G=\frac X7\). What is \(X\)?`,
    choices: ["180", "270", "360", "540", "NOTA"], answer: "D",
    solution: String.raw`To derive the angle at \(U\) in \(WUL\), first note that the base angles of \(WGU\) are both \(g\). Thus \(\angle GWU=180^\circ-2g\). The entire angle at \(W\) is \(g\), leaving \(\angle UWL=g-(180^\circ-2g)=3g-180^\circ\). Both base angles of \(WUL\) have this measure, so \(\angle WUL=180^\circ-2(3g-180^\circ)\). Finally, \(\angle LUI=\angle LIU=\angle I\) because \(IU\) is the base of \(ILU\).
Let \(m\angle G=g\). The isosceles conditions give \(m\angle I=180^\circ-2g\), \(m\angle WUG=g\), and \(m\angle WUL=540^\circ-6g\). Because \(G,U,I\) are collinear,
\[g+(540^\circ-6g)+(180^\circ-2g)=180^\circ,\]
so \(7g=540^\circ\). Since \(g=\frac X7\), \(\boxed{X=540}\).`,
  },
  {
    id: 30269, number: 269, division: "Theta", topic: "Statistics", difficulty: 3, methods: [],
    source: { competition: "2024 FAMAT State Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`Dr. S gave 252 cans of his favorite energy drink to 100 members of his math team. If each team member got at least 1 can, what is the maximum possible median number of cans per team member?`,
    choices: ["3.0", "3.5", "4.0", "4.5", "NOTA"], answer: "B",
    solution: String.raw`For 100 ordered values, the median is the average of the 50th and 51st. Give the first 49 members one can each, the 50th member 3 cans, and the remaining 50 members 4 cans each. This uses \(49+3+200=252\) cans and gives median \(\frac{3+4}{2}=3.5\). A larger median would require more than 252 cans. Thus the maximum is \(\boxed{3.5}\).
For the upper bound, let \(a\le b\) be the two middle counts in sorted order. There must be at least \(49+a+50b\) cans, since all entries from position \(51\) onward are at least \(b\). A median greater than \(3.5\) would require \(a+b\ge8\) and \(b\ge4\). That would take at least \(49+(a+b)+49b\ge49+8+196=253\) cans.`,
  },
  // FAMAT State Convention 2023, Theta Individual.
  {
    id: 30270, number: 270, division: "Theta", topic: "Polynomials", difficulty: 2, methods: [],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`The quartic polynomial \(3x^4-8x^3-50x^2-57x-18\) can be factored as \((x^2-5x-6)(ax^2+bx+c)\). Find \(a+b+c\).`,
    choices: ["-23", "7", "13", "27", "NOTA"], answer: "C",
    solution: String.raw`Using long division, the quotient is \(3x^2+7x+3\). The sum of its coefficients is \(3+7+3=\boxed{13}\).
The desired sum is the value of the unknown factor at \(x=1\). Substituting in the given identity yields \(3-8-50-57-18=(1-5-6)(a+b+c)\). Thus \(-130=-10(a+b+c)\), which finds the sum without determining the coefficients separately.`,
  },
  {
    id: 30271, number: 271, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`The value of \(\log_{10}(172)\), rounded to four decimal places, is 2.2355. Find the value of \(\log_{10}(0.172)\), rounded to four decimal places.`,
    choices: ["-1.7645", "-0.7645", "0.0022", "0.0224", "NOTA"], answer: "B",
    solution: String.raw`Since \(0.172=172\cdot10^{-3}\), \(\log_{10}(0.172)=2.2355-3=\boxed{-0.7645}\).
The decimal point moves three places to the left, reducing a base-ten logarithm by exactly \(3\). Subtracting an integer preserves the precision of the given four-decimal approximation. As a sign check, \(0.1<0.172<1\) places the logarithm between \(-1\) and \(0\).`,
  },
  {
    id: 30272, number: 272, division: "Theta", topic: "Matrices", difficulty: 3, methods: ["Matrix Inverse"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`Find the element in the second row, third column of \(A^{-1}\), if \(A=\begin{bmatrix}3&-11&4\\1&2&3\\2&3&1\end{bmatrix}\).`,
    choices: ["-5", String.raw`\(-\frac3{16}\)`, String.raw`\(\frac3{16}\)`, String.raw`\(\frac1{16}\)`, "NOTA"], answer: "D",
    solution: String.raw`The inverse equals the transpose of the cofactor matrix divided by the determinant, so entry \((2,3)\) uses the minor obtained by deleting row \(3\) and column \(2\). For the denominator, expansion along the first row gives \[\begin{aligned}
&3(2-9)+11(1-6)+4(3-4)\\
&=-21-55-4=-80.
\end{aligned}\]
\(\det A=-80\). The required entry uses cofactor \(C_{3,2}=(-1)^5\begin{vmatrix}3&4\\1&3\end{vmatrix}=-5\). Hence it is \(\frac{-5}{-80}=\boxed{\frac1{16}}\).`,
  },
  {
    id: 30273, number: 273, division: "Theta", topic: "Inequalities", difficulty: 4, methods: ["Absolute Value"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`Solve for \(x\): \(\left|\frac{2-3x}{3+x}\right|\le\frac1x\).`,
    choices: [String.raw`\((0,1]\)`, String.raw`\((-3,0)\)`, String.raw`\(\left(0,\frac{1+\sqrt3}{2}\right]\)`, String.raw`\(\left(0,\frac{1+\sqrt5}{2}\right]\)`, "NOTA"], answer: "D",
    solution: String.raw`The left side is nonnegative, so a negative \(x\) cannot work, and \(x=0\) is undefined. For \(x>0\), multiply by the positive quantity \(x(x+3)\) to obtain \[-(x+3)\le x(2-3x)\le x+3.\] The right inequality reduces to \(3x^2-x+3\ge0\), always true since its leading coefficient is positive and its discriminant is \(1-36<0\). The left inequality reduces to \(x^2-x-1\le0\), which holds between the two roots \((1\pm\sqrt5)/2\), inclusive. Intersecting with \(x>0\) leaves \(\boxed{\left(0,\frac{1+\sqrt5}{2}\right]}\).`,
  },
  {
    id: 30274, number: 274, division: "Theta", topic: "Number Theory", difficulty: 2, methods: ["Modular Arithmetic"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`Determine the last digit of \(3^{3^3}\).`, choices: ["1", "3", "7", "9", "NOTA"], answer: "C",
    solution: String.raw`The exponent is 27. Last digits of powers of 3 cycle as \(3,9,7,1\), and \(27\equiv3\pmod4\), so the last digit is \(\boxed7\).
Exponentiation starts at the top, so \(3^{3^3}=3^{27}\). Since \(3^4=81\) ends in \(1\), multiplying by a block of four more factors of \(3\) preserves the last digit. Writing \(3^{27}=(3^4)^6\cdot3^3\) leaves the final digit of \(27\).`,
  },
  {
    id: 30275, number: 275, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`How many real number solutions are there for the equation \(\left(x^2+4x+5\right)^{x^2+1}=1\)?`, choices: ["0", "1", "2", "3", "NOTA"], answer: "B",
    solution: String.raw`The base is \((x+2)^2+1\ge1\) and the exponent is positive. Equality occurs only when the base is 1, at \(x=-2\), so there is \(\boxed1\) solution.
A zero exponent could also produce \(1\) for a nonzero base, but here \(x^2+1\ge1\). A base larger than \(1\) raised to such an exponent stays larger than \(1\). The remaining possibility \(x=-2\) checks directly as \(1^5=1\).`,
  },
  {
    id: 30276, number: 276, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: ["Rational Root Theorem"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`Find the positive difference between the largest and the smallest roots of \(30x^3-31x^2-66x+72=0\), given that there is a root in the interval \((-2,-1)\).`,
    choices: [String.raw`\(-\frac32\)`, String.raw`\(\frac65\)`, String.raw`\(\frac43\)`, String.raw`\(\frac{17}{6}\)`, "NOTA"], answer: "D",
    solution: String.raw`The interval points to a negative root. The rational root theorem suggests trying \(-3/2\) since \(3\) divides \(72\) and \(2\) divides \(30\). Multiplying the substituted value by \(4\) gives \(-405-279+396+288=0\). Division by \(2x+3\) leaves \(15x^2-38x+24=(3x-4)(5x-6)\). Compare the two positive roots using \(4/3=20/15\) and \(6/5=18/15\).
The roots are \(-\frac32,\frac43,\frac65\). The requested difference is \(\frac43-(-\frac32)=\boxed{\frac{17}{6}}\).`,
  },
  {
    id: 30277, number: 277, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: ["Row Operations"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`If \(x+2y+3z=6\), \(2x-3y+2z=14\), and \(3x+y-z=-2\), then \(x+y+z\) is`, choices: ["0", "2", "3", "4", "NOTA"], answer: "B",
    solution: String.raw`Subtract twice the first equation from the second, then three times the first from the third. This eliminates \(x\) and gives \[-7y-4z=2,\qquad -5y-10z=-20.\] The second simplifies to \(y+2z=4\). Adding twice this relation to the first gives \(-5y=10\), so \(y=-2\). Then \(2z=6\) and the original first equation gives \(x=6+4-9\).
Solving gives \((x,y,z)=(1,-2,3)\), so \(x+y+z=\boxed2\).`,
  },
  {
    id: 30278, number: 278, division: "Theta", topic: "Polynomials", difficulty: 1, methods: ["Remainder Theorem"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`Solve for \(k\) such that \((x-3)\) is a factor of \(x^3-kx^2+2x-1\).`, choices: [String.raw`\(\frac{22}{9}\)`, String.raw`\(\frac{32}{9}\)`, String.raw`\(-\frac{22}{9}\)`, String.raw`\(-\frac{32}{9}\)`, "NOTA"], answer: "B",
    solution: String.raw`By the factor theorem, division by \(x-3\) has remainder equal to the polynomial's value at \(3\). A factor requires this remainder to vanish. The terms without \(k\) contribute \(3^3+2(3)-1=32\), while the variable coefficient contributes \(-k(3^2)=-9k\).
Substituting \(x=3\) gives \(32-9k=0\), so \(\boxed{k=\frac{32}{9}}\).`,
  },
  {
    id: 30279, number: 279, division: "Theta", topic: "Conic Sections", difficulty: 1, methods: ["Eccentricity"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`Consider the following statements:
I. The eccentricity of a hyperbola is greater than 1
II. The eccentricity of a parabola is equal to 1
III. The eccentricity of an ellipse is less than 1

Which of the following statement(s) is(are) always true?`, choices: ["I only", "I and III", "I and II", "I, II, and III", "NOTA"], answer: "D",
    solution: String.raw`For a hyperbola the eccentricity is \(c/a\) with \(c^2=a^2+b^2\), so \(c>a\). For an ellipse the corresponding relation is \(c^2=a^2-b^2\), so \(c<a\). On a parabola each point has equal distances from the focus and directrix, making the ratio of those distances exactly \(1\).
These are the defining eccentricity ranges for the three conics, so all three statements are true: \(\boxed{\text{I, II, and III}}\).`,
  },
  {
    id: 30280, number: 280, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: ["Conjugates"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`For what value of \(b\) is \(\frac{2+i}{bi-1}\) a real number?`, choices: [String.raw`\(-\frac32\)`, String.raw`\(-\frac12\)`, String.raw`\(\frac12\)`, "2", "NOTA"], answer: "B",
    solution: String.raw`For real \(b\) the conjugate of \(-1+bi\) is \(-1-bi\). The denominator becomes \(1+b^2>0\), and expanding the numerator gives \[(2+i)(-1-bi)=(b-2)-(2b+1)i.\] The quotient is real precisely when the coefficient of \(i\) vanishes.
After multiplying by the denominator's conjugate, the imaginary part is proportional to \(2b+1\). Thus \(2b+1=0\), giving \(\boxed{b=-\frac12}\).`,
  },
  {
    id: 30281, number: 281, division: "Theta", topic: "Geometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`What is the radius of a circle which circumscribes the triangle with vertices \((2,0)\), \((0,4)\), and \((4,6)\)?`, choices: [String.raw`\(\sqrt5\)`, String.raw`\(\sqrt{10}\)`, String.raw`\(2\sqrt{10}\)`, String.raw`\(2\sqrt5\)`, "NOTA"], answer: "B",
    solution: String.raw`The two segments from \((0,4)\) to the other vertices have slopes \((0-4)/(2-0)=-2\) and \((6-4)/(4-0)=1/2\). Their product is \(-1\), locating the right angle at \((0,4)\). The opposite side joins \((2,0)\) and \((4,6)\) and has length \(\sqrt{2^2+6^2}\).
The triangle is right with hypotenuse \(\sqrt{40}=2\sqrt{10}\). A right triangle's circumradius is half its hypotenuse, so \(r=\boxed{\sqrt{10}}\).`,
  },
  {
    id: 30282, number: 282, division: "Theta", topic: "Inequalities", difficulty: 3, methods: [],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`What percentage of the interval \([-10,10]\) is the inequality \(x+2>\frac5{x-2}\) satisfied?`, choices: ["70%", "60%", "50%", "40%", "NOTA"], answer: "B",
    solution: String.raw`The inequality becomes \(\frac{x^2-9}{x-2}>0\), true on \((-3,2)\cup(3,\infty)\). Inside \([-10,10]\), the total length is 12 out of 20, or \(\boxed{60\%}\).
Factoring gives \((x-3)(x+3)/(x-2)\). Its sign alternates at the three distinct critical points \(-3,2,3\), beginning positive to the right of \(3\). The valid portions inside the requested interval have lengths \(2-(-3)=5\) and \(10-3=7\). Whether individual endpoints are included does not change these lengths.`,
  },
  {
    id: 30283, number: 283, division: "Theta", topic: "Binomial Expansion", difficulty: 3, methods: ["Multinomial Theorem"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`Let \(a\) and \(b\) be the coefficients of \(x^3\) in \((1+x+2x^2+3x^3)^3\) and \((1+x+2x^2+3x^3+4x^4)^3\), respectively. Find \(a-b\).`, choices: ["0", "1", "-1", String.raw`\(3^3-4^3\)`, "NOTA"], answer: "A",
    solution: String.raw`The added \(4x^4\) term cannot contribute to an \(x^3\) coefficient. Hence \(a=b\), so \(\boxed{a-b=0}\).
To see exactly which products matter, the three selected powers must add to \(3\). The only patterns are \((3,0,0)\), \((2,1,0)\), and \((1,1,1)\) up to order. Their contributions in either expansion are \(3\cdot3\), \(6\cdot2\), and \(1\), respectively, so both coefficients equal \(22\).`,
  },
  {
    id: 30284, number: 284, division: "Theta", topic: "Polynomials", difficulty: 1, methods: ["Remainder Theorem"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`When the polynomial \(f(x)\) is divided by \(x+3\), the quotient is \(x^2-1\) and the remainder is 2. Find the remainder when \(f(x)\) is divided by \(x-2\).`, choices: ["1", "2", "15", "17", "NOTA"], answer: "D",
    solution: String.raw`A polynomial equals its divisor times its quotient plus its remainder. The first division therefore gives \(f(x)=(x+3)(x^2-1)+2\).
For the new division write \(f(x)=(x-2)Q(x)+r\). Setting \(x=2\) makes the entire quotient term zero, so \(r=f(2)\). Substitute into the first expression to find \[r=(2+3)(2^2-1)+2=5\cdot3+2=\boxed{17}.\]`,
  },
  {
    id: 30285, number: 285, division: "Theta", topic: "Inequalities", difficulty: 4, methods: [],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`Find all values of \(x\) such that \(\sqrt{2x+3}-\sqrt{4x-1}\ge\sqrt{6x-2}\).`, choices: [String.raw`\(\left[\frac13,\frac12\right]\)`, String.raw`\(\left[\frac14,\frac12\right]\)`, String.raw`\(\left[0,\frac12\right]\)`, String.raw`\(\left[-\frac74,\frac12\right]\)`, "NOTA"], answer: "A",
    solution: String.raw`All three square roots require \(x\ge1/3\) when their conditions are combined. Move the second radical to the right so both sides are nonnegative. Squaring gives \[2x+3\ge 10x-3+2\sqrt{(4x-1)(6x-2)},\] or \(3-4x\ge\sqrt{(4x-1)(6x-2)}\). Before squaring again we must require \(x\le3/4\) so that the left side is nonnegative.
The second squaring gives \[\begin{aligned}
&(3-4x)^2-(4x-1)(6x-2)\\
&=(1-2x)(4x+7)\ge0.
\end{aligned}\] On \([1/3,3/4]\) the factor \(4x+7\) is positive, so \(x\le1/2\). Both squarings were reversible under the stated restrictions, giving \(\boxed{\left[\frac13,\frac12\right]}\).`,
  },
  {
    id: 30286, number: 286, division: "Theta", topic: "Matrices", difficulty: 3, methods: ["Determinant", "Vieta's Formulas"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`Find the sum of the solutions of \(\begin{vmatrix}x^2&x&2\\x&-x&1\\-4&5&-2\end{vmatrix}=0\).`, choices: [String.raw`\(-\frac32\)`, String.raw`\(\frac23\)`, "3", String.raw`\(\frac73\)`, "NOTA"], answer: "E",
    solution: String.raw`Expanding along row one with signs \(+,-,+\) yields \[x^2(2x-5)-x(-2x+4)+2(5x-4x).\] For the sum of roots only the cubic and quadratic terms are needed. They are \(2x^3\) and \((-5+2)x^2\), so Vieta's formula gives \(-(-3)/2\).
The determinant is \(2x^3-3x^2-2x=x(2x+1)(x-2)\). Its roots sum to \(\frac32\), which is not listed, so \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30287, number: 287, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`Solve for \(n\) if \(\frac{(n-1)!(n+1)!}{n!n!}=\frac{10}{9}\).`, choices: ["10", "9", "8", "7", "NOTA"], answer: "B",
    solution: String.raw`Group the factorials into two ratios. Since \(n!=n(n-1)!\) and \((n+1)!=(n+1)n!\), one ratio gives \((n-1)!/n!=1/n\) and the other gives \((n+1)!/n!=n+1\). Their product is \(1+1/n\), which can be compared directly to \(10/9=1+1/9\).
The left side simplifies to \(\frac{n+1}{n}\). Hence \(\frac{n+1}{n}=\frac{10}{9}\), so \(\boxed{n=9}\).`,
  },
  {
    id: 30288, number: 288, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`Find all solutions such that \(9^{\log_3x}+\log_x x^{2x}=\log_3 27\).`, choices: ["No Solution", "-3", "1", "1, -3", "NOTA"], answer: "A",
    solution: String.raw`First impose \(x>0\) from \(\log_3x\) and \(x\ne1\) from the base of the second logarithm. On this domain \(9^{\log_3x}=(3^{\log_3x})^2=x^2\) and \(\log_x(x^{2x})=2x\). Since \(27=3^3\), moving everything to the left gives \(x^2+2x-3=(x-1)(x+3)\).
The equation becomes \(x^2+2x=3\), with candidates \(1,-3\). The first is an invalid logarithm base and the second is outside the domain, so there is \(\boxed{\text{no solution}}\).`,
  },
  {
    id: 30289, number: 289, division: "Theta", topic: "Polynomial Equations", difficulty: 4, methods: ["Rational Root Theorem"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`Find the sum of the value(s) of an integer \(k\) for which the equation \(x^3+kx^2+kx+2=0\) has at least one rational root.`, choices: ["3", "2", "1", "0", "NOTA"], answer: "A",
    solution: String.raw`A rational root must be among \(\pm1,\pm2\). Substitution produces an integer \(k\) only for \(x=-2\), giving \(k=3\). The requested sum is \(\boxed3\).
Write the polynomial as \(x^3+2+kx(x+1)\). For \(x=-1\) the coefficient of \(k\) vanishes, leaving \(1\), which can never be zero. For \(x=1,2,-2\) the equations are \(3+2k=0\), \(10+6k=0\), and \(-6+2k=0\), giving \(-3/2,-5/3,3\) respectively.`,
  },
  {
    id: 30290, number: 290, division: "Theta", topic: "Matrices", difficulty: 3, methods: ["Matrix Inverse", "Matrix Multiplication"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`Let \(A=\begin{bmatrix}-1&0\\1&2\end{bmatrix}\), \(B=\begin{bmatrix}2&1\\1&-1\end{bmatrix}\), and \(C=\begin{bmatrix}-2&2\\3&1\end{bmatrix}\). Find the largest entry in matrix \(X\) if \(AX+B=CX\).`, choices: [String.raw`\(\frac43\)`, String.raw`\(\frac53\)`, "1", "2", "NOTA"], answer: "B",
    solution: String.raw`Rearranging and multiplying by the inverse gives \(X=(C-A)^{-1}B\). Carrying out the multiplication, the largest entry is \(\boxed{\frac53}\).
Factoring \(CX-AX\) on the right by \(X\) gives \((C-A)X=B\). Here \(C-A=\begin{bmatrix}-1&2\\2&-1\end{bmatrix}\) has determinant \(-3\). Multiply on the left to obtain \[X=\frac13\begin{bmatrix}1&2\\2&1\end{bmatrix}\begin{bmatrix}2&1\\1&-1\end{bmatrix}=\frac13\begin{bmatrix}4&-1\\5&1\end{bmatrix}.\] The largest entry is in row two, column one.`,
  },
  {
    id: 30291, number: 291, division: "Theta", topic: "Number Theory", difficulty: 3, methods: ["Parity"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`What is the largest power of 2 that divides \(2^{2010}+10^{2010}\)?`, choices: [String.raw`\(2^{2000}\)`, String.raw`\(2^{2010}\)`, String.raw`\(2^{2009}\)`, String.raw`\(2^{2011}\)`, "NOTA"], answer: "D",
    solution: String.raw`The expression is \(2^{2010}(1+5^{2010})\). Since \(5^{2010}\equiv1\pmod8\), the parenthetical factor is divisible by 2 but not 4. The answer is \(\boxed{2^{2011}}\).
To justify the congruence, \(5^2=25=3\cdot8+1\), so \((5^2)^{1005}\) also leaves remainder \(1\) upon division by \(8\). Consequently \(1+5^{2010}\) has the form \(8m+2=2(4m+1)\). The factor in parentheses is odd, proving that only one extra factor of two is available.`,
  },
  {
    id: 30292, number: 292, division: "Theta", topic: "Algebra", difficulty: 1, methods: ["Difference of Squares"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`If \(x-y=3\) and \(x^2-y^2=9\), then \(xy=?\)`, choices: ["0", "1", "2", "3", "NOTA"], answer: "A",
    solution: String.raw`The second left side factors as \(x^2-y^2=(x-y)(x+y)\). The first equation tells us that \(x-y=3\), so \(3(x+y)=9\). Dividing by three gives \(x+y=3\).
We now have the same value for the sum and difference. Subtracting the equations gives \(2y=3-3=0\), so \(y=0\) and \(x=3\). Their product is \(\boxed{0}\).`,
  },
  {
    id: 30293, number: 293, division: "Theta", topic: "Number Theory", difficulty: 1, methods: ["Modular Arithmetic"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`An odd integer between 600 and 800 is divisible by 9 and 11. What is the sum of its digits?`, choices: ["9", "12", "18", "21", "NOTA"], answer: "C",
    solution: String.raw`Since \(9\) and \(11\) are relatively prime, a common multiple must be a multiple of \(99\). The bounding multiples are \(6\cdot99=594\) and \(9\cdot99=891\), leaving multipliers \(7\) and \(8\). Only an odd multiplier gives an odd product.
The only odd multiple of 99 in the interval is 693. Its digit sum is \(6+9+3=\boxed{18}\).`,
  },
  {
    id: 30294, number: 294, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: ["Point-to-Line Distance Formula"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`Find the minimum distance from the point \((20,23)\) to the line \(3x+4y-2=0\).`, choices: ["30", "32", "34", "36", "NOTA"], answer: "A",
    solution: String.raw`\[d=\frac{|3(20)+4(23)-2|}{\sqrt{3^2+4^2}}=\frac{150}{5}=\boxed{30}.\]
The coefficient vector \((3,4)\) is perpendicular to the line. Moving from \((20,23)\) six steps in the opposite direction gives \((2,-1)\), which lies on the line since \(3(2)+4(-1)-2=0\). Each step has length \(5\), so this perpendicular segment has length \(6\cdot5\), the shortest possible.`,
  },
  {
    id: 30295, number: 295, division: "Theta", topic: "Combinatorics", difficulty: 1, methods: [],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`Four points, no three of which are collinear, determine how many line segments?`, choices: ["8", "6", "5", "4", "NOTA"], answer: "B",
    solution: String.raw`Choose the two endpoints from four points: \(\binom42=\boxed6\).
Each of the four points can be joined to three others, giving \(4\cdot3=12\) choices of a starting and ending point. Reversing the endpoints traces the same segment. Dividing by two counts each segment once.`,
  },
  {
    id: 30296, number: 296, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: ["Vieta's Formulas"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`If \(r\) and \(s\) are the complex roots of \(x^2-\sqrt{27}x+13=0\), what is \(r^2+s^2\)?`, choices: [String.raw`\(\sqrt{27}\)`, "1", "13", "53", "NOTA"], answer: "B",
    solution: String.raw`Since \(r+s=\sqrt{27}\) and \(rs=13\), \(r^2+s^2=(r+s)^2-2rs=27-26=\boxed1\).
Comparing \((x-r)(x-s)=x^2-(r+s)x+rs\) with the given polynomial shows why the root sum is positive despite the negative middle coefficient. The cross term in \((r+s)^2\) is \(2rs\), so removing it leaves the sum of squares even for complex roots.`,
  },
  {
    id: 30297, number: 297, division: "Theta", topic: "Algebra", difficulty: 2, methods: ["Quadratic Formula"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`Let \(A>B>1\). If the arithmetic mean of two positive numbers is \(A\) and the geometric mean is \(B\), what are the two numbers?`, choices: [String.raw`\(A\pm\sqrt{A^2-B^2}\)`, String.raw`\(B\pm\sqrt{A^2-B^2}\)`, String.raw`\(A\pm\sqrt{A-B}\)`, String.raw`\(A\pm B\)`, "NOTA"], answer: "A",
    solution: String.raw`Write the numbers as \(A+d\) and \(A-d\) since their average is \(A\). Their product must equal the square of the geometric mean, giving \(A^2-d^2=B^2\). Thus \(d=\sqrt{A^2-B^2}\) if we take \(d\ge0\). Since \(0<d<A\), both numbers are positive.
The numbers are roots of \(t^2-2At+B^2=0\), hence \(\boxed{A\pm\sqrt{A^2-B^2}}\).`,
  },
  {
    id: 30298, number: 298, division: "Theta", topic: "Functions", difficulty: 3, methods: ["Recursion"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`Suppose that for any integer \(n\), \(f(n)=\begin{cases}n-1,&\text{if }n\text{ is even}\\2n,&\text{if }n\text{ is odd}\end{cases}\). If \(k\) is a natural number, and \(f(f(f(k)))=21\), find the sum of the digits in \(k\).`, choices: ["3", "4", "5", "7", "NOTA"], answer: "A",
    solution: String.raw`Working backward uniquely gives \(21\leftarrow22\leftarrow11\leftarrow12\). Thus \(k=12\), whose digits sum to \(\boxed3\).
An even input produces an odd output, so an odd target can only come from adding one to that target to recover the input. An odd input produces an even output, so an even target must be halved and the result checked for oddness. Here \(22/2=11\) passes this check, and the forward sequence is \(12,11,22,21\).`,
  },
  {
    id: 30299, number: 299, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Reflection"],
    source: { competition: "2023 FAMAT State Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`Find the area of quadrilateral \(ABCD\) if \(\overline{AD}\cong\overline{DC}\), \(\overline{AB}\perp\overline{BC}\), \(\overline{AD}\perp\overline{DC}\), and diagonal \(\overline{BD}\) has length 2.`, choices: ["2", "8", String.raw`\(2\sqrt2\)`, String.raw`\(\sqrt2\)`, "NOTA"], answer: "A",
    solution: String.raw`Both \(B\) and \(D\) see \(AC\) at a right angle, so they lie on the circle with diameter \(AC\). Put \(A=(-r,0)\) and \(C=(r,0)\). Since \(AD=DC\), take \(D=(0,-r)\) and write \(B=(u,v)\) on the opposite semicircle, where \(u^2+v^2=r^2\).
The two triangles with base \(AC\) have combined area \(\frac12(2r)(r+v)=r(r+v)\). Meanwhile \[BD^2=u^2+(v+r)^2=2r^2+2rv=2r(r+v).\] Thus the area is half the squared diagonal, or \(\boxed{2}\).`,
    illustration: { src: "/questions/theta-299-quadrilateral.svg", alt: "Quadrilateral ABCD with perpendicular adjacent sides at B and D and diagonal BD labeled 2.", width: 560, height: 360 },
  },
  // FAMAT State Convention 2022, Theta Individual.
  { id: 30300, number: 300, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`Vasisht skips around the alley as he uses Jose, the human calculator. Unfortunately, Jose malfunctions. When addition is inputted, Jose performs multiplication instead. For example, if Vasisht inputs “2 + 3”, then Jose outputs “6”. What would Jose output when Vasisht inputs “1 + 2 + 3 + 4 + 5”?`, choices: ["6","15","30","120","NOTA"], answer: "D",
    solution: String.raw`Jose calculates \(1\cdot2\cdot3\cdot4\cdot5=5!=\boxed{120}\).
There are four addition signs, and each becomes a multiplication sign. The running totals after the first number are \(1\cdot2=2\), then \(2\cdot3=6\), then \(6\cdot4=24\), then \(24\cdot5=120\). This product of the first five positive integers is what \(5!\) denotes.` },
  { id: 30301, number: 301, division: "Theta", topic: "Statistics", difficulty: 1, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`In order to pass a certain beatmap, a group of four friends need an average of at least 3000 pp. Saathvik has 3150 pp, Alex has 3000 pp, and Sena has 2200 pp. They get Vincent's brother to be the fourth person. What is the minimum amount of pp Vincent's brother need for them to unlock a new beatmap?`, choices: [String.raw`\(\frac{8350}{3}\)`,"3000","3650","4950","NOTA"], answer: "C",
    solution: String.raw`At the minimum, \(\frac{3150+3000+2200+x}{4}=3000\), giving \(\boxed{x=3650}\).
Another way is to measure each person's score relative to \(3000\). The first three contribute \(+150,0,-800\), a total shortfall of \(650\). Vincent's brother must supply that much above his own \(3000\) target, giving \(3000+650=3650\).` },
  { id: 30302, number: 302, division: "Theta", topic: "Number Theory", difficulty: 4, methods: ["Chinese Remainder Theorem"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`Hari has a lot of netherite to share with his friends. In each scenario he gives equal portions to as many friends as possible, and the number of recipients can differ between scenarios. If he gives 3 per person, there is one left over. If he gives 5 per person, there are three left over. If he gives 7 per person, there are five left over. If he gives 11 per person, there are nine left over. If Hari can only have up to 600 friends, how much netherite does he have?`, choices: ["1153","1157","2308","2312","NOTA"], answer: "A",
    solution: String.raw`Let \(n\) be the total number of pieces. Each remainder falls two short of the group size, so \(n+2\) must be a multiple of \(3\), \(5\), \(7\) and \(11\). These are distinct primes, giving \[n+2=3\cdot5\cdot7\cdot11k=1155k\] for some positive integer \(k\). The smallest portions require the most recipients. With three pieces per friend, the number served is \((n-1)/3=385k-1\). At \(k=1\) this is \(384\), but at \(k=2\) it is already \(769\), exceeding the limit of \(600\). Thus \(k=1\) and \(n=1155-2=\boxed{1153}\). The other portions require only \(230\), \(164\) and \(104\) friends, respectively.` },
  { id: 30303, number: 303, division: "Theta", topic: "Probability", difficulty: 1, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`In a game of Among Us, there are 8 crewmates and 2 imposters. Swaggy Shar, who is not playing the game, decides to guess the imposter with his swag. How many people does Swaggy Shar have to call out to be certain that he has called out at least one imposter?`, choices: ["1","8","9","10","NOTA"], answer: "C",
    solution: String.raw`In the worst case he first calls all 8 crewmates, then one imposter. Thus he needs \(\boxed9\) calls.
To guarantee success the names must be distinct. Calling out eight can miss both imposters because two people remain unnamed. After nine distinct names only one person is left, too few to account for both imposters. This proves both that nine works and that eight cannot guarantee success.` },
  { id: 30304, number: 304, division: "Theta", topic: "Telescoping Series", difficulty: 3, methods: ["Telescoping"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`Evaluate: \(\frac12+\frac16+\frac1{12}+\frac1{20}+\frac1{30}+\frac1{42}+\frac1{56}+\cdots+\frac1{2020\cdot2021}+\frac1{2021\cdot2022}\).`, choices: [String.raw`\(\frac{2021}{2022}\)`,String.raw`\(\frac{2022}{2023}\)`,"1",String.raw`\(\frac{2023}{2022}\)`,"NOTA"], answer: "A",
    solution: String.raw`Since \(\frac1{n(n+1)}=\frac1n-\frac1{n+1}\), the sum telescopes to \(1-\frac1{2022}=\boxed{\frac{2021}{2022}}\).
The cancellation becomes visible when the first and last few terms are written as differences. \[(1-\tfrac12)+(\tfrac12-\tfrac13)+\cdots+(\tfrac1{2021}-\tfrac1{2022}).\] Every fraction from \(1/2\) through \(1/2021\) occurs once with each sign. The final denominator is \(2022\) because the last product starts at \(2021\).` },
  { id: 30305, number: 305, division: "Theta", topic: "Combinatorics", difficulty: 2, methods: ["Multinomial Theorem"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`Aryaan says DADDYCHILL often to calm down. On an unOrdinary day, he can't chill unless he finds out the number of distinct permutations of letters in the word DADDYCHILL. How many distinct permutations are there?`, choices: ["302400","604800","907200","3628800","NOTA"], answer: "A",
    solution: String.raw`There are 10 letters, with D repeated 3 times and L repeated twice. The count is \(\frac{10!}{3!2!}=\boxed{302400}\).
One can count by first choosing the three positions for D in \(\binom{10}{3}\) ways. From the seven remaining positions choose two for L in \(\binom72\) ways. The five distinct letters A, Y, C, H, I can then be arranged in \(5!\) ways, for \(120\cdot21\cdot120\) arrangements.` },
  { id: 30306, number: 306, division: "Theta", topic: "Geometry", difficulty: 1, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`Vlad draws a perfect icosahedron with volume 1. Saaketh complains that the drawing is too tiny, so Vlad decides to draw another icosahedron with triple the side lengths. What is the volume of the newly drawn icosahedron?`, choices: [String.raw`\(\frac1{27}\)`,String.raw`\(\frac19\)`,"9","27","NOTA"], answer: "D",
    solution: String.raw`Tripling all lengths multiplies volume by \(3^3\), so the new volume is \(\boxed{27}\).
To see the cube of the scale factor, divide the solid into pyramids from its center to its faces. Each triangular base has nine times the area after scaling, and the perpendicular height triples. The formula \(V=\frac13Bh\) therefore multiplies every pyramid's volume by \(9\cdot3=27\).` },
  { id: 30307, number: 307, division: "Theta", topic: "Geometry", difficulty: 3, methods: ["Angle Chasing"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`Samuil takes a pentagon and extends each of its sides both directions to create a five-pointed star. What is the sum of the measures of the vertex angles of the five-pointed star?`, choices: [String.raw`\(180^\circ\)`,String.raw`\(270^\circ\)`,String.raw`\(360^\circ\)`,String.raw`\(540^\circ\)`,"NOTA"], answer: "A",
    solution: String.raw`The five exterior turns around the star total \(720^\circ\), so the five tip angles sum to \(5(180^\circ)-720^\circ=\boxed{180^\circ}\).
An alternative uses the five triangular tips. Their ten base angles are supplements of the central pentagon's interior angles, with each pentagon angle used twice. The base angles thus total \(2(5\cdot180^\circ-540^\circ)=720^\circ\). Subtracting this from the five triangles' combined \(900^\circ\) leaves \(180^\circ\) at the tips.` },
  { id: 30308, number: 308, division: "Theta", topic: "Combinatorics", difficulty: 3, methods: ["Inclusion-Exclusion"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`Joanne the photographer loves to categorize her pictures. Among her 1000 pictures, 50 have no human beings, 150 have weebs and koreaboos, 300 have weebs and epic gamers, and 200 have koreaboos and epic gamers. Furthermore, out of the 1000 pictures, 400 have weebs, 700 have epic gamers, and 400 have koreaboos. Every picture containing people includes someone in at least one of these three groups. How many pictures capture weebs, koreaboos, and epic gamers (who are all types of people)?`, choices: ["50","100","150","200","NOTA"], answer: "B",
    solution: String.raw`The \(50\) pictures with no people are precisely the ones outside the three categories, so the union contains \(1000-50=950\) pictures. Inclusion-exclusion gives \(950=400+400+700-150-300-200+x\), so \(\boxed{x=100}\).
A picture in all three groups is counted three times by the individual totals and subtracted three times by the pair totals, so it has to be added back once.` },
  { id: 30309, number: 309, division: "Theta", topic: "Rate of Change", difficulty: 3, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`Connor accidentally viewed the time displayed on his phone as a fraction, and told Eunice the “simplified time.” He says that the time is \(1/5\) (if the time was 12:30, he would have said \(2/5\)). He laughs at his own mistake and he covers it up with his intellectual math fact that after exactly half an hour, he would say the time is \(2/3\). If the current time can be represented as \(a:b\), find \(a+b\).`, choices: ["36","42","48","54","NOTA"], answer: "D",
    solution: String.raw`Let the hour be \(a\) and the minute reading be \(b\). Then \(a/b=1/5\) gives \(b=5a\). If \(b<30\), adding thirty minutes increases the denominator while leaving the hour fixed, so the fraction would decrease. To reach \(2/3\) the clock must cross an hour.
The new readings are \(a+1\) and \(5a-30\). Thus \[\begin{aligned}&\frac{a+1}{5a-30}=\frac23\\&\quad\Longrightarrow\quad3a+3=10a-60\\&\quad\Longrightarrow\quad a=9.\end{aligned}\] The minute reading is \(45\), and half an hour later the fraction is \(10/15=2/3\). Therefore \(a+b=9+45=\boxed{54}\).` },
  { id: 30310, number: 310, division: "Theta", topic: "Geometry", difficulty: 2, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`At 9:45, find the smaller angle (in degrees) formed by the minute hand and the hour hand of an analog clock.`, choices: [String.raw`\(15^\circ\)`,String.raw`\(20^\circ\)`,String.raw`\(\frac{45^\circ}{2}\)`,String.raw`\(30^\circ\)`,"NOTA"], answer: "C",
    solution: String.raw`At 9:45 the minute hand points at 9. The hour hand has moved \(45/60\) of the way from 9 to 10. Each hour mark is \(360^\circ/12=30^\circ\) apart, so the smaller angle is \(\frac{45}{60}\cdot30^\circ=\boxed{\frac{45^\circ}{2}}\).
The hour hand moves continuously at \(30^\circ/60=0.5^\circ\) per minute. It was exactly at the \(9\) at the start of the hour, so it is \(45(0.5^\circ)=22.5^\circ\) past that mark when the minute hand arrives there.` },
  { id: 30311, number: 311, division: "Theta", topic: "Geometry", difficulty: 2, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`In the second round of the Squid Game, the contestants cut out a particular shape from a circular Dalgona with a radius of 1. Albert must cut out a circle with half the radius of the Dalgona. Iris must cut out an inscribed equilateral triangle. Pierre has to cut out an inscribed square. If the correct way to cut out a shape is to suck and lick the Dalgona around a shape until there is only the shape left with no excess, who consumes the most amount of Dalgona?`, choices: ["Albert","Iris","Pierre","There is a Tie","NOTA"], answer: "A",
    solution: String.raw`The cutout areas are \(\frac\pi4\), \(\frac{3\sqrt3}{4}\), and 2. The smallest cutout leaves the most candy consumed, so \(\boxed{\text{Albert}}\).
All three start with area \(\pi\), so the amount consumed is \(\pi\) minus the area kept. For the triangle, the three radii to its vertices create three triangles with included angle \(120^\circ\), each of area \(\frac12\sin120^\circ=\sqrt3/4\). For the square, the diagonal is \(2\), so its area is \(2^2/2=2\). Only the circle has area below \(1\).` },
  { id: 30312, number: 312, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Triangle Inequality"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`Corbin has a triangle with side lengths 20, 22, and 41. Christina has a triangle with side lengths 20, 41, and 60. They join the triangles along the sides of length 41 to form a quadrilateral, with the two sides of length 20 touching opposite ends of the shared diagonal. Using only the strict triangle inequalities for the two triangles formed by the other diagonal, which integer is a candidate for its length?`, choices: ["39","40","41","42","NOTA"], answer: "C",
    solution: String.raw`Call the other diagonal \(d\). Since the two sides of length \(20\) meet opposite ends of the shared side, the new pair of triangles has side lengths \((20,22,d)\) and \((20,60,d)\). In any nondegenerate triangle the third side must exceed the absolute difference of the other two sides and be less than their sum.
The first triangle requires \[|22-20|<d<22+20,\] so \(2<d<42\). The second requires \[|60-20|<d<60+20,\] so \(40<d<80\). A candidate must lie in both intervals, so \[40<d<42.\] The only integer in this open interval is \(\boxed{41}\), choice C. This tests the two inequalities alone. They do not establish that the original triangles produce a diagonal of exactly that length.` },
  { id: 30313, number: 313, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`Kangana can pack Chicken McNuggets in a package of 5 or 7, and then combine as many of these packages into a large box as she wants. What is the sum of all possible positive integer numbers of Chicken McNuggets that she cannot put in her box?`, choices: ["23","69","101","114","NOTA"], answer: "D",
    solution: String.raw`Group possible totals by their remainders upon division by \(5\). The first five multiples of \(7\) are \(0,7,14,21,28\) and have remainders \(0,2,4,1,3\), covering every case. These are the smallest achievable totals in their respective classes because adding packages of five cannot change a remainder. Every larger number in the same class is attainable by adding fives. For instance the missing numbers in the class of \(28\) are \(3,8,13,18,23\).
The nonrepresentable positive integers are \(1,2,3,4,6,8,9,11,13,16,18,23\). Their sum is \(\boxed{114}\).` },
  { id: 30314, number: 314, division: "Theta", topic: "Sequences", difficulty: 3, methods: ["Recursion"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`Let \(\{a_n\}\) be a sequence defined by \(a_1=2022\) and \(a_{n+1}=\frac{a_n-1}{a_n+1}\) for \(n>0\). Find \(a_{2022}\).`, choices: [String.raw`\(-\frac{2023}{2021}\)`,String.raw`\(-\frac1{2022}\)`,String.raw`\(\frac{2021}{2023}\)`,"2022","NOTA"], answer: "C",
    solution: String.raw`The transformation repeats every four applications, as we can check by composing it twice and then twice again. Since \(2022\equiv2\pmod4\), \(a_{2022}=a_2=\boxed{\frac{2021}{2023}}\).
Let \(T(x)=(x-1)/(x+1)\). Applying it twice gives \[T(T(x))=\frac{(x-1)-(x+1)}{(x-1)+(x+1)}=-\frac1x.\] Repeating this operation twice more returns \(-1/(-1/x)=x\). Starting at \(2022\) gives the cycle \(2022,2021/2023,-1/2022,-2023/2021\), with no undefined denominators.` },
  { id: 30315, number: 315, division: "Theta", topic: "Sequences", difficulty: 3, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`Jake listed an arithmetic sequence of positive integers in the alternating pattern shown in the table below. If 2022 is in row \(a\) and column \(b\), what is \(a+b\)?`, choices: ["53","54","55","56","NOTA"], answer: "C",
    solution: String.raw`Each row contains five entries, with an increase of \(8\) from one entry to the next. The blank cell changes ends on alternate rows. Moving down two rows therefore returns us to the same column pattern and adds \(10\cdot8=80\) to each entry.
Subtract as many whole blocks of \(80\) as possible from \(2022\). Since \(2022=25(80)+22\), locate \(22\) in the first two rows. It is in row \(1\), column \(4\). Moving down \(25\) pairs of rows puts \(2022\) in row \(1+2(25)=51\), still in column \(4\). Thus \(a=51,b=4\), so \(a+b=51+4=\boxed{55}\).`,
    illustration: { src: "/questions/theta-315-sequence-table.svg", alt: "Alternating six-column arithmetic-sequence table with the first four rows shown.", width: 760, height: 250 } },
  { id: 30316, number: 316, division: "Theta", topic: "Combinatorics", difficulty: 2, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`Briya is thinking of an integer between 1 and 2022, inclusive. After Akanksha tries to guess the number, Briya tells her if the guess is too high or too low or correct. Using an optimal strategy, how many guesses does Akanksha need in the worst case, including the final correct guess?`, choices: ["9","10","11","12","NOTA"], answer: "C",
    solution: String.raw`Counting the final correct guess, let \(N(g)\) be the maximum number of candidates that can be distinguished in \(g\) guesses. The first guess handles one number exactly and leaves a lower group and a higher group, each with \(g-1\) guesses available. A middle guess balances these groups, so \(N(g)=1+2N(g-1)\) with \(N(0)=0\). Hence \(N(g)=2^g-1\).
Ten guesses cover at most \(1023\) possibilities and eleven cover \(2047\), so \(2022\) possibilities require \(\boxed{11}\) guesses in the worst case.` },
  { id: 30317, number: 317, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`Sihwan wants to create a large stamp to engrave. His stamp is an equiangular octagon with alternating side lengths of 1 and 2. Find the area of this stamp.`, choices: [String.raw`\(4+4\sqrt2\)`,String.raw`\(5+4\sqrt2\)`,String.raw`\(6+2\sqrt2\)`,String.raw`\(6+4\sqrt2\)`,"NOTA"], answer: "B",
    solution: String.raw`Each exterior turn is \(360^\circ/8=45^\circ\). Orient a side of length \(2\) horizontally. The other three long sides then lie on perpendicular or parallel lines, and each short side cuts off a corner at \(45^\circ\). A corner triangle has hypotenuse \(1\), so each of its equal legs has length \(1/\sqrt2\). The enclosing square has two such legs in addition to the length \(2\) on each side.
The octagon completes a square of side \(2+\sqrt2\) after adding four right isosceles triangles of leg \(\frac{\sqrt2}{2}\). Its area is \((2+\sqrt2)^2-4\cdot\frac12(\frac{\sqrt2}{2})^2=\boxed{5+4\sqrt2}\).` },
  { id: 30318, number: 318, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Pythagorean Theorem"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`Square \(ABCD\) has side length 2. Let points \(E,F,G,H\) be the midpoints of sides \(AB,BC,CD,DA\), respectively. Christina draws lines \(AG,EC,BH,FD\). Find the area of the closed region bounded by these four lines.`, choices: [String.raw`\(\frac45\)`,"1",String.raw`\(\frac85\)`,"2","NOTA"], answer: "A",
    solution: String.raw`Take \(A=(0,0)\), \(B=(2,0)\), \(C=(2,2)\) and \(D=(0,2)\). Using the midpoints gives the two pairs of lines \[\begin{aligned}
&AG\colon 2x-y=0,\quad EC\colon 2x-y=2,\\
&\qquad BH\colon x+2y=2,\quad FD\colon x+2y=4.
\end{aligned}\] Their slopes are \(2\) and \(-1/2\), so the pairs are perpendicular. The distance between the first two lines is \((2-0)/\sqrt{2^2+(-1)^2}=2/\sqrt5\). The second pair is separated by \((4-2)/\sqrt{1^2+2^2}=2/\sqrt5\) as well. Thus the enclosed region is a square of area \(\boxed{4/5}\).` },
  { id: 30319, number: 319, division: "Theta", topic: "Algebra", difficulty: 2, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`Given \(x^2-2022x+1=0\), evaluate \(\sqrt{x}+\frac1{\sqrt{x}}\).`, choices: [String.raw`\(\sqrt{2022}\)`,String.raw`\(2\sqrt{506}\)`,"2022","2024","NOTA"], answer: "B",
    solution: String.raw`Dividing by \(x\) gives \(x+\frac1x=2022\). Hence \((\sqrt{x}+\frac1{\sqrt{x}})^2=2024\), and the positive value is \(\boxed{2\sqrt{506}}\).
Both roots are real since the discriminant is positive. Their product is \(1\) and their sum is \(2022\), so both are positive. This validates the division and the square roots. The extra \(2\) in the squared sum comes from \(2\sqrt x(1/\sqrt x)=2\), and the original sum must use the positive square root.` },
  { id: 30320, number: 320, division: "Theta", topic: "Number Theory", difficulty: 5, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`Shreyas is listing “pog” numbers from least to greatest. A “pog” number is a positive integer that can be made from the digits 0, 3, 6, and 9, with repeats allowed. Shreyas's list begins \(3,6,9,30,33,36,39,60,63,66,69,90,93,96,99,300,303,306,309,330,\ldots\). What is the 2022nd “pog” number?`, choices: ["399609","399630","399633","399636","NOTA"], answer: "D",
    solution: String.raw`There are \(3\cdot4^{k-1}\) \(k\)-digit pog numbers. Counting through five digits and indexing the six-digit block in lexicographic order gives the 2022nd number as \(\boxed{399636}\).
A direct indexing method uses base four. Replace digits \(0,1,2,3\) in the positive integers written in base four by \(0,3,6,9\), respectively. The replacement preserves both length and the order of the first differing digit, so it preserves the entire list order. Since \[2022=4^5+3\cdot4^4+3\cdot4^3+2\cdot4^2+4+2,\] its base-four digits are \(133212\), which become \(399636\).` },
  { id: 30321, number: 321, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`2022 students stand in a line numbered 1 through 2022. Students repeatedly say \(1,2\), and those who say 2 remain; then they say \(1,2,3\), and those who say 3 remain; then \(1,2,3,4\), and those who say 4 remain, continuing until two students remain. Of these two students, what is the higher number?`, choices: ["720","1440","1920","1936","NOTA"], answer: "B",
    solution: String.raw`After stages 2 through 6, remaining students are multiples of \(2\cdot3\cdot4\cdot5\cdot6=720\). Only 720 and 1440 remain, so the higher number is \(\boxed{1440}\).
After the first stage the student in position \(j\) originally stood at \(2j\). Keeping every third survivor now keeps numbers \(2(3j)=6j\). The same reasoning multiplies the spacing at every round. After the stage ending in \(5\), the spacing is \(120\), leaving \(\lfloor2022/120\rfloor=16\) students. Every sixth one of those leaves exactly two.` },
  { id: 30322, number: 322, division: "Theta", topic: "Number Theory", difficulty: 4, methods: ["Modular Arithmetic"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`Find the remainder when \(\sqrt{2022\cdot2021\cdot2020\cdot2019+1}\) is divided by 5.`, choices: ["1","2","3","4","NOTA"], answer: "D",
    solution: String.raw`Let \(x=2019\). The radicand is \(x(x+1)(x+2)(x+3)+1=(x^2+3x+1)^2\). The root is 4 modulo 5, so the remainder is \(\boxed4\).
Pair the outer factors to get \(u=x(x+3)\) and the middle two to get \((x+1)(x+2)=u+2\). Thus \(u(u+2)+1=(u+1)^2\). Here \(u+1\) is positive, so the root is \(2019\cdot2022+1\). Reducing the factors modulo \(5\) gives \(4\cdot2+1=9\equiv4\).` },
  { id: 30323, number: 323, division: "Theta", topic: "Matrices", difficulty: 4, methods: ["Determinant", "Row Operations"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`Evaluate \(\begin{vmatrix}\ln6&\ln2&\log5\\\ln\frac16&\ln3&\log2\\0&\ln6&2\end{vmatrix}\).`, choices: ["0",String.raw`\((\ln6)^2\)`,String.raw`\(\ln18\)`,String.raw`\((\ln18)^2\)`,"NOTA"], answer: "B",
    solution: String.raw`Adding the first row to the second, then subtracting the new second row from the third, reduces the determinant to a triangular minor whose value is \(\boxed{(\ln6)^2}\).
The new second row is \((0,\ln6,1)\) because \(\ln(1/6)=-\ln6\), \(\ln2+\ln3=\ln6\), and \(\log5+\log2=\log10=1\). The third row becomes \((0,0,1)\). Adding a multiple of another row preserves the determinant, and the resulting upper triangular matrix has diagonal entries \(\ln6,\ln6,1\).` },
  { id: 30324, number: 324, division: "Theta", topic: "Polynomials", difficulty: 4, methods: ["Remainder Theorem"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`Let \(R(x)\) be the remainder after dividing \(x^{2021}+1\) by \(x^2+x+1\). Evaluate \(R(2022)\).`, choices: ["-2022","-2021","2022","2023","NOTA"], answer: "A",
    solution: String.raw`Modulo \(x^2+x+1\), \(x^3\equiv1\), so \(x^{2021}+1\equiv x^2+1\equiv-x\). Thus \(R(2022)=\boxed{-2022}\).
The identity \(x^3-1=(x-1)(x^2+x+1)\) means that replacing any factor \(x^3\) by \(1\) preserves the remainder. Since \(2021=3\cdot673+2\), only \(x^2+1\) remains. Subtract one copy of the divisor to get \(-x\), whose degree is small enough to be the final remainder.` },
  { id: 30325, number: 325, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Remainder Theorem"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`\(S(x)\) has a remainder of 1 when divided by \(x+3\) and a remainder of 5 when divided by \(x+6\). Find the remainder when \(S(x)\) is divided by \(x^2+9x+18\).`, choices: [String.raw`\(-\frac{4x}{3}-3\)`,String.raw`\(\frac{-x+13}{2}\)`,"5",String.raw`\(\frac{3x+9}{4}\)`,"NOTA"], answer: "A",
    solution: String.raw`The remainder is linear, \(R(x)=ax+b\), with \(R(-3)=1\) and \(R(-6)=5\). Solving gives \(\boxed{R(x)=-\frac43x-3}\).
The divisor factors as \((x+3)(x+6)\), so the quotient term vanishes at both \(-3\) and \(-6\). The remainder has degree at most one and must pass through \((-3,1)\) and \((-6,5)\). Its slope is \((5-1)/(-6+3)=-4/3\), and substituting the first point gives \(1=4+b\).` },
  { id: 30326, number: 326, division: "Theta", topic: "Probability", difficulty: 5, methods: ["Geometric Probability"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`William draws an infinite unit square grid and drops a unit square whose sides always make \(45^\circ\) angles with the grid. Assume its center is uniformly distributed within one grid cell. What is the probability that the dropped square covers at least one grid corner?`, choices: [String.raw`\(\frac14\)`,String.raw`\(\frac12\)`,String.raw`\(\frac{9-4\sqrt2}{8}\)`,String.raw`\(2\sqrt2-2\)`,"NOTA"], answer: "D",
    solution: String.raw`Track the center uniformly in a single grid cell \([0,1]^2\). The rotated unit square has horizontal and vertical half-diagonals \(r=\sqrt2/2\). A grid corner is inside the square exactly when the sum of its horizontal and vertical distances from the center is at most \(r\).
In the lower left quarter of the cell, the nearest corner is \((0,0)\). The square misses every corner when \(x+y>r\). Inside this quarter, the boundary \(x+y=r\) meets the top edge at \(x=r-1/2\) and the right edge at \(y=r-1/2\). The missed region is therefore a right triangle at \((1/2,1/2)\) with each leg of length \(1/2-(r-1/2)=1-r\). The four quarters therefore give a total miss probability of \[4\cdot\frac12(1-r)^2=3-2\sqrt2.\] Subtracting from \(1\), the probability of covering at least one corner is \(\boxed{2\sqrt2-2}\), about \(0.8284\). This is choice D. A corner on the boundary does not affect the probability because the boundary has area zero.` },
  { id: 30327, number: 327, division: "Theta", topic: "Probability", difficulty: 5, methods: ["Expected Value"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`Tiger and Allan play a game guessing whether a positive number of marbles is odd or even. If a player guesses correctly, the game repeats with the same player; if wrong, the other player guesses. Each guess independently has a 50% chance of being correct. A player wins after guessing correctly three times in a row. What is the expected number of guesses a game will take?`, choices: ["8","14","16","30","NOTA"], answer: "B",
    solution: String.raw`Let \(E_n\) be the expected number of guesses still needed when the current player has \(n\) consecutive correct guesses. At \(n=3\) the game is over, so \(E_3=0\). Each turn costs one guess. With probability \(1/2\) the player advances to \(n+1\), and otherwise the other player starts at zero. Thus for \(n=0,1,2\),
\[E_n=1+\tfrac12 E_{n+1}+\tfrac12 E_0.\]
At \(n=0\), subtracting half of \(E_0\) from both sides gives \(E_1=E_0-2\). Working backward from \(E_3=0\) gives
\[\begin{aligned} E_2&=1+\tfrac12 E_0,\\ E_1&=1+\tfrac12 E_2+\tfrac12 E_0\\&=\tfrac32+\tfrac34 E_0.\end{aligned}\]
Equating the two expressions for \(E_1\) gives \(E_0/4=7/2\). Starting with no streak, the expected length is therefore \(\boxed{14}\) guesses.` },
  { id: 30328, number: 328, division: "Theta", topic: "Polynomials", difficulty: 4, methods: ["Vieta's Formulas"],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`Matthew's favorite cubic polynomial is \(M(x)=2x^3+5x^2-7x+4\) and has roots \(m_1,m_2,m_3\) (all distinct). Wetham's favorite cubic polynomial \(W(x)\) has roots \(\frac1{m_1},\frac1{m_2},\frac1{m_3}\). If \(M(0)=W(0)\), find \(W(2)\).`, choices: ["16","28","32","44","NOTA"], answer: "C",
    solution: String.raw`Reversing coefficients and scaling gives \(W(x)=k(4x^3-7x^2+5x+2)\). Since \(W(0)=M(0)=4\), \(k=2\), and \(W(2)=\boxed{32}\).
Reversal works because \(x^3M(1/x)=2+5x-7x^2+4x^3\) vanishes at each \(x=1/m_i\). None of the \(m_i\) is zero since \(M(0)=4\). The reversed polynomial has constant term \(2\), so it must be doubled. At \(x=2\) this gives \(2(32-28+10+2)=32\).` },
  { id: 30329, number: 329, division: "Theta", topic: "Combinatorics", difficulty: 1, methods: [],
    source: { competition: "2022 FAMAT State Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`Jae wants to make sure that he included the names he wanted on the test. So, he tries to list every distinct name written on this test in alphabetical order. How many distinct ways can he do this?`, choices: ["1","69","420","1337","NOTA"], answer: "A",
    solution: String.raw`There is only one alphabetical ordering of a fixed set of distinct names, so the answer is \(\boxed1\).
Once duplicates are removed, the alphabetically earliest name must be first. The earliest of the remaining names must be second, and the same rule fixes every later position. The total number of names therefore has no effect on the count.` },

  // FAMAT State Convention 2021, Theta Individual.
  { id: 30330, number: 330, division: "Theta", topic: "Combinatorics", difficulty: 1, methods: ["Multinomial Theorem"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`How many distinguishable permutations exist for the word \(\text{NATIONALS}\)?`, choices: ["90,210","90,720","181,440","362,880","NOTA"], answer: "B",
    solution: String.raw`There are 9 letters to permute, with two A's and two N's. Thus the number of distinguishable permutations is \(\frac{9!}{2!2!}=\boxed{90,720}\).
Temporarily label the two A's and the two N's to get \(9!\) arrangements. Each visible spelling corresponds to two ways to place the labels on the A's and independently two ways to label the N's. Removing the labels groups those arrangements into sets of \(2\cdot2=4\).` },
  { id: 30331, number: 331, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: ["Vieta's Formulas"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`Given that \(r_1\) is the only real root of \(f(x)=x^3-15x-126=0\) and \(r_2\) and \(r_3\) are complex roots of \(f(x)\), find \(\frac1{r_2}+\frac1{r_3}\).`, choices: [String.raw`\(-\frac7{150}\)`,String.raw`\(-\frac27\)`,String.raw`\(-\frac1{21}\)`,"1","NOTA"], answer: "B",
    solution: String.raw`Checking small integers gives \(r_1=6\). By Vieta's formulas, \(r_2+r_3=-6\) and \(r_1r_2r_3=126\), so \(r_2r_3=21\). Therefore \(\frac1{r_2}+\frac1{r_3}=\frac{r_2+r_3}{r_2r_3}=\boxed{-\frac27}\).
For a direct check, \(6^3-15(6)-126=0\) and division by \(x-6\) yields \(x^2+6x+21\). Its discriminant \(36-84\) is negative, so these two roots are exactly the nonreal pair. Their sum and product can be read straight from this quadratic.` },
  { id: 30332, number: 332, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`What is the area of the largest square that can be inscribed in the ellipse \(9x^2+16y^2=144\)?`, choices: [String.raw`\(\frac{576}{25}\)`,String.raw`\(\frac{144}{25}\)`,String.raw`\(\frac{25}{144}\)`,String.raw`\(\frac{25}{576}\)`,"NOTA"], answer: "A",
    solution: String.raw`The largest square is centered at the origin with vertices \((\pm t,\pm t)\). Substitution gives \(25t^2=144\). Its side length is \(2t\), so its area is \(4t^2=\boxed{\frac{576}{25}}\).
To justify maximality even for tilted squares, let the center be \((h,k)\) and the four offsets from it be \(\pm(u,v)\) and \(\pm(-v,u)\). The squared half-diagonal is \(u^2+v^2\), so the square has area \(A=2(u^2+v^2)\). Summing \(9x^2+16y^2\le144\) over the four vertices cancels the linear terms and gives \[36h^2+64k^2+25A\le576.\] Thus \(A\le576/25\) for every orientation, and the centered square above attains the bound.` },
  { id: 30333, number: 333, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`Let \(g(x)=2x^2-3x+4\). Find the distance from the vertex of this parabola to its focus.`, choices: ["2","1","0.5","0.125","NOTA"], answer: "D",
    solution: String.raw`Completing the square puts the parabola in the form \(y=2(x-h)^2+k\). Comparing \((x-h)^2=4p(y-k)\) gives \(4p=\frac12\), so the vertex-to-focus distance is \(p=\boxed{\frac18}=0.125\).
Completing the square explicitly gives \(y=2(x-3/4)^2+23/8\). The vertex is \((3/4,23/8)\). Dividing by \(2\) puts the square alone on the left, giving \((x-3/4)^2=\frac12(y-23/8)\). Since \(p>0\), the focus is \(1/8\) unit above the vertex at \((3/4,3)\).` },
  { id: 30334, number: 334, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: ["Row Operations"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`The following system of equations has exactly one solution \((x_1,x_2,x_3,x_4)\). Find \(x_2+x_4\).\[\begin{aligned}2x_1-3x_2+x_3-x_4&=4\\-5x_1+x_2-x_3+2x_4&=-1\\x_2-x_3-4x_4&=-20\\3x_1-x_2+x_3+x_4&=11\end{aligned}\]`, choices: ["7","6","3","-3","NOTA"], answer: "C",
    solution: String.raw`Adding all four equations cancels the \(x_1\)- and \(x_3\)-terms and gives \(-2x_2-2x_4=-6\). Hence \(x_2+x_4=\boxed3\).
To spot this shortcut, sum the coefficients in the two columns you want to eliminate. For \(x_1\) they total \(2-5+0+3=0\) and for \(x_3\) they total \(1-1-1+1=0\). The remaining columns both sum to \(-2\), producing exactly a multiple of the requested sum.` },
  { id: 30335, number: 335, division: "Theta", topic: "Functions", difficulty: 2, methods: ["Symmetry"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`Let \(f_1,f_2,\) and \(f_3\) be roots of \(F(x)=ax^3+bx^2+cx+d\), an odd function. Let \(g_1\) and \(g_2\) be two of the 5 roots of \(G(x)=\sqrt[5]{2}x^5-\sqrt[3]{3}x^3-2x^2+1\). Find the maximum possible value of \(f_1\cdot f_2\cdot f_3\cdot g_1\cdot g_2\).`, choices: ["1","0",String.raw`\(\sqrt2\)`,String.raw`\(-1+\sqrt2\)`,"NOTA"], answer: "B",
    solution: String.raw`An odd function has origin symmetry and must satisfy \(F(0)=0\). Thus one of \(f_1,f_2,f_3\) is 0, so the entire product is always \(\boxed0\).
In coefficient form the identity \(F(-x)=-F(x)\) forces the even-power coefficients \(b\) and \(d\) to vanish. Thus \(F(x)=x(ax^2+c)\), which exhibits the zero root directly. Every choice of two roots from the quintic gives the same product, so no comparison among those roots is needed.` },
  { id: 30336, number: 336, division: "Theta", topic: "Inequalities", difficulty: 2, methods: ["Absolute Value"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`How many integer solutions exist for the inequality \(\bigl||x-3|-4\bigr|\le7\)?`, choices: ["7","15","11","22","NOTA"], answer: "E",
    solution: String.raw`Since \(|x-3|-4\ge-4\), the lower bound is automatic. The upper bound gives \(|x-3|\le11\), so \(-8\le x\le14\). There are \(14-(-8)+1=23\) integer solutions, which is not listed. Thus the answer is \(\boxed{\text{NOTA}}\).
To count without subtracting endpoints, think of the integers within distance \(11\) of \(3\). There is the center \(3\) itself, plus the two integers \(3-j\) and \(3+j\) at each distance \(j=1,\ldots,11\). That gives \(1+2(11)=23\), including the two endpoints where equality holds.` },
  { id: 30337, number: 337, division: "Theta", topic: "Number Theory", difficulty: 4, methods: ["Base Conversion"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`When \(2020!\) is written in base 10, it has 5802 digits. When it is written in base \(b\), it has exactly half as many digits, where \(b\) is a perfect square. Compute the sum of the positive proper divisors of \(b\).`, choices: ["117","103","217","256","NOTA"], answer: "A",
    solution: String.raw`A base-100 digit represents exactly two base-10 digits, so \(b=100\) gives 2901 digits and is a perfect square. Its positive proper divisors are \(1,2,4,5,10,20,25,50\), whose sum is \(\boxed{117}\).
To rule out other square bases, a number with \(2901\) digits in base \(b\) must lie in \([b^{2900},b^{2901})\). For \(b\le81\), even \(81^{2901}=10^{5802}(0.81)^{2901}<10^{5801}\) since \(0.81^4<1/2\) and \(0.81^{16}<1/10\). For \(b\ge121\), the lower endpoint exceeds \(10^{5802}\) because \(1.21^{2900}\ge1+2900(0.21)>100\). Only the square \(100\) remains.` },
  { id: 30338, number: 338, division: "Theta", topic: "Geometry", difficulty: 5, methods: ["Tangency", "Pythagorean Theorem"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`Let triangle \(APX\) have a right angle at \(X\), and side lengths \(\overline{AX}=6\) and \(\overline{PX}=11\). Suppose a circle is to pass through point \(X\) such that it is tangent to side \(\overline{AP}\). What is the minimum area of this circle?`, choices: [String.raw`\(\frac{1024\pi}{169}\)`,String.raw`\(\frac{4356\pi}{157}\)`,String.raw`\(\frac{1089\pi}{157}\)`,String.raw`\(\frac{157\pi}{128}\)`,"NOTA"], answer: "C",
    solution: String.raw`Let \(T\) be the point where the circle touches \(AP\). The distance \(XT\) cannot be shorter than the perpendicular distance \(h\) from \(X\) to \(AP\). Since \(XT\) is a chord, it also cannot exceed the diameter. Both bounds become equalities by taking \(T\) at the foot of the altitude and centering the circle at the midpoint of \(XT\). The radius to \(T\) is then perpendicular to \(AP\), as required for tangency.
The smallest such circle has the altitude from \(X\) to \(AP\) as a diameter. If that altitude is \(h\), then \(\frac1{h^2}=\frac1{6^2}+\frac1{11^2}\), so \(h^2=\frac{4356}{157}\). Therefore the circle's area is \(\frac{\pi h^2}{4}=\boxed{\frac{1089\pi}{157}}\).` },
  { id: 30339, number: 339, division: "Theta", topic: "Geometry", difficulty: 2, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`The interior angle of a regular \(p\)-gon is \(176^\circ\). Consider a \((2p+1)\)-gon, then find the sum of the measures of its interior angles.`, choices: [String.raw`\(32{,}580^\circ\)`,String.raw`\(32{,}220^\circ\)`,String.raw`\(32{,}040^\circ\)`,String.raw`\(18{,}600^\circ\)`,"NOTA"], answer: "B",
    solution: String.raw`The exterior angle of the regular \(p\)-gon is \(4^\circ\), so \(p=360/4=90\). A \(181\)-gon has interior-angle sum \((181-2)180^\circ=\boxed{32{,}220^\circ}\).
The first polygon is regular, so all its exterior turns are equal and together make \(360^\circ\). Regularity is unnecessary for the second polygon. Dividing a convex \(181\)-gon into triangles from one vertex gives \(179\) triangles, which explains the factor \(181-2\) in the angle sum.` },
  { id: 30340, number: 340, division: "Theta", topic: "Complex Numbers", difficulty: 3, methods: ["Vieta's Formulas"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`Let the solutions of \(x^2+2x+10=0\) be \(p\) and \(q\). Compute \(\frac{p^4}{4}+\frac{q^4}{4}\).`, choices: ["7","24",String.raw`14+48i`,String.raw`14-48i`,"NOTA"], answer: "E",
    solution: String.raw`By Vieta, \(p+q=-2\) and \(pq=10\). Thus \(p^2+q^2=(p+q)^2-2pq=-16\), and \(p^4+q^4=(p^2+q^2)^2-2p^2q^2=256-200=56\). The requested value is \(14\), which is not listed, so the answer is \(\boxed{\text{NOTA}}\).
One can check the cancellation using the roots \(-1\pm3i\). Their squares are \(-8\mp6i\), so their fourth powers are \(28\pm96i\). The imaginary parts cancel when added, giving \((28+28)/4=14\). This explains why a nonreal choice cannot be the sum.` },
  { id: 30341, number: 341, division: "Theta", topic: "Number Theory", difficulty: 2, methods: ["Modular Arithmetic"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`What are the last two digits of \(7^{2020}\)?`, choices: ["07","01","49","43","NOTA"], answer: "B",
    solution: String.raw`The last two digits of powers of 7 repeat every 4 powers: \(07,49,43,01\). Since \(2020\equiv0\pmod4\), the last two digits are \(\boxed{01}\).
A compact verification is \(7^4=2401=24\cdot100+1\). Since \(2020=4\cdot505\), the number is \((2401)^{505}\), which has remainder \(1\) modulo \(100\). Writing the remainder with two digits gives \(01\).` },
  { id: 30342, number: 342, division: "Theta", topic: "Quadratics", difficulty: 3, methods: ["Discriminant Test"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`Let \(p(x)=\displaystyle\sum_{k=1}^{16}[(x-k)(x-2k)]\). Describe the roots of \(p(x)\).`, choices: ["Two positive reals","Two negative reals","One positive, one negative","Two non-reals","NOTA"], answer: "D",
    solution: String.raw`Each summand is \(x^2-3kx+2k^2\). There are \(16\) copies of \(x^2\), while \(\sum_{k=1}^{16}k=16\cdot17/2=136\) and \(\sum_{k=1}^{16}k^2=16\cdot17\cdot33/6=1496\). Thus the linear coefficient is \(-3(136)\) and the constant is \(2(1496)\). Dividing by the nonzero common factor \(8\) preserves the roots.
Expanding the sum gives \(p(x)=16x^2-408x+2992=8(2x^2-51x+374)\). Its discriminant is \((-51)^2-4(2)(374)=-391<0\), so it has \(\boxed{\text{two non-real roots}}\).` },
  { id: 30343, number: 343, division: "Theta", topic: "Sequences", difficulty: 3, methods: ["Geometric Sequence"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`The product of the first five terms of a geometric sequence is 1024. If the second term is 3, find the fifth term.`, choices: ["2","4","8","16","NOTA"], answer: "E",
    solution: String.raw`Let the middle term be \(a\). The product of the five terms is \(a^5=1024\), so \(a=4\). Since the second term is \(a/r=3\), \(r=4/3\). The fifth term is \(ar^2=\frac{64}{9}\), which is not listed, so the answer is \(\boxed{\text{NOTA}}\).
To see why the middle term controls the product, write the five terms as \(a/r^2,a/r,a,ar,ar^2\). The first and last multiply to \(a^2\), as do the second and fourth. This leaves \(a^2\cdot a^2\cdot a=a^5\). The nonzero product ensures these divisions by \(r\) are valid.` },
  { id: 30344, number: 344, division: "Theta", topic: "Functions", difficulty: 3, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`Which of the following statements must be true given that \(f\) is a function that satisfies the following properties?\[\begin{aligned}&\text{I. } f(x)\ge0\text{ for all }x\ge0\\&\text{II. } f(x+y)=\frac{yf(x)+xf(y)}2\end{aligned}\]`, choices: [String.raw`\(f(x)=0\)`,String.raw`\(f(0)=1\)`,String.raw`\(f(x)\text{ is not bounded above}\)`,String.raw`\(f(1)=-1\)`,"NOTA"], answer: "A",
    solution: String.raw`Set \(x=y=0\) in property II to get \(f(0)=0\). Then set \(y=0\): \(f(x)=\frac{x f(0)}2=0\) for every \(x\). Thus \(\boxed{f(x)=0}\).
The zero function really does meet both requirements. Its values are nonnegative, and both sides of the second identity equal zero for every pair \(x,y\). This check shows the conditions are consistent and that the second one alone already forces the answer.` },
  { id: 30345, number: 345, division: "Theta", topic: "Algebra", difficulty: 3, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`Let \(a,b\) be integers satisfying \(a=\sqrt{42+a}\) and \(b=\sqrt[3]{-2+5b}\). Find the discriminant of \(y=x^2+bx-a\).`, choices: ["16","32","56","-24","NOTA"], answer: "B",
    solution: String.raw`Squaring the first equation gives \(a^2=42+a\). Factoring, we get \(a^2-a-42=(a-7)(a+6)=0\) gives \(a=7\) since a square root is nonnegative. Cubing the second equation and moving all terms to the left gives \[b^3-5b+2=(b-2)(b^2+2b-1)=0.\] Its roots are \(2\) and \(-1\pm\sqrt2\), so only \(2\) is an integer. Using these two integer values gives the discriminant \(b^2-4(1)(-a)=4+28=\boxed{32}\).` },
  { id: 30346, number: 346, division: "Theta", topic: "Probability", difficulty: 4, methods: ["Inclusion-Exclusion"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`Compute the probability that in a given distinguishable permutation of the letters of \(\text{SCAROLINA}\), the C appears next to an A.`, choices: [String.raw`\(\frac1{18}\)`,String.raw`\(\frac29\)`,String.raw`\(\frac{16}{9!}\)`,String.raw`\(\frac1{9!}\)`,"NOTA"], answer: "E",
    solution: String.raw`There are \(9!/2!\) distinguishable permutations. Treating CA or AC as a block gives \(8!\) arrangements of each type, but the \(7!\) arrangements containing the block ACA are counted twice. Thus the probability is \(\frac{2\cdot8!-7!}{9!/2!}=\frac5{12}\), which is not listed. Therefore the answer is \(\boxed{\text{NOTA}}\).
A position count gives the same probability. Choose a position for C and two of the other eight for the A's, for \(9\binom82\) equally likely choices. If C is at an end, the A's can avoid it in \(\binom72\) ways. In an interior position they can avoid it in \(\binom62\) ways. Thus the probability of at least one adjacent A is \(1-\frac{2\binom72+7\binom62}{9\binom82}=5/12\).` },
  { id: 30347, number: 347, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`Alex was the only person absent on quiz day in Mr. Friedlander's class. Without him, the class average was 87. Once he made up the quiz with a score of 99, the class average increased to 89. How many total people are in Mr. Friedlander's class?`, choices: ["10","8","7","6","NOTA"], answer: "D",
    solution: String.raw`Let \(n\) be the number of students who took the quiz before Alex. Then \(87n+99=89(n+1)\), so \(n=5\). Including Alex, the class has \(\boxed6\) students.
Relative to the new average of \(89\), Alex is \(99-89=10\) points above the target. The other students average \(89-87=2\) points below it, so \(10/2=5\) earlier students exactly balance his surplus. The total must also include Alex.` },
  { id: 30348, number: 348, division: "Theta", topic: "Geometric Series", difficulty: 2, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`Let \(f(x)=\displaystyle\sum_{n=1}^{2020}2^n x^n\), then find the nearest integer to \(\frac{f(1)}{2^{2019}}\).`, choices: ["8","4","2","1","NOTA"], answer: "B",
    solution: String.raw`The geometric sum is \(f(1)=2+4+\cdots+2^{2020}=2^{2021}-2\). Hence \(\frac{f(1)}{2^{2019}}=4-\frac2{2^{2019}}\), whose nearest integer is \(\boxed4\).
The missing amount from \(4\) is \(2/2^{2019}=1/2^{2018}\), strictly smaller than \(1/2\). Thus the quotient lies between \(3.5\) and \(4\). The subtracted \(2\) in the sum comes from starting at \(2^1\) instead of \(2^0\).` },
  { id: 30349, number: 349, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`Which of the following statements about functions are always true?\[\begin{aligned}&\text{I. A function can have a greatest lower bound but no minimum.}\\&\text{II. An odd function can be constant.}\\&\text{III. A function that passes the vertical line test is invertible.}\\&\text{IV. A function can intersect its inverse infinitely many times.}\end{aligned}\]`, choices: ["I, II, IV","I, II, III, IV","I, IV","II, III, IV","NOTA"], answer: "A",
    solution: String.raw`I is true, for example \(e^x\) has greatest lower bound 0 but no minimum. II is true because the zero function is odd and constant. III is false because the vertical line test only establishes that a relation is a function, not that it is one-to-one. IV is true because \(y=x\) is its own inverse. Thus \(\boxed{\text{I, II, IV}}\).
For a concrete counterexample to III, \(f(x)=x^2\) on all real numbers passes the vertical line test but gives \(f(-2)=f(2)=4\). Reversing the input and output would assign two values to \(4\). This is why the horizontal line test matters when deciding whether a function has an inverse on its range.` },
  { id: 30350, number: 350, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`Find the area bounded by the graphs of \(y=\frac{x}{2}-3\), \(y=2x-18\), and the line \(y=-2\).`, choices: ["24","12","6","3","NOTA"], answer: "B",
    solution: String.raw`The first line meets \(y=-2\) at \(x=2\), and the second meets it at \(x=8\), so the triangle's base is 6. The slanted lines meet at \((10,2)\), giving height 4. Thus the area is \(\frac12(6)(4)=\boxed{12}\).
Equating the two slanted lines gives \(x/2-3=2x-18\), or \(15=3x/2\). Hence \(x=10\) and \(y=2\). The foot of the altitude is \((10,-2)\), outside the base segment from \((2,-2)\) to \((8,-2)\). The area formula still uses the perpendicular distance to the extended base line, which is \(2-(-2)=4\).` },
  { id: 30351, number: 351, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: ["Absolute Value", "Vieta's Formulas"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`Find the sum of the solutions to \(\lvert10x^2-30x+20\rvert=x\).`, choices: [String.raw`\(\frac{31}{10}\)`,String.raw`\(\frac{29}{10}\)`,String.raw`\(\frac{41}{10}\)`,String.raw`\(\frac{17}{10}\)`,"NOTA"], answer: "E",
    solution: String.raw`The two cases are \(10x^2-30x+20=x\), whose roots sum to \(31/10\), and \(10x^2-30x+20=-x\), whose roots sum to \(29/10\). All four roots satisfy their respective sign conditions, so the total is \(6\), which is not listed. Thus the answer is \(\boxed{\text{NOTA}}\).
For either sign, a candidate solves the absolute value equation precisely when \(x\ge0\). The discriminants are \(31^2-800=161\) and \(29^2-800=41\), both positive. Each pair of roots has product \(20/10=2\) and positive sum, so both roots in each pair are positive. A common root would require \(x=-x\), but \(0\) fails the original equation. Thus all four roots are distinct and valid.` },
  { id: 30352, number: 352, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Pythagorean Theorem"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`Two parallel chords with length 8 and 10 lie within a circle such that the center of the circle is between them. Let the distance from the center to the shorter chord be \(m\) and the distance to the longer chord be \(n\). Given that \(m+n=10\), find \(mn\).`, choices: ["10","100",String.raw`\(\frac{9919}{400}\)`,String.raw`\(\frac{10081}{400}\)`,"NOTA"], answer: "C",
    solution: String.raw`Perpendiculars from the center bisect the chords, so \(m^2+4^2=r^2\) and \(n^2+5^2=r^2\). Thus \((m-n)(m+n)=9\), giving \(m-n=9/10\). With \(m+n=10\), \(m=109/20\) and \(n=91/20\), so \(mn=\boxed{\frac{9919}{400}}\).
The longer chord is closer to the center, consistent with \(m-n>0\). To obtain the product directly, subtract the squared difference from the squared sum. This gives \(4mn=(m+n)^2-(m-n)^2=100-81/100\), hence \(mn=9919/400\).` },
  { id: 30353, number: 353, division: "Theta", topic: "Simplification", difficulty: 3, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`The quantity \(\sqrt{4+\sqrt{12}}\) can be written as \(\sqrt a+\sqrt b\), where \(a\) is not prime and \(b\) is not divisible by the square of any prime. Compute \((10b+a)^{b-a}\).`, choices: ["961","441","121","1","NOTA"], answer: "A",
    solution: String.raw`Squaring \(\sqrt a+\sqrt b\) gives \(a+b+2\sqrt{ab}=4+\sqrt{12}\). Thus \(a+b=4\) and \(ab=3\). The conditions select \(a=1,b=3\), so \((10b+a)^{b-a}=31^2=\boxed{961}\).
For integer \(a,b\), the irrational part must come from \(2\sqrt{ab}\), so \(2\sqrt{ab}=\sqrt{12}\) and \(ab=3\). The two numbers are the roots of \(t^2-4t+3=(t-1)(t-3)\). The number \(1\) is not prime and \(3\) has no square prime factor, fixing their order.` },
  { id: 30354, number: 354, division: "Theta", topic: "Number Theory", difficulty: 4, methods: ["Base Conversion"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`Rational number \(r\) is the largest number less than 1 whose base 5 expansion has two distinct repeating digits, \(r=0.\overline{ABABAB\ldots}_5\). Written as a reduced fraction, \(r=\frac pq\). Compute \(p+q\).`, choices: ["47","24","39","95","NOTA"], answer: "A",
    solution: String.raw`The largest possible distinct repeating digits are \(A=4\) and \(B=3\), so \(r=0.\overline{43}_5\). Therefore \(r=\frac{(43)_5}{5^2-1}=\frac{23}{24}\), and \(p+q=\boxed{47}\).
Multiplication by \(5^2=25\) shifts the repeating block two places left, giving \(25r=(43)_5+r\). The fractional tails cancel upon subtraction, so \(24r=4\cdot5+3=23\). Consecutive integers \(23\) and \(24\) are coprime, so no further reduction changes the sum.` },
  { id: 30355, number: 355, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Pythagorean Theorem"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`Quadrilateral \(LMAO\) is a kite with \(LM=MA=5\), \(LA=8\), and \(MO=11\). Compute the length of \(LO\).`, choices: [String.raw`\(4\sqrt3\)`,"8",String.raw`\(4\sqrt5\)`,String.raw`\(4\sqrt6\)`,"NOTA"], answer: "C",
    solution: String.raw`Let the diagonals \(LA\) and \(MO\) meet at \(X\). In a kite, \(MO\) perpendicularly bisects \(LA\), so \(LX=4\). From right triangle \(LMX\), \(MX=3\), hence \(XO=11-3=8\). Therefore \(LO=\sqrt{4^2+8^2}=\boxed{4\sqrt5}\).
The perpendicular bisector follows from the equal distances to \(L\) and \(A\). Both \(M\) and \(O\) are equidistant from those endpoints, so their connecting line is the perpendicular bisector. The first right triangle has hypotenuse \(5\) and leg \(4\), giving \(MX=\sqrt{25-16}=3\). This uses the usual convex kite, with \(X\) between \(M\) and \(O\).` },
  { id: 30356, number: 356, division: "Theta", topic: "Inequalities", difficulty: 3, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`In interval notation, what is the solution set of the inequality \(\frac{x+2}{x-3}\le5\)?`, choices: [String.raw`\((-\infty,-3)\cup[5,\infty)\)`,String.raw`\((-\infty,-3]\cup\left[\frac{17}{4},\infty\right)\)`,String.raw`\((-\infty,\infty)\)`,String.raw`\((-\infty,3)\cup\left[\frac{17}{4},\infty\right)\)`,"NOTA"], answer: "D",
    solution: String.raw`Moving everything to one side gives \(\frac{-4x+17}{x-3}\le0\). Its critical values are \(3\), where the expression is undefined, and \(17/4\), where it is zero. A sign chart gives \(\boxed{(-\infty,3)\cup\left[\frac{17}{4},\infty\right)}\).
For \(x<3\) the numerator \(17-4x\) is positive and the denominator is negative. Between \(3\) and \(17/4\) both are positive, so that interval fails. Above \(17/4\) the numerator is negative and the denominator positive. The equality case belongs at \(17/4\), while dividing by zero always excludes \(3\).` },
  { id: 30357, number: 357, division: "Theta", topic: "Polynomials", difficulty: 4, methods: ["Vieta's Formulas"],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`The roots of \(d(x)=x^3-9x^2+21x+D\) form an arithmetic progression. Find the sum of the reciprocals of the roots of \(d(x)\).`, choices: ["9",String.raw`\(\frac{10}{3}\)`,String.raw`\(\frac73\)`,"21","NOTA"], answer: "C",
    solution: String.raw`Write the roots as \(p-r,p,p+r\). Their sum is \(3p=9\), so \(p=3\). Substituting \(x=3\) into the polynomial gives \(27-81+63+D=0\), hence \(D=-9\). By Vieta's formulas, the sum of the reciprocals is \(\frac{21}{-D}=\boxed{\frac73}\).
For roots \(u,v,w\), putting the reciprocals over a common denominator gives \[\frac1u+\frac1v+\frac1w=\frac{uv+uw+vw}{uvw}.\] In the expansion of \((x-u)(x-v)(x-w)\) the numerator is the coefficient of \(x\) and the denominator is the negative of the constant term. Here \(uvw=9\ne0\), so every reciprocal exists.` },
  { id: 30358, number: 358, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`For this question, \(\lfloor x\rfloor\) means "the greatest integer less than or equal to \(x\)." The smallest \(x\) that satisfies the equation \(\left\lfloor\lfloor x\rfloor+0.5\right\rfloor=20\) is the positive square root of what number?`, choices: ["324","361","441","484","NOTA"], answer: "E",
    solution: String.raw`Because \(\lfloor x\rfloor\) is an integer, \(\left\lfloor\lfloor x\rfloor+0.5\right\rfloor=\lfloor x\rfloor\). Thus the smallest \(x\) is 20, which is the positive square root of 400. Since 400 is not listed, the answer is \(\boxed{\text{NOTA}}\).
Writing \(m=\lfloor x\rfloor\) makes the boundaries explicit. Since \(m\le m+0.5<m+1\), the outer floor returns \(m\). Therefore the full solution set is \(20\le x<21\). In particular, \(19.5\) would already have been rounded down to \(19\) by the inner floor.` },
  { id: 30359, number: 359, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: { competition: "2021 FAMAT State Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`Given that \(\log2=a\) and \(\log3=b\), express \(\log375\) in terms of \(a\) and \(b\).`, choices: [String.raw`\(\frac{3-a}{b}\)`,String.raw`b-3a+3`,String.raw`3ab-b`,String.raw`a+3b-3`,"NOTA"], answer: "B",
    solution: String.raw`Since \(375=3\cdot5^3\), \(\log375=b+3\log5\). Also \(\log5=\log(10/2)=1-a\). Therefore \(\log375=b+3(1-a)=\boxed{b-3a+3}\).
Another way to use only the given logarithms is to multiply \(375\) by \(8\) to get \(3000\). Taking common logarithms gives \(\log375+3a=b+3\) since \(8=2^3\) and \(3000=3\cdot10^3\). Subtracting \(3a\) isolates the requested value.` },

  // 2025 MAO National Convention, Theta Individual.
  { id: 30360, number: 360, division: "Theta", topic: "Systems of Equations", difficulty: 1, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`The Snowman has 2 bags of nuts. He knows the mixture in bag 1 is 60% walnuts and 40% pecans. Bag 2 contains pecans only. If The Snowman wants 20 pounds of nuts, 36% of them walnuts, how many pounds of nuts from bag 1 should he combine with nuts from bag 2?`, choices: ["8","10","12","16","NOTA"], answer: "C",
    solution: String.raw`The final mixture must contain \(0.36(20)=7.2\) pounds of walnuts. If \(x\) pounds come from bag 1, then those walnuts weigh \(0.60x\) pounds; bag 2 contributes no walnuts. Thus \(0.60x=7.2\), so \(x=\boxed{12}\) pounds.
Check the mixture using the other ingredient. The remaining \(20-12=8\) pounds come entirely from bag 2. The pecans therefore weigh \(0.40(12)+8=12.8\) pounds, which is \(12.8/20=0.64\) of the total, exactly the complement of the target walnut fraction.` },
  { id: 30361, number: 361, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`Find the number of integers \(K\) that satisfy the inequality \(2025!+17<K<2025!+76\).`, choices: ["58","59","60","76","NOTA"], answer: "A",
    solution: String.raw`Because both endpoints are integers and the inequalities are strict, \(K-2025!\) can be any integer from 18 through 75. The inclusive count is \(75-18+1=\boxed{58}\).
Translation by an integer preserves the spacing and count of integers. The endpoints are \(76-17=59\) unit steps apart. A chain of \(59\) steps has \(60\) endpoints and intermediate points altogether, and excluding the two endpoints leaves \(58\).` },
  { id: 30362, number: 362, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: ["Conjugates", "Vieta's Formulas"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`A quadratic equation of the form \(ax^2+bx+c=0\), with real coefficients and \(a>0\), has a solution of \(\frac{-3-i\sqrt2}{2}\). Find the coefficient of the linear term if the coefficients are relatively prime and \(a>0\).`, choices: ["-12","-6","6","12","NOTA"], answer: "D",
    solution: String.raw`A polynomial with real coefficients must also have the conjugate root \(\frac{-3+i\sqrt2}{2}\). Their sum is \(-3\) and their product is \(\frac{9+2}{4}=\frac{11}{4}\), so the monic quadratic is \(x^2+3x+\frac{11}{4}=0\). Multiplying by 4 gives the relatively prime integer coefficients \(4x^2+12x+11=0\); hence \(b=\boxed{12}\).
You can also start from the given root and write \(2x+3=-i\sqrt2\). Squaring gives \((2x+3)^2=-2\), which expands to \(4x^2+12x+11=0\). The coefficients have no common divisor greater than one and the leading coefficient is positive, fixing the required scaling.` },
  { id: 30363, number: 363, division: "Theta", topic: "Inverse Functions", difficulty: 2, methods: ["Inverse Functions"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`Find \(g^{-1}(4)\) if \(g(x)=\sqrt{\frac{x-1}{5}}+7\).`, choices: ["No solution",String.raw`\(\frac{35+\sqrt{15}}5\)`,"46","50","NOTA"], answer: "A",
    solution: String.raw`For every input in the domain, \(\sqrt{\frac{x-1}{5}}\ge0\), so \(g(x)\ge7\). Therefore 4 is not in the range of \(g\), and there is \(\boxed{\text{no solution}}\) to \(g(x)=4\).
Attempting to solve \(g(x)=4\) gives \(\sqrt{(x-1)/5}=-3\). Squaring at this point would produce the listed value \(x=46\), but it loses the sign restriction. Substituting back gives \(g(46)=\sqrt9+7=10\), so \(46\) is extraneous.` },
  { id: 30364, number: 364, division: "Theta", topic: "Matrices", difficulty: 2, methods: ["Determinant", "Matrix Inverse"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`Given matrix \(A=\begin{bmatrix}2&2\\-1&4\end{bmatrix}\), find the value of the determinant of \(3A^{-1}\).`, choices: [String.raw`\(\frac3{10}\)`,String.raw`\(\frac9{10}\)`,String.raw`\(\frac{13}{10}\)`,String.raw`\(\frac95\)`,"NOTA"], answer: "B",
    solution: String.raw`First, \(\det A=2(4)-2(-1)=10\), so \(\det(A^{-1})=1/10\). Multiplying a \(2\times2\) matrix by 3 multiplies its determinant by \(3^2\). Hence \(\det(3A^{-1})=9\det(A^{-1})=\boxed{\frac9{10}}\).
The scaling factor appears once for each row. In a determinant \(ad-bc\), both products use two entries, so after multiplying the matrix by \(3\) each product gains a factor of \(9\). The reciprocal rule follows from \(\det(A)\det(A^{-1})=\det(I)=1\).` },
  { id: 30365, number: 365, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Pythagorean Theorem"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`A sphere of radius 2 is inscribed in a right circular cone whose height is 12. Find the radius of the cone.`, choices: [String.raw`\(\sqrt6\)`,"2.4","3","6","NOTA"], answer: "A",
    solution: String.raw`An axial cross-section is an isosceles triangle with height 12, half-base \(R\), equal side \(\ell=\sqrt{R^2+144}\), and incircle radius 2. Its area is \(12R\) and semiperimeter is \(R+\ell\), so \(2=\frac{12R}{R+\ell}\). Thus \(\ell=5R\). Squaring \(\sqrt{R^2+144}=5R\) gives \(24R^2=144\), so the cone radius is \(R=\boxed{\sqrt6}\).
For the area relation, connect the incircle's center to all three vertices of the cross-section. The resulting triangles have bases \(2R,\ell,\ell\) and common height \(2\) because each side is tangent to the circle. Their total area is \(\frac12(2)(2R+2\ell)=2(R+\ell)\), which must equal \(\frac12(2R)(12)\).` },
  { id: 30366, number: 366, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`A parabola with a vertical directrix passes through the point \((3,3)\) and has its vertex at \((4,1)\). What is the sum of the \(y\)-intercepts?`, choices: ["0","2","4","8","NOTA"], answer: "B",
    solution: String.raw`A vertical directrix means the parabola has a horizontal axis, so its equation is \((y-1)^2=4p(x-4)\). Substituting \((3,3)\) gives \(4=4p(-1)\), hence \(p=-1\). At a \(y\)-intercept, \(x=0\), so \((y-1)^2=16\), giving \(y=5\) and \(y=-3\). Their sum is \(\boxed2\).
Symmetry alone predicts the sum. A horizontal axis through the vertex is the line \(y=1\). Since the parabola passes through a point to the left of the vertex, it opens left and crosses \(x=0\) twice. The two \(y\) values must be equally far above and below \(1\), so their sum is \(2(1)\).` },
  { id: 30367, number: 367, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Geometric Sequence"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`Wiggie started a math team with 10 kids, and it has grown exponentially to 160 kids after 8 years. How many members (rounded to the nearest integer) will it have after the 9th year if the pattern continues?`, choices: ["224","226","240","320","NOTA"], answer: "B",
    solution: String.raw`If the annual growth factor is \(r\), then \(10r^8=160\), so \(r^8=16\) and \(r=\sqrt2\). After the ninth year the team has \(160\sqrt2\approx226.27\) members, which rounds to \(\boxed{226}\).
The total increase is a factor of \(160/10=16=2^4\), representing four doublings in eight years. Each doubling thus takes two years. Equal growth factors in the two years must multiply to \(2\), making the positive factor for one additional year \(\sqrt2\).` },
  { id: 30368, number: 368, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`In rectangle \(MRLU\), point \(F\) lies on side \(\overline{LU}\) such that the area of triangle \(LRF\) minus the area of triangle \(MUF\) equals the area of triangle \(MFR\) minus the area of triangle \(LRF\). If the area of triangle \(MUF\) equals 8, what is the area of triangle \(MRF\)?`, choices: [String.raw`\(\frac{40}{3}\)`,"16","20","24","NOTA"], answer: "D",
    solution: String.raw`The three triangles \(MUF\), \(LRF\), and \(MRF\) partition the rectangle. Because \(MRF\) has base \(MR\) and the rectangle's full height, it occupies half the rectangle; the other two triangles occupy the other half. Thus \([MRF]=[MUF]+[LRF]\). Let \([LRF]=x\). The given condition becomes \(x-8=(x+8)-x=8\), so \(x=16\). Therefore \([MRF]=8+16=\boxed{24}\).
The equal differences say that the three areas in the order \(MUF,LRF,MRF\) form an arithmetic progression. Write them as \(8,8+d,8+2d\). Since the last equals the sum of the first two, \(8+2d=8+(8+d)\), giving \(d=8\) and areas \(8,16,24\).` },
  { id: 30369, number: 369, division: "Theta", topic: "Probability", difficulty: 2, methods: ["Complement Rule"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`A permutation of the letters in MRWIGYLU is selected at random. What is the probability that there is a vowel among the first five letters? (I and U are the only vowels)`, choices: [String.raw`\(\frac3{28}\)`,String.raw`\(\frac3{14}\)`,String.raw`\(\frac{11}{14}\)`,String.raw`\(\frac{25}{28}\)`,"NOTA"], answer: "D",
    solution: String.raw`Only the positions of I and U matter. Their two positions are equally likely to be any of the \(\binom82=28\) pairs of positions. The complement event has both vowels among the last three positions, which can occur in \(\binom32=3\) ways. Therefore the desired probability is \(1-\frac3{28}=\boxed{\frac{25}{28}}\).
Equivalently, place I first. It has probability \(3/8\) of landing in the last three positions. Given that placement, only two of the seven open positions are still in the last three, so U lands there with probability \(2/7\). Multiplying gives \((3/8)(2/7)=3/28\) for no vowel in the first five.` },
  { id: 30370, number: 370, division: "Theta", topic: "Number Theory", difficulty: 3, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`There are some integral ordered pairs \((M,U)\) with \(M<U\) that satisfy \(M^2+U^2=25\). Find the sum of all possible distinct values of \(M\).`, choices: ["-6","0","3","7","NOTA"], answer: "E",
    solution: String.raw`The integer points on \(M^2+U^2=25\) use \((|M|,|U|)=(0,5),(3,4),(4,3),\) or \((5,0)\). Imposing \(M<U\) leaves the possible first coordinates \(M\in\{-5,-4,-3,0,3\}\). Their sum is \(-5-4-3+0+3=-9\), which is not listed, so the answer is \(\boxed{\text{NOTA}}\).
For each candidate \(M\), it suffices to test the largest possible \(U\), namely \(\sqrt{25-M^2}\). If even that value is at most \(M\), the negative choice cannot work either. This discards \(M=4\) and \(M=5\). A value like \(M=-4\) works with both \(U=3\) and \(U=-3\), yet contributes only once to the requested sum.` },
  { id: 30371, number: 371, division: "Theta", topic: "Geometry", difficulty: 4, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`Find the area of the intersection of the graphs of \((x+1)^2+y^2\le2\) and \((x-1)^2+y^2\le2\).`, choices: [String.raw`\(\pi-2\)`,String.raw`\(2\pi-2\)`,String.raw`\(\pi+2\)`,String.raw`\(2\pi\)`,"NOTA"], answer: "A",
    solution: String.raw`The two disks have radius \(\sqrt2\), centers \((-1,0)\) and \((1,0)\), and intersection points \((0,\pm1)\). At each center, the radii to those points are perpendicular, so half of the lens is a \(90^\circ\) sector minus a right triangle. One sector has area \(\frac14\pi(\sqrt2)^2=\frac\pi2\), while the triangle has area \(\frac12(\sqrt2)(\sqrt2)=1\). Doubling gives \(2(\frac\pi2-1)=\boxed{\pi-2}\).
Subtracting the two boundary equations cancels \(y^2\) and leaves \(4x=0\), so the common chord lies on \(x=0\). Substitution gives \(y^2=1\). From the left center the two radius vectors are \((1,1)\) and \((1,-1)\), with slopes \(1\) and \(-1\). This proves the sector angle is \(90^\circ\), and reflection across the chord gives the other half of the lens.` },
  { id: 30372, number: 372, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Law of Cosines"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`Triangle \(ZLU\) is isosceles with \(ZL=ZU\) and \(LU=\sqrt3-1\). If the degree measure of angle \(LZU\) is 30, compute the value of \((ZL)^6\).`, choices: [String.raw`\(\frac1{64}\)`,String.raw`\(\frac18\)`,"8",String.raw`\(\frac1{512}\)`,"NOTA"], answer: "C",
    solution: String.raw`Let \(ZL=ZU=s\). Applying the Law of Cosines to the \(30^\circ\) vertex angle gives \((\sqrt3-1)^2=s^2+s^2-2s^2\cos30^\circ=s^2(2-\sqrt3)\). Since \((\sqrt3-1)^2=4-2\sqrt3=2(2-\sqrt3)\), we get \(s^2=2\). Therefore \(s^6=(s^2)^3=\boxed8\).
Dropping the altitude from \(Z\) provides a half-angle check. It bisects the base and the vertex angle, so \(LU=2s\sin15^\circ\). Since \(4\sin^2 15^\circ=2(1-\cos30^\circ)=2-\sqrt3\), squaring again gives \(LU^2=s^2(2-\sqrt3)\).` },
  { id: 30373, number: 373, division: "Theta", topic: "Number Theory", difficulty: 4, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`What is the \(2025^{\text{th}}\) smallest positive integer that gains an extra digit in length when doubled?`, choices: ["6469","6470","6471","6472","NOTA"], answer: "A",
    solution: String.raw`Among the \(d\)-digit positive integers, exactly those from \(5\cdot10^{d-1}\) through \(10^d-1\) gain a digit when doubled, giving \(5\cdot10^{d-1}\) such integers. There are \(5+50+500=555\) with at most three digits. The desired number is therefore the \((2025-555)=1470\)th qualifying four-digit integer, starting at 5000: \(5000+1469=\boxed{6469}\).
The threshold comes from \(2n\ge10^d\), the first number with \(d+1\) digits. For a rank check, the qualifying four-digit numbers up through \(6469\) total \(6469-5000+1=1470\). Including the \(555\) earlier values gives \(2025\), and stopping at \(6468\) would give only \(2024\).` },
  { id: 30374, number: 374, division: "Theta", topic: "Geometry", difficulty: 5, methods: ["Angle Chasing"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`In pentagon \(JWIGS\), angles \(I\) and \(S\) are both right angles and the degree measure of angle \(G\) is 120. If \(JS=WI=18\), \(JW=12\), and \(GS=IG\), what is \(GS\)?`, choices: [String.raw`\(\frac{15}{2}\)`,String.raw`\(5\sqrt3\)`,String.raw`\(\frac{15\sqrt3}{2}\)`,String.raw`\(10\sqrt3\)`,"NOTA"], answer: "D",
    solution: String.raw`Connect \(I\) to \(S\). Triangle \(IGS\) is isosceles with vertex angle \(120^\circ\), so its base angles are \(30^\circ\). Because the pentagon angles at \(I\) and \(S\) are \(90^\circ\), the angles between \(IS\) and each of \(IW,SJ\) are \(60^\circ\). Thus \(JWIS\) is an isosceles trapezoid with legs 18 and shorter base \(JW=12\). Each leg contributes \(18\cos60^\circ=9\) horizontally, so \(IS=12+9+9=30\). In the \(30\)-\(30\)-\(120\) triangle, \(IS=GS\sqrt3\); hence \(GS=30/\sqrt3=\boxed{10\sqrt3}\).
To see why the two bases are parallel, project \(W\) and \(J\) onto \(IS\). Both projections have the same perpendicular height \(18\sin60^\circ\) above the base. For the final length, drawing the altitude from \(G\) to \(IS\) creates two right triangles with angle \(60^\circ\) at \(G\), so \(IS/2=GS\sin60^\circ=GS\sqrt3/2\).` },
  { id: 30375, number: 375, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`The interior angles of a convex polygon form an arithmetic sequence with a common difference of 4 degrees. If the largest interior angle measures 172 degrees, what is the number of sides of the polygon?`, choices: ["8","9","12","15","NOTA"], answer: "C",
    solution: String.raw`The corresponding exterior angles form an arithmetic sequence with difference 4 when written in increasing order. Since the largest interior angle is \(172^\circ\), the smallest exterior angle is \(8^\circ\), so the exterior angles are \(8,12,\ldots,8+4(n-1)\). Their sum is 360: \(\frac n2[8+8+4(n-1)]=360\), or \(n(n+3)=180\). The positive solution is \(n=\boxed{12}\).
The quadratic factors as \(n^2+3n-180=(n-12)(n+15)\). The negative root cannot count sides. At \(n=12\) the largest exterior angle is \(8+4(11)=52\) degrees, so the interior angles run from \(128^\circ\) to \(172^\circ\) and are all consistent with convexity.` },
  { id: 30376, number: 376, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`Solve for \(k\): \(\ln(k-2)-1=\ln(k+2)\).`, choices: [String.raw`\(\frac{2+2e}{1-e}\)`,String.raw`\(\frac{2+2e}{1+2e}\)`,String.raw`\(\frac{2-e}{1+e}\)`,String.raw`\(\frac{2-e}{1-2e}\)`,"NOTA"], answer: "E",
    solution: String.raw`The logarithms require \(k-2>0\), so \(k>2\). Since \(1=\ln e\), the equation becomes \(\ln\!\left(\frac{k-2}{e}\right)=\ln(k+2)\), hence \(\frac{k-2}{e}=k+2\). Solving gives \(k=\frac{2+2e}{1-e}\), which is negative and violates \(k>2\). Therefore there is no real solution and the answer is \(\boxed{\text{NOTA}}\).
There is also an immediate order check. For \(k>2\) we have \(0<k-2<k+2\), and the natural logarithm is strictly increasing. Hence \(\ln(k-2)-1<\ln(k-2)<\ln(k+2)\) throughout the domain, ruling out equality.` },
  { id: 30377, number: 377, division: "Theta", topic: "Combinatorics", difficulty: 2, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`Snow-Pooh, Zoo-Lu, and Wiggie-Mu are having a mental math competition. In how many different ways can the three finish if it is possible for two or more participants to finish in a tie?`, choices: ["10","11","12","13","NOTA"], answer: "D",
    solution: String.raw`There are \(3!=6\) finishes with no tie. If exactly two participants tie, choose the tied pair in \(\binom32=3\) ways and choose whether that pair finishes ahead of or behind the remaining participant in 2 ways, giving 6 more. There is also 1 three-way tie. The total is \(6+6+1=\boxed{13}\).
A check by the number of winners gives the same count. With a single winner, choose that person in three ways and let the other two finish in either order or tie, giving \(3\cdot3=9\). With two winners, choose the lone last-place finisher in three ways. With three winners there is one outcome, for \(9+3+1=13\).` },
  { id: 30378, number: 378, division: "Theta", topic: "Algebra", difficulty: 2, methods: ["Absolute Value"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`Given \((x^2-10x+25)^{-1/2}=8\), the smallest solution can be written as \(\frac L8\). Compute \(L\).`, choices: ["7","39","41","53","NOTA"], answer: "B",
    solution: String.raw`Since \(x^2-10x+25=(x-5)^2\), the left side is \(1/\sqrt{(x-5)^2}=1/|x-5|\). Thus \(1/|x-5|=8\), so \(|x-5|=1/8\) and \(x=5\pm1/8\). The smaller solution is \(39/8\), giving \(L=\boxed{39}\).
The negative exponent rules out \(x=5\) since it would put zero in the denominator. The absolute value then describes two points exactly \(1/8\) unit from \(5\). Writing \(5=40/8\) makes the two numerators \(40-1\) and \(40+1\), so the smaller is \(39\).` },
  { id: 30379, number: 379, division: "Theta", topic: "Combinatorics", difficulty: 2, methods: ["Inclusion-Exclusion"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`At a chess competition each of 15 schools sent one senior and one junior. Each senior played a match with everyone except with their junior teammate, and no matches took place between juniors. How many matches were there among these 30 attendees?`, choices: ["210","225","315","330","NOTA"], answer: "C",
    solution: String.raw`There are \(\binom{30}{2}=435\) possible pairs of attendees. Remove the 15 senior-junior teammate pairs and the \(\binom{15}{2}=105\) junior-junior pairs, since neither type plays. This leaves \(435-15-105=\boxed{315}\) matches.
Count by pairs of schools. For any two schools the matches are senior against senior and each senior against the other school's junior, giving three matches. There are no matches within a school, so this counts every match exactly once and gives \(3\binom{15}{2}=3(105)=315\).` },
  { id: 30380, number: 380, division: "Theta", topic: "Optimization", difficulty: 4, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`What is the maximum possible value of \(x\) in an ordered pair that satisfies the following system of inequalities?\[\begin{cases}-10\le x+y\le4\\x^2+y^2-36(x+y)\le2xy\end{cases}\]`, choices: ["4","8","21","35","NOTA"], answer: "B",
    solution: String.raw`Let \(s=x+y\) and \(d=x-y\). The second inequality becomes \(d^2\le36s\), so \(s\ge0\), while the first gives \(0\le s\le4\). Also \(x=(s+d)/2\), and for fixed \(s\) this is largest when \(d=6\sqrt s\). Hence \(x\le\frac{s+6\sqrt s}{2}\), an increasing expression on \([0,4]\). At \(s=4,d=12\), \(x=8\) and \(y=-4\), so the maximum is \(\boxed8\).
A direct bound comes from \((x-y)^2\le36(x+y)\le144\). Therefore \(x-y\le12\), and adding \(x+y\le4\) gives \(2x\le16\). Equality requires both bounds at once. Solving \(x-y=12\) and \(x+y=4\) produces the feasible point \((8,-4)\).` },
  { id: 30381, number: 381, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`The area bounded by the \(x\)-axis, the line \(y=kx\), \(x=1\), and \(x=4\) has an area of 30. What is the largest possible value for \(k\)?`, choices: ["3.75","4","5","7.5","NOTA"], answer: "B",
    solution: String.raw`Between \(x=1\) and \(x=4\), the area between \(y=kx\) and the \(x\)-axis is \(\int_1^4|kx|\,dx=|k|\left[\frac{x^2}{2}\right]_1^4=\frac{15}{2}|k|\). Setting this equal to 30 gives \(|k|=4\), so the largest possible value is \(\boxed4\).
Geometrically the region is a trapezoid with parallel vertical sides of lengths \(|k|\) and \(4|k|\). Their perpendicular separation is \(4-1=3\), so the area is \(\frac12(|k|+4|k|)3\). Reflecting the trapezoid across the horizontal axis changes the sign of \(k\) while preserving the area.` },
  { id: 30382, number: 382, division: "Theta", topic: "Geometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`In triangle \(ROB\), \(RB=42\), \(OB=40\), and \(RO=58\). What is the radius of the inscribed circle?`, choices: ["12","15","24","30","NOTA"], answer: "A",
    solution: String.raw`Because \(40^2+42^2=58^2\), the triangle is right with legs 40 and 42 and hypotenuse 58. The inradius of a right triangle is \(r=\frac{a+b-c}{2}\), so \(r=\frac{40+42-58}{2}=\boxed{12}\).
The incenter splits the triangle into three triangles whose bases are the original sides and whose common altitude is \(r\). Their combined area is \(\frac12(40+42+58)r=70r\). Equate this with the right triangle area \(\frac12(40)(42)=840\) to get \(r=12\).` },
  { id: 30383, number: 383, division: "Theta", topic: "Functions", difficulty: 2, methods: ["Completing the Square"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`What is the sum of the integral values that are in the range of the following function? Let \(f(x)=1-2\sqrt{8+2x-x^2}\).`, choices: ["-14","2","12",String.raw`\(-\infty\)`,"NOTA"], answer: "A",
    solution: String.raw`Complete the square inside the radical: \(8+2x-x^2=9-(x-1)^2\). On the domain \(-2\le x\le4\), the square root takes every value from 0 to 3, so \(f(x)=1-2\sqrt{9-(x-1)^2}\) has range \([-5,1]\). Its integer values are \(-5,-4,-3,-2,-1,0,1\), whose sum is \(\boxed{-14}\).
The negative multiplier reverses the order of the extrema. At \(x=1\) the radical is largest, giving \(1-2(3)=-5\), while at either endpoint the radical vanishes, giving \(1\). Continuity between these inputs ensures no intermediate integers are skipped. The seven consecutive integers have average \((-5+1)/2=-2\), hence sum \(-14\).` },
  { id: 30384, number: 384, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`A circular cone with radius 10 and altitude 8 is cut by a plane parallel to its base so that the two resulting pieces have equal volume. What is the altitude of the piece which is a cone?`, choices: [String.raw`\(4\sqrt[3]2\)`,String.raw`\(4\sqrt[3]4\)`,String.raw`\(4\sqrt[3]3\)`,"4","NOTA"], answer: "B",
    solution: String.raw`The smaller cone is similar to the original cone. If its altitude is \(h\), its linear scale factor is \(h/8\), so its volume is \((h/8)^3\) times the original volume. Equal pieces mean the smaller cone has half the original volume: \((h/8)^3=1/2\). Thus \(h=8/\sqrt[3]2=4\sqrt[3]4\), so the answer is \(\boxed{4\sqrt[3]4}\).
The radius scales along with the height. A parallel cut gives the smaller radius \(10h/8\), so the base area picks up two factors of \(h/8\) and the altitude supplies the third. A cut halfway up would leave only \((1/2)^3=1/8\) of the volume in the cone, explaining why the required altitude exceeds \(4\).` },
  { id: 30385, number: 385, division: "Theta", topic: "Geometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`Triangle \(ROB\) has median \(BS\), centroid \(F\), and altitude \(BL\). If \(BL=45\) and \(SL=24\), find \(FS\).`, choices: [String.raw`\(\sqrt{161}\)`,"17","34","51","NOTA"], answer: "B",
    solution: String.raw`Since \(BL\) is an altitude to the line containing \(RO\), triangle \(BLS\) is right. Therefore \(BS=\sqrt{BL^2+SL^2}=\sqrt{45^2+24^2}=\sqrt{2601}=51\). A centroid divides each median in a \(2:1\) ratio measured from the vertex, so \(FS=BS/3=\boxed{17}\).
To check which part of the median is shorter, place \(S\) at the origin with endpoints \(R\) and \(O\) at opposite coordinates. The centroid is the average of the three vertex coordinates, so the contributions of \(R\) and \(O\) cancel and \(F\) is one third of the way from \(S\) to \(B\). Thus \(FS\) is the shorter part and \(BF=34\).` },
  { id: 30386, number: 386, division: "Theta", topic: "Statistics", difficulty: 3, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`You have a set of 9 distinct integers. 6 of the elements of the set are 1, 2, 3, 5, 8, and 12. Compute the sum of all possible values of the median of this set.`, choices: ["18","22","26","35","NOTA"], answer: "D",
    solution: String.raw`The median is the fifth number after sorting. It cannot be below 2 because only three new integers can be inserted below 1, and it cannot exceed 8 because the five fixed numbers \(1,2,3,5,8\) would already lie at or below 8. Every integer from 2 through 8 can occur: the existing values 2, 3, 5, and 8 can be made fifth by placing the new integers appropriately, while 4, 6, and 7 can themselves be inserted as the fifth value. Thus the possible medians are \(2,3,4,5,6,7,8\), whose sum is \(\boxed{35}\).
For a construction, let \(m\) be the target median from \(2\) through \(8\). If \(m\) is missing, include it as one of the three new integers. Count the fixed values below \(m\) and add distinct negative integers until exactly four values are below it. Fill any remaining slots with distinct integers above \(12\). For example, adding \(-1,4,13\) makes \(4\) fifth, while adding \(7,13,14\) makes \(7\) fifth.` },
  { id: 30387, number: 387, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`J-Wigs invests his life savings of \(\$2500\) in three accounts earning 6%, 8%, and 9% simple interest. He invests twice as much in the 6% account as in the 9% account. If he wants to earn \(\$185\) in interest after one year, how much should he invest at 9%?`, choices: ["$300","$500","$600","$1000","NOTA"], answer: "B",
    solution: String.raw`Let \(x\) be the amount invested at 9%. Then \(2x\) is invested at 6%, and \(2500-3x\) is invested at 8%. The interest equation is \(0.09x+0.06(2x)+0.08(2500-3x)=185\). Simplifying gives \(200-0.03x=185\), so \(x=\boxed{\$500}\).
As a check, investing \(500\) dollars at the highest rate leaves \(1000\) dollars in each of the other two accounts. The three annual interest amounts are \(45\), \(60\), and \(80\) dollars. Their sum is \(185\) dollars, and the amount at the lowest rate is twice the amount at the highest.` },
  { id: 30388, number: 388, division: "Theta", topic: "Probability", difficulty: 3, methods: ["Inclusion-Exclusion"],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`You draw two cards without replacement from a standard 52 card deck, what is the probability that two black cards or two kings are drawn?`, choices: [String.raw`\(\frac{165}{676}\)`,String.raw`\(\frac{331}{1326}\)`,String.raw`\(\frac{331}{552}\)`,String.raw`\(\frac{52}{221}\)`,"NOTA"], answer: "E",
    solution: String.raw`There are \(\binom{52}{2}=1326\) unordered two-card draws. Two black cards can be drawn in \(\binom{26}{2}=325\) ways, and two kings in \(\binom42=6\) ways. The pair of black kings belongs to both counts, so inclusion-exclusion gives \(325+6-1=330\) favorable draws. The probability is \(330/1326=55/221\), which is not listed. Therefore the answer is \(\boxed{\text{NOTA}}\).
To count disjoint cases, start with all \(325\) black pairs. The only extra pairs of kings must include a red king. There is one pair with both red kings and \(2\cdot2=4\) pairs with one red and one black king. Adding these five pairs gives \(330\) favorable draws.` },
  { id: 30389, number: 389, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2025 MAO National Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`The sum of the digits of a three-digit number is 26. The number is multiplied by 13, then by 11, and finally by 7. How many times will the digit 9 occur in the final product?`, choices: ["0","2","4","6","NOTA"], answer: "C",
    solution: String.raw`Three decimal digits sum to 26 only when the digits are 9, 9, and 8, since their maximum possible sum is 27. Also \(13\cdot11\cdot7=1001\). Multiplying a three-digit number \(N\) by 1001 gives \(1000N+N\), which writes two copies of its three digits consecutively. Each copy contains two 9s, so the final product contains \(\boxed4\) occurrences of the digit 9.
The positions explain why there is no carrying. In \(1000N\) the last three places are all zeros, and \(N\) occupies just those places when added. For example, \(989000+989=989989\). Moving the \(8\) to a different place changes both copies in the same way, leaving the count of nines unchanged.` },

  // 2024 MAO National Convention, Theta Individual.
  { id: 30390, number: 390, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 1 },
    question: String.raw`If a line that is not a function contains the point \((R,S)\) where \(RS\ne0\), then the line must also contain which of the following points?`, choices: [String.raw`(-R,S)`,String.raw`(-S,R)`,String.raw`(R,-S)`,String.raw`(S,-R)`,"NOTA"], answer: "C",
    solution: String.raw`A nonvertical line passes the vertical line test, so a line that is not a function of \(x\) must be vertical. Since it contains \((R,S)\), its equation is \(x=R\). Every point on it has first coordinate \(R\), including \(\boxed{(R,-S)}\). The condition \(RS\ne0\) ensures this is distinct from the given point.
The word “must” requires a point that works for every allowed \(R,S\). A point such as \((S,-R)\) could lie on the line when \(S=R\), but that equality is not guaranteed. For instance \(R=2,S=3\) gives the line \(x=2\), on which only \((2,-3)\) among the four proposed points lies.` },
  { id: 30391, number: 391, division: "Theta", topic: "Number Theory", difficulty: 3, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 2 },
    question: String.raw`How many ordered triplets \((p_1,p_2,p_3)\) of prime numbers exist for which the sum of the numbers is 24?`, choices: ["9","12","15","18","NOTA"], answer: "C",
    solution: String.raw`Three odd primes have an odd sum, so exactly one prime must be the only even prime, 2. The other two primes must sum to 22, giving the unordered pairs \(3+19\), \(5+17\), and \(11+11\). Each of the first two triples has three distinct entries and therefore \(3!=6\) orderings; \((2,11,11)\) has 3 orderings. The total is \(6+6+3=\boxed{15}\).
To check that the list is complete, the number of odd primes must be even. Zero odd primes would give \(2+2+2=6\), so exactly two primes must be odd. The smaller of these is at most \(11\), so only \(3,5,7,11\) need testing. The candidate \(7\) leaves \(15\), which is composite.` },
  { id: 30392, number: 392, division: "Theta", topic: "Matrices", difficulty: 2, methods: ["Determinant", "Matrix Multiplication"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 3 },
    question: String.raw`Find the determinant of matrix \(L\) if \(L=\begin{bmatrix}1&0&3\\2&4&-1\\1&4&2\end{bmatrix}\begin{bmatrix}1&1&6\\4&2&3\\5&3&2\end{bmatrix}\).`, choices: ["38","140","336","521","NOTA"], answer: "C",
    solution: String.raw`Name the factors \(A\) and \(B\) from left to right. For each first-row entry, delete its row and column and take the determinant of the remaining square. The signs alternate \(+,-,+\), so the zero in \(A\) saves a calculation. The two expansions are \[\begin{aligned}
&\det A=1(8+4)+3(8-4),\\
&\qquad \det B=1(4-9)\\
&-1(8-15)+6(12-10).
\end{aligned}\]
For square matrices, \(\det(AB)=\det(A)\det(B)\), so the product matrix need not be multiplied out. Expanding the first determinant gives \(\det(A)=24\), and expanding the second gives \(\det(B)=14\). Therefore \(\det(L)=24\cdot14=\boxed{336}\).` },
  { id: 30393, number: 393, division: "Theta", topic: "Complex Numbers", difficulty: 4, methods: ["Conjugates", "Rationalization"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 4 },
    question: String.raw`\(\frac{A+B\sqrt5+(C-4\sqrt5)i}{-29}=\frac2{1+i+\sqrt5}\) for integers \(A,B,\) and \(C\). Compute \(A+B+C\).`, choices: ["-18","-12","10","30","NOTA"], answer: "C",
    solution: String.raw`Treat \(1+\sqrt5\) as a single real number \(r\). The first conjugate works because \((r+i)(r-i)=r^2+1\). After substituting for \(r\), the remaining irrational part can be removed by the difference of squares \(7^2-(2\sqrt5)^2=49-20\).
Rationalize the right side in two stages. First multiply by \(1+\sqrt5-i\), then by \(7-2\sqrt5\): \[\begin{aligned}
&\frac2{1+\sqrt5+i}=\frac{2(1+\sqrt5-i)}{7+2\sqrt5}\\
&=\frac{2(1+\sqrt5-i)(7-2\sqrt5)}{29}.
\end{aligned}\] Expanding the numerator gives \(\frac{-6+10\sqrt5+(-14+4\sqrt5)i}{29}\). Because the left denominator is \(-29\), its numerator is the negative of this: \(6-10\sqrt5+(14-4\sqrt5)i\). Thus \(A=6,B=-10,C=14\), and \(A+B+C=\boxed{10}\).` },
  { id: 30394, number: 394, division: "Theta", topic: "Geometric Series", difficulty: 2, methods: ["Infinite Geometric Series"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 5 },
    question: String.raw`Sansa dropped his bouncy ball from a height of 6 yards. The bouncy ball always bounces up at a constant ratio compared to the maximum height in the previous bounce. The ball bounced back to a height of 4 yards on its first bounce. The ball continues to bounce until it eventually comes to a rest. What is the total distance the ball traveled in feet?`, choices: ["18","30","54","90","NOTA"], answer: "D",
    solution: String.raw`The rebound ratio is \(4/6=2/3\). The ball first falls 6 yards. It then travels both upward and downward through every rebound height, whose sum is \(4+4(2/3)+4(2/3)^2+\cdots=\frac4{1-2/3}=12\) yards. Hence the total distance is \(6+2(12)=30\) yards. Converting units gives \(30\cdot3=\boxed{90}\) feet.
To see why the infinite sum has a finite value, call the sum of rebound heights \(H\). Multiplying by \(2/3\) shifts every height to the next one, leaving out just the first height. Thus \(H-\frac23H=4\). This works because the successive heights shrink to zero at a fixed geometric rate.` },
  { id: 30395, number: 395, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Rational Root Theorem", "Synthetic Division"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 6 },
    question: String.raw`If the zeroes of \(J(x)=x^4-13x^3+47x^2-23x-84\) are \(S,N,O,W\) with \(S>N>O>W\), compute \(S+N+W\).`, choices: ["9","10","11","13","NOTA"], answer: "B",
    solution: String.raw`The requested sum omits only \(O\), the second-smallest root. By the coefficient of \(x^3\) the sum of all four roots is \(13\), so the target is \(13-O\). To find \(O\), testing \(-1\) gives zero and division by \(x+1\) leaves \(x^3-14x^2+61x-84\). This vanishes at \(3\), leaving the quadratic \(x^2-11x+28\).
The Rational Root Theorem suggests testing integer divisors of 84. Synthetic division shows \(J(x)=(x-7)(x-4)(x-3)(x+1)\), so the ordered roots are \(S=7,N=4,O=3,W=-1\). Therefore \(S+N+W=7+4-1=\boxed{10}\).` },
  { id: 30396, number: 396, division: "Theta", topic: "Systems of Equations", difficulty: 3, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 7 },
    question: String.raw`Given that \(A\ne0\), \(A\ne\frac{72}{11}\) and \(B\ne\frac{220}{3}\), what value for \(B\), in terms of \(A\), will make the following system of equations have no solution? \[\begin{cases}Ax+20y=3\\24x+By=11\end{cases}\]`, choices: [String.raw`\(\frac{220A}{3}\)`,String.raw`\(\frac{A}{480}\)`,String.raw`\(\frac{20A}{24}\)`,String.raw`\(\frac{480}{A}\)`,"NOTA"], answer: "D",
    solution: String.raw`A two-equation linear system has no solution when the left sides are proportional but the constants are not. Parallel coefficient rows require \(\frac A{24}=\frac{20}{B}\), so \(AB=480\) and \(B=\frac{480}{A}\). If the constants were also proportional, then \(A/24=3/11\), which would force \(B=220/3\). The stated restriction excludes that coincident-line case. Thus \(\boxed{B=480/A}\).
Elimination also shows the restrictions on \(A\). Multiply the first equation by \(B\) and subtract \(20\) times the second to get \((AB-480)x=3B-220\). The right side is nonzero by hypothesis, so inconsistency requires the coefficient of \(x\) to vanish. No allowed \(B\) works if \(A=0\) or if \(A=72/11\), since the latter would require the excluded \(B\).` },
  { id: 30397, number: 397, division: "Theta", topic: "Sequences", difficulty: 2, methods: ["Geometric Sequence"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 8 },
    question: String.raw`According to Newton's law of cooling, when the difference in the temperature of an object and its surroundings is measured at equal time intervals, the temperature differences form a geometric sequence. If the temperature of Allison's coffee was 26 degrees at 11:00 p.m. and 22 degrees at 11:10 p.m., what was its temperature at 10:40 p.m.? Assume that the air temperature remained constant at 20 degrees.`, choices: ["38","50","54","74","NOTA"], answer: "D",
    solution: String.raw`Subtract the \(20^\circ\) room temperature. The coffee's excess temperature fell from 6 degrees at 11:00 to 2 degrees at 11:10, so the common ratio for each 10-minute interval is \(1/3\). Going backward from 11:00 to 10:40 covers two intervals, so the excess temperature was \(6(3)^2=54\) degrees. Adding the room temperature gives \(54+20=\boxed{74}\) degrees.
Check the direction of the ratio by replaying the cooling in ten-minute steps. The temperatures above room temperature go \(54,18,6,2\), so the actual readings go \(74,38,26,22\). The final two agree with both measurements.` },
  { id: 30398, number: 398, division: "Theta", topic: "Inverse Functions", difficulty: 2, methods: ["Inverse Functions"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 9 },
    question: String.raw`The following table gives some values of \(g(x)\) and \(g^{-1}(x)\). Compute \(A+B\). \[\begin{array}{c|ccccccc}x&0&1&2&3&4&5&?\\\hline g(x)&5&3&?&A&?&4&8\\g^{-1}(x)&2&4&3&B&?&?&8\end{array}\]`, choices: ["3","4","5","6","NOTA"], answer: "A",
    solution: String.raw`Read the column headings as inputs for both rows. To find \(g(3)\), look for the entry \(3\) in the inverse row and read its column heading. To find \(g^{-1}(3)\), look for the entry \(3\) in the original row instead. The unknown heading in the last column never enters either search.
Inverse-function entries reverse ordered pairs. Since \(g^{-1}(2)=3\), we have \(g(3)=2\), so \(A=2\). Since \(g(1)=3\), reversing that pair gives \(g^{-1}(3)=1\), so \(B=1\). Therefore \(A+B=2+1=\boxed3\).` },
  { id: 30399, number: 399, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 10 },
    question: String.raw`Arya invests \(\$25{,}000\) in three accounts earning 6%, 8%, and 9% simple interest. She invests twice as much in the 6% account as in the 9% account. If she wants to earn \(\$1850\) in interest after one year how much should she invest at 9%?`, choices: ["$3000","$5000","$6000","$10000","NOTA"], answer: "B",
    solution: String.raw`Let \(x\) be the amount invested at 9%. Then \(2x\) is invested at 6% and \(25{,}000-3x\) at 8%. The interest equation is \(0.09x+0.06(2x)+0.08(25{,}000-3x)=1850\). Simplifying gives \(2000-0.03x=1850\), so \(x=\boxed{\$5000}\).
A way to see the coefficient \(-0.03\) is to imagine starting with all the money at \(8\%\). Each time one dollar goes to \(9\%\), two dollars must go to \(6\%\). That earns one extra cent but loses four cents, a net loss of three cents. The desired interest is \(150\) dollars below the original \(2000\), so the number of such moves is \(150/0.03\).` },
  { id: 30400, number: 400, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 11 },
    question: String.raw`Trapezoid \(BRAN\) is circumscribed around a circle. Points \(S\) and \(T\) are midpoints of legs \(\overline{BN}\) and \(\overline{RA}\) respectively. If \(\overline{ST}=10\), what is the perimeter of \(BRAN\)?`, choices: ["30","38","40","48","NOTA"], answer: "C",
    solution: String.raw`From each vertex the two tangent segments to the circle have equal lengths. Call those lengths \(b,r,a,n\) at the respective vertices. The bases total \((b+r)+(a+n)\) and the legs total \((b+n)+(r+a)\). Each sum uses the same four lengths once.
Segment \(ST\) is the trapezoid's midsegment, so it equals the average of the two bases. Thus the bases have sum \(2(10)=20\). In any tangential quadrilateral, the sums of opposite sides are equal; therefore the two legs also have sum 20. The perimeter is the base sum plus the leg sum, \(20+20=\boxed{40}\).` },
  { id: 30401, number: 401, division: "Theta", topic: "Geometry", difficulty: 4, methods: ["Angle Chasing"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 12 },
    question: String.raw`In triangle \(ABC\), \(AC=BC\). If \(\overline{AC}\) is extended its own length through \(C\) to \(D\) and \(\overline{DB}\) is drawn, find the sum of the degree measures of angles \(A\) and \(D\).`, choices: ["60","90","120","150","NOTA"], answer: "B",
    solution: String.raw`Let \(\angle A=\angle B=x\), since \(AC=BC\). Then \(\angle ACB=180^\circ-2x\). Because \(CD\) extends \(CA\), \(\angle BCD=180^\circ-\angle ACB=2x\). Also \(BC=AC=CD\), so triangle \(BCD\) is isosceles and its base angles at \(B\) and \(D\) are each \((180^\circ-2x)/2=90^\circ-x\). Hence \(\angle A+\angle D=x+(90^\circ-x)=\boxed{90^\circ}\).
There is also a circle hidden in the construction. Since \(CA=CB=CD\), all three points \(A,B,D\) lie on a circle centered at \(C\), with \(AD\) as a diameter. The inscribed angle \(ABD\) is therefore a right angle, so the two remaining angles of triangle \(ABD\) are complementary.` },
  { id: 30402, number: 402, division: "Theta", topic: "Algebra", difficulty: 3, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 13 },
    question: String.raw`How many real solutions exist for the equation \(\sqrt{2x+9}+\sqrt{x+1}=\sqrt{x+4}\)?`, choices: ["0","1","2","3","NOTA"], answer: "A",
    solution: String.raw`Compare the radicands before doing any algebra. On the common domain \(x\ge-1\), the difference \((2x+9)-(x+4)=x+5\) is at least \(4\). The first radical alone already exceeds the right side, and the second radical can only increase the left side.
The radicals require \(x\ge-1\). Move \(\sqrt{x+1}\) to the right and square: \(2x+9=(\sqrt{x+4}-\sqrt{x+1})^2=2x+5-2\sqrt{(x+4)(x+1)}\). This would require \(2\sqrt{(x+4)(x+1)}=-4\), impossible because a square root is nonnegative. Therefore there are \(\boxed0\) real solutions.` },
  { id: 30403, number: 403, division: "Theta", topic: "Number Theory", difficulty: 3, methods: ["Pythagorean Theorem"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 14 },
    question: String.raw`A circle centered at the origin has radius 25. How many lattice points lie on the circle?`, choices: ["8","12","16","20","NOTA"], answer: "D",
    solution: String.raw`To find every pair efficiently, one coordinate must be odd and the other even since \(625\) is odd. Every odd square leaves remainder \(1\) modulo \(8\), as does \(625\), so the even coordinate has square divisible by \(8\) and must be a multiple of \(4\). For absolute values \(0,4,8,12,16,20,24\), the other squared coordinates would be \(625,609,561,481,369,225,49\). Only \(625,225,49\) are perfect squares.
Integer points satisfy \(x^2+y^2=625\). The nonnegative absolute-value pairs are \((25,0)\), \((24,7)\), and \((20,15)\), together with their coordinate reversals where distinct. The axis pair contributes 4 points. Each of \((24,7)\) and \((20,15)\) contributes 8 points from sign choices and swapping coordinates. Thus the total is \(4+8+8=\boxed{20}\).` },
  { id: 30404, number: 404, division: "Theta", topic: "Combinatorics", difficulty: 3, methods: ["Inclusion-Exclusion"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 15 },
    question: String.raw`The Heritage math team has 100 members with the following data. 45 are on the science team, 34 are on the debate team, and 15 play sports. 20 are on the science and debate team only, 7 are on the science team and play sports only. 6 are on the debate team and play sports only. 1 person did all 3. How many members did not do any of the 3?`, choices: ["12","19","38","42","NOTA"], answer: "E",
    solution: String.raw`Because the pairwise counts are stated as "only," first find the single-group regions: science only is \(45-20-7-1=17\), debate only is \(34-20-6-1=7\), and sports only is \(15-7-6-1=1\). The union contains \(17+7+1+20+7+6+1=59\) members. Therefore \(100-59=41\) members did none, which is not listed, so the answer is \(\boxed{\text{NOTA}}\).
A count of memberships gives a quick check. The sum \(45+34+15=94\) counts each of the \(20+7+6=33\) two-group members one extra time and the three-group member two extra times. Removing those extra counts gives \(94-33-2=59\) distinct participants.` },
  { id: 30405, number: 405, division: "Theta", topic: "Geometry", difficulty: 2, methods: ["Triangle Inequality"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 16 },
    question: String.raw`The side lengths of a triangle are 15, 47, and \(\frac W2\). How many integer values of \(W\) are possible?`, choices: ["29","30","59","69","NOTA"], answer: "C",
    solution: String.raw`The two strict bounds come from requiring both \(15+W/2>47\) and \(15+47>W/2\). Equality in either would flatten the triangle into a segment. Since only \(W\) must be an integer, odd values of \(W\) giving half-integer sides are allowed.
The third side must lie strictly between the difference and sum of the other two sides: \(47-15<\frac W2<47+15\). Thus \(32<W/2<62\), or \(64<W<124\). The integer values are \(65,66,\ldots,123\), a total of \(123-65+1=\boxed{59}\).` },
  { id: 30406, number: 406, division: "Theta", topic: "Geometry", difficulty: 5, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 17 },
    question: String.raw`From point \(A\) outside of circle \(R\), two secants, \(\overline{AS}\) intersecting the circle at \(T\) and \(\overline{AK}\) going through the center (point \(R\)). The degree measure of angle \(SRT\) is 74 and the degree measure of angle \(SAK\) is 28. What is the degree measure of minor arc \(SK\)?`, choices: ["56","68","74","81","NOTA"], answer: "D",
    solution: String.raw`Mark the circle in order \(P,T,S,K\) along the semicircle containing the first secant's intersections. The central angle fixes the middle arc \(TS\). For the outside angle at \(A\), the far endpoints are \(S,K\) and the near endpoints are \(T,P\), so the far arc is the larger of the two arcs left over.
Let \(P\) be the nearer intersection of secant \(AK\) with the circle. Since \(PK\) is a diameter and central angle \(SRT=74^\circ\), the arcs \(PT\) and \(SK\) together measure \(180^\circ-74^\circ=106^\circ\). Write their measures as \(a\) and \(b\). The external-secant theorem gives \(28^\circ=\frac12(b-a)\), so \(b-a=56\). Solving with \(a+b=106\) yields \(b=\boxed{81^\circ}\).` },
  { id: 30407, number: 407, division: "Theta", topic: "Volumes of Revolution", difficulty: 2, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 18 },
    question: String.raw`A rectangle with vertices \((8,4)\), \((2,4)\), \((8,1)\), and \((2,1)\) is revolved about the \(x\)-axis, creating a hollowed-out cylinder. What is the volume of this resulting solid?`, choices: [String.raw`\(54\pi\)`,String.raw`\(90\pi\)`,String.raw`\(96\pi\)`,String.raw`\(180\pi\)`,"NOTA"], answer: "B",
    solution: String.raw`At any fixed \(x\) between \(2\) and \(8\), the vertical slice runs from \(y=1\) to \(y=4\). Its rotation leaves an empty disk of radius \(1\) at the center of a disk of radius \(4\). The difference \(4-1\) is the wall thickness, so squaring that difference would give the wrong cross-sectional area.
The rectangle extends 6 units in the \(x\)-direction. Rotating it creates washers with outer radius 4 and inner radius 1. The cross-sectional area is \(\pi(4^2-1^2)=15\pi\), so the volume is \(6(15\pi)=\boxed{90\pi}\).` },
  { id: 30408, number: 408, division: "Theta", topic: "Inequalities", difficulty: 2, methods: ["Completing the Square"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 19 },
    question: String.raw`How many integral values of \(x\) does the expression \(x^2+2x-19\) have a negative value?`, choices: ["8","9","16","17","NOTA"], answer: "B",
    solution: String.raw`Complete the square: \(x^2+2x-19=(x+1)^2-20\). It is negative exactly when \((x+1)^2<20\), or \(-\sqrt{20}<x+1<\sqrt{20}\). The integer solutions are \(x=-5,-4,\ldots,3\), which is \(3-(-5)+1=\boxed9\) values.
One can count without estimating the roots. Since \(4^2<20<5^2\), the integer \(x+1\) can have absolute value at most \(4\). There are four positive possibilities, their four negatives, and zero.` },
  { id: 30409, number: 409, division: "Theta", topic: "Simplification", difficulty: 4, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 20 },
    question: String.raw`For real \(A,B\) with \(A+B^2\ne0\), simplify \(\frac1{\sqrt[3]{A^2}-\sqrt[3]{AB^2}+\sqrt[3]{B^4}}\).`, choices: [String.raw`\(\frac{\sqrt[3]A+\sqrt[3]B}{A-B}\)`,String.raw`\(\frac{\sqrt[3]A-\sqrt[3]B}{A+B}\)`,String.raw`\(\frac{\sqrt[3]A+\sqrt[3]{B^2}}{A+B^2}\)`,String.raw`\(\frac{\sqrt[3]A+\sqrt[3]{B^2}}{A-B^2}\)`,"NOTA"], answer: "C",
    solution: String.raw`Let \(u=\sqrt[3]A\) and \(v=\sqrt[3]{B^2}\). The denominator becomes \(u^2-uv+v^2\). Using \((u^2-uv+v^2)(u+v)=u^3+v^3\), multiply numerator and denominator by \(u+v\). Since \(u^3=A\) and \(v^3=B^2\), the result is \(\boxed{\frac{\sqrt[3]A+\sqrt[3]{B^2}}{A+B^2}}\).
The restriction permits the multiplication because \(u+v=0\) would give \(A+B^2=0\). The rationalized form assumes \(A+B^2\ne0\). If \(A=-B^2\) with \(B\ne0\), then \(u=-v\) and the original denominator is \(3v^2\), so the value there is \(1/(3v^2)\). At \(A=B=0\) the original expression itself is undefined.` },
  { id: 30410, number: 410, division: "Theta", topic: "Geometry", difficulty: 4, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 21 },
    question: String.raw`Trapezoid \(STAR\) has base \(ST=20\) and base \(AR=30\). Diagonals intersect at point \(K\). If the area of the trapezoid is 300, what is the area of triangle \(KAT\)?`, choices: ["72","78","84","96","NOTA"], answer: "A",
    solution: String.raw`The diagonal ratio follows from \(\triangle SKT\sim\triangle AKR\). The angles at \(K\) are vertical, and the angles at \(T\) and \(R\) are equal since \(ST\parallel AR\). Thus \(KT/KR=ST/AR\), which gives the fraction of the entire diagonal occupied by \(KT\) once the two parts are added.
The trapezoid height is \(h=\frac{2(300)}{20+30}=12\). Triangle \(RAT\) has base \(RA=30\) and the same height, so its area is \(\frac12(30)(12)=180\). The diagonals of a trapezoid divide each other in the ratio of the bases, so on diagonal \(RT\), \(RK:KT=30:20=3:2\). Triangles \(RKA\) and \(KTA\) share the altitude from \(A\) to \(RT\), so \([KTA]/[RTA]=KT/RT=2/5\). Hence \([KTA]=(2/5)(180)=\boxed{72}\).` },
  { id: 30411, number: 411, division: "Theta", topic: "Algebra", difficulty: 2, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 22 },
    question: String.raw`The width of a right rectangular prism decreased by seventy-five percent and the length increased by thirty-three and one-third percent. If the volume remained unchanged, by what percent did the height increase?`, choices: ["0","50","100","300","NOTA"], answer: "E",
    solution: String.raw`The new width is \(1/4\) of the original, while the new length is \(4/3\) of the original. Their product is therefore multiplied by \((1/4)(4/3)=1/3\). To keep volume unchanged, the height must be multiplied by 3. Going from the original height to three times that height is a \(200\%\) increase, which is not listed, so the answer is \(\boxed{\text{NOTA}}\).
For example, start with width \(4\), length \(3\), and height \(1\). The new width and length are \(1\) and \(4\), so the height must be \(3\) to keep the volume at \(12\). The added height is \(3-1=2\) times the starting height. The \(300\%\) choice describes the final height as a percentage of the original.` },
  { id: 30412, number: 412, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 23 },
    question: String.raw`How many ordered pairs \((A,B)\), where \(A\) and \(B\) are whole numbers, satisfy \(2A+3B=72\)?`, choices: ["11","12","13","14","NOTA"], answer: "C",
    solution: String.raw`Whole numbers include 0. Since \(2A=72-3B\) must be even, \(B\) must be even. Also \(0\le B\le24\). Thus \(B\) can be \(0,2,4,\ldots,24\), giving \(24/2+1=\boxed{13}\) choices, and each determines one nonnegative integer \(A\).
The solutions can also be written \((A,B)=(36-3t,2t)\). Each increase of \(2\) in \(B\) adds \(6\) to \(3B\), exactly offset by decreasing \(A\) by \(3\). Both endpoints \(t=0\) and \(t=12\) work, giving \((36,0)\) and \((0,24)\).` },
  { id: 30413, number: 413, division: "Theta", topic: "Logs and Exponents", difficulty: 4, methods: ["Change of Base"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 24 },
    question: String.raw`For \(k\in\mathbb R\), find the product of the solutions to \(\log_4k+\log_{k^2}\frac18=1\).`, choices: [String.raw`\(-\frac14\)`,String.raw`\(\frac14\)`,String.raw`\(\frac34\)`,"4","NOTA"], answer: "D",
    solution: String.raw`The logarithms require \(k>0\) and \(k\ne1\). Let \(t=\log_2k\), so \(t\ne0\). Then \(\log_4k=t/2\) and \(\log_{k^2}(1/8)=-3/(2t)\). The equation becomes \(t/2-3/(2t)=1\), or \(t^2-2t-3=0\). Thus \(t=3\) or \(t=-1\), giving \(k=8\) or \(k=1/2\). Their product is \(\boxed4\).
Once the quadratic is obtained, the sum of its roots is enough. If the roots are \(t_1,t_2\), their corresponding \(k\) values multiply to \(2^{t_1}2^{t_2}=2^{t_1+t_2}\). The coefficient of \(t\) gives \(t_1+t_2=2\), and the two distinct real roots are both nonzero.` },
  { id: 30414, number: 414, division: "Theta", topic: "Inequalities", difficulty: 4, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 25 },
    question: String.raw`Solve for \(k\): \(\frac{k+3}{k-1}<\frac{k+5}{k+2}\).`, choices: [String.raw`k<-11`,String.raw`k>-11`,String.raw`k<11`,String.raw`k>11`,"NOTA"], answer: "E",
    solution: String.raw`Move the right side to the left and combine fractions: \[\begin{aligned}
&\frac{k+3}{k-1}-\frac{k+5}{k+2}\\
&=\frac{(k+3)(k+2)-(k+5)(k-1)}{(k-1)(k+2)}\\
&=\frac{k+11}{(k-1)(k+2)}.
\end{aligned}\] A sign chart at \(-11,-2,1\) gives the solution \(( -\infty,-11)\cup(-2,1)\). None of the listed one-sided inequalities matches this set, so the answer is \(\boxed{\text{NOTA}}\).
On \(k>1\) all three linear factors are positive. Each time we move left across \(1,-2,-11\) in turn, exactly one factor changes sign, so the signs from right to left are \(+,-,+,-\). Exclude the two poles because the original fractions are undefined there, and exclude \(-11\) because it gives equality.` },
  { id: 30415, number: 415, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Rational Root Theorem"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 26 },
    question: String.raw`If \(j\) and \(k\) are integers, which of the following could not be a root of the function \(f(x)=3x^3+jx^2+kx-10\)?`, choices: ["-10","-5",String.raw`\(\frac53\)`,"6","NOTA"], answer: "D",
    solution: String.raw`By the Rational Root Theorem, a rational root in lowest terms must have numerator dividing 10 and denominator dividing 3. The values \(-10\), \(-5\), and \(5/3\) meet that necessary condition and can be realized by suitable integer choices of \(j,k\). The integer 6 cannot be a root because its numerator does not divide 10. Thus the impossible choice is \(\boxed6\).
To see that each remaining choice really can occur, take the three polynomials \[\begin{aligned}
&(x+10)(3x^2-1),\qquad (x+5)(3x^2-2),\\
&\qquad (3x-5)(x^2+2).
\end{aligned}\] Each has leading coefficient \(3\), constant term \(-10\), and integer middle coefficients. Their linear factors give the proposed roots one at a time.` },
  { id: 30416, number: 416, division: "Theta", topic: "Algebra", difficulty: 2, methods: ["Absolute Value"],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 27 },
    question: String.raw`How many real solutions does the equation \(|k|^2-\sqrt{k^2}-6=0\) have?`, choices: ["0","1","2","4","NOTA"], answer: "C",
    solution: String.raw`The radical is the principal square root, so it returns a nonnegative value even for negative \(k\). For example, \(\sqrt{(-3)^2}=3\). This also makes the entire expression unchanged when \(k\) is replaced by \(-k\), so any nonzero solution comes with its opposite.
Because \(\sqrt{k^2}=|k|\), let \(u=|k|\ge0\). The equation becomes \(u^2-u-6=0\), which factors as \((u-3)(u+2)=0\). Only \(u=3\) is nonnegative, so \(|k|=3\) and \(k=\pm3\). Therefore there are \(\boxed2\) real solutions.` },
  { id: 30417, number: 417, division: "Theta", topic: "Geometry", difficulty: 3, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 28 },
    question: String.raw`The height of a regular square pyramid is 4 units and the length of the side of its base is 6. Find the volume of the smaller pyramid that results from cutting the original pyramid by a plane parallel to the base and passing one unit above the base.`, choices: [String.raw`\(\frac{81}{4}\)`,"27","36",String.raw`\(\frac{243}{4}\)`,"NOTA"], answer: "A",
    solution: String.raw`The original pyramid has volume \(\frac13(6^2)(4)=48\). The cutting plane is one unit above the base, so the smaller top pyramid has height 3 and is similar to the original with linear scale factor \(3/4\). Volumes scale by the cube of the linear factor, so its volume is \(48(3/4)^3=48\cdot27/64=\boxed{\frac{81}{4}}\).
A vertical slice through the apex and the midpoints of opposite base edges gives two similar triangles. Their heights are \(3\) and \(4\), so the cut square has side \(6(3/4)=9/2\). Using this as the small pyramid's base gives \(\frac13(9/2)^2(3)\), confirming the cubic scaling.` },
  { id: 30418, number: 418, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 29 },
    question: String.raw`January 1, 2024 was a Monday. What is the next year in which January 1 will fall on a Monday?`, choices: ["2028","2029","2030","2031","NOTA"], answer: "B",
    solution: String.raw`A week has seven days, and \(365=52\cdot7+1\) while \(366=52\cdot7+2\). Count the extra days in the year being completed. In particular, the leap day in February 2028 affects January 2029 because it occurs after January 1 of 2028.
A normal year shifts the next January 1 forward one weekday, while a leap year shifts it forward two. Since 2024 is a leap year, January 1 is Wednesday in 2025, then Thursday in 2026, Friday in 2027, and Saturday in 2028. The leap year 2028 then shifts January 1 forward two days, making January 1, \(\boxed{2029}\), a Monday.` },
  { id: 30419, number: 419, division: "Theta", topic: "Rate of Change", difficulty: 3, methods: [],
    source: { competition: "2024 MAO National Convention", event: "Theta Individual", questionNumber: 30 },
    question: String.raw`Brandon and Eddard are going running. Brandon starts running 16 minutes before Eddard. Brandon runs at a rate of 9 minutes per mile and Eddard runs at a rate of 8.25 minutes per mile. If they both start at the same location and run the same route how many minutes will Eddard take to catch up to Brandon?`, choices: ["156","162","176","192","NOTA"], answer: "C",
    solution: String.raw`Brandon's 16-minute head start is \(16/9\) mile. Their speeds are \(1/9\) and \(1/8.25=4/33\) mile per minute, so Eddard gains at \(4/33-1/9=1/99\) mile per minute. The catch-up time after Eddard starts is \((16/9)/(1/99)=(16/9)(99)=\boxed{176}\) minutes.
One can work directly with the times per mile. For the same distance, Eddard saves \(9-8.25=0.75\) minutes per mile. He must save \(16\) minutes, so the meeting point is \(16/0.75=64/3\) miles from the start. Eddard takes \(8.25(64/3)=176\) minutes and Brandon takes \(9(64/3)=192\) minutes.` },
  {
    id: 30420, number: 420, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":1},
    question: String.raw`What is the \(y\)-intercept of the graph of \(f(x)=9-(x+1)^2\)?`,
    choices: [String.raw`9`, String.raw`8`, String.raw`6`, String.raw`-9`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The expression is in vertex form. Its maximum \(9\) occurs at \(x=-1\), where the squared term vanishes. The \(y\)-axis lies one unit to the right of that vertex, so the graph drops by \(1^2\) on the way to the intercept.
The \(y\)-intercept occurs when \(x=0\). \(f(0)=9-(1)^2=\boxed8\).`,
  },
  {
    id: 30421, number: 421, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":2},
    question: String.raw`Let \(f(x)=\frac32x-\frac12\). For what value of \(x\) is \(f(-x)=2\)?`,
    choices: [String.raw`\(x=-\frac53\)`, String.raw`\(x=-\frac35\)`, String.raw`\(x=\frac53\)`, String.raw`\(x=\frac32\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`\(f(-x)=-\frac32x-\frac12=2\) so \(-\frac32x=\frac52\). Therefore, \(x=\frac52\cdot-\frac23=\boxed{-\frac53}\).
A sign check is to find the input \(u\) that produces \(2\). Solving \(3u-1=4\) gives \(u=5/3\). The problem specifies the input as \(-x\), so the requested \(x\) has the opposite sign. The constant term in \(f\) stays fixed when the input is negated.`,
  },
  {
    id: 30422, number: 422, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":3},
    question: String.raw`What is the smallest value of \(x\) that is a solution to \(-4\le1-2x\le8\)?`,
    choices: [String.raw`\(-\frac52\)`, String.raw`\(\frac72\)`, String.raw`\(\frac52\)`, String.raw`\(-\frac25\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Subtract \(1\) to get \(-5\le-2x\le7\). Divide by \(-2\), making sure to change the direction of the inequalities: \(-\frac72\le x\le\frac52\). From this, the smallest value of \(x\) is \(x=-\frac72\), which is not listed, so the answer is \(\boxed{\text{NOTA}}\).
As \(x\) decreases, \(1-2x\) increases. Thus the smallest allowed \(x\) occurs when \(1-2x\) reaches its upper bound of \(8\). Substituting \(x=-7/2\) gives \(1+7=8\), and decreasing \(x\) any further would violate that bound.`,
  },
  {
    id: 30423, number: 423, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":4},
    question: String.raw`If \(2\sqrt{12}+3\sqrt{27}=\sqrt n\) for some positive integer \(n\), what is the value of \(n\)?`,
    choices: [String.raw`30`, String.raw`195`, String.raw`300`, String.raw`507`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Look for the largest square factor of each radicand. Since \(12=4\cdot3\) and \(27=9\cdot3\), both terms are multiples of \(\sqrt3\). Combining the coefficients before squaring accounts for the cross term that would be lost by squaring the two summands separately.
Simplify the radicals so that \(2(2\sqrt3)+3(3\sqrt3)=13\sqrt3=\sqrt n\). Therefore, \(n=13^2\cdot3=\boxed{507}\).`,
  },
  {
    id: 30424, number: 424, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":5},
    question: String.raw`For real numbers \(a\) and \(b\), the power function \(f(x)=ax^b\) satisfies \(f(-1)=2\) and \(f(2)=-16\). Find \(f(-3)\).`,
    choices: [String.raw`18`, String.raw`-27`, String.raw`-54`, String.raw`54`, String.raw`NOTA`], answer: "D",
    solution: String.raw`It is given that \(a(-1)^b=2\) and \(a(2)^b=-16\). Since \(2^b>0\), the second equation implies \(a<0\). For a real power of \(-1\) to be defined over the reals, its value has magnitude \(1\). The first equation therefore gives \(|a|=2\), so \(a=-2\). Then \(-2(2)^b=-16\), giving \(2^b=8\) and \(b=3\). Therefore, \(f(x)=-2x^3\) and \(f(-3)=-2(-3)^3=\boxed{54}\).
As a shortcut, take absolute values first. The two data points give \(|f(2)|/|f(-1)|=16/2=2^b\), canceling \(|a|\) entirely. The resulting exponent \(3\) is odd, so changing the input from \(-1\) to \(-3\) multiplies the output by \(3^3\) while keeping its sign.`,
  },
  {
    id: 30425, number: 425, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":6},
    question: String.raw`For what value of \(k\) does the equation \(3-|2x-1|=x+k\) have only one real solution?`,
    choices: [String.raw`\(k=\frac12\)`, String.raw`\(k=\frac32\)`, String.raw`\(k=\frac52\)`, String.raw`\(k=\frac72\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Rearrange as \(k=3-|2x-1|-x\) and view \(k\) as the height of a horizontal line. The right side has slope \(2-1=1\) to the left of \(1/2\) and slope \(-2-1=-3\) to the right. It rises to one peak and then falls without bound, so only the height of the peak is attained once.
To have only one real solution, the line \(y=x+k\) must intersect the vertex \((\frac12,3)\) of the absolute value graph. Thus, \(3=\frac12+k\) showing \(k=\boxed{\frac52}\).

To check uniqueness, for \(x\le\frac12\) the equation is \(2+2x=x+k\), so \(x=k-2\), valid exactly when \(k\le\frac52\). For \(x\ge\frac12\) it is \(4-2x=x+k\), so \(x=(4-k)/3\), also valid exactly when \(k\le\frac52\). If \(k<\frac52\) these are two distinct solutions; if \(k>\frac52\) there are none. At \(k=\frac52\), both formulas give the single vertex \(x=\frac12\).`,
  },
  {
    id: 30426, number: 426, division: "Theta", topic: "Functions", difficulty: 2, methods: ["Inverse Functions"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":7},
    question: String.raw`Let \(f(x)=\frac{x+2}{x-2}\) and \(g(x)=f^{-1}(x)\). Find the value of \((f\cdot f^{-1})(4)\). NOTE: This is the multiplication and not the composition of the two functions.`,
    choices: [String.raw`10`, String.raw`6`, String.raw`4`, String.raw`2`, String.raw`NOTA`], answer: "A",
    solution: String.raw`\(f(4)=\frac{4+2}{4-2}=3\). To find \(f^{-1}(4)\), solve \(\frac{x+2}{x-2}=4\) to get \(x=\frac{10}{3}\). Thus, \((f\cdot f^{-1})(4)=3\cdot\frac{10}{3}=\boxed{10}\).
In the inverse calculation, clearing the denominator gives \(x+2=4x-8\), hence \(3x=10\). The resulting input differs from the excluded value \(2\). Here \(f^{-1}(4)\) means the input that produces \(4\), whereas the reciprocal of \(f(4)\) would be \(1/3\).`,
  },
  {
    id: 30427, number: 427, division: "Theta", topic: "Polynomials", difficulty: 2, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":8},
    question: String.raw`If the functions \(f(x)=2x^2+7x-4\) and \(g(x)=4x^2+bx+4\) share a root, what is the sum of all possible values \(b\)?`,
    choices: [String.raw`17`, String.raw`7`, String.raw`-10`, String.raw`-17`, String.raw`NOTA`], answer: "B",
    solution: String.raw`A shared root \(r\) must first be one of the roots of \(f\). Since \(f(0)\ne0\), we can divide \(4r^2+br+4=0\) by \(r\) to obtain \(b=-4(r+1/r)\). Thus each candidate for the common root determines exactly one possible coefficient.
Factor \(f(x)=2x^2+7x-4=(2x-1)(x+4)\) to find roots \(x=\frac12\), \(x=-4\). Thus,
\[g\left(\frac12\right)=4\left(\frac12\right)^2+b\left(\frac12\right)+4=0\]
for which \(b=-10\), or \(g(-4)=4(-4)^2-4b+4=0\) when \(b=17\). The sum is \(-10+17=\boxed7\).`,
  },
  {
    id: 30428, number: 428, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":9},
    question: String.raw`Lines \(p\) and \(q\) have equations \(2x+3y=4\) and \(ax+by=6\), respectively, where \(a\) and \(b\) are real numbers. If \(p\) and \(q\) are perpendicular and intersect at \((2,0)\), what is the value of \(a+b\)?`,
    choices: [String.raw`5`, String.raw`1`, String.raw`-1`, String.raw`-3`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Since line \(q\) passes through \((2,0)\), then \(2a+0b=6\) showing \(a=3\). Write line \(p\) as \(y=-\frac23x+\frac43\) to find its slope to be \(-\frac23\). The slope of \(q\) is the opposite reciprocal, \(\frac32=-\frac ab=-\frac3b\). Thus, \(b=-2\). Therefore, \(a+b=3-2=\boxed1\).
A geometric check uses the coefficients of \(p\). The vector \((2,3)\) is perpendicular to \(2x+3y=4\), so moving \(2\) units right and \(3\) up from \((2,0)\) reaches another point of \(q\), namely \((4,3)\). Substituting gives \(4(3)+3b=6\), confirming \(b=-2\).`,
  },
  {
    id: 30429, number: 429, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":10},
    question: String.raw`Consider the expressions \(r=\log_4 8\), \(s=\log_8 2\) and \(t=\log_{1/2}16\). Which of the following correctly compares these three values in increasing order?`,
    choices: [String.raw`\(t<s<r\)`, String.raw`\(t<r<s\)`, String.raw`\(r<t<s\)`, String.raw`\(s<t<r\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Write every base and argument as a power of \(2\). The definition \(\log_{2^m}(2^n)=u\) means \(2^{mu}=2^n\), hence \(u=n/m\). For the last logarithm the base \(1/2\) contributes \(m=-1\), which explains why that value is negative.
\(r=\frac32\) since \(4^{3/2}=8\), \(s=\frac13\) since \(8^{1/3}=2\), and \(t=-4\) since \((\frac12)^{-4}=16\). Thus, \(\boxed{t<s<r}\).`,
  },
  {
    id: 30430, number: 430, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: ["Tangency"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":11},
    question: String.raw`Consider the circle given by the equation \((x+a)^2+(y-b)^2=k\), where \(a\), \(b\), and \(k\) are positive real numbers. If the circle is tangent to both axes, find \(k\) in terms of both \(a\) and \(b\); i.e., the expression for \(k\) must include both \(a\) and \(b\) in it.`,
    choices: [String.raw`\(k=a+b\)`, String.raw`\(k=a^2+b^2\)`, String.raw`\(k=\frac{a^2+b^2}{2}\)`, String.raw`\(k=2a^2+2b^2\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The center is \((-a,b)\). A radius drawn to a point of tangency is perpendicular to the tangent line, so the contact points on the axes are \((-a,0)\) and \((0,b)\). The squared distances to them give \(k=b^2\) and \(k=a^2\). Adding those equations produces an expression involving both variables.
Since the circle is tangent to both axes, then \(a=b\) and the radius is \(a\), so \(k=a^2\). Notice that choice C has the correct value of \(k\) since
\[\frac{a^2+b^2}{2}=\frac{a^2+a^2}{2}=\frac{2a^2}{2}=a^2.\]
Therefore, \(\boxed{k=\frac{a^2+b^2}{2}}\).`,
  },
  {
    id: 30431, number: 431, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: ["Substitution"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":12},
    question: String.raw`What is the product of all the real solutions to \((x^2-5)^2=3(x^2-5)+4\)?`,
    choices: [String.raw`72`, String.raw`36`, String.raw`9`, String.raw`4`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Let \(u=x^2-5\). Then \(u^2-3u-4=(u-4)(u+1)=0\) so \(u=4\), \(u=-1\). Now solve \(x^2-5=4\) to find \(x=\pm3\) and \(x^2-5=-1\) to find \(x=\pm2\). The product of all the real solutions is \((3)(-3)(2)(-2)=\boxed{36}\).
The two quadratic factors in \(x\) are \(x^2-9\) and \(x^2-4\). Both have two distinct real roots, so all four roots count. For a monic quartic the product of all roots equals the constant term, here \((-9)(-4)=36\).`,
  },
  {
    id: 30432, number: 432, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":13},
    question: String.raw`The solution to \(x-2(x-1)+3(x-2)-4(x-3)=x+2x+3x+4x\) can be written in the form \(x=\frac pq\) for relatively prime positive integers \(p\) and \(q\). Find \(p+q\).`,
    choices: [String.raw`7`, String.raw`9`, String.raw`11`, String.raw`20`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Simplify to write \(x-2x+2+3x-6-4x+12=10x\) or \(-2x+8=10x\). Solve to find \(x=\frac23\). Thus, \(p+q=2+3=5\), which is not listed, so the answer is \(\boxed{\text{NOTA}}\).
Collecting all the \(x\) terms gives \(8=12x\), so the first fraction obtained is \(8/12\). Its numerator and denominator have common factor \(4\). Adding them before reducing would give the tempting choice \(20\), but the problem asks for relatively prime \(p,q\).`,
  },
  {
    id: 30433, number: 433, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":14},
    question: String.raw`Suppose \(y\) varies directly with \(x\) and \(z\) varies inversely with \(y\). It is given that \(z=-32\) when \(x=-\frac16\). Find the value of \(x\) when \(z=\frac13\).`,
    choices: [String.raw`\(x=32\)`, String.raw`\(x=16\)`, String.raw`\(x=1\)`, String.raw`\(x=-16\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Write the two variation laws using separate constants, \(y=mx\) and \(z=n/y\). Substitution gives \(xz=n/m\), a fixed product. The two measurements can therefore be linked directly by \((-1/6)(-32)=x(1/3)\) without finding either original constant.
It must be that \(z\) varies inversely with \(x\), so write \(z=\frac kx\). Then \(-32=\frac{k}{-1/6}\) so \(k=\frac{16}{3}\). So \(\frac13=\frac{16/3}{x}\) when \(x=\boxed{16}\).`,
  },
  {
    id: 30434, number: 434, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":15},
    question: String.raw`A hyperbola has asymptotes \(2x+3y=3\) and \(2x-3y=9\). If \((0,-1)\) is a vertex of the hyperbola, which of the following is a focus of the hyperbola?`,
    choices: [String.raw`\((3-\sqrt5,-1)\)`, String.raw`\((3,-1+\sqrt{13})\)`, String.raw`\((3+\sqrt{13},-1)\)`, String.raw`\((3,-1-\sqrt5)\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Adding the asymptote equations gives \(4x=12\), and substituting back gives \(y=-1\). The vertex lies horizontally from this intersection, so the horizontal semiaxis is \(a\). For this orientation the asymptotes run through the corners of a rectangle with half-width \(a\) and half-height \(b\), giving slopes \(\pm b/a\).
The asymptotes intersect at \((3,-1)\), which is the center of the horizontal hyperbola. The vertex is \(3\) units away from the center so \(a=3\). Since the slopes of the asymptotes are \(\pm\frac23\), then \(b=2\). Use \(c^2=a^2+b^2\) to find \(c=\sqrt{13}\). The foci are then \((3\pm\sqrt{13},-1)\), so the listed focus is \(\boxed{(3+\sqrt{13},-1)}\).`,
  },
  {
    id: 30435, number: 435, division: "Theta", topic: "Quadratics", difficulty: 3, methods: ["Discriminant Test"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":16},
    question: String.raw`Let \(f(x)=ax^2+bx+1\) and \(g(x)=bx^2+ax-1\), where \(a\) and \(b\) are both nonzero real numbers. How many possible pairs \((a,b)\) are there if \(f(x)\) and \(g(x)\) both have exactly one real root?`,
    choices: [String.raw`0`, String.raw`1`, String.raw`2`, String.raw`4`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Since \(a,b\ne0\), both functions really are quadratic. A single real root means a repeated root, so both discriminants must vanish. Keep the signs from the original equations in view. In particular, \(a=b^2/4>0\) and \(b=-a^2/4<0\), which lets us reject any extra sign introduced by squaring.
The discriminants \(b^2-4a=0\) and \(a^2+4b=0\). Thus, \(b^2=4a\) and \(a^2=-4b\). Square the first and substitute to get \(b^4=16a^2=16(-4b)\) so \(b^4+64b=b(b^3+64)=0\). Thus, \(b=0\), \(b=-4\). Since it is given that \(b\) is nonzero, then \(b=-4\). Then \(a^2=-4(-4)=16\) so \(a=\pm4\). The possible pairs \((a,b)\) are \((4,-4)\) and \((-4,-4)\). The first option checks since \((-4)^2-4(4)=0\) and \((4)^2+4(-4)=0\). However, the second one does not since \((-4)^2-4(-4)=32\ne0\). There is only \(\boxed1\) pair, \((4,-4)\), that works.`,
  },
  {
    id: 30436, number: 436, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":17},
    question: String.raw`The domain of the function \(f(x)=\frac{\sqrt{9-x^2}}{x+2}\) can be written as \([a,b)\cup(b,c]\) for real numbers \(a<b<c\). What is the value of \(a\cdot b\cdot c\)?`,
    choices: [String.raw`-18`, String.raw`-9`, String.raw`9`, String.raw`18`, String.raw`NOTA`], answer: "D",
    solution: String.raw`To be defined, \(9-x^2\ge0\) so \(-3\le x\le3\). However, the denominator cannot be zero, so \(x\ne-2\). Thus, the domain is \([-3,-2)\cup(-2,3]\). Then \(a\cdot b\cdot c=-3\cdot-2\cdot3=\boxed{18}\).
Check the endpoint symbols directly. At \(x=\pm3\) the numerator is zero and the denominator is nonzero, so the function has value \(0\) at both endpoints. At \(x=-2\) the numerator is \(\sqrt5\), but division by zero removes this input from both intervals.`,
  },
  {
    id: 30437, number: 437, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":18},
    question: String.raw`What could be the value of \(d\) so that the functions \(f(x)=4-(x+1)^2\) and \(g(x)=\frac{-4x^d+2x}{x^2+3}\) have the same end behavior?`,
    choices: [String.raw`2`, String.raw`3`, String.raw`4`, String.raw`5`, String.raw`NOTA`], answer: "C",
    solution: String.raw`For the quadratic \(f(x)\), both ends are approaching \(-\infty\) since the leading coefficient is negative. For the listed integer choices, the function \(g(x)\) has the same end behavior as \(-4x^{d-2}\), showing that \(d\) is an even integer greater than or equal to \(4\). Of the choices, \(\boxed{d=4}\).
Dividing numerator and denominator of \(g\) by \(x^2\) gives \((-4x^{d-2}+2/x)/(1+3/x^2)\) for \(x\ne0\). At \(d=2\) this tends to the finite value \(-4\). At \(d=3\) or \(5\) the dominant power is odd, so the two ends point in opposite directions. Only \(d=4\) gives a negative term growing in magnitude on both ends.`,
  },
  {
    id: 30438, number: 438, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Conjugates"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":19},
    question: String.raw`Let \(i=\sqrt{-1}\). If \(p(x)=x^4-2x^3+x^2+8x-20\) has \(x=1+2i\) as a root, what is the product of the real roots of \(p(x)\)?`,
    choices: [String.raw`4`, String.raw`-4`, String.raw`8`, String.raw`-20`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Non-real roots come in conjugate pairs, so \(x=1-2i\) is also a root. Thus,
\[\begin{aligned}
&q(x)=(x-(1+2i))(x-(1-2i))\\
&=x^2-2x+5
\end{aligned}\]
must be a factor. Divide \(p(x)\) by \(q(x)\) to get \(x^2-4\), whose roots are \(x=\pm2\). Their product is \(\boxed{-4}\).
The constant term gives another check. All four roots multiply to \(-20\) because the quartic is monic. The conjugate pair contributes \((1+2i)(1-2i)=5\), leaving \(-20/5\) for the other two. A second nonreal conjugate pair would have positive product, so the remaining roots must indeed be real.`,
  },
  {
    id: 30439, number: 439, division: "Theta", topic: "Inequalities", difficulty: 3, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":20},
    question: String.raw`In the plane, consider the graph of the solution set to \(4x-y\le5\) and \(ax-2y<3\). What is the smallest possible value of \(a\) so that any point in the second quadrant will be a solution to the system?`,
    choices: [String.raw`-5`, String.raw`-3`, String.raw`0`, String.raw`1`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Notice that in Quadrant 2, \(x<0\) and \(y>0\) so \(4x-y<0\le5\). Now \(ax-2y<3\) must contain Quadrant 2 as well. Notice \(ax-2y=3\) can be written as \(y=\frac a2x-\frac32\). As \(a\) varies, the line rotates about the \(y\)-intercept \((0,-\frac32)\). If \(a<0\), then the line decreases through the \(y\)-intercept, causing it to go into Quadrant 2. In fact, fixing any \(y>0\) and taking \(x\) sufficiently negative makes \(ax-2y\ge3\), so not every point works. For \(a\ge0\), \(ax\le0\) and \(-2y<0\), so every point in Quadrant 2 satisfies the inequality. Thus, \(a\ge0\) showing the smallest possible value of \(a\) to be \(\boxed0\).
An explicit counterexample works for every negative \(a\). Take \(x=5/a\) and \(y=1\). This point lies in Quadrant II, but \(ax-2y=5-2=3\), which fails the strict inequality. This rules out even negative values arbitrarily close to zero.`,
  },
  {
    id: 30440, number: 440, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: ["Completing the Square"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":21},
    question: String.raw`Consider the ellipse whose equation is \(16x^2-32x+9y^2+36y=92\). Construct a decreasing line from one vertex to one co-vertex of this ellipse. What is the greatest possible \(x\)-intercept of this line?`,
    choices: [String.raw`\(-\frac12\)`, String.raw`\(\frac43\)`, String.raw`\(\frac52\)`, String.raw`\(-\frac72\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Complete the square to write
\[\begin{aligned}
&16(x^2-2x+1)+9(y^2+4y+4)\\
&=92+16+36,
\end{aligned}\]
or \(16(x-1)^2+9(y+2)^2=144\). This can be written as
\[\frac{(x-1)^2}{9}+\frac{(y+2)^2}{16}=1,\]
yielding a vertical ellipse with center \((1,-2)\), \(a=4\) and \(b=3\). The vertices are \(A(1,-6)\), \(B(1,2)\) and the co-vertices are \(C(-2,-2)\), \(D(4,-2)\). One line with negative slope passes through \(B\) and \(D\). Its slope is \(\frac{2+2}{1-4}=-\frac43\). The equation of the line is \(y+2=-\frac43(x-4)\). When \(y=0\), \(2=-\frac43(x-4)\). So \(-\frac32=x-4\) and \(x=\frac52\). The other decreasing line passes through \(A\) and \(C\) with slope \(-\frac43\) and equation \(y+2=-\frac43(x+2)\). When \(y=0\), \(2=-\frac43(x+2)\) so \(x=-\frac72\). The greatest possible \(x\)-intercept is \(x=\boxed{\frac52}\).
Both decreasing lines have slope \(-4/3\). Starting at either co-vertex at height \(-2\), reaching \(y=0\) requires moving left by \(2/(4/3)=3/2\). The same leftward shift applies in both cases, so the greatest intercept comes from the rightmost co-vertex at \(x=4\).`,
  },
  {
    id: 30441, number: 441, division: "Theta", topic: "Matrices", difficulty: 2, methods: ["Determinant","Row Operations"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":22},
    question: String.raw`If \(\begin{vmatrix}2&-1&3\\0&-3&1\\1&1&-1\end{vmatrix}=12\), what is the value of \(\begin{vmatrix}0&6&-2\\-4&2&-6\\-2&-2&2\end{vmatrix}\)?`,
    choices: [String.raw`-12`, String.raw`-24`, String.raw`24`, String.raw`96`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Divide each row of the second matrix by \(-2\) to compare its entries with the first. The rows then appear in the order \(2,1,3\). Since each term in a determinant uses exactly one entry from every row, restoring the scale multiplies every term by three factors of \(-2\).
Notice rows \(1\) and \(2\) have swapped. Switching two rows multiplies the determinant by \(-1\). Also, every row has been multiplied by \(-2\), thus this contributes a factor of \((-2)^3=-8\). Thus, the new determinant has value \(12(-1)(-8)=\boxed{96}\).`,
  },
  {
    id: 30442, number: 442, division: "Theta", topic: "Conic Sections", difficulty: 1, methods: ["Distance Formula"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":23},
    question: String.raw`A parabola with focus \((-1,-2)\) contains \(P(-7,-10)\). What is the distance between \(P\) and the directrix?`,
    choices: [String.raw`5`, String.raw`\(5\sqrt2\)`, String.raw`10`, String.raw`\(10\sqrt2\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Distance from a point to a line is measured along the perpendicular. The directrix itself is unspecified, but every parabola with this focus passing through \(P\) must have that perpendicular length equal to the segment from \(P\) to the focus. The given coordinates determine this segment completely.
The distance between the focus and \(P\) is
\[\sqrt{(-1+7)^2+(-2+10)^2}=\sqrt{36+64}=10.\]
A property of a parabola is that any point on the parabola is equidistant to the focus and directrix. Thus, the distance from \(P\) to the directrix is also \(\boxed{10}\).`,
  },
  {
    id: 30443, number: 443, division: "Theta", topic: "Polynomials", difficulty: 1, methods: ["Remainder Theorem"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":24},
    question: String.raw`What is the remainder when \(f(x)=(x-1)(x+3)(2x-1)\) is divided by \(x+4\)?`,
    choices: [String.raw`-147`, String.raw`45`, String.raw`147`, String.raw`-45`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Division by a linear polynomial leaves a constant remainder \(r\), so \(f(x)=(x+4)Q(x)+r\) for some polynomial \(Q\). Setting \(x=-4\) makes the entire quotient term vanish, letting us read off \(r\) without expanding the product.
By the Remainder Theorem, the remainder is \(f(-4)=(-5)(-1)(-9)=\boxed{-45}\).`,
  },
  {
    id: 30444, number: 444, division: "Theta", topic: "Complex Numbers", difficulty: 3, methods: ["Real and Imaginary Parts"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":25},
    question: String.raw`How many complex numbers \(z=a+bi\) satisfy \(z^2=\overline z\) where \(\overline z\) is the conjugate of \(z\)?`,
    choices: [String.raw`1`, String.raw`2`, String.raw`3`, String.raw`4`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The equation to solve is \((a+bi)^2=a-bi\). Expand to find \((a^2-b^2)+2abi=a-bi\) so \(a^2-b^2=a\) and \(2ab=-b\). From the second equation, either \(b=0\) or \(a=-\frac12\). If \(b=0\), then \(a^2=a\) so \(a=0\) or \(a=1\). If \(a=-\frac12\), then \((-\frac12)^2-b^2=-\frac12\) so \(b^2=\frac34\) and \(b=\pm\frac{\sqrt3}{2}\). Therefore, there are \(\boxed4\) such complex numbers:
\[\begin{aligned}
&z=0+0i,\quad z=1+0i,\\
&\quad z=-\frac12+\frac{\sqrt3}{2}i,\quad z=-\frac12-\frac{\sqrt3}{2}i.
\end{aligned}\]
A geometric count uses absolute values. Writing \(r=|z|\) gives \(r^2=r\), so either \(z=0\) or \(|z|=1\). On the unit circle \(\overline z=1/z\), so the original equation becomes \(z^3=1\). Its three solutions are equally spaced at angles \(0^\circ,120^\circ,240^\circ\), in addition to the origin.`,
  },
  {
    id: 30445, number: 445, division: "Theta", topic: "Logs and Exponents", difficulty: 3, methods: ["Logarithms","Substitution"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":26},
    question: String.raw`What is the product of the real solutions to \(\frac{x^{\log_2x}}{x^2}=256\)?`,
    choices: [String.raw`\(\frac14\)`, String.raw`1`, String.raw`4`, String.raw`16`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Write as \(x^{\log_2x}=256x^2\). The logarithm requires \(x>0\). Take the logarithm base \(2\) of both sides and use log properties to write
\[(\log_2x)^2=8+2\log_2x.\]
Let \(u=\log_2x\) so \(u^2-2u-8=(u-4)(u+2)=0\) showing \(u=4\), \(u=-2\). Thus, \(\log_2x=4\) and \(\log_2x=-2\). Hence, \(x=2^4=16\) and \(x=2^{-2}=\frac14\). Their product is \((16)(\frac14)=\boxed4\).
Writing \(x=2^u\) directly turns the quotient into \(2^{u^2-2u}\). Since \(256=2^8\), completing the square gives \((u-1)^2=9\). The two exponents are symmetric about \(1\), so they add to \(2\) and the corresponding \(x\) values multiply to \(2^2\).`,
  },
  {
    id: 30446, number: 446, division: "Theta", topic: "Functions", difficulty: 1, methods: ["Nested Functions"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":27},
    question: String.raw`Define \(f(x)=2x+1\). If \((f\circ f\circ f\circ f)(x)=ax+b\), find \(a+b\).`,
    choices: [String.raw`15`, String.raw`23`, String.raw`31`, String.raw`47`, String.raw`NOTA`], answer: "C",
    solution: String.raw`A shortcut for the sum of coefficients is to evaluate the final function at \(x=1\), since \(a(1)+b=a+b\). Apply \(f\) four times, using each output as the next input, to get \(1\to3\to7\to15\to31\).
\[\begin{aligned}
&(f\circ f\circ f\circ f)(x)\\
&=2(2(2(2x+1)+1)+1)+1=16x+15.
\end{aligned}\]
So \(a+b=16+15=\boxed{31}\).`,
  },
  {
    id: 30447, number: 447, division: "Theta", topic: "Functions", difficulty: 2, methods: ["Distance Formula"],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":28},
    question: String.raw`Define \(f(x)=2x+1\). What is the distance between the intersection points of the graphs of the following two functions?
\[y=f(2+x^2)\quad\text{and}\quad y=f(4-x^2)\]`,
    choices: [String.raw`2`, String.raw`\(2\sqrt3\)`, String.raw`4`, String.raw`\(3\sqrt3\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Because \(f\) has nonzero slope, equal outputs force equal inputs. Thus we can set \(2+x^2=4-x^2\) immediately. Both input expressions depend only on \(x^2\), so the two opposite \(x\) values give the same height and the distance is purely horizontal.
\(f(2+x^2)=2(2+x^2)+1=2x^2+5\) and \(f(4-x^2)=2(4-x^2)+1=-2x^2+9\). Solve \(2x^2+5=-2x^2+9\) to find \(4x^2=4\) or \(x=\pm1\). The points \((1,7)\) and \((-1,7)\) are a distance \(\boxed2\) away.`,
  },
  {
    id: 30448, number: 448, division: "Theta", topic: "Simplification", difficulty: 3, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":29},
    question: String.raw`The expression \(\sqrt{11+6\sqrt2}+\sqrt{11-6\sqrt2}\) evaluates to an integer. What is that integer value?`,
    choices: [String.raw`4`, String.raw`5`, String.raw`6`, String.raw`7`, String.raw`NOTA`], answer: "C",
    solution: String.raw`We want \(\sqrt{11+6\sqrt2}=a+b\sqrt2\) for positive integers \(a,b\), in other words, \((a+b\sqrt2)^2=11+6\sqrt2\). Expanding, \(a^2+2b^2+2ab\sqrt2=11+6\sqrt2\). Then \(a^2+2b^2=11\) and \(2ab=6\). Substitute \(b=\frac3a\) into the first equation to get \(a^2+2(\frac9{a^2})=11\), or
\[a^4-11a^2+18=(a^2-9)(a^2-2)=0.\]
So \(a=3\) and \(b=1\). Thus, \(\sqrt{11+6\sqrt2}=3+\sqrt2\). Similarly, \(\sqrt{11-6\sqrt2}=3-\sqrt2\), which is positive. Their sum is \((3+\sqrt2)+(3-\sqrt2)=\boxed6\).
Alternatively, call the sum \(S\) and square it as a whole. The radical terms in the two squares cancel, and the cross term uses conjugates. Thus \[S^2=22+2\sqrt{11^2-(6\sqrt2)^2}=22+2\sqrt{49}=36.\] Both summands are positive, so only the positive square root is possible.`,
  },
  {
    id: 30449, number: 449, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: {"competition":"2026 January Regional","event":"Algebra 2 Individual","questionNumber":30},
    question: String.raw`What is the value of \(-2^2-(-2)^2-2^{-2}\)?`,
    choices: [String.raw`\(-\frac14\)`, String.raw`\(-\frac{33}{4}\)`, String.raw`-4`, String.raw`-12`, String.raw`NOTA`], answer: "B",
    solution: String.raw`A negative exponent calls for a reciprocal. Thus \(2^{-2}=1/2^2=1/4\) is positive, and the subtraction sign immediately before it makes its contribution \(-1/4\). Keep this distinction separate from the question of whether a minus sign is inside a squared base.
\[\begin{aligned}
&-2^2-(-2)^2-2^{-2}=-4-(4)-\frac14\\
&=-8-\frac14=\boxed{-\frac{33}{4}}.
\end{aligned}\]
Exponentiation takes precedence over an unparenthesized leading minus: \(-2^2=-(2^2)=-4\), whereas \((-2)^2=4\).`,
  },
  // 2025 January Regional — Algebra 2 Individual.
  {
    id: 30450, number: 450, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 1},
    question: String.raw`Let’s start with a nice warm-up! I’m feeling rusty with order of operations so help me get out of my funk and evaluate:  \(((5!) + 11 + ((1!)! + 9 + 9 + 8)) − (8 + (0! + 1!)! − 2 + (0 \cdot  0 \cdot  1))\)`,
    choices: [String.raw`90`, String.raw`120`, String.raw`150`, String.raw`180`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Evaluate the nested factorials from the inside out. In the first group \((1!)!=1!=1\). In the second, the outer factorial applies to the whole sum \(0!+1!=2\), giving \(2!=2\). This cancels the \(-2\) within the same parentheses before the outer subtraction.
Since \(0!=1\), the first group is \(120+11+(1+9+9+8)=158\). The group being subtracted is \(8+(1+1)!-2+0=8\). Thus the expression is \(158-8=150\).`,
  },
  {
    id: 30451, number: 451, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 2},
    question: String.raw`The trivial inequality states that the square of any real number is always nonnegative. Consider a real number \(x\). Which of the following inequalities mathematically describes the trivial inequality?`,
    choices: [String.raw`\(x^2>0\)`, String.raw`\(x^2\ge0\)`, String.raw`\(x^2<0\)`, String.raw`\(x^2\le0\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`If \(x>0\), both factors of \(x\cdot x\) are positive. If \(x<0\), both factors are negative and their product is again positive. The case \(x=0\) distinguishes the two choices that allow positive squares.
The square of any real number \(x\) is always nonnegative. This is given by \(x^2\ge0\), with equality achieved when \(x=0\).`,
  },
  {
    id: 30452, number: 452, division: "Theta", topic: "Quadratics", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 3},
    question: String.raw`Determine the abscissa of the vertex of a parabola given by \(y=x^2-3x+2025\).`,
    choices: [String.raw`\(-3\)`, String.raw`\(-3/2\)`, String.raw`\(3/2\)`, String.raw`3`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The abscissa is the \(x\)-coordinate. For \(y=ax^2+bx+c\) it is \(-b/(2a)\), which here gives \(-(-3)/(2\cdot1)=3/2\).
Completing the square gives \(y=(x-3/2)^2+2025-9/4\). The square is smallest when its base is zero. This also explains why changing the large constant would move the vertex up or down without changing its abscissa.`,
  },
  {
    id: 30453, number: 453, division: "Theta", topic: "Binomial Expansion", difficulty: 1, methods: ["Binomial Theorem"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 4},
    question: String.raw`Determine the value of the coefficient of the quadratic term in the binomial expansion of \((x-4)^4\).`,
    choices: [String.raw`4`, String.raw`16`, String.raw`64`, String.raw`96`, String.raw`NOTA`], answer: "D",
    solution: String.raw`To obtain \(x^2\), choose \(x\) from two of the four factors and \(-4\) from the other two. This gives \(\binom42(-4)^2=6\cdot16=96\). Using the binomial theorem, \((x-4)^4=x^4-16x^3+96x^2-256x+256\). The coefficient of the quadratic term is \(96\).
One way to see the factor \(6\) is to number the four parentheses from \(1\) to \(4\). The two positions contributing \(x\) can be \((1,2)\), \((1,3)\), \((1,4)\), \((2,3)\), \((2,4)\), or \((3,4)\). Choosing the two positions in the reverse order produces the same term, so each pair counts once.`,
  },
  {
    id: 30454, number: 454, division: "Theta", topic: "Functions", difficulty: 1, methods: ["Parity"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 5},
    question: String.raw`Consider a real-valued, continuous even function \(s\). Given that \(s(5)=5\), which of the following is the value of \(s(-5)\)?`,
    choices: [String.raw`\(-5\)`, String.raw`5`, String.raw`0`, String.raw`2025`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Recall that for all even functions, \(s(x)=s(-x)\). Then \(s(-5)=s(5)=5\).
Geometrically, an even graph is symmetric across the \(y\)-axis. Reflecting \((5,5)\) changes the first coordinate only, giving \((-5,5)\). This conclusion depends entirely on symmetry and holds even without continuity.`,
  },
  {
    id: 30455, number: 455, division: "Theta", topic: "Functions", difficulty: 1, methods: ["Parity"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 6},
    question: String.raw`Consider real-valued, continuous functions \(s\) and \(k\), where \(s\) is even and \(k\) is odd. Given that \(s(5)=5\) and \(k(6)=-6\), which of the following is the value of the product \(s(-5)k(-6)\)?`,
    choices: [String.raw`\(-30\)`, String.raw`\(-11\)`, String.raw`11`, String.raw`30`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Track the two symmetries separately. Reflecting the point \((5,5)\) across the \(y\)-axis preserves its height on \(s\). Rotating \((6,-6)\) halfway around the origin on the graph of \(k\) reverses both coordinates, so its new height is positive.
Recall that for all odd functions, \(k(-x)=-k(x)\). Thus \(k(-6)=6\). Evenness gives \(s(-5)=5\), so the product is \((5)(6)=30\).`,
  },
  {
    id: 30456, number: 456, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 7},
    question: String.raw`Determine the sum of the integer solutions of \(x^7=7x^6\).`,
    choices: [String.raw`7`, String.raw`13`, String.raw`14`, String.raw`21`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Dividing by \(x^6\) immediately would assume \(x\ne0\) and lose the solution \(0\). Factoring instead keeps that possibility visible. The exponent \(6\) tells us the multiplicity of the zero root, while the question asks for the distinct integer values.
Moving all terms to one side gives \(x^7-7x^6=x^6(x-7)=0\). Thus \(0\) and \(7\) are the only integer solutions, and their sum is \(7\).`,
  },
  {
    id: 30457, number: 457, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 8},
    question: String.raw`Determine the product of the integer solutions of \(x^2=2^x\).`,
    choices: [String.raw`8`, String.raw`16`, String.raw`32`, String.raw`64`, String.raw`NOTA`], answer: "A",
    solution: String.raw`For negative integers, \(2^x<1\) while \(x^2\ge1\). For \(x=0,1,2,3,4\), the squares are \(0,1,4,9,16\) and the powers of \(2\) are \(1,2,4,8,16\). They agree only at \(2\) and \(4\). For \(x\ge4\), \((x+1)^2/x^2\le25/16<2\), so after equality at \(4\) the exponential stays larger. The product is \((2)(4)=8\).
Consider how each side grows in a single step. From \(x\) to \(x+1\) the power of two doubles, while the square is multiplied by \((1+1/x)^2\). Starting at \(x=4\), this second multiplier decreases from \(25/16\). Thus once the exponential pulls ahead at \(5\), the gap cannot close.`,
  },
  {
    id: 30458, number: 458, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 9},
    question: String.raw`If \(K=3\), \(U=5\), \(N=27\), \(D=1\), evaluate the product \(KUNDU\).`,
    choices: [String.raw`2025`, String.raw`2045`, String.raw`4025`, String.raw`5555`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Each letter stands for one factor, so the two occurrences of \(U\) each supply a factor of five. The product \(KUNDU\) is \((3)(5)(27)(1)(5)=2025\).
To check the arithmetic, regroup the product as \((KN)(U^2)D\). Here \(KN=81=9^2\) and \(U^2=25=5^2\), so the product is the perfect square \((9\cdot5)^2=45^2\).`,
  },
  {
    id: 30459, number: 459, division: "Theta", topic: "Number Theory", difficulty: 1, methods: ["Base Conversion"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 10},
    question: String.raw`If \(10_s=s_{10}\) for positive integer \(s\), what is the minimum possible value of \(s\)? (Subscripts denote positional bases.)`,
    choices: [String.raw`2`, String.raw`5`, String.raw`10`, String.raw`100`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The base-\(s\) numeral \(10_s\) has value \(1\cdot s+0=s\). This holds for every positional integer base \(s\ge2\), so the minimum is \(2\).
In positional base \(s\) the available digits run from \(0\) through \(s-1\). The written numeral uses the digit \(1\), so \(s=1\) cannot work. In base \(2\), the left digit already represents one group of two, verifying the smallest case.`,
  },
  {
    id: 30460, number: 460, division: "Theta", topic: "Number Theory", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 11},
    question: String.raw`Sanjoy’s favorite number is 11. He wants you to calculate the sum of the first 11 positive integer palindromes. A palindrome is a number that remains the same when its digits are reversed.`,
    choices: [String.raw`45`, String.raw`56`, String.raw`69`, String.raw`78`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Start with \(1\) because the question asks for positive palindromes. All nine single digits qualify, and their sum is \(9(10)/2=45\). A two-digit palindrome must have matching tens and units digits, so the next entries are consecutive positive multiples of \(11\).
The first 11 positive integer palindromes are \(1,2,3,4,5,6,7,8,9,11,22\). Summing these gives \(45+11+22=78\).`,
  },
  {
    id: 30461, number: 461, division: "Theta", topic: "Quadratics", difficulty: 2, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 12},
    question: String.raw`Sanjoy’s favorite quadratic polynomial \(f\) satisfies \(f(x)\ge0\) for all real \(x\), \(f(1)=0\), and \(f(3)=3\). What is \(f(5)\)?`,
    choices: [String.raw`9`, String.raw`12`, String.raw`15`, String.raw`18`, String.raw`NOTA`], answer: "B",
    solution: String.raw`At \(x=1\) the polynomial vanishes. A simple real root would force the polynomial to change sign, contradicting nonnegativity. Hence \(f(x)=a(x-1)^2\). Substitution at \(3\) gives \(4a=3\), so \(f(5)=16(3/4)=12\).
Since \((1,0)\) is the minimum of the parabola, its height grows as the square of the horizontal distance from \(1\). Moving from \(x=3\) to \(x=5\) doubles that distance from \(2\) to \(4\), so the height is multiplied by \(2^2=4\). This gives \(4f(3)\) directly.`,
  },
  {
    id: 30462, number: 462, division: "Theta", topic: "Inequalities", difficulty: 2, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 13},
    question: String.raw`The two-variable Arithmetic Mean–Geometric Mean (AM-GM) Inequality states that if \(x\) and \(y\) are nonnegative real numbers, then \((x+y)/2\ge\sqrt{xy}\), with equality occurring at \(x=y\). Which of the following assertions can be shown with AM-GM? I. For all \(x>0\), \((x^2+1)/x\ge2\). II. For all rectangles with a fixed positive area, the rectangle with the minimal perimeter is a square.`,
    choices: [String.raw`I only`, String.raw`II only`, String.raw`I & II`, String.raw`Neither`, String.raw`NOTA`], answer: "C",
    solution: String.raw`In both assertions, look for a sum of two positive quantities whose product stays fixed. In I, dividing each numerator term by \(x\) produces two terms with product \(1\), and they are equal at \(x=1\). In II, half the perimeter is a sum of sides whose product is the given area.
Applying AM-GM to \(x\) and \(1/x\) gives \(x+1/x\ge2\). For a rectangle of length \(l\) and width \(w\), its perimeter satisfies \(2(l+w)\ge4\sqrt{lw}\). The area \(lw\) is fixed, and equality is attained precisely when \(l=w\). Both assertions follow.`,
  },
  {
    id: 30463, number: 463, division: "Theta", topic: "Polynomials", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 14},
    question: String.raw`According to the Fundamental Theorem of Algebra, how many complex roots, counted with multiplicity, does a degree 14 univariate, monic polynomial with complex coefficients have? Recall that a univariate polynomial is a single-variable polynomial and a monic polynomial has leading coefficient 1.`,
    choices: [String.raw`1`, String.raw`7`, String.raw`13`, String.raw`14`, String.raw`NOTA`], answer: "D",
    solution: String.raw`A degree 14 polynomial over the complex numbers factors into 14 linear factors. Each factor contributes a root, and repeated factors count according to their multiplicity. The answer is 14.
For instance, \((x-2)^{14}\) has just one distinct root but contributes \(14\) copies of it. Real numbers also count as complex numbers. A nonzero leading coefficient other than \(1\) would only scale the polynomial and would leave this root count unchanged.`,
  },
  {
    id: 30464, number: 464, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: ["Difference of Squares"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 15},
    question: String.raw`The Yevseyeva function is defined as \(y=(x^2-7x+9)^3-x^2(x^2-7x+9)\). Determine the number of times the Yevseyeva function crosses the \(x\)-axis.`,
    choices: [String.raw`3`, String.raw`4`, String.raw`5`, String.raw`6`, String.raw`NOTA`], answer: "B",
    solution: String.raw`A zero at \(x=r\) is a crossing exactly when the function changes sign there. After factoring out the full power \((x-r)^m\), the remaining factor is nonzero near \(r\) and keeps its sign. Thus it is the parity of \(m\) that matters. Odd powers switch signs, and even powers keep the same sign.
Let \(P=x^2-7x+9\). Then \(P^3-x^2P=P(P-x)(P+x)=P(x^2-8x+9)(x-3)^2\). The first two quadratics each have two distinct real zeros (discriminants \(13\) and \(28\)). A common zero would have to be \(0\) by subtraction, but both have constant term \(9\). Neither vanishes at \(3\). The four simple zeros cross the axis, while the double zero at \(3\) only touches it.`,
  },
  {
    id: 30465, number: 465, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 16},
    question: String.raw`Evaluate \(\prod_{n=1}^{2025}\log(n)\). Hint: This is referred to as big-pi notation and denotes the product of the entries.`,
    choices: [String.raw`0`, String.raw`1`, String.raw`2025`, String.raw`5050`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Write the first few factors as \(\log(1)\cdot\log(2)\cdot\log(3)\cdots\). The usual rule \(\log a+\log b=\log(ab)\) applies to sums of logarithms. For this product, it is enough to look for a single zero factor, and every valid base raised to the zeroth power gives \(1\).
Life is so much easier when the product ends up being 0, since \(\log(1)=0\). The factor for \(n=1\) is zero and every other factor is defined, so the entire product is zero.`,
  },
  {
    id: 30466, number: 466, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Change of Base"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 17},
    question: String.raw`For positive \(s,k\) for which both logarithms are defined, if \(\log_s(k^2)=3\), then \(\log_k(s^2)\) equals which of the following?`,
    choices: [String.raw`\(4/3\)`, String.raw`\(5/3\)`, String.raw`2`, String.raw`3`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Using change of base gives \(2\ln k=3\ln s\). Then \(\log_k(s^2)=2\ln s/\ln k=4/3\).
In exponential form the given information is \(k^2=s^3\). Squaring gives \(k^4=s^6=(s^2)^3\), so taking the real cube root yields \(s^2=k^{4/3}\). The requested logarithm simply reads off this exponent.`,
  },
  {
    id: 30467, number: 467, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Rational Root Theorem"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 18},
    question: String.raw`Per the Rational Root Theorem, what is the cardinality of the set of all possible rational roots generated by the polynomial \(f(x)=x^4-3x^2+2x+144\)? I.e., if \(f(x)\) has any rational roots, then they are elements of this set.`,
    choices: [String.raw`15`, String.raw`30`, String.raw`72`, String.raw`144`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The leading coefficient is 1, so the candidates are all integral divisors of \(144=2^4 3^2\). There are \((4+1)(2+1)=15\) positive divisors. Including their negatives gives 30 candidates.
Each positive divisor has a unique expression \(2^i3^j\), where \(i\) can be any integer from \(0\) to \(4\) and \(j\) any integer from \(0\) to \(2\). These choices are independent and include \(1\) when both exponents are zero. The count describes the candidates to test, even if none make the polynomial vanish.`,
  },
  {
    id: 30468, number: 468, division: "Theta", topic: "Algebra", difficulty: 2, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 19},
    question: String.raw`If \(S/(x+3)+K/(x-3)=(5x+3)/(x^2-9)\) for all \(x\ne\pm3\), evaluate the product \(SK\).`,
    choices: [String.raw`2`, String.raw`3`, String.raw`5`, String.raw`6`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Clearing denominators gives the polynomial identity \(S(x-3)+K(x+3)=5x+3\). This identity extends to all real \(x\). At \(x=3\) it gives \(6K=18\), and at \(x=-3\) it gives \(-6S=-12\). Thus \(SK=(2)(3)=6\).
Alternatively, compare coefficients in the cleared identity. The \(x\) terms give \(S+K=5\) and the constants give \(3K-3S=3\). Adding \(K-S=1\) to the first equation gives \(2K=6\), so \(K=3\) and \(S=2\). This route avoids evaluating at either excluded input.`,
  },
  {
    id: 30469, number: 469, division: "Theta", topic: "Algebra", difficulty: 2, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 20},
    question: String.raw`If \(xy=10\) and \(x^2y+xy^2-x-y=108\), what is the value of \(x^2+y^2\)?`,
    choices: [String.raw`100`, String.raw`120`, String.raw`124`, String.raw`144`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Both cubic terms contain the known product \(xy\). Replace \(x^2y\) by \(10x\) and \(xy^2\) by \(10y\) to reduce the second equation to \(9x+9y=108\). Together, the sum and product determine the sum of squares even though they do not specify which number is \(x\).
Factoring gives \((xy-1)(x+y)=108\). Since \(xy=10\), we have \(x+y=12\). Thus \(x^2+y^2=(x+y)^2-2xy=144-20=124\).`,
  },
  {
    id: 30470, number: 470, division: "Theta", topic: "Combinatorics", difficulty: 3, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 21},
    question: String.raw`In the distant future, individual FAMAT tests will consist of 30 questions with a scale where you earn 6 points for each correct response, 0 points for each incorrect response, and 1 point for each blank response. What is the lowest positive integer score that cannot be achieved?`,
    choices: [String.raw`133`, String.raw`139`, String.raw`141`, String.raw`161`, String.raw`NOTA`], answer: "D",
    solution: String.raw`With \(c\) correct responses, the number of blanks can be any integer from 0 through \(30-c\). Thus every score from \(6c\) through \(5c+30\) is attainable. Consecutive intervals meet or overlap while \(6(c+1)\le5c+31\), or \(c\le25\). They therefore cover every score from 0 through \(5(26)+30=160\). The interval for 27 correct starts at 162, so 161 is the first gap.
To see why the boundary falls there, \(25\) correct answers allow up to five blanks, covering \(150\) through \(155\). With \(26\) correct the scores start at \(156\), but there is room for only four blanks. Getting \(161\) would require a fifth blank or another correct response, which already raises the minimum to \(162\).`,
  },
  {
    id: 30471, number: 471, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Vieta's Formulas"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 22},
    question: String.raw`Consider the polynomial \(f(x)=5x^4-3x^2+2x-1337\). Given it has complex roots \(a,b,c,d\), determine the value of \(abc+abd+bcd+acd\). Hint: Think about which quotient of coefficients provides information about the sum of the roots taken 3 at a time.`,
    choices: [String.raw`\(-3/5\)`, String.raw`\(-2/5\)`, String.raw`\(2/5\)`, String.raw`\(3/5\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Write \(f(x)=5(x-a)(x-b)(x-c)(x-d)\). To get the linear term, take \(x\) from one factor and the negative roots from the other three. Thus \(-5(abc+abd+bcd+acd)=2\). Equivalently, Vieta’s formulas give the sum of the products of three roots as the negative of the linear coefficient divided by the leading coefficient. Here it is \(-2/5\).
The index of the coefficient can be checked by counting degrees. Choosing three roots uses three of the four factors, leaving just one \(x\). The missing \(x^3\) term therefore tells us that \(a+b+c+d=0\) and places no requirement that the sum of triple products vanish.`,
  },
  {
    id: 30472, number: 472, division: "Theta", topic: "Polynomials", difficulty: 3, methods: ["Vieta's Formulas"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 23},
    question: String.raw`Consider the polynomial \(f(x)=x^3+3x^2+4x+1\). Given it has complex roots \(a,b,c\), determine the value of \((ab)^2+(bc)^2+(ac)^2\). Hint: Use Vieta’s formulas.`,
    choices: [String.raw`3`, String.raw`5`, String.raw`7`, String.raw`10`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Think of \(ab,bc,ac\) as the three quantities being squared. A typical cross product is \((ab)(bc)=abc\cdot b\), with the repeated letter left over after removing \(abc\). The other two leave \(a\) and \(c\), which is why their sum can be expressed using just the product and sum of the original roots.
By Vieta’s formulas, \(ab+bc+ac=4\), \(abc=-1\), and \(a+b+c=-3\). Squaring the pairwise sum gives \((ab+bc+ac)^2=(ab)^2+(bc)^2+(ac)^2+2abc(a+b+c)\). Subtracting the cross terms gives \(16-2(-1)(-3)=10\).`,
  },
  {
    id: 30473, number: 473, division: "Theta", topic: "Polynomial Equations", difficulty: 3, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 24},
    question: String.raw`Consider the polynomial \(f(x)=x^4-2x^3+x^2-2x+1\). Determine the sum of its real roots. Hint: Make use of the symmetry of the polynomial by dividing by \(x^2\) and let \(a=x+1/x\).`,
    choices: [String.raw`\(-2\)`, String.raw`\(1-\sqrt2\)`, String.raw`\(1+\sqrt2\)`, String.raw`2`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Zero is not a root. Dividing by \(x^2\) and setting \(a=x+1/x\) gives \(x^2+x^{-2}-2(x+x^{-1})+1=0\). Since \(x^2+x^{-2}=a^2-2\), we obtain \(a^2-2a-1=0\), so \(a=1\pm\sqrt2\). For real \(x\), the quadratic \(x^2-ax+1=0\) requires \(a^2\ge4\). Only \(1+\sqrt2\) satisfies this, and its two real roots sum to \(1+\sqrt2\).
The distinction between real and complex roots matters here. The two roots associated with \(a=1-\sqrt2\) are nonreal conjugates whose sum is still \(1-\sqrt2\). Adding that contribution back gives \(2\), the sum predicted by the cubic coefficient for all four roots.`,
  },
  {
    id: 30474, number: 474, division: "Theta", topic: "Complex Numbers", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 25},
    question: String.raw`Determine the value of \(i^{2025}\).`,
    choices: [String.raw`\(i\)`, String.raw`\(-i\)`, String.raw`1`, String.raw`\(-1\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The relation \(i^2=-1\) gives \(i^4=(-1)^2=1\). Thus grouping the factors in blocks of four removes each complete block without changing the product. Only the remainder of the exponent upon division by \(4\) matters.
The positive integral powers of \(i\) cycle every four terms: \(i,-1,-i,1\). Since \(2025=4(506)+1\), the value is \(i\).`,
  },
  {
    id: 30475, number: 475, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 26},
    question: String.raw`Determine the value of \(\log(-1)\) in the real number system, where \(\log\) denotes the natural logarithm.`,
    choices: [String.raw`0`, String.raw`1`, String.raw`\(e\)`, String.raw`\(\pi\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`If there were a real answer \(t\), the defining equation for the logarithm would give \(e^t=-1\). Even a negative exponent only takes a reciprocal of a positive number, so no real exponent can produce that sign.
The real natural logarithm is defined only for positive inputs. Since \(-1<0\), the expression has no real value. The answer is NOTA.`,
  },
  {
    id: 30476, number: 476, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square"],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 27},
    question: String.raw`Determine the area enclosed by \(x^2-4x+y^2-10y+4=0\).`,
    choices: [String.raw`\(3\pi\)`, String.raw`\(5\pi\)`, String.raw`\(25\pi\)`, String.raw`\(27\pi\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Move the constant to get \(x^2-4x+y^2-10y=-4\). Half the linear coefficients are \(-2\) and \(-5\), whose squares are \(4\) and \(25\). Adding both squares to each side gives the new right side \(-4+4+25=25\), which is already the squared radius.
Completing the squares gives \((x-2)^2+(y-5)^2=25\). The enclosed region is a disk of radius 5, so its area is \(25\pi\).`,
  },
  {
    id: 30477, number: 477, division: "Theta", topic: "Conic Sections", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 28},
    question: String.raw`Sanjoy is rusty with conics. Sofiya, the mathematical prodigy, asks him to identify the conic section given the following definition: A closed plane curve generated by a point moving in such a way that the sum of its distances from two distinct fixed points is a constant greater than the distance between them. Help Sanjoy identify the conic section.`,
    choices: [String.raw`Parabola`, String.raw`Hyperbola`, String.raw`Circle`, String.raw`Ellipse`, String.raw`NOTA`], answer: "D",
    solution: String.raw`A nondegenerate ellipse has a constant sum of distances to its two foci. The distinct foci distinguish this instance from a circle, so the answer is ellipse.
For fixed points \(F_1,F_2\) and a moving point \(P\), the triangle inequality gives \(PF_1+PF_2\ge F_1F_2\). Equality would place \(P\) on the segment joining the foci. The strict condition on the constant rules out this collapsed case. A hyperbola would instead keep the absolute difference of the distances fixed.`,
  },
  {
    id: 30478, number: 478, division: "Theta", topic: "Conic Sections", difficulty: 3, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 29},
    question: String.raw`Sanjoy asks Sofiya out on a date. She tells him she might consider it if he can correctly identify the conic section determined by the following equation: \(31x^2+12xy+y^2-50x-125=0\). Help Sanjoy secure that date and identify the conic section.`,
    choices: [String.raw`Parabola`, String.raw`Hyperbola`, String.raw`Circle`, String.raw`Ellipse`, String.raw`NOTA`], answer: "E",
    solution: String.raw`The terms involving \(y\) are \(y^2+12xy\). Add and subtract \(36x^2\) to write the left side as \((y+6x)^2-5x^2-50x-125\). Complete the square to obtain \((y+6x)^2=5(x+5)^2\). Factoring yields two intersecting lines, \(y+6x=\pm\sqrt5(x+5)\). This degenerate conic is none of the four listed curves.
Both line equations pass through \((-5,30)\), and their slopes are \(-6+\sqrt5\) and \(-6-\sqrt5\). The positive discriminant \(12^2-4(31)(1)=20\) is consistent with two real directions. Factoring is what distinguishes this crossing pair of lines from a hyperbola with two separate branches.`,
  },
  {
    id: 30479, number: 479, division: "Theta", topic: "Combinatorics", difficulty: 1, methods: [],
    source: {"competition": "2025 January Regional", "event": "Algebra 2 Individual", "questionNumber": 30},
    question: String.raw`Welcome to the end of the test! Did you know there are 15,120 distinct permutations of the letters in the word ‘YEVSEYEVA’? To earn your points, count the number of distinct letters in the word ‘YEVSEYEVA.’`,
    choices: [String.raw`4`, String.raw`5`, String.raw`6`, String.raw`9`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The letters occurring in YEVSEYEVA are Y, E, V, S and A. Repeated occurrences contribute no new letters, giving 5 distinct letters.
A frequency check gives two copies of Y, three of E, two of V, one of S, and one of A. The counts sum to nine positions. The number of distinct letters is the number of groups in this tally, independent of how the positions are arranged.`,
  },
  // 2025 February Regional — Algebra 2 Individual.
  {
    id: 30480, number: 480, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 1},
    question: String.raw`Let \(f(x)=x-x^2-6\). What is the value of \(f(-2)\)?`,
    choices: [String.raw`0`, String.raw`12`, String.raw`−12`, String.raw`−4`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Rewrite the expression as \(f(x)=x+(-1)x^2-6\). When \(x=-2\), the square contributes a positive \(4\) before its coefficient \(-1\) is applied. The linear and quadratic terms then both contribute negatively.
\(f(-2)=-2-(-2)^2-6=-2-4-6=-12\).`,
  },
  {
    id: 30481, number: 481, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 2},
    question: String.raw`Taylor, Malone, and Ian were comparing their ages today. The sum of their ages is 78 years. Taylor is five years older than Malone. In four years, Ian’s age in years will be half of Taylor’s age in years. How many years older is Taylor than Ian today?`,
    choices: [String.raw`24`, String.raw`19`, String.raw`15`, String.raw`13`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Let their ages be \(t\), \(m\), and \(i\), respectively. Given: \(t+m+i=78\), \(t=5+m\), \(i+4=\tfrac12(t+4)\). Substitute \(m=t-5\) and \(i=\tfrac12t-2\) into the first equation: \(t+(t-5)+(\tfrac12t-2)=78\) or \(\tfrac52t-7=78\). Solve to find \(t=34\) so \(i=15\). Therefore, \(t-i=19\).
An alternative is to work entirely four years from now. The total age will be \(78+3(4)=90\). If Ian is then \(u\), Taylor will be \(2u\) and Malone \(2u-5\). Thus \(5u-5=90\), giving \(u=19\). The age gap \(2u-u\) stays the same when we move back four years.`,
  },
  {
    id: 30482, number: 482, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 3},
    question: String.raw`A recipe for 2 dozen chocolate chip cookies calls for \(1\tfrac12\) cups of flour. The number of chocolate chip cookies made varies directly with the number of cups of flour. How many cups of flour are needed to make 5 dozen chocolate chip cookies using the same recipe? NOTE: A “dozen” is 12.`,
    choices: [String.raw`\(3\tfrac14\)`, String.raw`\(3\tfrac34\)`, String.raw`\(4\tfrac14\)`, String.raw`\(4\tfrac12\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`It will take 2.5 times as much flour to make 5 dozen cookies compared to 2 dozen. This results in \(\frac52\cdot1\tfrac12=\frac52\cdot\frac32=\frac{15}{4}=3\tfrac34\) cups.
The unit rate is \((3/2)/2=3/4\) cup per dozen. Five dozen therefore require five copies of \(3/4\) cup. Counting in dozens is valid because converting both cookie quantities into individual cookies would multiply both sides of their ratio by \(12\).`,
  },
  {
    id: 30483, number: 483, division: "Theta", topic: "Complex Numbers", difficulty: 1, methods: ["Conjugates"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 4},
    question: String.raw`Let \(u=2+4i\), \(w=1+i\), and \(z=1-i\), where \(i=\sqrt{-1}\). If \(u/w+z=a+bi\) for real values \(a\) and \(b\), what is the value of \(a\cdot b\)?`,
    choices: [String.raw`0`, String.raw`−4`, String.raw`4`, String.raw`−6`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Notice that \(z\) is the conjugate of \(w\), so \(wz=(1+i)(1-i)=1-i^2=2\). This gives \(1/w=z/2\). The entire expression can then be grouped as \(z(u/2+1)=(1-i)(2+2i)\), a real number.
\(\frac{u}{w}=\frac{2+4i}{1+i}=\frac{(2+4i)(1-i)}{2}=(1+2i)(1-i)=3+i\). Thus, \(\frac{u}{w}+z=3+i+1-i=4+0i\). Therefore, \(a\cdot b=4\cdot0=0\).`,
  },
  {
    id: 30484, number: 484, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 5},
    question: String.raw`What is the sum of all real solutions to the equation \(2/(x-1)-3/(x+1)=1/(x^2-1)\) where terms are defined?`,
    choices: [String.raw`0`, String.raw`3`, String.raw`4`, String.raw`5`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Factor \(x^2-1=(x-1)(x+1)\) and exclude \(1,-1\) before canceling anything. Each fraction on the left is missing one factor of the common denominator. In the second term the minus sign applies to the entire remaining product, so \(-3(x-1)=-3x+3\).
Multiply by the LCD of \(x^2-1\) to get \(2(x+1)-3(x-1)=1\) or \(-x+5=1\) so \(x=4\) is the only solution. This value is in the domain since \(x\ne\pm1\).`,
  },
  {
    id: 30485, number: 485, division: "Theta", topic: "Simplification", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 6},
    question: String.raw`Consider the following four real values: \(\log_{100}99\), \(-3^2\), \((-8)^{5/3}\), and \(-3+\left|-3-|-3-3|\right|\). How many of these values are negative?`,
    choices: [String.raw`1`, String.raw`2`, String.raw`3`, String.raw`4`, String.raw`NOTA`], answer: "B",
    solution: String.raw`A sign check suffices for each term. The logarithm lies between \(0\) and \(1\) since \(100^0<99<100^1\). In the power expressions, the leading minus in \(-3^2\) stays outside the square, while the odd root and odd power both preserve the negative sign of \(-8\). In the last term the outer absolute value is \(3\) plus a positive distance, so it exceeds the initial subtraction of \(3\).
\(\log_{100}99>0\) since \(\log_{100}1=0\) and \(y=\log_{100}x\) is an increasing function. \(-3^2=-9<0\). \((-8)^{5/3}=(\sqrt[3]{-8})^5=(-2)^5=-32<0\). Finally, \(-3+|-3-|-3-3||=-3+|-3-6|=-3+9=6>0\). Exactly two values are negative.`,
  },
  {
    id: 30486, number: 486, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 7},
    question: String.raw`Line L passes through the point \((−2,4)\) with an x-intercept of \((1,0)\). What is the y-intercept of the line perpendicular to L with the same x-intercept?`,
    choices: [String.raw`\(−3/4\)`, String.raw`\(3/4\)`, String.raw`\(−4/3\)`, String.raw`\(4/3\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The slope of L is \(\frac{0-4}{1-(-2)}=-\frac43\) so the slope of a perpendicular line is \(\frac34\). The equation of the perpendicular line is \(y=\frac34(x-1)\). When \(x=0\), \(y=-\frac34\).
Starting at \((1,0)\) on the perpendicular, reaching the \(y\)-axis means moving one unit left. A slope of \(3/4\) then changes the height by \((3/4)(-1)\). This checks why the intercept is negative even though the new slope is positive.`,
  },
  {
    id: 30487, number: 487, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 8},
    question: String.raw`Which expression correctly solves for \(x\) in the equation \(1/R=1/x+1/y\), where all quantities are nonzero and \(y\ne R\)?`,
    choices: [String.raw`\(x=(y-R)/(yR)\)`, String.raw`\(x=Ry/(y-R)\)`, String.raw`\(x=R-y\)`, String.raw`\(x=(R-y)/(yR)\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`\(\frac1R=\frac1x+\frac1y\) is equivalent to \(\frac1R=\frac{x+y}{xy}\). Cross-multiply to write \(xy=Rx+Ry\) or \(x(y-R)=Ry\). Divide to find \(x=\frac{yR}{y-R}\).
Isolating the reciprocal first gives \(1/x=1/R-1/y=(y-R)/(Ry)\). This is the tempting first choice, but the desired quantity is \(x\), so take the reciprocal once more. The condition \(y\ne R\) ensures this last step is possible.`,
  },
  {
    id: 30488, number: 488, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Vieta's Formulas"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 9},
    question: String.raw`Let \(p(x)=2x^3+3x^2-8x+3\). Given that \(x=1/2\) is a root of \(p(x)\), what is the sum of all the roots of \(p(x)\)?`,
    choices: [String.raw`\(−3/2\)`, String.raw`−3`, String.raw`\(3/4\)`, String.raw`3`, String.raw`NOTA`], answer: "A",
    solution: String.raw`To see the division directly, the leading term of the quotient must be \(x^2\). Subtracting \(x^2(2x-1)\) leaves \(4x^2-8x+3\). Subtracting \(2x(2x-1)\) next leaves \(-6x+3=-3(2x-1)\), supplying the last term of the quotient.
Since \(x=\frac12\) is a root of \(p(x)\), then \((2x-1)\) is a factor. Use division to write \(2x^3+3x^2-8x+3=(2x-1)(x^2+2x-3)=(2x-1)(x+3)(x-1)\). The roots of \(p(x)\) are now \(x=\frac12\), \(x=-3\), and \(x=1\) whose sum is \(-\frac32\).

Alternatively, use Vieta’s Theorem. Set \(2x^3+3x^2-8x+3=0\) and divide by 2 to get \(x^3+\frac32x^2-4x+\frac32=0\). Let the roots be \(x=q\), \(x=r\), \(x=s\). Then \((x-q)(x-r)(x-s)=0\). Expand and simplify to find \(x^3-(q+r+s)x^2+(qr+rs+qs)x-qrs=0\). Comparing coefficients of \(x^2\) reveals that \(-(q+r+s)=\frac32\) or \(q+r+s=-\frac32\).`,
  },
  {
    id: 30489, number: 489, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 10},
    question: String.raw`The graph of a hyperbola has asymptotes \(x-2y=3\) and \(x+2y=-1\). One of its vertices is \((−5,−1)\). What is the distance between the foci of the hyperbola?`,
    choices: [String.raw`\(6\sqrt3\)`, String.raw`\(3\sqrt5\)`, String.raw`\(6\sqrt5\)`, String.raw`\(12\sqrt3\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The asymptotes intersect at the center of the hyperbola. Add the two given asymptote equations to get \(x=1\) so \(y=-1\). The given vertex is 6 units from the center so \(a=6\). Since one asymptote has slope \(\frac12=b/a\), this shows that \(b=3\). Therefore, \(c^2=a^2+b^2=45\) so \(c=3\sqrt5\), which is the distance from the center to a focus. The foci are then \(6\sqrt5\) units apart.
The center and given vertex share the same \(y\)-coordinate, so the foci also lie on \(y=-1\). Their coordinates are \((1-3\sqrt5,-1)\) and \((1+3\sqrt5,-1)\). Subtracting their \(x\)-coordinates cancels the center's offset and doubles the focal distance.`,
  },
  {
    id: 30490, number: 490, division: "Theta", topic: "Quadratics", difficulty: 2, methods: ["Discriminant Test"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 11},
    question: String.raw`Find the value \(k\) so that the nonlinear system \(y=(x-1)^2+3,\quad y=k-x^2\) has only one real solution.`,
    choices: [String.raw`\(5/2\)`, String.raw`\(7/2\)`, String.raw`\(11/2\)`, String.raw`\(13/2\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Set the two equations equal: \((x-1)^2+3=k-x^2\) which is equivalent to \(2x^2-2x+4-k=0\). To have only one solution, the discriminant \((-2)^2-4(2)(4-k)=0\). Solve to find \(k=\frac72\).
Complete the square in the intersection condition to get \(k=2(x-1/2)^2+7/2\). Only the minimum value of this expression occurs at a single \(x\). Every larger value occurs twice and every smaller value is impossible. At the minimum the common point is \((1/2,13/4)\).`,
  },
  {
    id: 30491, number: 491, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Remainder Theorem"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 12},
    question: String.raw`Let \(p(x)=ax^2+bx+c\) for real \(a,b,c\). The remainders when \(p(x)\), \(p(-x)\) are divided by \(x-2\) are 19 and 7, respectively. The remainder when \(p(x)\) is divided by \(x+1\) is 4. What is \(p(1)\)?`,
    choices: [String.raw`6`, String.raw`8`, String.raw`10`, String.raw`12`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The two remainders at \(x=2\) compare \(p(2)\) with \(p(-2)\), because replacing the variable by \(2\) in \(p(-x)\) puts \(-2\) into \(p\). The difference \(p(t)-p(-t)=2bt\) is proportional to \(t\). Thus \(p(1)-p(-1)\) is half of \(19-7\), so knowing \(p(-1)=4\) is already enough.
Use the Remainder Theorem to write the following three equations: \(4a+2b+c=19\), \(4a-2b+c=7\), \(a-b+c=4\). Subtract the second equation from the first to find \(4b=12\) so \(b=3\). Substitute to write: \(4a+c=13\), \(a+c=7\). Subtract the second from the first to find \(3a=6\) so \(a=2\) and \(c=5\). Therefore, \(p(x)=2x^2+3x+5\) and \(p(1)=2+3+5=10\).`,
  },
  {
    id: 30492, number: 492, division: "Theta", topic: "Polynomials", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 13},
    question: String.raw`Which of the polynomial functions below has a graph with the following end behavior? \(f(x)\to\infty\) as \(x\to-\infty\) and \(f(x)\to-\infty\) as \(x\to\infty\).`,
    choices: [String.raw`\(-2x(x-2)^2(x+3)\)`, String.raw`\(2x(x-2)(x+3)^3\)`, String.raw`\(2x^2(x-2)(x+3)\)`, String.raw`\(-2x^3(x-2)(x+3)\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Take the highest-degree term of each factor and multiply them. In order, the four leading terms are \(-2x^4,2x^5,2x^4,-2x^5\). Opposite directions at the two ends require an odd power. The right end points down, so that power must have a negative coefficient.
For the given end behavior, the degree must be odd with a negative leading coefficient. The only option where this is true is D, where the degree is 5 and the leading coefficient is −2.`,
  },
  {
    id: 30493, number: 493, division: "Theta", topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 14},
    question: String.raw`Using Cramer’s Rule, a student correctly set up the following to solve for \(x\): \(x=\dfrac{\begin{vmatrix}-1&-1&1\\10&-2&-1\\-6&1&1\end{vmatrix}}{\begin{vmatrix}2&-1&1\\1&-2&-1\\1&1&1\end{vmatrix}}\). What is the value of \(y\) in the solution for this system?`,
    choices: [String.raw`−2`, String.raw`2`, String.raw`−1`, String.raw`1`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The coefficient matrix is the denominator, and the replaced first column gives the right-hand sides. In order, the three equations are
\[\begin{aligned}
&2x-y+z=-1,\quad x-2y-z=10,\\
&\quad x+y+z=-6.
\end{aligned}\]
The last two equations sum to \(2x-y=4\). Comparing with the first equation \(2x-y+z=-1\) gives \(z=-5\). Then \(x+y=-1\), and solving with \(2x-y=4\) gives \(x=1,y=-2\).
One can also apply Cramer's Rule directly to \(y\). Restore the original first column and place the constants in the second column. This gives \[\begin{aligned}&D_y=\begin{vmatrix}2&-1&1\\1&10&-1\\1&-6&1\end{vmatrix}\\&=2(10-6)+(1+1)+(-6-10)=-6.\end{aligned}\] The original denominator is \(2(-2+1)+(1+1)+(1+2)=3\), so \(y=D_y/3=-2\).`,
  },
  {
    id: 30494, number: 494, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 15},
    question: String.raw`Suppose the population of Shady Green is given by \(y=150000(2)^{t/4}\) and the population of Royal Elm is given by \(y=600000(1/2)^{t/10}\), where \(t\) is the number of years after January 1, 2020. Comparing populations on January 1 of each year, in which year is Shady Green’s population first greater?`,
    choices: [String.raw`2025`, String.raw`2026`, String.raw`2027`, String.raw`2028`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Express Royal Elm's population with base \(2\) as \(150000\cdot2^{2-t/10}\), since \(600000=4(150000)\) and \((1/2)^{t/10}=2^{-t/10}\). After canceling the common positive factor, comparing exponents preserves the inequality because the base exceeds \(1\).
Divide by 150000 and compare powers of 2. Shady Green is larger when \(t/4>2-t/10\), or \(t>40/7\). The first integer satisfying this is 6, corresponding to January 1, 2026. Specifying January 1 distinguishes the annual comparison from the crossing during 2025.`,
  },
  {
    id: 30495, number: 495, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 16},
    question: String.raw`What is \(\log_2 258\)?`,
    choices: [String.raw`2`, String.raw`8`, String.raw`9`, String.raw`129`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Since \(2^8=256<258<512=2^9\), the logarithm is strictly between 8 and 9. None of the listed choices is in this interval.
For a closer comparison with the tempting answer \(8\), write \(258=256(129/128)\). Then \(\log_2 258=8+\log_2(129/128)\). The extra term is small but strictly positive, and the question asks for the exact value.`,
  },
  {
    id: 30496, number: 496, division: "Theta", topic: "Inequalities", difficulty: 3, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 17},
    question: String.raw`Consider the set \(S=\{(x,y):|x|+y\le k,\ |x|-y\le2\}\) in the coordinate plane, where \(k\) is a positive integer. What value of \(k\) is needed for the area of set S to be 72?`,
    choices: [String.raw`6`, String.raw`8`, String.raw`10`, String.raw`12`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The upper and lower edges are \(y=k-|x|\) and \(y=|x|-2\). They meet where \(|x|=(k+2)/2\). At \(x=0\), the other two vertices are \((0,k)\) and \((0,-2)\). The first pair are at the same height, so the diagonals are perpendicular. The vertical and horizontal diagonals both have length \(k+2\), so the area is \((k+2)^2/2=72\). Positivity gives \(k=10\).
Another way to compute the area is to split the region along the \(y\)-axis. Each half is a triangle with vertical base \(k+2\) and horizontal altitude \((k+2)/2\). The two areas together give \((k+2)^2/2\), independent of where the horizontal diagonal crosses the axis.`,
  },
  {
    id: 30497, number: 497, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 18},
    question: String.raw`If \(\sqrt[3]{x\cdot\sqrt[4]{x^2}}=x^n\) for all positive real values of \(x\), what is the value of \(n\)?`,
    choices: [String.raw`\(1/6\)`, String.raw`\(3/2\)`, String.raw`\(1/2\)`, String.raw`\(1/3\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`For \(x>0\), the inner fourth root is \((x^2)^{1/4}=x^{1/2}\). Multiplying by \(x\) gives \(x^{3/2}\). Taking the cube root gives \(x^{(3/2)(1/3)}=x^{1/2}\), so \(n=1/2\).
A numerical check that also identifies the only possible exponent is \(x=4\). The fourth root of \(16\) is \(2\), and the cube root of \(4\cdot2\) is \(2\). Thus \(4^n=2\). Unlike choosing \(x=1\), this determines \(n\) uniquely because powers of \(4\) increase strictly.`,
  },
  {
    id: 30498, number: 498, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: ["Conjugates"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 19},
    question: String.raw`Polynomial \(p(x)=x^4-x^3-3x^2+17x-30\) has \(x=1+2i\) as a root, where \(i=\sqrt{-1}\). What is the sum of all real roots of \(p(x)\)?`,
    choices: [String.raw`−5`, String.raw`−1`, String.raw`1`, String.raw`3`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The conjugate \(x=1-2i\) is also a root. Then, \((x-(1-2i))(x-(1+2i))=x^2-2x+5\) is a factor. Divide to write \(p(x)=(x^2-2x+5)(x^2+x-6)\). The second factor has real roots \(x=-3\), \(x=2\) whose sum is −1.
Vieta's formulas give a check without polynomial division. The sum of all roots is \(1\) and their product is \(-30\). The known conjugate pair has sum \(2\) and product \(5\), leaving sum \(1-2=-1\) and product \(-30/5=-6\). A nonreal conjugate pair would have positive product, so the two remaining roots are real.`,
  },
  {
    id: 30499, number: 499, division: "Theta", topic: "Conic Sections", difficulty: 1, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 20},
    question: String.raw`A parabola has a directrix of \(y=-6\) and a focus at \((6,6)\). What is the length of the latus rectum of the parabola?`,
    choices: [String.raw`12`, String.raw`18`, String.raw`24`, String.raw`36`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Since the parabola has a directrix of \(y=-6\) and a focus at \((6,6)\), the vertex is located at \((6,0)\). The length of the latus rectum is 4 times the distance between the focus and the vertex, which is \(4(6)=24\).
The latus rectum is the chord through the focus parallel to the directrix. Every point on its line \(y=6\) is \(12\) units from \(y=-6\). Its endpoints must therefore be \(12\) units horizontally from the focus, placing them at \((-6,6)\) and \((18,6)\).`,
  },
  {
    id: 30500, number: 500, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 21},
    question: String.raw`Consider the four real relations \(x^3+|2y|=5\), \(x+y^4=4\), \(e^y=x-1\), and \(x^2+y^2=0\). How many represent \(y\) as a function of \(x\) on their respective domains?`,
    choices: [String.raw`0`, String.raw`1`, String.raw`2`, String.raw`3`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The function test requires exactly one output for each input in the relation's own domain. At \(x=0\) the first two equations give \(y=\pm5/2\) and \(y=\pm\sqrt2\), respectively. The exponential equation permits inputs only for \(x>1\), while the last equation forces both nonnegative squares to vanish and has just one allowed input.
The first relation is not a function of x. For example, when \(x=0\), there are two possible y-values. The same is true for the second relation. The third relation is a function, namely, \(y=\ln(x-1)\). The last is a function, since it is \(\{(0,0)\}\). There are two functions among the relations.`,
  },
  {
    id: 30501, number: 501, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Change of Base"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 22},
    question: String.raw`Let \(a,b,c,x\) be positive real numbers where \(\log_2 x=a\), \(\log_3 x=b\), and \(\log_5 x=c\). Which of the following expresses \(\log_x 0.9\) in terms of \(a,b,c\) where defined?`,
    choices: [String.raw`\(2b-a-c\)`, String.raw`\(b^2-a+c\)`, String.raw`\(2/b-1/a-1/c\)`, String.raw`\(2/b-1/a+1/c\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`By Change of Base, \(\log_x2=\frac1a\), \(\log_x3=\frac1b\), \(\log_x5=\frac1c\). Then \(\log_x0.9=\log_x\left(\frac{3^2}{2\cdot5}\right)\). Use log properties to write \(2\log_x3-\log_x2-\log_x5=\frac2b-\frac1a-\frac1c\).
A check on the signs comes from \(x>1\), which follows from \(\log_2x>0\). Because \(0.9<1\), the final logarithm must be negative. The factors \(2\) and \(5\) both appear in the denominator of \(9/(2\cdot5)\), so both of their logarithms must be subtracted.`,
  },
  {
    id: 30502, number: 502, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 23},
    question: String.raw`What is the area of the circle with a center located at \((−3,0)\) that is tangent to the lines \(y=x\) and \(y=x+6\)? Hint: Consider the distance between the origin and the point where \(y=-x\) crosses \(y=x+6\).`,
    choices: [String.raw`\(9\pi/4\)`, String.raw`\(9\pi/2\)`, String.raw`\(9\pi\)`, String.raw`\(18\pi\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The line \(y=-x\) is perpendicular to both tangents. The segment in the hint measures their separation, even though it misses the center. Sliding it parallel to itself until it passes through \((-3,0)\) preserves its length and gives the actual diameter between the tangency points.
The distance between the two given parallel lines is the diameter of the circle. We can find this by using the hint to find the point of intersection between the line \(y=-x\) and the line \(y=x+6\) which is at \((-3,3)\). The distance between this point and the origin \((0,0)\) is \(3\sqrt2\), which equals the length of the diameter. The radius is \(\frac{3\sqrt2}{2}=\frac3{\sqrt2}\). The area of the circle is \(\pi\left(\frac3{\sqrt2}\right)^2=\frac{9\pi}{2}\).`,
  },
  {
    id: 30503, number: 503, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 24},
    question: String.raw`The graph of the function \(f(x)=(6x^2-24x)/(x^2+x-30)\) crosses its horizontal asymptote at the point \((a,b)\). What is the value of \(a+b\)?`,
    choices: [String.raw`4`, String.raw`6`, String.raw`9`, String.raw`12`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The horizontal asymptote is \(y=6\) due to equal degrees of the numerator and denominator and the ratio of their leading coefficients. Solve \(6=\frac{6x^2-24x}{x^2+x-30}\), which is equivalent to \(6x^2+6x-180=6x^2-24x\) or \(30x=180\). Thus, \(x=6\) and \(y=6\) is the intersection point. The denominator at that input is 12. Therefore, \(a+b=6+6=12\).
To confirm a crossing, subtract the asymptote and factor to obtain \[f(x)-6=\frac{-30(x-6)}{(x+6)(x-5)}.\] The denominator stays positive near \(6\) and the numerator changes sign. Thus the graph moves from above the asymptote to below it as \(x\) passes through \(6\).`,
  },
  {
    id: 30504, number: 504, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 25},
    question: String.raw`The line \(x=4y\) intersects the ellipse defined by \(x^2/100+y^2/25=1\) at the point \((a,b)\) in the first quadrant. What is the value of \(a+b\)?`,
    choices: [String.raw`\(2\sqrt5\)`, String.raw`\(4\sqrt5\)`, String.raw`\(4\sqrt2\)`, String.raw`\(6\sqrt2\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Substitute the first equation into the second: \(\frac{16y^2}{100}+\frac{y^2}{25}=1\) or \(20y^2=100\). In the first quadrant, solve to find \(y=\sqrt5\) and \(x=4\sqrt5\). Therefore, \(a+b=4\sqrt5+\sqrt5=5\sqrt5\).
Because \(a=4b\), the target sum is \(5b\). The negative root for \(b\) would make both coordinates negative, placing that point in the third quadrant. With the positive root the sum is \(5\sqrt5\), absent from the list, so the choice is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30505, number: 505, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: ["Difference of Squares"],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 26},
    question: String.raw`What is the product of the solutions to \((2x-1)^2-(3x+6)^2=0\)?`,
    choices: [String.raw`−14`, String.raw`−7`, String.raw`7`, String.raw`14`, String.raw`NOTA`], answer: "C",
    solution: String.raw`\((2x-1)^2=(3x+6)^2\) so \(2x-1=3x+6\) or \(2x-1=-3x-6\). Solve to find \(x=-7\) or \(x=-1\). Their product is 7.
Factoring the difference of squares gives \((-x-7)(5x+5)=-5(x+7)(x+1)\). Both factors are linear, so this also shows that the two signs in the square-root method account for every solution.`,
  },
  {
    id: 30506, number: 506, division: "Theta", topic: "Inequalities", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 27},
    question: String.raw`The solution set to \(2<|x-3|\le5\) can be written as \([a,b)\cup(c,d]\) for real numbers \(a,b,c,d\). What is the value of \(abcd\)?`,
    choices: [String.raw`−80`, String.raw`−40`, String.raw`20`, String.raw`40`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Think of \(|x-3|\) as distance from \(3\) on the number line. Begin with all points at most five units away, including both ends. Remove all points at most two units away, including the two points exactly two units away because the lower bound is strict.
\(2<|x-3|\) is equivalent to \(x-3>2\) or \(x-3<-2\) so \(x>5\) or \(x<1\). \(|x-3|\le5\) is equivalent to \(-5\le x-3\le5\) so \(-2\le x\le8\). The original compound inequality has solution set \(-2\le x<1\) or \(5<x\le8\). Therefore, \(a\cdot b\cdot c\cdot d=-2\cdot1\cdot5\cdot8=-80\).`,
  },
  {
    id: 30507, number: 507, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 28},
    question: String.raw`The points \((a,a+1)\), \((-a-1,a)\), and \((a+2,a+2)\) are collinear. If \(a=p/q\) for positive integers \(p,q\) in lowest terms, what is \(p+q\)?`,
    choices: [String.raw`3`, String.raw`5`, String.raw`6`, String.raw`8`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The slope between the first two points must equal the slope between the last two points. This gives the equation \(\frac{1}{2a+1}=\frac{2}{2a+3}\). Cross-multiply to find \(2a+3=4a+2\) or \(a=\frac12\). Therefore, \(p=1\), \(q=2\) and \(p+q=3\).
The first and third points offer a shortcut. Moving from the first to the third always adds \(2\) to \(x\) and \(1\) to \(y\), so the common slope must be \(1/2\). Moving from the second point to the first raises \(y\) by \(1\), so its horizontal change \(2a+1\) must equal \(2\).`,
  },
  {
    id: 30508, number: 508, division: "Theta", topic: "Functions", difficulty: 3, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 29},
    question: String.raw`Define \(f(x)=(e^{2x}-e^{-2x})/(e^{2x}+e^{-2x})\). If \(f(a)=y\) and \(f(b)=z\), which of the following represents \(f(a+b)\)?`,
    choices: [String.raw`\((y+z)/(yz-1)\)`, String.raw`\((y+z)/(y+z+1)\)`, String.raw`\(yz/(yz-1)\)`, String.raw`\((y+z)/(yz+1)\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Write \(A=e^{4a}, B=e^{4b}\). Multiplying the numerator and denominator of \(f(a)\) by \(e^{2a}\) gives \(y=(A-1)/(A+1)\). Solving for \(A\) gives \(A(1-y)=1+y\). Using the same step for \(b\), we have \(A=(1+y)/(1-y)\) and \(B=(1+z)/(1-z)\). Substituting these into \(f(a+b)=(AB-1)/(AB+1)\) and expanding gives \((2y+2z)/(2+2yz)=(y+z)/(1+yz)\).
The cancellation in the last step comes from subtracting and adding the same two products. Clearing \((1-y)(1-z)\) gives numerator \((1+y)(1+z)-(1-y)(1-z)\) and denominator \((1+y)(1+z)+(1-y)(1-z)\). The constant and \(yz\) terms cancel in the difference, while the linear terms cancel in the sum. Since \(A,B>0\), both \(|y|\) and \(|z|\) are below \(1\), ensuring \(1+yz>0\).`,
  },
  {
    id: 30509, number: 509, division: "Theta", topic: "Systems of Equations", difficulty: 2, methods: [],
    source: {"competition": "2025 February Regional", "event": "Algebra 2 Individual", "questionNumber": 30},
    question: String.raw`The intersection points formed by the graphs of \(9x^2+6xy+y^2=16\) and \(x^2+6xy+9y^2=16\) form the vertices of a quadrilateral. Which of the following is NOT a vertex?`,
    choices: [String.raw`\((1,1)\)`, String.raw`\((-1,-1)\)`, String.raw`\((-2,2)\)`, String.raw`\((2,-2)\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Recognize the equations as \((3x+y)^2=16\) and \((x+3y)^2=16\). Each gives a pair of parallel lines. Choosing a sign independently in \(3x+y=\pm4\) and \(x+3y=\pm4\) produces four intersections. Matching signs give \(x=y\), while opposite signs give \(x=-y\).
Subtract the two equations to find \(8x^2-8y^2=0\) so \(x=\pm y\). When \(x=y\), we find that \(x=\pm1\) and when \(x=-y\), we find that \(x=\pm2\). The vertices of the quadrilateral are then \((1,1)\), \((-2,2)\), \((-1,-1)\), and \((2,-2)\). Each of the given points is a valid vertex of the quadrilateral. The answer is E.`,
  },
  // 2025 February King Statewide — Algebra 2 Individual.
  {
    id: 30510, number: 510, division: "Theta", topic: "Function Analysis", difficulty: 1, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 1},
    question: String.raw`The graph depicts the speed of a car, \(v(t)\) in kilometers per hour, over time \(t\) in seconds. Which best describes the speed of the car during \(10\le t\le20\)?`,
    choices: [String.raw`The car is not moving`, String.raw`The car is speeding up`, String.raw`The car is slowing down`, String.raw`The car is neither speeding up nor slowing down`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Since the graph represents the speed of the car, and \(v(t)=25\) on the interval \(10\le t\le20\), the car is moving at a constant speed of 25 kph on the entire interval. It is neither speeding up nor slowing down.
On a speed graph, the height gives the speed and the slope tells how fast that speed changes. A horizontal segment above the time axis therefore describes a moving car. Its speed would be zero only on the time axis itself.`,
    illustration: {"src": "/questions/theta-2025-king-speed.svg", "alt": "Speed in kilometers per hour against elapsed seconds. Labeled points are (0, 0), (10, 25), (20, 25), (35, 52.31), (85, 100) and (185, 0).", "width": 393, "height": 278},
  },
  {
    id: 30511, number: 511, division: "Theta", topic: "Rate of Change", difficulty: 1, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 2},
    question: String.raw`The graph depicts a car’s speed \(v(t)\) in kph over time in seconds. The average rate of change from \(t=85\) to \(t=185\) is −1 kph/sec. Which of the following time intervals has the closest average rate of change to −1?`,
    choices: [String.raw`\((0,10)\)`, String.raw`\((10,20)\)`, String.raw`\((20,35)\)`, String.raw`\((35,85)\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Average rate of change is the slope between the endpoints. Three intervals have increasing endpoint speeds and therefore positive slopes. On 10 to 20 seconds both endpoints have speed 25, giving slope zero, the closest of the four to −1.
To compare slopes with \(-1\), use their distance on the number line. A slope \(m\ge0\) has distance \(|m-(-1)|=m+1\). Zero is exactly one unit away and every positive slope is farther away, so the exact values of the three positive slopes are unnecessary.`,
    illustration: {"src": "/questions/theta-2025-king-speed.svg", "alt": "Speed in kilometers per hour against elapsed seconds. Labeled points are (0, 0), (10, 25), (20, 25), (35, 52.31), (85, 100) and (185, 0).", "width": 393, "height": 278},
  },
  {
    id: 30512, number: 512, division: "Theta", topic: "Quadratics", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 3},
    question: String.raw`On the time interval \(85\le t\le185\), the car’s speed follows the model \(f(t)=at^2+bt+c\). The vertex of the parabola is \((85,100)\), and the car stops at \(t=185\). Find \(a\).`,
    choices: [String.raw`\(−1/100\)`, String.raw`\(−4/17^2\)`, String.raw`\(−4/17\)`, String.raw`\(−1/10\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The vertex is \((85,100)\), so the axis of symmetry of \(f(t)\) is \(t=85\). Since we know that \(f(t)\) has a zero at 185, the full parabola must also have a zero at \(t=-15\) (185 is 100 seconds after 85, and −15 is 100 seconds before 85). Thus \(f(t)=a(t+15)(t-185)\). At the vertex, \(100=a(85+15)(85-185)=-10000a\), so \(a=-1/100\).
Vertex form uses only times in the stated interval. Write \(f(t)=a(t-85)^2+100\). Since the car stops at \(185\), \(0=a(185-85)^2+100\). The speed decreases by \(100\) over a horizontal displacement of \(100\), so the quadratic coefficient is \(-100/100^2\).`,
    illustration: {"src": "/questions/theta-2025-king-speed.svg", "alt": "Speed in kilometers per hour against elapsed seconds. Labeled points are (0, 0), (10, 25), (20, 25), (35, 52.31), (85, 100) and (185, 0).", "width": 393, "height": 278},
  },
  {
    id: 30513, number: 513, division: "Theta", topic: "Function Analysis", difficulty: 1, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 4},
    question: String.raw`The graph of \(v(t)\) depicts a car’s travel away from the garage where it was parked. Positive velocity indicates travel north, while negative velocity indicates travel south. At what time is the car furthest from the garage during the interval shown?`,
    choices: [String.raw`0 sec`, String.raw`20 sec`, String.raw`85 sec`, String.raw`185 sec`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Velocity is positive throughout the interior of the trip, so the car continues moving north even while slowing down. Its distance from the starting garage is greatest at the last time, 185 seconds.
Picture the accumulated area between the velocity graph and the time axis. Every new strip above the axis adds northward displacement. After the peak speed the strips become shorter, but they still add distance from the garage until the car stops.`,
    illustration: {"src": "/questions/theta-2025-king-speed.svg", "alt": "Speed in kilometers per hour against elapsed seconds. Labeled points are (0, 0), (10, 25), (20, 25), (35, 52.31), (85, 100) and (185, 0).", "width": 393, "height": 278},
  },
  {
    id: 30514, number: 514, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 5},
    question: String.raw`The polynomial \(y=2x^3+11x^2-7x+3i\) is given. Let \(a\) be the number of roots, counting multiplicity, \(b\) the number of nonreal roots, and \(c\) the number of real roots. Find \((a,b,c)\).`,
    choices: [String.raw`\((3,2,1)\)`, String.raw`\((3,3,0)\)`, String.raw`\((3,0,3)\)`, String.raw`\((3,3,3)\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`By the fundamental theorem of algebra, a degree-three polynomial has three complex roots counting multiplicity. For real \(x\), the imaginary part of the polynomial is always 3, so the value is never zero. All three roots are nonreal.
The usual claim that a real polynomial of odd degree has a real root relies on real coefficients. The constant \(3i\) removes that guarantee. Even a repeated root is impossible here, since it would have to solve \(6x^2+22x-7=0\), whose positive discriminant makes both of its roots real.`,
  },
  {
    id: 30515, number: 515, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 6},
    question: String.raw`A quadratic function is given as \(f(2(x/3-4))=x^2-3x+6\). What is \(f(x)\)?`,
    choices: [String.raw`\(9x^2/4-3x/2+17/2\)`, String.raw`\(9x^2/4+63x/2+114\)`, String.raw`\(3x^2/2+17x/2+4\)`, String.raw`\(9x^2/4+27x/2+24\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Put \(u=2x/3-8\), so \(x=3u/2+12\). Substitute into the right-hand side to get \((3u/2+12)^2-3(3u/2+12)+6=9u^2/4+63u/2+114\).
A quick way to distinguish the choices is to force the input of \(f\) to be zero. Solving \(2(x/3-4)=0\) gives \(x=12\), so \(f(0)=12^2-3(12)+6=114\). Only the second option has this constant term.`,
  },
  {
    id: 30516, number: 516, division: "Theta", topic: "Simplification", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 7},
    question: String.raw`If \(b=\left(\sqrt[5]{8\sqrt{8\sqrt{2\sqrt4}}}\right)^{11}\), then what is \(b/4\)?`,
    choices: [String.raw`2048`, String.raw`512`, String.raw`1024`, String.raw`\(\pm2048\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Work from the inside out: \(\sqrt4=2\), \(\sqrt{2\cdot2}=2\), and \(\sqrt{8\cdot2}=4\). The fifth root of \(8\cdot4=32\) is 2. Therefore \(b/4=2^{11}/4=512\).
Each square-root sign selects the nonnegative root, and the fifth root of a positive number has a unique real value. There is no \(\pm\) choice at any stage. After the radicals simplify to \(2\), division by \(4=2^2\) reduces the final exponent from \(11\) to \(9\).`,
  },
  {
    id: 30517, number: 517, division: "Theta", topic: "Inverse Functions", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 8},
    question: String.raw`A rational function is given in the form \(r(x)=p(x)/q(x)\). If \(p(x)=6x^2+5x-4\) and \(q(x)=24x^2-6\), what is the range of \(r^{-1}(x)\)?`,
    choices: [String.raw`\((-\infty,-1/2)\cup(-1/2,\infty)\)`, String.raw`\((-\infty,3/2)\cup(3/2,\infty)\)`, String.raw`\((-\infty,-1/2)\cup(-1/2,1/2)\cup(1/2,\infty)\)`, String.raw`\((-1/2,1/2)\cup(1/2,3/2)\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`An inverse reverses each ordered pair \((x,r(x))\) to \((r(x),x)\). An excluded input of \(r\) therefore cannot appear as an output of its inverse. In particular, a hole in the original graph matters just as much as a vertical asymptote when determining this range.
The range of the inverse is the original domain. The denominator is \(6(2x-1)(2x+1)\), excluding both half-integers \(\pm1/2\). The numerator is \((2x-1)(3x+4)\), so for allowed inputs the quotient simplifies to
\[\frac{3x+4}{6(2x+1)}=\frac14+\frac{5}{12(2x+1)}.\]
Distinct inputs give distinct denominators and hence distinct values, so the inverse exists on the range of \(r\). Cancellation leaves the original restrictions in force. Thus the range of \(r^{-1}\) consists of every real number except \(-1/2\) and \(1/2\).`,
  },
  {
    id: 30518, number: 518, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Substitution"],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 9},
    question: String.raw`Find the sum of the real solutions \(x\) to \(49^{4x}+7^{4x}=6\).`,
    choices: [String.raw`\((\log_7 2)/7\)`, String.raw`\((\log_7 6)/4\)`, String.raw`\((\log_7 2)/4\)`, String.raw`\((\log_7 4)/7\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Since \(49=7^2\), we have \(49^{4x}=7^{8x}=(7^{4x})^2\). This makes the equation quadratic in one positive quantity. Because \(7^{4x}\) is strictly increasing, each allowed value of that quantity corresponds to exactly one real \(x\).
Set \(u=7^{4x}>0\). Then \(u^2+u-6=(u+3)(u-2)=0\), so only \(u=2\) is possible. The unique solution is \(x=(\log_7 2)/4\).`,
  },
  {
    id: 30519, number: 519, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 10},
    question: String.raw`Which of the following MUST be true about rational functions? I. All have a horizontal asymptote. II. All have a vertical asymptote. III. All have at least one real root. IV. No rational function can intersect any of its asymptotes.`,
    choices: [String.raw`I, IV`, String.raw`II, III`, String.raw`II only`, String.raw`I, II, III, IV`, String.raw`NOTA`], answer: "E",
    solution: String.raw`The polynomial \(x^2+1\) is rational, has neither a horizontal nor vertical asymptote, and has no real root. Also \(x/(1+x^2)\) crosses its horizontal asymptote \(y=0\) at zero. All four universal statements are false.
For a counterexample to I, II and III with a nonconstant denominator, take \((x^4+1)/(x^2+1)\). Both parts are positive for every real \(x\), so there are no real zeros or vertical asymptotes. The quotient grows like \(x^2\) at both ends, ruling out a horizontal asymptote as well.`,
  },
  {
    id: 30520, number: 520, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 11},
    question: String.raw`Solve over the complex numbers: \(0=(42+42i)x^2+(7+i)x\).`,
    choices: [String.raw`\(x=0,-2/21\pm i/14\)`, String.raw`\(x=-3/84\pm i/21\)`, String.raw`\(x=0,-3/84-i/21\)`, String.raw`\(x=-2/21\pm i/14\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`The zero constant term means \(x\) divides the polynomial. Dividing both sides by \(x\) before recording that root would lose it. The remaining factor is linear and therefore supplies just one more root, so an option listing zero together with two distinct nonzero roots cannot fit this quadratic.
Factor out \(x\). One root is zero. The other is \(-(7+i)/(42+42i)=-(7+i)(1-i)/84=-2/21+i/14\). The conjugate is not another root. Even choice A incorrectly includes it, so the exact solution set is NOTA.`,
  },
  {
    id: 30521, number: 521, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 12},
    question: String.raw`For this question, “factors” means positive integer factors. Do squares all have the same number of factors? Mr. Fosco’s favorite square (25) has 3 factors, while Mrs. Traynham’s favorite square (100) has 9 factors. Mr. Thorne already knows how all squares’ factors work (because, come on, he’s Mr. Thorne) and decides to put his students to the test – how many factors does 2500 have?`,
    choices: [String.raw`12`, String.raw`13`, String.raw`14`, String.raw`15`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Factor \(2500=2^2\cdot5^4\). A positive divisor chooses the exponent of 2 from 0 through 2 and that of 5 from 0 through 4. The independent choices give \(3\cdot5=15\) divisors.
The examples share an odd number of factors. For this square, divisors pair as \(d\) and \(2500/d\) except for \(50\), which pairs with itself. In general the prime exponents in a square are even, so each contributes an odd number of choices to the divisor count.`,
  },
  {
    id: 30522, number: 522, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Vieta's Formulas"],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 13},
    question: String.raw`Given \(f(x)=2x^2+6x-11\) and \(g(x)=ax+2\) where \(a\) is a nonzero real number, what is the sum of the roots of \(f(g(x))\)?`,
    choices: [String.raw`\(−3/a\)`, String.raw`−3`, String.raw`\(−7/a\)`, String.raw`−7`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Expanding gives \(2a^2x^2+14ax+9\). By Vieta’s formula its roots sum to \(-14a/(2a^2)=-7/a\). The nonzero restriction ensures this is quadratic.
Let \(u,v\) be the roots of \(f\). The roots after composition satisfy \(ax+2=u\) or \(ax+2=v\), so their sum is \((u+v-4)/a\). The roots of \(f\) sum to \(-6/2=-3\). The shift by \(2\) is subtracted once for each root, giving \((-3-4)/a\).`,
  },
  {
    id: 30523, number: 523, division: "Theta", topic: "Geometry", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 14},
    question: String.raw`A region is enclosed by \(y=3\) and \(g(x)=|x+2|\). Translate the entire region 3 units up and 7 units right. Keeping the translated horizontal boundary fixed, triple the slopes in magnitude of the two sides of the V about its translated vertex. What is the ratio of the original area to the final area?`,
    choices: [String.raw`\(1/3\)`, String.raw`3`, String.raw`\(1/9\)`, String.raw`9`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The original vertex \((-2,0)\) moves to \((5,3)\), and the top boundary moves to \(y=6\). Steepening the sides about that vertex gives \(y=3+3|x-5|\). Setting \(y=6\) gives \(|x-5|=1\), so the new top corners are \((4,6)\) and \((6,6)\).
Translation preserves area. The original triangle has height 3 and base 6, for area 9. Tripling the slopes keeps the height at 3 but reduces the base to 2. The final area is 3, so the ratio is 3.

[[solution-diagram:theta-2025-king-14]]`,
  },
  {
    id: 30524, number: 524, division: "Theta", topic: "Optimization", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 15},
    question: String.raw`Xander is growing a garden, and his goal is to maximize the amount of sunlight it receives. He has two options for rectangular plots in his backyard, which he calls the Stubby plot and the Shady plot. The Stubby plot is limited in dimension: he can only use a width of 2 ft (and is not limited in length). The Shady plot is unlimited in dimension, but only receives 2 hr of sunlight a day. If Xander has exactly 24 ft of fencing to make one optimal rectangular plot of his choice, what is the minimum whole number of hours of sunlight the Stubby plot must receive daily to provide more square-foot-hours than the Shady plot?`,
    choices: [String.raw`1 hour`, String.raw`2 hours`, String.raw`3 hours`, String.raw`4 hours`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The Stubby plot measures 2 by 10, for area 20. For the Shady plot the dimensions sum to 12, so for width \(x\) its area is \(x(12-x)=36-(x-6)^2\). The square term is minimized at zero, so the largest area is \(6^2=36\), attained by the square. This gives 72 area-hours. The Stubby plot needs \(20h>72\), so the smallest whole number is 4 hours.
The fencing fixes the sum of one length and one width at \(24/2=12\) feet because each dimension occurs twice. Once the best Shady plot is found, test the whole hours around the cutoff. Three hours on the Stubby plot yield \(20(3)=60\) square-foot-hours, while four yield \(20(4)=80\), exceeding \(72\).`,
  },
  {
    id: 30525, number: 525, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 16},
    question: String.raw`Solve for the positive integer \(n\): \(\dfrac{(20n)n!}{(n-1)!}=6!\).`,
    choices: [String.raw`6`, String.raw`\(3\sqrt5/5\)`, String.raw`5`, String.raw`3`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The parentheses in \((20n)n!\) separate two factors. Expand only the factorial as \(n!=n(n-1)!\). Canceling \((n-1)!\) leaves both the \(n\) from \(20n\) and the \(n\) from the factorial. On the right, \(6!=6\cdot5\cdot4\cdot3\cdot2\cdot1\).
The factorial quotient is \(n\), giving \(20n^2=720\) and \(n^2=36\). Positivity gives \(n=6\).`,
  },
  {
    id: 30526, number: 526, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: ["Distance Formula"],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 17},
    question: String.raw`The equation of a circle is given as \((x-2)^2+(y-5)^2=36\), and point \(A(1,7)\) lies in the same plane. What is the shortest distance from the edge of the circle to point A?`,
    choices: [String.raw`\(6-\sqrt5\)`, String.raw`\(\sqrt5\)`, String.raw`\(6+\sqrt5\)`, String.raw`\(6-\sqrt{13}\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The circle has center \((2,5)\) and radius 6. The distance from A to the center is \(\sqrt{1+4}=\sqrt5<6\). Extending that radius through A reaches the nearest point on the circle after \(6-\sqrt5\) units.
To prove this point is closest, let \(C\) be the center and \(P\) any point on the circle. The triangle inequality gives \(6=CP\le CA+AP\), hence \(AP\ge6-\sqrt5\). The bound is attained exactly when \(A\) is between \(C\) and \(P\) on one straight line.`,
  },
  {
    id: 30527, number: 527, division: "Theta", topic: "Combinatorics", difficulty: 2, methods: ["Inclusion-Exclusion"],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 18},
    question: String.raw`Sudoku is a fun number puzzle involving a 9-by-9 grid where only one set of digits (1–9) can be put into any row, column, or 3-by-3 box (see example). How are these puzzles built? Consider a blank sudoku grid, where one 9 is given in one row. How many of the 80 remaining locations now cannot have a 9?`,
    choices: [String.raw`80`, String.raw`65`, String.raw`60`, String.raw`57`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Eight other cells share its box. In its row, six additional cells lie outside that box. The column contributes six more. Thus \(8+6+6=20\) other locations cannot contain 9. The printed choice 60 counts the cells that still can. The answer to the stated question is NOTA.
Counting by row and column first gives the same result. Those two groups contain \(8+8=16\) other cells, with no overlap after the given square is removed. Inside the box only a \(2\) by \(2\) group remains outside that row and column, adding four new restrictions.`,
    illustration: {"src": "/questions/theta-2025-king-sudoku.svg", "alt": "A completed nine-by-nine Sudoku example and an empty grid. Heavy lines outline the three-by-three boxes.", "width": 252, "height": 524},
  },
  {
    id: 30528, number: 528, division: "Theta", topic: "Combinatorics", difficulty: 3, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 19},
    question: String.raw`In Sudoku, each row, column, and outlined \(3\times3\) box must contain exactly one 9. The 9 shown is the only entry given in the grid. The puzzle writer is about to choose where to put a second 9, but hasn’t decided how much more information she wants to give the puzzler. Which of the locations shown below would give the puzzler the least information (eliminate the smallest number of remaining cells for the last 7 nines)?`,
    choices: [String.raw`A`, String.raw`B`, String.raw`C`, String.raw`D`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The key is to count only newly excluded cells. In the same band as the first \(9\), one full row of the second box is already unavailable. Also, three cells of the new row outside the second box lie inside the first box and have already been ruled out. These overlaps make a second clue in that band less informative.
The first 9 rules out its own cell, the eight others in its box, and six more each in its row and column. That leaves \(81-9-6-6=60\) eligible cells. For A, B or D, the new location occupies one, and its box excludes eight more, and its row and column each exclude five more outside that box (one of the six in each direction was already excluded by the first 9). That leaves \(60-1-8-5-5=41\). For C, in a different box in the same horizontal band, the exclusions overlap more: 5 other eligible cells in its box, 3 more in its row outside the box, and 6 in its column outside the box. That leaves \(60-1-5-3-6=45\). C eliminates the fewest.`,
    illustration: {"src": "/questions/theta-2025-king-sudoku-locations.svg", "alt": "The 9 is in row 4, column 2. A is at (3, 4), B at (2, 8), C at (6, 5) and D at (8, 4), counting rows and columns from the upper left.", "width": 300, "height": 300},
  },
  {
    id: 30529, number: 529, division: "Theta", topic: "Optimization", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 20},
    question: String.raw`Consider the following information about the FAMAT test bank.

• The number of queries ranges from 100 to 160 every hour.
• Each query is either a 2 kB ping or an 8 kB database request.
• No more than 25% of all queries are database requests.
• All queries keep at least one data log storing 1 kB, but no query makes more than 4 data logs.

Based on the information given, what is the positive difference between the smallest and largest amounts of memory (in kB) that the FAMAT test bank might use in an hour, including both queries and logs?`,
    choices: [String.raw`600`, String.raw`750`, String.raw`800`, String.raw`900`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Let \(N\) count queries, \(D\) count database requests and \(L\) count logs. Counting every query at the ping size and adding \(8-2=6\) for each request gives total memory \(2N+6D+L\). The bounds are \(0\le D\le N/4\) and \(N\le L\le4N\), so the total lies between \(3N\) and \(7.5N\). Both extremes can be attained at the appropriate endpoint of the query range.
The smallest total is 100 pings with one log each: \(100(2+1)=300\). At the maximum there are 40 requests and 120 pings, each with four logs. The total is \(40(8)+120(2)+160(4)=1200\). The difference is 900.`,
  },
  {
    id: 30530, number: 530, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 21},
    question: String.raw`The area of the rectangular base of a gift box is \(A=x^2+(1-g)x-g\), where the side lengths are its two monic linear factors and \(g\) is a positive integer. On what interval does \(x\) give positive side lengths?`,
    choices: [String.raw`\((-\infty,-1)\)`, String.raw`\((-\infty,g)\)`, String.raw`\((g,\infty)\)`, String.raw`\((-1,\infty)\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Factoring gives \((x+1)(x-g)\). Both lengths must be positive. The simultaneous conditions \(x>-1\) and \(x>g\) reduce to \(x>g\) since \(g>0\).
Merely solving \(A>0\) would also include \(x<-1\), where both factors are negative and their product is positive. Such values cannot describe side lengths. The endpoint \(x=g\) is excluded too, because one side would have length zero.`,
  },
  {
    id: 30531, number: 531, division: "Theta", topic: "Rate of Change", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 22},
    question: String.raw`Jimmy realized that when the successive slopes between equally spaced data points increase, his graph appears more “cup-shaped.” Jimmy loves these functions! They’re his new favorite. In which table do the slopes between consecutive points strictly increase? Each choice lists the outputs for inputs −2, −1, 0, 1 and 2, in order.`,
    choices: [String.raw`\(f(x):\ -15,2,3,0,-19\)`, String.raw`\(f(x):\ 30,-0.5,0,1.5,34\)`, String.raw`\(f(x):\ 4,-1,0,1,-4\)`, String.raw`\(f(x):\ -2.5,-0.5,1.5,3.5,5.5\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The input spacing is 1, so successive output differences are the slopes. B gives −30.5, 0.5, 1.5, 32.5, strictly increasing. A decreases, C eventually decreases, and D has constant slope 2. Four sampled slopes determine the requested discrete property.
A second-difference check for B gives \(0.5-(-30.5)=31\), \(1.5-0.5=1\), and \(32.5-1.5=31\). All three changes in slope are positive. The first slope may be negative as long as the next one is greater.`,
    illustration: {"src": "/questions/theta-2025-king-tables.svg", "alt": "Tables A through D use inputs −2, −1, 0, 1 and 2. The answer choices list all four sequences of outputs in order.", "width": 338, "height": 294},
  },
  {
    id: 30532, number: 532, division: "Theta", topic: "Rate of Change", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 24},
    question: String.raw`Tiana was watching her brother do his calculus homework. While she didn’t understand exactly what it all meant, she realized there were lots of algebra processes she already knew in his work! He had to do certain steps in a very specific order, though.

1. He found the slope between the points \((x,f(x))\) and \((x+h,f(x+h))\) for \(h\ne0\).
2. He simplified the numerator and canceled the common factor in the quotient.
3. AFTER (and ONLY after) he simplified as much as he was able to, he plugged in zero for \(h\) in the resulting expression.

Consider the function \(f(x)=x^2+3x-9\). If Tiana followed the steps she understood about her brother’s work, what would be the resulting expression?`,
    choices: [String.raw`\(8x+18\)`, String.raw`0`, String.raw`\(2x^2+6x+3\)`, String.raw`\(2x+3\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Before simplifying, the slope is \(\frac{f(x+h)-f(x)}{h}\). Setting \(h=0\) here would make both numerator and denominator zero. The goal is to find an expression that agrees with this slope for every nonzero \(h\) and has a well-defined value as the second point approaches the first.
The change in input is \((x+h)-x=h\). Expanding \(f(x+h)\) gives \(x^2+2xh+h^2+3x+3h-9\). The numerator is \(f(x+h)-f(x)=2xh+h^2+3h\). Dividing by nonzero \(h\) gives \(2x+h+3\), which becomes \(2x+3\) when we set \(h=0\) after cancellation.`,
  },
  {
    id: 30533, number: 533, division: "Theta", topic: "Algebra", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 25},
    question: String.raw`A famous wizard’s potion (sounds like sever-crust-tape) has a volume of 40 L and is 70% concentrated lacewing flies. He wants a potion that is only 30% lacewing flies. How much of a 20% concentrated lacewing fly potion must he add to achieve his desired solution? Assume volumes add.`,
    choices: [String.raw`120 L`, String.raw`150 L`, String.raw`160 L`, String.raw`200 L`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Initially the flies account for 28 L. Adding \(x\) liters gives \(28+0.2x=0.3(40+x)\). Rearranging yields \(16=0.1x\), so he must add 160 L.
Compare both concentrations to the target. Each original liter has \(0.70-0.30=0.40\) liter more flies than the target, and each added liter is short by \(0.30-0.20=0.10\) liter. It therefore takes four added liters to balance each original liter, giving \(4(40)\) liters to add.`,
  },
  {
    id: 30534, number: 534, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 26},
    question: String.raw`An even function, \(f(x)\), has coordinate point \((-3,-1)\). The function \(f\) is translated 5 units to the right, then reflected over the \(x\)-axis to create function \(g(x)\). Which of the following coordinates is guaranteed on \(g(x)\) based on the information given?`,
    choices: [String.raw`\((-2,-1)\)`, String.raw`\((2,-1)\)`, String.raw`\((8,-1)\)`, String.raw`\((8,1)\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Evenness gives \(f(3)=f(-3)=-1\). Translation takes \((3,-1)\) to \((8,-1)\), and reflection takes that point to \((8,1)\).
Track both guaranteed points together. The original points at \(x=-3\) and \(x=3\) move to \(x=2\) and \(x=8\). Reflection changes both heights from \(-1\) to \(1\), so the transformed graph has matching heights on either side of its new symmetry line \(x=5\).`,
  },
  {
    id: 30535, number: 535, division: "Theta", topic: "Functions", difficulty: 3, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 27},
    question: String.raw`Two students, Algie and Calkie, are competing to give the best approximations of small square roots. They decide to only evaluate square roots that are small, where \(0<\sqrt{k}<1\). Algie uses the equation \(y=\frac12k\), while Calkie decides to use \(y=\frac14k+1\). They already know that at the beginning of their interval, Algie’s approximation is more accurate, but at the end of the interval, Calkie’s is a better approximation. After what point \(k\) in the interval does Calkie’s approximation have the smaller absolute error?`,
    choices: [String.raw`2`, String.raw`4`, String.raw`\(2/9\)`, String.raw`\(4/9\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`For \(0<k<1\), we have \(k/2<k<\sqrt{k}<1<1+k/4\), so the target lies between the estimates. Calkie wins precisely when the target is above their midpoint. With \(u=\sqrt{k}\), this is \(2u>1+3u^2/4\), or \((3u-2)(u-2)<0\). The second factor stays negative on \(0<u<1\), so the first must be positive.
Algie’s estimate is below the root and Calkie’s above. Equal errors require \(2\sqrt{k}=3k/4+1\). Setting \(u=\sqrt{k}\) gives \((3u-2)(u-2)=0\). Only \(u=2/3\) is in the interval. Calkie is closer near 1, so the switch occurs at \(k=4/9\).`,
  },
  {
    id: 30536, number: 536, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Remainder Theorem"],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 28},
    question: String.raw`What value of \(b\) gives a remainder of 3 when \(x^3+2x^2-bx+4\) is divided by \(x+6\)?`,
    choices: [String.raw`\(−143/6\)`, String.raw`\(143/6\)`, String.raw`\(289/6\)`, String.raw`\(−289/6\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The divisor \(x+6\) vanishes at \(-6\). In the division identity \(p(x)=(x+6)Q(x)+3\), substituting that value leaves only the remainder. Take particular care with the parameter term, since \(-b(-6)=+6b\).
By the remainder theorem, evaluate the dividend at −6: \(-216+72+6b+4=3\). Thus \(6b=143\) and \(b=143/6\).`,
  },
  {
    id: 30537, number: 537, division: "Theta", topic: "Sequences", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 29},
    question: String.raw`Mr. Martin was excited to teach his newborn about nested square roots in the form \(n=\sqrt{k+\sqrt{k+\sqrt{k+\cdots}}}\), but he realized he wasn’t sure how to write them! After some playing, he figured out that the pattern followed a pretty simple sequence. For \(k>0\), which equation models the relationship between \(n\) (the limit of the nested radicals) and \(k\)?`,
    choices: [String.raw`\(n=2k+1\)`, String.raw`\(n=k^2-1\)`, String.raw`\(k=(n/2)(2n+1)\)`, String.raw`\(k=n(n-1)\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`To check that the nested radical has a limit, start with \(u_0=0\) and set \(u_{j+1}=\sqrt{k+u_j}\). Since \(u_1>u_0\) and the square root is increasing, each step increases the value. It stays below \(k+1\) because \(u_j<k+1\) implies \(u_{j+1}<\sqrt{2k+1}<k+1\). An increasing, bounded sequence converges. The radical beginning at the second level has the same limit \(n\). Hence \(n=\sqrt{k+n}\). Squaring and rearranging gives \(k=n^2-n=n(n-1)\).
The equation also identifies which fixed point the radical reaches. Solving \(n^2-n-k=0\) gives \(n=(1\pm\sqrt{1+4k})/2\). For \(k>0\) the minus sign gives a negative value, impossible for a limit of nonnegative radicals. The positive branch is greater than \(1\).`,
  },
  {
    id: 30538, number: 538, division: "Theta", topic: "Statistics", difficulty: 2, methods: [],
    source: {"competition": "2025 February King Statewide", "event": "Algebra 2 Individual", "questionNumber": 30},
    question: String.raw`Phew, you made it to the end of your Algebra 2 February Statewide Individual! Congrats! We wanted the last question to model some math you do in your regular school-life, so we hope you find it familiar.

In King County, FL, a student’s semester exam is 20% of their semester grade, with the remaining percentage distributed evenly among your two quarter grades (out of 100). Your Q1 grade was a 92%, and there were 5 evenly-weighted assignments in Q2, of which you got a 75%, 83%, 98%, and 80%... but that last assignment hasn’t been graded yet. If you got an 88% on your semester exam, what grade will you need to get on that last assignment in order to earn exactly 90% for your overall semester grade, before rounding?`,
    choices: [String.raw`97`, String.raw`98`, String.raw`99`, String.raw`100`, String.raw`NOTA`], answer: "E",
    solution: String.raw`If the last grade is \(x\), Q2 is \((336+x)/5\). The total is \(0.4(92)+0.4(336+x)/5+0.2(88)=90\), giving \(x=109\). That is beyond all listed choices, so E is correct.
A feasibility check uses the highest ordinary assignment score. Even with \(100\), the second quarter average would be \(436/5=87.2\). The semester average would then be \(36.8+34.88+17.6=89.28\). Thus a score above \(100\) really is needed to reach \(90\) before rounding.`,
  },
  // 2025 March Regional — Algebra 2 Individual.
  {
    id: 30539, number: 539, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 1},
    question: String.raw`Which of the following is not a solution to the inequality \(1-2|3-x|\le-3\)?`,
    choices: [String.raw`\(x=-1\)`, String.raw`\(x=1\)`, String.raw`\(x=3\)`, String.raw`\(x=5\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Isolate the absolute value to write \(|3-x|\ge2\), noting the inequality switches direction. Thus, \(|x-3|\ge2\) so that \(x-3\ge2\) or \(x-3\le-2\). Hence, \(x\ge5\) or \(x\le1\). Thus, \(x=3\) is not a solution.
In distance language, admissible inputs are at least two units from \(3\). The values \(1\) and \(5\) lie exactly two units away and satisfy equality, while \(-1\) lies four units away. The remaining choice \(3\) makes the left side \(1\), which exceeds \(-3\).`,
  },
  {
    id: 30540, number: 540, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 2},
    question: String.raw`Find \(a+b\) if the line \(y=ax+b\) passes through \((−3,1)\) and is perpendicular to \(2x-3y=5\).`,
    choices: [String.raw`−5`, String.raw`\(−5/3\)`, String.raw`\(11/3\)`, String.raw`7`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Write the given line as \(y=\frac23x-\frac53\) so its slope is \(\frac23\). The slope of the perpendicular line is the opposite reciprocal, \(-\frac32\). The new line has equation \(y-1=-\frac32(x+3)\) or \(y=-\frac32x-\frac72\) when written in slope-intercept form. Thus, \(a+b=-\frac32-\frac72=-5\).
Since \(a+b\) is the height of the new line at \(x=1\), we can skip solving for \(b\). Moving from \(x=-3\) to \(x=1\) is a run of \(4\), so the height changes by \(4(-3/2)=-6\). Starting at height \(1\) gives \(1-6=-5\).`,
  },
  {
    id: 30541, number: 541, division: "Theta", topic: "Simplification", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 3},
    question: String.raw`If \(\sqrt[3]{16}-\sqrt[3]{54}+\sqrt[3]{128}=x\sqrt[3]{2}\), what is the value of \(x\)?`,
    choices: [String.raw`1`, String.raw`3`, String.raw`7`, String.raw`45`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Divide the equation by the common nonzero radical \(\sqrt[3]2\). The quotient rule for cube roots changes the three radicands to \(16/2=8\), \(54/2=27\), and \(128/2=64\). These are consecutive perfect cubes, and the middle term keeps its minus sign.
Simplify each radical by looking for perfect cube factors so that \(2\sqrt[3]2-3\sqrt[3]2+4\sqrt[3]2=x\sqrt[3]2\). Thus, \(3\sqrt[3]2=x\sqrt[3]2\) so \(x=3\).`,
  },
  {
    id: 30542, number: 542, division: "Theta", topic: "Quadratics", difficulty: 1, methods: ["Discriminant Test"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 4},
    question: String.raw`Which quadratic equation below has 2 non-real solutions?`,
    choices: [String.raw`\(2x^2+1=3x\)`, String.raw`\(3x^2+2x=1\)`, String.raw`\(2x^2+2=4x\)`, String.raw`\(3x^2+1=-2x\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The quadratic \(ax^2+bx+c=0\) has no real solution when \(b^2-4ac<0\). Note equation \(3x^2+1=-2x\) can be written as \(3x^2+2x+1=0\) so \(b^2-4ac=(2)^2-4(3)(1)<0\). The other three discriminants are nonnegative.
For the first three choices, moving all terms to the left gives discriminants \(9-8=1\), \(4+12=16\), and \(16-16=0\), respectively. In particular, the third equation reduces to \(2(x-1)^2=0\), so its repeated solution is still real.`,
  },
  {
    id: 30543, number: 543, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 5},
    question: String.raw`What is the solution to \(\frac12(x-1)-\frac13(x+1)=x\)?`,
    choices: [String.raw`\(−5/2\)`, String.raw`\(−3/2\)`, String.raw`\(1/2\)`, String.raw`2`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Multiply both sides by 6 to get \(3(x-1)-2(x+1)=6x\) which simplifies to \(3x-3-2x-2=6x\). Combine like terms so that \(x-5=6x\) so \(x=-1\).
Substitution checks the value and the signs. At \(x=-1\), the factor \(x+1\) vanishes and the first term is \(\frac12(-2)=-1\), exactly the right side. Since \(-1\) is absent from the choices, the answer is \(\boxed{\text{NOTA}}\).`,
  },
  {
    id: 30544, number: 544, division: "Theta", topic: "Geometric Series", difficulty: 2, methods: ["Infinite Geometric Series"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 6},
    question: String.raw`In a convergent infinite geometric series, the sum of the first two terms is 2 and the sum of the first three terms is 3. What is the sum of all the terms in this infinite series?`,
    choices: [String.raw`\(8/3\)`, String.raw`4`, String.raw`8`, String.raw`10`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Let \(a\) be the first term and \(r\) the common ratio. Then \(a+ar=2\) and \(a+ar+ar^2=3\). Thus, \(ar^2=1\) so \(a=1/r^2\). Substituting into the first equation, \(1+r=2r^2\) so \(2r^2-r-1=0\). Factoring, \((2r+1)(r-1)=0\) so \(r=-\frac12\) or \(r=1\). But if \(r=1\) the series would not converge, so \(r=-\frac12\) forcing \(a=4\). The series converges to \(\frac{a}{1-r}=\frac4{1+1/2}=\frac83\).
The accepted series begins \(4,-2,1,-1/2,\ldots\). Grouping consecutive pairs gives \(2,1/2,1/8,\ldots\), a geometric series with ratio \(1/4\) because two original steps multiply by \((-1/2)^2\). Its sum \(2/(1-1/4)=8/3\) confirms the result.`,
  },
  {
    id: 30545, number: 545, division: "Theta", topic: "Complex Numbers", difficulty: 1, methods: ["Difference of Squares"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 7},
    question: String.raw`If \(z=(2+3i)^2-(2-3i)^2\) where \(i=\sqrt{-1}\), what is \(|z|\)?`,
    choices: [String.raw`6`, String.raw`12`, String.raw`18`, String.raw`24`, String.raw`NOTA`], answer: "D",
    solution: String.raw`By a difference of squares, \(z=((2+3i)+(2-3i))((2+3i)-(2-3i))=4(6i)=24i\). Thus, \(|z|=24\).
The two squares are conjugates, so subtracting them cancels their real parts and doubles the imaginary part of the first square. That imaginary part is \(2(2)(3)=12\). The resulting point \((0,24)\) is \(24\) units from the origin, which is the meaning of its modulus.`,
  },
  {
    id: 30546, number: 546, division: "Theta", topic: "Inequalities", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 8},
    question: String.raw`In the plane, what is the area of the region formed by the following system of inequalities? \(2x-y\le1,\quad x-y\ge-3,\quad x+2y\ge-12\).`,
    choices: [String.raw`\(15\sqrt5\)`, String.raw`30`, String.raw`\(30\sqrt5\)`, String.raw`60`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Write the bounds as \(y\ge 2x-1\), \(y\le x+3\), and \(y\ge -x/2-6\). The upper line meets the first lower line at \(2x-1=x+3\), giving \(x=4\), and the other at \(x+3=-x/2-6\), giving \(x=-6\). The lower lines meet at \(2x-1=-x/2-6\), or \(x=-2\). Substituting gives the vertices \((4,7),(-2,-5),(-6,-3)\). From the middle vertex the edge vectors are \((6,12)\) and \((-4,2)\). Their dot product is \(6(-4)+12(2)=0\), so they are perpendicular. The triangle’s area is half the product of the legs, \((6\sqrt5)(2\sqrt5)/2=30\).
There is also a way to use only horizontal and vertical distances. At \(x=-2\) the upper edge is at \(y=1\) and the lower vertex is at \(y=-5\). This vertical segment of length \(6\) splits the triangle into two triangles whose horizontal heights are \(4\) and \(6\). Their combined area is \(\frac12(6)(4+6)=30\).`,
  },
  {
    id: 30547, number: 547, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 9},
    question: String.raw`Variable \(x\) varies directly with \(y\) and inversely with the square of \(z\). Thus, \(x=k\frac{y}{z^2}\) for a constant \(k\). If \(x=5\) when \(y=8\) and \(z=2\), what is the value of \(x\) when \(y=2\) and \(z=5\)?`,
    choices: [String.raw`\(1/25\)`, String.raw`\(1/5\)`, String.raw`5`, String.raw`10`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Write \(x=ky/z^2\). The first values give \(5=8k/4\), so \(k=5/2\). The second values give \(x=(5/2)(2/25)=1/5\).
Compare the two situations without finding \(k\). The change in \(y\) multiplies \(x\) by \(2/8\), while the change in \(z\) multiplies it by \((2/5)^2\) because the square appears in the denominator. Together these give \(x_{\text{new}}=5(2/8)(2/5)^2\).`,
  },
  {
    id: 30548, number: 548, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 10},
    question: String.raw`Define \(x\nabla y=(x+y)/(xy)\). Consider I. \(x\nabla y=y\nabla x\), II. \(x\nabla(y\nabla z)=(x\nabla y)\nabla z\), III. \(x\nabla(y+z)=x\nabla y+x\nabla z\). Which properties hold for all real inputs for which both sides are defined?`,
    choices: [String.raw`I only`, String.raw`II only`, String.raw`I and III only`, String.raw`I and II only`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Expand a nested operation one level at a time. Since \(x\nabla y=1/x+1/y\), the term \(y\nabla z\) in the second input contributes its reciprocal \(yz/(y+z)\) to \(x\nabla(y\nabla z)\). This is why simply adding three reciprocals would miss the effect of the parentheses. A single valid counterexample suffices to disprove either proposed identity.
The expression \(1/x+1/y\) is symmetric. For \(x=1,y=2,z=3\), the two sides of II are \(1+6/5=11/5\) and \(2/3+1/3=1\). The two sides of III are \(1+1/5=6/5\) and \(3/2+4/3=17/6\). Only I holds.`,
  },
  {
    id: 30549, number: 549, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 11},
    question: String.raw`If \(2^{x+3}=2^x+112\), what is \(\log_2 x\)?`,
    choices: [String.raw`1`, String.raw`2`, String.raw`3`, String.raw`16`, String.raw`NOTA`], answer: "B",
    solution: String.raw`The \(+3\) in the exponent multiplies the value by \(2^3\). Moving the other \(2^x\) to the left therefore leaves \((8-1)2^x=112\). The exponent that gives \(16\) is \(x\). The question takes one further step by asking for the exponent that gives \(x\).
Write \(8\cdot2^x=2^x+112\). Then \(2^x=16\), giving \(x=4\) and \(\log_2 x=2\).`,
  },
  {
    id: 30550, number: 550, division: "Theta", topic: "Combinatorics", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 12},
    question: String.raw`6 distinct points are placed around the perimeter of a circle. How many different triangles can be made by selecting any 3 distinct points of these 6 given points on the circle?`,
    choices: [String.raw`10`, String.raw`20`, String.raw`60`, String.raw`120`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Three distinct points on a circle cannot be collinear, so every unordered selection makes a triangle. There are \(\binom63=20\).
Counting the choices in order gives \(6\cdot5\cdot4=120\). Each triangle then appears six times, once for each choice of starting vertex and each of the two ways to order the other vertices. Dividing by \(3\cdot2\) removes exactly that repetition.`,
  },
  {
    id: 30551, number: 551, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 13},
    question: String.raw`How many real solutions exist to the equation \(\sqrt{2x+1}+\sqrt{2x+8}=7\)?`,
    choices: [String.raw`3`, String.raw`2`, String.raw`1`, String.raw`0`, String.raw`NOTA`], answer: "C",
    solution: String.raw`For a count alone, check the two ends of a short interval. At \(x=0\) the sum is \(1+\sqrt8<7\), while at \(x=8\) it is \(\sqrt{17}+\sqrt{24}>8\). Continuity guarantees a solution between them. Both radicals grow strictly as \(x\) increases anywhere in their common domain, which rules out a second solution.
On its domain \(x\ge-1/2\) the left side is strictly increasing, so there is at most one solution. To find it, let \(a=\sqrt{2x+1}\) and \(b=\sqrt{2x+8}\). Then \((b-a)(b+a)=7\). Since \(b+a=7\), we need \(b-a=1\), giving \(a=3\) and \(b=4\). Solving \(2x+1=9\) gives \(x=4\). At \(x=4\) the two terms are 3 and 4, giving exactly one.`,
  },
  {
    id: 30552, number: 552, division: "Theta", topic: "Matrices", difficulty: 1, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 14},
    question: String.raw`Let \(A=\begin{pmatrix}3&4\\-2&1\end{pmatrix}\). What is \(\det(A^2)\), where “det” represents the determinant?`,
    choices: [String.raw`−5`, String.raw`11`, String.raw`25`, String.raw`121`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The determinant of \(A\) is \(3(1)-4(-2)=11\). Multiplicativity gives \(\det(A^2)=11^2=121\).
Direct multiplication provides a check and distinguishes the matrix square from squaring each entry. Taking row-by-column products gives \(A^2=\begin{pmatrix}1&16\\-8&-7\end{pmatrix}\). Its determinant is \(1(-7)-16(-8)=-7+128=121\).`,
  },
  {
    id: 30553, number: 553, division: "Theta", topic: "Matrices", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 15},
    question: String.raw`Let \(A=\begin{pmatrix}3&4\\-2&1\end{pmatrix},\ B=\begin{pmatrix}4&2\\1&-2\end{pmatrix},\ C=\begin{pmatrix}-6&2\\-7&8\end{pmatrix}\). What is the value of \(m-n\) if \(mA+nB=C\) for scalars \(m,n\)?`,
    choices: [String.raw`−1`, String.raw`0`, String.raw`3`, String.raw`5`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Comparing top-row entries gives \(3m+4n=-6\) and \(4m+2n=2\). Double the second equation and subtract the first to obtain \(5m=10\). Substitution in \(4m+2n=2\) yields \(m=2,n=-3\). The lower entries confirm \(-4-3=-7\) and \(2+6=8\). Thus \(m-n=5\).
The requested difference can be isolated without solving for the scalars separately. The bottom row gives \(-2m+n=-7\) and \(m-2n=8\). Subtracting the first equation from the second gives \(3m-3n=15\), exactly three times the desired expression.`,
  },
  {
    id: 30554, number: 554, division: "Theta", topic: "Polynomials", difficulty: 2, methods: ["Remainder Theorem"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 16},
    question: String.raw`When quadratic polynomial \(p(x)\) with leading coefficient 1 is divided by \((x-1)\), the remainder is 3. When \(p(x)\) is divided by \((x+1)\), the remainder is 7. What is the remainder when \(p(x)\) is divided by \((x+2)\)?`,
    choices: [String.raw`−4`, String.raw`4`, String.raw`8`, String.raw`12`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The inputs \(1\) and \(-1\) are especially convenient because their squares agree. Subtracting the two value equations cancels both the quadratic and constant terms, leaving \(2a=3-7\). Adding them cancels the linear terms and gives \(2+2b=3+7\).
Let \(p(x)=x^2+ax+b\) for real numbers \(a\) and \(b\). By the Remainder Theorem, \(p(1)=1+a+b=3\) and \(p(-1)=1-a+b=7\). Solving this system yields \(a=-2\) and \(b=4\) so \(p(x)=x^2-2x+4\). The desired remainder is \(p(-2)=12\).`,
  },
  {
    id: 30555, number: 555, division: "Theta", topic: "Function Analysis", difficulty: 2, methods: ["Removable Discontinuity"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 17},
    question: String.raw`Consider \(f(x)=(x^2+x-6)/(4-x^2)\). I. There is a horizontal asymptote at \(y=-1\). II. There are vertical asymptotes at \(x=2\) and \(x=-2\). III. There is only one \(x\)-intercept at \(x=-3\). Which of these statements are true?`,
    choices: [String.raw`I only`, String.raw`I and II only`, String.raw`I and III only`, String.raw`II and III only`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Factor \(f(x)=\frac{(x+3)(x-2)}{-(x+2)(x-2)}\). Statement I is true since the degrees of numerator and denominator are both 2 and the ratio of their leading coefficients is −1. Statement II is false since there is a hole at \(x=2\), not a vertical asymptote. Statement III is true since the numerator is zero only for \(x=-3\) after accounting for the hole at \(x=2\). Only Statements I and III are true.
For allowed inputs the reduced expression is \(-1-1/(x+2)\). The fraction shrinks toward zero at either end and becomes unbounded near \(-2\). Near \(2\) the expression approaches the finite value \(-1-1/4=-5/4\), locating the missing point at \((2,-5/4)\).`,
  },
  {
    id: 30556, number: 556, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: ["Conjugates"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 18},
    question: String.raw`Polynomial \(p(x)=x^5-4x^4+6x^3+6x^2-35x+50\) has roots \(x=2+i\) and \(x=-2\). Which of the following is not a root of \(p(x)\)?`,
    choices: [String.raw`\(2-i\)`, String.raw`\(1+2i\)`, String.raw`\(1-2i\)`, String.raw`\(1+i\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`From the given information, \((x-(2+i))(x-(2-i))(x+2)\) is a factor of \(p(x)\), because the coefficients are real. Expanding, \((x^2-4x+5)(x+2)=x^3-2x^2-3x+10\) is a factor. Long divide to find \(\frac{p(x)}{x^3-2x^2-3x+10}=x^2-2x+5\) is the remaining factor which has roots \(x=1\pm2i\). By the Fundamental Theorem of Algebra, \(p(x)\) has exactly 5 complex roots so \(x=1+i\) cannot be a root.
Vieta's formulas can replace the long division. The five roots have sum \(4\) and product \(-50\). The three known roots \(2+i,2-i,-2\) contribute sum \(2\) and product \(-10\). The last two must therefore have sum \(2\) and product \(5\), making them the roots of \(x^2-2x+5\).`,
  },
  {
    id: 30557, number: 557, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 19},
    question: String.raw`How many intersection points exist between the graphs of \((x-1)^2/4-(y+2)^2/16=1\) and \((x-1)^2/4+(y+2)^2/16=1\)?`,
    choices: [String.raw`0`, String.raw`1`, String.raw`2`, String.raw`4`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Add the two equations to get \(\frac{(x-1)^2}{4}=1\) so \(x=3\) or \(x=-1\). Substitute to find \(\frac{(y+2)^2}{16}=0\) so \(y=-2\). The only 2 intersection points are \((3,-2)\) and \((-1,-2)\).
Subtracting instead of adding cancels the \(x\) terms. The result is \(2(y+2)^2/16=0\), so both curves can meet only on the horizontal line \(y=-2\). This line passes through the shared center and cuts the curves at the same two horizontal endpoints.`,
  },
  {
    id: 30558, number: 558, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 20},
    question: String.raw`How many real solutions are there to \(\log_6(x-12)=\log_6 x+\log_6(x-6)\)?`,
    choices: [String.raw`0`, String.raw`1`, String.raw`2`, String.raw`3`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The domain alone suggests a shortcut. For \(x>12\), we have \(x-12<x\) and \(x-6>1\). Since the base is greater than \(1\), the left side is smaller than \(\log_6x\) while the right side adds a positive amount to \(\log_6x\). Equality is therefore impossible.
Use a log property to write \(\log_6(x-12)=\log_6(x(x-6))\). Since log functions are one-to-one, \(x-12=x^2-6x\) or \(x^2-7x+12=0\). Factor and solve to find \(x=3\) or \(x=4\). However, neither fits the domain \(x>12\) so there is no solution.`,
  },
  {
    id: 30559, number: 559, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 21},
    question: String.raw`Let \(f(x)=(5-x)/(x+6)\) when \(x<-6\), and \(f(x)=\log_2(2-x)\) when \(-6\le x<2\). What is \(f(-6)+f(1)+f(-7)\)?`,
    choices: [String.raw`−9`, String.raw`−8`, String.raw`15`, String.raw`Undefined`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Choose the branch before doing any substitution. The rational formula has a zero denominator at \(-6\), but its condition is strictly \(x<-6\). The endpoint belongs to the logarithmic branch, where the input to the logarithm is \(8\), so \(f(-6)\) is defined.
\(f(-6)=\log_2(2+6)=\log_28=3\), \(f(1)=\log_2(2-1)=\log_21=0\), and \(f(-7)=\frac{5+7}{-7+6}=-12\). Hence, \(f(-6)+f(1)+f(-7)=3+0-12=-9\).`,
  },
  {
    id: 30560, number: 560, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 22},
    question: String.raw`How many integers are not in the domain of \(f(x)=\sqrt{x^2-2x-15}/\sqrt[4]{x^2-8x+15}\)?`,
    choices: [String.raw`6`, String.raw`7`, String.raw`8`, String.raw`9`, String.raw`NOTA`], answer: "C",
    solution: String.raw`From the numerator, \(x^2-2x-15\ge0\) or \((x-5)(x+3)\ge0\) showing that \(x\ge5\) or \(x\le-3\). From the denominator, \(x^2-8x+15>0\) or \((x-3)(x-5)>0\) showing that \(x>5\) or \(x<3\). The intersection of these restrictions is \(x\le-3\) or \(x>5\) which can be written as \((-\infty,-3]\cup(5,\infty)\). This means there are 8 integers not in the domain: −2, −1, 0, 1, 2, 3, 4, and 5.
The numerator alone excludes the seven integers strictly between \(-3\) and \(5\). The denominator excludes \(3,4,5\), but \(3\) and \(4\) have already been counted. Only \(5\) is new. At the other endpoint \(-3\) the numerator is zero and the denominator is positive, so that input remains valid.`,
  },
  {
    id: 30561, number: 561, division: "Theta", topic: "Geometry", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 23},
    question: String.raw`A rectangular box with a top has a surface area of 24 square feet. The length of the box is twice its width. What is the volume, \(V\), of the box in terms of its width, \(w\)?`,
    choices: [String.raw`\(4w(6-w^2)/3\)`, String.raw`\(4w^2(12-w^2)/3\)`, String.raw`\(3w(12-w^2)/4\)`, String.raw`\(4w(24-w^2)/3\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Call the three dimensions of the box \(w,l,h\) for the width, length and height, respectively. It is given that \(l=2w\) and that the surface area \(2(wh)+2(lh)+2(lw)=24\). Substitute \(l=2w\) and simplify like terms to find \(3wh+2w^2=12\) so that \(h=\frac{12-2w^2}{3w}\). The volume of the box is \(V=lwh=(2w)(w)\frac{12-2w^2}{3w}=\frac{4w(6-w^2)}3\).
The formula also shows the allowable widths. The top and bottom together use \(4w^2\) square feet, leaving \(24-4w^2\) for the four walls. For a box of positive height this must be positive, so the physical domain is \(0<w<\sqrt6\).`,
  },
  {
    id: 30562, number: 562, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 24},
    question: String.raw`How far is the point \((7,3)\) from the focus of the parabola whose equation is \(2x+1=y^2+2y\)?`,
    choices: [String.raw`\(5/2\)`, String.raw`\(9/2\)`, String.raw`\(17/2\)`, String.raw`\(25/2\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Complete the square to write the given equation as \(2(x+1)=(y+1)^2\) which shows the vertex is \((-1,-1)\). Using the form \(4px=y^2\), the value \(p=\frac12\) so the directrix equation is \(x=-1-\frac12=-\frac32\). The point lies on the parabola since \(2(7)+1=3^2+2(3)=15\). Every point on a parabola is equidistant from the focus and the directrix. The point \((7,3)\) is a distance of \(7+\frac32=\frac{17}{2}\) from the directrix, which is also the distance \((7,3)\) is to the focus.
A coordinate check uses the rightward opening of \((y+1)^2=2(x+1)\). The focus is half a unit to the right of \((-1,-1)\), at \((-1/2,-1)\). The horizontal and vertical differences from \((7,3)\) are \(15/2\) and \(4\), so the distance is \(\sqrt{225/4+16}=\sqrt{289/4}=17/2\).`,
  },
  {
    id: 30563, number: 563, division: "Theta", topic: "Binomial Expansion", difficulty: 2, methods: ["Binomial Theorem"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 25},
    question: String.raw`Let \(f(x)=(x^2+2)(x^2+1)^{20}\). When \(f(x)\) is expanded what is the coefficient of the \(x^{38}\) term?`,
    choices: [String.raw`190`, String.raw`230`, String.raw`270`, String.raw`420`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Set \(u=x^2\), so the target becomes \(u^{19}\) in \((u+2)(u+1)^{20}\). Among the twenty identical factors, choosing \(u\) from \(j\) of them and \(1\) from the rest gives coefficient \(\binom{20}{j}\). The first factor can supply either one extra power of \(u\) or a constant multiplier of \(2\).
The \(x^2\) term multiplies the coefficient of \(x^{36}\), and 2 multiplies the coefficient of \(x^{38}\). Thus the coefficient is \(\binom{20}{18}+2\binom{20}{19}=190+40=230\).`,
  },
  {
    id: 30564, number: 564, division: "Theta", topic: "Inverse Functions", difficulty: 3, methods: ["Inverse Functions"],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 26},
    question: String.raw`For \(f(x)=\log_3 x\), let \(g=f\circ f\circ f\circ f\). What is the domain and range of \(g^{-1}\)?`,
    choices: [String.raw`Domain ℝ, range \((0,\infty)\)`, String.raw`Domain \((27,\infty)\), range ℝ`, String.raw`Domain ℝ, range \((3,\infty)\)`, String.raw`Domain ℝ, range \((9,\infty)\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Inverting the four logarithms amounts to composing \(x\mapsto3^x\) four times. Starting from all real inputs, successive ranges are \((0,\infty),(1,\infty),(3,\infty),(27,\infty)\). Thus the domain is all reals and range is \((27,\infty)\), which is NOTA.
Check the lower endpoint using the original logarithms. Starting at \(27\), the first three applications produce \(3,1,0\). The fourth logarithm is then undefined. Any larger initial input gives a positive third output, and all four logarithms are increasing. This explains why the inverse range starts strictly above \(27\).`,
  },
  {
    id: 30565, number: 565, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 27},
    question: String.raw`What is the distance between the foci of the graph of \(9y^2+36y-16x^2+32x=124\)?`,
    choices: [String.raw`5`, String.raw`6`, String.raw`8`, String.raw`10`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Rewriting the left side gives \(9[(y+2)^2-4]-16[(x-1)^2-1]\). The constants total \(-36+16=-20\), so the right side becomes \(144\). The positive squared term is vertical, placing the foci at \((1,-2\pm c)\), one on each side of the center.
Completing the squares gives \(9(y+2)^2-16(x-1)^2=144\). Dividing by 144 gives squared semiaxes 16 and 9, so \(c^2=16+9=25\). The two foci are \(2c=10\) apart.`,
  },
  {
    id: 30566, number: 566, division: "Theta", topic: "Number Theory", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 28},
    question: String.raw`What is the number of integers \(x\) where \(\sqrt{100-\sqrt{x}}\) evaluates to an integer?`,
    choices: [String.raw`9`, String.raw`10`, String.raw`11`, String.raw`12`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Let the outer root equal the nonnegative integer \(k\). Then \(\sqrt{x}=100-k^2\ge0\), so \(0\le k\le10\). Each of those 11 integers yields a distinct valid \(x=(100-k^2)^2\).
Both endpoint choices count. At \(k=0\) we obtain \(x=10000\), and at \(k=10\) we obtain \(x=0\). Between them \(100-k^2\) decreases strictly and stays nonnegative, so squaring produces no repetitions. Allowing \(k>10\) would make the proposed inner square root negative.`,
  },
  {
    id: 30567, number: 567, division: "Theta", topic: "Sequences and Series", difficulty: 3, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 29},
    question: String.raw`The arithmetic sequence \(a_1,a_2,a_3,\ldots\) has \(a_2=\log_2 6\) and \(a_6=\log_2 24\) as two of its terms. Which expression below represents the sum of the first 13 terms?`,
    choices: [String.raw`\(\log_2((12\sqrt2)^{13})\)`, String.raw`\(\log_2((24\sqrt2)^{12})\)`, String.raw`\(\log_2((12\sqrt2)^{12})\)`, String.raw`\(\log_2((24\sqrt2)^{13})\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`There are six pairs around the middle term, \((a_1,a_{13})\) through \((a_6,a_8)\). Within each pair the common differences below and above \(a_7\) cancel, so each pair contributes \(2a_7\). Once the difference is known, the fastest route to \(a_7\) is one step from \(a_6\), using \(1/2=\log_2\sqrt2\).
Four common differences span \(\log_2 24-\log_2 6=2\), so the difference is \(1/2\). The middle term is \(a_7=\log_2 6+5/2=\log_2(24\sqrt2)\). Pairing equidistant terms shows the sum is \(13a_7=\log_2((24\sqrt2)^{13})\).`,
  },
  {
    id: 30568, number: 568, division: "Theta", topic: "Combinatorics", difficulty: 2, methods: [],
    source: {"competition": "2025 March Regional", "event": "Algebra 2 Individual", "questionNumber": 30},
    question: String.raw`Set S has 240 more subsets than Set T. How many more elements does S have than T? Assume both sets are finite.`,
    choices: [String.raw`8`, String.raw`6`, String.raw`5`, String.raw`4`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Each element can be included in a subset or left out, so a set of size \(n\) has \(2^n\) subsets, including the empty set. In the difference of the two powers of \(2\), factoring out the smaller power leaves an even number minus \(1\). Thus the smaller power must account for every factor of \(2\) in \(240\).
Writing the set sizes as \(s>t\) gives \(2^t(2^{s-t}-1)=240=16\cdot15\). The second factor is odd, so \(2^t=16\) and \(2^{s-t}-1=15\). Hence \(s-t=4\).`,
  },
  // 2025 March NSU Statewide — Algebra 2 Individual.
  {
    id: 30569, number: 569, division: "Theta", topic: "Complex Numbers", difficulty: 2, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 1},
    question: String.raw`Let \(z=\sqrt2/2+(\sqrt2/2)i\), where \(i=\sqrt{-1}\). What is the value of \(z^{2025}\)?`,
    choices: [String.raw`\(\sqrt2/2-(\sqrt2/2)i\)`, String.raw`1`, String.raw`−1`, String.raw`\(\sqrt2/2+(\sqrt2/2)i\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Factor \(z=(1+i)/\sqrt2\). Squaring gives \((1+2i+i^2)/2\), where the two real terms cancel. This reduces the high power to the familiar cycle of powers of \(i\) after just one squaring.
Note that \(z^2=i\), \(z^4=-1\) and \(z^8=1\). Since \(2025=8(253)+1\), \(z^{2025}=(z^8)^{253}z=z\).`,
  },
  {
    id: 30570, number: 570, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Change of Base"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 2},
    question: String.raw`What is the product of the real solutions of the equation \(\log_2 x=\log_x16\)?`,
    choices: [String.raw`1`, String.raw`2`, String.raw`\(1/2\)`, String.raw`−2`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Put \(u=\log_2 x\), where \(u\ne0\). Change of base gives \(u=4/u\), so \(u=\pm2\). The two admissible solutions are 4 and 1/4, with product 1.
The base \(x\) must be positive and different from \(1\), but values between \(0\) and \(1\) are valid. In particular, \((1/4)^{-2}=16\), so \(\log_{1/4}16=-2=\log_2(1/4)\). Discarding the negative logarithm would lose one of the two reciprocal solutions.`,
  },
  {
    id: 30571, number: 571, division: "Theta", topic: "Complex Numbers", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 3},
    question: String.raw`Let \(r\) be the real part of the complex number \((3-4i)^2\) and \(m\) be the modulus of the complex number \((3-4i)^2\). Which of the following is correct?`,
    choices: [String.raw`\(r>m\)`, String.raw`\(r=m\)`, String.raw`\(r<m\)`, String.raw`\(-r=m\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`For any \(u+vi\) with \(v\ne0\), its modulus \(\sqrt{u^2+v^2}\) strictly exceeds \(|u|\). Here the cross term in the square is \(2(3)(-4i)=-24i\), so the imaginary part is nonzero. This already puts both \(r\) and \(-r\) strictly below \(m\).
Note that the real part of \((3-4i)^2\) is −7 and the modulus of the complex number \((3-4i)^2\) is equal to 25. Indeed, \((3-4i)^2=-7-24i\) and \(\sqrt{(-7)^2+(-24)^2}=25\). Therefore \(r<m\).`,
  },
  {
    id: 30572, number: 572, division: "Theta", topic: "Functions", difficulty: 2, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 4},
    question: String.raw`Let \(f(x)=e^{2x}\) and \(g(x)=\ln(2x)\). Which of the following accurately describes the relationship between their graphs?`,
    choices: [String.raw`The graph of \(f(x)\) and the graph of \(g(x)\) are symmetric with respect to \(x=0\)`, String.raw`The graph of \(f(x)\) and the graph of \(g(x)\) are symmetric with respect to \(y=0\)`, String.raw`The graph of \(f(x)\) and the graph of \(g(x)\) are symmetric with respect to \(y=x\)`, String.raw`The graph of \(f(x)\) and the graph of \(g(x)\) are symmetric with respect to \(y=-x\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`The first graph contains \((0,1)\). Its reflections across the four listed lines are respectively \((0,1),(0,-1),(1,0),(-1,0)\). The logarithm is undefined at 0 and −1, and \(g(1)=\ln2\ne0\). None works.
Reflection across \(y=x\) is particularly tempting because exponentials and logarithms undo one another. Solving \(y=e^{2x}\) gives \(x=\frac12\ln y\), so the reflected function would be \(\frac12\ln x\). In the given \(g(x)=\ln x+\ln2\), the factor \(2\) inside the logarithm instead produces an additive shift.`,
  },
  {
    id: 30573, number: 573, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 5},
    question: String.raw`Let \(a,m\) be integers greater than 1. How many expressions are identically equal to \(\log_a(m^2)\) for all such choices? I. \((\log_a m)^2\). II. \(\log_{\sqrt a}m\). III. \(2\log_a m\). IV. \(\log_{a^2}m\). V. \(\log_a(2m)\).`,
    choices: [String.raw`0`, String.raw`1`, String.raw`2`, String.raw`3`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Set \(t=\log_a m\), so the target is \(2t\). Changing the base from \(a\) to \(a^r\) divides the logarithm by \(r\), since \((a^r)^{t/r}=a^t=m\). Thus IV equals \(t/2\), which is one quarter of the target. For V, multiplying the argument by \(2\) adds the constant \(\log_a2\).
By the power rule III equals the target. For II, \(\log_{\sqrt a}m=\ln m/(\frac12\ln a)=2\log_a m\). For I and V, taking \(a=m=3\) gives 1 and \(\log_3 6\) respectively, neither equal to 2. Exactly two are identities.`,
  },
  {
    id: 30574, number: 574, division: "Theta", topic: "Inequalities", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 6},
    question: String.raw`Let \(f(x)=4x+1\) and \(g(x)=x^2+2x+2\). What is the solution set of \(f(x)\ge g(x)\)?`,
    choices: [String.raw`\(0\le x\le2\)`, String.raw`\(x\le1\)`, String.raw`\(x\ge1\)`, String.raw`\(x=1\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`\(f(x)\ge g(x)\) is equivalent to the inequality \(x^2+2x+2-4x-1\le0\) which is equivalent to \((x-1)^2\le0\). A real square is nonnegative, so the unique solution is \(x=1\).
Geometrically, the gap between the parabola and the line is \(g(x)-f(x)=(x-1)^2\). They touch at \((1,5)\), and everywhere else the parabola lies above the line. The equality part of \(\ge\) is what includes that single point.`,
  },
  {
    id: 30575, number: 575, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 7},
    question: String.raw`The cost \(C\), in dollars, to tow a car is modeled by the function \(C(x)=2.5x+85\), where \(x\) is the number of miles towed. The four closest auto repair shops are 10, 13, 26, and 30 miles away. If John has only $150, how many of these shops can he afford to use?`,
    choices: [String.raw`1`, String.raw`2`, String.raw`3`, String.raw`4`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The fixed charge of \(85\) dollars leaves \(150-85=65\) dollars for mileage. At \(2.50\) dollars per mile, the budget covers \(65/2.50\) miles. Spending the full amount is allowed, so the comparison includes equality.
Solving \(2.5x+85\le150\) gives \(x\le26\). Three shops are within that distance, including the one exactly 26 miles away.`,
  },
  {
    id: 30576, number: 576, division: "Theta", topic: "Systems of Equations", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 8},
    question: String.raw`Suppose that the quantity supplied \(S\) and the quantity demanded \(D\) of T-shirts at the NSU book store are given by the functions \(S(p)=-600+50p\) and \(D(p)=1200-25p\), where \(p\) is the price of a T-shirt. What is the equilibrium price for T-shirts?`,
    choices: [String.raw`16`, String.raw`18`, String.raw`20`, String.raw`22`, String.raw`NOTA`], answer: "E",
    solution: String.raw`Equilibrium requires \(S(p)=D(p)\). Hence \(75p=1800\) and \(p=24\), which is NOTA.
Check both quantities at the proposed price. Supply is \(-600+50(24)=600\) shirts and demand is \(1200-25(24)=600\) shirts. Every one-unit price increase raises supply by \(50\) while lowering demand by \(25\), so their difference increases strictly and no second equilibrium is possible.`,
  },
  {
    id: 30577, number: 577, division: "Theta", topic: "Analytic Geometry", difficulty: 2, methods: ["Completing the Square"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 9},
    question: String.raw`Find the point on the line \(y=x\) that is closest to the point \((3,1)\).`,
    choices: [String.raw`\((0,0)\)`, String.raw`\((1,1)\)`, String.raw`\((2,2)\)`, String.raw`\((3,3)\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The squared distance to \((x,x)\) is \((x-3)^2+(x-1)^2=2(x-2)^2+2\). This is minimized at \(x=2\), giving the closest point \((2,2)\).
A geometric shortcut is to reflect \((3,1)\) across \(y=x\), obtaining \((1,3)\). The segment joining a point and its reflection is perpendicular to the mirror line, and its midpoint lies on that line. Averaging coordinates gives the foot of the perpendicular, \((2,2)\).`,
  },
  {
    id: 30578, number: 578, division: "Theta", topic: "Polynomials", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 10},
    question: String.raw`What is the product of the real zeros of \(f(x)=\sqrt2\,x^4-\frac53 x^3+\pi x^2-999x\)?`,
    choices: [String.raw`−2`, String.raw`\(\sqrt2/3\)`, String.raw`\(4\pi\)`, String.raw`0`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Every term contains a factor of \(x\), so \(f(0)=0\). The product of the real zeros includes zero and therefore equals zero.
The qualifier “real” matters because a coefficient formula for the product would count nonreal roots as well. Here the factorization \(f(x)=x(\sqrt2\,x^3-\frac53x^2+\pi x-999)\) isolates a known real root, so the nature of the remaining cubic roots cannot affect the requested product.`,
  },
  {
    id: 30579, number: 579, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 11},
    question: String.raw`The standard form of a rational function \(R(x)=(mx+b)/(cx+d)\), \(c\ne0\), is \(R(x)=a/(x-h)+k\). What is the standard form of \(R(x)=(2x+3)/(x-1)\)?`,
    choices: [String.raw`\(5/(x-1)+2\)`, String.raw`\(-5/(x-1)+2\)`, String.raw`\(5/(x-1)-2\)`, String.raw`\(-5/(x-1)-2\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`In the desired form the denominator gives \(h=1\), and the ratio of leading coefficients gives the horizontal asymptote \(k=2\). To find the remaining numerator, subtract \(2\) from the original function. The numerator becomes \((2x+3)-2(x-1)=5\) over the same denominator.
Write \(2x+3=2(x-1)+5\). Dividing by \(x-1\) gives \(2+5/(x-1)\) for \(x\ne1\).`,
  },
  {
    id: 30580, number: 580, division: "Theta", topic: "Polynomial Equations", difficulty: 2, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 12},
    question: String.raw`How many real zeros between 0 and 1 does the function \(f(x)=3x^3+4x^2-7x+2\) have?`,
    choices: [String.raw`0`, String.raw`1`, String.raw`2`, String.raw`3`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The rational root \(2/3\) gives the factor \(3x-2\), since \(3(2/3)^3+4(2/3)^2-7(2/3)+2=0\). Dividing by that factor gives \(x^2+2x-1=(x+1)^2-2\). Thus the cubic factors as \((3x-2)(x^2+2x-1)\). Its roots are \(2/3,-1+\sqrt2,-1-\sqrt2\). The first two lie strictly between 0 and 1 and the third is negative.
A count using signs avoids finding the roots. The values \(f(-3)=-22\), \(f(0)=2\), \(f(1/2)=-1/8\), and \(f(1)=2\) alternate in sign. Continuity gives a root in each of \((-3,0)\), \((0,1/2)\), and \((1/2,1)\). A cubic has at most three distinct roots, so exactly two lie in the requested interval.`,
  },
  {
    id: 30581, number: 581, division: "Theta", topic: "Polynomial Equations", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 13},
    question: String.raw`If \(5i\) is a zero of \(g(x)=x^3+3x^2+25x+75\), what is the real zero of \(g(x)\)?`,
    choices: [String.raw`−1`, String.raw`\(1/2\)`, String.raw`2`, String.raw`−3`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Note that \(g(x)=x^3+3x^2+25x+75=(x+3)(x+5i)(x-5i)\). To see the factors, group the cubic and quadratic terms as \(x^2(x+3)\) and the remaining terms as \(25(x+3)\). So the real zero is −3.
A shortcut uses the zero given in the question. Since the polynomial has real coefficients, \(-5i\) is also a root. These two roots sum to zero, so the remaining root alone must equal the sum of all three, which is \(-3\) by the coefficient of \(x^2\).`,
  },
  {
    id: 30582, number: 582, division: "Theta", topic: "Functions", difficulty: 2, methods: ["Parity"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 14},
    question: String.raw`If \(f\) is odd and \(g\) is even, which parities are guaranteed for \(f\circ g\) and \(g\circ f\), respectively, assuming both compositions are defined on all real numbers?`,
    choices: [String.raw`Both are odd`, String.raw`Both are even`, String.raw`The first is even and the second odd`, String.raw`The first is odd and the second even`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Track where the sign disappears in each order. If the even function is inside, it sends \(x\) and \(-x\) to the very same input for the outer function. If the odd function is inside, it produces opposite inputs, which the outer even function then maps to the same output.
Since \(f\) is odd and \(g\) is even, \((f\circ g)(-x)=f(g(-x))=f(g(x))=(f\circ g)(x)\) and \((g\circ f)(-x)=g(-f(x))=g(f(x))=(g\circ f)(x)\). Therefore, both \(f\circ g\) and \(g\circ f\) are even.`,
  },
  {
    id: 30583, number: 583, division: "Theta", topic: "Inverse Functions", difficulty: 2, methods: ["Inverse Functions"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 15},
    question: String.raw`Let \(f(x)=2x/(3x-1)\). Find \(f^{-1}(0)+f^{-1}(1)+f^{-1}(2)\).`,
    choices: [String.raw`−1`, String.raw`0`, String.raw`1`, String.raw`\(3/2\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`Multiplying through by \(3x-1\) gives \(3xy-y=2x\). Moving all terms containing \(x\) to one side produces \((3y-2)x=y\). Thus \(y=2/3\) is the only excluded input for the inverse, and none of the three requested evaluations encounters it.
Solving \(y=2x/(3x-1)\) for \(x\) gives \(x=y/(3y-2)\). At 0, 1, and 2 the inverse has values 0, 1, and 1/2, whose sum is 3/2.`,
  },
  {
    id: 30584, number: 584, division: "Theta", topic: "Logs and Exponents", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 16},
    question: String.raw`If \(2^x=3\), what does \((4^{-x/2+1})^2\) equal?`,
    choices: [String.raw`\(9/16\)`, String.raw`\(16/9\)`, String.raw`3`, String.raw`\(4/3\)`, String.raw`NOTA`], answer: "B",
    solution: String.raw`Squaring gives \(4^{2-x}=16/(2^x)^2\). Substitution gives \(16/9\).
One can simplify inside the parentheses first. Since \(4=2^2\), we have \(4^{1-x/2}=2^{2-x}=4/2^x=4/3\). That is the value before applying the outer square, which squares both the numerator and denominator.`,
  },
  {
    id: 30585, number: 585, division: "Theta", topic: "Number Theory", difficulty: 3, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 17},
    question: String.raw`Pierre de Fermat (1601–1665) conjectured that \(f(x)=2^{2^x}+1\) would always be prime for positive integer \(x\). Leonhard Euler (1707–1783) showed that the formula fails for some positive integers. How many prime numbers are there among \(f(1),f(2),f(3),f(4)\)?`,
    choices: [String.raw`1`, String.raw`2`, String.raw`3`, String.raw`4`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The four values are \(5,17,257,65537\). A composite number has a prime factor at most its square root. The first two numbers pass trial division by the primes up to those bounds.

For \(65537\), let \(p\) be any prime divisor. It is odd, and \(2^{16}\equiv-1\pmod p\), so \(2^{32}\equiv1\pmod p\). The smallest positive exponent giving \(1\) must divide \(32\) but cannot divide \(16\). It is therefore \(32\). By Fermat’s little theorem, \(2^{p-1}\equiv1\pmod p\), so \(32\) divides \(p-1\).

The candidates \(32j+1\) between \(2\) and \(256\) are \(33,65,97,129,161,193,225\). Only \(97\) and \(193\) are prime, and the respective remainders of \(65537\) are \(62\) and \(110\). Thus \(65537\) is prime.

For \(257\), use \(2^8\equiv-1\pmod p\) in the same argument. Each prime divisor must be \(1\) modulo \(16\), so none is at most \(16\). Hence all four numbers are prime.
The divisibility step follows from division with remainder. If \(d\) is the least positive exponent giving \(2^d\equiv1\pmod p\) and \(2^m\equiv1\pmod p\), write \(m=qd+r\) with \(0\le r<d\). Then \(2^m\equiv(2^d)^q2^r\equiv2^r\), so \(r\) must be zero by minimality. That is why \(d\) divides both \(32\) and \(p-1\) in the test for \(65537\).`,
  },
  {
    id: 30586, number: 586, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 18},
    question: String.raw`What is the sum of the solutions of \(3^{2x-1}-4\cdot3^x+9=0\)?`,
    choices: [String.raw`0`, String.raw`−1`, String.raw`−2`, String.raw`3`, String.raw`NOTA`], answer: "D",
    solution: String.raw`First rewrite \(3^{2x-1}\) as \((3^x)^2/3\). Let \(u=3^x\), which must be positive. Multiplying the equation by three gives \[u^2-12u+27=0.\] We need two numbers whose product is \(27\) and whose sum is \(12\). These are \(3\) and \(9\), so \((u-3)(u-9)=0\). Both roots are positive. Returning to the exponent, \(3^x=3^1\) or \(3^x=3^2\). The solutions are \(1\) and \(2\), with sum \(\boxed{3}\).`,
  },
  {
    id: 30587, number: 587, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Change of Base"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 19},
    question: String.raw`Let \(n\) be a positive integer so that \(\log_2 3\cdot\log_3 4\cdot\log_4 5\cdots\log_n(n+1)=10\). What is \(n\)?`,
    choices: [String.raw`1024`, String.raw`2024`, String.raw`1023`, String.raw`2025`, String.raw`NOTA`], answer: "C",
    solution: String.raw`The argument of each logarithm becomes the base of the next one. Use change of base to see the cancellation explicitly. \[\frac{\ln 3}{\ln 2}\cdot\frac{\ln 4}{\ln 3}\cdots\frac{\ln(n+1)}{\ln n}\] Every logarithm from \(\ln3\) through \(\ln n\) appears once on top and once on the bottom. What remains is \(\ln(n+1)/\ln2=\log_2(n+1)\). Setting this equal to \(10\) gives \(n+1=2^{10}=1024\), so \(n=\boxed{1023}\).`,
  },
  {
    id: 30588, number: 588, division: "Theta", topic: "Matrices", difficulty: 3, methods: ["Determinant"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 20},
    question: String.raw`Define the Hankel identity matrix \(H_n\) as the \(n\times n\) matrix with ones on the antidiagonal and zeros elsewhere, for example \(H_3=\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix}\). Which listed value equals \(\det(H_n^{2025})\) for every positive integer \(n\)?`,
    choices: [String.raw`−1`, String.raw`0`, String.raw`1`, String.raw`2025`, String.raw`NOTA`], answer: "E",
    solution: String.raw`The antidiagonal reverses the rows of the identity matrix. Every pair of rows is reversed, and each row interchange flips the sign of the determinant. The row reversal has \(n(n-1)/2\) inversions, so its determinant is \((-1)^{n(n-1)/2}\). Raising to the odd power 2025 preserves this sign. It is 1 for \(n=1\) and −1 for \(n=2\), so none of the listed constants works for all sizes.
A shorter test uses the action of \(H_n\) on a column vector. Reversing its entries twice restores the original vector, so \(H_n^2=I\). Hence \(H_n^{2025}=(H_n^2)^{1012}H_n=H_n\). The two smallest sizes already give different determinants, enough to rule out any universal constant.`,
  },
  {
    id: 30589, number: 589, division: "Theta", topic: "Conic Sections", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 21},
    question: String.raw`Find the equation of the circle centered at \((2,-3)\) and tangent to the x-axis.`,
    choices: [String.raw`\((x+2)^2+(y-3)^2=2^2\)`, String.raw`\((x-2)^2+(y+3)^2=2^2\)`, String.raw`\((x-2)^2+(y+3)^2=3^2\)`, String.raw`\((x+2)^2+(y-3)^2=3^2\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`At a point of tangency the radius is perpendicular to the tangent line. Since the \(x\)-axis is horizontal, the point of tangency lies directly above the center at \((2,0)\). The vertical distance is \(0-(-3)=3\), so the radius is \(3\).
A point \((x,y)\) lies on the circle if its squared distance from \((2,-3)\) is \(3^2\). Subtract the two center coordinates, remembering that \(y-(-3)=y+3\). This gives \[(x-2)^2+(y+3)^2=3^2,\] which is choice C.`,
  },
  {
    id: 30590, number: 590, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 22},
    question: String.raw`Find the equation of the line passing through \((0,0)\) perpendicular to \(y=-mx+b\), where \(m\ne0\).`,
    choices: [String.raw`\(y=x/m\)`, String.raw`\(y=-x/m\)`, String.raw`\(y=m/x\)`, String.raw`\(y=-m/x\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The given line has slope \(-m\), and \(m\ne0\) means we can take its reciprocal. If \(s\) is the perpendicular slope, the two slopes have product \(-1\), so \((-m)s=-1\) and \(s=1/m\).
Use point-slope form at the origin. The equation \(y-0=(1/m)(x-0)\) simplifies to \(\boxed{y=x/m}\). The value of \(b\) shifts the given line without changing its slope, so it cannot affect the answer.`,
  },
  {
    id: 30591, number: 591, division: "Theta", topic: "Functions", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 23},
    question: String.raw`A function \(f\) satisfies \(f(2x-1)=(x^2+2x+3)/(3x-2)\) where defined. What is the value of \(f(1)\)?`,
    choices: [String.raw`\(18/7\)`, String.raw`\(11/4\)`, String.raw`\(−11/4\)`, String.raw`\(−18/7\)`, String.raw`NOTA`], answer: "E",
    solution: String.raw`The argument on the left is \(2x-1\). To obtain \(f(1)\), set that entire argument equal to one. Then \(2x-1=1\), so \(x=1\).
At this value the denominator is \(3(1)-2=1\), which is nonzero. Substituting into the rule gives \[f(1)=\frac{1^2+2(1)+3}{3(1)-2}=6.\] None of the four numerical choices equals \(6\), so select E.`,
  },
  {
    id: 30592, number: 592, division: "Theta", topic: "Binomial Expansion", difficulty: 2, methods: ["Binomial Theorem"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 24},
    question: String.raw`What is the coefficient of \(x^4\) in \((2x^2-1)^5\)?`,
    choices: [String.raw`−40`, String.raw`−10`, String.raw`10`, String.raw`40`, String.raw`NOTA`], answer: "A",
    solution: String.raw`Imagine multiplying five copies of \(2x^2-1\). Every time we choose \(2x^2\) from one factor, the exponent of \(x\) increases by two. To get \(x^4\) we must choose it exactly twice and take \(-1\) from the other three factors.
There are \(\binom52=5\cdot4/2=10\) ways to choose those two positions. Each contributes \((2x^2)^2(-1)^3=-4x^4\). The ten contributions give \(-40x^4\), so the coefficient is \(\boxed{-40}\).`,
  },
  {
    id: 30593, number: 593, division: "Theta", topic: "Analytic Geometry", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 25},
    question: String.raw`Find the equation of the line passing through the centers of the two circles determined by \((x-1)^2+(y+2)^2=25\) and \(x^2+(y-3)^2=4\), respectively.`,
    choices: [String.raw`\(y=5x+3\)`, String.raw`\(y=5x-3\)`, String.raw`\(y=-5x-3\)`, String.raw`\(y=-5x+3\)`, String.raw`NOTA`], answer: "D",
    solution: String.raw`A circle in the form \((x-h)^2+(y-k)^2=r^2\) has center \((h,k)\). The first equation has \(y+2=y-(-2)\), giving center \((1,-2)\). The second has \(x^2=(x-0)^2\), giving \((0,3)\).
The slope between the centers is \((-2-3)/(1-0)=-5\). The second center is already on the \(y\)-axis, so the intercept is \(3\). The required line is \(\boxed{y=-5x+3}\), which also gives \(y=-2\) at \(x=1\).`,
  },
  {
    id: 30594, number: 594, division: "Theta", topic: "Conic Sections", difficulty: 2, methods: ["Reflection"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 26},
    question: String.raw`The ellipse E is obtained by reflecting the ellipse \(x^2/25+y^2/169=1\) across \(y=x\). Find the coordinates of the foci of E.`,
    choices: [String.raw`\((12,0),(-12,0)\)`, String.raw`\((0,12),(0,-12)\)`, String.raw`\((0,\sqrt{194}),(0,-\sqrt{194})\)`, String.raw`\((\sqrt{194},0),(-\sqrt{194},0)\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The larger denominator, \(169\), lies under \(y^2\), so the original major axis is vertical. The semimajor and semiminor lengths are \(a=13\) and \(b=5\). For an ellipse the distance \(c\) from the center to either focus satisfies \[c^2=a^2-b^2=169-25=144.\] Hence \(c=12\), and the original foci are \((0,12)\) and \((0,-12)\). Reflection across \(y=x\) preserves distances and interchanges coordinates, taking the foci to \((12,0)\) and \((-12,0)\).`,
  },
  {
    id: 30595, number: 595, division: "Theta", topic: "Conic Sections", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 27},
    question: String.raw`The line segment between \((−1,−2)\) and \((3,1)\) is the diameter of a circle. Find the equation of the circle.`,
    choices: [String.raw`\((x-1)^2+(y+1/2)^2=(5/2)^2\)`, String.raw`\((x+1)^2+(y+1/2)^2=(5/2)^2\)`, String.raw`\((x-1)^2+(y-1/2)^2=(5/2)^2\)`, String.raw`\((x-1)^2+(y+1/2)^2=5^2\)`, String.raw`NOTA`], answer: "A",
    solution: String.raw`The diameter passes through the center, which is halfway between its endpoints. Averaging the coordinates gives \((-1+3)/2=1\) and \((-2+1)/2=-1/2\). The horizontal and vertical changes between the endpoints are \(4\) and \(3\), so the diameter is \(\sqrt{4^2+3^2}=5\).
The radius is half of that, \(5/2\). Set the squared distance from \((x,y)\) to the midpoint equal to the squared radius. This gives \[(x-1)^2+(y+1/2)^2=(5/2)^2,\] the equation in A.`,
  },
  {
    id: 30596, number: 596, division: "Theta", topic: "Algebra", difficulty: 1, methods: [],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 28},
    question: String.raw`The BLT sandwiches at NSU cost five for $42. A group of 7 students wants to buy a BLT sandwich for each person. At the same price per sandwich, how much do they need to pay?`,
    choices: [String.raw`$16.80`, String.raw`$59.20`, String.raw`$67.40`, String.raw`$58.80`, String.raw`NOTA`], answer: "D",
    solution: String.raw`The price of \(42\) dollars covers five sandwiches. Dividing by five gives a unit price of \(42/5=8.40\) dollars per sandwich. Seven students need seven sandwiches, so the total cost is \(7(8.40)=58.80\) dollars.
As a check, the two sandwiches beyond the first five cost \(2(8.40)=16.80\) dollars. Adding that to the original \(42\) dollars gives \(58.80\) dollars, choice D.`,
  },
  {
    id: 30597, number: 597, division: "Theta", topic: "Quadratics", difficulty: 2, methods: ["Discriminant Test"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 29},
    question: String.raw`Find the minimum integer \(b\) such that \(-2x^2+bx-5=0\) has no real solution.`,
    choices: [String.raw`−10`, String.raw`−6`, String.raw`0`, String.raw`8`, String.raw`NOTA`], answer: "B",
    solution: String.raw`A quadratic has no real solution when its discriminant is strictly negative. Here \(a=-2\) and \(c=-5\), so their product is positive. We need \[b^2-4(-2)(-5)=b^2-40<0.\] Thus \(|b|<\sqrt{40}\). Since \(6^2=36<40<49=7^2\), the allowed integers run from \(-6\) through \(6\). We want the least one, \(\boxed{-6}\). In particular, \(-7\) would make the discriminant positive.`,
  },
  {
    id: 30598, number: 598, division: "Theta", topic: "Logs and Exponents", difficulty: 2, methods: ["Change of Base"],
    source: {"competition": "2025 March NSU Statewide", "event": "Algebra 2 Individual", "questionNumber": 30},
    question: String.raw`If \(\log_a 10=\log_b 100\), which relation must always hold between \(a\) and \(b\), given \(a,b>0\) and \(a,b\ne1\)?`,
    choices: [String.raw`\(b=2a\)`, String.raw`\(b=10a\)`, String.raw`\(b=a^2\)`, String.raw`\(b=\sqrt a\)`, String.raw`NOTA`], answer: "C",
    solution: String.raw`Write the two logarithms in the same base. Since \(100=10^2\), the equality becomes \[\frac{\ln10}{\ln a}=\frac{2\ln10}{\ln b}.\] The base restrictions ensure that neither denominator is zero. Cancel the common nonzero factor \(\ln10\) and cross-multiply to obtain \(\ln b=2\ln a=\ln(a^2)\). The logarithm is one-to-one on positive numbers, so \(\boxed{b=a^2}\).`,
  },
  // King #23 was withdrawn. Keep the previously assigned numbers for #24 onward.
  {
    id: 30599, number: 599, division: "Theta", topic: "Rate of Change", difficulty: 1, methods: [],
    source: { competition: "2025 February King Statewide", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`The function \(k\) is linear. For a fixed real number \(a\), \(k(a)=1\) and \(k(a+4)=-7\). What is \(k(a+10)\)?`,
    choices: [String.raw`\(-20\)`, String.raw`\(-19\)`, String.raw`\(-13\)`, String.raw`\(-10\)`, "NOTA"], answer: "B",
    solution: String.raw`The points \((a,1)\) and \((a+4,-7)\) lie on the same line. Its slope is
\[m=\frac{-7-1}{(a+4)-a}=\frac{-8}{4}=-2.\]
The output decreases by \(2\) for every unit increase in the input. From \(a\) to \(a+10\) the input increases by \(10\), so the output changes by \(-20\). Starting at \(k(a)=1\) gives
\[k(a+10)=1+10(-2)=\boxed{-19}.\]
The second given value provides an independent check. From input \(a+4\) to \(a+10\) there are six more unit steps, each lowering the output by two. This gives \(-7-6(2)=-19\) without needing to find \(a\).`,
  },
  // 2024 January BC / AHS-PB Statewide Invitational — Algebra 2 Individual
  {
    id: 30600,
    number: 600,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`Find the sum of the digits of the decimal form of \(2^{2029}\cdot5^{2024}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(2\)`, String.raw`\(5\)`, String.raw`\(6\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Multiplication by ten shifts every decimal digit one place to the left and appends a zero to a whole number. Appending any number of zeros leaves the digit sum unchanged. Since \(10=2\cdot5\), first separate out as many tens as possible.
Pair each factor of \(5\) with a factor of \(2\). There are \(2024\) such pairs and \(2029-2024=5\) factors of \(2\) left over. Thus \(2^{2029}\cdot5^{2024}=10^{2024}\cdot2^5=32\cdot10^{2024}\), which is \(32\) followed by \(2024\) zeros. The digit sum is \(3+2=5\).`,
  },
  {
    id: 30601,
    number: 601,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Let \(f(x)=4\cdot8^{x+1}\). Find the value of \(k\) so that \(f(2k)=\frac12\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Rewrite everything with base \(2\). We have \(f(2k)=2^2\cdot2^{3(2k+1)}=2^{6k+5}\). To be equal to \(1/2=2^{-1}\), the exponent must be \(-1\). So \(6k+5=-1\), giving \(6k=-6\) and \(k=-1\).
Check the input carefully. When \(k=-1\) the function receives \(2k=-2\), so the exponent on \(8\) is \(-2+1=-1\). This gives \(4\cdot8^{-1}=4/8=1/2\) as required.`,
  },
  {
    id: 30602,
    number: 602,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`Solve \(2+\log_3(x)=\log_3(x+1)\) over the real numbers.`,
    choices: [String.raw`\(\frac1{16}\)`, String.raw`\(\frac18\)`, String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Both logarithms require \(x>0\). Subtracting gives \(2=\log_3(x+1)-\log_3(x)=\log_3((x+1)/x)\). Convert to exponential form to get \((x+1)/x=3^2=9\). Thus \(x+1=9x\), so \(x=1/8\), which is positive.
Another way to see the ratio is to write \(2=\log_3 9\). Then the entire left side becomes \(\log_3(9x)\). Equality of the logarithms requires \(9x=x+1\), giving the same unique solution.`,
  },
  {
    id: 30603,
    number: 603,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`A parabola has vertex \((-6,2)\) and two \(x\)-intercepts, one positive and one negative. If the equation of the parabola is \(y=ax^2+bx+c\), then which of the coefficients (\(a\), \(b\), and \(c\)) are negative?`,
    choices: [String.raw`\(a\) only`, String.raw`\(a,b\) only`, String.raw`\(b,c\) only`, String.raw`\(a,b,c\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The vertex lies above the axis, so the parabola must open downward to have two intercepts. Write \(y=a(x+6)^2+2\) with \(a<0\). Expanding gives \(b=12a<0\). Since the intercepts have opposite signs, \(x=0\) lies strictly between them, where the graph is above the axis. Thus \(c>0\). Only \(a\) and \(b\) are negative.
There is also an algebraic check for the sign of \(c\). The product of the two roots is \(c/a\). Opposite signs make this product negative, and since \(a\) is negative, \(c\) must be positive.`,
  },
  {
    id: 30604,
    number: 604,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`The graph of \(L_1\) is a line with \(x\)-intercept \(4\) and \(y\)-intercept \(3\). The line \(L_2\) has a graph perpendicular to \(L_1\) and contains the point \((6,2)\). Find the \(x\)-coordinate of the point of intersection of \(L_1\) and \(L_2\).`,
    choices: [String.raw`\(\frac{102}{25}\)`, String.raw`\(\frac{72}{25}\)`, String.raw`\(\frac{22}5\)`, String.raw`\(\frac{108}{25}\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The intercepts give the points \((4,0)\) and \((0,3)\). From the second point to the first, a run of four lowers the line by three. A direction perpendicular to that has a run of three and a rise of four, giving the second line's slope.
Using intercept form, \(L_1\) has equation \(x/4+y/3=1\), or \(3x+4y=12\), and slope \(-3/4\). The perpendicular slope is \(4/3\), so \(L_2\) satisfies \(y-2=\frac43(x-6)\), or \(4x-3y=18\). Multiply the first equation by \(3\) and the second by \(4\) and add. The \(y\) terms cancel, leaving \(25x=36+72=108\). Thus \(x=108/25\).`,
  },
  {
    id: 30605,
    number: 605,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 2,
    methods: ["Absolute Value"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`Solve \(2+|4-x|<x\) over the real numbers. Answers are in interval form.`,
    choices: [String.raw`\((-3,3)\)`, String.raw`\((-3,4)\)`, String.raw`\((4,\infty)\)`, String.raw`\((3,\infty)\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The sign of \(4-x\) changes at \(4\), which determines when to use each form of the absolute value. Solve the inequality within each region and keep only values that also satisfy the condition defining that region.
For \(x\le4\), we have \(2+4-x<x\), so \(6<2x\) or \(x>3\). That gives \((3,4]\). For \(x>4\), the inequality becomes \(2+x-4<x\), or \(-2<0\), true throughout this case. Combining the intervals gives \((3,\infty)\). At \(3\) there is equality, so the endpoint is excluded.`,
  },
  {
    id: 30606,
    number: 606,
    division: "Theta",
    topic: "Number Theory",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`A two-digit number \(x\) has the value of \(y\) when its digits are reversed and \(x>y\). If \((x+y)\) is a perfect square integer, which of the following could be \(x\)?`,
    choices: [String.raw`\(99\)`, String.raw`\(96\)`, String.raw`\(92\)`, String.raw`\(63\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Let \(x=10a+b\) and \(y=10b+a\). Their sum is \(11(a+b)\). A square divisible by the prime \(11\) must contain at least two factors of \(11\), so \(a+b\) must be a multiple of \(11\). Since \(1\le a+b\le18\), only \(11\) works. Among the choices, only \(92\) has this digit sum, and \(92>29\) with \(92+29=121=11^2\).
In prime factor form every exponent in a perfect square is even. The explicit factor \(11\) supplies one copy and the digit sum must supply at least one more. Also \(x-y=9(a-b)\), so the larger digit must be the tens digit in \(x\).`,
  },
  {
    id: 30607,
    number: 607,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`For \((x,y)\) the real solution to the system of equations \(2^{x+y}=16\) and \(2^{x-y}=\frac18\), evaluate \(9^x\cdot4^y\).`,
    choices: [String.raw`\(384\)`, String.raw`\(18\sqrt2\)`, String.raw`\(16\sqrt2\)`, String.raw`\(49.5\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Since \(16=2^4\) and \(1/8=2^{-3}\), the exponents satisfy \(x+y=4\) and \(x-y=-3\). Add to get \(2x=1\), so \(x=1/2\) and \(y=4-1/2=7/2\). Therefore \(9^x\cdot4^y=3\cdot2^7=384\).
We can evaluate the final product without approximating fractional powers. The first factor is \(\sqrt9=3\) and the second is \((\sqrt4)^7=2^7=128\). Their product is \(3\cdot128=384\).`,
  },
  {
    id: 30608,
    number: 608,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 2,
    methods: ["Discriminant Test"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`The discriminant of \(4x^2-x\sqrt2+1\) is twice the discriminant of \(2x^2+kx+k^2\). Give the positive value of \(k\).`,
    choices: [String.raw`\(14\)`, String.raw`\(7\)`, String.raw`\(\sqrt7\)`, String.raw`\(1\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Keep the direction of “twice” clear by writing \(D_1=2D_2\) before substituting any coefficients. In the first quadratic the entire coefficient \(-\sqrt2\) gets squared. In the second, the constant term is already \(k^2\), so the two terms in its discriminant both contain \(k^2\).
For \(ax^2+bx+c\) the discriminant is \(b^2-4ac\). The first discriminant is \((-\sqrt2)^2-4(4)(1)=-14\). The second is \(k^2-4(2)k^2=-7k^2\). Consequently \(-14=2(-7k^2)\), giving \(k^2=1\). The positive root is \(1\).`,
  },
  {
    id: 30609,
    number: 609,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`Consider the system \(y\ge3x+6\), \(2x+3y>k\), where \(k\) is a positive real constant. Which of the following points cannot be in its solution set for any positive value of \(k\)?`,
    choices: [String.raw`\((0,-k)\)`, String.raw`\((0,3k)\)`, String.raw`\((1,k)\)`, String.raw`\((-1,4k)\)`, "NOTA"],
    answer: "A",
    solution: String.raw`To rule out a point we need a contradiction for every positive \(k\). For a point that can occur, just one successful value suffices. Start with the first inequality because its boundary is fixed, and look at what it requires when \(x=0\).
At \((0,-k)\) the first inequality requires \(-k\ge6\), impossible for \(k>0\). To check the other choices, use \(k=10\). The points \((0,30),(1,10),(-1,40)\) satisfy the respective lower bounds \(6,9,3\) on \(y\), and \(2x+3y\) equals \(90,32,118\), all greater than \(10\). The diagram shows this example. The solid boundary is included and the dashed one is excluded.
[[solution-diagram:theta-2024-bc-10]]`,
  },
  {
    id: 30610,
    number: 610,
    division: "Theta",
    topic: "Inverse Functions",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`\(f(x)=4\sqrt{x-1}+2\). Find the real value of \(x\) for which \(f^{-1}(x+1)=4\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(1+4\sqrt3\)`, String.raw`\(7\)`, String.raw`\(9\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The square-root function is strictly increasing on \([1,\infty)\), so \(f\) has an inverse on its range. Applying \(f\) to both sides gives \(x+1=f(4)=4\sqrt{4-1}+2=4\sqrt3+2\). Subtract \(1\) to get \(x=1+4\sqrt3\). The input \(x+1\) is indeed at least \(2\).
To check using the inverse explicitly, solve \(u=4\sqrt{t-1}+2\) for \(t\). For \(u\ge2\) this gives \(t=1+((u-2)/4)^2\). At \(u=x+1=2+4\sqrt3\) the expression becomes \(1+(\sqrt3)^2=4\).`,
  },
  {
    id: 30611,
    number: 611,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: ["Vieta's Formulas"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`The graph of \(y=x^3+bx^2+cx+d\) has two distinct real zeros. There is a root of multiplicity \(2\) at \(x=\frac12\) and a root at \(x=8\). Give the value of \(b\).`,
    choices: [String.raw`\(-9\)`, String.raw`\(-8\)`, String.raw`\(4\)`, String.raw`\(33\)`, "NOTA"],
    answer: "A",
    solution: String.raw`A root of multiplicity two contributes two copies of its linear factor. This uses two of the three degrees of the cubic, so the root at \(8\) supplies exactly one more factor. No additional roots or unknown scale factor remain.
The leading coefficient is \(1\), so the polynomial is \((x-\frac12)^2(x-8)=(x^2-x+\frac14)(x-8)\). The quadratic terms come from \(x^2(-8)\) and \((-x)x\), giving \(-9x^2\). Equivalently, \(b\) is minus the sum of the three roots counted with multiplicity. Thus \(b=-9\).`,
  },
  {
    id: 30612,
    number: 612,
    division: "Theta",
    topic: "Number Theory",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`The number \(2024\) can be written as the product of two positive integers, \(x\) and \(y\), whose difference is as small as possible. What is \(|x-y|\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"],
    answer: "B",
    solution: String.raw`To have a small difference, the factors must be near \(\sqrt{2024}\). Notice \(2024=45^2-1=(45-1)(45+1)=44\cdot46\). Since \(44^2<2024<45^2\), the smaller integer factor cannot exceed \(44\), and the larger one must therefore be at least \(46\). The smallest difference is \(46-44=2\).
A difference of zero would make \(2024\) a perfect square. A difference of one would make it a product of consecutive integers, but \(44\cdot45=1980\) is too small and \(45\cdot46=2070\) is too large. This also rules out both smaller differences.`,
  },
  {
    id: 30613,
    number: 613,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 1,
    methods: ["Substitution"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`The system \(S\), defined as \(4x-y=3\) and \(6x+4y=-1\), has solution \((a,b)\). Give the value of \((a+b)\).`,
    choices: [String.raw`\(-\frac32\)`, String.raw`\(-\frac12\)`, String.raw`\(\frac12\)`, String.raw`\(\frac32\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Solve the first equation for \(y\) to get \(y=4x-3\). Substitute in the second to obtain \(6x+4(4x-3)=-1\), or \(22x-12=-1\). Thus \(x=11/22=1/2\) and \(y=4(1/2)-3=-1\). The sum is \(1/2-1=-1/2\).
Check both original equations with \((a,b)=(1/2,-1)\). The first left side is \(2-(-1)=3\) and the second is \(3+4(-1)=-1\). The requested sum therefore uses \(-1\) as the second coordinate.`,
  },
  {
    id: 30614,
    number: 614,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: ["Remainder Theorem"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`When the polynomial \(P(x)=2x^4-x^3-14x^2+cx+d\) is divided by \(2x-1\), the remainder is \(1\). Give the value of \(c+2d\).`,
    choices: [String.raw`\(11\)`, String.raw`\(10\)`, String.raw`\(9\)`, String.raw`\(-5\)`, "NOTA"],
    answer: "C",
    solution: String.raw`There is only one condition on two unknown coefficients, but the requested combination is exactly what evaluation at the divisor's zero supplies. Since \(cx+d\) becomes \(c/2+d\) there, multiplying by two will recover \(c+2d\) without needing either coefficient separately.
Write \(P(x)=(2x-1)Q(x)+1\). At \(x=1/2\) the quotient term vanishes, so \(P(1/2)=1\). The fourth- and third-degree terms cancel, leaving \(-14/4+c/2+d=1\). Multiply by \(2\) to get \(-7+c+2d=2\), hence \(c+2d=9\). You can also see the remainder by long division. Subtract \(x^3(2x-1)\) from \(P(x)\) to leave \(-14x^2+cx+d\). Subtract \(-7x(2x-1)\) to get \((c-7)x+d\). The last quotient term is \((c-7)/2\), so the remainder is \(d+(c-7)/2\). Setting it equal to \(1\) again gives \(c+2d=9\).`,
  },
  {
    id: 30615,
    number: 615,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`An ellipse has equation \(4x^2+y^2=4\). The endpoints of the major axis are at points \((a,b)\) and \((c,d)\). Find the value of \(a^2+b^2+c^2+d^2\).`,
    choices: [String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(2\sqrt2\)`, String.raw`\(8\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Dividing by \(4\) gives \(x^2+y^2/4=1\). The horizontal semiaxis has length \(1\) and the vertical semiaxis has length \(2\), so the major axis has endpoints \((0,2)\) and \((0,-2)\). The requested sum is \(0^2+2^2+0^2+(-2)^2=8\).
We can identify the longer direction directly from \(4x^2+y^2=4\). Setting \(y=0\) gives \(x=\pm1\), while setting \(x=0\) gives \(y=\pm2\). The vertical span is four units and the horizontal span only two.`,
  },
  {
    id: 30616,
    number: 616,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 2,
    methods: ["Completing the Square"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`The function \(f(x)=x^2-4x+P\) has exactly one real root, at \(x=Q\). The graph of \(f\) is lowered \(100\) units so that the new graph has two real roots, at \(x=R\) and \(x=S\). Find \(Q+R+S\).`,
    choices: [String.raw`\(18\)`, String.raw`\(14\)`, String.raw`\(6\)`, String.raw`\(2\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Complete the square to get \(f(x)=(x-2)^2+P-4\). Exactly one real root means the vertex lies on the axis, so \(P=4\) and \(Q=2\). After lowering the graph, the roots satisfy \((x-2)^2=100\). Thus \(x=2\pm10\), giving \(12\) and \(-8\). The sum is \(2+12-8=6\).
Lowering a graph changes its constant term but leaves its axis of symmetry at \(x=2\). Thus \(R\) and \(S\) must have midpoint \(2\) and sum \(4\), regardless of the exact amount lowered. The original repeated root contributes \(Q=2\) once in this sum.`,
  },
  {
    id: 30617,
    number: 617,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 1,
    methods: ["Vieta's Formulas"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`For the equation \(x^2-x=5\), write its two solutions as \(a_1+b_1i\) and \(a_2-b_2i\) with real components. Find the product of the real parts \(a_1\) and \(a_2\).`,
    choices: [String.raw`\(-5\)`, String.raw`\(-4\)`, String.raw`\(\frac14\)`, String.raw`\(21\)`, "NOTA"],
    answer: "A",
    solution: String.raw`A real root can also be written in complex form by setting its imaginary component equal to zero. Before multiplying the real parts, use the discriminant to decide whether those imaginary components actually vanish. Only then can we use the product of the roots directly.
Rewrite as \(x^2-x-5=0\). The discriminant is \(1+20=21>0\), so the roots \((1\pm\sqrt{21})/2\) are both real. Their real parts are the roots themselves. The product is \((1-21)/4=-5\), also the constant term divided by the leading coefficient.`,
  },
  {
    id: 30618,
    number: 618,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`\(f(x)=x\cdot6^x\). If \(f(6)=f(-6)\cdot k\), find the value of \(k\).`,
    choices: [String.raw`\(-6^{12}\)`, String.raw`\(-6^2\)`, String.raw`\(6^2\)`, String.raw`\(6^{12}\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Evaluate at both inputs, keeping the negative sign outside the power. We have \(f(6)=6\cdot6^6=6^7\) and \(f(-6)=-6\cdot6^{-6}=-6^{-5}\). Dividing gives \(k=6^7/(-6^{-5})=-6^{7-(-5)}=-6^{12}\).
For the sign, \(6^x\) is positive at both inputs. The factor \(x\) makes \(f(-6)\) negative and \(f(6)\) positive. Thus the required multiplier is negative, and its magnitude is \(6^6/6^{-6}=6^{12}\) because the outside factors of six cancel.`,
  },
  {
    id: 30619,
    number: 619,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: ["Substitution"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`If \(5^{2x}+5=6\cdot5^x\) for real \(x\), what are all possible values of \(x^2+1\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(0\) or \(1\)`, String.raw`\(1\) or \(2\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The identity \(5^{2x}=(5^x)^2\) turns this into a quadratic in a single expression. Once it is factored, retain only positive values of the new variable, because a real power of five is always positive. Each positive value gives exactly one real exponent.
Let \(a=5^x\). The equation becomes \(a^2-6a+5=0\), or \((a-5)(a-1)=0\). Thus \(5^x=5\) or \(5^x=1\), giving \(x=1\) or \(x=0\). Both satisfy the original equation. The corresponding values of \(x^2+1\) are \(2\) and \(1\).`,
  },
  {
    id: 30620,
    number: 620,
    division: "Theta",
    topic: "Matrices",
    difficulty: 2,
    methods: ["Determinant"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`The solution to the system \(a_1x+b_1y=c_1\) and \(a_2x+b_2y=c_2\) has \(x\)-coordinate given by \[\frac{\begin{vmatrix}2&3\\-12&5\end{vmatrix}}{\begin{vmatrix}4&3\\-1&5\end{vmatrix}}\] when Cramer’s Rule is used. Find the \(y\)-coordinate of the solution.`,
    choices: [String.raw`\(0\)`, String.raw`\(-1\)`, String.raw`\(-2\)`, String.raw`\(-4\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The denominator gives the coefficients, and the first column in the numerator gives the constants. Thus \(4x+3y=2\) and \(-x+5y=-12\). Add the first equation to four times the second. This eliminates \(x\) and leaves \(23y=2-48=-46\). Dividing by \(23\) gives \(y=-2\).
Using Cramer's Rule for \(y\) instead, keep the first coefficient column and replace the second by \((2,-12)\). This gives the numerator \(4(-12)-2(-1)=-46\). The original determinant is \(4(5)-3(-1)=23\), so the ratio is \(-2\).`,
  },
  {
    id: 30621,
    number: 621,
    division: "Theta",
    topic: "Functions",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`For a domain of \(x\ge0\), suppose \[f(x)=\begin{cases}2^x\div\frac12&x<3\\2^x\cdot\frac12&x\ge3.\end{cases}\] Find the value of \(f(0)+f(1)+f(2)+f(3)+f(4)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(2\)`, String.raw`\(15.5\)`, String.raw`\(26\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Decide which rule applies before doing any arithmetic. The strict inequality \(x<3\) stops at \(2\) for the requested integer inputs. The equality sign belongs to the second branch, so the operation changes at \(x=3\) even though the base of the exponential stays the same.
Dividing by \(1/2\) doubles the value. Thus for inputs \(0,1,2\) the first rule gives \(2,4,8\). At \(3\) we switch to multiplying by \(1/2\), so \(f(3)=8/2=4\) and \(f(4)=16/2=8\). Adding gives \(2+4+8+4+8=26\).`,
  },
  {
    id: 30622,
    number: 622,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`For \(c>0\), the points \((c,96)\) and \((5,c)\) lie on a line with slope \(c\). Which of the following is an equation of that line?`,
    choices: [String.raw`\(y=12x-48\)`, String.raw`\(y=8x-56\)`, String.raw`\(y=12x+63\)`, String.raw`\(y=8x+56\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The slope equation gives \((c-96)/(5-c)=c\), where \(c\ne5\) because the slope is finite. Thus \(5c-c^2=c-96\), or \((c-12)(c+8)=0\). Since \(c>0\), use \(c=12\). The line through \((5,12)\) with slope \(12\) is \(y-12=12(x-5)\), or \(y=12x-48\).
Check the two points after solving for \(c\). With \(x=12\) the equation gives \(144-48=96\), and with \(x=5\) it gives \(60-48=12\). These are exactly the required heights, and the coefficient of \(x\) is also \(12\).`,
  },
  {
    id: 30623,
    number: 623,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`Which of the following is equal to \(\dfrac{18^{30}}{36^{15}}\)?`,
    choices: [String.raw`\(3^{30}\)`, String.raw`\(6^{15}\)`, String.raw`\(3^{15}\)`, String.raw`\(6^{12}\)`, "NOTA"],
    answer: "A",
    solution: String.raw`To give numerator and denominator the same exponent, write \(36^{15}=(6^2)^{15}=6^{30}\). With equal exponents, divide the bases and keep that exponent to obtain \(18^{30}/6^{30}=(18/6)^{30}=3^{30}\).
We could instead match the smaller exponent by grouping the numerator in pairs. This gives \((18^2/36)^{15}=(324/36)^{15}=9^{15}\). Replacing \(9\) by \(3^2\) confirms the exponent \(30\) on base \(3\).`,
  },
  {
    id: 30624,
    number: 624,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 3,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`Consider a solution of the equation \(x+\frac1x=\sqrt3\) over the complex numbers. Find the value of \(x^{2024}+\frac1{x^{2024}}\).`,
    choices: [String.raw`\(3^{1012}\)`, String.raw`\(1\)`, String.raw`\(3i\)`, String.raw`\(-1\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The reciprocal makes the cross term especially simple. For any positive integer \(m\), the product \(x^m x^{-m}\) equals one, so squaring \(x^m+x^{-m}\) gives the sum of the doubled powers plus \(2\). Use that identity twice to reach an equation in \(x^4\).
Squaring gives \(x^2+x^{-2}=3-2=1\). Squaring again gives \(x^4+x^{-4}=1-2=-1\). Multiplying by \(x^4\) yields \(x^8+x^4+1=0\). Multiply this by \(x^4-1\) to get \(x^{12}=1\). Since \(2024=12(168)+8\), we have \(x^{2024}=x^8=x^{-4}\). Its reciprocal is \(x^4\), so the sum is \(-1\) for either solution.`,
  },
  {
    id: 30625,
    number: 625,
    division: "Theta",
    topic: "Functions",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`For \(f(x)=\frac1{x+2}-\frac1{x-2}\) and \(g(x)=\sqrt{x-1}\), which interval is the real domain of \(g(f(x))\)?`,
    choices: [String.raw`\((-\infty,-2]\cup[2,\infty)\)`, String.raw`\((-2,-1]\cup[1,2)\)`, String.raw`\((-2,2)\)`, String.raw`\([1,2)\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The outside function accepts inputs at least \(1\), so we need \(f(x)\ge1\). To compare the rational expression with one, put everything over a common denominator and track the signs of its numerator and denominator separately. Multiplying by a denominator of unknown sign could reverse the inequality.
The denominators exclude \(x=\pm2\), and the square root requires \(f(x)-1\ge0\). Combining fractions gives \(f(x)-1=-4/(x^2-4)-1=-x^2/(x^2-4)\). For \(|x|<2\) the denominator is negative and the numerator is nonpositive, so the quotient is nonnegative, including zero at \(x=0\). Outside this interval it is negative. The domain is \((-2,2)\).
[[solution-diagram:theta-2024-bc-26]]`,
  },
  {
    id: 30626,
    number: 626,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`For \(f(x)=-x^3+14x^2-49x\) over the interval \([-10,10]\), for how many integer values of \(x\) is \(f(x)<0\)?`,
    choices: [String.raw`\(15\)`, String.raw`\(14\)`, String.raw`\(10\)`, String.raw`\(9\)`, "NOTA"],
    answer: "D",
    solution: String.raw`All terms contain \(x\). Pull out \(-x\) to leave \(x^2-14x+49\), a perfect square because \(14=2\cdot7\) and \(49=7^2\). That makes the sign easy to read without testing all \(21\) integers in the interval.
Factor \(f(x)=-x(x-7)^2\). Away from \(7\), the square is positive, so the product is negative exactly when \(x>0\). The graph touches the axis at the double root \(7\), where the strict inequality fails. Of the ten positive integers \(1\) through \(10\), all except \(7\) work. That gives \(9\).
[[solution-diagram:theta-2024-bc-27]]`,
  },
  {
    id: 30627,
    number: 627,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`For the equation \(\log_6(\log_2(\log_2(\log_{60}(N))))=2024\), how many distinct prime factors does \(N\) have?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(6\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Undo the logarithms from the outside in. First \(\log_2(\log_2(\log_{60}N))=6^{2024}\), so \(\log_2(\log_{60}N)=2^{6^{2024}}\). Then \(\log_{60}N=2^{2^{6^{2024}}}\). Thus \(N\) is a positive integer power of \(60=2^2\cdot3\cdot5\). Raising to this power changes the exponents only, leaving exactly three distinct primes.
If \(M\) denotes the positive integer exponent on \(60\), then \(N=2^{2M}3^M5^M\). Each exponent is positive, so none of the three primes disappears. We never need to compute the enormous value of \(M\) itself.`,
  },
  {
    id: 30628,
    number: 628,
    division: "Theta",
    topic: "Functions",
    difficulty: 3,
    methods: ["Absolute Value"],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`The graphs of \(y=-|x+a|+b\) and \(y=|x|+c\) intersect at \((6,3)\) and \((-3,0)\). Find the value of \(a+b-c\).`,
    choices: [String.raw`\(9\)`, String.raw`\(6\)`, String.raw`\(3\)`, String.raw`\(0\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The second graph gives \(3=6+c\), so \(c=-3\). The first gives \(b=3+|6+a|=|a-3|\). Thus \(|a-3|-|a+6|=3\). For \(a\le-6\) the difference is \(9\), and for \(a\ge3\) it is \(-9\). In between, \(3-a-(a+6)=3\), so \(a=-3\). Then \(b=|-3-3|=6\), giving \(a+b-c=-3+6+3=6\).
With the resulting values the two equations are \(y=6-|x-3|\) and \(y=|x|-3\). At \(6\) both give \(3\), and at \(-3\) both give \(0\). This also checks the sign of \(a\), since the first vertex is at \(x=-a=3\).`,
  },
  {
    id: 30629,
    number: 629,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January BC / AHS-PB Statewide Invitational", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`Given that \((2-2i)^8=2^p\), find the real value of \(p\).`,
    choices: [String.raw`\(16\)`, String.raw`\(12\)`, String.raw`\(8\)`, String.raw`\(4\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Factor out \(2\) and square \(1-i\) first. Since \((1-i)^2=1-2i+i^2=-2i\), we get \((2-2i)^8=2^8(-2i)^4=2^8\cdot16=2^{12}\). Equal powers of \(2\) have equal real exponents, so \(p=12\).
As a check on the exponent, the magnitude of \(2-2i\) is \(\sqrt{2^2+(-2)^2}=\sqrt8=2^{3/2}\). Its eighth power has magnitude \(2^{12}\). The direct computation confirms that the result is positive real, so it equals its magnitude.`,
  },
  // 2024 January Regional — Algebra 2 Individual
  {
    id: 30630,
    number: 630,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 1 },
    question: "Legosi can buy five egg sandwiches for 600 yen. Assuming all egg sandwiches cost the same amount, how much would it cost him to buy seven egg sandwiches, in yen?",
    choices: [String.raw`\(120\)`, String.raw`\(840\)`, String.raw`\(720\)`, String.raw`\(700\)`, "NOTA"],
    answer: "B",
    solution: String.raw`If \(x\) is the cost of an egg sandwich, the given price corresponds to \(5x=600\), so \(x=600/5=120\) yen. The cost to buy seven egg sandwiches is then \(7(120)=840\) yen.
As a check using the original purchase, seven sandwiches are the original five plus two more. At the same unit price those extra sandwiches cost \(2\cdot120=240\) yen, giving \(600+240=840\) yen altogether.`,
  },
  {
    id: 30631,
    number: 631,
    division: "Theta",
    topic: "Simplification",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Compute \(\left(\sqrt{2\sqrt{3\sqrt5}}\right)^8\).`,
    choices: [String.raw`\(360\)`, String.raw`\(30\)`, String.raw`\(240\)`, String.raw`\(720\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Start at the innermost radical, where \(\sqrt5=5^{1/2}\). Taking the next square root halves that exponent again and also introduces a factor of \(3^{1/2}\). Because all factors are positive we may take the root of each separately.
Each square root multiplies the exponents inside it by \(1/2\). Thus \(2\) is under one root, \(3\) under two, and \(5\) under three. Write \(\sqrt{2\sqrt{3\sqrt5}}=2^{1/2}\cdot3^{1/4}\cdot5^{1/8}\). Raising to the eighth power yields \(2^4\cdot3^2\cdot5=16\cdot9\cdot5=720\).`,
  },
  {
    id: 30632,
    number: 632,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`Find the \(x\)-intercept of the line passing through the points \((6,21)\) and \((9,26)\).`,
    choices: [String.raw`\(-\frac{33}5\)`, String.raw`\(11\)`, String.raw`\(-11\)`, String.raw`\(\frac{33}5\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The slope of the line in question is \((26-21)/(9-6)=5/3\), so plugging in \((6,21)\) gives \(y-21=\frac53(x-6)\), or \(5x-3y=-33\). At the \(x\)-intercept, \(y=0\), so \(5x=-33\) and \(x=-33/5\).
To check the location, the line rises \(5\) units for every \(3\) units to the right. Dropping from height \(21\) to zero therefore requires moving \(21(3/5)=63/5\) units left of \(6\). This puts the crossing at \(6-63/5=-33/5\).`,
  },
  {
    id: 30633,
    number: 633,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 1,
    methods: ["Discriminant Test"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`Find the smallest integer \(c\) such that the equation \(3x^2-8x+c=0\) has no real solutions.`,
    choices: [String.raw`\(22\)`, String.raw`\(6\)`, String.raw`\(16\)`, String.raw`\(17\)`, "NOTA"],
    answer: "B",
    solution: String.raw`In the quadratic formula the quantity under the square root determines whether a real solution is possible. Zero would give a repeated real root, so the inequality must exclude zero. Increasing \(c\) decreases the discriminant, and we want the first integer that takes it below zero.
Taking the discriminant of the quadratic gives \((-8)^2-4(3)c=64-12c\). To have no real solutions, we need this to be negative, so \(12c>64\), or \(c>16/3\). The smallest integer greater than this is \(6\).`,
  },
  {
    id: 30634,
    number: 634,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Compute \(\sqrt{(-2)(-8)}-(\sqrt{-2})(\sqrt{-8})\) using principal square roots.`,
    choices: [String.raw`\(0\)`, String.raw`\(-8\)`, String.raw`\(8\)`, String.raw`\(4\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The first term is equal to \(\sqrt{16}=4\). In the second term both negative radicands contribute a factor of \(i\), giving \((i\sqrt2)(i\sqrt8)=i^2\sqrt{16}=-4\). Thus the desired difference is \(4-(-4)=8\).
The rule \(\sqrt{uv}=\sqrt u\sqrt v\) is safe for nonnegative real radicands. Here \(u\) and \(v\) are both negative. Taking their principal roots separately gives two positive imaginary numbers, whose product is negative, whereas multiplying first gives a positive real radicand.`,
  },
  {
    id: 30635,
    number: 635,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 6 },
    question: "Jack is buying a large number of onions. He can either buy single onions for 100 yen each or packs of three onions for 200 yen a pack. If Jack bought 21 onions for 1600 yen, how many packs of three onions did he buy?",
    choices: [String.raw`\(6\)`, String.raw`\(7\)`, String.raw`\(5\)`, String.raw`\(4\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Let \(x\) and \(y\) denote the number of single onions and three packs Jack bought, respectively. The onion count gives \(x+3y=21\), while the cost gives \(100x+200y=1600\). Substituting \(x=21-3y\) yields \(2100-100y=1600\), so \(y=5\) and \(x=6\). Five packs and six singles give \(15+6=21\) onions.
The total savings give a second way to count packs. Buying all \(21\) individually would cost \(2100\) yen. Every pack replaces three singles costing \(300\) yen with a purchase costing \(200\) yen. The \(500\) yen saved therefore represents \(500/100=5\) packs.`,
  },
  {
    id: 30636,
    number: 636,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 2,
    methods: ["Absolute Value"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Find the number of integers \(n\) satisfying \(|6-|n-5||\le4\).`,
    choices: [String.raw`\(8\)`, String.raw`\(18\)`, String.raw`\(9\)`, String.raw`\(16\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Let \(d=|n-5|\) be the distance from \(n\) to \(5\). The outer absolute value asks how far this distance is from \(6\). Being within four units of six puts \(d\) between \(6-4\) and \(6+4\), with both endpoints allowed.
We want \(-4\le6-|n-5|\le4\), which is equivalent to \(2\le|n-5|\le10\). These correspond to either \(2\le n-5\le10\), giving \(7\le n\le15\), or \(-10\le n-5\le-2\), giving \(-5\le n\le3\). Each interval contains nine integers including both endpoints, for a total of \(18\).`,
  },
  {
    id: 30637,
    number: 637,
    division: "Theta",
    topic: "Functions",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`If a function \(f\) satisfies \(f(x+2)=x^2+x+1\) for all \(x\), compute \(f(5)\).`,
    choices: [String.raw`\(13\)`, String.raw`\(31\)`, String.raw`\(57\)`, String.raw`\(21\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The rule gives the output for a shifted input \(x+2\). To make that input equal to \(5\), solve \(x+2=5\), so \(x=3\). Use this same \(3\) in both terms on the right. This gives \(f(5)=3^2+3+1=9+3+1=13\).
As another way to remove the shift, put \(t=x+2\), so \(x=t-2\). Then \(f(t)=(t-2)^2+(t-2)+1=t^2-3t+3\). Evaluating at \(t=5\) gives \(25-15+3=13\). Substituting \(5\) for \(x\) in the original rule would instead calculate \(f(7)\).`,
  },
  {
    id: 30638,
    number: 638,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`The co-vertices and vertices of the ellipse given by \(4x^2+9y^2=36\) can be connected to form a convex quadrilateral. Find the area of this quadrilateral.`,
    choices: [String.raw`\(24\)`, String.raw`\(13\)`, String.raw`\(12\)`, String.raw`\(6\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Dividing by \(36\) gives \(x^2/9+y^2/4=1\), so our vertices are \((\pm3,0)\) and our co-vertices are \((0,\pm2)\). The quadrilateral is a rhombus with perpendicular diagonals of lengths \(6\) and \(4\). Its area is half the product of those lengths, \(\frac12(6)(4)=12\).
We can see the area formula directly by drawing the coordinate axes inside the quadrilateral. They form four congruent right triangles with legs \(3\) and \(2\). Each has area \(3\cdot2/2=3\), so together they have area \(12\).`,
  },
  {
    id: 30639,
    number: 639,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 3,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`Find the real domain of the function \(f(x)=\sqrt{\log_4(\log_2(x-4)+\log_2(x-5))}\).`,
    choices: [String.raw`\((6,\infty)\)`, String.raw`\([6,\infty)\)`, String.raw`\((-\infty,3)\cup(6,\infty)\)`, String.raw`\((-\infty,3]\cup[6,\infty)\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The two inner logarithms require \(x>5\). The square root requires the outer logarithm to be nonnegative. Since \(4>1\), its argument must therefore be at least \(1\). Combining the inner logs gives \(\log_2((x-4)(x-5))\ge1\), so \((x-4)(x-5)\ge2\). This simplifies to \((x-6)(x-3)\ge0\), giving \(x\le3\) or \(x\ge6\). Intersect with \(x>5\) to obtain \([6,\infty)\). The endpoint gives \(\sqrt0\).
At \(x=6\) the inner arguments are \(2\) and \(1\). The inner logarithms give \(1+0=1\), the outer logarithm gives \(\log_4 1=0\), and the square root is defined. At \(x=3\), both inner arguments are negative even though their product is positive.`,
  },
  {
    id: 30640,
    number: 640,
    division: "Theta",
    topic: "Polynomial Equations",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`Find the sum of the solutions to the equation \(2x+\frac9{x-3}=\frac{x^2}{x-3}-2\).`,
    choices: [String.raw`\(1\)`, String.raw`\(4\)`, String.raw`\(-4\)`, String.raw`\(-2\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The denominator requires \(x\ne3\). Multiply by \(x-3\) to get \(2x(x-3)+9=x^2-2(x-3)\). Collecting terms gives \(x^2-4x+3=0\), or \((x-1)(x-3)=0\). The candidate \(3\) is excluded, leaving \(1\) as the only solution and thus the sum.
Alternatively, put the two fractions together on the right. Then \(2x+2=(x^2-9)/(x-3)\). For allowed inputs the right side reduces to \(x+3\), so \(2x+2=x+3\) gives \(x=1\) directly.`,
  },
  {
    id: 30641,
    number: 641,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 1,
    methods: ["Asymptotes"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`Find the product of the slopes of the asymptotes of the hyperbola given by \(16x^2-9y^2=144\).`,
    choices: [String.raw`\(-\frac{256}{81}\)`, String.raw`\(-\frac9{16}\)`, String.raw`\(-\frac{81}{256}\)`, String.raw`\(-\frac{16}9\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Dividing through by \(144\) gives \(x^2/3^2-y^2/4^2=1\). Set the right side to zero to obtain the asymptotes \(y=\pm\frac43x\). The product of their slopes is \((4/3)(-4/3)=-16/9\).
To see the two slopes without dividing by \(144\), factor the left as \((4x-3y)(4x+3y)\). Their product stays fixed at \(144\), so as one factor grows without bound in magnitude, the other approaches zero. The lines where these factors vanish are the asymptotes.`,
  },
  {
    id: 30642,
    number: 642,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 2,
    methods: ["Asymptotes"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`The graph of \(f(x)=\frac{x^3}{x-1}\) has a parabolic asymptote. That is, there exists some quadratic \(q(x)\) such that \(|f(x)-q(x)|\) grows arbitrarily close to \(0\) as \(|x|\) grows large. Compute \(q(2)\).`,
    choices: [String.raw`\(5\)`, String.raw`\(4\)`, String.raw`\(7\)`, String.raw`\(3\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Polynomial long division gives \(x^3=(x-1)(x^2+x+1)+1\). Thus \(f(x)=x^2+x+1+1/(x-1)\). The last term tends to zero as \(|x|\) grows large, so \(q(x)=x^2+x+1\). Plugging in \(2\) yields \(4+2+1=7\).
The question asks for the quadratic's value. At \(x=2\) the remainder term is still \(1/(2-1)=1\), so \(f(2)=8\) is one unit above \(q(2)\). The difference only has to tend to zero far from the origin.`,
  },
  {
    id: 30643,
    number: 643,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: ["Change of Base"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`Compute \((\log_{\sqrt7}(4\sqrt2))(\log_{3\sqrt3}49)(\log_8\frac{\sqrt3}{9})\).`,
    choices: [String.raw`\(-\frac{25}9\)`, String.raw`\(-\frac9{25}\)`, String.raw`\(-\frac3{10}\)`, String.raw`\(-\frac{10}3\)`, "NOTA"],
    answer: "D",
    solution: String.raw`A useful form of change of base is \(\log_{a^u}(b^v)=\frac{v\ln b}{u\ln a}\). For instance, \(4\sqrt2=2^{2+1/2}\) while \(\sqrt7=7^{1/2}\). The ratio of those exponents accounts for the factor of five in the first logarithm.
Rewrite the arguments as \(2^{5/2},7^2,3^{-3/2}\) and the bases as \(7^{1/2},3^{3/2},2^3\). Change of base gives \[\frac{5\ln2}{\ln7}\cdot\frac{4\ln7}{3\ln3}\cdot\frac{-\ln3}{2\ln2}.\] Each logarithm cancels with a matching factor, leaving \(5\cdot(4/3)\cdot(-1/2)=-10/3\).`,
  },
  {
    id: 30644,
    number: 644,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`A power function of the form \(f(x)=x^b\) for some real number \(b\) satisfies \(f(f(x))=x^2(f(x))^4\) for all positive real \(x\). If the largest possible value of \(b\) can be expressed as \(p+\sqrt q\) for integers \(p,q\), find \(p+q\).`,
    choices: [String.raw`\(8\)`, String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(10\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Composition and taking the fourth power affect the exponent differently. Feeding \(x^b\) back into the function raises that entire expression to \(b\), giving the exponent \(b^2\). Raising it to the fourth power gives exponent \(4b\), to which multiplication by \(x^2\) adds two.
Plugging in \(x^b\) yields \((x^b)^b=x^2x^{4b}\), so \(x^{b^2}=x^{2+4b}\). Since this holds for every positive \(x\), in particular for \(x=2\), the exponents agree. Completing the square in \(b^2-4b-2=0\) gives \((b-2)^2=6\). Both exponents work on this domain. The larger is \(2+\sqrt6\), giving \(2+6=8\).`,
  },
  {
    id: 30645,
    number: 645,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`A quadratic polynomial \(f\) satisfies \(f(0)=4\), \(f(3)=-2\), and \(f(5)=-2\). Find the sum of the roots of \(f\).`,
    choices: [String.raw`\(6\)`, String.raw`\(8\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Since \(f(3)=f(5)\), the parabola is symmetric about the midpoint \(x=(3+5)/2=4\). The vertex lies below zero because \(f(0)>f(3)\) and \(0\) is farther from the axis, so the parabola opens upward. The two roots are symmetric about \(4\) and have the form \(4-s\) and \(4+s\). Their sum is \(8\).
We can also recover the polynomial explicitly. Since \(f(x)+2\) has roots \(3\) and \(5\), write it as \(k(x-3)(x-5)\). At \(0\) this gives \(6=15k\), so \(k=2/5\). Its expansion shows the ratio of the linear to leading coefficient is \(-8\), confirming the root sum.`,
  },
  {
    id: 30646,
    number: 646,
    division: "Theta",
    topic: "Polynomial Equations",
    difficulty: 3,
    methods: ["Rational Root Theorem"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`If the largest root of \(x^4-3x^3-13x^2+x+14\) can be expressed as \(p+\sqrt q\) for integers \(p,q\), find \(p+q\).`,
    choices: [String.raw`\(7\)`, String.raw`\(9\)`, String.raw`\(11\)`, String.raw`\(13\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Because the leading coefficient is one, a rational root must be an integer divisor of \(14\). Each root found removes a linear factor and reduces the degree by one. After two such divisions the quadratic that remains can also reveal irrational roots, so we must compare those with the rational ones.
The only possible rational roots are \(\pm1,\pm2,\pm7,\pm14\). Testing gives a root at \(1\), and dividing by \(x-1\) leaves \(x^3-2x^2-15x-14\). Testing \(-2\) in the cubic gives zero, and dividing by \(x+2\) yields \(x^2-4x-7\). Completing the square gives \((x-2)^2=11\). The largest of \(1,-2,2\pm\sqrt{11}\) is \(2+\sqrt{11}\), giving \(13\).`,
  },
  {
    id: 30647,
    number: 647,
    division: "Theta",
    topic: "Binomial Expansion",
    difficulty: 1,
    methods: ["Binomial Theorem"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`Find the coefficient of the \(x^6\) term in the expansion of \((x^2-1)^7\).`,
    choices: [String.raw`\(35\)`, String.raw`\(7\)`, String.raw`\(-7\)`, String.raw`\(-35\)`, "NOTA"],
    answer: "A",
    solution: String.raw`A term with \(x^6\) uses exactly three copies of \(x^2\) and four copies of \(-1\). The three factors contributing \(x^2\) can be chosen in \(\binom73=35\) ways. Since \((-1)^4=1\), the coefficient is \(35\).
More explicitly, in the product of seven identical binomials the first \(x^2\) can come from any of seven positions, the next from six and the last from five. Dividing by \(3!\) removes the order of those selections, giving \(7\cdot6\cdot5/6=35\) copies of \(x^6\).`,
  },
  {
    id: 30648,
    number: 648,
    division: "Theta",
    topic: "Optimization",
    difficulty: 3,
    methods: ["Completing the Square"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`Find the largest possible value of \(x+2y\) if \(x^2+y^2=4x+6y+7\) for real \(x,y\).`,
    choices: [String.raw`\(16\)`, String.raw`\(18\)`, String.raw`\(12\)`, String.raw`\(13\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Completing squares gives \((x-2)^2+(y-3)^2=20\), a circle centered at \((2,3)\). The largest \(k\) for which \(x+2y=k\) meets the circle occurs at tangency. Its slope is \(-1/2\), so the perpendicular radius has slope \(2\). A radius vector \((t,2t)\) has squared length \(5t^2=20\), giving \(t=\pm2\). The positive choice maximizes the expression at \((4,7)\), giving \(4+2(7)=18\).
To see why the positive direction wins, a point on this diameter has coordinates \((2+t,3+2t)\). Substituting gives \(x+2y=8+5t\), an increasing function of \(t\). At the two endpoints it takes the values \(-2\) and \(18\).`,
  },
  {
    id: 30649,
    number: 649,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Find the unique value of \(x\) such that \(\log_6(x)+\log_6(3x)=2\).`,
    choices: [String.raw`\(3\sqrt2\)`, String.raw`\(3\)`, String.raw`\(1\)`, String.raw`\(2\sqrt3\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Both logarithms require \(x>0\). By properties of logarithms, this becomes \(\log_6(3x^2)=2\), or \(3x^2=36\). Hence \(x=\pm\sqrt{12}=\pm2\sqrt3\). Only the positive value \(2\sqrt3\) is in the domain.
The negative algebraic candidate makes the product \(3x^2\) equal to \(36\) as well, but both original logarithms would have negative arguments. For the positive candidate, the two arguments multiply to \((2\sqrt3)(6\sqrt3)=36=6^2\), giving the required sum.`,
  },
  {
    id: 30650,
    number: 650,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`If \(a,b,c\) satisfy the following system of equations, compute \(a^2+b^2+c^2\). \[\begin{aligned}3a-b+2c&=1\\2a-5b+4c&=1\\a+2b+c&=9\end{aligned}\]`,
    choices: [String.raw`\(38\)`, String.raw`\(45\)`, String.raw`\(42\)`, String.raw`\(35\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The third equation is a convenient starting point because the coefficient of \(a\) is one. Subtract multiples of that row from the first two to eliminate \(a\) without fractions. Afterward, the coefficients \(-1\) and \(2\) on \(c\) can be canceled by doubling the first resulting equation.
Subtracting three times the third equation from the first and twice the third equation from the second cancels the \(a\) terms, giving \(-7b-c=-26\) and \(-9b+2c=-17\). Adding twice the former equation to the latter yields \(-23b=-69\), so \(b=3\). Then \(-21-c=-26\) gives \(c=5\) and \(a=9-6-5=-2\). We can then compute \((-2)^2+3^2+5^2=38\).`,
  },
  {
    id: 30651,
    number: 651,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 3,
    methods: ["Reflection"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`A line of slope \(0\) is reflected over a line of slope \(\frac12\). Find the slope of the line resulting from this reflection.`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac32\)`, String.raw`\(\frac34\)`, String.raw`\(\frac43\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Translating the intersection to the origin preserves slopes, so we may let the lines be \(y=0\) and \(y=\frac12x\). Their intersection \((0,0)\) is fixed by the reflection. For the second point, let's reflect \((1,0)\). The perpendicular through it is \(y=-2x+2\), which meets the mirror at \((4/5,2/5)\). This is the midpoint of \((1,0)\) and its image, so the image is \((8/5-1,4/5)=(3/5,4/5)\). The slope from the origin is \((4/5)/(3/5)=4/3\).
The midpoint calculation uses \(M=(P+P')/2\) coordinate by coordinate, so the image is \(P'=2M-P\). As a check, the segment from \((1,0)\) to \((3/5,4/5)\) has slope \(-2\), perpendicular to the mirror's slope of \(1/2\).`,
  },
  {
    id: 30652,
    number: 652,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: ["Remainder Theorem"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`Find the remainder when \(x^{20}+x^{23}+1\) is divided by \(x^3-x\).`,
    choices: [String.raw`\(x^2-x+1\)`, String.raw`\(x^2+x+1\)`, String.raw`\(x+2\)`, String.raw`\(x\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The remainder takes the form \(R(x)=ax^2+bx+c\) since the divisor has degree \(3\). At the zeros \(-1,0,1\) of \(x^3-x\), the original polynomial and \(R\) have the same values. Substituting gives \(a-b+c=1\), \(c=1\), and \(a+b+c=3\). Thus \(a-b=0\) and \(a+b=2\), so \(a=b=1\) and the desired remainder is \(x^2+x+1\).
Alternatively, the divisor makes \(x^3\) equivalent to \(x\) for remainders. Multiplying this relation by \(x^{k-3}\) reduces \(x^k\) to \(x^{k-2}\) for any \(k\ge3\). Repeated reductions take \(x^{20}\) to \(x^2\) and \(x^{23}\) to \(x\), leaving the constant unchanged.`,
  },
  {
    id: 30653,
    number: 653,
    division: "Theta",
    topic: "Probability",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`An integer \(x\) is chosen uniformly at random such that \(0\le x\le10\). Find the probability that \((x-1)(x-3)^2(x-4)(x-6)^3(x-7)^2(x-9)\) is positive.`,
    choices: [String.raw`\(\frac7{10}\)`, String.raw`\(\frac7{11}\)`, String.raw`\(\frac3{11}\)`, String.raw`\(\frac3{10}\)`, "NOTA"],
    answer: "C",
    solution: String.raw`First separate the zeros, since strict positivity excludes them no matter what the neighboring signs are. Away from a root, an even power is positive on both sides while an odd power keeps the sign of its base. This lets us count signs without multiplying large numbers.
For \(x>9\), all of the factors are positive. A sign change at \(x=r\) occurs only for an odd power of \((x-r)\), so the sign changes at \(1,4,6,9\). The even powers give zeros at \(3\) and \(7\) without changing the sign. Working from right to left, the positive intervals are \((9,\infty)\), \((4,6)\), and \((-\infty,1)\). Only \(10,5,0\) work out of \(11\) equally likely integers, giving a probability of \(3/11\).`,
  },
  {
    id: 30654,
    number: 654,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 3,
    methods: [],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`Varying positive quantities \(a,b,c\) satisfy both of the following relations with fixed constants of proportionality. \(a\) is directly proportional to \(\frac bc\) and \(a\) is inversely proportional to \(\sqrt{bc}\). There exist rational numbers \(p\) and \(q\) such that \(b\) is directly proportional to \((a\sqrt c)^p\) and \(b\) is inversely proportional to \((a/c^2)^q\). Find \(p+q\).`,
    choices: [String.raw`\(\frac{15}2\)`, String.raw`\(-\frac{15}8\)`, String.raw`\(\frac{12}5\)`, String.raw`\(\frac{18}5\)`, "NOTA"],
    answer: "B",
    solution: String.raw`To find \(p\) and \(q\), first express \(a\) and \(c\) as powers of \(b\) times constants. The square of the second relation and the first relation both contain \(1/c\), so their quotient removes \(c\). At the end the overall power of \(b\) on each right side must be one.
The given conditions imply \(a=k_1b/c\) and \(a=k_2/\sqrt{bc}\). Dividing the square of the second equation by the first gives \(a=k_2^2/(k_1b^2)\), so \(a\propto b^{-2}\). Substituting into \(c=k_1b/a\) gives \(c\propto b^3\). Now \(a\sqrt c\propto b^{-2+3/2}=b^{-1/2}\), so \(p=-2\). For the inverse variation, \(b\propto(c^2/a)^q\). Since \(c^2/a\propto b^{6+2}=b^8\), we need \(8q=1\). Adding gives \(p+q=-2+1/8=-15/8\).`,
  },
  {
    id: 30655,
    number: 655,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 3,
    methods: ["Quadratic Formula"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`Find the number of ordered pairs of integers \(a,b\) such that \(1\le a\le10\), \(1\le b\le100\), and the quadratic \(x^2+ax+b\) has two non-real roots with integer imaginary parts.`,
    choices: [String.raw`\(50\)`, String.raw`\(49\)`, String.raw`\(45\)`, String.raw`\(44\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The quadratic formula gives imaginary parts \(\pm\sqrt{4b-a^2}/2\). Write the positive one as an integer \(m\ge1\). Then \(a^2=4(b-m^2)\) is divisible by \(4\), so \(a=2r\) for \(r=1,\ldots,5\). Conversely, each \(b=r^2+m^2\le100\) gives exactly the roots \(-r\pm mi\). For \(r=1,2,3,4\), \(m=1\) through \(9\) all work since \(16+81\le100\), and \(10\) is too big. For \(r=5\), \(m^2\le75\), giving \(8\) choices. The total is \(4(9)+8=44\).
There is no double counting from the signs of the imaginary parts. The positive value of \(m\) uniquely represents both conjugate roots, and for a fixed \(r\) the number \(r^2+m^2\) increases strictly with \(m\). Different \(r\) already give different first coordinates \(a\).`,
  },
  {
    id: 30656,
    number: 656,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 2,
    methods: ["Absolute Value"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`Find the unique value of \(c\) such that the following system of equations has exactly one solution \((x,y)\). \[\begin{aligned}y&=|2x-c|+4\\y&=\frac12x-3\end{aligned}\]`,
    choices: [String.raw`\(14\)`, String.raw`\(4\)`, String.raw`\(28\)`, String.raw`\(2\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The absolute value graph has vertex \((c/2,4)\) and slopes \(-2\) and \(2\). Subtract the line from this graph. The difference decreases with slope \(-5/2\) up to the vertex and then increases with slope \(3/2\), tending to infinity at both ends. Thus it has exactly one zero when its minimum is \(0\). The vertex must lie on the line, so \(4=c/4-3\). This gives \(c=28\).
If the minimum were below zero, the two sloping branches would each cross the line once. Above zero there would be no intersection. With \(c=28\), the minimum occurs at \(x=14\) and both functions give \(4\), so the two branches meet the line at the same point.`,
  },
  {
    id: 30657,
    number: 657,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 3,
    methods: ["Conjugates"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`Let \(f\) be the monic (leading coefficient \(1\)) polynomial of degree \(4\) with rational coefficients such that \(f(1+\sqrt2+\sqrt3)=0\). Compute \(f(-1)\).`,
    choices: [String.raw`\(-15\)`, String.raw`\(-23\)`, String.raw`\(-7\)`, String.raw`\(1\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The shift by one matters twice. Subtracting one from the given root leaves a sum of two square roots, whose square contains only a single radical. Once we have a polynomial in that shifted variable \(u=x-1\), the requested input \(x=-1\) corresponds to \(u=-2\).
Put \(t=\sqrt2+\sqrt3\). Squaring gives \(t^2-5=2\sqrt6\), so \((t^2-5)^2=24\). Thus \(t\) is a zero of \(P(u)=u^4-10u^2+1\). To see why all four degrees are needed, use the fact that any rational factorization of a monic integer polynomial can be taken monic with integer coefficients (Gauss’s lemma). Neither possible integer root, \(1\) or \(-1\), works. Two quadratic factors would have to be \((u^2+au+b)(u^2-au+b)\), since the cubic term vanishes and the integer constants multiply to \(1\), so \(b=\pm1\). Matching the quadratic term gives \(2b-a^2=-10\), but neither \(8\) nor \(12\) is a square. Thus \(P\) is irreducible. Since the monic quartic \(f(u+1)\) has \(t\) as a zero, it equals \(P(u)\). Finally, \(f(-1)=P(-2)=16-40+1=-23\).`,
  },
  {
    id: 30658,
    number: 658,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 4,
    methods: ["Reflection"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`The ellipse \(E\) given by \(\frac{x^2}{81}+\frac{y^2}{256}=1\) is reflected over the line \(y=\frac12x\) to get a new ellipse \(E'\). Find the minimum \(y\)-coordinate of any point on \(E'\).`,
    choices: [String.raw`\(-12\)`, String.raw`\(-15\)`, String.raw`\(-\frac{48}5\)`, String.raw`\(-\frac{54}5\)`, "NOTA"],
    answer: "A",
    solution: String.raw`A tilted reflection mixes the original horizontal and vertical coordinates. Instead of finding the full equation of the tilted ellipse, find just the reflected height of a general point. The minimum of that expression over the original ellipse is exactly the height we need.
The foot of the perpendicular from \((x,y)\) to the mirror is \((2s,s)\) because every point on the mirror has that form. The perpendicular direction \((x-2s,y-s)\) has zero dot product with \((2,1)\), giving \(2x+y=5s\). The foot is the midpoint of the original point and its reflection, so the reflected height is \(2s-y=(4x-3y)/5\). Scale the ellipse to a circle by writing \(x=9u\), \(y=16v\), with \(u^2+v^2=1\). Now minimize \((36u-48v)/5\). Since \((3u-4v)^2+(4u+3v)^2=25(u^2+v^2)=25\), we have \(3u-4v\ge-5\). Equality holds at \((u,v)=(-3/5,4/5)\), so the lowest height is \(12(-5)/5=-12\). The original point \((-27/5,64/5)\) reflects to \((7,-12)\). In the diagram the red tangent \(4x-3y=-60\) reflects to the horizontal blue line \(y=-12\).
[[solution-diagram:theta-2024-jan-29]]`,
  },
  {
    id: 30659,
    number: 659,
    division: "Theta",
    topic: "Binomial Expansion",
    difficulty: 3,
    methods: ["Symmetry"],
    source: { competition: "2024 January Regional", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`Find the positive integer equal to \((1+\sqrt2+\sqrt3)^4+(1-\sqrt2+\sqrt3)^4+(1+\sqrt2-\sqrt3)^4+(1-\sqrt2-\sqrt3)^4\).`,
    choices: [String.raw`\(322\)`, String.raw`\(320\)`, String.raw`\(323\)`, String.raw`\(321\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Write \(a=\sqrt2\) and \(b=\sqrt3\). The four fourth powers use all sign choices in \((1\pm a\pm b)^4\). Every term with an odd power of either radical cancels with the term having the opposite sign. For each expansion the surviving terms are \(1+a^4+b^4+6a^2+6b^2+6a^2b^2\), since there are \(\binom42=6\) ways to choose two of the four factors. Substituting \(a^2=2\) and \(b^2=3\) gives \(4(1+4+9+12+18+36)=320\).
For example, the term \(a^2b^2\) comes from choosing two positions for \(a\) and using \(b\) in the other two. Its sign stays positive through all four expansions. A term such as \(a^3b\) switches sign when only the sign of \(a\) is reversed, so the matching contributions sum to zero.`,
  },
  // 2024 February Regional — Algebra 2 Individual
  {
    id: 30660,
    number: 660,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`Ronaldo has a gym membership that costs \(10\) dollars per month and \(3\) dollars with each visit. If Ronaldo’s monthly budget for the gym is \(50\) dollars, what is the maximum number of times he can visit the gym in one month?`,
    choices: [String.raw`\(12\)`, String.raw`\(13\)`, String.raw`\(14\)`, String.raw`\(15\)`, "NOTA"],
    answer: "B",
    solution: String.raw`A monthly fee is paid once even if Ronaldo goes several times. Subtracting it first reserves the part of the budget he cannot spend on visits. Each visit then uses another three dollars from the remaining amount, and any leftover money below three dollars cannot buy another visit.
Let \(x\) be the number of visits in a month. The fixed fee plus the cost of visits must fit the budget, so \(10+3x\le50\). Subtracting \(10\) and dividing by \(3\) gives \(x\le40/3=13\frac13\). Since \(x\) is an integer its maximum value is \(13\). That costs \(49\) dollars, while \(14\) visits would cost \(52\) dollars.`,
  },
  {
    id: 30661,
    number: 661,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Consider the lines with equations \(2x-y=4\), \(2x+y=8\), \(x+2y=-4\), and \(x-2y=-8\). Among these four lines, how many pairs of lines are perpendicular?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Convert to slope-intercept form to get \(y=2x-4\), \(y=-2x+8\), \(y=-\frac12x-2\), and \(y=\frac12x+4\). Perpendicular lines here have opposite reciprocal slopes, so their product must be \(-1\). The slopes \(2\) and \(-1/2\) form one pair, and \(-2\) and \(1/2\) form the other. This gives \(2\) distinct pairs.
For a systematic count, pair the first line only with lines following it, then do the same for the second and third lines. A slope of \(2\) requires \(-1/2\), ruling out both \(-2\) and \(1/2\). Among the remaining slopes only \(-2\) has its required partner later in the list.`,
  },
  {
    id: 30662,
    number: 662,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 1,
    methods: ["Absolute Value"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`A car averages 24 miles per gallon and varies from the average by at most 4 miles per gallon depending on driving in the city or on the highway. Which inequality represents the car’s gas mileage, \(m\), in miles per gallon?`,
    choices: [String.raw`\(\vert m-24\vert\ge4\)`, String.raw`\(\vert m+24\vert\le4\)`, String.raw`\(\vert m-24\vert\le4\)`, String.raw`\(\vert m-4\vert\le24\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The extreme gas mileages could be \(24-4=20\) and \(24+4=28\). So we have \(20\le m\le28\). Subtracting the average of \(24\) yields \(-4\le m-24\le4\). The distance from \(m\) to \(24\) is therefore at most \(4\), or \(|m-24|\le4\).
The word “at most” allows equality. For example, \(m=20\) gives a deviation of \(-4\) and \(m=28\) gives a deviation of \(4\). Both have absolute value \(4\), whereas \(m=29\) would be five miles per gallon from the average and fail the inequality.`,
  },
  {
    id: 30663,
    number: 663,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`What is the maximum value of the function \(f(x)=8-2(2x-1)^2\)?`,
    choices: [String.raw`\(8\)`, String.raw`\(6\)`, String.raw`\(4\)`, String.raw`\(0\)`, "NOTA"],
    answer: "A",
    solution: String.raw`To maximize the output, make the quantity subtracted from \(8\) as small as possible. A real square can never be negative. It remains to check whether the expression inside this particular square can actually reach zero.
Since \(2(2x-1)^2\ge0\) for all real \(x\), we have \(8-2(2x-1)^2\le8\). Equality requires \(2x-1=0\), which occurs at \(x=1/2\). Substituting gives \(f(1/2)=8\), so the upper bound is attained.`,
  },
  {
    id: 30664,
    number: 664,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`What is the product of the real solutions to \(2(3x-7)^{2/3}-5=3\)?`,
    choices: [String.raw`\(-25\)`, String.raw`\(-5\)`, String.raw`\(-\frac53\)`, String.raw`\(-\frac13\)`, "NOTA"],
    answer: "C",
    solution: String.raw`For a real base \(u\), interpret \(u^{2/3}\) as \((\sqrt[3]{u})^2\). The cube root allows negative inputs and the square removes their signs. That is why the step that undoes the square must include both signs.
Use inverse operations to isolate \(x\). Start by adding \(5\) and dividing by \(2\) to get \((3x-7)^{2/3}=4\). Cubing both sides gives \((3x-7)^2=64\), so \(3x-7=\pm8\). Isolating \(x\) yields \(x=(7\pm8)/3\), or \(5\) and \(-1/3\). Both work since the real cube roots of \(\pm8\) square to \(4\). The product is \(5(-1/3)=-5/3\).`,
  },
  {
    id: 30665,
    number: 665,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`Variables \(x\) and \(y\) vary inversely and \(y\) and \(z\) vary directly. When \(y=20\), \(x=4\) and \(z=10\). What is the value of \(z\) when \(x=8\)?`,
    choices: [String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(10\)`, String.raw`\(12\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Write \(x=k/y\) and \(y=mz\) for constants \(k\) and \(m\). Using the given information, \(4=k/20\) so \(k=80\), and \(20=m(10)\) so \(m=2\). Finally, when \(x=8\), \(y=80/8=10\) and \(z=10/2=5\). Since \(5\) is absent from the choices, select NOTA.
As a proportional check, increasing \(x\) from \(4\) to \(8\) doubles it. To preserve the product \(xy\), the value of \(y\) must halve. Since \(y/z\) is fixed, \(z\) also halves, taking it from \(10\) to \(5\).`,
  },
  {
    id: 30666,
    number: 666,
    division: "Theta",
    topic: "Matrices",
    difficulty: 2,
    methods: ["Determinant"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Let \(A\) be a \(2\) by \(2\) matrix whose determinant is \(4\). Let \(B=8A^{-1}\). What is \(\det(B)\)?`,
    choices: [String.raw`\(\frac1{32}\)`, String.raw`\(\frac14\)`, String.raw`\(2\)`, String.raw`\(16\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Scaling one row of a matrix by \(k\) scales the determinant by \(k\). Since \(A\) is \(2\) by \(2\), multiplying the entire inverse by \(8\) scales its determinant by \(8^2=64\). Also \(\det(A)\det(A^{-1})=\det(I)=1\), so \(\det(A^{-1})=1/4\). Putting this together, \(\det(8A^{-1})=64/4=16\).
We can verify the scale factor directly by multiplying \(A\) and \(B\). Their product is \(8I\), the diagonal matrix with entries \(8,8\), whose determinant is \(64\). Hence \(4\det B=64\), confirming \(\det B=16\).`,
  },
  {
    id: 30667,
    number: 667,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`How many real solutions exist to the equation \(\frac{3p(p+3)-(p+3)}{p+3}=\frac{3p(p+3)+(p+3)}{p+3}\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "Infinitely many", "NOTA"],
    answer: "A",
    solution: String.raw`Both denominators exclude \(p=-3\). Factoring the numerators gives \((3p-1)(p+3)\) and \((3p+1)(p+3)\). For every allowed \(p\) we can cancel \(p+3\), leaving \(3p-1=3p+1\). Subtracting \(3p\) gives the contradiction \(-1=1\), so there are no solutions.
If we clear denominators first, the equation reduces to \(-(p+3)=p+3\), which seems to give \(p=-3\). At that input both original fractions are undefined. This is why the restriction on \(p\) matters even when the common factor disappears.`,
  },
  {
    id: 30668,
    number: 668,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 2,
    methods: ["Discriminant Test"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`What is the positive value of \(a\) so that the quadratic equation \(16(x-1)^2+9=a(x-1)\) has exactly one rational solution?`,
    choices: [String.raw`\(12\)`, String.raw`\(18\)`, String.raw`\(24\)`, String.raw`\(30\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Shifting \(x\) by one preserves rationality. The subtlety is whether the shifted equation might have two different roots with only one rational. The constant and leading coefficients fix their product regardless of the value of \(a\), letting us rule that case out.
Let \(u=x-1\). The equation becomes \(16u^2-au+9=0\). If one root is rational, it is nonzero and the other must also be rational because their product is \(9/16\). Thus exactly one distinct rational solution requires a double root. Set the discriminant \(a^2-4(16)(9)=0\), giving \(a=\pm24\). For the positive choice \(24\), the equation is \((4u-3)^2=0\), so the unique solution is \(x=7/4\).`,
  },
  {
    id: 30669,
    number: 669,
    division: "Theta",
    topic: "Functions",
    difficulty: 2,
    methods: ["Absolute Value"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`Let \(f(x)=|x|\). How many solutions are there to the equation \(f(x-4)+2=f(x+4)-2\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The equation involves distances from \(x\) to \(-4\) and to \(4\). Outside the segment joining them, both distances change by the same amount as \(x\) moves, so their difference stays constant. Inside the segment, one increases as the other decreases.
Rewrite the equation as \(|x+4|-|x-4|=4\). If \(x<-4\), both expressions inside the absolute values are negative, and the difference is \(-8\). If \(x>4\), both are positive, and the difference is \(8\). For \(-4\le x\le4\) we get \((x+4)-(4-x)=4\), so \(2x=4\). Only \(x=2\) works, and it lies in this interval.`,
  },
  {
    id: 30670,
    number: 670,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`What is the value of \(a+b\) if the system \(\begin{cases}(a+1)x+6y=9\\4x+(b-1)y=6\end{cases}\) has infinitely many solutions?`,
    choices: [String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(15\)`, "NOTA"],
    answer: "B",
    solution: String.raw`To have infinitely many solutions, the two equations must describe the same line, so their coefficients and constants are proportional. By comparing the right-hand sides, the first equation is \(9/6=3/2\) times the second. Thus \(a+1=(3/2)4=6\) and \(6=(3/2)(b-1)\), giving \(a=5\) and \(b=5\). The sum is \(10\).
Substituting the values back gives \(6x+6y=9\) and \(4x+4y=6\). Dividing the first by six and the second by four reduces both to \(x+y=3/2\). Every real choice of \(x\) then gives a solution \(y=3/2-x\).`,
  },
  {
    id: 30671,
    number: 671,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`If \(\log_4(\log_2(\log_2(x)))=\log_2(\log_4 16)\), what is the value of \(\log_{16}x\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Read the nested logarithms in different directions on the two sides. On the right, start with the known number \(16\) and work outward. On the left, once the outer value is known, use \(\log_b u=v\) to recover \(u=b^v\) one layer at a time.
The right-hand side is \(\log_2(\log_4 16)=\log_2 2=1\). Undo the outer logarithm to get \(\log_2(\log_2 x)=4^1=4\). Then \(\log_2 x=2^4=16\), so \(x=2^{16}=(2^4)^4=16^4\). Therefore \(\log_{16}x=4\).`,
  },
  {
    id: 30672,
    number: 672,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`What is the greatest integer \(x\) that satisfies \(\frac16(x-\frac23)-\frac34(x-\frac12)\ge3\)?`,
    choices: [String.raw`\(-7\)`, String.raw`\(-6\)`, String.raw`\(-5\)`, String.raw`\(-4\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Distributing would give denominators \(6,9,4,8\), since \((1/6)(2/3)=1/9\) and \((3/4)(1/2)=3/8\). Their least common multiple is \(72\). It is positive, so clearing the fractions this way preserves the direction of the inequality.
Multiply both sides by \(72\) to obtain \(12(x-2/3)-54(x-1/2)\ge216\). Distributing gives \(12x-8-54x+27\ge216\), or \(-42x\ge197\). Dividing by \(-42\) reverses the inequality, so \(x\le-197/42=-4\frac{29}{42}\). The greatest integer at or below that bound is \(-5\).`,
  },
  {
    id: 30673,
    number: 673,
    division: "Theta",
    topic: "Simplification",
    difficulty: 1,
    methods: ["Difference of Squares"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`If \((2x+y)^2=49\) and \((2x-y)^2=144\), what is the value of \(8xy\)?`,
    choices: [String.raw`\(-160\)`, String.raw`\(-80\)`, String.raw`\(-40\)`, String.raw`\(40\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Subtract the two equations and use a difference of squares. The sum of the bases is \((2x+y)+(2x-y)=4x\) and their difference is \(2y\). Thus \((2x+y)^2-(2x-y)^2=(4x)(2y)=8xy\). Therefore \(8xy=49-144=-95\), which is NOTA.
This subtraction isolates the product because both expanded squares contain the same \(4x^2\) and \(y^2\). Their cross terms are \(4xy\) and \(-4xy\). Subtracting therefore doubles the first cross term without having to decide which square roots to take.`,
  },
  {
    id: 30674,
    number: 674,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`If \(2^n+2^{n+1}+2^{n+2}=28\cdot4^{n+1}\), what is the value of \(2^{n+3}\)?`,
    choices: [String.raw`\(\frac18\)`, String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(2\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Expressing every power in terms of the same base allows us to compare exponents once each side has been reduced to a single power. On the left the exponent increases by one between consecutive terms, so each term is twice its predecessor.
Factor the left side as \(2^n(1+2+4)=7\cdot2^n\). Since \(28=7\cdot4\), the right side is \(7\cdot4^{n+2}\). Cancel \(7\) to get \(2^n=4^{n+2}=2^{2n+4}\). Equating exponents gives \(n=2n+4\), hence \(n=-4\). Thus \(2^{n+3}=2^{-1}=1/2\).`,
  },
  {
    id: 30675,
    number: 675,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`Point \(P(-3,5)\) is on a parabola with a directrix of \(y=-1\). Find the distance from \(P\) to the parabola’s focus.`,
    choices: [String.raw`\(3\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(8\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The directrix is horizontal, so the nearest point on it to \(P\) is \((-3,-1)\). The distance from \(P\) to this point is \(|5-(-1)|=6\). By definition of a parabola, each point on it is equidistant from the directrix and the focus. Thus \(P\) is also a distance of \(6\) from the focus.
To see why the perpendicular distance is the relevant one, any point \((t,-1)\) on the line has squared distance \((t+3)^2+36\) from \(P\). Its minimum is \(36\), reached at \(t=-3\). This determines the distance even though the focus itself is unspecified.`,
  },
  {
    id: 30676,
    number: 676,
    division: "Theta",
    topic: "Inverse Functions",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`If \(f(x)=\frac{2-x}{2+x}\), what is \(f^{-1}(\frac12)\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(-\frac12\)`, String.raw`\(\frac23\)`, String.raw`\(\frac32\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The inverse asks which input produces \(1/2\). Set \((2-x)/(2+x)=1/2\), with \(x\ne-2\). Cross-multiply to get \(4-2x=2+x\), so \(3x=2\). The value \(x=2/3\) is in the domain, hence \(f^{-1}(1/2)=2/3\).
Check by applying the original function to the proposed input. We get \(f(2/3)=(4/3)/(8/3)=1/2\). Taking the reciprocal of \(f(1/2)\) would answer a different question, since the inverse function reverses the input and output.`,
  },
  {
    id: 30677,
    number: 677,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`Let \(f(x)=x\sqrt{x\sqrt{x\sqrt{x}}}\). If \(f(2^8)=k\), find \(\log_8 k\).`,
    choices: [String.raw`\(5\)`, String.raw`\(7\)`, String.raw`\(10\)`, String.raw`\(12\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Convert to rational powers from the inside out. First \(\sqrt{x}=x^{1/2}\), then \(\sqrt{x\sqrt x}=x^{(1+1/2)/2}=x^{3/4}\). The outer radical is \(x^{(1+3/4)/2}=x^{7/8}\). Multiplying by \(x\) gives \(f(x)=x^{15/8}\). Then \(k=f(2^8)=2^{15}=(2^3)^5=8^5\), so \(\log_8k=5\).
We can also substitute \(x=256\) immediately. The innermost square root is \(16\), the next is \(\sqrt{256\cdot16}=64\), and the outermost is \(\sqrt{256\cdot64}=128\). The final product is \(256\cdot128=32768=8^5\).`,
  },
  {
    id: 30678,
    number: 678,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`What is the sum of solutions to \(\log_2(x)+\log_2(x-3)=2\)?`,
    choices: [String.raw`\(-5\)`, String.raw`\(1\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Both arguments must be positive, so \(x>3\). Use the product rule to write \(\log_2(x^2-3x)=2\). By definition, \(x^2-3x=4\), or \((x-4)(x+1)=0\). This gives \(x=4\) or \(x=-1\). The latter is extraneous since it violates the domain. Only \(4\) remains, so the sum is \(4\).
At \(x=-1\) the product \(x(x-3)\) is positive because both factors are negative. That makes the combined logarithm defined even though neither original logarithm exists over the reals. By contrast \(x=4\) gives \(\log_2 4+\log_2 1=2+0\).`,
  },
  {
    id: 30679,
    number: 679,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`What is the slope of the line between the two points of intersection of the graphs of equations \((x-1)^2+y^2=4\) and \((x+1)^2+(y+2)^2=4\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(-\frac12\)`, String.raw`\(1\)`, "NOTA"],
    answer: "B",
    solution: String.raw`At an intersection, both left sides equal \(4\), so their difference must vanish. The quadratic terms match, making subtraction a way to obtain the line through the intersection points directly. For example, \((x+1)^2-(x-1)^2=4x\).
Subtract the first equation from the second. The \(x^2\) and \(y^2\) terms cancel, leaving \(4x+4y+4=0\), or \(y=-x-1\). Both intersection points lie on this line. To verify they are distinct, substitute into the first equation to obtain \((x-1)^2+(x+1)^2=4\), so \(x=\pm1\). The points \((1,-2)\) and \((-1,0)\) give slope \((-2-0)/(1+1)=-1\).`,
  },
  {
    id: 30680,
    number: 680,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 1,
    methods: ["Asymptotes"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`Which is an equation of an asymptote of the hyperbola whose equation is \(9x^2-4y^2=1\)?`,
    choices: [String.raw`\(y=\frac23x\)`, String.raw`\(y=-\frac49x\)`, String.raw`\(y=-\frac94x\)`, String.raw`\(y=-\frac32x\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The hyperbola is centered at the origin. Its asymptotes come from setting the quadratic part equal to zero, so \(9x^2-4y^2=0\). Factor to obtain \((3x-2y)(3x+2y)=0\). The two lines are \(y=\pm\frac32x\), of which only \(y=-\frac32x\) is listed.
To see the limiting slopes, divide by \(x^2\) to get \(9-4(y/x)^2=1/x^2\). Far from the origin the right side approaches zero, so the ratio \(y/x\) approaches \(3/2\) or \(-3/2\). The asymptotes pass through the center here.`,
  },
  {
    id: 30681,
    number: 681,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`The equation \(\frac1R=\frac1{R_1}+\frac1{R_2}\) is used in physics when analyzing a circuit. Which of the following represents \(R_1\) in terms of \(R\) and \(R_2\)?`,
    choices: [String.raw`\(R_1=\frac{R R_2}{R_2-R}\)`, String.raw`\(R_1=\frac{R_2-R}{R R_2}\)`, String.raw`\(R_1=\frac{R R_2}{R-R_2}\)`, String.raw`\(R_1=\frac{R_2+R}{R_2-R}\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Multiply by the common denominator \(RR_1R_2\) to get \(R_1R_2=RR_2+RR_1\). Get all the quantities involving \(R_1\) on one side and factor to obtain \(R_1(R_2-R)=RR_2\). The original reciprocals are defined, so \(RR_2\ne0\) and \(R_2-R\) cannot vanish. Dividing gives \(R_1=RR_2/(R_2-R)\).
Another way to isolate the reciprocal is \(\frac1{R_1}=\frac{R_2-R}{RR_2}\). If \(R_2=R\) this would force \(1/R_1=0\), which has no finite solution. Otherwise, taking the reciprocal of the entire fraction gives the required result.`,
  },
  {
    id: 30682,
    number: 682,
    division: "Theta",
    topic: "Algebra",
    difficulty: 2,
    methods: ["Absolute Value"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`Define the operation \(x\mathbin{\blacksquare}y=|x-y|\) for any two real numbers \(x\) and \(y\). Which statements are true for all real \(x,y,z\)? \[\begin{aligned}\text{I. }&x\blacksquare y=y\blacksquare x.\\\text{II. }&(x\blacksquare y)\blacksquare z=x\blacksquare(y\blacksquare z).\\\text{III. }&\text{If }x\blacksquare y=0\text{ then }x=y.\end{aligned}\]`,
    choices: ["I only", "II only", "I and III only", "I, II, and III", "NOTA"],
    answer: "C",
    solution: String.raw`Interpret the operation as distance on a number line. Distance is unchanged when the two points are interchanged, and it vanishes precisely when they coincide. The grouping in II needs its own check, since the inner distance becomes one of the points for the outer operation. One failure disproves a universal statement.
Statement I is true since \(|x-y|=|-(y-x)|=|y-x|\). Statement II is false. As a counterexample, consider \(x=3,y=1,z=4\). The left side is \(||3-1|-4|=|2-4|=2\), while the right side is \(|3-|1-4||=|3-3|=0\). Statement III is also true since \(|x-y|=0\) implies \(x-y=0\), or \(x=y\). Thus only I and III hold.`,
  },
  {
    id: 30683,
    number: 683,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`An ellipse has foci \((-3,3)\) and \((5,3)\) with vertices \((-4,3)\) and \((6,3)\). A rectangle whose sides are parallel to the coordinate axes circumscribes this ellipse. What is the rectangle’s area?`,
    choices: [String.raw`\(32\)`, String.raw`\(45\)`, String.raw`\(60\)`, String.raw`\(72\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The midpoint of the foci is \((1,3)\), the center of the horizontal ellipse. The distance from the center to a focus is \(c=4\) and to a vertex is \(a=5\). Then \(b^2=a^2-c^2=25-16=9\), so \(b=3\). The rectangle spans the entire major and minor axes, giving dimensions \(2a=10\) and \(2b=6\). Its area is \(10(6)=60\).
The actual supporting lines are \(x=1\pm5\) and \(y=3\pm3\). They put the left and right edges at \(-4\) and \(6\), and the bottom and top edges at \(0\) and \(6\). The foci lie inside this rectangle and do not set its width.`,
  },
  {
    id: 30684,
    number: 684,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 3,
    methods: ["Substitution"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`Let \(f(x)=2^x\). What is the sum of all real values of \(x\) satisfying \[f\left(\frac{x^2+2x+1}{x^2-2x+1}\right)+f\left(\frac{3x^2-2x+3}{x^2-2x+1}\right)=80\]?`,
    choices: [String.raw`\(3\)`, String.raw`\(\frac{10}3\)`, String.raw`\(1\)`, String.raw`\(\frac{11}3\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Both function inputs have the same denominator. Subtract the numerators first to see how those inputs are related. A constant difference of two in the exponents would mean a factor of \(2^2=4\) between the two function values.
The denominator is \((x-1)^2\), so exclude \(1\). Observe that the second numerator exceeds the first by \(2(x-1)^2\). Let \(t=(x^2+2x+1)/(x-1)^2\). The second input is then \(t+2\). Write the original equation as \(2^t+2^{t+2}=80\), or \(5\cdot2^t=80\). Thus \(2^t=16\), giving \(t=4\). Set \((x+1)^2=4(x-1)^2\) and simplify to \(3x^2-10x+3=(3x-1)(x-3)=0\). Both \(3\) and \(1/3\) are allowed. Their sum is \(10/3\).`,
  },
  {
    id: 30685,
    number: 685,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: ["Conjugates"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`If \(x=2-i\) is a root of \(p(x)=x^4-8x^3+23x^2-28x+10\), what is the product of the irrational real roots of \(p(x)\)?`,
    choices: [String.raw`\(-4\)`, String.raw`\(-2\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Since the coefficients are real, the conjugate \(2+i\) is also a root. By the Factor Theorem, \((x-(2-i))(x-(2+i))=(x-2)^2+1=x^2-4x+5\) divides \(p\). Long division gives \(p(x)=(x^2-4x+5)(x^2-4x+2)\). The second factor is \((x-2)^2-2\), whose roots are \(2\pm\sqrt2\). Their product is \((2+\sqrt2)(2-\sqrt2)=4-2=2\), so choose NOTA.
For a shortcut after identifying the two real roots as irrational, the product of all four roots is the constant term \(10\), since the quartic is monic. The conjugate pair contributes \((2-i)(2+i)=5\), leaving \(10/5=2\) for the other pair.`,
  },
  {
    id: 30686,
    number: 686,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`The real domain of the function \(f(x)=\sqrt{x^2-4}+\sqrt{x^2-2x-3}+\sqrt{x^2+x-2}\) can be written as \((-\infty,a]\cup[b,\infty)\). What is \(a+b\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The domain is the intersection of the three individual domains. A negative radicand in even one square root makes the original real expression undefined. For a pair of linear factors with positive leading coefficients, the product is negative exactly between the two distinct roots.
Factor the radicands as \((x+2)(x-2)\), \((x-3)(x+1)\), and \((x+2)(x-1)\). Each product must be nonnegative, so \(x\) must lie outside or at the ends of each pair of roots. The first allows \(x\le-2\) or \(x\ge2\). The second further restricts the right interval to \(x\ge3\). The third allows \(x\le-2\) or \(x\ge1\), so it removes nothing more. Thus \(a+b=-2+3=1\).`,
  },
  {
    id: 30687,
    number: 687,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 2,
    methods: ["Real and Imaginary Parts"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`If \((a-bi)^2=a+bi\) for negative real numbers \(a\) and \(b\), what is \(a^2+b^2\)?`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac34\)`, String.raw`\(1\)`, String.raw`\(\frac54\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Expand to get \(a^2-2abi-b^2=a+bi\). Comparing parts gives \(a^2-b^2=a\) and \(-2ab=b\). Since \(b\) is negative and hence nonzero, dividing by \(b\) gives \(a=-1/2\). Now \(1/4-b^2=-1/2\), so \(b^2=3/4\) and the negative choice is \(b=-\sqrt3/2\). Therefore \(a^2+b^2=1/4+3/4=1\).
There is also a modulus check. Let \(r=|a+bi|=|a-bi|\). Taking absolute values of the equation gives \(r^2=r\). Since both components are negative, \(r\) is nonzero, so \(r=1\) and \(a^2+b^2=r^2=1\).`,
  },
  {
    id: 30688,
    number: 688,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 3,
    methods: ["Conjugates"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`Polynomial \(p\) has leading coefficient \(1\) with integer coefficients. If \(p\) is of least degree such that \(p(\sqrt{2+\sqrt3})=0\), what is \(p(1)\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Eliminating the two radicals gives a polynomial that works, but it could have unnecessary factors. A reducible quartic over the rationals must have a linear factor or split into two quadratics. Testing both possibilities is what establishes the least degree.
Let \(x=\sqrt{2+\sqrt3}\). Squaring twice gives \(x^2-2=\sqrt3\) and \((x^2-2)^2=3\), so \(x\) is a root of \(t^4-4t^2+1\). To check minimality, its only possible rational roots are \(\pm1\), and neither works. A factorization into monic integer quadratics would have the form \((t^2+at+b)(t^2-at+b)\) with \(b=\pm1\) since the constants multiply to \(1\). Then \(2b-a^2=-4\), making \(a^2=6\) or \(2\), impossible for an integer. By Gauss’s lemma this rules out any rational factorization. Thus this quartic is \(p\), and \(p(1)=1-4+1=-2\).`,
  },
  {
    id: 30689,
    number: 689,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 1,
    methods: ["Completing the Square"],
    source: { competition: "2024 February Regional", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`What is the exact distance between the centers of the circles given by the equations \(x^2-2x+y^2+4y=8\) and \(x^2+4x+y^2-2y=20\)?`,
    choices: [String.raw`\(2\sqrt2\)`, String.raw`\(2\sqrt3\)`, String.raw`\(3\sqrt2\)`, String.raw`\(3\sqrt3\)`, "NOTA"],
    answer: "C",
    solution: String.raw`In the standard form \((x-h)^2+(y-k)^2=r^2\), the linear coefficients are \(-2h\) and \(-2k\). This means the center coordinates are the negatives of half those coefficients. The right-hand constant determines the radius once the squares are complete.
Complete the square by adding \(1+4\) to both sides of the first equation and \(4+1\) to both sides of the second. This gives \((x-1)^2+(y+2)^2=13\) and \((x+2)^2+(y-1)^2=25\). The centers are \((1,-2)\) and \((-2,1)\). Their distance is \(\sqrt{(1+2)^2+(-2-1)^2}=\sqrt{18}=3\sqrt2\).`,
  },
  // 2024 February King Statewide — Algebra 2 Individual
  {
    id: 30690,
    number: 690,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`\(4^{2024}+4^{2021}-4^{2022}+4^{2023}=n\cdot16^{1010}\). Find the value of \(n\).`,
    choices: [String.raw`\(308\)`, String.raw`\(154\)`, String.raw`\(180\)`, String.raw`\(4096\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The number \(n\) is the ratio of the sum on the left to \(16^{1010}\). Instead of adding the exponents of separate terms, rewrite that denominator in base \(4\) and divide each term by it separately. The signs between terms stay in their original order.
Write \(16^{1010}=(4^2)^{1010}=4^{2020}\). Every term on the left has this common factor. Dividing through by \(4^{2020}\) subtracts \(2020\) from each exponent, so \(n=4^4+4-4^2+4^3=256+4-16+64=308\).`,
  },
  {
    id: 30691,
    number: 691,
    division: "Theta",
    topic: "Functions",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Messy Jessi and her friends like to play with functions. Jessi always picks a function and Sandra will give her some rules to follow, in order. After Jessi applies the translations and transformations, she must let Sandra know what the new function will be. Today, Sandra tells her to take her function and apply a horizontal stretch by a factor of 3, shift left 4, up 6, then right 9, then down 7. If Jessi starts with the function \(y=\sqrt x\), which of the following is the new equation for the function?`,
    choices: [String.raw`\(y=\sqrt{\frac13(x-5)+1}\)`, String.raw`\(y=\sqrt{\frac13(x-5)}-1\)`, String.raw`\(y=\sqrt{3(x-5)}-1\)`, String.raw`\(y=\sqrt{3(x-5)}+1\)`, "NOTA"],
    answer: "B",
    solution: String.raw`A horizontal stretch by \(3\) replaces \(x\) with \(x/3\), giving \(\sqrt{x/3}\). Moving left \(4\) and up \(6\) gives \(\sqrt{(x+4)/3}+6\). To move that graph right \(9\), replace \(x\) by \(x-9\) everywhere. Finally subtract \(7\). The result is \(y=\sqrt{(x-9+4)/3}+6-7=\sqrt{(x-5)/3}-1\).
To check the stretch, track \((1,1)\) on the original square-root graph. The stretch makes this \((3,1)\). The shifts have net effect \(5\) right and \(1\) down, leaving \((8,0)\). Substituting \(8\) gives \(\sqrt{3/3}-1=0\).`,
  },
  {
    id: 30692,
    number: 692,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 2,
    methods: ["Removable Discontinuity"],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`Sandra has a new game for Jessi. She tells her that a function has a removable discontinuity at the point \((-3,-8)\), a horizontal asymptote at \(y=0\) and a vertical asymptote at \(x=2\). Jessi complains that isn’t enough information, so Sandra off-handedly mentions that there are no real zeros. With that, Jessi knows exactly which of the functions in the following list Sandra is thinking about. Identify Sandra’s function.`,
    choices: [String.raw`\(f(x)=\frac{40x+120}{x^2+x-6}\)`, String.raw`\(f(x)=\frac{200x+1600}{x^2-6x-16}\)`, String.raw`\(f(x)=\frac{-56x-64}{x^2+6x+16}\)`, String.raw`\(f(x)=\frac{80x+240}{x^2+x-6}\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The two excluded inputs have different effects. A common factor can cancel algebraically, leaving a finite height at a missing input. At the vertical asymptote a denominator factor must remain uncanceled. The height of the hole tells us which constant multiplier to use.
A hole at \(-3\) and a vertical asymptote at \(2\) require both \(x+3\) and \(x-2\) in the denominator. Only A and D have \((x+3)(x-2)=x^2+x-6\). After canceling \(x+3\) they have the form \(c/(x-2)\) with \(x=-3\) still excluded. The missing height is \(c/(-3-2)=-8\), so \(c=40\). This gives A, which approaches zero at infinity and never has a zero numerator on its domain.`,
  },
  {
    id: 30693,
    number: 693,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`The distinct points \((3,k)\) and \((k-8,11)\) fall on a line \(A\). The slope of the line normal to \(A\) is \(-k\). Which of the listed values of \(k\), if any, satisfies these conditions and \(k>0\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(2\)`, String.raw`\(1\)`, String.raw`\(-1\)`, "NOTA"],
    answer: "E",
    solution: String.raw`The two points coincide when \(k=11\), so that case is excluded. For every other \(k\), the slope of \(A\) is \((11-k)/(k-8-3)=(11-k)/(k-11)=-1\). The normal therefore has slope \(1\). Setting \(-k=1\) gives \(k=-1\), which violates \(k>0\). There is no positive solution, so choose NOTA.
Geometrically, both points have coordinate sum \(k+3\). For distinct points that fixes their line as \(x+y=k+3\). This explains why varying \(k\) moves the line without changing the direction of its normal.`,
  },
  {
    id: 30694,
    number: 694,
    division: "Theta",
    topic: "Inverse Functions",
    difficulty: 2,
    methods: ["Reflection"],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Jessi is back! This time she has a game of her own. Jessi asks that Sandra reflect a function about the line \(y=x\). Following the reflection, she wants Sandra to give her the new domain and range of the function. For this round of the game, the function is \(f(x)=\frac{2x+5}{x-8}\). If Sandra gets the answer correct, which domain and range did she report?`,
    choices: [String.raw`Domain \((-\infty,2)\cup(2,\infty)\), range \((-\infty,8)\cup(8,\infty)\)`, String.raw`Domain \((-\infty,8)\cup(8,\infty)\), range all reals`, "Domain all reals, range all reals", String.raw`Domain all reals, range \((-\infty,2)\cup(2,\infty)\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Rewrite the function as \(f(x)=2+21/(x-8)\). The denominator excludes \(8\), and the fraction can take any nonzero real value, so the range excludes only \(2\). Reflecting over \(y=x\) interchanges the coordinates of every point. Thus the new domain is every real number except \(2\) and the new range is every real number except \(8\).
Directly solving \(y=(2x+5)/(x-8)\) gives \((y-2)x=8y+5\). The reflected graph consequently has formula \(y=(8x+5)/(x-2)\). At \(x=2\) this is undefined, and setting it equal to \(8\) would imply \(5=-16\).`,
  },
  {
    id: 30695,
    number: 695,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 6 },
    question: String.raw`A function has an equation \(g(x)=x^4-8x^2+16\). For what value of \(k\) does the line \(y=k\) intersect the graph of \(g\) at exactly three distinct points?`,
    choices: [String.raw`\(-2\)`, String.raw`\(0\)`, String.raw`\(2\)`, String.raw`\(16\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Because \(g(-x)=g(x)\), every nonzero input on a given horizontal line comes with a distinct partner. An odd count of intersections therefore requires an intersection at \(x=0\). This points to \(k=g(0)=16\). We still have to verify that exactly one nonzero pair occurs.
Factor to get \(g(x)=(x^2-4)^2\). Negative \(k\) gives no intersections and \(k=0\) gives \(x=\pm2\). For \(k>0\) we have \(x^2=4+\sqrt k\) or \(x^2=4-\sqrt k\). The first gives two points. The second gives exactly one more only when \(4-\sqrt k=0\), so \(k=16\). The three inputs are \(0\) and \(\pm\sqrt8\).
[[solution-diagram:theta-2024-king-6]]`,
  },
  {
    id: 30696,
    number: 696,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Calculate the area of the region contained by the graphs \(y\ge2\), \(x\le10\), \(x\ge8\), and \(y\le-\frac12x+12\).`,
    choices: ["11 square units", "11.5 square units", "12 square units", "12.25 square units", "NOTA"],
    answer: "A",
    solution: String.raw`Sketch a vertical segment from \(y=2\) up to the sloping boundary at each endpoint of the allowed \(x\)-interval. The shorter segment sets the height of a rectangle of width \(2\), and the extra height on the left forms a triangular cap. Together these make a trapezoid.
The left and right sides lie at \(x=8\) and \(x=10\). The top line has heights \(12-8/2=8\) and \(12-10/2=7\) there. Since the bottom is \(y=2\), the parallel sides of the trapezoid have lengths \(8-2=6\) and \(7-2=5\). Their separation is \(10-8=2\), so the area is \(\frac12(6+5)(2)=11\) square units.
[[solution-diagram:theta-2024-king-7]]`,
  },
  {
    id: 30697,
    number: 697,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`How many non-integer roots, including non-real roots, does \(h(x)=x^4-2x^3+2x^2-2x+1\) have?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Substitution gives \(h(1)=1-2+2-2+1=0\), suggesting a factor of \(x-1\). To expose a possible square of that factor, split the middle \(2x^2\) into two copies of \(x^2\). The first three terms and the last three terms now have matching patterns.
Group the terms as \(x^2(x^2-2x+1)+(x^2-2x+1)\). Factoring gives \((x-1)^2(x^2+1)\). The repeated root \(1\) is an integer. The remaining factor vanishes when \(x^2=-1\), giving \(i\) and \(-i\). These are the two non-integer roots. Synthetic division gives the same factorization. Using \(1\) on the coefficient row \(1,-2,2,-2,1\) gives quotient coefficients \(1,-1,1,-1\) and remainder \(0\). Using \(1\) again gives \(1,0,1\) and remainder \(0\), confirming the factor \(x^2+1\) after removing both copies of \(x-1\).`,
  },
  {
    id: 30698,
    number: 698,
    division: "Theta",
    topic: "Geometry",
    difficulty: 2,
    methods: ["Absolute Value"],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`Find the area of the region bounded by the graphs of \(h(x)=-4|x-3|+4\) and \(j(x)=2\).`,
    choices: [String.raw`\(\frac12\) square unit`, "1 square unit", "2 square units", "4 square units", "NOTA"],
    answer: "B",
    solution: String.raw`The absolute value measures horizontal distance from \(x=3\). Moving away from that line by one unit drops the graph by four units on either side, so its two straight branches have the same steepness. Cutting them with a horizontal line forms an isosceles triangle.
The inverted V has vertex \((3,4)\). At an intersection, \(-4|x-3|+4=2\), so \(|x-3|=1/2\). Thus the horizontal base runs from \(x=5/2\) to \(x=7/2\), a length of \(1\). The height from \(y=2\) to the vertex is \(4-2=2\). The triangle has area \(\frac12(1)(2)=1\) square unit.
[[solution-diagram:theta-2024-king-9]]`,
  },
  {
    id: 30699,
    number: 699,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 10 },
    question: "Patch the Wonder Dog is to the rescue! A cat is stuck on an island 36 feet away from Patch and he must swim across some treacherous waters to rescue the scared and wet feline. It takes Patch two minutes to swim with the current and three minutes to swim against the current back to the shore. Assuming the same swimming speed relative to the water both ways, how fast was the current, in feet/minute, that Patch had to battle to complete this heroic act?",
    choices: ["2 feet/minute", "3 feet/minute", "4 feet/minute", "5 feet/minute", "NOTA"],
    answer: "B",
    solution: String.raw`Let \(p\) be Patch’s speed in still water and \(c\) the current’s speed. With the current he travels at \(p+c=36/2=18\) feet per minute. Against it he travels at \(p-c=36/3=12\). Subtracting gives \(2c=18-12=6\), so \(c=3\) feet per minute. The corresponding still-water speed is \(15\).
The difference of the two measured speeds counts the effect of the current twice. With \(p=15\) and \(c=3\), the downstream distance is \(2(15+3)=36\) and the upstream distance is \(3(15-3)=36\), as expected.`,
  },
  {
    id: 30700,
    number: 700,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`Let \(k(x)=-x^3-3x^2-3x-1\). Evaluate \(k(i)-k(-i)\), where \(i=\sqrt{-1}\).`,
    choices: [String.raw`\(4+4i\)`, String.raw`\(-4-4i\)`, String.raw`\(4i\)`, String.raw`\(-4i\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Since \(i^2=-1\) and \(i^3=-i\), we get \(k(i)=i+3-3i-1=2-2i\). The coefficients are real, so replacing \(i\) with \(-i\) conjugates the result, giving \(k(-i)=2+2i\). Subtracting yields \((2-2i)-(2+2i)=-4i\).
Alternatively, in \(k(x)-k(-x)\) the even powers and constants cancel because they have the same value at opposite inputs. The odd terms double, giving \(-2x^3-6x\). Substituting \(i\) produces \(2i-6i=-4i\).`,
  },
  {
    id: 30701,
    number: 701,
    division: "Theta",
    topic: "Number Theory",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`If \(x\) represents the number of positive, integral factors of \(2024\) then find the largest perfect square smaller than \(x\).`,
    choices: [String.raw`\(16\)`, String.raw`\(25\)`, String.raw`\(36\)`, String.raw`\(49\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Divide \(2024\) successively by \(2\) to get \(1012,506,253\). The last number is \(11\cdot23\), where both factors are prime. To count divisors, remember that omitting a prime altogether is a valid exponent choice. Omitting all the primes gives the divisor \(1\).
Factor \(2024=8\cdot253=2^3\cdot11\cdot23\). A divisor can use \(0,1,2,3\) factors of \(2\) and independently either zero or one factor of each of \(11\) and \(23\). Hence \(x=(3+1)(1+1)(1+1)=16\). The square must be strictly smaller than \(16\), so it is \(3^2=9\). That is NOTA.`,
  },
  {
    id: 30702,
    number: 702,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`A parabola \(x=ay^2+by+c\) with \(a\ne0\) has \(b^2-4ac=0\), passes through \(A(\ln\frac35,0)\), and fails the vertical line test. Which direction does the parabola open?`,
    choices: ["Up", "Down", "Right", "Left", "NOTA"],
    answer: "D",
    solution: String.raw`With \(y\) as the input, the sign of \(a\) determines whether \(x\) grows toward the right or decreases toward the left as \(|y|\) becomes large. To determine the sign of \(c\), recall that \(0<3/5<1\) and \(\ln 1=0\).
Setting \(y=0\) gives \(c=\ln(3/5)<0\). The discriminant condition gives \(4ac=b^2\ge0\). Since \(a\) and \(c\) are nonzero, \(ac\) is positive and \(a\) must be negative. Completing the square gives \(x=a(y+b/(2a))^2\) because \(b^2=4ac\). The vertex is on the \(y\)-axis and every other point has negative \(x\), so it opens left.
[[solution-diagram:theta-2024-king-13]]`,
  },
  {
    id: 30703,
    number: 703,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`Let \(\log5=q\), \(\log3=p\) and \(\log2=r\). In terms of \(p,q,r\), express \(\log2025\).`,
    choices: [String.raw`\(p^4+q^2\)`, String.raw`\((pr)^2+q^2\)`, String.raw`\(2q+4p\)`, String.raw`\(2p+2r+4p\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Factor \(2025=45^2=(5\cdot3^2)^2=5^2\cdot3^4\). The product rule turns the product into a sum, and the power rule brings down the exponents. Thus \(\log2025=2\log5+4\log3=2q+4p\).
In particular, the factorization contains two factors of \(5\) and four factors of \(3\), with no factor of \(2\). Thus there is no need for an \(r\) term. A check is \(5^2\cdot3^4=25\cdot81=2025\).`,
  },
  {
    id: 30704,
    number: 704,
    division: "Theta",
    topic: "Simplification",
    difficulty: 1,
    methods: ["Difference of Squares"],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`Given \(f(c,d,g)=\frac{cd-g^2}{g-d}\). Simplify \(f(x,x,y)\), given \(y\ne x\).`,
    choices: [String.raw`\(\frac{x^4y^2-x^2y^2}{x^2y-xy^2}\)`, String.raw`\(\frac{x+y}{y-x}\)`, String.raw`\(-x-y\)`, String.raw`\(x+y\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Substitute \(c=d=x\) and \(g=y\) to get \((x^2-y^2)/(y-x)\). The numerator factors as \((x-y)(x+y)\) and the denominator is \(-(x-y)\). Since \(y\ne x\), cancellation is valid, giving \(-(x+y)=-x-y\).
To check the sign, take \(x=2\) and \(y=3\). The original fraction gives \((4-9)/(3-2)=-5\), which agrees with \(-x-y\). At \(x=y\) the original expression would be \(0/0\), so the restriction remains in force after simplifying.`,
  },
  {
    id: 30705,
    number: 705,
    division: "Theta",
    topic: "Rate of Change",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`The workers at J-Dog Enterprises can’t stand the factory foreman. He supervises them each morning, from 8 am to 10 am, leaves for a meeting from 10 am to 11 am, they call lunch (no work gets done) from 11 am to 12 pm, he takes time from his golf game to actually supervise for a half hour, but disappears from view until closing at 4 pm. The workers’ productivity rates when the foreman is present vs when he is away, when multiplied, equal \(-1\). If the productivity rate when he is present is \(3\) units per hour, what is the average rate of change of the productivity rate, in units per hour squared, from the start of work to just before closing?`,
    choices: [String.raw`\(-\frac18\)`, String.raw`\(\frac16\)`, String.raw`\(\frac58\)`, String.raw`\(\frac34\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Think of a graph whose horizontal coordinate is time and whose vertical coordinate is the instantaneous production rate. The question asks for the slope between the first and last points. The vertical change has units of output per hour, and dividing by hours introduces a second time factor.
Let \(r\) be the productivity rate when the foreman is away. Since \(3r=-1\), we get \(r=-1/3\). At the start he is present, so the rate is \(3\). Just before closing he is away, so it is \(-1/3\). Average rate of change uses the difference of these endpoint rates divided by the elapsed \(8\) hours, including lunch. This gives \((-1/3-3)/8=-5/12\) units per hour squared, which is NOTA. Weighting each rate by hours worked would instead give average output per hour.`,
  },
  {
    id: 30706,
    number: 706,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`A linear parent function is vertically stretched by a factor of three. A particle moves along the line until it reaches the coordinate \((2,6)\), then immediately turns a sharp corner towards the \(x\)-axis at a \(90\) degree angle. At what value of \(x\) would the particle intersect the \(x\)-axis?`,
    choices: [String.raw`\(14\)`, String.raw`\(16\)`, String.raw`\(18\)`, String.raw`\(20\)`, "NOTA"],
    answer: "D",
    solution: String.raw`A step of one to the right along the original stretched line raises the particle by three. Rotating this displacement a quarter turn toward the ground gives a step of three to the right and one down. That explains both the sign and the size of the new slope.
The parent line \(y=x\) stretches to \(y=3x\). The perpendicular through \((2,6)\) has negative reciprocal slope \(-1/3\), so its equation is \(y-6=-(x-2)/3\). On the \(x\)-axis, \(y=0\). Thus \(-6=-(x-2)/3\), giving \(x-2=18\) and \(x=20\).
[[solution-diagram:theta-2024-king-17]]`,
  },
  {
    id: 30707,
    number: 707,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`Two quadratic functions are given as \(f(x)=ax^2+k\) and \(g(x)=bx^2+k\) where \(k>0\) and \(a,b<0\). In terms of \(a\) and \(b\), what is the ratio of the positive zero of \(f(x)\) to the positive zero of \(g(x)\)?`,
    choices: [String.raw`\(\frac{-b}{2a}\)`, String.raw`\(\frac ba\)`, String.raw`\(\frac{a^2}{b^2}\)`, String.raw`\(\frac{\sqrt{-b}}{\sqrt{-a}}\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Set each quadratic equal to zero. The positive solutions are \(x_f=\sqrt{k/(-a)}\) and \(x_g=\sqrt{k/(-b)}\). Both radicands are positive, so the ratio is \(\sqrt{(k/(-a))/(k/(-b))}=\sqrt{(-b)/(-a)}\). Since \(-a\) and \(-b\) are positive, this is \(\sqrt{-b}/\sqrt{-a}\).
A quick way to check the order is to try \(a=-4\), \(b=-1\) and \(k=4\). The roots on the positive side are then \(1\) and \(2\), respectively. Their ratio is \(1/2\), which agrees with \(\sqrt{-b}/\sqrt{-a}\).`,
  },
  {
    id: 30708,
    number: 708,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 3,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 19 },
    question: "Three Algebra II teachers at a school all give different curves on a 20 question assessment. Teacher 1 uses a “square root curve.” The decimal representing the percentage correct is square rooted, then is multiplied by 100. Teacher 2 uses a “gift” curve. The decimal representing the percentage correct is multiplied by 100, then 5 is added on top of the score. Teacher 3 uses a “resetting expectations” curve. The number correct is divided by 17 instead of 20, then multiplied by 100. Without rounding or capping scores, at what smallest number of questions answered correctly does Teacher 1 give a strictly lower score than both other teachers?",
    choices: [String.raw`\(14\)`, String.raw`\(15\)`, String.raw`\(16\)`, String.raw`\(17\)`, "NOTA"],
    answer: "E",
    solution: String.raw`For \(x\) correct, the scores are \(100\sqrt{x/20}\), \(5x+5\), and \(100x/17\). At zero the first and third tie. For \(x>0\), comparing the first and third scores gives \(\sqrt{x/20}<x/17\). Squaring these positive quantities and canceling \(x\) gives \(x>289/20=14.45\). Comparing the first two, divide by \(5\) and square to get \(20x<(x+1)^2\). Moving everything to the right gives \(x^2-18x+1>0\), or \((x-9)^2>80\). Above \(14.45\) this requires \(x>9+\sqrt{80}\). Since \(8^2<80<9^2\), the threshold lies between \(17\) and \(18\). The smallest integer is \(18\), so choose NOTA.
At \(18\) correct the square-root score is \(100\sqrt{0.9}\approx94.87\). The other two scores are \(95\) and \(1800/17\approx105.88\). The strict inequality holds even though rounding the first score to a whole number would obscure the difference.`,
  },
  {
    id: 30709,
    number: 709,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Solve the system for \(x\), where \(a,b,c,d\in\mathbb Z^+\). \[\begin{aligned}ax+by&=c\\bx-dy&=a\end{aligned}\]`,
    choices: [String.raw`\(\frac{cd+ab}{ad+b^2}\)`, String.raw`\(\frac{cd-ab}{ad-b^2}\)`, String.raw`\(\frac{cd+ab}{ad+2b}\)`, String.raw`\(\frac{cd-ab}{ad-2b}\)`, "NOTA"],
    answer: "A",
    solution: String.raw`To eliminate \(y\), its coefficients need equal magnitude and opposite signs. The factors \(b\) and \(-d\) already have opposite signs, so scale each by the magnitude of the other. Apply the multiplier to every term, including the constant on the right.
Multiply the first equation by \(d\) and the second by \(b\). This gives \(adx+bdy=cd\) and \(b^2x-bdy=ab\). Adding cancels the \(y\) terms, leaving \((ad+b^2)x=cd+ab\). Positivity guarantees \(ad+b^2>0\), so dividing gives \(x=(cd+ab)/(ad+b^2)\).`,
  },
  {
    id: 30710,
    number: 710,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: ["Substitution"],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`\(d\) varies jointly with \(\ell\) and \(j\) and inversely with \(m^2\). \(m\) varies directly with \(\ell\) and has the same constant of variation as the first relation. Express \(d\) in terms of only \(j\) and \(m\).`,
    choices: [String.raw`\(\frac mj\)`, String.raw`\(\frac{m^3}j\)`, String.raw`\(\frac jm\)`, String.raw`\(\frac j{m^3}\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Let \(k\) be the common constant of variation. Joint variation puts \(\ell j\) in the numerator and inverse variation puts \(m^2\) in the denominator, so \(d=k\ell j/m^2\). Direct variation gives \(m=k\ell\). Substituting this product yields \(d=mj/m^2=j/m\), since the original relation requires \(m\ne0\).
The use of a shared constant is essential. With two distinct constants \(k_1,k_2\), replacing \(\ell\) by \(m/k_2\) would give \(d=(k_1/k_2)j/m\). Here their ratio is one, so both constants disappear.`,
  },
  {
    id: 30711,
    number: 711,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`Which of the following equations represent a circle with radius \(10\) and center \((4,-2)\)? \[\begin{aligned}\text{I. }&(x-4)^2+(y+2)^2=10\\\text{II. }&(x-4)^2+(y+2)^2=100\\\text{III. }&(x+4)^2+(y+2)^2-90=10\\\text{IV. }&x^2+8x+y^2+4y=-10\end{aligned}\]`,
    choices: ["I, IV", "I, III, IV", "III, IV", "II only", "NOTA"],
    answer: "D",
    solution: String.raw`The expressions inside the squares measure displacements from the center. In particular the vertical displacement is \(y-(-2)=y+2\). Compare each equation after moving any constant outside the squares to the right, where the squared radius must appear.
A circle satisfies \((x-h)^2+(y-k)^2=r^2\). Here that gives \((x-4)^2+(y+2)^2=100\), which is II. Equation I has radius \(\sqrt{10}\). Equation III has the wrong center \((-4,-2)\), and completing the square in IV gives \((x+4)^2+(y+2)^2=10\), also centered at \((-4,-2)\). Only II works.`,
  },
  {
    id: 30712,
    number: 712,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 2,
    methods: ["Eccentricity"],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`An ogre finds a circle lying on the “Cartesian” ground whose equation can be represented by \(x^2+y^2-10x+6y=-30\). He tries to pull it up from the ground and only manages to stretch it, coincidentally enough, into a perfect ellipse. This new (and possibly improved) shape has the same center as before, but its semiaxes are such that \(a=2b\) and its center-to-focus distance is \(8\). What is the eccentricity of this ellipse?`,
    choices: [String.raw`\(\frac{\sqrt3}3\)`, String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(\sqrt3\)`, String.raw`\(\frac{4\sqrt3}3\)`, "NOTA"],
    answer: "B",
    solution: String.raw`For an ellipse with semimajor axis \(a\), semiminor axis \(b\), and center-to-focus distance \(c\), we have \(c^2=a^2-b^2\). Substitute \(a=2b\) and \(c=8\) to get \(64=4b^2-b^2=3b^2\). Hence \(b=8/\sqrt3\) and \(a=16/\sqrt3\). The eccentricity is \(c/a=8/(16/\sqrt3)=\sqrt3/2\). Moving the center does not affect this ratio.
The center and scale actually drop out before solving for the lengths. Divide the focal equation by \(a^2\) to obtain \((c/a)^2=1-(b/a)^2=1-1/4\). Taking the positive square root gives the same eccentricity.`,
  },
  {
    id: 30713,
    number: 713,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`Which of the following functions has the greatest value at \(x=\frac e\pi\)?`,
    choices: [String.raw`\(f(x)=\sqrt[5]{x^{2\pi}}\)`, String.raw`\(g(x)=\sqrt[3]{x^{-7}}\)`, String.raw`\(h(x)=\frac{x^{1/e}}{x^{-2e}}\)`, String.raw`\(j(x)=x^{\frac{5^2}{3^2+4^2}}\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Convert each root into a fractional exponent. In particular \(\sqrt[3]{x^{-7}}=x^{-7/3}\). For the quotient in \(h\), dividing powers subtracts the exponents, so the negative exponent in the denominator contributes a positive \(2e\).
Since \(0<e/\pi<1\), a smaller exponent gives a larger value. Write all four functions as powers of \(x\). The exponents are \(2\pi/5\), \(-7/3\), \(1/e+2e\), and \(25/(9+16)=1\), respectively. Only \(-7/3\) is negative, so \(g(x)>1\) while all the others are less than \(1\). Thus \(g\) is greatest.`,
  },
  {
    id: 30714,
    number: 714,
    division: "Theta",
    topic: "Number Theory",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 25 },
    question: "Outback Sadie’s, the Australian answer to McDonald’s, has (finally!) released their new line of Deep-fried Dingo Tenders. These come in packs of 7 and 4. What is the smallest positive number of Tenders that is impossible to buy from them in whole packs?",
    choices: [String.raw`\(15\)`, String.raw`\(16\)`, String.raw`\(17\)`, String.raw`\(19\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Read “smallest positive” literally. A proposed count is possible only if it can be made exactly, with no partial packs. Start at the first positive integer even when the numerical choices are much larger. The diagram also shows how the gaps eventually stop.
The amount purchased is \(7a+4b\) with \(a,b\) nonnegative integers. With no packs this is \(0\), and any nonempty purchase contains at least \(4\) tenders. So \(1\) is impossible and there is no smaller positive integer. The answer is NOTA. For comparison, \(17\) is the largest impossible count. Subtracting zero, one or two packs of \(7\) leaves \(17,10,3\), none divisible by \(4\). The next four totals are \(18=2(7)+4\), \(19=7+3(4)\), \(20=5(4)\) and \(21=3(7)\). Adding packs of \(4\) covers all larger counts.
[[solution-diagram:theta-2024-king-25]]`,
  },
  {
    id: 30715,
    number: 715,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`If \(A=\{1,1,2,3,5,8,14\}\), \(B=\{-4,-6,-8,10,12,14\}\), and \(C=\mathbb Z^+\), then what is \(A\cup(B\cap C)\)?`,
    choices: [String.raw`\(\{1,1,2,3,5,8,14\}\)`, String.raw`\(\{14\}\)`, String.raw`\(\mathbb Z\)`, String.raw`\(\{1,1,2,3,5,8,10,12,14\}\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The parentheses tell us which operation to do first. An intersection requires membership in both sets, whereas the outer union accepts membership on either side. In particular, the condition of being positive is applied to the elements of \(B\) before anything is combined with \(A\).
Intersecting \(B\) with the positive integers removes \(-4,-6,-8\), leaving \(B\cap C=\{10,12,14\}\). Take the union with \(A\) by adding \(10\) and \(12\) to its elements, since \(14\) is already there. Repetitions do not change a set, so the result is \(\{1,2,3,5,8,10,12,14\}\), as in D.`,
  },
  {
    id: 30716,
    number: 716,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 27 },
    question: "According to the mapping diagram shown below, demonstrating the entire domain of a given function, which of the following descriptions is valid about this function? Here monotonic means nondecreasing or nonincreasing.",
    illustration: { src: "/questions/theta-2024-king-27.svg", alt: "Inputs −2, −1, 0, 1, 2 map respectively to −1, 3, 3, 3, 15. The output column also lists 0 and 5.", width: 330, height: 253 },
    choices: ["monotonic", "even", "strictly increasing", "periodic", "NOTA"],
    answer: "A",
    solution: String.raw`Reading from the smallest input to the largest gives outputs \(-1,3,3,3,15\). They never decrease, so the function is monotonic. It is not strictly increasing because several inputs give \(3\). It is not even since \(f(-2)=-1\ne15=f(2)\). No positive shift maps the entire finite domain back into itself, so there is no period.
In symbols the successive changes are \(4,0,0,12\). Each is at least zero, which is precisely the nondecreasing condition on the listed inputs. No behavior between those inputs has to be assumed because the diagram gives the whole domain.`,
  },
  {
    id: 30717,
    number: 717,
    division: "Theta",
    topic: "Algebra",
    difficulty: 3,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`In a far away land where the sun shines brightly, the days are cool and pleasant, and the hephalopes graze majestically on spoberries, there is a bit of a money problem. In this land there are five concurrent currencies in circulation with the following equivalencies. \[\begin{aligned}2\text{ woozles}&=31\text{ donburies}\\5\text{ jangles}&=3\text{ boolepes}\\16\text{ harbangles}&=1\text{ jangle}\\15\text{ harbangles}&=2\text{ donburies}\end{aligned}\] Icabod Monfreye has, in his possession, 563 donburies, 500 harbangles, 15 jangles and 9 boolepes. A garpepple costs 4 woozles each. Icabod can pool his money at the given rates before a single exchange for whole woozles, with no change given. How many garpepples can Icabod afford?`,
    choices: [String.raw`\(10\)`, String.raw`\(11\)`, String.raw`\(12\)`, String.raw`\(13\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Work along the chain of exchange rates toward woozles, adding each balance when its unit is reached. For example, exchanging boolepes for jangles uses \(5/3\) jangles per boolepe. Reversing that factor would convert in the other direction.
The \(9\) boolepes are \(9(5/3)=15\) jangles. Together with the original \(15\) jangles that makes \(30\), worth \(30(16)=480\) harbangles. Adding \(500\) gives \(980\) harbangles. Convert and pool before rounding to obtain \(563+980(2/15)=2081/3\) donburies. This buys \((2081/3)(2/31)=4162/93=44+70/93\) woozles before rounding. He receives \(44\) whole woozles, enough for \(44/4=11\) garpepples. Rounding each currency separately would lose usable value.`,
  },
  {
    id: 30718,
    number: 718,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 29 },
    question: "Which polynomial model of least degree fits the data given in the chart below exactly?",
    illustration: { src: "/questions/theta-2024-king-29.svg", alt: "Values for x = 1 through 6. Given f(2) = −6, f(5) = −9, f(6) = −14. First differences at 2, 4, 5 are 3, −1, −3. The second difference at 5 is −2.", width: 348, height: 194 },
    choices: ["Constant", "linear", "quadratic", "cubic", "NOTA"],
    answer: "C",
    solution: String.raw`Each first difference is the current value minus the preceding value. Since \(f(2)=-6\) and the first difference there is \(3\), \(f(1)=-9\). Work back from \(f(5)=-9\) using \(-3\) and \(-1\) to obtain \(f(4)=-6\) and \(f(3)=-5\). The first differences are \(3,1,-1,-3,-5\), giving constant nonzero second differences of \(-2\). This requires degree at least two, and \(f(x)=-(x-3)^2-5\) fits every entry.
[[solution-diagram:theta-2024-king-29]]
To construct the quadratic, a second difference of \(-2\) at unit spacing means the leading coefficient is \(-2/2=-1\). The equal values at \(2\) and \(4\) locate the axis midway at \(x=3\). Using \(f(3)=-5\) now fixes the vertex form.`,
  },
  {
    id: 30719,
    number: 719,
    division: "Theta",
    topic: "Polynomial Equations",
    difficulty: 3,
    methods: ["Rational Root Theorem"],
    source: { competition: "2024 February King Statewide", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`Find the rational value of \(x\) for which \(f(x)=g(x)\) is possible, given \(g(x)=x^3-8x^2-2x+19\) and a function \(f\) satisfying \((f(x))^2+f(x)-12=0\) for all real \(x\).`,
    choices: [String.raw`\(8\)`, String.raw`\(12\)`, String.raw`\(16\)`, String.raw`\(20\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Factor the condition as \((f(x)+4)(f(x)-3)=0\). Thus \(g(x)\) must equal \(-4\) or \(3\). For \(-4\), we need \(x^3-8x^2-2x+23=0\). Its only possible rational roots are \(\pm1,\pm23\) by the Rational Root Theorem. At \(1,-1\) the values are \(14,16\), and at \(\pm23\) the term \(x^2(x-8)\) has magnitude far greater than \(|-2x+23|\), so none works. For \(3\), the equation factors as \((x-8)(x^2-2)=0\). Only \(8\) is rational, and \(f\) can indeed be the constant function \(3\).
The word “possible” matters. At \(x=8\) the two cubic terms cancel and \(g(8)=19-16=3\). The condition on \(f\) permits this value, although it would also permit \(f(8)=-4\). We need just one allowed choice that works.`,
  },
  // 2024 March Regional — Algebra 2 Individual
  {
    id: 30720,
    number: 720,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`Let \(A\) vary directly with \(C\) and inversely with \(B\). If \(A=5\) when \(B=4\) and \(C=6\), find the constant of proportionality.`,
    choices: [String.raw`\(\frac3{10}\)`, String.raw`\(\frac{10}3\)`, String.raw`\(\frac{15}2\)`, String.raw`\(\frac{24}5\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Direct variation puts \(C\) in the numerator and inverse variation puts \(B\) in the denominator, so \(A=kC/B\). Multiply by \(B\) and divide by \(C\) to isolate \(k\). This gives \(k=AB/C=(5)(4)/6=10/3\).
The constant should work in both directions. Keeping \(B=4\) and doubling \(C\) to \(12\) gives \((10/3)(12/4)=10\), twice the original value. Doubling \(B\) as well brings \(A\) back to \(5\), as inverse variation requires.`,
  },
  {
    id: 30721,
    number: 721,
    division: "Theta",
    topic: "Inverse Functions",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`Let \(f(x)=e^{x^2}\), where \(f\) is restricted to the domain \([0,\infty)\). For \(x>0\), which of the following is equivalent to the value of \(f^{-1}(e^{4x})\)?`,
    choices: [String.raw`\(2\sqrt x\)`, String.raw`\(4\sqrt x\)`, String.raw`\(x\sqrt2\)`, String.raw`\(2\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Write \(y=e^{u^2}\) with \(u\ge0\). Taking natural logarithms gives \(\ln y=u^2\). The domain restriction selects the nonnegative square root, so \(f^{-1}(y)=\sqrt{\ln y}\) for \(y\ge1\). Now \(f^{-1}(e^{4x})=\sqrt{\ln(e^{4x})}=\sqrt{4x}=2\sqrt x\).
We can check the branch choice by putting the answer back into the function. Both signs would give \(e^{(2\sqrt x)^2}=e^{4x}\) after squaring, but for \(x>0\) the negative candidate is outside the allowed domain of \(f\).`,
  },
  {
    id: 30722,
    number: 722,
    division: "Theta",
    topic: "Matrices",
    difficulty: 2,
    methods: ["Determinant"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`Solve for the sum of the possible values of \(x\) in \[\begin{vmatrix}3&-1&2x\\2x&2&6\\5&1&4\end{vmatrix}=16\].`,
    choices: [String.raw`\(13\)`, String.raw`\(7\)`, String.raw`\(3\)`, String.raw`\(-3\)`, "NOTA"],
    answer: "C",
    solution: String.raw`To form each minor, cross out the first row and the column containing the selected entry. For example, the middle entry leaves the rows \((2x,6)\) and \((5,4)\), so its minor is \((2x)(4)-6(5)\). Remember that the cofactor sign here also reverses the sign of the entry \(-1\).
Expand across the first row using signs \(+,-,+\). The three minors give \(3(8-6)-(-1)(8x-30)+2x(2x-10)=16\). Combining terms and moving \(16\) to the left gives \(4x^2-12x-40=0\). Factor to get \(4(x-5)(x+2)=0\). The sum is \(5+(-2)=3\).`,
  },
  {
    id: 30723,
    number: 723,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 2,
    methods: ["Completing the Square"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`Which of the following represents the equation of the directrix of \(6y-2x^2-8x=-4\)?`,
    choices: [String.raw`\(y=-\frac{11}4\)`, String.raw`\(x=-\frac52\)`, String.raw`\(y=-\frac{10}3\)`, String.raw`\(x=-\frac72\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Only \(x\) is squared, so the axis of symmetry is vertical and the directrix must be horizontal. In vertex form \(p\) is the signed vertical displacement from vertex to focus. The directrix has the same distance from the vertex on the opposite side.
Rearrange and complete the square to obtain \(6y=2(x^2+4x+4)-8-4=2(x+2)^2-12\). Thus \((x+2)^2=3(y+2)\). In the form \((x-h)^2=4p(y-k)\) the vertex is \((-2,-2)\) and \(4p=3\), so \(p=3/4\). The directrix lies \(p\) below the vertex, at \(y=-2-3/4=-11/4\).`,
  },
  {
    id: 30724,
    number: 724,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 1,
    methods: ["Modular Arithmetic"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Evaluate \(i^{37}+i^{29}-i^7+i^{-23}\).`,
    choices: [String.raw`\(2i\)`, String.raw`\(4i\)`, String.raw`\(2+2i\)`, String.raw`\(0\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The powers of \(i\) repeat every \(4\) since \(i^4=1\). Both \(37\) and \(29\) have remainder \(1\), and \(-23=-6(4)+1\) also reduces to \(1\). Meanwhile \(7\) reduces to \(3\), so \(i^7=i^3=-i\). The expression is \(i+i-(-i)+i=4i\).
A way to check the negative exponent is to write \(i^{-23}=1/i^{23}\). Since \(23=4(5)+3\), the denominator is \(-i\). Its reciprocal is \(i\) because \((-i)i=1\).`,
  },
  {
    id: 30725,
    number: 725,
    division: "Theta",
    topic: "Combinatorics",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 6 },
    question: "The DBHS Senate Committee is bipartisan (there is at least one member from each political party) and consists of fifteen members. Members are decided in a fair and random process. How many ways can the committee be chosen from a group of 8 Democrats and 10 Republicans? Assume there are only two political parties, Democrats and Republicans.",
    choices: [String.raw`\(120\)`, String.raw`\(560\)`, String.raw`\(816\)`, String.raw`\(8568\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Neither party alone has \(15\) members, so every selection of \(15\) automatically includes both parties. There are \(8+10=18\) people. Choosing the \(15\) members is equivalent to choosing the \(3\) people left out. Order is irrelevant, so the count is \(\binom{18}{3}=18\cdot17\cdot16/(3\cdot2\cdot1)=816\).
For example, even if all three excluded people are Democrats, five Democrats remain. If all three are Republicans, seven Republicans remain. Counting ordered triples of exclusions would count each committee \(3!=6\) times, which explains the division by six.`,
  },
  {
    id: 30726,
    number: 726,
    division: "Theta",
    topic: "Polynomial Equations",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Find the sum of the real zeroes of \(f(x)=x^4-x^3-5x^2+5x\).`,
    choices: [String.raw`\(-1+5i\)`, String.raw`\(1\)`, String.raw`\(\sqrt5\)`, String.raw`\(1+\sqrt5\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The sum of all four roots, counting multiplicity, can be read from the coefficient of \(x^3\). Before using that shortcut for the real zeros, we need to know which roots are real and whether any repeat. The last two terms have the same coefficient ratio as the first two, suggesting grouping.
Group the terms as \(x^2(x^2-5)-x(x^2-5)\). Factoring out the common binomial gives \((x^2-x)(x^2-5)=x(x-1)(x^2-5)\). The zeros are \(0,1,\sqrt5,-\sqrt5\), all real. The opposite radicals cancel, so the sum is \(1\).`,
  },
  {
    id: 30727,
    number: 727,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: ["Change of Base"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`Compute \(\log_{1/3}81-\log_{1/9}27\).`,
    choices: [String.raw`\(0\)`, String.raw`\(2\)`, String.raw`\(-\frac{11}2\)`, String.raw`\(-\frac52\)`, "NOTA"],
    answer: "D",
    solution: String.raw`For a logarithm, the question is what exponent on the base produces the argument. If \((3^{-1})^u=3^4\), matching exponents gives \(-u=4\). With the second base the corresponding equation is \(-2v=3\). Both answers must be negative since the bases are between zero and one and the arguments exceed one.
Express the bases and arguments as powers of \(3\). Since \(1/3=3^{-1}\) and \(81=3^4\), the first logarithm is \(4/(-1)=-4\). Similarly \(\log_{1/9}27=3/(-2)=-3/2\). Subtracting gives \(-4-(-3/2)=-5/2\).`,
  },
  {
    id: 30728,
    number: 728,
    division: "Theta",
    topic: "Sequences",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`What is the third term in an arithmetic sequence whose \(10\)th term is \(45\) and whose \(14\)th term is \(50\)?`,
    choices: [String.raw`\(36.25\)`, String.raw`\(37.50\)`, String.raw`\(39.40\)`, String.raw`\(42.50\)`, "NOTA"],
    answer: "A",
    solution: String.raw`For an arithmetic sequence \(a_n=a_1+(n-1)d\). Thus \(a_1+9d=45\) and \(a_1+13d=50\). Subtracting gives \(4d=5\), or \(d=1.25\). The third term is seven steps before the tenth, so \(a_3=45-7(1.25)=36.25\).
To check the indexing, count gaps between terms. From term 3 to term 14 there are \(14-3=11\) increments. Starting with the computed third term gives \(36.25+11(1.25)=50\), as required.`,
  },
  {
    id: 30729,
    number: 729,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 10 },
    question: "A concrete parabolic arch is constructed on a flat plaza. The arch is 40 meters wide at the base and 25 meters high at its vertex. Find the width of the parabolic arch (parallel to the plaza) in meters, where the height is 15 meters above the plaza. You may assume the thickness of the arch is negligible.",
    choices: [String.raw`\(4\sqrt{10}\)`, String.raw`\(4\sqrt2\)`, String.raw`\(8\sqrt{10}\)`, String.raw`\(64\sqrt{10}\)`, "NOTA"],
    answer: "C",
    solution: String.raw`A horizontal slice meets the arch twice, so its width is twice the distance from the centerline to either intersection. Placing the vertical axis on the centerline makes the \(x\)-coordinates opposites and removes the linear term from the quadratic.
Place the origin midway between the ends of the base. The zeros are \((20,0)\) and \((-20,0)\), with vertex \((0,25)\). Thus \(y=Ax^2+25\). Substituting \((20,0)\) gives \(400A+25=0\), so \(A=-1/16\). At height \(15\) we have \(15=25-x^2/16\), hence \(x^2=160\) and \(x=\pm4\sqrt{10}\). The width is the difference of those coordinates, \(8\sqrt{10}\) meters.`,
  },
  {
    id: 30730,
    number: 730,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`Which of the following functions are one-to-one on their natural real domains? \[\begin{aligned}\text{I. } & f(x)=\ln x\\\text{II. } & f(x)=x^2-5x+6\\\text{III. } & f(x)=|6-x|\end{aligned}\]`,
    choices: ["I only", "I and III only", "II only", "I, II, and III", "NOTA"],
    answer: "A",
    solution: String.raw`A one-to-one function never takes the same value at two different inputs. The logarithm is strictly increasing for \(x>0\), so I passes the horizontal line test. For II, both \(2\) and \(3\) give \(0\). For III, both \(5\) and \(7\) give \(1\). These counterexamples rule out II and III, leaving I only.
For I, if \(\ln a=\ln b\) then raising \(e\) to both sides gives \(a=b\), which proves uniqueness for all positive inputs. The other functions have mirror symmetry about \(x=5/2\) and \(x=6\), respectively. Inputs the same distance on opposite sides give equal outputs.`,
  },
  {
    id: 30731,
    number: 731,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`Find the number of integer solutions to \(4x^2+12x<27\).`,
    choices: [String.raw`\(7\)`, String.raw`\(6\)`, String.raw`\(5\)`, String.raw`\(4\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Move \(27\) to the left and factor to get \((2x+9)(2x-3)<0\). This product is negative only when the two factors have opposite signs, between the zeros \(-9/2\) and \(3/2\). The integers in that interval are \(-4,-3,-2,-1,0,1\). There are six integers.
To see why the inequalities go in those directions, \(2x+9\) is always larger than \(2x-3\). Thus only the larger factor can be positive when the signs differ. Requiring \(2x+9>0\) and \(2x-3<0\) gives exactly the interval used above.`,
  },
  {
    id: 30732,
    number: 732,
    division: "Theta",
    topic: "Geometric Series",
    difficulty: 1,
    methods: ["Infinite Geometric Series"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`Find the sum of the series \(\frac45-\frac{16}{25}+\frac{64}{125}-\frac{256}{625}+\frac{1024}{3125}-\cdots\).`,
    choices: [String.raw`\(4\)`, String.raw`\(\frac{16}5\)`, String.raw`\(\frac{16}{45}\)`, String.raw`\(\frac49\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Each term is obtained by multiplying the previous one by \(-4/5\). The common ratio has absolute value less than \(1\), so the series converges. Using first term \(a=4/5\) and ratio \(r=-4/5\), the sum is \(a/(1-r)=(4/5)/(1+4/5)=(4/5)/(9/5)=4/9\).
The sum formula comes from shifting the series by one term. If the sum is \(S\), then \(-\frac45S\) starts with the second term and contains the entire remaining tail. Thus \(S=\frac45-\frac45S\), or \(9S=4\).`,
  },
  {
    id: 30733,
    number: 733,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 1,
    methods: ["Conjugates"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 14 },
    question: String.raw`Which of the following is equivalent to \(\frac{1+i}{4+6i}\)?`,
    choices: [String.raw`\(\frac5{26}-\frac{5i}{26}\)`, String.raw`\(\frac{10}{52}-\frac{i}{52}\)`, String.raw`\(\frac5{26}-\frac{i}{26}\)`, String.raw`\(-\frac14+\frac{i}{20}\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The goal is a real denominator so we can separate the real and imaginary parts. Changing the sign on the imaginary term makes the middle terms of the denominator product cancel. Using the same factor on top and bottom preserves the value of the fraction.
Multiply numerator and denominator by the conjugate \(4-6i\). The denominator is \(4^2+6^2=52\) since \(i^2=-1\). The numerator is \(4-6i+4i-6i^2=10-2i\). Dividing each term by \(52\) gives \(5/26-i/26\).`,
  },
  {
    id: 30734,
    number: 734,
    division: "Theta",
    topic: "Telescoping Series",
    difficulty: 2,
    methods: ["Telescoping"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 15 },
    question: String.raw`Compute \[\sum_{x=2}^{10}\left(\frac{x-1}{x^2-1}-\frac{x+1}{x^2-1}\right)\].`,
    choices: [String.raw`\(-\frac{31}{22}\)`, String.raw`\(\frac{38}{55}\)`, String.raw`\(-\frac32\)`, String.raw`\(-\frac{72}{55}\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Since \(x^2-1=(x-1)(x+1)\), each summand is \(1/(x+1)-1/(x-1)\). The positive fractions run from \(1/3\) to \(1/11\), and the negative ones from \(-1\) to \(-1/9\). All terms with denominators \(3\) through \(9\) cancel. The remaining sum is \(1/10+1/11-1-1/2=(11+10-110-55)/110=-72/55\).
For instance, the \(1/3\) from \(x=2\) cancels the \(-1/3\) from \(x=4\). This two-index offset leaves two unmatched terms at each end. As a sign check, each original numerator difference is \(-2\) and every denominator is positive.`,
  },
  {
    id: 30735,
    number: 735,
    division: "Theta",
    topic: "Quadratics",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`What is the maximum value of the function \(f(x)=x^2-3x+10\) over the real numbers?`,
    choices: [String.raw`\(\frac32\)`, String.raw`\(\frac{31}4\)`, String.raw`\(10\)`, String.raw`\(\frac{67}4\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Complete the square to get \(f(x)=(x-3/2)^2+31/4\). This is an upward-facing parabola with a minimum of \(31/4\) at \(x=3/2\). The squared term grows without bound as \(x\) increases, so there is no maximum. Choose NOTA.
In fact, for any proposed maximum \(M>31/4\), choosing \(x\) more than \(\sqrt{M-31/4}\) units from \(3/2\) makes the squared term exceed \(M-31/4\). Then \(f(x)>M\), so no finite value can serve as an upper bound.`,
  },
  {
    id: 30736,
    number: 736,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: ["Remainder Theorem"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`Define \(F(x)\) as a quadratic polynomial with rational coefficients. For any nonzero polynomial divisor \(D(x)\), let \(\frac{F(x)}{D(x)}=Q(x)+\frac{R(x)}{D(x)}\), where \(Q(x)\) is the quotient and \(R(x)\) is the remainder. Suppose \(F(x)\) has a remainder of \(6\) when divided by \((x+1)\) and \(F(x)\) has a remainder of \(4\) when divided by \((x+3)\). What is the remainder when \(F(x)\) is divided by \(x^2+4x+3\)?`,
    choices: [String.raw`\(2x+22\)`, String.raw`\(x+7\)`, String.raw`\(x-3\)`, String.raw`\(2x+14\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Polynomial division gives \(F(x)=D(x)Q(x)+R(x)\). At a root of \(D\), the entire product disappears regardless of the unknown quotient. The first two divisions give us the values of \(F\) at just the two inputs where the third divisor vanishes.
Factor \(x^2+4x+3=(x+1)(x+3)\). The remainder has degree less than two, so write \(R(x)=ax+b\). At either zero of the divisor we have \(F(x)=R(x)\). The given remainders therefore imply \(-a+b=6\) and \(-3a+b=4\). Subtracting gives \(2a=2\), so \(a=1\) and \(b=7\). The remainder is \(x+7\).`,
  },
  {
    id: 30737,
    number: 737,
    division: "Theta",
    topic: "Inequalities",
    difficulty: 2,
    methods: ["Absolute Value"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`Find the number of distinct integer solutions for the following inequality, \(|x+2|+|x-2|<10\).`,
    choices: [String.raw`\(12\)`, String.raw`\(11\)`, String.raw`\(9\)`, String.raw`\(8\)`, "NOTA"],
    answer: "C",
    solution: String.raw`On a number line the two absolute values are the distances to \(-2\) and \(2\). Between these points the distances always add to \(4\). Moving one unit beyond either end increases both distances by one, so the sum then grows by two per unit. This explains the three regions.
If \(x<-2\), both expressions inside the absolute values are negative. The inequality becomes \(-2x<10\), or \(x>-5\). For \(-2\le x\le2\) the sum is \((x+2)-(x-2)=4\), so the whole interval works. For \(x>2\) it becomes \(2x<10\), or \(x<5\). Together this gives \(-5<x<5\), containing the nine integers from \(-4\) through \(4\).`,
  },
  {
    id: 30738,
    number: 738,
    division: "Theta",
    topic: "Probability",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 19 },
    question: "Suppose Brelbi tosses a fair coin five times. Each toss is independent of each other toss, one side of the coin is “heads” and the other side of the coin is “tails” and these are the only two outcomes possible. What is the probability that his result is “heads” exactly three times in the five tosses?",
    choices: [String.raw`\(\frac9{32}\)`, String.raw`\(\frac38\)`, String.raw`\(\frac14\)`, String.raw`\(\frac5{16}\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The outcome must be HHHTT or a permutation of HHHTT. The number of distinct ways to arrange these tosses is \(5!/(3!2!)=10\), since the three heads and two tails are indistinguishable within each group. Independence and fairness make all \(2^5=32\) sequences equally likely. Thus the probability is \(10/32=5/16\).
We can also count by picking just the two tail positions. There are five choices for one position and four for the other. Reversing the order gives the same pair, so there are \(5\cdot4/2=10\) pairs. All other tosses must be heads.`,
  },
  {
    id: 30739,
    number: 739,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 1,
    methods: ["Completing the Square"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Find the circumference of the circle defined by the equation \(2x^2+2y^2+12x-4y+12=0\).`,
    choices: [String.raw`\(4\pi\)`, String.raw`\(4\sqrt2\pi\)`, String.raw`\(8\pi\)`, String.raw`\(16\pi\)`, "NOTA"],
    answer: "A",
    solution: String.raw`A circle written as \((x-h)^2+(y-k)^2=r^2\) has both squared terms with coefficient one. After dividing through, take half of each linear coefficient and square it to find the missing constants. Each constant added to the left must also be added to the right.
Divide by \(2\) and move the constant to get \(x^2+6x+y^2-2y=-6\). Add \(9\) and \(1\) to complete both squares, giving \((x+3)^2+(y-1)^2=4\). The radius is \(\sqrt4=2\), so the circumference is \(2\pi(2)=4\pi\).`,
  },
  {
    id: 30740,
    number: 740,
    division: "Theta",
    topic: "Functions",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`A series of transformations is applied sequentially to the graph of the function \(h(x)=x^2+x-16\). First shift vertically two units upward, then reflect across the \(x\)-axis, then shift horizontally two units rightward. Which of the following represents the resultant graph?`,
    choices: [String.raw`\(y=-x^2-5x+8\)`, String.raw`\(y=-x^2+3x+12\)`, String.raw`\(y=x^2+3x-16\)`, String.raw`\(y=-x^2-x+18\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Shifting up two units gives \(y=x^2+x-14\). Reflecting across the \(x\)-axis negates the entire output, giving \(y=14-x-x^2\). The rightward shift replaces every \(x\) by \(x-2\), so \(y=14-(x-2)-(x-2)^2\). Expanding and collecting terms gives \(14-x+2-x^2+4x-4=-x^2+3x+12\).
Track a point to check the order of the shifts. The point \((0,-16)\) moves up to \((0,-14)\), reflects to \((0,14)\) and moves right to \((2,14)\). The final equation gives \(-4+6+12=14\) at \(x=2\).`,
  },
  {
    id: 30741,
    number: 741,
    division: "Theta",
    topic: "Binomial Expansion",
    difficulty: 2,
    methods: ["Binomial Theorem"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 22 },
    question: String.raw`Find the coefficient of the linear term in the expansion of \(\left(x-\frac1{\sqrt x}\right)^{10}\).`,
    choices: [String.raw`\(120\)`, String.raw`\(5040\)`, String.raw`\(210\)`, String.raw`\(220\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Each time we replace a factor of \(x\) with \(-x^{-1/2}\), the power drops by \(1-(-1/2)=3/2\). We start at power \(10\) and need to lose \(9\) powers. The binomial coefficient counts which of the ten factors supply these replacements.
Choosing \(k\) copies of \(-1/\sqrt x\) from the ten factors gives \(\binom{10}{k}(-1)^k x^{10-k-k/2}\). A linear term has exponent \(1\), so \(10-3k/2=1\) and \(k=6\). The sign is positive because \(6\) is even. Thus the term is \(\binom{10}{6}x=210x\) and the coefficient is \(210\).`,
  },
  {
    id: 30742,
    number: 742,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`Newton’s Law of Cooling defines a relationship between an object’s temperature and the room temperature. The law is a function of time and is written as \(T(t)=T_r+(T(0)-T_r)e^{-kt}\), where \(t\) denotes the total time elapsed for cooling, \(T(t)\) denotes the temperature at time \(t\), \(k>0\) is a constant, and \(T_r\) denotes the room temperature. Assuming \(T(0)\ne T_r\), which of the following is equivalent to \(t\) for all such \(k\)?`,
    choices: [String.raw`\(\ln\left(\sqrt[k]{\frac{T(t)-T_r}{T(0)-T_r}}\right)\)`, String.raw`\(\ln\left(\sqrt[k]{\frac{T(0)-T_r}{T(t)-T_r}}\right)\)`, String.raw`\(\ln\left(\left(\frac{T(0)-T_r}{T(t)-T_r}\right)^k\right)\)`, String.raw`\(\ln\left(\left(\frac{T(t)-T_r}{T(0)-T_r}\right)^k\right)\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Subtract \(T_r\) from both sides and divide by \(T(0)-T_r\) to obtain \((T(t)-T_r)/(T(0)-T_r)=e^{-kt}\). The ratio is positive. Inverting it gives \(e^{kt}\), so taking the natural logarithm yields \(kt=\ln((T(0)-T_r)/(T(t)-T_r))\). Divide by \(k\) and use the power rule to move \(1/k\) inside the logarithm as a root. This gives \(t=\ln\left(\sqrt[k]{\frac{T(0)-T_r}{T(t)-T_r}}\right)\).
Here a \(k\)th root of a positive number means raising it to the power \(1/k\), even when \(k\) is nonintegral. At \(t=0\) the temperature differences are equal, so the formula gives \(\ln 1=0\). As the temperature approaches room temperature the denominator shrinks in magnitude and the calculated time grows.`,
  },
  {
    id: 30743,
    number: 743,
    division: "Theta",
    topic: "Simplification",
    difficulty: 2,
    methods: ["Rationalization"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`Which of the following is equivalent to \(\frac1{\sqrt6-\sqrt{24}-\sqrt8}\)?`,
    choices: [String.raw`\(\sqrt2-\sqrt6\)`, String.raw`\(\frac{2\sqrt2-3\sqrt6}2\)`, String.raw`\(\sqrt6-\sqrt2\)`, String.raw`\(\frac{\sqrt6-2\sqrt2}2\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Since \(\sqrt{24}=2\sqrt6\), the denominator is \(-\sqrt6-\sqrt8\). Factor out the negative sign and multiply \(-1/(\sqrt6+\sqrt8)\) by \((\sqrt6-\sqrt8)/(\sqrt6-\sqrt8)\). The difference of squares in the denominator is \(6-8=-2\), giving \((\sqrt6-\sqrt8)/2=(\sqrt6-2\sqrt2)/2\).
Both the original denominator and the final numerator are negative because \(\sqrt8>\sqrt6\). Multiplying the final expression by the simplified denominator gives \(-(6-8)/2=1\), which verifies the reciprocal and its sign.`,
  },
  {
    id: 30744,
    number: 744,
    division: "Theta",
    topic: "Matrices",
    difficulty: 1,
    methods: ["Matrix Multiplication"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 25 },
    question: String.raw`Find the value of \(x+y\) given \[\begin{bmatrix}x&3\\4&y\end{bmatrix}\begin{bmatrix}9\\-5\end{bmatrix}=\begin{bmatrix}21\\11\end{bmatrix}\].`,
    choices: [String.raw`\(-1\)`, String.raw`\(9\)`, String.raw`\(11\)`, String.raw`\(\frac{67}5\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Multiply each row of the matrix by the column vector. The first row gives \(9x-15=21\), so \(9x=36\) and \(x=4\). The second row gives \(36-5y=11\), so \(5y=25\) and \(y=5\). Therefore \(x+y=4+5=9\).
Check both equations together. The product with the proposed entries has first component \(4(9)+3(-5)=21\) and second component \(4(9)+5(-5)=11\). This confirms that each unknown was paired with the correct component of the vector.`,
  },
  {
    id: 30745,
    number: 745,
    division: "Theta",
    topic: "Simplification",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`The expression \(\sqrt{14+\sqrt{192}}\) can be written in the form \(\sqrt m+\sqrt n\), where \(m>n\) are positive integers. Find \(m-n\).`,
    choices: [String.raw`\(2\)`, String.raw`\(8\)`, String.raw`\(13\)`, String.raw`\(14\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Square both sides to obtain \(m+n+2\sqrt{mn}=14+2\sqrt{48}\). Since \(m+n\) is an integer, \(\sqrt{mn}-\sqrt{48}\) is rational. If it were nonzero, squaring \(\sqrt{mn}=\sqrt{48}+r\) would make the integer \(mn\) irrational. Thus \(mn=48\) and \(m+n=14\). The factors of \(48\) with this sum are \(8\) and \(6\). Since \(m>n\), \(m-n=8-6=2\).
To verify the unsquared equality, \((\sqrt8+\sqrt6)^2=14+2\sqrt{48}=14+\sqrt{192}\). The sum of the two square roots is positive, so taking the principal square root gives exactly the requested expression.`,
  },
  {
    id: 30746,
    number: 746,
    division: "Theta",
    topic: "Algebra",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`Solve for \(x\) in \(\frac43-\frac54-x+\frac98-\frac{10}9=2\).`,
    choices: [String.raw`\(-\frac{139}{72}\)`, String.raw`\(\frac{11}{12}\)`, String.raw`\(-\frac{137}{72}\)`, String.raw`\(\frac{153}{72}\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Group the fractions into pairs. The first difference is \(16/12-15/12=1/12\) and the second is \(81/72-80/72=1/72\). Combining gives \(7/72-x=2\), so \(x=7/72-144/72=-137/72\).
The sign of \(x\) is worth checking here. The positive fractions after pairing add to less than one, so subtracting \(x\) must increase the total. Indeed, \(7/72-(-137/72)=144/72=2\).`,
  },
  {
    id: 30747,
    number: 747,
    division: "Theta",
    topic: "Number Theory",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`Find the sum of the positive integral factors of the integer \(2025\).`,
    choices: [String.raw`\(5371\)`, String.raw`\(3751\)`, String.raw`\(3571\)`, String.raw`\(5731\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Factor \(2025=45^2=3^4\cdot5^2\). Every divisor is uniquely \(3^i5^j\) with \(0\le i\le4\) and \(0\le j\le2\). Multiplying the two sums of powers includes each divisor exactly once. Thus the sum is \((1+3+9+27+81)(1+5+25)=121\cdot31=3751\).
For example, selecting the term \(9\) from the first factor and \(5\) from the second produces the divisor \(45\). The two \(1\) terms allow either prime to be absent. There are \(5\cdot3=15\) products, including \(1\) and \(2025\).`,
  },
  {
    id: 30748,
    number: 748,
    division: "Theta",
    topic: "Analytic Geometry",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`Find the equation of the line passing through the point \((-2,4)\) and perpendicular to \(4x+3y=5\).`,
    choices: [String.raw`\(y=-\frac43x+\frac{20}3\)`, String.raw`\(y=-\frac43x+\frac43\)`, String.raw`\(y=\frac34x+\frac52\)`, String.raw`\(y=\frac34x+\frac{11}2\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Solve for \(y\) to see that the given line has slope \(-4/3\). The perpendicular slope is the negative reciprocal, \(3/4\). Substituting the point into \(y=(3/4)x+b\) gives \(4=(3/4)(-2)+b\), so \(b=4+3/2=11/2\). The desired equation is \(y=(3/4)x+11/2\).
In point-slope form this same line is \(y-4=\frac34(x+2)\), so the point is built into the equation. The slope product \((-4/3)(3/4)=-1\) verifies perpendicularity.`,
  },
  {
    id: 30749,
    number: 749,
    division: "Theta",
    topic: "Optimization",
    difficulty: 2,
    methods: ["Distance Formula"],
    source: { competition: "2024 March Regional", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`Find the shortest distance between the point \((x,y)=(0,-2)\) on the \(xy\)-plane and the curve \(x=\sqrt{y-4}\).`,
    choices: [String.raw`\(\sqrt2\)`, String.raw`\(2\)`, String.raw`\(6\)`, String.raw`\(\frac{3\sqrt3}2\)`, "NOTA"],
    answer: "C",
    solution: String.raw`A point on the curve has coordinates \((\sqrt{y-4},y)\) with \(y\ge4\). Its squared distance from \((0,-2)\) is \((y-4)+(y+2)^2=y^2+5y\). Both terms increase for \(y\ge4\), so the minimum occurs at \(y=4\). The nearest point is \((0,4)\), giving distance \(\sqrt{16+20}=6\).
There is also a direct geometric check. Every point on the curve is at least six units above the given point because \(y\ge4\). A straight-line distance is at least the vertical separation, with equality only if the horizontal separation is zero. The endpoint \((0,4)\) meets both conditions.`,
  },
  // 2024 March NSU Statewide — Algebra 2 Individual
  {
    id: 30750,
    number: 750,
    division: "Theta",
    topic: "Conic Sections",
    difficulty: 1,
    methods: ["Asymptotes"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 1 },
    question: String.raw`Find the equations of the asymptotes of the hyperbola given by \(\frac{x^2}{36}-\frac{y^2}{4}=1\).`,
    choices: [String.raw`\(y=\frac13x,\ y=-\frac13x\)`, String.raw`\(y=\frac16x,\ y=-\frac16x\)`, String.raw`\(y=3x,\ y=-3x\)`, String.raw`\(y=6x,\ y=-6x\)`, "NOTA"],
    answer: "A",
    solution: String.raw`To find the asymptotes of this centered hyperbola, set its quadratic part equal to zero. Factor \(\frac{x^2}{36}-\frac{y^2}{4}=(\frac x6-\frac y2)(\frac x6+\frac y2)=0\). Setting each factor equal to zero gives \(y=x/3\) and \(y=-x/3\).
To see why dropping the constant works, solve for the two branches as \(y=\pm\sqrt{x^2/9-4}\). For large \(|x|\), the gap between the positive branch and \(|x|/3\) is \(4/(|x|/3+\sqrt{x^2/9-4})\) after rationalizing. It shrinks to zero. Reflection gives the lower branch, yielding the same two lines.`,
  },
  {
    id: 30751,
    number: 751,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 2 },
    question: String.raw`What is the range of the function \(f(x)=-5\sqrt{8-4x}+7-(x-3)^2\)?`,
    choices: [String.raw`\(y\le-7\)`, String.raw`\(y\le5\)`, String.raw`\(y\le6\)`, String.raw`\(y\le7\)`, "NOTA"],
    answer: "C",
    solution: String.raw`To determine the range, find an attainable upper endpoint and then check which lower values occur. The square root would be smallest at \(x=2\), and the squared distance to \(3\) is also smallest there among the allowed inputs. Thus both negative contributions are maximized at the very same point.
The square root requires \(x\le2\). There \(-5\sqrt{8-4x}\le0\) and \(x-3\le-1\), so \((x-3)^2\ge1\). Consequently \(f(x)\le0+7-1=6\), attained at \(x=2\). The function is continuous on \((-\infty,2]\) and tends to \(-\infty\) as \(x\) decreases without bound, so it takes every value \(y\le6\).`,
  },
  {
    id: 30752,
    number: 752,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 3 },
    question: String.raw`How many solutions does \(\log_2(x+4)=1-\log_2(x+5)\) have over the real numbers?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The original logarithms require \(x>-4\). Adding \(\log_2(x+5)\) to both sides and using the product rule gives \(\log_2((x+4)(x+5))=1\). Thus \((x+4)(x+5)=2\), or \(x^2+9x+18=(x+6)(x+3)=0\). This leads to \(x=-6\) and \(x=-3\), but only \(-3\) satisfies the domain, so there is one solution.
At \(x=-6\) the two arguments would be \(-2\) and \(-1\). Their product is positive, yet neither separate logarithm exists over the reals. At \(x=-3\) the original equation reads \(\log_2 1=1-\log_2 2\), or \(0=0\). That checks the surviving solution directly.`,
  },
  {
    id: 30753,
    number: 753,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 3,
    methods: ["Asymptotes"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 4 },
    question: String.raw`The function \(f(x)=\frac{6x^3-36x^2+18x+60}{3x^2+21x-54}\) has oblique asymptote \(y=mx+b\) and vertical asymptote \(x=a\). What is \(\frac{ma}{b}\)?`,
    choices: [String.raw`\(\frac9{13}\)`, String.raw`\(-\frac9{13}\)`, String.raw`\(\frac{26}9\)`, String.raw`\(-\frac{26}9\)`, "NOTA"],
    answer: "A",
    solution: String.raw`Divide out \(3\) and factor. The denominator is \((x+9)(x-2)\) and the numerator is \((x-2)(2x^2-8x-10)\). Canceling leaves a hole at \(2\). At \(-9\) the remaining numerator is \(224\ne0\), so \(a=-9\). Long division gives \(f(x)=2x-26+224/(x+9)\) for allowed \(x\). The fraction tends to zero at both ends, hence \(m=2\) and \(b=-26\). Thus \(ma/b=2(-9)/(-26)=9/13\).
To check the division, \((x+9)(2x-26)=2x^2-8x-234\). Restoring the remainder \(224\) gives \(2x^2-8x-10\) as required. At \(x=2\) the reduced denominator is \(11\), so cancellation gives a finite limit there. At \(x=-9\) the remainder prevents that cancellation.`,
  },
  {
    id: 30754,
    number: 754,
    division: "Theta",
    topic: "Sequences and Series",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 5 },
    question: String.raw`Evaluate \[\sum_{k=1}^{100}(-1)^k(k-1)\].`,
    choices: [String.raw`\(49\)`, String.raw`\(-49\)`, String.raw`\(50\)`, String.raw`\(-50\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Use the index to decide each sign. The first index is odd, so its term is the negative of zero. The last index is even, so its term is positive \(99\). Because the number of indices is even, grouping adjacent terms from the start leaves no unpaired term.
Writing the terms in order gives \(-0+1-2+3-\cdots-98+99\). Pair each odd-indexed term with the next even-indexed term. The pair for \(k=2j-1,2j\) sums to \(-(2j-2)+(2j-1)=1\). There are \(100/2=50\) such pairs, so the sum is \(50\).`,
  },
  {
    id: 30755,
    number: 755,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 6 },
    question: "A colony of bacteria is grown under ideal conditions in a laboratory so that the population increases exponentially with time. At the end of 3 hours, there were 200 bacteria. At the end of 2 hours, there were 100 bacteria. How many bacteria were present initially?",
    choices: [String.raw`\(10\)`, String.raw`\(20\)`, String.raw`\(40\)`, String.raw`\(50\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Since this colony doubled from hour \(2\) to hour \(3\), its doubling time is one hour. Exponential growth means this factor is the same each hour. Working backwards from hour \(2\) when there were \(100\), at hour \(1\) there were half as many, or \(50\), and at hour \(0\) there were half as many again, or \(25\). This is NOTA.
In symbols, write the population at hour \(t\) as \(P_0b^t\). The ratio \(P(3)/P(2)\) cancels \(P_0\) and leaves \(b=200/100=2\). Thus \(100=P_0\cdot2^2\). Checking forward, \(25\cdot2^3=200\) agrees with the second observation.`,
  },
  {
    id: 30756,
    number: 756,
    division: "Theta",
    topic: "Binomial Expansion",
    difficulty: 2,
    methods: ["Binomial Theorem"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 7 },
    question: String.raw`Find the constant term in the expansion of \(\left(\frac2x-\frac{x^2}2\right)^6\).`,
    choices: [String.raw`\(0\)`, String.raw`\(4\)`, String.raw`\(8\)`, String.raw`\(60\)`, "NOTA"],
    answer: "D",
    solution: String.raw`A constant term has net exponent zero. Every selection of \(2/x\) contributes \(-1\) to that exponent and every selection of \(-x^2/2\) contributes \(2\). One positive exponent balances two negative ones. Once those counts are fixed, count the positions of the selections and include their numerical coefficients.
If \(k\) of the six factors supply \(-x^2/2\), the remaining \(6-k\) supply \(2/x\). The net exponent of \(x\) is \(2k-(6-k)=3k-6\), which is zero for \(k=2\). There are \(\binom62=15\) such choices. The constant term is \(\binom62(2/x)^4(-x^2/2)^2=15\cdot16/4=60\).`,
  },
  {
    id: 30757,
    number: 757,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 2,
    methods: ["Asymptotes"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 8 },
    question: String.raw`For the graph of \(f(x)=\frac{x+1}{x^2+2x-3}\) which of the following statements are true? I. The \(x\)-intercept is \((-1,0)\). II. The \(y\)-intercept is \((0,-\frac13)\). III. There are two vertical asymptotes. IV. The graph crosses the line which represents the horizontal asymptote.`,
    choices: ["I and II", "I, II and III", "I, II and IV", "I, II, III, IV", "NOTA"],
    answer: "D",
    solution: String.raw`For an intercept on the horizontal axis, check that the numerator vanishes and the denominator does not. For an asymptote at a finite input, check the denominator after cancellation. A horizontal asymptote describes end behavior, so a crossing elsewhere is possible. Here the crossing can be checked at the same point as the horizontal intercept.
This factors into \(f(x)=(x+1)/((x-1)(x+3))\), so \(f(-1)=0\) and \(f(0)=-1/3\). Thus I and II are true. Neither denominator factor cancels, so \(x=1\) and \(x=-3\) are vertical asymptotes, giving III. The denominator has higher degree, so the horizontal asymptote is \(y=0\). The numerator changes sign at \(-1\) while the denominator stays negative nearby, so the graph crosses that asymptote. All four statements are true.`,
  },
  {
    id: 30758,
    number: 758,
    division: "Theta",
    topic: "Geometry",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 9 },
    question: String.raw`Let \(A_1\) be the area of a non-circular ellipse with semimajor axis \(a\) and semiminor axis \(b\). Let \(A_2\) be the area of a circle with radius \(\frac{a+b}2\). Let \(A_3\) be the area of a square with side length \(a+b\). Arrange \(A_1,A_2\) and \(A_3\) in decreasing order.`,
    choices: [String.raw`\(A_1,A_2,A_3\)`, String.raw`\(A_3,A_2,A_1\)`, String.raw`\(A_1,A_3,A_2\)`, String.raw`\(A_3,A_1,A_2\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The circle has diameter \(a+b\), equal to the side of the square. It fits exactly between opposite sides of the square, leaving the four corners outside. For the other comparison, subtract the ellipse area from the circle area. Completing a square will explain why the condition \(a\ne b\) matters.
The areas are \(A_1=\pi ab\), \(A_2=\pi(a+b)^2/4\), and \(A_3=(a+b)^2\). Since \(\pi/4<1\), the square has greater area than the circle. Subtracting the ellipse’s area from the circle’s gives \(\pi((a+b)^2-4ab)/4=\pi(a-b)^2/4>0\) because the ellipse is non-circular. Thus \(A_3>A_2>A_1\).`,
  },
  {
    id: 30759,
    number: 759,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 1,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 10 },
    question: String.raw`What is the domain of the function \(f(x)=\frac1{x-7}+\sqrt{x+5}-\log_2(3-x)\) in interval notation?`,
    choices: [String.raw`\([-5,7)\cup(7,\infty)\)`, String.raw`\([-5,3)\)`, String.raw`\([-5,7)\)`, String.raw`\((3,7)\cup(7,\infty)\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Each operation places its own restriction on the input. In particular, solving \(3-x>0\) gives \(-x>-3\). Multiplication by \(-1\) reverses the inequality to \(x<3\). At the opposite endpoint \(x=-5\), the square root is zero, the logarithm has argument \(8\), and the fraction is defined.
The denominator requires \(x\ne7\), the square root requires \(x+5\ge0\), and the logarithm requires \(3-x>0\). All conditions must hold simultaneously. Combining \(x\ge-5\) with \(x<3\) already excludes \(7\). The left endpoint is allowed, while \(3\) would give a logarithm of zero. The domain is \([-5,3)\).`,
  },
  {
    id: 30760,
    number: 760,
    division: "Theta",
    topic: "Binomial Expansion",
    difficulty: 2,
    methods: ["Parity"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 11 },
    question: String.raw`How many odd coefficients are in the expansion of \((x+2y+4z)^{2024}\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(1012\)`, String.raw`\(2024\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Every product containing \(2y\) or \(4z\) contributes an even coefficient. Combining like terms only adds even numbers for these products. The only way to avoid a factor of \(2\) is to choose \(x\) from every factor, giving \(x^{2024}\) with coefficient \(1\). Thus exactly one coefficient is odd.
For example, a term using \(j\) copies of \(2y\) and \(k\) copies of \(4z\) carries a factor \(2^{j+2k}\). Counting the arrangements multiplies this by an integer, so any \(j+k>0\) leaves the coefficient even, regardless of the parity of the arrangement count.`,
  },
  {
    id: 30761,
    number: 761,
    division: "Theta",
    topic: "Matrices",
    difficulty: 3,
    methods: ["Determinant"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 12 },
    question: String.raw`Let \(a=\begin{vmatrix}1&x&x^2\\1&y&y^2\\1&z&z^2\end{vmatrix}\) and \(b=\begin{vmatrix}1&1&1\\yz&zx&xy\\x&y&z\end{vmatrix}\). What is the value of \(a+b\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"],
    answer: "B",
    solution: String.raw`The determinants have the same variables arranged in different directions. To use linearity in a single column, first make the other two columns identical. Track the sign from exchanging columns carefully. Once the second determinant is written as \(-b\), the desired sum is \(a-(-b)\), so the last columns are subtracted.
Transpose the determinant for \(b\), which leaves its value unchanged. Swap its last two columns, which reverses the sign. Now \(-b\) has the same first two columns as \(a\) and third column \((yz,zx,xy)^T\). By linearity, \(a+b\) has third column \((x^2-yz,y^2-zx,z^2-xy)^T\). Since \(x^2-yz=x(x+y+z)-(xy+yz+zx)\) and likewise for \(y,z\), this column is \((x+y+z)\) times column two minus \((xy+yz+zx)\) times column one. Dependent columns give determinant \(0\).`,
  },
  {
    id: 30762,
    number: 762,
    division: "Theta",
    topic: "Function Analysis",
    difficulty: 3,
    methods: ["Asymptotes"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 13 },
    question: String.raw`Which of the following polynomials \(P(x)\) satisfies \(f(x)-P(x)\to0\) as \(x\to\pm\infty\), where \(f(x)=\frac{x^5-343x^2-15x+24}{x^2+7x+14}\)?`,
    choices: [String.raw`\(y=x^3-343\)`, String.raw`\(y=x^3-7x+14\)`, String.raw`\(y=x^2-7x+14\)`, String.raw`\(y=x^3-7x^2+35x\)`, "NOTA"],
    answer: "E",
    solution: String.raw`The required error must approach zero, so we have to keep the constant term of the quotient too. Cancel the highest power at each step. Dividing \(x^5\) by \(x^2\) gives \(x^3\) first. Subtraction leaves leading term \(-7x^4\), so the next quotient term is \(-7x^2\). The new leading term is \(35x^3\), giving \(35x\).
Long division starts with \(x^3-7x^2+35x\). Multiplying this by \(x^2+7x+14\) gives \(x^5+147x^2+490x\). Subtracting leaves \(-490x^2-505x+24\). The next quotient term is therefore \(-490\). Subtracting \(-490(x^2+7x+14)\) leaves \(2925x+6884\). The remaining fraction is \((2925x+6884)/(x^2+7x+14)\), which tends to zero because the denominator has higher degree. The polynomial must be \(x^3-7x^2+35x-490\). Choice D leaves a difference tending to \(-490\), so the answer is NOTA.`,
  },
  {
    id: 30763,
    number: 763,
    division: "Theta",
    topic: "Rate of Change",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 14 },
    question: "A human, a robot, and a monkey work together to paint a community center. If working alone, the robot could paint the community center in 20 hours less than the human. The human can paint at 4 times the monkey’s rate. Together it takes the trio 40 hours to paint the community center. How long would it take the human to paint the community center if working alone?",
    choices: ["80 hours", "100 hours", "200 hours", "40 hours", "NOTA"],
    answer: "B",
    solution: String.raw`Use one whole building as the unit of work. Someone who works at one fourth of the human's rate needs four times as many hours. The robot's advantage is given in hours, so subtract \(20\) from the human's time before taking its reciprocal. Add the fractions of the building painted during the same forty hours.
Let \(H\) be the human’s time in hours. The robot requires \(H-20\) and the monkey \(4H\). In \(40\) hours their fractions of the job add to \(40/H+40/(H-20)+40/(4H)=1\). Combining and multiplying by \(H(H-20)\) gives \(50(H-20)+40H=H(H-20)\), or \((H-100)(H-10)=0\). Since the robot’s time must be positive, \(H>20\), leaving \(100\) hours.`,
  },
  {
    id: 30764,
    number: 764,
    division: "Theta",
    topic: "Probability",
    difficulty: 2,
    methods: ["Conditional Probability"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 15 },
    question: "Two different 2-digit positive integers are chosen uniformly at random without replacement and multiplied together. What is the probability that the resulting product is odd?",
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac13\)`, String.raw`\(\frac14\)`, String.raw`\(\frac34\)`, "NOTA"],
    answer: "E",
    solution: String.raw`The product is odd only if both factors are odd. Among the \(90\) integers from \(10\) through \(99\), exactly \(45\) are odd. After choosing one odd number, \(44\) odd numbers remain among \(89\) possible second choices. Thus the probability is \((45/90)(44/89)=22/89\), which is NOTA. The second choice has a different probability because the integers must be distinct.
For an unordered count, there are \(\binom{90}{2}\) equally likely pairs. A favorable pair comes from the \(45\) odd numbers, so there are \(\binom{45}{2}\) choices. The factors of two for disregarding order cancel in their ratio, confirming \(22/89\).`,
  },
  {
    id: 30765,
    number: 765,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 1,
    methods: ["Change of Base"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 16 },
    question: String.raw`Let \(b\) and \(B\) be positive integers with \(b>1\). Denote \(s=\log_b B\) and \(t=\log_{1/b} B\). Which one of the following is always true?`,
    choices: [String.raw`\(s=\frac1t\)`, String.raw`\(s=-\frac1t\)`, String.raw`\(s=t\)`, String.raw`\(s=-t\)`, "NOTA"],
    answer: "D",
    solution: String.raw`The change-of-base formula gives \(s=\ln B/\ln b\) and \(t=\ln B/\ln(1/b)\). Since \(1/b=b^{-1}\), the denominator in the second expression is \(-\ln b\). Hence \(t=-s\), or \(s=-t\). This also holds when \(B=1\), since both logarithms are then zero.
You can also read the definitions as \(b^s=B\) and \((1/b)^t=B\). The latter is \(b^{-t}=B\), so the powers \(s\) and \(-t\) must coincide by strict increase of \(b^x\). This argument never divides by either logarithm.`,
  },
  {
    id: 30766,
    number: 766,
    division: "Theta",
    topic: "Number Theory",
    difficulty: 1,
    methods: ["Base Conversion"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 17 },
    question: String.raw`Let \(a=312_8\), \(b=214_{10}\) and \(c=101_{16}\), where the subscripts indicate the bases. Which of the following is true?`,
    choices: [String.raw`\(a>b>c\)`, String.raw`\(a<b<c\)`, String.raw`\(a=b>c\)`, String.raw`\(a=b=c\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Begin at the rightmost digit with place value one. Each move to the left multiplies the place value by the base. Thus the leading digit of \(312_8\) counts groups of \(64\), while the leading digit of \(101_{16}\) counts groups of \(256\). Compare the numbers only after converting to a common base.
Use the place values of each base. In decimal, \(a=3\cdot8^2+1\cdot8+2=192+8+2=202\) and \(c=1\cdot16^2+0\cdot16+1=257\). Since \(b=214\), the comparison is \(202<214<257\), giving \(a<b<c\).`,
  },
  {
    id: 30767,
    number: 767,
    division: "Theta",
    topic: "Inverse Functions",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 18 },
    question: String.raw`The function \(f(x)=2^{3x-5}-7\) has an inverse function \(y=g(x)\). Give the value of \(g(121)\cdot f(2)\).`,
    choices: [String.raw`\(-20\)`, String.raw`\(20\)`, String.raw`\(-32\)`, String.raw`\(48\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The equation \(g(121)=u\) means the original function maps \(u\) to \(121\). The exponential has base \(2>1\) and its exponent increases with the input, so there is only one such \(u\). The other factor is a direct evaluation of \(f\) at \(2\).
Since we are finding \(g(121)\), set \(f(x)=121\). Solving \(2^{3x-5}-7=121\) gives \(2^{3x-5}=128=2^7\), so \(3x-5=7\) and \(x=4\). Thus \(g(121)=4\). Evaluating \(f(2)=2^{3(2)-5}-7=2^1-7=-5\) gives \(g(121)\cdot f(2)=4(-5)=-20\).`,
  },
  {
    id: 30768,
    number: 768,
    division: "Theta",
    topic: "Systems of Equations",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 19 },
    question: String.raw`Let \(m\) and \(n\) be two integers that satisfy the equations \((m+n)^3=4913\) and \(m^3+n^3=1343\). What is the value of \((m-n)^2\)?`,
    choices: [String.raw`\(9\)`, String.raw`\(289\)`, String.raw`\(1\)`, String.raw`\(225\)`, "NOTA"],
    answer: "A",
    solution: String.raw`The difference of the two given cubic expressions isolates the mixed terms \(3m^2n+3mn^2=3mn(m+n)\). Once the sum and product are known, use the fact that expanding \((m+n)^2\) and \((m-n)^2\) gives identical square terms but opposite mixed terms.
Since \(17^3=4913\), we have \(m+n=17\). Expand the cube to get \(4913=m^3+n^3+3mn(m+n)=1343+51mn\). Therefore \(mn=(4913-1343)/51=70\). Now \((m-n)^2=(m+n)^2-4mn=17^2-4(70)=9\).`,
  },
  {
    id: 30769,
    number: 769,
    division: "Theta",
    topic: "Logs and Exponents",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 20 },
    question: String.raw`Find the sum of the real number solutions of the following equation, \(8\cdot2^{x^2}=\left(\frac1{16}\right)^x\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(-2\)`, String.raw`\(-4\)`, String.raw`\(3\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Rewriting the exponential expressions in base \(2\), we have \(2^{3+x^2}=2^{-4x}\). Since the exponential function is one-to-one, \(3+x^2=-4x\). Rearranging and factoring gives \((x+1)(x+3)=0\). Both \(-1\) and \(-3\) solve the original equation. Their sum is \(-4\).
As a substitution check, \(x=-1\) gives \(8\cdot2=16\) on the left and \(16\) on the right. At \(x=-3\), the two sides are \(8\cdot2^9=4096\) and \(16^3=4096\). Neither root is lost to a domain restriction.`,
  },
  {
    id: 30770,
    number: 770,
    division: "Theta",
    topic: "Optimization",
    difficulty: 2,
    methods: ["Completing the Square"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 21 },
    question: String.raw`Over the real numbers, what two numbers \((x,y)\) will satisfy the equation \(x-2y=17\) and minimize \(x+y^2\)?`,
    choices: [String.raw`\(x=17,\ y=0\)`, String.raw`\(x=0,\ y=-\frac{17}2\)`, String.raw`\(x=16,\ y=-\frac12\)`, String.raw`\(x=18,\ y=\frac12\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Every real choice of \(y\) determines one allowed \(x\) by the linear constraint. Replacing \(x\) therefore retains all possible pairs. To minimize the resulting quadratic, add and subtract the square of half the linear coefficient, which here is \((2/2)^2=1\).
Since \(x-2y=17\), we have \(x=17+2y\). Substituting this for \(x\) in \(x+y^2\) gives \(y^2+2y+17=(y+1)^2+16\). A real square is nonnegative, so the minimum occurs exactly at \(y=-1\). Then \(x=17-2=15\). The pair \((15,-1)\) is absent, so select NOTA.`,
  },
  {
    id: 30771,
    number: 771,
    division: "Theta",
    topic: "Probability",
    difficulty: 3,
    methods: ["Geometric Probability"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 23 },
    question: String.raw`Jonah is playing a game where he throws a coin onto a tile floor with 7 by 7 unit tiles. He isn’t very strong, so the floor is essentially infinite. This special coin has the boundary \(9(x-h)^2+16(y-k)^2=36\), where its center \((h,k)\) is uniformly distributed within the tile where the center lands. Jonah wins the game if he lands the coin entirely inside one of the tiles. The coin will only land with its axes parallel to the tile sides. What is the probability that he wins the game?`,
    choices: [String.raw`\(\frac{24}{49}\)`, String.raw`\(\frac17\)`, String.raw`\(\frac{12}{49}\)`, String.raw`\(\frac9{49}\)`, "NOTA"],
    answer: "C",
    solution: String.raw`The random quantity is the location of the center. For a tile with corners \((0,0)\) and \((7,7)\), identify the leftmost and rightmost points of the ellipse and keep both inside the tile. Do the same with the highest and lowest points. These four checks suffice because each tile edge is horizontal or vertical.
Divide by \(36\) to get \((x-h)^2/4+(y-k)^2/(9/4)=1\). The horizontal and vertical semiaxes are \(2\) and \(3/2\). The center must stay at least \(2\) units from both vertical edges and \(3/2\) from both horizontal edges. Thus the winning centers fill a rectangle of width \(7-4=3\) and height \(7-3=4\). Its area is \(12\) out of the tile’s \(49\), giving probability \(12/49\). Swapping the two axes swaps the side lengths and preserves the area.`,
  },
  {
    id: 30772,
    number: 772,
    division: "Theta",
    topic: "Inverse Functions",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 24 },
    question: String.raw`The function \(f(x)=\frac{x-1}{3+x}\) has an inverse function \(g(x)=\frac{ax+b}{c+dx}\), where \(a,b,c,d\) are integers with greatest common divisor \(1\). Find \(|a|+|b|+|c|+|d|\).`,
    choices: [String.raw`\(3\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(0\)`, "NOTA"],
    answer: "C",
    solution: String.raw`An inverse reverses the input and output. After exchanging the variables, collect the terms containing the new output on one side and factor it out. The exceptional input \(1\) makes sense because \((x-1)/(x+3)=1\) would force \(-1=3\), so the original function never outputs \(1\).
Let \(f(x)=y\) and swap \(x\) and \(y\) to get \(x=(y-1)/(3+y)\). Cross-multiplying yields \(3x+xy=y-1\), so \(3x+1=y(1-x)\). Dividing gives \(g(x)=(3x+1)/(1-x)\) for \(x\ne1\). The coefficients \(3,1,1,-1\) have no common factor greater than \(1\). Reversing all four signs would leave the absolute values unchanged, so their sum is \(3+1+1+1=6\).`,
  },
  {
    id: 30773,
    number: 773,
    division: "Theta",
    topic: "Geometry",
    difficulty: 2,
    methods: ["Pythagorean Theorem"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 25 },
    question: "The longer leg of a right triangle is 4 units longer than the shorter leg. The hypotenuse is 8 units longer than the shorter leg. What is the sum of the lengths of the legs of the triangle?",
    choices: [String.raw`\(46\)`, String.raw`\(32\)`, String.raw`\(26\)`, String.raw`\(58\)`, "NOTA"],
    answer: "E",
    solution: String.raw`Let the shortest side equal \(a\). Then the longer leg is \(a+4\) and the hypotenuse is \(a+8\). Using the Pythagorean Theorem gives \(a^2+(a+4)^2=(a+8)^2\). Expanding and moving all terms to one side gives \(a^2-8a-48=(a-12)(a+4)=0\). Only \(a=12\) is a valid length. The legs are \(12\) and \(16\), so their sum is \(12+16=28\), which is NOTA.
The extra eight units are measured from the shorter leg, so the hypotenuse is \(12+8=20\). The three lengths obey \(12^2+16^2=144+256=400=20^2\). Only the two legs enter the requested sum.`,
  },
  {
    id: 30774,
    number: 774,
    division: "Theta",
    topic: "Complex Numbers",
    difficulty: 2,
    methods: ["Recursion"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 26 },
    question: String.raw`A Chetan Dragon curve can be created by the recursive formula \(z_n=(z_{n-1})^2+3i\). If the first iteration is \(z_1=1-i\) and \(z_5=a+bi\) for real \(a,b\), what is \(a+b\)?`,
    choices: [String.raw`\(81\)`, String.raw`\(55\)`, String.raw`\(106\)`, String.raw`\(71\)`, "NOTA"],
    answer: "C",
    solution: String.raw`Each iteration squares the entire previous complex number before adding \(3i\). The square of the imaginary part contributes \(-v^2\) to the real part because \(i^2=-1\). So the coordinate pair \((u,v)\) changes to \((u^2-v^2,2uv+3)\). Starting at index one means four such updates reach index five.
Use \((u+vi)^2=u^2-v^2+2uvi\) before adding \(3i\) at each step. Then \(z_2=(1-i)^2+3i=-2i+3i=i\) and \(z_3=i^2+3i=-1+3i\). Next \(z_4=(-1+3i)^2+3i=1-9-6i+3i=-8-3i\). Finally \(z_5=(-8-3i)^2+3i=64-9+48i+3i=55+51i\). Therefore \(a+b=55+51=106\).`,
  },
  {
    id: 30775,
    number: 775,
    division: "Theta",
    topic: "Number Theory",
    difficulty: 2,
    methods: [],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 27 },
    question: String.raw`As \(a\) ranges over the positive integers, how many distinct integral \(y\)-coordinates could exist on the line \(ay-2024x=2024\) at \(x=1\)?`,
    choices: [String.raw`\(12\)`, String.raw`\(16\)`, String.raw`\(32\)`, String.raw`\(40\)`, "NOTA"],
    answer: "E",
    solution: String.raw`A distinct value of \(y\) determines \(a\) uniquely because their product is fixed. Thus we count divisors, including \(1\) and the entire product. To factor that product, divide \(4048\) by two repeatedly to get \(2024,1012,506,253\). The remaining odd factor is \(11\cdot23\).
Substituting \(x=1\) gives \(ay=4048\), so \(y=4048/a\). As \(a\) runs over positive divisors of \(4048\), \(y\) runs once through those same divisors. The prime factorization is \(4048=2^4\cdot11\cdot23\). There are five choices of the exponent of \(2\) and two choices each for \(11\) and \(23\), giving \(5\cdot2\cdot2=20\) distinct values. This is NOTA.`,
  },
  {
    id: 30776,
    number: 776,
    division: "Theta",
    topic: "Geometric Series",
    difficulty: 2,
    methods: ["Base Conversion"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 28 },
    question: String.raw`A binary number has the representation \(11.\overline{011}_2\). When written in base 10, the number can be written as \(\frac ab\) for relatively prime positive integers \(a\) and \(b\). Find \(a+b\).`,
    choices: [String.raw`\(10\)`, String.raw`\(87\)`, String.raw`\(51\)`, String.raw`\(31\)`, "NOTA"],
    answer: "D",
    solution: String.raw`Let \(N=0.\overline{011}_2\). The first block contributes \(1/4+1/8=3/8\). Each repeated block is three binary places farther right, so the ratio is \(1/2^3=1/8\). The geometric sum is \(N=(3/8)/(1-1/8)=3/7\). Since \(11_2=3\), the number is \(3+3/7=24/7\). The fraction is reduced, so \(a+b=24+7=31\).
To check the repeating part directly, multiply \(N\) by eight. This moves the binary point three places, exposing exactly one block. The integer part is now \(011_2=3\) and the fractional tail is unchanged. Thus \(8N=3+N\), giving \(7N=3\).`,
  },
  {
    id: 30777,
    number: 777,
    division: "Theta",
    topic: "Polynomial Equations",
    difficulty: 3,
    methods: ["Vieta's Formulas"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 29 },
    question: String.raw`The three complex roots of \(f(x)=2x^3-9x^2+kx-9\), where \(k\) is real, are \(a,b,\) and \(c\). If \(a+b=ab\) and \(c\) is an integer, what is the value of \(k\)?`,
    choices: [String.raw`\(3\)`, String.raw`\(12\)`, String.raw`\(\frac72\)`, String.raw`\(\frac34\)`, "NOTA"],
    answer: "B",
    solution: String.raw`Expanding \(2(x-a)(x-b)(x-c)\) shows where to find the three symmetric quantities. The \(x^2\) coefficient is \(-2(a+b+c)\), the \(x\) coefficient is \(2(ab+ac+bc)\), and the constant is \(-2abc\). Since the constant is nonzero, none of the roots is zero, so dividing by \(c\) is safe.
By Vieta’s formulas, \(a+b+c=9/2\), \(abc=9/2\), and \(ab+c(a+b)=k/2\). Since \(a+b=ab\), the first two equations give \(9/2-c=ab=9/(2c)\). Multiply by \(2c\) and rearrange to obtain \(2c^2-9c+9=(2c-3)(c-3)=0\). Only \(c=3\) is an integer. Thus \(ab=3/2\) and \(k=2ab+2c(a+b)=2ab+2abc=3+9=12\). As a check, the resulting polynomial factors as \((x-3)(2x^2-3x+3)\). The quadratic has sum and product of roots both equal to \(3/2\), as required.`,
  },
  {
    id: 30778,
    number: 778,
    division: "Theta",
    topic: "Polynomials",
    difficulty: 2,
    methods: ["Vieta's Formulas"],
    source: { competition: "2024 March NSU Statewide", event: "Algebra 2 Individual", questionNumber: 30 },
    question: String.raw`Consider the polynomial \(f(x)=(x^5-x^8)^5(1-x^3)^{12}\). What is the sum of the complex roots of this polynomial, counted with multiplicity?`,
    choices: [String.raw`\(0\)`, String.raw`\(9\)`, String.raw`\(27\)`, String.raw`\(-9\)`, "NOTA"],
    answer: "A",
    solution: String.raw`First isolate the powers of \(x\). Since \(x^5-x^8=x^5(1-x^3)\), raising the first factor to the fifth power contributes \(x^{25}\) and five more copies of \(1-x^3\). Combining these with the remaining twelve copies gives \[f(x)=x^{25}(1-x^3)^{17}.\]
The highest power comes from choosing \(-x^3\) in all seventeen factors, so the degree is \(25+3(17)=76\) and the leading coefficient is \((-1)^{17}=-1\). Replacing even one of those choices by \(1\) lowers the degree by three. The next term has degree \(73\), so the coefficient of \(x^{75}\) is zero.
By Vieta’s formulas, the sum of all roots counted with multiplicity is the negative of the next-to-leading coefficient divided by the leading coefficient. Here that gives \(-0/(-1)=\boxed{0}\).`,
  },
];
