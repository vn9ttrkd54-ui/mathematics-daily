import type { Question } from "@/types/question";

export const alphaState2025AnalyticGeometryQuestions: Question[] = [
  {
    id: 21291, number: 1228, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 1 },
    topic: "Conic Sections", difficulty: 1, methods: [],
    question: String.raw`Derek wants to find the distance from the origin to the directrix of \(\frac{(y-4)^2}{16}=x-10\) or he’s getting fired, please help him.`,
    choices: [String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(\frac{39}{4}\)`, String.raw`\(8\)`, "NOTA"], answer: "B",
    solution: String.raw`Compare \((y-4)^2=16(x-10)\) with \((y-k)^2=4p(x-h)\). The vertex is \((10,4)\) and \(4p=16\), so \(p=4\). The directrix lies \(4\) units to the left of the vertex, at \(x=10-4=6\). The perpendicular from the origin ends at \((6,0)\), a distance of \(6\).`,
  },
  {
    id: 21292, number: 1229, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 2 },
    topic: "Polar", difficulty: 1, methods: [],
    question: String.raw`Find the number of petals of \(r=2025\cos(2026\theta)\).`,
    choices: [String.raw`\(2025\)`, String.raw`\(4050\)`, String.raw`\(2026\)`, String.raw`\(4052\)`, "NOTA"], answer: "D",
    solution: String.raw`For a rose \(r=a\cos(n\theta)\), each full cycle of the cosine gives a positive and a negative lobe. When \(n\) is even these make distinct petals, since replacing \(\theta\) by \(\theta+\pi\) keeps the sign of \(r\) and sends the point to the opposite side of the origin. There are \(2026\) cycles in one full turn, giving \(2\cdot2026=4052\) petals. The factor \(2025\) sets their length.`,
  },
  {
    id: 21293, number: 1230, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 3 },
    topic: "Vectors", difficulty: 1, methods: ["Dot Product"],
    question: String.raw`Evaluate \(\langle2,0,2,5\rangle\cdot\langle5,2,0,2\rangle\).`,
    choices: [String.raw`\(20\)`, String.raw`\(29\)`, String.raw`\(33\)`, String.raw`\(50\)`, "NOTA"], answer: "A",
    solution: String.raw`Multiply the components in matching positions and add the four products. The middle two products vanish because each contains a zero. This leaves \(2\cdot5+0\cdot2+2\cdot0+5\cdot2=10+0+0+10=20\).`,
  },
  {
    id: 21294, number: 1231, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 4 },
    topic: "Conic Sections", difficulty: 1, methods: [],
    question: String.raw`Consider ellipse \(\omega\colon\frac{x^2}{25}+\frac{y^2}{16}=1\). Find the area of the triangle formed by two foci of \(\omega\) and the intersection of \(\omega\) and the positive \(y\)-axis.`,
    choices: [String.raw`\(12\)`, String.raw`\(18\)`, String.raw`\(24\)`, String.raw`\(36\)`, "NOTA"], answer: "A",
    solution: String.raw`The larger denominator is under \(x^2\), so the foci lie on the \(x\)-axis. Their distance from the center is \(c=\sqrt{25-16}=3\), giving a base from \((-3,0)\) to \((3,0)\) of length \(6\). Setting \(x=0\) gives the positive intercept \((0,4)\). The triangle has height \(4\) and area \(\frac12\cdot6\cdot4=12\).`,
  },
  {
    id: 21295, number: 1232, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 5 },
    topic: "Conic Sections", difficulty: 2, methods: [],
    question: String.raw`Ellipse \(\frac{x^2}{36}+\frac{y^2}{a^2}=1\) and hyperbola \(\frac{x^2}{a^2}-\frac{y^2}{16}=1\) share the same foci, find the value of \(\lvert a\rvert\).`,
    choices: [String.raw`\(\sqrt{10}\)`, String.raw`\(10\)`, String.raw`\(2\sqrt5\)`, String.raw`\(6\)`, "NOTA"], answer: "A",
    solution: String.raw`The hyperbola opens horizontally, so both sets of foci must lie on the \(x\)-axis. For the ellipse the squared distance from the center to a focus is \(36-a^2\). For the hyperbola it is \(a^2+16\).

Equating them gives \(36-a^2=a^2+16\), hence \(2a^2=20\) and \(\lvert a\rvert=\sqrt{10}\). Since \(10<36\), the ellipse does have a horizontal major axis.`,
  },
  {
    id: 21296, number: 1233, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 6 },
    topic: "Vectors", difficulty: 2, methods: ["Cross Product"],
    question: String.raw`Find the magnitude of the cross product of \(\langle2,3,4\rangle\) and \(\langle5,8,9\rangle\).`,
    choices: [String.raw`\(30\)`, String.raw`\(\sqrt{30}\)`, String.raw`\(25\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Form the three components of the cross product in cyclic order. They are \(3\cdot9-4\cdot8=-5\), \(4\cdot5-2\cdot9=2\) and \(2\cdot8-3\cdot5=1\). The magnitude of \(\langle-5,2,1\rangle\) is \(\sqrt{(-5)^2+2^2+1^2}=\sqrt{30}\).`,
  },
  {
    id: 21297, number: 1234, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 7 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Point \(P\colon(2,4)\) is rotated \(60^\circ\) clockwise about point \((6,0)\) to point \(Q\colon(m,n)\). Find \(m+n\).`,
    choices: [String.raw`\(6-4\sqrt3\)`, String.raw`\(6\sqrt3+6\)`, String.raw`\(4\sqrt3+6\)`, String.raw`\(12\sqrt3+6\)`, "NOTA"], answer: "C",
    solution: String.raw`Relative to \((6,0)\), the point \(P\) is at \((-4,4)\), a distance \(4\sqrt2\) away in direction \(135^\circ\). The clockwise rotation changes that direction to \(135^\circ-60^\circ=75^\circ\).

Adding the center back gives \(m+n=6+4\sqrt2(\cos75^\circ+\sin75^\circ)\). Since \(\cos t+\sin t=\sqrt2\cos(t-45^\circ)\), this is \(6+8\cos30^\circ=6+4\sqrt3\).`,
  },
  {
    id: 21298, number: 1235, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 8 },
    topic: "Vectors", difficulty: 3, methods: ["Cross Product", "Planes"],
    question: String.raw`Plane \(\mathcal P\) is defined by vectors \(\langle2,3,5\rangle,\langle5,7,6\rangle\), it passes through point \((6,2,3)\) and point \((x,0,0)\). The value of \(x\) can be written in the simplest form of \(\frac mn\), compute \(m+n\).`,
    choices: [String.raw`\(62\)`, String.raw`\(79\)`, String.raw`\(83\)`, String.raw`\(96\)`, "NOTA"], answer: "D",
    solution: String.raw`A vector perpendicular to both given directions is normal to the plane. Their cross product is \(\langle18-35,25-12,14-15\rangle=\langle-17,13,-1\rangle\). The displacement from \((6,2,3)\) to any point in the plane has zero dot product with this normal.

Thus \(-17(x-6)+13(y-2)-(z-3)=0\). At the \(x\)-intercept, \(y=z=0\), giving \(-17x+102-26+3=0\). So \(x=79/17\) in lowest terms and \(m+n=79+17=96\).`,
  },
  {
    id: 21299, number: 1236, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 9 },
    topic: "Optimization", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`Parabola \(y=-x^2+6x+7\) meets \(y\)-axis at \(A\), positive \(x\)-axis as \(B\). A line parallel to \(x\)-axis meets the parabola at point \(A\) and a second point at \(C\). Point \(D\) lies on the parabola and point \(E\) lies on \(\overline{AB}\) such that \(DE\perp AC\). The maximum area of the quadrilateral \(ADCE\) can be written in the simplest form of \(\frac ab\), find \(a+b\).`,
    choices: [String.raw`\(52\)`, String.raw`\(1924\)`, String.raw`\(157\)`, String.raw`\(151\)`, "NOTA"], answer: "D",
    solution: String.raw`Setting \(x=0\) gives \(A=(0,7)\). The factorization \(-x^2+6x+7=(7-x)(x+1)\) gives \(B=(7,0)\). Solving \(-x^2+6x+7=7\) gives \(x=0,6\), so \(C=(6,7)\) and \(AC=6\).

Since \(DE\) is vertical and \(AB\) has equation \(y=7-x\), write \(D=(t,-t^2+6t+7)\) and \(E=(t,7-t)\) for \(0\le t\le7\). Then \(DE=-t^2+7t=\frac{49}{4}-(t-\frac72)^2\). Its greatest value is \(49/4\) at \(t=7/2\), where the diagonals cross inside the quadrilateral.

The area with perpendicular diagonals is \(\frac12 AC\cdot DE\), so the maximum is \(3\cdot\frac{49}{4}=\frac{147}{4}\). Hence \(a+b=151\).`,
  },
  {
    id: 21300, number: 1237, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 10 },
    topic: "Inverse Functions", difficulty: 1, methods: ["Reflection"],
    question: String.raw`Given \(f(x)=5x+10\), reflect \(f(x)\) about \(y=x\) to attain a new function \(g(x)\), evaluate \(g(10)\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`Reflection about \(y=x\) exchanges the coordinates of every point, so \(g\) is the inverse of \(f\). The original line goes through \((0,10)\) because \(f(0)=10\). The reflected line therefore goes through \((10,0)\), giving \(g(10)=0\).`,
  },
  {
    id: 21301, number: 1238, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 11 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Reflection", "Trigonometric Identities"],
    question: String.raw`Given \(f(x)=5x\), reflect \(f(x)\) about \(y=2x\) to attain a new function \(y=mx\), \(m\) can be written in the simplest form of \(\frac ab\), compute \(a+b\).`,
    choices: [String.raw`\(36\)`, String.raw`\(37\)`, String.raw`\(13\)`, String.raw`\(14\)`, "NOTA"], answer: "A",
    solution: String.raw`Let the original line, mirror and reflected line make angles \(\alpha,\beta,\gamma\) with the positive \(x\)-axis. Reflection gives \(\alpha-\beta=\beta-\gamma\). Their tangents are \(5,2,m\), respectively.

Applying the tangent subtraction formula gives \(\frac{5-2}{1+5\cdot2}=\frac{2-m}{1+2m}\). Thus \(3(1+2m)=11(2-m)\), so \(17m=19\). The reduced fraction is \(19/17\) and \(a+b=36\).`,
  },
  {
    id: 21302, number: 1239, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 12 },
    topic: "Polar", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Convert \(x^2y+y^3=x^2+y^2+xy\) into polar coordinates for points other than the origin.`,
    choices: [String.raw`\(r=\tan\theta+\cot\theta\)`, String.raw`\(r=\sec\theta+\sin\theta\)`, String.raw`\(r=\tan\theta+\sin\theta\)`, String.raw`\(r=\csc\theta+\cos\theta\)`, "NOTA"], answer: "D",
    solution: String.raw`Factor the left side as \(y(x^2+y^2)\). Using \(x=r\cos\theta\), \(y=r\sin\theta\) and \(x^2+y^2=r^2\) gives \(r^3\sin\theta=r^2(1+\sin\theta\cos\theta)\).

Divide by \(r^2\) away from the origin. Then \(r\sin\theta=1+\sin\theta\cos\theta\), which rules out \(\sin\theta=0\). Dividing by \(\sin\theta\) gives \(r=\csc\theta+\cos\theta\). The original Cartesian equation also includes the isolated point \((0,0)\).`,
  },
  {
    id: 21303, number: 1240, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 13 },
    topic: "Conic Sections", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`Parabolas \(y=x^2-5x+3\) and \(x=y^2-y-4\) intersect at distinct points \(A,B,C,D\). The perpendicular bisectors of \(AC\) and \(BD\) meet at \((m,n)\). Find \(m+n\). (Hint: add them up)`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(7\)`, "NOTA"], answer: "C",
    solution: String.raw`Every intersection point satisfies both equations, so it also satisfies their sum, \(x+y=x^2+y^2-5x-y-1\). Rearrange to get \(x^2-6x+y^2-2y=1\). Completing the squares gives \((x-3)^2+(y-1)^2=11\).

Thus all four points lie on a circle centered at \((3,1)\). The perpendicular bisector of each chord passes through the center, so the two specified bisectors meet there. Hence \(m+n=3+1=4\).`,
  },
  {
    id: 21304, number: 1241, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 14 },
    topic: "Conic Sections", difficulty: 3, methods: ["Pythagorean Theorem"],
    question: String.raw`Consider hyperbola \(\frac{x^2}{9}-\frac{y^2}{16}=1\), denote its foci as \(F_1,F_2\) (\(F_1\) lies to the left of \(F_2\)). Circle centered at the origin passing through \(F_1,F_2\) meets the hyperbola at \(Q\) in the first quadrant. Find the length of \(F_2Q\), the value can be written in the simplest form of \(\sqrt p+q\) for integers \(p,q\), find \(p+q\).`,
    choices: [String.raw`\(29\)`, String.raw`\(38\)`, String.raw`\(41\)`, String.raw`\(44\)`, "NOTA"], answer: "B",
    solution: String.raw`The foci are \(c=\sqrt{9+16}=5\) units from the center, so \(F_1F_2\) is a diameter of length \(10\). The angle at \(Q\) subtending this diameter is a right angle. On the right branch the focal distances differ by \(2a=6\), with \(F_1\) farther away.

Let \(F_2Q=x\). The Pythagorean theorem gives \(x^2+(x+6)^2=100\), or \(x^2+6x=32\). Thus \((x+3)^2=41\), and the positive length is \(\sqrt{41}-3\). We get \(p+q=41-3=38\).`,
  },
  {
    id: 21305, number: 1242, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 15 },
    topic: "Polar", difficulty: 3, methods: ["Trigonometric Identities"],
    question: String.raw`Consider graph \(\Gamma\colon(x^2+y^2)^2=3y(3x^2-y^2)\), point \(P\) lies on \(\Gamma\). Compute the maximum length of \(OP\), where \(O\) is the origin of the Cartesian plane.`,
    choices: [String.raw`\(\frac32\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(3\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`Use \(x=r\cos\theta\), \(y=r\sin\theta\) with \(r=OP\ge0\). Then \(r^4=3r^3\sin\theta(3\cos^2\theta-\sin^2\theta)\). For \(r>0\) divide by \(r^3\) to get \(r=3(3\sin\theta-4\sin^3\theta)=3\sin(3\theta)\).

The triple-angle identity shows \(r\le3\). The value \(3\) occurs at \(\theta=\pi/6\), and the origin has distance zero, so the maximum is \(3\).`,
  },
  {
    id: 21306, number: 1243, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 16 },
    topic: "Conic Sections", difficulty: 4, methods: ["Pythagorean Theorem"],
    question: String.raw`Consider \(y=\frac{x^2}4\) with focus \(F\) and directrix \(\mathcal L\). Denote the origin of the Cartesian plane as \(O\), extend \(FO\) to meet \(\mathcal L\) at \(P\). Select point \(Q\) on the parabola such that \(\angle FQP=90^\circ\). Denote the area of \(\triangle FQP\) as \(S\), \(S^2=a\sqrt b-c\) for integers \(a,b,c\) and \(b\) is square-free. Compute \(a+b+c\).`,
    choices: [String.raw`\(9\)`, String.raw`\(11\)`, String.raw`\(17\)`, String.raw`\(24\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(x^2=4y\), the focus is \(F=(0,1)\) and the directrix is \(y=-1\), so \(P=(0,-1)\). The midpoint \(O\) of the hypotenuse \(FP\) is the circumcenter of the right triangle, giving \(OQ=1\).

Project \(Q\) onto \(FP\) at \(R\). Put \(RP=t\). This is the perpendicular distance from \(Q\) to the directrix, so \(QF=t\) by the parabola property. Also \(FR=2-t\) and \(OR=t-1\) since \(Q\) is above the \(x\)-axis.

Compute \(QR^2\) in two right triangles to get \(t^2-(2-t)^2=1-(t-1)^2\). Thus \(t^2+2t-4=0\) and the positive solution is \(t=\sqrt5-1\). The base \(FP\) is \(2\), so \(S=QR\) and \(S^2=4t-4=4\sqrt5-8\). Therefore \(a+b+c=4+5+8=17\).`,
  },
  {
    id: 21307, number: 1244, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 17 },
    topic: "Vectors", difficulty: 3, methods: ["Planes"],
    question: String.raw`Consider point \(A\colon(5,8,10)\), and point \(B\colon(m,n,p)\) on plane \(2x+3y-z=3\) such that the length of \(AB\) is minimized, find \(m+n+p\).`,
    choices: [String.raw`\(17\)`, String.raw`\(21\)`, String.raw`\(29\)`, String.raw`\(15\)`, "NOTA"], answer: "A",
    solution: String.raw`The shortest segment from \(A\) to the plane is perpendicular to it. The coefficients of the plane give a normal vector \(\langle2,3,-1\rangle\), so the desired point is \((5+2t,8+3t,10-t)\) for some \(t\).

Substitute into the plane to get \(2(5+2t)+3(8+3t)-(10-t)=3\). This reduces to \(24+14t=3\), so \(t=-3/2\). Adding the coordinates now yields \(m+n+p=23+4t=17\).`,
  },
  {
    id: 21308, number: 1245, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 18 },
    topic: "Conic Sections", difficulty: 2, methods: ["Tangency"],
    question: String.raw`Consider ellipse \(\frac{x^2}{25}+\frac{y^2}{9}=1\) with focus \(F\) on positive \(x\)-axis. Point \(Q\) on the ellipse satisfies \(FQ\perp x\)-axis, the tangent of the ellipse at \(Q\) meets \(x\)-axis at \(P\), compute the length of \(FP\). (Hint: The equation of the tangent of the ellipse \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\) at a given point \((p,q)\) is: \(\frac{px}{a^2}+\frac{qy}{b^2}=1\))`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(\frac94\)`, String.raw`\(\frac{13}4\)`, "NOTA"], answer: "C",
    solution: String.raw`The focus is \(F=(\sqrt{25-9},0)=(4,0)\). Since \(FQ\) is vertical, \(Q=(4,q)\) with \(\frac{16}{25}+\frac{q^2}{9}=1\), giving \(q=\pm9/5\). Either choice leads to the same intercept.

By the hint the tangent has equation \(\frac{4x}{25}+\frac{qy}{9}=1\). At \(P\) we have \(y=0\), hence \(x=25/4\). Subtract the focus coordinate to get \(FP=25/4-4=9/4\).`,
  },
  {
    id: 21309, number: 1246, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 19 },
    topic: "Geometry", difficulty: 4, methods: ["Tangency", "Pythagorean Theorem"],
    question: String.raw`Two circles with radii \(2\) and \(6\) are drawn, the distance between their centers is \(10\). Points \(A,C\) are on the smaller circle and \(B,D\) are on the larger circle. Line \(AB\) is the external tangent of the circles and line \(CD\) is the internal tangent of the circles. Denote the intersection of \(AB\) and \(CD\) as \(E\), \(AE<BE\), find the value of \(AE\). The answer can be written in the form of \(\sqrt a-\sqrt b\) for integers \(a,b\), compute \(a+b\).`,
    choices: [String.raw`\(24\)`, String.raw`\(30\)`, String.raw`\(46\)`, String.raw`\(93\)`, "NOTA"], answer: "B",
    solution: String.raw`Resolve the line between centers into components along and perpendicular to each tangent. For the external tangent the perpendicular component is the difference of radii, \(6-2=4\). For the internal tangent it is the sum, \(6+2=8\). Thus \(AB=\sqrt{100-16}=2\sqrt{21}\) and \(CD=\sqrt{100-64}=6\).

Tangents from a common point to a circle are equal. Write \(AE=CE=x\) and \(BE=DE=y\), with \(x<y\). Each of \(AB\) and \(CD\) must equal either \(x+y\) or \(y-x\), depending on whether \(E\) lies between the points of contact. Since \(AB>CD\), we have \(x+y=2\sqrt{21}\) and \(y-x=6\).

Subtracting gives \(x=\sqrt{21}-3=\sqrt{21}-\sqrt9\). Hence \(a+b=21+9=30\).`,
  },
  {
    id: 21310, number: 1247, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 20 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Triangle Inequality"],
    question: String.raw`Consider circles \(\omega\colon(x-1)^2+(y+2)^2=1\) and \(\Gamma\colon(x-5)^2+(y-3)^2=9\). Point \(P\) lies on \(x\)-axis, points \(M,N\) lie on \(\omega\) and \(\Gamma\). Compute the minimum value of \(PM+PN\).`,
    choices: [String.raw`\(\sqrt{41}\)`, String.raw`\(4\)`, String.raw`\(\sqrt{61}\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`Denote the centers by \(A=(1,-2)\) and \(B=(5,3)\). Since \(P\) lies on the \(x\)-axis, \(PA\ge2\) and \(PB\ge3\). For fixed \(P\) the closest points on the circles are along the segments to their centers, giving \(PM=PA-1\) and \(PN=PB-3\).

The triangle inequality gives \(PA+PB\ge AB\), and equality occurs where \(\overline{AB}\) crosses the \(x\)-axis because the centers are on opposite sides. The minimum is \(\sqrt{4^2+5^2}-4=\sqrt{41}-4\), which is less than \(3\) and hence absent from the choices.`,
  },
  {
    id: 21311, number: 1248, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 21 },
    topic: "Conic Sections", difficulty: 5, methods: ["Tangency"],
    question: String.raw`Consider hyperbola \(\frac{x^2}{9}-\frac{y^2}{16}=1\) with left focus \(F_1\) and right focus \(F_2\). Circle \(\omega\) centered at the origin \(O\) is tangent to the hyperbola. A line \(\ell\) from \(F_1\) is tangent to \(\omega\) at \(M\). Assume \(\ell\) meets the hyperbola at \(N,S\), \(F_1N<F_1S\). Denote the midpoint of \(F_1S\) as \(J\), compute \(\lvert OJ-JM\rvert\).`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(1.5\)`, String.raw`\(2.5\)`, "NOTA"], answer: "A",
    solution: String.raw`The hyperbola has vertices \((\pm3,0)\) and foci \((\pm5,0)\). The circle centered at \(O\) touches at the vertices, so \(OM=3\). The right triangle \(OF_1M\) gives \(F_1M=\sqrt{25-9}=4\).

By symmetry take the upper tangent. Its unit direction from \(F_1\) is \((4/5,3/5)\) by the same right triangle. At signed distance \(t\) along it the coordinates are \((-5+4t/5,3t/5)\). Substituting into the hyperbola gives \(7t^2-128t+256=0\), or \((t-16)(7t-16)=0\). Thus \(S\) is on the right branch at distance \(16\), and \(F_1J=8\) gives \(JM=8-4=4\).

The focal distance difference is \(2a=6\), so \(F_2S=16-6=10\). Since \(J\) and \(O\) are the midpoints of \(F_1S\) and \(F_1F_2\), \(OJ=F_2S/2=5\). Hence \(\lvert OJ-JM\rvert=\lvert5-4\rvert=1\).`,
  },
  {
    id: 21312, number: 1249, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 22 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Point-to-Line Distance Formula", "Vieta's Formulas"],
    question: String.raw`Line \(y=kx\) is tangent to \(x^2-8x+y^2-2y=-8\), the sum of all possible \(k\) can be written in the simplest form of \(\frac mn\), compute \(m+n\).`,
    choices: [String.raw`\(13\)`, String.raw`\(8\)`, String.raw`\(19\)`, String.raw`\(15\)`, "NOTA"], answer: "D",
    solution: String.raw`Complete the squares to get \((x-4)^2+(y-1)^2=9\). Tangency means the distance from \((4,1)\) to \(kx-y=0\) equals the radius \(3\), so \(\frac{\lvert4k-1\rvert}{\sqrt{k^2+1}}=3\).

Squaring gives \(16k^2-8k+1=9k^2+9\), or \(7k^2-8k-8=0\). Both real roots satisfy the distance condition because both sides before squaring were nonnegative. By Vieta’s formulas their sum is \(8/7\), yielding \(m+n=15\).`,
  },
  {
    id: 21313, number: 1250, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 23 },
    topic: "Conic Sections", difficulty: 3, methods: ["Eccentricity"],
    question: String.raw`Consider hyperbola \(\mathcal P\colon\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\) with a right focus \(F\). A point \(M\) on \(\mathcal P\) satisfies \(MF\perp x\)-axis. Denote the origin of the Cartesian plane as \(O\), and \(OF=FM\). The eccentricity of \(\mathcal P\) can be written in the simplest form of \(\frac{r+\sqrt s}{t}\) for integers \(r,s,t\), \(s\) is square-free, find \(r+s+t\).`,
    choices: [String.raw`\(6\)`, String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, "NOTA"], answer: "B",
    solution: String.raw`Scaling preserves eccentricity, so choose units in which \(OF=FM=1\). This gives \(F=(1,0)\), \(M=(1,\pm1)\) and \(a^2+b^2=1\). Substituting \(M\) gives \(\frac1{a^2}-\frac1{1-a^2}=1\).

Multiply through by \(a^2(1-a^2)\) to get \(1-2a^2=a^2-a^4\). Of the roots \(a^2=(3\pm\sqrt5)/2\), only the smaller is below \(1\). Taking the positive semiaxis gives \(a=(\sqrt5-1)/2\). Thus \(e=1/a=(1+\sqrt5)/2\), and \(r+s+t=8\).`,
  },
  {
    id: 21314, number: 1251, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 24 },
    topic: "Geometry", difficulty: 5, methods: ["Angle Bisector Theorem"],
    question: String.raw`Consider \(\triangle ABC\) with circumcircle \(\omega\) and incenter \(I\). Extend \(AI\) to meet \(\omega\) at \(P\), extend \(BI\) to meet \(AC\) at \(Q\). Given \(AB=5\), \(BC=8\), \(I,P,C,Q\) lie on the same circle, compute \(AC^2\).`,
    choices: [String.raw`\(69\)`, String.raw`\(79\)`, String.raw`\(57\)`, String.raw`\(65\)`, "NOTA"], answer: "D",
    solution: String.raw`Connect \(CP\). Let \(\angle BAI=\angle CAI=\alpha\) and \(\angle ABI=\angle CBI=\beta\). Since \(A,B,C,P\) are concyclic, \(\angle PCB=\angle PAB=\alpha\). In cyclic quadrilateral \(IPCQ\), the exterior angle \(\angle AIQ\) equals \(\angle QCP=\angle ACP\).

As \(IQ\) extends \(BI\), the exterior angle of \(\triangle AIB\) gives \(\angle AIQ=\alpha+\beta\). Also \(\angle ACP=\angle ACB+\alpha\). Thus \(\angle ACB=\beta=\angle QBC\), so \(CQ=BQ\).

The angle bisector theorem gives \(AQ:CQ=5:8\). Set \(AQ=5x\), \(CQ=BQ=8x\) and \(AC=13x\). Stewart’s theorem for cevian \(BQ\) yields \(25(8x)+64(5x)=13x((8x)^2+5x\cdot8x)\). Cancel \(x>0\) to get \(520=13\cdot104x^2\), hence \(x^2=5/13\) and \(AC^2=169x^2=65\).`,
  },
  {
    id: 21315, number: 1252, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 25 },
    topic: "Complex Numbers", difficulty: 4, methods: ["Real and Imaginary Parts", "Symmetry"],
    question: String.raw`Consider complex number \(z\) such that the real part and the imaginary part of both \(\frac z2\) and \(\frac2z\) lie in the interval \([-1,1]\). Compute the area of the shape formed by \(z\) in complex plane. The answer can be written in the form of \(a-b\pi\) for integers \(a,b\), find \(a+b\).`,
    choices: [String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(14\)`, String.raw`\(15\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(z=x+iy\). The first condition gives \(-2\le x,y\le2\). Since \(\frac2z=\frac{2(x-iy)}{x^2+y^2}\), the second gives \(2\lvert x\rvert\le x^2+y^2\) and \(2\lvert y\rvert\le x^2+y^2\) for \(z\ne0\). Completing squares excludes the interiors of four unit circles centered at \((\pm1,0)\) and \((0,\pm1)\).

In the first quadrant start with a \(2\) by \(2\) square and remove two semicircles of total area \(\pi\). They overlap in a lens with endpoints \((0,0)\) and \((1,1)\). Each half of the lens is a quarter disk minus a right triangle of legs \(1\), so the overlap is \(2(\pi/4-1/2)=\pi/2-1\).

Adding that overlap back once gives \(4-\pi+\pi/2-1=3-\pi/2\) per quadrant. Excluding the origin does not affect area. The total is \(12-2\pi\), so \(a+b=14\).`,
  },
  {
    id: 21316, number: 1253, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 26 },
    topic: "Geometry", difficulty: 4, methods: ["Tangency", "Double-Angle Identity"],
    question: String.raw`Consider square \(ABCD\) with side-length of \(8\). Extend \(AD\) to \(E\) such that \(DE=2\), construct a circle \(\omega\) centered at \(E\) with radius \(2\). Select a point \(X\) on \(CD\) such that line \(BX\) is tangent to \(\omega\). The length of \(DX\) can be written in the simplest form of \(\frac{a+b\sqrt c}{d}\), find \(a+b+c+d\).`,
    choices: [String.raw`\(29\)`, String.raw`\(33\)`, String.raw`\(37\)`, String.raw`\(58\)`, "NOTA"], answer: "E",
    solution: String.raw`Let \(DX=x\) and \(\angle EXD=\theta\). Since \(ED\perp CD\), \(XD\) is tangent to the circle at \(D\). The other tangent ray from \(X\) points along the extension of \(BX\) beyond \(X\). The line to the center bisects the angle between the two tangent rays, so the vertically opposite angle \(\angle BXC\) is \(2\theta\).

The right triangles give \(\tan\theta=2/x\) and \(\tan(2\theta)=8/(8-x)\). Apply the double-angle formula to get \(\frac{4x}{x^2-4}=\frac8{8-x}\). Cross-multiplying gives \(3x^2-8x-8=0\), with roots \((4\pm2\sqrt{10})/3\).

Only the plus sign gives a positive length. Therefore \(a+b+c+d=4+2+10+3=19\), which is not listed.`,
  },
  {
    id: 21317, number: 1254, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 27 },
    topic: "Conic Sections", difficulty: 4, methods: ["Eccentricity", "Law of Cosines"],
    question: String.raw`Consider ellipse \(\omega\) with eccentricity \(\frac{\sqrt3}2\) and foci \(F_1,F_2\). Point \(P\) on \(\omega\) satisfies that \(PF_1-PF_2=3\), \(\angle F_1PF_2=60^\circ\). The area of \(\triangle PF_1F_2\) can be written in the simplest form of \(\frac{m\sqrt n}{p}\), evaluate \(m+n+p\).`,
    choices: [String.raw`\(28\)`, String.raw`\(37\)`, String.raw`\(42\)`, String.raw`\(44\)`, "NOTA"], answer: "D",
    solution: String.raw`Write the semimajor axis as \(2a\). Then the center-to-focus distance is \(2a\cdot\frac{\sqrt3}2=\sqrt3a\), so \(F_1F_2=2\sqrt3a\). Put \(PF_2=x\) and \(PF_1=x+3\). The sum of distances to the foci is \(2x+3=4a\).

By the law of cosines, \(12a^2=x^2+(x+3)^2-2x(x+3)\cos60^\circ=x^2+3x+9\). Substitute \(a=(2x+3)/4\) to obtain \(3(2x+3)^2=4(x^2+3x+9)\). Expanding gives \(8x(x+3)=9\).

The area is \(\frac12x(x+3)\sin60^\circ=\frac12\cdot\frac98\cdot\frac{\sqrt3}2=\frac{9\sqrt3}{32}\). Thus \(m+n+p=9+3+32=44\).`,
  },
  {
    id: 21318, number: 1255, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 28 },
    topic: "Conic Sections", difficulty: 5, methods: ["Eccentricity", "Vieta's Formulas"],
    question: String.raw`Consider ellipse \(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\), \((a>b)\), its eccentricity is \(\frac12\), denote the intersection of the ellipse and positive \(y\)-axis as \(A\), two foci as \(F_1,F_2\). The perpendicular bisector of \(AF_2\) meets the ellipse at \(P,Q\). Evaluate the perimeter of \(\triangle APQ\) given \(PQ=30\).`,
    choices: [String.raw`\(65\)`, String.raw`\(90\)`, String.raw`\(52\)`, String.raw`\(69\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(F_1=(-k,0)\) and \(F_2=(k,0)\). Since \(k/a=1/2\), we have \(a=2k\) and \(b=\sqrt{a^2-k^2}=\sqrt3k\). Then \(A=(0,\sqrt3k)\) makes \(\triangle AF_1F_2\) equilateral. The perpendicular bisector of \(AF_2\) passes through \(F_1\) with slope \(1/\sqrt3\), giving \(y=(x+k)/\sqrt3\).

Substituting into the ellipse yields \(\frac{x^2}{4k^2}+\frac{(x+k)^2}{9k^2}=1\), or \(13x^2+8kx-32k^2=0\). For the two roots \(x_1>x_2\), Vieta’s formulas give \((x_1-x_2)^2=(-8k/13)^2+128k^2/13=1728k^2/169\). Therefore \(PQ=\sqrt{1+1/3}(x_1-x_2)=48k/13\). Setting this equal to \(30\) gives \(k=65/8\).

Since \(F_1\) is inside the ellipse on the chord, \(PQ=PF_1+QF_1\). Also \(PA=PF_2\) and \(QA=QF_2\) by the bisector property. The perimeter becomes the two focal sums \((PF_1+PF_2)+(QF_1+QF_2)=4a=8k=65\).`,
  },
  {
    id: 21319, number: 1256, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 29 },
    topic: "Conic Sections", difficulty: 4, methods: ["Distance Formula"],
    question: String.raw`Consider parabola \(\mathcal P\) pointing upwards with vertex at the origin of the Cartesian plane. Denote the focus of it as \(F\) and the directrix of it as \(\mathcal L\). Point \(P\) with \(x\)-coordinate \(4\) is selected on \(\mathcal P\). The perpendicular bisector of \(FP\) meets \(\mathcal L\) at \(Q\). Given the \(x\)-coordinate of \(Q\) is \(3\), compute the value of \(FP^2\). The answer is in the simplest form of \(\frac{a+b\sqrt c}{d}\), find \(a+b+c+d\).`,
    choices: [String.raw`\(40\)`, String.raw`\(68\)`, String.raw`\(46\)`, String.raw`\(52\)`, "NOTA"], answer: "C",
    solution: String.raw`Let the focus be \(F=(0,k)\) for \(k>0\), so the directrix is \(y=-k\) and the parabola is \(x^2=4ky\). Thus \(P=(4,4/k)\) and \(Q=(3,-k)\). By the parabola property \(FP\) equals the distance from \(P\) to the directrix, namely \(4/k+k\).

The perpendicular bisector gives \(PQ=QF\), so \(1+(4/k+k)^2=9+4k^2\). Expanding and canceling yields \(16/k^2=3k^2\), hence \(k^2=4/\sqrt3\).

The same equality now gives \(FP^2=8+4k^2=8+16/\sqrt3=\frac{24+16\sqrt3}{3}\). Therefore \(a+b+c+d=24+16+3+3=46\).`,
  },
  {
    id: 21320, number: 1257, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 30 },
    topic: "Conic Sections", difficulty: 5, methods: ["Tangency", "Pythagorean Theorem"],
    question: String.raw`Ellipse \(\mathcal E\) can be expressed as \(\frac{x^2}{a^2}+\frac{y^2}{36}=1\) (\(a>6\)). Denote two foci of \(\mathcal E\) as \(F_1,F_2\). Parabola \(\mathcal P\) pointing upwards passes through \(F_1,F_2\), its focus is \(A\colon(0,-6)\). Denote the vertex of \(\mathcal P\) as \(B\) and the directrix as \(\mathcal L\). Given the circumcircle of \(\triangle ABF_1\) is tangent to \(\mathcal L\). Compute the smallest integer greater than the length of \(AB\).`,
    choices: [String.raw`\(10\)`, String.raw`\(11\)`, String.raw`\(12\)`, String.raw`\(13\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(AB=k>0\). Then \(B=(0,-6-k)\) and \(\mathcal L\) is \(y=-6-2k\). Take \(F_1=(c,0)\) with \(c=\sqrt{a^2-36}\). Since \(F_1\) is on the parabola, \(AF_1\) equals its distance to \(\mathcal L\). Thus \(a=\sqrt{c^2+36}=6+2k\) and \(c^2=4k^2+24k\).

The circumcenter \(O'\) lies on the perpendicular bisector of \(AB\), so its height is \(-6-k/2\). Tangency to \(\mathcal L\) gives radius \(3k/2\). Its horizontal distance from the \(y\)-axis is therefore \(\sqrt{(3k/2)^2-(k/2)^2}=\sqrt2k\). It must be on the same side as \(F_1\), since otherwise both coordinate differences to \(F_1\) would exceed those to \(A\).

Using \(O'F_1=3k/2\) gives \((c-\sqrt2k)^2+(6+k/2)^2=(3k/2)^2\). Substitute \(c^2=4k^2+24k\) and simplify to \(2k^2+15k+18=2k\sqrt{2k^2+12k}\). Both sides are positive. Squaring and factoring gives \((k+6)(4k^3-36k^2-81k-54)=0\).

For \(k>0\) this is \(4(k-9)=81/k+54/k^2\). The left side increases while the right side decreases, so there is at most one solution. At \(k=10\) we have \(4k^2(k-9)=400<864=81k+54\), while at \(k=11\) we have \(968>945\). By continuity \(10<k<11\), so the required integer is \(11\).`,
  },
];
