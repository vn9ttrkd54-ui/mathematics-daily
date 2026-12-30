import type { Question } from "@/types/question";

export const alphaState2025ComplexNumbersQuestions: Question[] = [
  {
    id: 21351, number: 1288, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 1 },
    topic: "Complex Numbers", difficulty: 1, methods: [],
    question: String.raw`What is \(\sqrt{-1}\cdot\sqrt{-1}\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(i\)`, String.raw`\(-1\)`, String.raw`\(-i\)`, "NOTA"], answer: "C",
    solution: String.raw`Each principal square root \(\sqrt{-1}\) is \(i\). Multiplying gives \(i\cdot i=i^2=-1\). The usual rule \(\sqrt a\sqrt b=\sqrt{ab}\) for nonnegative real numbers cannot be applied here because both radicands are negative.`,
  },
  {
    id: 21352, number: 1289, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 2 },
    topic: "Complex Numbers", difficulty: 2, methods: ["De Moivre's Theorem"],
    question: String.raw`Evaluate \((\sqrt3+i)^6\).`,
    choices: [String.raw`\(-8\)`, String.raw`\(8\)`, String.raw`\(-64\)`, String.raw`\(64\)`, "NOTA"], answer: "C",
    solution: String.raw`The modulus of \(\sqrt3+i\) is \(\sqrt{3+1}=2\). Dividing by \(2\) gives real part \(\sqrt3/2\) and imaginary part \(1/2\), corresponding to angle \(\pi/6\). Therefore \((\sqrt3+i)^6=(2e^{\pi i/6})^6=2^6e^{\pi i}=64(-1)=-64\).`,
  },
  {
    id: 21353, number: 1290, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 3 },
    topic: "Complex Numbers", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lvert(1+2i)(7+24i)(2-i)\rvert\).`,
    choices: [String.raw`\(75\)`, String.raw`\(100\)`, String.raw`\(125\)`, String.raw`\(150\)`, "NOTA"], answer: "C",
    solution: String.raw`The modulus of a product is the product of the moduli. The three factors have moduli \(\sqrt{1^2+2^2}=\sqrt5\), \(\sqrt{7^2+24^2}=\sqrt{625}=25\) and \(\sqrt{2^2+(-1)^2}=\sqrt5\). Their product is \(\sqrt5\cdot25\cdot\sqrt5=125\).`,
  },
  {
    id: 21354, number: 1291, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 4 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Arguments of Complex Numbers"],
    question: String.raw`\((45^4+2024^2i)^4\) lies in which quadrant when graphed in the complex plane?`,
    choices: [String.raw`\(\mathrm{I}\)`, String.raw`\(\mathrm{II}\)`, String.raw`\(\mathrm{III}\)`, String.raw`\(\mathrm{IV}\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(45^2=2025\), the original number has positive real part \(2025^2\) just larger than its imaginary part \(2024^2\). Its argument \(\theta\) satisfies \(\tan\theta=(2024/2025)^2<1\). Also this ratio exceeds \(1/2\), which is larger than \(\tan(\pi/8)=\sqrt2-1\).

Thus \(\pi/8<\theta<\pi/4\). Taking the fourth power multiplies the argument by four, placing it between \(\pi/2\) and \(\pi\), in quadrant II.`,
  },
  {
    id: 21355, number: 1292, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 5 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Euler's Formula"],
    question: String.raw`Which of the following is a solution to \(i=(\sin(x)+i\cos(x))^4\)?`,
    choices: [String.raw`\(\pi/2\)`, String.raw`\(3\pi/2\)`, String.raw`\(3\pi/8\)`, String.raw`\(13\pi/8\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \((-i)^4=1\), multiplying the quantity inside the fourth power by \(-i\) leaves the power unchanged. This gives \(i=(\cos x-i\sin x)^4=e^{-4ix}\).

The arguments must agree modulo \(2\pi\), so \(-4x=\pi/2+2\pi n\) for an integer \(n\). Equivalently \(x=-\pi/8+k\pi/2\) for an integer \(k\). Taking \(k=1\) gives \(3\pi/8\), the only listed value of this form.`,
  },
  {
    id: 21356, number: 1293, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 6 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Triangle Inequality"],
    question: String.raw`What is the minimum value of \(\lvert z-w\rvert\)?

\(\lvert z+6\rvert=4\)

\(\lvert w-8i\rvert=3\)`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`In the complex plane the first equation gives a circle centered at \((-6,0)\) of radius \(4\) and the second a circle centered at \((0,8)\) of radius \(3\). The distance between their centers is \(\sqrt{6^2+8^2}=10\).

The triangle inequality gives \(10\le4+\lvert z-w\rvert+3\). Equality occurs by taking the two points along the segment between the centers, each on the side facing the other circle. The minimum is \(10-4-3=3\).`,
  },
  {
    id: 21357, number: 1294, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 7 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Roots of Unity"],
    question: String.raw`Given that \(u+v+1=0\), \(u^2+v^2+1^2=0\), what is \(\lvert u\rvert+\lvert v\rvert\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(\sqrt2\)`, String.raw`\(2\sqrt2\)`, "NOTA"], answer: "B",
    solution: String.raw`The equations give \(u+v=-1\) and \(u^2+v^2=-1\). Squaring the first yields \(1=-1+2uv\), so \(uv=1\). The quadratic with roots \(u,v\) is therefore \(t^2+t+1=0\).

Multiplication by \(t-1\) gives \(t^3-1=0\). Both roots are cube roots of unity and have modulus \(1\), so \(\lvert u\rvert+\lvert v\rvert=2\).`,
  },
  {
    id: 21358, number: 1295, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 8 },
    topic: "Complex Numbers", difficulty: 3, methods: [],
    question: String.raw`When Adam tells Richard that \(2^2+3^2=13\), \(4^2+5^2=41\), Richard is able to find four distinct positive integers \(x_0,x_1,y_0,y_1\) such that \(x_0^2+y_0^2=x_1^2+y_1^2=13\cdot41=533\). What is \(x_0+y_0+x_1+y_1\)?`,
    choices: [String.raw`\(40\)`, String.raw`\(44\)`, String.raw`\(50\)`, String.raw`\(54\)`, "NOTA"], answer: "D",
    solution: String.raw`Since \(\lvert4+5i\rvert^2=41\) and \(\lvert2+3i\rvert^2=\lvert3+2i\rvert^2=13\), either product has squared modulus \(533\). Multiplying gives \((4+5i)(2+3i)=-7+22i\) and \((4+5i)(3+2i)=2+23i\).

Thus \(533=7^2+22^2=2^2+23^2\). These exhaust the possibilities up to order. The larger integer must be between \(17\) and \(23\), and subtracting their squares from \(533\) gives \(244,209,172,133,92,49,4\), only the last two being squares. Hence the sum is \(7+22+2+23=54\).`,
  },
  {
    id: 21359, number: 1296, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 9 },
    topic: "Sequences and Series", difficulty: 3, methods: ["Difference of Squares"],
    question: String.raw`Evaluate \(\operatorname{Im}\left(\sum_{n=1}^{45}i^nn^2\right)\).`,
    choices: [String.raw`\(968\)`, String.raw`\(969\)`, String.raw`\(1056\)`, String.raw`\(1057\)`, "NOTA"], answer: "D",
    solution: String.raw`Even powers of \(i\) are real. Among the odd powers, \(i^{4k+1}=i\) and \(i^{4k-1}=-i\). Thus the imaginary part is \(1^2+(-3^2+5^2)+(-7^2+9^2)+\cdots+(-43^2+45^2)\).

Each pair is \((4k+1)^2-(4k-1)^2=2(8k)=16k\) for \(k=1,\ldots,11\). Summing gives \(1+16(1+2+\cdots+11)=1+16\cdot66=1057\).`,
  },
  {
    id: 21360, number: 1297, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 10 },
    topic: "Conic Sections", difficulty: 2, methods: [],
    question: String.raw`What is the area enclosed in the complex plane by \(\lvert z-4\rvert+\lvert z+4\rvert=10\)?`,
    choices: [String.raw`\(10\pi\)`, String.raw`\(14\pi\)`, String.raw`\(15\pi\)`, String.raw`\(20\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`This is an ellipse because the sum of the distances to the fixed points \((4,0)\) and \((-4,0)\) is constant. The distance from the center to a focus is \(c=4\), and \(2a=10\) gives \(a=5\). Then \(b=\sqrt{a^2-c^2}=\sqrt{25-16}=3\). The area is \(\pi ab=15\pi\).`,
  },
  {
    id: 21361, number: 1298, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 11 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Real and Imaginary Parts"],
    question: String.raw`If two complex roots to these equations are \(r\) and \(s\), what is the sum of all possible values of \(\lvert r-s\rvert\)?

\(\lvert z-\overline z\rvert=8\)

\(\lvert z+9\rvert=5\)`,
    choices: [String.raw`\(7\)`, String.raw`\(12\)`, String.raw`\(14\)`, String.raw`\(24\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(z=a+bi\). Then \(z-\overline z=2bi\), so \(2\lvert b\rvert=8\) gives \(b=\pm4\). The circle equation \((a+9)^2+b^2=25\) now gives \((a+9)^2=9\), hence \(a=-12\) or \(-6\).

These four points form a rectangle with side lengths \(6\) and \(8\). Its diagonal has length \(\sqrt{6^2+8^2}=10\). The distinct positive distances sum to \(6+8+10=24\). Allowing the same point twice would add only zero.`,
  },
  {
    id: 21362, number: 1299, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 12 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Conjugates"],
    question: String.raw`If \(a+bi\) is a root of \(x^3+3x^2+3ix+1\), which of the following must be a root of \(x^3+3x^2-3ix+1\)?`,
    choices: [String.raw`\(a+bi\)`, String.raw`\(a-bi\)`, String.raw`\(b+ai\)`, String.raw`\(b-ai\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(z=a+bi\). The hypothesis is \(z^3+3z^2+3iz+1=0\). Conjugation distributes over sums and products and changes \(i\) to \(-i\). Conjugating both sides gives \(\overline z^{\,3}+3\overline z^{\,2}-3i\overline z+1=0\). Thus \(\overline z=a-bi\) is a root of the second polynomial.`,
  },
  {
    id: 21363, number: 1300, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 13 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Triangle Inequality"],
    question: String.raw`Alex, Barry, Mr. Consolo, and Daniel are competing to see who can get their complex number furthest away from the origin. They each start with the number \(0\) and have \(3\) possible moves:

X - add \(1\)

Y - multiply by \(e^{\pi i/6}\)

Z - divide by \(e^{\pi i/6}\)

Given they make the following moves, who ends up furthest from the origin in the complex plane?

Alex: XXY XX ZXX

Barry: XYZ XYZ XYZ XYZ XYZ XYZ

Mr. Consolo: XX YXZ XX YZXYZ

Daniel: XX YYY XX ZZZ XX`,
    choices: ["Alex", "Barry", "Mr. Consolo", "Daniel", "NOTA"], answer: "B",
    solution: String.raw`All four move sets have six Xs. Each X adds a vector of length one, and the rotations Y and Z preserve length. The triangle inequality therefore bounds the final distance by \(6\). Equality requires all six contributions to point in the same direction after their subsequent rotations.

Barry’s Y and Z cancel in every XYZ, leaving six additions of \(1\) and distance \(6\). Alex and Mr. Consolo each rotate by \(30^\circ\) between the second and third additions. Daniel rotates by \(90^\circ\) there. Those earlier and later vectors cannot all align, so only Barry reaches \(6\).`,
  },
  {
    id: 21364, number: 1301, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 14 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Geometric Series", "Roots of Unity"],
    question: String.raw`Alex, Barry, Mr. Consolo, and Daniel are competing to see who can get their complex number furthest away from the origin. They each start with the number \(0\) and have \(3\) possible moves:

X - add \(1\)

Y - multiply by \(e^{\pi i/6}\)

Z - divide by \(e^{\pi i/6}\)

Given they make the following moves, who ends up furthest from the origin in the complex plane?

Alex: XY XY XY XY XY XY XY XY XY XY (\(10\) XYs)

Barry: XY XY XY XY XY XY XY XY XY XY XY XY XY (\(13\) XYs)

Mr. Consolo: XYY XYY XYY XYY

Daniel: XYY XYY XYY XYY XYY XYY XYY`,
    choices: ["Alex", "Barry", "Mr. Consolo", "Daniel", "NOTA"], answer: "A",
    solution: String.raw`For a block XY let \(u=e^{\pi i/6}\), and for XYY let \(u=e^{\pi i/3}\). Each block replaces \(z\) by \(u(z+1)\), so after \(n\) blocks the result is \(u+u^2+\cdots+u^n\). A complete cycle sums to zero, taking \(12\) XYs or \(6\) XYYs.

Barry has one block beyond a full cycle, as does Daniel, so each has distance \(1\). Alex is two terms short of a full cycle. His distance equals the magnitude of those two missing unit vectors separated by \(30^\circ\), namely \(\sqrt{2+2\cos30^\circ}=\sqrt{2+\sqrt3}\).

Mr. Consolo is two terms short in a cycle with \(60^\circ\) steps, giving \(\sqrt{2+2\cos60^\circ}=\sqrt3\). Since \(2+\sqrt3>3\), Alex ends up furthest away.`,
  },
  {
    id: 21365, number: 1302, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 15 },
    topic: "Polar", difficulty: 2, methods: [],
    question: String.raw`Identify the following graph in the polar plane.

\(r=-\frac4{1+\cos\theta}\)`,
    choices: ["Line", "Parabola opening to the left", "Parabola opening down", "Parabola opening to the right", "NOTA"], answer: "D",
    solution: String.raw`Multiplying gives \(r+r\cos\theta=-4\), so \(r=-4-x\). Squaring and using \(r^2=x^2+y^2\) yields \(x^2+y^2=x^2+8x+16\), or \(y^2=8(x+2)\).

The vertex is \((-2,0)\) and the positive coefficient of \(x+2\) makes the parabola open to the right. Every point has \(x\ge-2\), consistent with the negative polar radius \(r=-4-x\) in the original equation.`,
  },
  {
    id: 21366, number: 1303, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 16 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Euler's Formula", "Roots of Unity"],
    question: String.raw`Given the following system of equations, what is the sum of all possible values of \(0<x\le4\pi\)?

\(\sin(2x)+\sin(3x)+\sin(4x)=0\)

\(\cos(2x)+\cos(3x)+\cos(4x)=0\)`,
    choices: [String.raw`\(4\pi\)`, String.raw`\(8\pi\)`, String.raw`\(12\pi\)`, String.raw`\(16\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`The equations set the imaginary and real parts of \(e^{2ix}+e^{3ix}+e^{4ix}\) equal to zero. Factor out the nonzero \(e^{2ix}\) and write \(w=e^{ix}\) to get \(1+w+w^2=0\).

These are the cube roots of unity other than \(1\), since \((w-1)(1+w+w^2)=w^3-1\). In the given two turns the solutions are \(2\pi/3\), \(4\pi/3\), \(8\pi/3\) and \(10\pi/3\). Their sum is \(24\pi/3=8\pi\).`,
  },
  {
    id: 21367, number: 1304, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 17 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Arguments of Complex Numbers"],
    question: String.raw`Given that \(\lvert z-1\rvert=\lvert z-2\rvert=1\) has two solutions \(z_1\) and \(z_2\), what is the sum of all possible values of \(\frac{z_1}{z_2}\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1/2+\sqrt3i/2\)`, String.raw`\(1\)`, String.raw`\(4\)`, "NOTA"], answer: "C",
    solution: String.raw`The points \(1\), \(2\) and \(z\) form an equilateral triangle of side \(1\). Its third vertex has real part \(3/2\) and imaginary part \(\pm\sqrt3/2\). Both vertices have modulus \(\sqrt3\), with arguments \(\pi/6\) and \(-\pi/6\).

Dividing in either order cancels the common modulus and subtracts the arguments. The two quotients sum to \(e^{i\pi/3}+e^{-i\pi/3}=2\cos(\pi/3)=1\).`,
  },
  {
    id: 21368, number: 1305, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 18 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Arguments of Complex Numbers", "Symmetry"],
    question: String.raw`Given \(z=e^{100\pi i/180}+e^{110\pi i/180}+e^{220\pi i/180}+e^{230\pi i/180}\), what is a possible value of \(\operatorname{Arg}(z)\)?`,
    choices: [String.raw`\(-15\pi/180\)`, String.raw`\(-10\pi/180\)`, String.raw`\(-5\pi/180\)`, String.raw`\(10\pi/180\)`, "NOTA"], answer: "E",
    solution: String.raw`Pair the angles \(100^\circ,230^\circ\) and \(110^\circ,220^\circ\). Both pairs are symmetric about \(165^\circ\). Rotate the sum by \(15^\circ\) counterclockwise to get angles \(115^\circ,245^\circ\) and \(125^\circ,235^\circ\).

The rotated terms occur in conjugate pairs, so the imaginary parts cancel. All four real parts are negative, making the rotated argument \(180^\circ\). Undoing the rotation gives \(165^\circ=165\pi/180\) modulo \(2\pi\). None of the listed angles is equivalent.`,
  },
  {
    id: 21369, number: 1306, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 19 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Roots of Unity"],
    question: String.raw`What is the area enclosed by the polygon formed by the vertices of the roots to \((\frac z{6+8i})^6=32\sqrt3+32i\) in the Argand plane?`,
    choices: [String.raw`\(100\sqrt3\)`, String.raw`\(160\sqrt3\)`, String.raw`\(600\sqrt3\)`, String.raw`\(640\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`The right side has modulus \(\sqrt{(32\sqrt3)^2+32^2}=64\), so the six values of \(z/(6+8i)\) have modulus \(\sqrt[6]{64}=2\) and arguments spaced \(2\pi/6\) apart. Multiplying by \(6+8i\) rotates the points together and multiplies their moduli by \(10\).

Thus the roots form a regular hexagon of circumradius \(20\). Joining its center to its vertices gives six equilateral triangles of side \(20\), so the area is \(6\cdot\frac{\sqrt3}4(20)^2=600\sqrt3\).`,
  },
  {
    id: 21370, number: 1307, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 20 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Conjugates"],
    question: String.raw`Given that \(\operatorname{Re}(\frac1{1-z})=\frac12\), what is the sum of all possible values of \(\lvert z\rvert\)?`,
    choices: [String.raw`\(1/2\)`, String.raw`\(1\)`, String.raw`\(\sqrt2\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(z=a+bi\) with \(z\ne1\). Multiplying by the conjugate of the denominator gives \(\frac1{1-z}=\frac{1-a+bi}{(1-a)^2+b^2}\). Equating real parts gives \(2(1-a)=1-2a+a^2+b^2\).

Cancel the terms \(-2a\) to get \(a^2+b^2=1\). The only possible modulus is therefore \(1\), attained for example at \(z=-1\). Its sum over distinct values is \(1\).`,
  },
  {
    id: 21371, number: 1308, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 21 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Euler's Formula"],
    question: String.raw`Using principal values, what is \(\frac{i^i+i^{-i}}{\sqrt[i]{i}+\sqrt[-i]{i}}\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(e^{\pi/2}+e^{-\pi/2}\)`, String.raw`\(e^\pi+e^{-\pi}+2\)`, "NOTA"], answer: "B",
    solution: String.raw`Use the principal logarithm \(\operatorname{Log}i=i\pi/2\), so \(i^i=e^{i(i\pi/2)}=e^{-\pi/2}\) and \(i^{-i}=e^{\pi/2}\). For a root of index \(a\), use \(i^{1/a}\).

Since \(1/i=-i\) and \(1/(-i)=i\), the denominator equals \(i^{-i}+i^i\). This is the same positive sum as the numerator in reverse order, so the quotient is \(1\).`,
  },
  {
    id: 21372, number: 1309, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 22 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Roots of Unity", "Difference of Squares"],
    question: String.raw`The roots of \((x^4+1)(x^2+1)(x+1)\) are graphed in the complex plane. A polygon is drawn using these \(7\) points as its vertices. What is the area of this polygon?`,
    choices: [String.raw`\(\frac{3\sqrt2-1}2\)`, String.raw`\(\frac{3\sqrt2+1}2\)`, String.raw`\(\frac{5\sqrt2-1}2\)`, String.raw`\(\frac{5\sqrt2+1}2\)`, "NOTA"], answer: "B",
    solution: String.raw`Repeated differences of squares give \((x^4+1)(x^2+1)(x+1)(x-1)=x^8-1\). We have the eighth roots of unity except \(1\). The full octagon has area \(8\cdot\frac12\sin45^\circ=2\sqrt2\) by splitting it into triangles at the origin.

Removing the vertex \(1\) cuts off a triangle with other vertices \((\sqrt2/2,\pm\sqrt2/2)\). Its base is \(\sqrt2\) and its height is \(1-\sqrt2/2\), giving area \((\sqrt2-1)/2\). Subtraction leaves \(2\sqrt2-(\sqrt2-1)/2=(3\sqrt2+1)/2\).`,
  },
  {
    id: 21373, number: 1310, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 23 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Triangle Inequality"],
    question: String.raw`Given \(\operatorname{Re}(z_n)=n^2\), \(\operatorname{Im}(\sum_{n=1}^4z_n)=40\), and \(z_1,z_2,z_3,z_4\) are chosen such that \(\lvert z_1\rvert+\lvert z_2\rvert+\lvert z_3\rvert+\lvert z_4\rvert\) is minimized, what is \(\lvert z_3\rvert\)?`,
    choices: [String.raw`\(9\)`, String.raw`\(12\)`, String.raw`\(15\)`, String.raw`\(18\)`, "NOTA"], answer: "C",
    solution: String.raw`Treat the four numbers as vectors and add them end to end. Their total horizontal displacement is \(1^2+2^2+3^2+4^2=30\) and the vertical displacement is \(40\). By the triangle inequality the sum of lengths is at least \(\sqrt{30^2+40^2}=50\).

Equality requires all vectors to point in the same direction. This is attainable by assigning \(z_n\) imaginary part \(\frac43n^2\), which sums to \(40\). Thus \(z_3=9+12i\), giving \(\lvert z_3\rvert=\sqrt{9^2+12^2}=15\).`,
  },
  {
    id: 21374, number: 1311, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 24 },
    topic: "Complex Numbers", difficulty: 5, methods: ["Roots of Unity", "Vieta's Formulas"],
    question: String.raw`Let \(w=e^{\pi i/8}\). Evaluate \(\displaystyle\sum_{\substack{1\le k<l<m<n\le16\\k,l,m,n\notin\{1,5,9,13\}}}w^{k+l+m+n}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(i\)`, String.raw`\(-1\)`, String.raw`\(-i\)`, "NOTA"], answer: "B",
    solution: String.raw`The powers \(w^1,\ldots,w^{16}\) are all the roots of \(x^{16}-1=(x^4-1)(x^4-i)(x^4+1)(x^4+i)\). The excluded powers have indices congruent to \(1\) modulo \(4\), so their fourth powers equal \(i\). They are precisely the roots of \(x^4-i\).

Removing that factor gives the monic polynomial with the twelve allowed roots, \((x^8-1)(x^4+i)=x^{12}+ix^8-x^4-i\). Each term \(w^{k+l+m+n}\) is a product of four different allowed roots, and the increasing indices count each choice once.

By Vieta’s formulas the sum is \((-1)^4\) times the coefficient of \(x^{12-4}\), which is \(i\).`,
  },
  {
    id: 21375, number: 1312, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 25 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Roots of Unity"],
    question: String.raw`In the complex plane, Alex has an equilateral triangle with vertices \(a=1,b=e^{2\pi i/3},c=e^{4\pi i/3}\). He translates the triangle \(2\) units to the right, then rotates it \(\pi/3\) radians about the point \(1+i\), forming the new triangle with vertices \(a',b',c'\). What is \((a'-b')^2+(b'-c')^2+(c'-a')^2\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(\sqrt3\)`, String.raw`\(3\)`, String.raw`\(9\)`, "NOTA"], answer: "E",
    solution: String.raw`Let \(w=e^{2\pi i/3}\). The original differences are \(1-w\), \(w-w^2=w(1-w)\) and \(w^2-1=w^2(1-w)\). Their squares sum to \((1-w)^2(1+w^2+w^4)=0\), since \(w^4=w\) and \(1+w+w^2=0\).

A common translation cancels from every difference. Rotating about \(1+i\) subtracts the center, multiplies by \(e^{\pi i/3}\) and adds the center back. Thus the new sum of squares is \(e^{2\pi i/3}\) times the original zero, so none of the choices matches.`,
  },
  {
    id: 21376, number: 1313, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 26 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Roots of Unity"],
    question: String.raw`Let the solutions to \(z^4+z^3+z^2+z+1=0\) be \(z_1,z_2,z_3,z_4\). What is \(\sum_{n=1}^4(z_n^3+z_n^9)\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "A",
    solution: String.raw`Multiplying the polynomial by \(z-1\) gives \(z^5-1\). Thus the roots are \(w,w^2,w^3,w^4\) for \(w=e^{2\pi i/5}\), with sum \(-1\) because the five fifth roots sum to zero.

Multiplication by either \(3\) or \(9\) permutes the four nonzero residues modulo \(5\), since both are relatively prime to \(5\). Cubing the roots and raising them to the ninth power therefore each give the same set. The total is \(-1-1=-2\).`,
  },
  {
    id: 21377, number: 1314, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 27 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Roots of Unity"],
    question: String.raw`Let \(w=e^{2\pi i/5}\). What is \((1+w)(1+w^2)(1+w^3)(1+w^4)(1+w^5)\)?`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "D",
    solution: String.raw`The five powers \(w,w^2,\ldots,w^5\) include \(w^5=1\) and are exactly the roots of \(P(x)=x^5-1\). Hence \(P(x)=\prod_{j=1}^5(x-w^j)\). Evaluating at \(x=-1\) gives \(-2=\prod_{j=1}^5(-1-w^j)\). Factoring out five minus signs shows the requested product is \(-P(-1)=2\).`,
  },
  {
    id: 21378, number: 1315, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 28 },
    topic: "Combinatorics", difficulty: 2, methods: ["Generating Functions"],
    question: String.raw`Generating functions are a clever way to represent counting scenarios using polynomials. For example, if we expanded \((1+x)^4\) and combined like terms, one term would be \(6x^2\), meaning, when flipping \(4\) coins that can land heads or tails, there are \(6\) ways to get \(2\) heads. Similarly, \((x+x^2+x^3+x^4+x^5+x^6)^2\) represents the outcomes of the sum of a pair of dice.

How many ways can we get an even number of heads when flipping \(8\) coins? (Hint: use the generating function \(f(x)=(1+x)^8=a_0+a_1x+a_2x^2+\cdots+a_7x^7+a_8x^8\), plug in values for \(f(1)\) and \(f(-1)\) and see what information you can determine about the coefficients \(a_n\))`,
    choices: [String.raw`\(64\)`, String.raw`\(96\)`, String.raw`\(128\)`, String.raw`\(144\)`, "NOTA"], answer: "C",
    solution: String.raw`In each factor \(1+x\), taking \(1\) represents tails and taking \(x\) represents heads. The coefficient \(a_n\) therefore counts the outcomes with \(n\) heads. In \(f(1)+f(-1)\) each even power contributes twice its coefficient, while every odd power cancels.

The required count including zero heads is \(a_0+a_2+a_4+a_6+a_8=\frac{f(1)+f(-1)}2=\frac{2^8+0^8}2=128\).`,
  },
  {
    id: 21379, number: 1316, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 29 },
    topic: "Combinatorics", difficulty: 4, methods: ["Generating Functions", "Roots of Unity"],
    question: String.raw`Generating functions are a clever way to represent counting scenarios using polynomials. For example, if we expanded \((1+x)^4\) and combined like terms, one term would be \(6x^2\), meaning, when flipping \(4\) coins that can land heads or tails, there are \(6\) ways to get \(2\) heads. Similarly, \((x+x^2+x^3+x^4+x^5+x^6)^2\) represents the outcomes of the sum of a pair of dice.

The number of ways we can get a number of heads that is a multiple of \(3\) when flipping \(25\) coins can be expressed as \(\frac{2^{25}+x}{3}\). What is the sum of the digits of \(\lvert x\rvert\)? (Hint: extend the even-heads technique of averaging \(f(1)\) and \(f(-1)\) to the complex plane, think about roots of unity)`,
    choices: [String.raw`\(1\)`, String.raw`\(4\)`, String.raw`\(7\)`, String.raw`\(9\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(f(t)=(1+t)^{25}\) and \(w=e^{2\pi i/3}\). The coefficient of \(t^k\) counts outcomes with \(k\) heads. In \(f(1)+f(w)+f(w^2)\) this coefficient is multiplied by \(1+w^k+w^{2k}\). If \(3\mid k\), the multiplier is \(3\). Otherwise it is a rearrangement of \(1+w+w^2=0\).

The desired number is therefore \(\frac{2^{25}+(1+w)^{25}+(1+w^2)^{25}}3\). Since \(1+w=e^{i\pi/3}\) and \(1+w^2=e^{-i\pi/3}\), their twenty-fifth powers are unchanged because \(25\equiv1\pmod6\). Their sum is \(2\cos(\pi/3)=1\). Thus \(x=1\), whose digit sum is \(1\).`,
  },
  {
    id: 21380, number: 1317, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 30 },
    topic: "Combinatorics", difficulty: 5, methods: ["Generating Functions", "Roots of Unity"],
    question: String.raw`Generating functions are a clever way to represent counting scenarios using polynomials. For example, if we expanded \((1+x)^4\) and combined like terms, one term would be \(6x^2\), meaning, when flipping \(4\) coins that can land heads or tails, there are \(6\) ways to get \(2\) heads. Similarly, \((x+x^2+x^3+x^4+x^5+x^6)^2\) represents the outcomes of the sum of a pair of dice.

The number of subsets of \(\{1,2,3,4,5,\ldots,20\}\) that sum to a multiple of \(5\) can be expressed as \(\frac{2^{20}+x}{5}\). What is the sum of the digits of \(\lvert x\rvert\)? (Hint: you may want to draw inspiration from the techniques of generating functions and roots of unity.)`,
    choices: [String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(7\)`, String.raw`\(10\)`, "NOTA"], answer: "D",
    solution: String.raw`Use \(f(t)=\prod_{j=1}^{20}(1+t^j)\). Choosing \(1\) omits \(j\) and choosing \(t^j\) includes it, so the coefficient of \(t^s\) counts subsets summing to \(s\), including the empty subset at \(s=0\).

Let \(w=e^{2\pi i/5}\). Averaging \(f(1),\allowbreak f(w),\allowbreak f(w^2),\allowbreak f(w^3),\allowbreak f(w^4)\) keeps just the required coefficients. Indeed \(\sum_{k=0}^4 w^{ks}\) equals \(5\) if \(5\mid s\) and otherwise vanishes by the geometric series formula.

We have \(f(1)=2^{20}\). For any other fifth root \(u\), every block of five consecutive exponents gives all five fifth roots. Since \(\prod_{j=1}^5(t-u^j)=t^5-1\), evaluating at \(t=-1\) gives \(\prod_{j=1}^5(1+u^j)=2\). There are four blocks, so \(f(u)=2^4=16\).

The count is \((2^{20}+4\cdot16)/5\), hence \(x=64\) and the digit sum is \(6+4=10\).`,
  },
];
