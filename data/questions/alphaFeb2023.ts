import type { Question } from "@/types/question";

export const alphaFeb2023Questions: Question[] = [
  {
    id: 20991, number: 928, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Which of the following is a correct statement about the angle \(\theta\), given that \(m\angle\theta=504^\circ\)?`,
    choices: [String.raw`\(\csc\theta<0\)`, String.raw`\(\theta=\frac{14\pi}{5}\)`, String.raw`\(\sec\theta>0\)`, String.raw`Coterminal with \(216^\circ\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(180^\circ\) equals \(\pi\) radians, convert the full angle by multiplying \(504\) by \(\pi/180\). Reducing the fraction gives \(\theta=14\pi/5\) radians.

To check the other choices, subtract one turn. The angle \(504^\circ-360^\circ=144^\circ\) lies in Quadrant II, where sine is positive and cosine is negative. Thus cosecant is positive and secant is negative. Also \(144^\circ\) and \(216^\circ\) are distinct angles within one turn, so they are not coterminal.`,
  },
  {
    id: 20992, number: 929, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`What is the exact value of \(x+y\) for the point shown on the unit circle?`,
    illustration: { src: "/questions/alpha-2023-feb-2.svg", alt: "A point (x, y) in Quadrant II lies on the unit circle. The radius to that point makes an angle of 60° with the negative x-axis.", width: 205, height: 202 },
    choices: [String.raw`\(\frac{1+\sqrt3}{2}\)`, String.raw`\(\frac{1-\sqrt3}{2}\)`, String.raw`\(\frac{\sqrt3-1}{2}\)`, String.raw`\(\frac{\sqrt3-1}{4}\)`, "NOTA"], answer: "C",
    solution: String.raw`The marked \(60^\circ\) is measured from the negative \(x\)-axis. The angle measured counterclockwise from the positive \(x\)-axis is \(180^\circ-60^\circ=120^\circ\).

On the unit circle, \(x=\cos120^\circ=-1/2\) and \(y=\sin120^\circ=\sqrt3/2\). The signs agree with the point being in Quadrant II. Thus \(x+y=-\frac12+\frac{\sqrt3}2=\frac{\sqrt3-1}{2}\).`,
  },
  {
    id: 20993, number: 930, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Polar", difficulty: 1, methods: [],
    question: String.raw`Convert the point \(\left(-4,-\frac{5\pi}{4}\right)\) in polar form to Cartesian form.`,
    choices: [String.raw`\((2\sqrt2,-2\sqrt2)\)`, String.raw`\((-2\sqrt2,-2\sqrt2)\)`, String.raw`\((-2\sqrt2,2\sqrt2)\)`, String.raw`\((2,-2)\)`, "NOTA"], answer: "A",
    solution: String.raw`In polar coordinates \(x=r\cos\theta\) and \(y=r\sin\theta\). Add \(2\pi\) to \(-5\pi/4\) to get the coterminal angle \(3\pi/4\). Its cosine is \(-\sqrt2/2\) and its sine is \(\sqrt2/2\).

Use the signed radius \(r=-4\). Then \(x=(-4)(-\sqrt2/2)=2\sqrt2\) and \(y=(-4)(\sqrt2/2)=-2\sqrt2\). The point is \((2\sqrt2,-2\sqrt2)\), opposite the ray in Quadrant II.`,
  },
  {
    id: 20994, number: 931, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Vectors", difficulty: 1, methods: ["Dot Product"],
    question: String.raw`What is the value of \(t\) so that the following vectors are perpendicular?

\(\vec r=\langle-2+t,1\rangle\), \(\vec s=\langle2,-6\rangle\)`,
    choices: [String.raw`\(t=2\)`, String.raw`\(t=-5\)`, String.raw`\(t=5\)`, String.raw`\(t=-2\)`, "NOTA"], answer: "C",
    solution: String.raw`The dot product of two nonzero vectors is the product of their lengths and the cosine of the angle between them. At \(90^\circ\) that cosine is zero.

Multiply corresponding components and add to get \(\vec r\cdot\vec s=2(-2+t)-6(1)\). Setting this equal to zero gives \(2t-10=0\), so \(t=5\). Indeed, the resulting vectors have dot product \(3(2)+1(-6)=0\).`,
  },
  {
    id: 20995, number: 932, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`Suppose \(\sin\theta=-\frac35\) where \(\frac{3\pi}{2}<\theta<2\pi\). What is the exact value of \(\cos2\theta\)?`,
    choices: [String.raw`\(-\frac{24}{25}\)`, String.raw`\(-\frac7{25}\)`, String.raw`\(\frac7{25}\)`, String.raw`\(\frac{24}{25}\)`, "NOTA"], answer: "C",
    solution: String.raw`The angle lies in Quadrant IV, where cosine is positive. Since \(\sin^2\theta+\cos^2\theta=1\), we have \(\cos^2\theta=1-9/25=16/25\), giving \(\cos\theta=4/5\).

Use the double-angle identity \(\cos2\theta=2\cos^2\theta-1\). Substitution gives \(2(16/25)-1=32/25-25/25=7/25\).`,
  },
  {
    id: 20996, number: 933, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Trigonometry", difficulty: 2, methods: ["Half-Angle Identity"],
    question: String.raw`Suppose \(\sin\theta=-\frac35\) where \(\frac{3\pi}{2}<\theta<2\pi\). What is the exact value of \(\cos\left(\frac\theta2\right)\)?`,
    choices: [String.raw`\(-\frac{3\sqrt{10}}{10}\)`, String.raw`\(-\frac{\sqrt{10}}{10}\)`, String.raw`\(-\frac25\)`, String.raw`\(-\frac{\sqrt5}5\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(\theta\) is in Quadrant IV, its cosine is positive, giving \(\cos\theta=\sqrt{1-9/25}=4/5\).

The half-angle identity gives \(\cos^2(\theta/2)=\frac{1+\cos\theta}{2}\). This equals \((1+4/5)/2=9/10\), so the magnitude of \(\cos(\theta/2)\) is \(3/\sqrt{10}\).

Divide the angle bounds by \(2\) to obtain \(3\pi/4<\theta/2<\pi\). That puts the half-angle in Quadrant II, where cosine is negative. Therefore \(\cos(\theta/2)=-3/\sqrt{10}=-3\sqrt{10}/10\).`,
  },
  {
    id: 20997, number: 934, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Parametric", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Which is the graph of the parametric equations \(x=\sqrt t\), \(y=t-1\) for real number \(t\)?`,
    illustration: { src: "/questions/alpha-2023-feb-7.svg", alt: "Graph A is the right half of an upward parabola starting at (0, −1) through (1, 0). Graph B is the full upward parabola with vertex (0, −1). Graph C is just the arc from (−1, 0) to (1, 0) through (0, −1). Graph D is the right half of a downward parabola starting at (0, 1).", width: 341, height: 381 },
    choices: ["Graph A", "Graph B", "Graph C", "Graph D", "NOTA"], answer: "A",
    solution: String.raw`The square root requires \(t\ge0\) and always produces \(x\ge0\). Square the first equation to get \(t=x^2\). Substitution gives \(y=x^2-1\), with the restriction \(x\ge0\) still in force.

At \(t=0\) the curve starts at \((0,-1)\), and at \(t=1\) it passes through \((1,0)\). Larger \(t\) moves the point upward and to the right. This traces only the right half of the upward-opening parabola, as shown in graph A.`,
  },
  {
    id: 20998, number: 935, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Geometry", difficulty: 2, methods: ["Law of Cosines", "Heron's Formula"],
    question: String.raw`Determine the area of triangle \(OMG\) with \(OM=7\), \(MG=8\), and \(OG=13\).`,
    choices: [String.raw`\(7\sqrt3\)`, String.raw`\(14\sqrt3\)`, String.raw`\(21\sqrt3\)`, String.raw`\(28\sqrt3\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(\theta\) denote the included angle between \(OM\) and \(MG\). By the law of cosines, \(\cos\theta=\frac{7^2+8^2-13^2}{2(7)(8)}=-\frac12\). The angle is therefore \(120^\circ\).

The area is \(\frac12(7)(8)\sin(120^\circ)\). Since \(\sin(120^\circ)=\sqrt3/2\), this gives \(28\cdot\sqrt3/2=14\sqrt3\).

Alternatively, use Heron’s formula. The semiperimeter is \(s=(7+8+13)/2=14\). The area is \(\sqrt{s(s-7)(s-8)(s-13)}\), or \(\sqrt{14(7)(6)(1)}=14\sqrt3\).`,
  },
  {
    id: 20999, number: 936, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`What is the exact value of \(\cos\left(\frac{5\pi}{12}\right)\)?`,
    choices: [String.raw`\(\frac{\sqrt6-\sqrt2}{4}\)`, String.raw`\(\frac{\sqrt6+\sqrt2}{4}\)`, String.raw`\(\frac{\sqrt2-\sqrt6}{4}\)`, String.raw`\(\frac{\sqrt6-\sqrt2}{2}\)`, "NOTA"], answer: "A",
    solution: String.raw`Split the angle into two familiar angles. Since \(5\pi/12=2\pi/12+3\pi/12\), we can use \(\pi/6+\pi/4\).

The cosine addition identity is \(\cos(a+b)=\cos a\cos b-\sin a\sin b\). For \(a=\pi/6\) and \(b=\pi/4\), the first product is \((\sqrt3/2)(\sqrt2/2)=\sqrt6/4\). The second is \((1/2)(\sqrt2/2)=\sqrt2/4\). Their difference is \(\frac{\sqrt6-\sqrt2}{4}\).`,
  },
  {
    id: 21000, number: 937, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`Consider the three quantities \(p=\csc\left(\frac{13\pi}{6}\right)\), \(q=\sec\left(-\frac{5\pi}{4}\right)\), \(r=\tan\left(-\frac{2\pi}{3}\right)\). Which of the following lists \(p\), \(q\), and \(r\) in order from least to greatest?`,
    choices: [String.raw`\(p,q,r\)`, String.raw`\(q,p,r\)`, String.raw`\(q,r,p\)`, String.raw`\(r,q,p\)`, "NOTA"], answer: "C",
    solution: String.raw`Subtract \(2\pi\) from \(13\pi/6\) to get \(\pi/6\). Its sine is \(1/2\), so \(p=1/(1/2)=2\).

Cosine is even, so \(\cos(-5\pi/4)=\cos(5\pi/4)=-\sqrt2/2\). Taking the reciprocal gives \(q=-\sqrt2\).

Tangent has period \(\pi\), so \(r=\tan(-2\pi/3+\pi)=\tan(\pi/3)=\sqrt3\). Since \(-\sqrt2<0\) and \(0<\sqrt3<2\), the order is \(q,r,p\).`,
  },
  {
    id: 21001, number: 938, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Parametric", difficulty: 2, methods: [],
    question: String.raw`Which of the following correctly describes the domain and range of the graph of the parametric equations \(x=-4\sin t\), \(y=2\cos t\) for \(0\le t\le\pi\)?`,
    choices: [String.raw`Domain \([-4,4]\), range \([0,2]\)`, String.raw`Domain \([-4,0]\), range \([-2,2]\)`, String.raw`Domain \([-4,4]\), range \([-2,2]\)`, String.raw`Domain \([0,4]\), range \([0,2]\)`, "NOTA"], answer: "B",
    solution: String.raw`Track the \(x\)- and \(y\)-coordinates separately. On \([0,\pi]\), sine starts at \(0\), rises to \(1\) at \(\pi/2\) and returns to \(0\). Multiplying by \(-4\) makes the smallest \(x\) equal to \(-4\) and the largest \(0\).

Over the same interval, cosine decreases continuously from \(1\) to \(-1\). Thus \(2\cos t\) takes every value from \(2\) down to \(-2\). The curve traces the left half of an ellipse, with domain \([-4,0]\) and range \([-2,2]\).
[[solution-diagram:alpha-2023-feb-11]]`,
  },
  {
    id: 21002, number: 939, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Euler's Formula", "Arguments of Complex Numbers"],
    question: String.raw`Let \(z_1=10\left(\cos\frac{5\pi}{6}+i\sin\frac{5\pi}{6}\right)\) and \(z_2=4e^{\frac{2\pi}{3}i}\). What is \(z_1\cdot z_2\)?`,
    choices: [String.raw`\(40i\)`, String.raw`\(40\)`, String.raw`\(-40i\)`, String.raw`\(-40\)`, "NOTA"], answer: "C",
    solution: String.raw`Euler’s formula gives \(z_1=10e^{5\pi i/6}\). When we multiply complex numbers in exponential form, their magnitudes multiply and their arguments add.

The new magnitude is \(10(4)=40\). The argument is \(5\pi/6+2\pi/3=9\pi/6=3\pi/2\). At that angle, cosine is zero and sine is \(-1\). Thus \(z_1z_2=40e^{3\pi i/2}=40(0-i)=-40i\).`,
  },
  {
    id: 21003, number: 940, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Consider the statements below about \(f(x)=\cot x\) and \(g(x)=\csc x\).

I. \(f\) and \(g\) have the same domain.

II. \(f\) and \(g\) have the same range.

III. \(f\) and \(g\) have the same fundamental period.

Which statements are true?`,
    choices: ["I only", "II only", "III only", "I and II only", "NOTA"], answer: "A",
    solution: String.raw`Write \(f(x)=\cos x/\sin x\) and \(g(x)=1/\sin x\). Both are defined precisely when \(x\) is not an integer multiple of \(\pi\), so I is true.

Statement II is false. For example, \(\cot(\pi/2)=0\), while \(1/\sin x\) can never be zero. In fact, every cosecant value has magnitude at least \(1\).

Adding \(\pi\) changes the signs of both sine and cosine. Their ratio repeats, while cosecant changes sign. The fundamental periods are \(\pi\) for cotangent and \(2\pi\) for cosecant. Thus III is false and only I is true.`,
  },
  {
    id: 21004, number: 941, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Polar", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`Which of the following correctly gives the center and radius of the graph of \(r=8\cos\theta-6\sin\theta\)?`,
    choices: [String.raw`Center \((4,-3)\), radius \(5\)`, String.raw`Center \((8,-6)\), radius \(10\)`, String.raw`Center \((-4,3)\), radius \(5\)`, String.raw`Center \((4,-3)\), radius \(10\)`, "NOTA"], answer: "A",
    solution: String.raw`Multiply by \(r\) to get \(r^2=8r\cos\theta-6r\sin\theta\). Substitute \(x=r\cos\theta\), \(y=r\sin\theta\) and \(r^2=x^2+y^2\) to obtain \(x^2+y^2=8x-6y\).

Move the linear terms to the left. Complete the squares by adding \(16\) for the \(x\) terms and \(9\) for the \(y\) terms on both sides. This gives \((x-4)^2+(y+3)^2=25\).

The center is \((4,-3)\) and the radius is \(\sqrt{25}=5\).`,
  },
  {
    id: 21005, number: 942, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Geometry", difficulty: 3, methods: ["Pythagorean Theorem"],
    question: String.raw`Given \(m\angle A=30^\circ\), \(AB=8\), and \(BC=7\), how many distinct triangles \(ABC\) can possibly be formed?`,
    choices: [String.raw`\(3\)`, String.raw`\(2\)`, String.raw`\(1\)`, String.raw`\(0\)`, "NOTA"], answer: "B",
    solution: String.raw`Fix \(AB\) and draw the ray from \(A\) that makes a \(30^\circ\) angle with \(AB\). Point \(C\) must lie on this ray and on the circle centered at \(B\) of radius \(7\).

Drop the perpendicular from \(B\) to the ray, meeting it at \(H\). Its length is \(BH=8\sin30^\circ=4\). Since \(7>4\), the circle cuts the line in two places, each a distance \(\sqrt{7^2-4^2}=\sqrt{33}\) from \(H\).

Both points lie on the ray because \(AH=8\cos30^\circ=4\sqrt3\) exceeds \(\sqrt{33}\). The two possible lengths \(AC=4\sqrt3\pm\sqrt{33}\) are positive and different, giving \(2\) distinct triangles.`,
  },
  {
    id: 21006, number: 943, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Complex Numbers", difficulty: 2, methods: ["De Moivre's Theorem"],
    question: String.raw`What is \((-\sqrt2+i\sqrt2)^8\), where \(i=\sqrt{-1}\)?`,
    choices: [String.raw`\(128+128i\)`, String.raw`\(256\)`, String.raw`\(128\sqrt2+128i\sqrt2\)`, String.raw`\(128\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(z=-\sqrt2+i\sqrt2\). The magnitude is \(\sqrt{2+2}=2\). The real part is negative and the imaginary part is positive, with equal absolute values, so the argument is \(3\pi/4\).

By de Moivre’s theorem, raising \(z\) to the eighth power raises its magnitude to \(2^8\) and multiplies its argument by \(8\). The resulting angle \(8(3\pi/4)=6\pi\) is three full turns. Thus \(z^8=256(\cos6\pi+i\sin6\pi)=256\).`,
  },
  {
    id: 21007, number: 944, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Functions", difficulty: 1, methods: [],
    question: String.raw`For \(f(x)=\sqrt{9-x^2}\) and \(g(x)=\ln(2-x)\), what is the domain of \(h(x)=(f-g)(x)\)?`,
    choices: [String.raw`\((-\infty,-3]\)`, String.raw`\([-3,2)\)`, String.raw`\([-3,2]\)`, String.raw`\((2,3)\)`, "NOTA"], answer: "B",
    solution: String.raw`Both functions must be defined to take their difference. For the square root we need \(9-x^2\ge0\), which gives \(-3\le x\le3\).

The logarithm requires a strictly positive argument, so \(2-x>0\) or \(x<2\). Intersecting the two domains gives \([-3,2)\). The left endpoint works because \(\sqrt0\) exists, while \(x=2\) is excluded because \(\ln0\) is undefined.`,
  },
  {
    id: 21008, number: 945, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Conic Sections", difficulty: 2, methods: ["Discriminant Test"],
    question: String.raw`Which of the following best describes the graph of \(2x^2-xy+2y^2=30\)?`,
    choices: [String.raw`Ellipse rotated \(45^\circ\) about the origin`, String.raw`Hyperbola rotated \(45^\circ\) about the origin`, String.raw`Ellipse rotated \(30^\circ\) about the origin`, String.raw`Hyperbola rotated \(30^\circ\) about the origin`, "NOTA"], answer: "A",
    solution: String.raw`In the quadratic part \(Ax^2+Bxy+Cy^2\), we have \(A=C=2\) and \(B=-1\). The discriminant is \(B^2-4AC=1-16=-15\). The negative sign and the positive right-hand side here give a real ellipse.

The rotation angle that eliminates the mixed term satisfies \(\cot(2\theta)=(A-C)/B\). Since \(A=C\), we have \(\cot(2\theta)=0\), so we can take \(2\theta=90^\circ\). The axes are rotated by \(45^\circ\) about the origin.`,
  },
  {
    id: 21009, number: 946, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Vectors", difficulty: 1, methods: [],
    question: String.raw`Let \(\vec u=\begin{pmatrix}-3\\4\end{pmatrix}\) and \(\vec v=\begin{pmatrix}2\\-1\end{pmatrix}\). What vector has magnitude \(2\) and points in the opposite direction to \(\vec u\)?`,
    choices: [String.raw`\(\begin{pmatrix}-6/5\\8/5\end{pmatrix}\)`, String.raw`\(\begin{pmatrix}3/5\\-4/5\end{pmatrix}\)`, String.raw`\(\begin{pmatrix}-6/5\\4/5\end{pmatrix}\)`, String.raw`\(\begin{pmatrix}6/5\\-8/5\end{pmatrix}\)`, "NOTA"], answer: "D",
    solution: String.raw`The length of \(\vec u\) is \(\sqrt{(-3)^2+4^2}=5\). Divide by \(5\) to get a unit vector in its direction, then multiply by \(-1\) to reverse that direction.

Finally multiply by \(2\) for the required magnitude. Combining the factors gives \(-\frac25\vec u\). Multiplying each component yields \(\begin{pmatrix}6/5\\-8/5\end{pmatrix}\).`,
  },
  {
    id: 21010, number: 947, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Vectors", difficulty: 1, methods: [],
    question: String.raw`Let \(\vec u=\begin{pmatrix}-3\\4\end{pmatrix}\) and \(\vec v=\begin{pmatrix}2\\-1\end{pmatrix}\). What is \(\lvert\vec u-2\vec v\rvert\)?`,
    choices: [String.raw`\(\sqrt5\)`, String.raw`\(2\sqrt5\)`, String.raw`\(3\sqrt5\)`, String.raw`\(\sqrt{85}\)`, "NOTA"], answer: "D",
    solution: String.raw`First double each component of \(\vec v\) to get \(2\vec v=\begin{pmatrix}4\\-2\end{pmatrix}\). Subtract corresponding components. The first is \(-3-4=-7\), and the second is \(4-(-2)=6\).

The requested magnitude is the length of this new vector. Using the Pythagorean theorem gives \(\sqrt{(-7)^2+6^2}=\sqrt{49+36}=\sqrt{85}\).`,
  },
  {
    id: 21011, number: 948, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`What is the sum of all solutions on the interval \([0,4\pi)\) to the equation \(\cos(2x)=\sin(x)\)?`,
    choices: [String.raw`\(5\pi\)`, String.raw`\(6\pi\)`, String.raw`\(9\pi\)`, String.raw`\(11\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`Use \(\cos(2x)=1-2\sin^2x\) and move all terms to one side. The equation becomes \(2\sin^2x+\sin x-1=0\), which factors as \((2\sin x-1)(\sin x+1)=0\).

In the first turn \([0,2\pi)\), \(\sin x=1/2\) gives \(\pi/6\) and \(5\pi/6\), and \(\sin x=-1\) gives \(3\pi/2\). These three solutions sum to \(5\pi/2\).

The second turn adds \(2\pi\) to each solution, giving \(13\pi/6\), \(17\pi/6\) and \(7\pi/2\). Their sum is \(5\pi/2+6\pi\). Together the six solutions sum to \(5\pi+6\pi=11\pi\).`,
  },
  {
    id: 21012, number: 949, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Polar", difficulty: 1, methods: ["Eccentricity"],
    question: String.raw`Which of the following best describes the shape of the graph whose equation is \(r=\frac3{1+2\cos\theta}\)?`,
    choices: ["Line", "Ellipse", "Hyperbola", "Parabola", "NOTA"], answer: "C",
    solution: String.raw`For a conic with a focus at the pole, one standard form is \(r=\frac{ep}{1+e\cos\theta}\), where \(e\) is the eccentricity and \(p\) is the distance from the focus to the directrix.

The constant term in this denominator is already \(1\), so the coefficient of \(\cos\theta\) gives \(e=2\). An ellipse has \(e<1\), a parabola has \(e=1\), and a hyperbola has \(e>1\). Hence the graph is a hyperbola.`,
  },
  {
    id: 21013, number: 950, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Trigonometry", difficulty: 3, methods: [],
    question: "Which of the following could be the equation of the trigonometric graph shown below?",
    illustration: { src: "/questions/alpha-2023-feb-23.svg", alt: "The graph has a downward branch with maximum at (−3π/8, −3) and an adjacent upward branch with minimum at (π/8, 5). The horizontal axis marks −π/2, −π/4, 0 and π/4.", width: 365, height: 330 },
    choices: [String.raw`\(y=1+4\sec\left(2\left(x+\frac\pi8\right)\right)\)`, String.raw`\(y=1+4\sec\left(\frac12\left(x+\frac\pi4\right)\right)\)`, String.raw`\(y=1-4\csc\left(2\left(x+\frac\pi8\right)\right)\)`, String.raw`\(y=1+4\csc\left(2\left(x+\frac\pi8\right)\right)\)`, "NOTA"], answer: "D",
    solution: String.raw`The neighboring branch vertices have heights \(5\) and \(-3\). Their midpoint gives the midline \(y=(5-3)/2=1\), and each vertex is \(4\) units from it. Their horizontal separation is \(\pi/8-(-3\pi/8)=\pi/2\), half a period. Thus the period is \(\pi\) and the argument has coefficient \(2\), ruling out B.

At \(x=\pi/8\), the argument \(2(x+\pi/8)\) equals \(\pi/2\). Secant is undefined there, so A cannot work. Cosecant equals \(1\), making C give \(-3\) and D give \(5\). The graph shows \(5\).

As a check, at \(x=-3\pi/8\) the same argument is \(-\pi/2\). Choice D then gives \(1+4(-1)=-3\), matching the other vertex.`,
  },
  {
    id: 21014, number: 951, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Let \(m\) be the maximum value, \(n\) the minimum value, and \(p\) the period of the function \(f(x)=3-5\sin\left(2-\frac\pi2x\right)\). What is the value of \(m+n+p\)?`,
    choices: [String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(14\)`, "NOTA"], answer: "B",
    solution: String.raw`Sine takes values from \(-1\) to \(1\). Multiplication by \(-5\) reverses their order and gives values from \(-5\) to \(5\). Adding \(3\) shifts this interval to \([-2,8]\), so \(m=8\) and \(n=-2\).

The period is \(2\pi\) divided by the absolute value of the coefficient of \(x\) in the argument. Thus \(p=2\pi/(\pi/2)=4\). Adding gives \(m+n+p=8-2+4=10\).`,
  },
  {
    id: 21015, number: 952, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms", "Change of Base"],
    question: String.raw`For some real numbers \(b,m,n,\) and \(p\) with \(b>0\) and \(b\ne1\), \(\log_b2=m\), \(\log_b3=n\), and \(\log_b5=p\). Which statement below is false?`,
    choices: [String.raw`\(\log_b32=5m\)`, String.raw`\(\log_b\frac8{25}=3m-2p\)`, String.raw`\(\log_9b=\frac1{2n}\)`, String.raw`\(b^{m+n+p}=30\)`, "NOTA"], answer: "E",
    solution: String.raw`For A, write \(32=2^5\). The logarithm power rule gives \(\log_b32=5\log_b2=5m\).

For B, use \(8/25=2^3/5^2\). The quotient rule gives \(\log_b(8/25)=3\log_b2-2\log_b5=3m-2p\).

For C, change the base to \(b\). We have \(\log_9b=\frac{\log_b b}{\log_b9}\). The numerator is \(1\) and the denominator is \(2\log_b3=2n\), giving \(1/(2n)\).

For D, the definitions give \(b^m=2\), \(b^n=3\) and \(b^p=5\). Thus \(b^{m+n+p}=2\cdot3\cdot5=30\). All four statements are true, so none is false.`,
  },
  {
    id: 21016, number: 953, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    question: "Which matrix below is singular?",
    choices: [String.raw`\(\begin{bmatrix}1&2&3\\4&5&9\\-3&1&-2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&2&3\\4&5&9\\3&1&-2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&-2&3\\4&1&9\\3&0&-2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&0&3\\-4&1&0\\3&1&-2\end{bmatrix}\)`, "NOTA"], answer: "A",
    solution: String.raw`A matrix is singular exactly when its determinant is zero. In A, the first two columns add to the third. Their entries add to \(1+2=3\), \(4+5=9\) and \(-3+1=-2\). The columns are dependent, so A is singular.

We can confirm by expanding along the first column with signs \(+,-,+\). The three minors have determinants \(5(-2)-9=-19\), \(2(-2)-3=-7\) and \(2(9)-3(5)=3\). The result is \(-19-4(-7)-3(3)=0\).

For B the last term changes sign, yielding \(18\). Expanding along the first row of C and D gives \(-2+2(-35)+3(-3)=-81\) and \(-2+3(-7)=-23\), respectively. All three are invertible.`,
  },
  {
    id: 21017, number: 954, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 2, methods: ["Inverse Functions", "Pythagorean Theorem"],
    question: String.raw`For all \(0<a\le b\), which expression equals \(\cot\left(\arcsin\left(\frac ab\right)\right)\)?`,
    choices: [String.raw`\(\frac a{\sqrt{a^2+b^2}}\)`, String.raw`\(\frac b{\sqrt{a^2+b^2}}\)`, String.raw`\(\frac{\sqrt{b^2-a^2}}a\)`, String.raw`\(\frac{\sqrt{b^2-a^2}}b\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(\theta=\arcsin(a/b)\). Then \(\sin\theta=a/b\) and \(0<\theta\le\pi/2\), so the cosine is nonnegative.

For \(a<b\), use a right triangle with opposite leg \(a\) and hypotenuse \(b\). By the Pythagorean theorem the adjacent leg is \(\sqrt{b^2-a^2}\). Cotangent is adjacent over opposite, giving \(\sqrt{b^2-a^2}/a\).

If \(a=b\), the angle is \(\pi/2\) and its cotangent is \(0\). The formula also gives \(0\) in this case.`,
  },
  {
    id: 21018, number: 955, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Function Analysis", difficulty: 2, methods: ["Asymptotes", "Removable Discontinuity"],
    question: String.raw`Let \(f(x)=1-x^2\), \(g(x)=x^3-8\), and \(h(x)=\frac{f(x)}{g(2x)}\). Consider the following statements.

I. \(h\) has a horizontal asymptote of \(y=0\).

II. \(h\) has an \(x\)-intercept when \(x=-1\).

III. \(h\) has a vertical asymptote at \(x=1\).

Which statements are true?`,
    choices: ["I only", "III only", "I and III only", "II only", "NOTA"], answer: "E",
    solution: String.raw`Substitute \(2x\) into \(g\) to get \(g(2x)=8(x^3-1)\). The denominator has higher degree than \(1-x^2\), so the quotient tends to zero as \(\lvert x\rvert\) grows. Statement I is true.

At \(x=-1\), the numerator vanishes and the denominator is \(8(-2)=-16\), so \(h(-1)=0\). Statement II is true.

Factor \(x^3-1=(x-1)(x^2+x+1)\) and \(1-x^2=-(x-1)(x+1)\). For \(x\ne1\) the quotient simplifies to \(-\frac{x+1}{8(x^2+x+1)}\). As \(x\) approaches \(1\), it approaches \(-2/24=-1/12\). The original graph has a hole there, so III is false.

Only I and II are true, a combination absent from the choices.`,
  },
  {
    id: 21019, number: 956, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity", "Trigonometric Identities"],
    question: String.raw`Over all real values of \(x\) for which both expressions are defined, to which of the following expressions does \(\frac{1+\tan^2(2x)}{4\sin^2x\cos^2x}\) simplify?`,
    choices: [String.raw`\(2\csc^2(4x)\)`, String.raw`\(4\csc^2(4x)\)`, String.raw`\(2\csc^2(2x)\)`, String.raw`\(4\csc^2(2x)\)`, "NOTA"], answer: "B",
    solution: String.raw`Use \(1+\tan^2(2x)=\sec^2(2x)\) in the numerator. The denominator is \((2\sin x\cos x)^2=\sin^2(2x)\).

Replacing secant with reciprocal cosine gives \(\frac1{(\cos(2x)\sin(2x))^2}\). Apply the double-angle identity a second time to get \(\cos(2x)\sin(2x)=\frac12\sin(4x)\).

Squaring the factor \(1/2\) produces \(1/4\) in the denominator, so the result is \(4/\sin^2(4x)=4\csc^2(4x)\). The original expression requires both \(\sin(2x)\) and \(\cos(2x)\) to be nonzero, exactly when \(\sin(4x)\ne0\).`,
  },
  {
    id: 21020, number: 957, division: "Alpha",
    source: { competition: "2023 February Regional", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Inverse", "Determinant"],
    question: String.raw`Let \(c=\cos(4t)\) and \(s=\sin(4t)\). What is the inverse, \(A^{-1}\), of the matrix \(A=\begin{bmatrix}4c&-2s\\2s&c\end{bmatrix}\)?`,
    choices: [String.raw`\(\begin{bmatrix}c&-2s\\2s&4c\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}\frac14c&\frac12s\\-\frac12s&c\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}c&2s\\-2s&4c\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}\frac14c&-\frac12s\\\frac12s&c\end{bmatrix}\)`, "NOTA"], answer: "B",
    solution: String.raw`Write \(c=\cos(4t)\) and \(s=\sin(4t)\). The determinant is the product of the diagonal entries minus the product of the other two entries. Thus \(\det A=4c^2-(-2s)(2s)=4(c^2+s^2)=4\). The inverse exists for every real \(t\).

For a \(2\times2\) inverse, swap the diagonal entries, negate the off-diagonal entries and divide by the determinant. This gives \(A^{-1}=\frac14\begin{bmatrix}c&2s\\-2s&4c\end{bmatrix}\).

Distributing the factor \(1/4\) gives rows \((c/4,s/2)\) and \((-s/2,c)\). These are the two rows of choice B.`,
  },
];
