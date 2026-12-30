import type { Question } from "@/types/question";

export const alphaState2026ComplexNumbersQuestions: Question[] = [
  {
    id: 21171, number: 1108, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 1 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Distance Formula"],
    question: String.raw`El Primo is standing at \(2+2i\) in the Argand plane. What is the distance from him to the origin?`,
    choices: [String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(\sqrt2\)`, String.raw`\(2\sqrt2\)`, "NOTA"], answer: "D",
    solution: String.raw`In the Argand plane the horizontal coordinate is the real part and the vertical coordinate is the imaginary part. Thus El Primo stands at \((2,2)\). His distance from \((0,0)\) is the hypotenuse of a right triangle with legs \(2\) and \(2\), giving \(\sqrt{2^2+2^2}=\sqrt8=2\sqrt2\).`,
  },
  {
    id: 21172, number: 1109, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 2 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Conjugates"],
    question: String.raw`Let \(z=2+3i\). What is \(\lvert z\rvert^2+\lvert\bar z\rvert^2\)?`,
    choices: [String.raw`\(13\)`, String.raw`\(26\)`, String.raw`\(169\)`, String.raw`\(0\)`, "NOTA"], answer: "B",
    solution: String.raw`Conjugation reflects a complex number across the real axis, so its distance from the origin stays the same. Here \(\bar z=2-3i\), and the squared moduli are \(\lvert z\rvert^2=2^2+3^2=13\) and \(\lvert\bar z\rvert^2=2^2+(-3)^2=13\). Their sum is \(26\).`,
  },
  {
    id: 21173, number: 1110, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 3 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Conjugates", "Real and Imaginary Parts"],
    question: String.raw`For what value of \(\theta\) (from the answer choices below) is \(\frac{2+3i\sin\theta}{1-2i\sin\theta}\) purely imaginary?`,
    choices: [String.raw`\(\frac\pi3\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\sin^{-1}\left(\frac{\sqrt3}4\right)\)`, String.raw`\(\sin^{-1}\left(\frac{\sqrt3}3\right)\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(s=\sin\theta\). Multiply the numerator and denominator by the conjugate \(1+2is\) to obtain \(\frac{2-6s^2+7is}{1+4s^2}\). The denominator is always positive. To make the real part zero we need \(2-6s^2=0\), or \(s=\pm\sqrt3/3\). The imaginary part is then nonzero.

The four listed angles have sines \(\sqrt3/2,1,\sqrt3/4,\sqrt3/3\), respectively. Only the last meets this condition.`,
  },
  {
    id: 21174, number: 1111, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 4 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Conjugates"],
    question: String.raw`What is the smallest positive integer \(n\) for which \(\left(\frac{1+i}{1-i}\right)^n=1\)?`,
    choices: [String.raw`\(8\)`, String.raw`\(12\)`, String.raw`\(16\)`, String.raw`\(20\)`, "NOTA"], answer: "E",
    solution: String.raw`Multiply numerator and denominator by \(1+i\). The base becomes \(\frac{(1+i)^2}{(1-i)(1+i)}=\frac{1+2i+i^2}{1-i^2}=\frac{2i}{2}=i\).

The first four positive powers of \(i\) are \(i,-1,-i,1\). Thus \(n=4\) is the first solution. The listed exponents all work but are larger, so choose NOTA.`,
  },
  {
    id: 21175, number: 1112, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 5 },
    topic: "Complex Numbers", difficulty: 1, methods: [],
    question: "Which of the following complex numbers lies on the unit circle?",
    choices: [String.raw`\(\frac{1+i}{\sqrt2}\)`, String.raw`\(1+i\)`, String.raw`\(\frac{1+i}2\)`, String.raw`\(2+2i\)`, "NOTA"], answer: "A",
    solution: String.raw`A complex number \(x+yi\) lies on the unit circle precisely when \(x^2+y^2=1\). For choice A the squared modulus is \((1/\sqrt2)^2+(1/\sqrt2)^2=1\). The squared moduli of the other choices are \(1+1=2\), \(1/4+1/4=1/2\), and \(4+4=8\), respectively. Only A has modulus \(1\).`,
  },
  {
    id: 21176, number: 1113, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 6 },
    topic: "Conic Sections", difficulty: 1, methods: ["Eccentricity"],
    question: String.raw`What is the eccentricity of the conic section defined by \(\lvert z\rvert=67\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(0.5\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "A",
    solution: String.raw`The modulus is the distance from the origin. With \(z=x+iy\), the equation becomes \(x^2+y^2=67^2\), a circle of radius \(67\). Treating the circle as an ellipse gives equal semiaxes \(a=b=67\). Thus its eccentricity is \(e=\sqrt{1-b^2/a^2}=\sqrt{1-1}=0\).`,
  },
  {
    id: 21177, number: 1114, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 7 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Roots of Unity", "Symmetry"],
    question: String.raw`If \(\omega^{2027}=1\) and \(\omega\ne1\), then what is the value of the following sum?

\(\frac1{1+\omega}+\frac1{1+\omega^2}+\frac1{1+\omega^3}+\cdots+\frac1{1+\omega^{2027}}\)`,
    choices: [String.raw`\(2027\)`, String.raw`\(\frac{2027}2\)`, String.raw`\(1013\)`, String.raw`\(\frac{1013}2\)`, "NOTA"], answer: "B",
    solution: String.raw`Pair exponent \(k\) with \(2027-k\) for \(1\le k\le1013\). Writing \(u=\omega^k\), the paired power is \(u^{-1}\) since \(\omega^{2027}=1\). Also \(u\ne-1\) because \(u^{2027}=1\) and \(2027\) is odd.

Each pair sums to \(\frac1{1+u}+\frac1{1+u^{-1}}=\frac1{1+u}+\frac u{1+u}=1\). The final term is \(1/(1+\omega^{2027})=1/2\). The total is \(1013+1/2=2027/2\).`,
  },
  {
    id: 21178, number: 1115, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 8 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Distance Formula"],
    question: String.raw`Chloe is standing at \(2+3i\) and her pink flamingo Crystal is at the point \(-1-i\) on the Argand plane. What is the distance between them?`,
    choices: [String.raw`\(7\)`, String.raw`\(5\)`, String.raw`\(\sqrt5\)`, String.raw`\(3\)`, "NOTA"], answer: "B",
    solution: String.raw`The complex numbers correspond to the points \((2,3)\) and \((-1,-1)\). Subtracting the coordinates gives a horizontal separation of \(2-(-1)=3\) and a vertical separation of \(3-(-1)=4\). By the distance formula the separation is \(\sqrt{3^2+4^2}=\sqrt{25}=5\).`,
  },
  {
    id: 21179, number: 1116, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 9 },
    topic: "Complex Numbers", difficulty: 2, methods: [],
    question: String.raw`What is the sum of the magnitudes of the values of \(z\) such that \(iz^3+z^2-z+i=0\)?`,
    choices: [String.raw`\(\sqrt2\)`, String.raw`\(2\)`, String.raw`\(\frac{3\sqrt2}2\)`, String.raw`\(3\)`, "NOTA"], answer: "D",
    solution: String.raw`Group the terms to factor \(iz^2(z-i)-(z-i)=(iz^2-1)(z-i)\). The linear factor gives \(z=i\), with magnitude \(1\). The quadratic factor gives \(z^2=1/i=-i\).

Taking magnitudes gives \(\lvert z\rvert^2=\lvert-i\rvert=1\). The two square roots of \(-i\) are distinct and neither is \(i\), since \(i^2=-1\). All three roots have magnitude \(1\), so the sum is \(3\).`,
  },
  {
    id: 21180, number: 1117, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 10 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Let \(\mathcal A=\{z\in\mathbb C:\lvert z-2-i\rvert=3\}\). What is \(\lvert z+1-i\rvert^2+\lvert z-5-i\rvert^2\) for any \(z\in\mathcal A\)?`,
    choices: [String.raw`\(25\)`, String.raw`\(34\)`, String.raw`\(36\)`, String.raw`\(42\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(w=z-2-i=x+iy\). The given condition says \(x^2+y^2=9\). The two numbers whose squared moduli we need are \(w+3\) and \(w-3\).

Their squared moduli sum to \((x+3)^2+y^2+(x-3)^2+y^2\). The terms \(6x\) and \(-6x\) cancel, leaving \(2(x^2+y^2)+18=2(9)+18=36\).`,
  },
  {
    id: 21181, number: 1118, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 11 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Point-to-Line Distance Formula"],
    question: String.raw`Let \(\mathcal B=\{z\in\mathbb C:\operatorname{Re}((1-i)z)=2\}\). What is the minimum distance between \(z\in\mathcal B\) and the complex number \(1+2i\)?`,
    choices: [String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\frac12\)`, String.raw`\(\sqrt2\)`, String.raw`\(\sqrt5\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(z=x+yi\). Expanding gives \((1-i)(x+yi)=(x+y)+(y-x)i\), so the real-part condition defines the line \(x+y-2=0\). The complex number \(1+2i\) corresponds to \((1,2)\).

The shortest segment to a line is perpendicular to it. Applying the point-to-line distance formula gives \(\frac{\lvert1+2-2\rvert}{\sqrt{1^2+1^2}}=\frac1{\sqrt2}=\frac{\sqrt2}2\).`,
  },
  {
    id: 21182, number: 1119, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 12 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Point-to-Line Distance Formula"],
    question: String.raw`Let \(\mathcal A=\{z\in\mathbb C:\lvert z-2-i\rvert=3\}\) and \(\mathcal B=\{z\in\mathbb C:\operatorname{Re}((1-i)z)=2\}\). How many elements are in the set \(\mathcal C=\mathcal A\cap\mathcal B\)?`,
    choices: [String.raw`\(\infty\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "D",
    solution: String.raw`The first set is a circle centered at \((2,1)\) with radius \(3\). If \(z=x+yi\), then \((1-i)z=(x+y)+(y-x)i\), so the second set is the line \(x+y=2\).

The distance from the circle’s center to the line is \(\frac{\lvert2+1-2\rvert}{\sqrt{1^2+1^2}}=1/\sqrt2\). This is strictly less than \(3\), so the line cuts through the circle and meets its boundary at two distinct points.`,
  },
  {
    id: 21183, number: 1120, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 13 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Tangency"],
    question: String.raw`Let \(z_1\) and \(z_2\) be two complex numbers such that \(\lvert z_1\rvert=9\) and \(\lvert z_2-3-4i\rvert=4\). What is the minimum value of \(\lvert z_1-z_2\rvert\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(0\)`, String.raw`\(2\)`, String.raw`\(\sqrt2\)`, "NOTA"], answer: "B",
    solution: String.raw`The two circles have radii \(9\) and \(4\) and centers \(0\) and \(3+4i\). Their centers are \(\sqrt{3^2+4^2}=5\) units apart, exactly the difference of the radii. Thus the circles are internally tangent.

Indeed, take \(z_1=z_2=\frac95(3+4i)\). This point has modulus \(9\) and is \(\frac45\cdot5=4\) units from \(3+4i\). The distance between the chosen points is \(0\), the smallest possible value.`,
  },
  {
    id: 21184, number: 1121, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 14 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Conjugates", "Arguments of Complex Numbers"],
    question: String.raw`A complex number \(z\ne-1\) has magnitude \(1\) and argument \(\theta\). Which expression always gives the argument of \(\frac{1+z}{1+\bar z}\) modulo \(2\pi\), where \(\bar z\) denotes the conjugate of \(z\)?`,
    choices: [String.raw`\(-\theta\)`, String.raw`\(\frac\pi2-\theta\)`, String.raw`\(\theta\)`, String.raw`\(\pi-\theta\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(z\bar z=\lvert z\rvert^2=1\), we have \(\bar z=1/z\). Substituting, \(\frac{1+z}{1+\bar z}=\frac{1+z}{1+1/z}=\frac{z(1+z)}{z+1}=z\). The cancellation is valid because \(z\ne-1\). Thus the quotient has the same argument as \(z\), namely \(\theta\) modulo \(2\pi\).`,
  },
  {
    id: 21185, number: 1122, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 15 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Reflection"],
    question: String.raw`Let \(\alpha\in(0,\frac\pi2)\) be a constant angle. If \(P=(\cos\theta,\sin\theta)\) and \(Q=(\cos(\alpha-\theta),\sin(\alpha-\theta))\), then which of the following transformations takes \(P\) to \(Q\) for every \(\theta\)?`,
    choices: [String.raw`A rotation by angle \(\alpha\) clockwise about the origin`, String.raw`A rotation by angle \(\alpha\) counterclockwise about the origin`, String.raw`A reflection across a line going through the origin with slope \(\tan\alpha\)`, String.raw`A reflection across a line going through the origin with slope \(\tan(\alpha/2)\)`, "NOTA"], answer: "D",
    solution: String.raw`Both points are on the unit circle. If the reflecting line makes angle \(\beta\) with the positive \(x\)-axis, then the directed angle \(\theta-\beta\) from the line to \(P\) changes sign under reflection. The image therefore has angle \(\beta-(\theta-\beta)=2\beta-\theta\).

To obtain \(\alpha-\theta\) for every \(\theta\), choose \(\beta=\alpha/2\). The line through the origin at that angle has slope \(\tan(\alpha/2)\).`,
  },
  {
    id: 21186, number: 1123, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 16 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Euler's Formula", "Parity"],
    question: String.raw`Let \(n\) be a uniformly random positive integer in the range \([1,2026^{2026}]\). What is the probability that \(i^{2i^n}\) has a magnitude of \(1\)? Use the principal value of the complex power.`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`For even \(n\), \(i^n=\pm1\), so the outer exponent is \(\pm2\). Both \(i^2\) and \(i^{-2}\) equal \(-1\) and have magnitude \(1\).

For odd \(n\), the outer exponent is \(\pm2i\). Using \(i^w=e^{w i\pi/2}\) on the principal branch gives \(i^{\pm2i}=e^{\mp\pi}\). Neither has magnitude \(1\). Exactly half the integers in the range are even because \(2026^{2026}\) is even. Thus the probability is \(1/2\).`,
  },
  {
    id: 21187, number: 1124, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 17 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Roots of Unity"],
    question: String.raw`Let \(\omega\ne1\) be a cube root of unity. What is the real part of \(\omega^3\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(0\)`, String.raw`\(-1\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "A",
    solution: String.raw`A cube root of unity is a solution of \(z^3=1\). Although \(\omega\) itself is nonreal, cubing either allowed root gives \(\omega^3=1=1+0i\). The real part of this result is the coefficient independent of \(i\), which is \(1\).`,
  },
  {
    id: 21188, number: 1125, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 18 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Roots of Unity"],
    question: String.raw`Let \(\omega\ne1\) be a cube root of unity. What is the value of \(\omega+\omega^2\)?`,
    choices: [String.raw`\(i\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(-1\)`, "NOTA"], answer: "D",
    solution: String.raw`The condition \(\omega^3=1\) gives \(\omega^3-1=0\). Factor the difference of cubes to obtain \((\omega-1)(\omega^2+\omega+1)=0\). Since \(\omega\ne1\), the second factor must be zero. Subtracting \(1\) from both sides yields \(\omega+\omega^2=-1\).`,
  },
  {
    id: 21189, number: 1126, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 19 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Roots of Unity"],
    question: String.raw`Let \(\omega\ne1\) be a cube root of unity. What is the smallest positive integer \(n\) such that \((1+\omega^2)^n=(1+\omega^4)^n\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(5\)`, String.raw`\(1\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(\omega^3=1\) and \(\omega\ne1\), factoring \(\omega^3-1\) gives \(1+\omega+\omega^2=0\). Thus \(1+\omega^2=-\omega\) and \(1+\omega^4=1+\omega=-\omega^2\).

The equation becomes \((-\omega)^n=(-\omega^2)^n\). Divide by \((-\omega)^n\) to obtain \(1=\omega^n\). A nontrivial cube root of unity has order \(3\), so the least positive \(n\) is \(3\).`,
  },
  {
    id: 21190, number: 1127, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 20 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Roots of Unity", "Determinant"],
    question: String.raw`Let \(\omega\ne1\) be a cube root of unity. What is the determinant of \(\begin{bmatrix}1&1&1\\1&-1-\omega^2&\omega^2\\1&\omega^2&\omega\end{bmatrix}\)?`,
    choices: [String.raw`\(3\omega\)`, String.raw`\(3\omega^2\)`, String.raw`\(3\omega^2-3\omega\)`, String.raw`\(3\omega-3\omega^2\)`, "NOTA"], answer: "C",
    solution: String.raw`Factoring \(\omega^3-1=0\) and using \(\omega\ne1\) gives \(\omega+\omega^2=-1\). Replace the middle entry \(-1-\omega^2\) by \(\omega\). Subtract the first row from each of the other two rows, preserving the determinant.

Expanding along the new first column gives \((\omega-1)^2-(\omega^2-1)^2\). Factor this as \((\omega-\omega^2)(\omega+\omega^2-2)=-3(\omega-\omega^2)=3\omega^2-3\omega\).`,
  },
  {
    id: 21191, number: 1128, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 21 },
    topic: "Complex Numbers", difficulty: 2, methods: ["De Moivre's Theorem"],
    question: String.raw`If \(\theta=\arctan3\), then in which quadrant does \(8\theta\) lie?`,
    choices: ["I", "II", "III", "IV", "NOTA"], answer: "C",
    solution: String.raw`The first-quadrant number \(1+3i\) has argument \(\arctan3=\theta\). Raising it to the eighth power multiplies the argument by \(8\), so we can find the quadrant by repeated squaring.

First \((1+3i)^2=-8+6i\), then \((-8+6i)^2=28-96i\). Squaring again gives \((28-96i)^2=784-9216-5376i=-8432-5376i\). Both components are negative, placing \(8\theta\) in Quadrant III.`,
  },
  {
    id: 21192, number: 1129, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 22 },
    topic: "Complex Numbers", difficulty: 2, methods: ["De Moivre's Theorem"],
    question: String.raw`Let \(z=\cos2^\circ+i\sin2^\circ\). What is the value of \(\sum_{n=1}^{15}\operatorname{Im}(z^{2n-1})\)?

Hint. \(\sin\theta+\sin(3\theta)+\sin(5\theta)+\cdots+\sin((2n-1)\theta)=\frac{\sin^2(n\theta)}{\sin\theta}\).`,
    choices: [String.raw`\(\csc2^\circ\)`, String.raw`\(\frac13\csc2^\circ\)`, String.raw`\(\frac12\csc2^\circ\)`, String.raw`\(\frac14\csc2^\circ\)`, "NOTA"], answer: "D",
    solution: String.raw`Put \(\theta=2^\circ\). By De Moivre’s theorem, \(z^{2n-1}=\cos((2n-1)\theta)+i\sin((2n-1)\theta)\). Taking the imaginary parts gives the sum of the sines of the first \(15\) odd multiples of \(\theta\).

The hint evaluates this as \(\frac{\sin^2(15\theta)}{\sin\theta}=\frac{\sin^2(30^\circ)}{\sin2^\circ}\). Since \(\sin30^\circ=1/2\), the sum is \(\frac14\csc2^\circ\).`,
  },
  {
    id: 21193, number: 1130, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 23 },
    topic: "Complex Numbers", difficulty: 4, methods: ["Roots of Unity", "Binomial Theorem"],
    question: String.raw`Consider the summation \(S=\sum_{k=0}^{n-1}(1+\omega^k)^m\), where \(\omega\) is a primitive \(n\)th root of unity. What is the value of \(S\) given that \(n>m\) and both are positive integers? Leave your answer for \(S\) in terms of \(n,m\).`,
    choices: [String.raw`\(nm\)`, String.raw`\(n-1\)`, String.raw`\(n\)`, String.raw`\(m\)`, "NOTA"], answer: "C",
    solution: String.raw`Expand each term by the binomial theorem and sum first over \(k\). This gives \(S=\sum_{j=0}^m\binom mj\sum_{k=0}^{n-1}(\omega^j)^k\).

For \(1\le j\le m<n\), primitivity means \(\omega^j\ne1\). The inner geometric sum is \(\frac{1-(\omega^j)^n}{1-\omega^j}=0\) because \(\omega^n=1\). For \(j=0\) the inner sum has \(n\) terms all equal to \(1\). Its coefficient is \(\binom m0=1\), so \(S=n\).`,
  },
  {
    id: 21194, number: 1131, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 24 },
    topic: "Sequences and Series", difficulty: 1, methods: ["Power Series"],
    question: String.raw`The Taylor series for arctangent about zero is \(\arctan x=x-\frac{x^3}3+\frac{x^5}5-\frac{x^7}7+\cdots\) for \(\lvert x\rvert<1\). Using the first three terms, what is the approximation of \(\arctan\left(\frac12\right)\)?`,
    choices: [String.raw`\(\frac{223}{480}\)`, String.raw`\(\frac{227}{480}\)`, String.raw`\(\frac{233}{480}\)`, String.raw`\(\frac{237}{480}\)`, "NOTA"], answer: "A",
    solution: String.raw`Keep the terms of degrees \(1,3,5\). Substituting \(x=1/2\) gives \(\frac12-\frac{(1/2)^3}{3}+\frac{(1/2)^5}{5}=\frac12-\frac1{24}+\frac1{160}\). Using the common denominator \(480\) yields \(\frac{240-20+3}{480}=\frac{223}{480}\). This is the three-term approximation.`,
  },
  {
    id: 21195, number: 1132, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 25 },
    topic: "Complex Numbers", difficulty: 1, methods: [],
    question: String.raw`What is \((2+i)(3+i)\)?`,
    choices: [String.raw`\(5+5i\)`, String.raw`\(5+6i\)`, String.raw`\(6+6i\)`, String.raw`\(6+i\)`, "NOTA"], answer: "A",
    solution: String.raw`Distribute each term of the first factor across the second to get \((2+i)(3+i)=6+2i+3i+i^2\). Since \(i^2=-1\), the real terms add to \(6-1=5\) and the imaginary terms combine to \(2i+3i=5i\). The product is \(5+5i\).`,
  },
  {
    id: 21196, number: 1133, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 26 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Arguments of Complex Numbers"],
    question: String.raw`Consider the equation \(\tan^{-1}(\varphi_1)+\tan^{-1}(\varphi_2)=\frac\pi4\) where \(\varphi_1=\frac1a\) and \(\varphi_2=\frac1b\), with \(a,b\) both positive integers. What is \(ab\)?

Hint. Consider the product \((2+i)(3+i)\) and recall that multiplying complex numbers adds their arguments modulo \(2\pi\).`,
    choices: [String.raw`\(1\)`, String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(3\)`, "NOTA"], answer: "C",
    solution: String.raw`The numbers \(a+i\) and \(b+i\) have arguments \(\arctan(1/a)\) and \(\arctan(1/b)\). Their product \((ab-1)+(a+b)i\) has argument \(\pi/4\), so its real and imaginary parts are equal and positive.

Thus \(ab-1=a+b\), or \((a-1)(b-1)=2\). Since the factors are nonnegative integers, they must be \(1\) and \(2\) in either order. Therefore \(a,b\) are \(2,3\) in some order and \(ab=6\). Indeed \((2+i)(3+i)=5+5i\).`,
  },
  {
    id: 21197, number: 1134, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`One Machin-like formula is \(\frac\pi4=2\arctan\left(\frac12\right)-\arctan\left(\frac1{b_3}\right)\), where \(b_3\) is a positive integer. What is \(i^{b_3}\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(-1\)`, String.raw`\(i\)`, String.raw`\(-i\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(u=\arctan(1/2)\). The double-angle identity gives \(\tan(2u)=\frac{2(1/2)}{1-(1/2)^2}=\frac43\). The equation says \(\arctan(1/b_3)=2u-\pi/4\).

Using the tangent subtraction formula, \(\frac1{b_3}=\frac{4/3-1}{1+4/3}=\frac17\). Thus \(b_3=7\), so \(i^{b_3}=i^4i^3=1(-i)=-i\).`,
  },
  {
    id: 21198, number: 1135, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 28 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Consider the Machin-like formula \(\frac\pi4=2\arctan\left(\frac13\right)+\arctan\left(\frac1{b_4}\right)\), where \(b_4\) is a positive integer. What is \(i^{b_4}\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(-1\)`, String.raw`\(i\)`, String.raw`\(-i\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(v=\arctan(1/3)\). The double-angle formula gives \(\tan(2v)=\frac{2(1/3)}{1-(1/3)^2}=\frac34\). Isolating the second arctangent gives \(\arctan(1/b_4)=\pi/4-2v\).

Taking tangents now yields \(\frac1{b_4}=\frac{1-3/4}{1+3/4}=\frac17\). Hence \(b_4=7\) and \(i^{b_4}=i^7=i^4i^3=-i\).`,
  },
  {
    id: 21199, number: 1136, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 29 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Pythagorean Theorem"],
    question: String.raw`Consider the following two expressions.

\(22\arctan\frac{24478}{873131}+17\arctan\frac{685601}{69049993}\)

\(22\arctan\frac1{28}+\arctan\allowbreak\frac{\scriptsize 174407482180328366854565127}{\scriptsize 98646395734210062276153190241239}\)

Let \(n_1\) and \(n_2\) be the combined numbers of digits across the values inside the arctangents in the first and second expressions, respectively. Count the digits in the numerators and denominators of both fractions in each expression, excluding coefficients outside the arctangents. If \(z=n_1+xi\), \(x>0\), and \(\lvert z\rvert=n_2+3\), then what is \(x\)?`,
    choices: [String.raw`\(30\)`, String.raw`\(60\)`, String.raw`\(24\)`, String.raw`\(87\)`, "NOTA"], answer: "B",
    solution: String.raw`In the first expression the numerator and denominator lengths are \(5,6\) and \(6,8\), giving \(n_1=5+6+6+8=25\). In the second they are \(1,2\) and \(27,32\), giving \(n_2=1+2+27+32=62\).

Thus \(z=25+xi\) and \(\lvert z\rvert=65\). Squaring the modulus gives \(25^2+x^2=65^2\), so \(x^2=(65-25)(65+25)=3600\). Since \(x>0\), we take \(x=60\).`,
  },
  {
    id: 21200, number: 1137, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Complex Numbers", questionNumber: 30 },
    topic: "Complex Numbers", difficulty: 1, methods: ["Euler's Formula"],
    question: String.raw`For this problem, use the following simplified classification of points in the complex plane. A point off both axes is called unstable in the right half-plane and stable in the left half-plane. A point on either axis is called marginally stable. Let \(a=\scriptsize 98646395734210062276153190241239\) and \(b=\scriptsize 174407482180328366854565127\). What is the classification of \(e^{(a-b+1+28)\pi i}\)?`,
    choices: ["Unstable", "Stable", "Marginally Stable", "Stability Changes Periodically", "NOTA"], answer: "C",
    solution: String.raw`Let \(k\) be the integer in parentheses. The first two integers are odd, so their difference is even. Adding \(1+28=29\) makes \(k\) odd.

Euler’s formula gives \(e^{k\pi i}=\cos(k\pi)+i\sin(k\pi)=-1+0i\). This point lies on the real axis, so the classification specified in the question is marginally stable.`,
  },
];
