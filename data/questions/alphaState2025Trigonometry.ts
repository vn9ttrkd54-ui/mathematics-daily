import type { Question } from "@/types/question";

export const alphaState2025TrigonometryQuestions: Question[] = [
  {
    id: 21441, number: 1378, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 1 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Find the sum of: \(\cos(2190^\circ)+\sin(3480^\circ)\).`,
    choices: [String.raw`\(-\frac{\sqrt3}2+\frac12\)`, String.raw`\(-0.5\)`, String.raw`\(0\)`, String.raw`\(\frac{\sqrt3}2-\frac12\)`, "NOTA"], answer: "C",
    solution: String.raw`Both functions have period \(360^\circ\). Since \(2190^\circ=6(360^\circ)+30^\circ\), the cosine is \(\cos30^\circ=\sqrt3/2\). Also \(3480^\circ=10(360^\circ)-120^\circ\), so the sine is \(\sin(-120^\circ)=-\sin60^\circ=-\sqrt3/2\). The terms cancel, giving \(0\).`,
  },
  {
    id: 21442, number: 1379, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`A right triangle contains an angle \(x\) such that \(\sin(x)=0.8\). Find \(\cot(x)\).`,
    choices: [String.raw`\(\frac34\)`, String.raw`\(\frac53\)`, String.raw`\(\frac45\)`, String.raw`\(\frac43\)`, "NOTA"], answer: "A",
    solution: String.raw`The angle \(x\) is acute since it belongs to a right triangle and its sine is less than \(1\). Thus \(\cos x\) is positive. By the Pythagorean identity \(\cos x=\sqrt{1-0.8^2}=\sqrt{0.36}=0.6\). Therefore \(\cot x=\cos x/\sin x=0.6/0.8=3/4\).`,
  },
  {
    id: 21443, number: 1380, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 3 },
    topic: "Trigonometry", difficulty: 1, methods: ["Law of Sines"],
    question: String.raw`Triangle \(XYZ\) has the following dimensions: \(XY=10\), \(\sin(z)=0.5\), \(\sin(y)=0.8\). Angle \(z\) is opposite \(XY\) and angle \(y\) is opposite \(XZ\). Find \(XZ\).`,
    choices: [String.raw`\(12\)`, String.raw`\(16\)`, String.raw`\(20\)`, String.raw`\(25\)`, "NOTA"], answer: "B",
    solution: String.raw`The law of sines pairs each side with its opposite angle, so \(\frac{XY}{\sin z}=\frac{XZ}{\sin y}\). Substituting gives \(10/0.5=XZ/0.8\). Both side-to-sine ratios are therefore \(20\), giving \(XZ=20(0.8)=16\).`,
  },
  {
    id: 21444, number: 1381, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 4 },
    topic: "Geometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    question: String.raw`A triangle \(CAP\) is inscribed in a circle in such a way that one of the sides is also the longest chord of the circle. The other two sides measure \(x\) and \(2x\) respectively. Find the distance from the center of the circle to the centroid of the triangle.`,
    choices: [String.raw`\(\frac{x\sqrt5}6\)`, String.raw`\(\frac{x\sqrt5}2\)`, String.raw`\(\frac{2x\sqrt5}{15}\)`, String.raw`\(\frac{x\sqrt5}3\)`, "NOTA"], answer: "A",
    solution: String.raw`The longest chord is a diameter. An inscribed angle subtending a diameter is a right angle, so \(x\) and \(2x\) are the legs and the diameter is \(\sqrt{x^2+(2x)^2}=x\sqrt5\).

The median from the right angle ends at the center of the circle, the midpoint of the hypotenuse. Its length is the radius \(x\sqrt5/2\). The centroid divides a median in a \(2:1\) ratio from the vertex, leaving one third of the median between it and the center. This distance is \(x\sqrt5/6\).`,
  },
  {
    id: 21445, number: 1382, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 1, methods: ["Law of Sines"],
    question: String.raw`Triangle \(BAC\) has side lengths \(AB=12\), \(\angle A=\frac\pi3\), \(\angle C=\frac\pi4\), find the length of \(BC\).`,
    choices: [String.raw`\(4\sqrt6\)`, String.raw`\(6\sqrt2\)`, String.raw`\(6\sqrt3\)`, String.raw`\(6\sqrt6\)`, "NOTA"], answer: "D",
    solution: String.raw`The side \(AB\) is opposite angle \(C\), and \(BC\) is opposite angle \(A\). The law of sines gives \(\frac{BC}{\sin(\pi/3)}=\frac{12}{\sin(\pi/4)}\). Thus \(BC=12\frac{\sqrt3/2}{\sqrt2/2}=12\frac{\sqrt6}2=6\sqrt6\).`,
  },
  {
    id: 21446, number: 1383, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 6 },
    topic: "Trigonometry", difficulty: 2, methods: ["Sum-to-Product Identity"],
    question: String.raw`Compute \(\cos(\frac\pi{12})+\cos(\frac{5\pi}{12})\).`,
    choices: [String.raw`\(\frac{\sqrt6}2\)`, String.raw`\(\frac{3\sqrt3}2\)`, String.raw`\(\frac{\sqrt6+\sqrt2}4\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`Use \(\cos a+\cos b=2\cos((a+b)/2)\cos((a-b)/2)\). Taking \(a=5\pi/12\) and \(b=\pi/12\) gives half-sum \(\pi/4\) and half-difference \(\pi/6\). The result is \(2\cos(\pi/4)\cos(\pi/6)=2\cdot\frac{\sqrt2}2\cdot\frac{\sqrt3}2=\frac{\sqrt6}2\).`,
  },
  {
    id: 21447, number: 1384, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 7 },
    topic: "Geometry", difficulty: 3, methods: ["Pythagorean Theorem"],
    question: String.raw`Captain Jack Sparrow is trying to find hidden treasure using the following instructions:

Move \(10\) units north of the origin, rotate \(45^\circ\) and travel \(8\) units, rotate \(90^\circ\) and travel \(8\) units. Sparrow travels back to origin, find the total area of the region covered by him. All angle movements are in the counter-clockwise direction, rotate relative to the direction Jack travels in.`,
    choices: [String.raw`\(32+40\sqrt2\)`, String.raw`\(32+20\sqrt2\)`, String.raw`\(64+20\sqrt2\)`, String.raw`\(64+40\sqrt2\)`, "NOTA"], answer: "A",
    solution: String.raw`The first stop is \((0,10)\). Turning \(45^\circ\) counterclockwise from north sends Jack northwest, and the next \(90^\circ\) turn sends him southwest. The two lengths of \(8\) each contribute \(4\sqrt2\) units west and their vertical changes cancel. Thus the third stop is \((-8\sqrt2,10)\).

Join the first and third stops. The two legs of length \(8\) form an isosceles right triangle of area \(\frac12(8)(8)=32\). The other triangle has perpendicular legs \(10\) and \(8\sqrt2\), giving area \(40\sqrt2\). The total is \(32+40\sqrt2\).`,
  },
  {
    id: 21448, number: 1385, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 8 },
    topic: "Trigonometry", difficulty: 2, methods: ["Law of Cosines", "Angle Bisector Theorem"],
    question: String.raw`A triangle \(FCB\) exists such that \(FC=10\), \(FB=6\) and \(\angle BFC=120^\circ\). A point \(D\) is made on \(CB\), making angles \(CFD\) and \(BFD\) congruent. Find \(CD\).`,
    choices: [String.raw`\(\frac{31}4\)`, String.raw`\(8\)`, String.raw`\(\frac{35}4\)`, String.raw`\(9\)`, "NOTA"], answer: "C",
    solution: String.raw`First solve for \(CB\) using the law of cosines. We have \(CB^2=10^2+6^2-2(10)(6)\cos120^\circ=136-120(-1/2)=196\), so \(CB=14\).

Since \(FD\) bisects the angle at \(F\), the angle bisector theorem gives \(CD:DB=FC:FB=10:6\). Write \(CD=x\) and \(DB=14-x\). Then \(6x=10(14-x)\), giving \(x=140/16=35/4\).`,
  },
  {
    id: 21449, number: 1386, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 9 },
    topic: "Geometry", difficulty: 3, methods: ["Pythagorean Theorem"],
    question: String.raw`A right triangle has an altitude to the hypotenuse measuring \(8\) cm. If the vertical leg of the right triangle measures \(15\) cm, the measure of the other leg can be written as \(\frac{a\sqrt b}c\). Compute \(a+b-c\), where \(a\) and \(c\) are positive coprime integers and \(b\) is square-free.`,
    choices: [String.raw`\(80\)`, String.raw`\(120\)`, String.raw`\(240\)`, String.raw`\(381\)`, "NOTA"], answer: "B",
    solution: String.raw`Label the other leg \(x\) and the angle opposite the side of length \(15\) as \(\theta\). The hypotenuse has length \(\sqrt{x^2+225}\). The altitude divides the triangle into two smaller right triangles, so the same angle gives \(\sin\theta=8/x=15/\sqrt{x^2+225}\).

Cross-multiply and square to get \(225x^2=64(x^2+225)\), hence \(161x^2=14400\). The positive length is \(x=120/\sqrt{161}=120\sqrt{161}/161\). Since \(161=7\cdot23\) is square-free and coprime to \(120\), the requested value is \(120+161-161=120\).`,
  },
  {
    id: 21450, number: 1387, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 10 },
    topic: "Trigonometry", difficulty: 2, methods: ["Hyperbolic Functions"],
    question: String.raw`Which of the following statements is true:

I. \(\tan(x)\) is continuous on the interval \(0<x\le\frac\pi2\)

II. \(\cos(x)+\sin(x)>1\) on the interval \(0<x<\frac\pi2\)

III. \(\lim_{x\to\infty}\tanh(x)\) AND \(\lim_{x\to-\infty}\tanh(x)\) both equal \(1\).`,
    choices: ["I only", "II only", "II & III only", "I, II & III", "NOTA"], answer: "B",
    solution: String.raw`I is false because \(\tan x\) is undefined at the included endpoint \(\pi/2\).

II is true because sine and cosine are both positive in the open first quadrant. Hence \((\sin x+\cos x)^2=1+2\sin x\cos x>1\), and the positive sum exceeds \(1\).

For III write \(\tanh x=(e^{2x}-1)/(e^{2x}+1)\). As \(x\to\infty\) the ratio tends to \(1\), while as \(x\to-\infty\) it tends to \(-1\). Thus III is false and only II holds.`,
  },
  {
    id: 21451, number: 1388, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 11 },
    topic: "Trigonometry", difficulty: 3, methods: ["Trigonometric Identities"],
    question: String.raw`\(\frac{\sec^2x+\tan^2x}{\sin^2x}\) can be re-written as \((\frac{1+\sin x}{a})^2-\frac2{a\cos x}\). What is the positive value of \(a\) for \(0<x<\frac\pi2\)?`,
    choices: [String.raw`\(\sin(2x)\)`, String.raw`\(\tan(x)\)`, String.raw`\(\cos(2x)\)`, String.raw`\(\sin(x)\)`, "NOTA"], answer: "E",
    solution: String.raw`Write \(s=\sin x\) and \(c=\cos x\). The left side becomes \((1+s^2)/(s^2c^2)\). The square \((1+s)^2\) introduces the extra term \(2s\), so rewrite the fraction as \(\frac{(1+s)^2}{s^2c^2}-\frac{2s}{s^2c^2}=(\frac{1+s}{sc})^2-\frac2{(sc)c}\).

This gives \(a=sc=\frac12\sin(2x)\), which is absent from the choices. It is the unique positive solution because multiplying the original equality by \(a^2\) gives a quadratic in \(a\) with positive leading coefficient and negative constant term, so its roots have opposite signs.`,
  },
  {
    id: 21452, number: 1389, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 12 },
    topic: "Trigonometry", difficulty: 3, methods: ["Double-Angle Identity"],
    question: String.raw`Which of the following are equivalent: \(\sin x\prod_{h=0}^k(\cos(2^hx))\).`,
    choices: [String.raw`\(\frac{\sin(2^kx)}{2^k}\)`, String.raw`\(\frac{\cos(2^kx)}{2^k}\)`, String.raw`\(\frac{\sin(2^{k+1}x)}{2^{k+1}}\)`, String.raw`\(\frac{\sin(2^{k-1}x)}{2^{k+1}}\)`, "NOTA"], answer: "C",
    solution: String.raw`The product starts with \(\sin x\cos x=\sin(2x)/2\). Multiplying next by \(\cos(2x)\) gives \(\sin(4x)/4\), then multiplying by \(\cos(4x)\) gives \(\sin(8x)/8\).

At every step \(\sin u\cos u=\sin(2u)/2\) doubles the angle and the denominator. Since \(h=0\) through \(h=k\) gives \(k+1\) cosine factors, the result is \(\sin(2^{k+1}x)/2^{k+1}\).`,
  },
  {
    id: 21453, number: 1390, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 13 },
    topic: "Vectors", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`A vector is given as \(\langle8,15\rangle\), when converted to polar has a radius \(r\). Compute \((\frac{\tan^2\theta}{\sec\theta\sin\theta\cot\theta})\), \(\theta\) is the angle constructed between the vector and the \(x\)-axis.`,
    choices: [String.raw`\(\frac{64}{289}\)`, String.raw`\(\frac{120}{289}\)`, String.raw`\(\frac{225}{64}\)`, String.raw`\(\frac{15}{17}\)`, "NOTA"], answer: "C",
    solution: String.raw`By the Pythagorean theorem \(r=\sqrt{8^2+15^2}=17\), so \(\sin\theta=15/17\) and \(\cos\theta=8/17\). The denominator reduces to \(\frac1{\cos\theta}\sin\theta\frac{\cos\theta}{\sin\theta}=1\). Thus the expression is \(\tan^2\theta=(15/8)^2=225/64\).`,
  },
  {
    id: 21454, number: 1391, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 14 },
    topic: "Trigonometry", difficulty: 3, methods: ["Law of Sines"],
    question: String.raw`Triangle \(ABC\) has length \(AB=8\), \(\angle A=\frac\pi6\), \(\angle C=\frac\pi4\). Find the area of triangle \(ABC\).`,
    choices: [String.raw`\(4\sqrt3+8\)`, String.raw`\(8\sqrt3+16\)`, String.raw`\(16\sqrt2\)`, String.raw`\(8\sqrt3+8\)`, "NOTA"], answer: "D",
    solution: String.raw`The law of sines gives \(BC=8\sin30^\circ/\sin45^\circ=4\sqrt2\). The angle between \(AB\) and \(BC\) is \(B=180^\circ-30^\circ-45^\circ=105^\circ\).

Since \(\sin105^\circ=\sin75^\circ=\sin(45^\circ+30^\circ)=(\sqrt6+\sqrt2)/4\), the area is \(\frac12(8)(4\sqrt2)\frac{\sqrt6+\sqrt2}{4}=4\sqrt{12}+8=8\sqrt3+8\).`,
  },
  {
    id: 21455, number: 1392, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 15 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Reflection"],
    question: String.raw`The graph of \(\arccos(x)\) and \(\arcsin(x)\) reflect each other about \(y=k\). Find \(k\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi2\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(\theta=\arcsin x\), so \(-\pi/2\le\theta\le\pi/2\). Then \(\cos(\pi/2-\theta)=x\), and \(\pi/2-\theta\) lies in \([0,\pi]\), the range of arccosine. Thus \(\arccos x+\arcsin x=\pi/2\). The reflection line is halfway between those two heights for every \(x\), giving \(k=(\pi/2)/2=\pi/4\).`,
  },
  {
    id: 21456, number: 1393, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 16 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant"],
    question: String.raw`Matrix \(A=\begin{bmatrix}0&-1&\sec^2x\\1&\cot^2x&0\\\sin x&-1&1\end{bmatrix}\), find the sum of the \(x\)-values where the determinant of \(A\) equals \(0\) on the interval \(0\le x\le\pi\).`,
    choices: [String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\frac{3\pi}4\)`, String.raw`\(\frac{5\pi}2\)`, "NOTA"], answer: "E",
    solution: String.raw`The entries require both \(\sin x\) and \(\cos x\) nonzero, excluding \(0,\pi/2,\pi\). Expanding along the first row gives \(\det A=1+\sec^2x(-1-\sin x\cot^2x)\). Since \(\sec^2x\sin x\cot^2x=1/\sin x\), this reduces to \(1-\sec^2x-\csc x\).

At all admissible points \(\sec^2x\ge1\) and \(\csc x>0\), so the determinant is strictly negative. There are no qualifying values, and the empty sum \(0\) is absent from the choices.`,
  },
  {
    id: 21457, number: 1394, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 17 },
    topic: "Parametric", difficulty: 3, methods: ["Trigonometric Identities", "Double-Angle Identity"],
    question: String.raw`Two parametric equations are defined as:

\(x(t)=\cos t(1-4\sin^2 t)\)

\(y(t)=\sin t(1-4\cos^2 t)\)

Find the sum of the values of \(t\) that satisfy \(x^2(t)-y^2(t)=\frac12\) where \(0\le t\le\pi\).`,
    choices: [String.raw`\(\frac{5\pi}2\)`, String.raw`\(3\pi\)`, String.raw`\(\frac{13\pi}4\)`, String.raw`\(\frac{7\pi}2\)`, "NOTA"], answer: "B",
    solution: String.raw`Replace \(\sin^2t\) by \(1-\cos^2t\) in the first equation to get \(x(t)=4\cos^3t-3\cos t=\cos3t\). Similarly \(y(t)=4\sin^3t-3\sin t=-\sin3t\).

The difference of squares becomes \(\cos^2(3t)-\sin^2(3t)=\cos6t\). Solving \(\cos6t=1/2\) for \(0\le6t\le6\pi\) gives \(6t=\frac\pi3, \frac{5\pi}3,\frac{7\pi}3,\frac{11\pi}3,\frac{13\pi}3,\frac{17\pi}3\).

Divide by \(6\) and sum to obtain \((1+5+7+11+13+17)\pi/18=3\pi\).`,
  },
  {
    id: 21458, number: 1395, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 18 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`Andrew is creating a program that can make a sinusoidal curve using a pencil, starting at the relative maximum. The pencil reaches the next relative minimum of the curve in \(1.5\) seconds, and the curve itself has an amplitude of \(10\) cm. The pen started writing \(1\) second after due to a technical issue. Based on the given information, what could be the equation of the curve described above (units are in cm and seconds)?`,
    choices: [String.raw`\(y=10\cos(\frac{2\pi}3x-1)\)`, String.raw`\(y=5\cos(\frac{2\pi}3x-\frac{2\pi}3)\)`, String.raw`\(y=10\cos(\frac{2\pi}3x-\frac{2\pi}3)\)`, String.raw`\(y=-10\cos(\frac{4\pi}3x-\frac\pi3)\)`, "NOTA"], answer: "C",
    solution: String.raw`A maximum to the next minimum takes half a cycle, so the period is \(2(1.5)=3\) seconds and the angular frequency is \(2\pi/3\). Positive cosine starts at its maximum when the argument is zero.

For amplitude \(10\) and a start delayed until \(x=1\), use \(y=10\cos(\frac{2\pi}3(x-1))\). Distributing gives \(y=10\cos(\frac{2\pi}3x-\frac{2\pi}3)\). Its next minimum occurs at \(x=2.5\) as required.`,
  },
  {
    id: 21459, number: 1396, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 19 },
    topic: "Trigonometry", difficulty: 2, methods: ["Difference of Squares"],
    question: String.raw`\((\csc(x)+\sec(x))(\sin(x)-\cos(x))\) can be simplified into \(\frac{(a+1)(a-1)}a\). Find \(a\).`,
    choices: [String.raw`\(\sin(x)\)`, String.raw`\(\cos(x)\)`, String.raw`\(\tan(x)\)`, String.raw`\(\cot(x)\)`, "NOTA"], answer: "C",
    solution: String.raw`Combine the reciprocals to get \(\csc x+\sec x=(\sin x+\cos x)/(\sin x\cos x)\). Multiplying by \(\sin x-\cos x\) produces a difference of squares, giving \(\frac{\sin^2x-\cos^2x}{\sin x\cos x}\).

Divide numerator and denominator by \(\cos^2x\) to obtain \(\frac{\tan^2x-1}{\tan x}=\frac{(\tan x+1)(\tan x-1)}{\tan x}\). Thus the listed expression that works is \(a=\tan x\).`,
  },
  {
    id: 21460, number: 1397, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 20 },
    topic: "Geometry", difficulty: 4, methods: ["Law of Sines"],
    question: String.raw`A quadrilateral with vertices in order \(B,A,C,D\) has \(3\) of the vertices on the edge of a circle and the other vertex, \(D\), at the center of the circle. The center makes a sector with two of the other points \((B,C)\) with angle of \(300^\circ\). The diameter \(Y\) on the line \(AD\) intersects \(BC\) perpendicularly, and \(A\) lies on the major arc \(BC\). If the side length \(AB\) measures \(6\), find the area of the quadrilateral.`,
    choices: [String.raw`\(36-18\sqrt3\)`, String.raw`\(18\sqrt3+18\)`, String.raw`\(18\sqrt3+9\)`, String.raw`\(36+18\sqrt3\)`, "NOTA"], answer: "A",
    solution: String.raw`The minor arc \(BC\) measures \(360^\circ-300^\circ=60^\circ\). A diameter perpendicular to the chord bisects both arcs. Since \(A\) is on the major arc, the central angles \(\angle BDA\) and \(\angle ADC\) each measure \(300^\circ/2=150^\circ\).

The diagonal \(AD\) divides the concave quadrilateral into two congruent isosceles triangles. In \(\triangle ABD\), the equal radii \(AD=BD=r\) give base angles \((180^\circ-150^\circ)/2=15^\circ\). By the law of sines, \(r/\sin15^\circ=6/\sin150^\circ\), so \(r=12\sin15^\circ=3(\sqrt6-\sqrt2)\).

Each triangle has area \(\frac12r^2\sin150^\circ=r^2/4\). Doubling gives \(r^2/2=9(8-4\sqrt3)/2=36-18\sqrt3\).`,
  },
  {
    id: 21461, number: 1398, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 21 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Arguments of Complex Numbers", "De Moivre's Theorem"],
    question: String.raw`Find \(\operatorname{Arg}((\sqrt6(1-i)-\sqrt2(1+i))^{2025})\), given that it is in the range \((-\pi,\pi]\).`,
    choices: [String.raw`\(-\frac{3\pi}4\)`, String.raw`\(-\frac\pi4\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac{3\pi}4\)`, "NOTA"], answer: "C",
    solution: String.raw`The base is \((\sqrt6-\sqrt2)-i(\sqrt6+\sqrt2)\). Its modulus is \(\sqrt{(8-4\sqrt3)+(8+4\sqrt3)}=4\). After dividing by \(4\), the real and imaginary parts are \(\cos75^\circ\) and \(-\sin75^\circ\), so its argument is \(-5\pi/12\).

The power multiplies the argument by \(2025\). Every \(24\) multiples of \(-5\pi/12\) contribute \(-10\pi\), a whole number of turns. Since \(2025=24(84)+9\), reduce to \(-45\pi/12=-15\pi/4\). Adding \(4\pi\) gives the principal argument \(\pi/4\).`,
  },
  {
    id: 21462, number: 1399, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 22 },
    topic: "Function Analysis", difficulty: 4, methods: ["Rationalization"],
    question: String.raw`Find the range of the following equation: \(y=\frac{\sqrt{\sin x}}{1-\sqrt{\cos x}}\).`,
    choices: [String.raw`\((-\infty,\infty)\)`, String.raw`\((0,\infty)\)`, String.raw`\([-1,1]\)`, String.raw`\([1,\infty)\)`, "NOTA"], answer: "D",
    solution: String.raw`Both sine and cosine must be nonnegative, and \(\cos x=1\) is excluded. By periodicity we may use \(0<x\le\pi/2\). In this interval \(\sqrt{\sin x}\ge\sin x\) and \(\sqrt{\cos x}\ge\cos x\). Also \((\sin x+\cos x)^2=1+2\sin x\cos x\ge1\), so \(\sqrt{\sin x}+\sqrt{\cos x}\ge1\).

The denominator is positive, hence \(y\ge1\), with equality at \(\pi/2\). Rationalizing and using \(1-\cos x=\sin^2x/(1+\cos x)\) gives \(y=\frac{(1+\sqrt{\cos x})(1+\cos x)}{(\sin x)^{3/2}}\). As \(x\to0^+\) the numerator approaches \(4\) and the denominator approaches \(0\) from above, so \(y\) grows without bound. Continuity gives every value in \([1,\infty)\).`,
  },
  {
    id: 21463, number: 1400, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 23 },
    topic: "Trigonometry", difficulty: 3, methods: ["Real and Imaginary Parts"],
    question: String.raw`State the solution to this equation in general form, where \(n\) is an integer:

\(-\cos(2x)-2i\sqrt3\cos^5(x)=((\cos^2(x))(\cos(x)-i\sqrt3))^2+\cos^2(x)\)`,
    choices: [String.raw`\(\pi+2\pi n\)`, String.raw`\(\frac\pi2+\pi n\)`, String.raw`\(\pi n\)`, String.raw`\(\frac\pi4+\pi n\)`, "NOTA"], answer: "C",
    solution: String.raw`Put \(c=\cos x\). Using \(\cos2x=2c^2-1\), the left side is \(1-2c^2-2i\sqrt3c^5\). The right side expands to \(c^4(c^2-2i\sqrt3c-3)+c^2\).

The imaginary terms cancel exactly. What remains is \(1-2c^2=c^6-3c^4+c^2\), giving \(c^6-3c^4+3c^2-1=(c^2-1)^3=0\). Thus \(\cos^2x=1\), or \(\cos x=\pm1\), and the full solution is \(x=\pi n\) for \(n\in\mathbb Z\).`,
  },
  {
    id: 21464, number: 1401, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 24 },
    topic: "Trigonometry", difficulty: 2, methods: ["Half-Angle Identity"],
    question: String.raw`Compute \(\sin(\frac\pi{24})\).`,
    choices: [String.raw`\(\frac{\sqrt{2-\sqrt{2+\sqrt3}}}2\)`, String.raw`\(\frac{\sqrt{2+\sqrt{2+\sqrt3}}}2\)`, String.raw`\(\frac{\sqrt{2+\sqrt{2-\sqrt3}}}2\)`, String.raw`\(\frac{\sqrt{2-\sqrt{2-\sqrt3}}}2\)`, "NOTA"], answer: "A",
    solution: String.raw`Both \(\pi/12\) and \(\pi/24\) are in the first quadrant, so the positive square roots apply. First use the cosine half-angle formula to find \(\cos(\pi/12)=\sqrt{\frac{1+\cos(\pi/6)}2}=\frac{\sqrt{2+\sqrt3}}2\).

Now use the sine half-angle formula to get \(\sin(\pi/24)=\sqrt{\frac{1-\cos(\pi/12)}2}=\frac{\sqrt{2-\sqrt{2+\sqrt3}}}2\).`,
  },
  {
    id: 21465, number: 1402, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 25 },
    topic: "Limits", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`\(\displaystyle\lim_{x\to0}\frac{-\sin(3x)+3\sin x}{4x^3}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(-1\)`, String.raw`\(\infty\)`, "NOTA"], answer: "B",
    solution: String.raw`Direct substitution gives the indeterminate form \(0/0\). Use the triple-angle identity \(\sin3x=3\sin x-4\sin^3x\) to simplify the numerator to \(4\sin^3x\). For \(x\ne0\) the quotient is \((\sin x/x)^3\). The standard radian limit \(\lim_{x\to0}\sin x/x=1\) gives the answer \(1^3=1\).`,
  },
  {
    id: 21466, number: 1403, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 26 },
    topic: "Trigonometry", difficulty: 3, methods: ["Trigonometric Identities"],
    question: String.raw`A triangle \(ABC\) has two angles defined as \(a\) and \(b\), opposite their respective sides. Assume \(A=a=\alpha\) and \(B=b=\beta\). Given that the sum of \(a\) and \(b\) is \(\frac\pi3\), find the following: \(\frac{\tan^2\alpha+\tan^2\beta+\tan^2\alpha\tan^2\beta+1}{1-2\tan\alpha\tan\beta+\tan^2\alpha\tan^2\beta}\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(6\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(u=\tan\alpha\) and \(v=\tan\beta\). The denominator is \((1-uv)^2\). In the numerator, \((u+v)^2+(1-uv)^2=u^2+v^2+u^2v^2+1\) because the cross terms cancel.

Dividing gives \(1+(\frac{u+v}{1-uv})^2=1+\tan^2(\alpha+\beta)\) by the tangent addition formula. Since \(\alpha+\beta=\pi/3\), this is \(\sec^2(\pi/3)=1/(1/2)^2=4\).`,
  },
  {
    id: 21467, number: 1404, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 27 },
    topic: "Geometry", difficulty: 3, methods: ["Arc Length", "Pythagorean Theorem"],
    question: String.raw`A sector of a circle with radius \(r\), that forms an angle \(x\) in radians, is folded into a cone with radius \(R\). Find the volume of the cone in terms of \(r\) and \(x\).`,
    choices: [String.raw`\(\frac{r^3x^2\sqrt{4\pi^2-x^2}}{24\pi^2}\)`, String.raw`\(\frac{r^3x^2\sqrt{4\pi^2-x^2}}{8\pi^2}\)`, String.raw`\(\frac{r^3x^2\sqrt{2\pi^2-x^2}}{12\pi^2}\)`, String.raw`\(\frac{r^3x^2\sqrt{6\pi^2-x^2}}{36\pi^2}\)`, "NOTA"], answer: "A",
    solution: String.raw`The curved edge of the sector forms the circumference of the cone’s base, so \(2\pi R=rx\) and \(R=rx/(2\pi)\). The radius of the original sector becomes the cone’s slant height \(r\).

A cross section through the axis gives \(R^2+h^2=r^2\), so \(h=\sqrt{r^2-(rx/(2\pi))^2}=\frac r{2\pi}\sqrt{4\pi^2-x^2}\). Substituting both dimensions gives \(V=\frac13\pi R^2h=\frac{r^3x^2\sqrt{4\pi^2-x^2}}{24\pi^2}\).`,
  },
  {
    id: 21468, number: 1405, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 28 },
    topic: "Geometry", difficulty: 2, methods: [],
    question: String.raw`\(4\) concentric circles are made where the radius of each outer circle doubles each time, and the circles are split into equal sectors measuring \(\frac\pi5\) radians. Leonardo wants to paint \(5\) of the sectors on the 2nd circle and \(3\) on the 4th circle. The figure indicates the intended regions, each between the designated circle and the next smaller circle. Find the total area of the sectors that he wants to paint, given that the smallest circle has radius \(1\).`,
    illustration: { src: "/questions/alpha-states25-a6-28.svg", alt: "Four concentric circles divided into ten equal angles. Five sectors between radii 1 and 2 and three sectors between radii 4 and 8 are shaded.", width: 280, height: 280 },
    choices: [String.raw`\(10.6\pi\)`, String.raw`\(15.9\pi\)`, String.raw`\(20.4\pi\)`, String.raw`\(32.8\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`The radii from inside out are \(1,2,4,8\). Each sector spans \((\pi/5)/(2\pi)=1/10\) of a full turn, so the shaded pieces cover tenths of the corresponding rings.

On the second circle the area is \(\frac5{10}\pi(2^2-1^2)=1.5\pi\). On the fourth it is \(\frac3{10}\pi(8^2-4^2)=\frac3{10}\pi(48)=14.4\pi\). Adding the two disjoint areas gives \(15.9\pi\).`,
  },
  {
    id: 21469, number: 1406, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 29 },
    topic: "Geometry", difficulty: 2, methods: [],
    question: String.raw`The ratio of the area covered by a regular \(9\)-gon inscribed in a circle of radius \(r\) to the area of the circle can be written as \(\frac{a\sin(c)}{b\pi}\). Find \(a+10b+c\) where \(a,b\) are co-prime positive integers and \(c\) is the central angle subtended by one side, measured in degrees in \((0,90]\).`,
    choices: [String.raw`\(49\)`, String.raw`\(69\)`, String.raw`\(79\)`, String.raw`\(88\)`, "NOTA"], answer: "B",
    solution: String.raw`Join the center to the nine vertices. Each of the nine congruent triangles has two sides of length \(r\) and included angle \(c=360^\circ/9=40^\circ\). Thus each has area \(\frac12r^2\sin40^\circ\).

Divide their combined area by the circle’s area \(\pi r^2\) to obtain \(\frac{9\sin40^\circ}{2\pi}\). Since \(9\) and \(2\) are coprime, \(a=9\), \(b=2\) and \(c=40\). The result is \(9+10(2)+40=69\).`,
  },
  {
    id: 21470, number: 1407, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 30 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Approximate \(1\) radian to \(1\) decimal place. All answer choices are in degrees.`,
    choices: [String.raw`\(53.7^\circ\)`, String.raw`\(56.1^\circ\)`, String.raw`\(57.3^\circ\)`, String.raw`\(59.5^\circ\)`, "NOTA"], answer: "C",
    solution: String.raw`A half turn measures \(\pi\) radians and \(180^\circ\). Dividing both measures by \(\pi\) gives \(1\) radian \(=180^\circ/\pi\). With \(\pi\approx3.14159\) this is approximately \(57.2958^\circ\). The hundredths digit is \(9\), so rounding to one decimal place gives \(57.3^\circ\).`,
  },
];
