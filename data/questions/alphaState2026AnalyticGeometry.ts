import type { Question } from "@/types/question";

export const alphaState2026AnalyticGeometryQuestions: Question[] = [
  {
    id: 21111, number: 1048, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 1 },
    topic: "Analytic Geometry", difficulty: 1, methods: ["Distance Formula"],
    question: String.raw`What is the distance between the points \((-4,7)\) and \((11,-1)\)?`,
    choices: [String.raw`\(13\)`, String.raw`\(15\)`, String.raw`\(17\)`, String.raw`\(23\)`, "NOTA"], answer: "C",
    solution: String.raw`The horizontal change is \(11-(-4)=15\) and the vertical change is \(-1-7=-8\). These give perpendicular legs of lengths \(15\) and \(8\). The distance is the hypotenuse, so it equals \(\sqrt{15^2+(-8)^2}=\sqrt{225+64}=\sqrt{289}=17\).`,
  },
  {
    id: 21112, number: 1049, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 2 },
    topic: "Conic Sections", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`What is the area of the ellipse given by the equation \(36x^2-144x+9y^2+18y+45=0\)?`,
    choices: [String.raw`\(6\pi\)`, String.raw`\(9\pi\)`, String.raw`\(12\pi\)`, String.raw`\(18\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`We can divide everything by \(9\) to get \(4x^2-16x+y^2+2y+5=0\). Completing the squares gives \(4(x-2)^2+(y+1)^2=12\). Dividing by \(12\) gives the standard form \(\frac{(x-2)^2}{3}+\frac{(y+1)^2}{12}=1\).

The denominators are the squares of the semiaxis lengths. The area of the ellipse is \(\pi ab=\pi\sqrt3\sqrt{12}=6\pi\).`,
  },
  {
    id: 21113, number: 1050, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 3 },
    topic: "Conic Sections", difficulty: 2, methods: [],
    question: String.raw`A hyperbola has vertices at \((2,2)\) and \((2,-4)\), with one focus at \((2,-6)\). Which of the following gives the equation of the hyperbola?`,
    choices: [String.raw`\(\frac{(x-2)^2}{16}-\frac{(y+1)^2}{9}=1\)`, String.raw`\(\frac{(x+1)^2}{16}-\frac{(y-2)^2}{9}=1\)`, String.raw`\(\frac{(y+1)^2}{9}-\frac{(x-2)^2}{16}=1\)`, String.raw`\(\frac{(y+1)^2}{16}-\frac{(x-2)^2}{9}=1\)`, "NOTA"], answer: "C",
    solution: String.raw`The center is the midpoint of the vertices, \((2,-1)\). The vertices lie directly above and below the center, so the transverse axis is vertical and the \(y\) term comes first.

The distance from the center to a vertex is \(a=3\), and to a focus it is \(c=5\). For a hyperbola \(a^2+b^2=c^2\), so \(b^2=25-9=16\). The equation is \(\frac{(y+1)^2}{9}-\frac{(x-2)^2}{16}=1\).`,
  },
  {
    id: 21114, number: 1051, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 4 },
    topic: "Analytic Geometry", difficulty: 1, methods: [],
    question: String.raw`Which of the following is the perpendicular bisector of the segment connecting \((1,4)\) and \((3,-6)\)?`,
    choices: [String.raw`\(x-5y=7\)`, String.raw`\(x+5y=9\)`, String.raw`\(5x+y=9\)`, String.raw`\(5x-y=11\)`, "NOTA"], answer: "A",
    solution: String.raw`The slope of the segment is \(\frac{-6-4}{3-1}=-5\), so the slope of a perpendicular line is its negative reciprocal, \(1/5\). The midpoint is \((\frac{1+3}{2},\frac{4-6}{2})=(2,-1)\). The bisector passes through that point, so \(y+1=\frac15(x-2)\). Multiply by \(5\) and rearrange to get \(x-5y=7\).`,
  },
  {
    id: 21115, number: 1052, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 5 },
    topic: "Conic Sections", difficulty: 2, methods: [],
    question: String.raw`The latus rectum of a parabola has endpoints at \((1,3)\) and \((7,3)\). Which of the following could be the vertex of the parabola?`,
    choices: [String.raw`\((4,3)\)`, String.raw`\((4,4.5)\)`, String.raw`\((4,5.5)\)`, String.raw`\((4,6)\)`, "NOTA"], answer: "B",
    solution: String.raw`The latus rectum passes through the focus and is perpendicular to the axis of symmetry. Its midpoint \((4,3)\) is the focus. Its length is \(7-1=6\). For a parabola with focal distance \(p\), the latus rectum has length \(4p\), so \(p=6/4=1.5\).

The axis is vertical. Moving \(1.5\) units up or down from the focus gives possible vertices \((4,4.5)\) and \((4,1.5)\). Only the first is listed.`,
  },
  {
    id: 21116, number: 1053, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 6 },
    topic: "Analytic Geometry", difficulty: 3, methods: [],
    question: String.raw`The point \((3,7)\) is rotated \(\frac{2\pi}{3}\) radians counterclockwise about the point \((-1,1)\). If its new location is the point \((a,b)\), what is the value of \(a+b\)?`,
    choices: [String.raw`\(4-3\sqrt3\)`, String.raw`\(-4+2\sqrt3\)`, String.raw`\(1-5\sqrt3\)`, String.raw`\(-5-\sqrt3\)`, "NOTA"], answer: "D",
    solution: String.raw`Recentering to rotate about the origin, we get the point \((4,6)\). On the Argand plane, multiplication by \(\cos(2\pi/3)+i\sin(2\pi/3)\) rotates this vector counterclockwise without changing its length.

The product \((4+6i)(-\frac12+i\frac{\sqrt3}{2})\) is \((-2-3\sqrt3)+(-3+2\sqrt3)i\). Add the center \((-1,1)\) back to get \((a,b)=(-3-3\sqrt3,-2+2\sqrt3)\). Hence \(a+b=-5-\sqrt3\).`,
  },
  {
    id: 21117, number: 1054, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 7 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Dot Product"],
    question: String.raw`Let \(\theta\) be the acute angle between the lines \(4x+3y=1\) and \(2x-y=7\). What is \(\cos^2\theta\)?`,
    choices: [String.raw`\(\frac4{11}\)`, String.raw`\(\frac34\)`, String.raw`\(\frac27\)`, String.raw`\(\frac15\)`, "NOTA"], answer: "D",
    solution: String.raw`The positions of the lines do not affect their angle. Their slopes are \(-4/3\) and \(2\), so we can choose direction vectors \(u=\langle-3,4\rangle\) and \(v=\langle1,2\rangle\). Their dot product is \(-3+8=5\) and their lengths are \(5\) and \(\sqrt5\).

Thus \(\cos\theta=\frac{u\cdot v}{\|u\|\|v\|}=\frac{5}{5\sqrt5}\). Squaring gives \(\cos^2\theta=\frac15\).`,
  },
  {
    id: 21118, number: 1055, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 8 },
    topic: "Polar", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`The polar graph \(r=8\cos(\theta+\pi)\cos(\theta+\frac\pi2)\) is a rose curve with how many petals?`,
    choices: [String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(8\)`, String.raw`\(16\)`, "NOTA"], answer: "B",
    solution: String.raw`Use \(\cos(\theta+\pi)=-\cos\theta\) and \(\cos(\theta+\pi/2)=-\sin\theta\). Then \(r=8\cos\theta\sin\theta=4\sin(2\theta)\). The radius returns to zero at each multiple of \(\pi/2\). Between consecutive zeros it reaches magnitude \(4\) once. The four intervals in a full turn trace four distinct petals, with negative radii placing two of them in the opposite directions.`,
  },
  {
    id: 21119, number: 1056, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 9 },
    topic: "Vectors", difficulty: 3, methods: ["Scalar Triple Product"],
    question: String.raw`What is the volume of a tetrahedron with vertices \((0,0,0)\), \((3,1,0)\), \((-1,4,-2)\), and \((3,-1,6)\)?`,
    choices: [String.raw`\(11\)`, String.raw`\(\frac{25}2\)`, String.raw`\(\frac{38}3\)`, String.raw`\(14\)`, "NOTA"], answer: "A",
    solution: String.raw`Take the three edges from the origin as vectors \(u,v,w\) in the order listed. The cross product \(v\times w\) is \(\langle24-2,-6+6,1-12\rangle=\langle22,0,-11\rangle\). Hence \(u\cdot(v\times w)=3(22)+1(0)+0(-11)=66\).

The absolute scalar triple product is the volume of the parallelepiped. The tetrahedron uses half of its base and has one third the volume of a prism with that triangular base and height. Its volume is \(66/6=11\).`,
  },
  {
    id: 21120, number: 1057, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 10 },
    topic: "Polar", difficulty: 2, methods: ["Law of Cosines"],
    question: String.raw`What is the distance between the polar points \((3,\frac{5\pi}{12})\) and \((7,\frac{13\pi}{12})\)?`,
    choices: [String.raw`\(\sqrt{58}\)`, String.raw`\(5\sqrt3\)`, String.raw`\(2\sqrt{21}\)`, String.raw`\(10\)`, "NOTA"], answer: "E",
    solution: String.raw`The segments from the origin have lengths \(3\) and \(7\). Their included angle is \(\frac{13\pi}{12}-\frac{5\pi}{12}=\frac{2\pi}{3}\). By the law of cosines, \(d^2=3^2+7^2-2(3)(7)\cos(2\pi/3)=58+21=79\) because the cosine is \(-1/2\). The distance \(\sqrt{79}\) is absent from A–D, whose squares are \(58,75,84,100\).`,
  },
  {
    id: 21121, number: 1058, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 11 },
    topic: "Conic Sections", difficulty: 3, methods: ["Eccentricity"],
    question: String.raw`An ellipse has a focus at \((4,2)\), a corresponding directrix at \(x=19\), and an eccentricity of \(\frac12\). What is its enclosed area?`,
    choices: [String.raw`\(25\pi\sqrt3\)`, String.raw`\(\frac{100\pi\sqrt3}3\)`, String.raw`\(\frac{50\pi\sqrt3}3\)`, String.raw`\(50\pi\sqrt3\)`, "NOTA"], answer: "D",
    solution: String.raw`The directrix is vertical, so the major axis is horizontal. From the center, the focus and its corresponding directrix are on the same side at distances \(c=ae\) and \(a/e\). Their separation is \(19-4=15\).

With \(e=1/2\), this gives \(2a-a/2=15\), so \(a=10\) and \(c=5\). Using \(a^2-b^2=c^2\) gives \(b=\sqrt{100-25}=5\sqrt3\). The enclosed area is \(\pi ab=50\pi\sqrt3\).`,
  },
  {
    id: 21122, number: 1059, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 12 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Tangency"],
    question: String.raw`The line \(y=mx+b\) is tangent to the circle \((x-4)^2+(y+2)^2=85\) at the point \((-2,5)\). What is the value of \(b\)?`,
    choices: [String.raw`\(\frac83\)`, String.raw`\(\frac{35}6\)`, String.raw`\(\frac{47}7\)`, String.raw`\(8\)`, "NOTA"], answer: "C",
    solution: String.raw`A tangent line to a circle is perpendicular to the radius drawn to the point of tangency. The slope from the center \((4,-2)\) to \((-2,5)\) is \(\frac{5+2}{-2-4}=-7/6\), so the tangent has slope \(6/7\). Plugging \((-2,5)\) into \(y=\frac67x+b\) gives \(5=-\frac{12}{7}+b\), or \(b=\frac{47}{7}\).`,
  },
  {
    id: 21123, number: 1060, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 13 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`A circle with equation \(x^2-4x+y^2+10y=20\) has two tangent lines with a slope of \(3\). What is the distance between these two tangent lines?`,
    choices: [String.raw`\(10\)`, String.raw`\(2\sqrt{42}\)`, String.raw`\(4\sqrt5\)`, String.raw`\(14\)`, "NOTA"], answer: "D",
    solution: String.raw`Complete the squares by adding \(4\) and \(25\) to both sides. This gives \((x-2)^2+(y+5)^2=49\), so the radius is \(7\). The two tangents are parallel. Their radii at the points of contact are perpendicular to both lines and point in opposite directions. The separation is the full diameter, \(2(7)=14\), regardless of the common slope.`,
  },
  {
    id: 21124, number: 1061, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 14 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Shoelace Theorem"],
    question: String.raw`What is the area of a circle that goes through the points \((2,2)\), \((-1,-4)\), and \((-2,-1)\)?`,
    choices: [String.raw`\(\frac{25\pi}2\)`, String.raw`\(\frac{33\pi}2\)`, String.raw`\(9\pi\)`, String.raw`\(14\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`Treat the points as vertices of a triangle and find the circumradius. The shoelace formula gives twice the triangle’s area as \(\lvert(-8+1-4)-(-2+8-2)\rvert=15\). The side lengths by the distance formula are \(\sqrt{9+36}=3\sqrt5\), \(\sqrt{1+9}=\sqrt{10}\) and \(\sqrt{16+9}=5\).

Using \(R=abc/(4\Delta)\) with \(\Delta=15/2\), we get \(R=\frac{3\sqrt5\sqrt{10}\cdot5}{30}=\frac{5\sqrt2}{2}\). The circle has area \(\pi R^2=\frac{25\pi}{2}\).`,
  },
  {
    id: 21125, number: 1062, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 15 },
    topic: "Polar", difficulty: 2, methods: ["Eccentricity"],
    question: String.raw`What is the shape of the polar graph \(r=\frac{3}{3-5\cos\theta}\)?`,
    choices: ["Ellipse", "Cardioid", "Lemniscate", "Hyperbola", "NOTA"], answer: "D",
    solution: String.raw`Normalize the denominator by dividing the numerator and denominator by \(3\). This gives \(r=\frac{1}{1-\frac53\cos\theta}\). In the polar conic form \(r=\frac{ed}{1-e\cos\theta}\), the coefficient of the cosine gives the eccentricity \(e\). Here \(e=5/3>1\), which identifies a hyperbola.`,
  },
  {
    id: 21126, number: 1063, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 16 },
    topic: "Geometry", difficulty: 3, methods: [],
    question: String.raw`A regular octahedron is inscribed in the sphere \(x^2+y^2+z^2=1\). What is the volume of the octahedron?`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac43\)`, String.raw`\(\frac53\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`This is a sphere of radius one. Rotate the octahedron so its six vertices are the positive and negative unit points on the three coordinate axes. The coordinate planes split it into eight congruent triangular pyramids.

In the first octant the base in the \(xy\)-plane is a right triangle with both legs \(1\), so its area is \(1/2\). The apex \((0,0,1)\) gives height \(1\). Each pyramid has volume \(\frac13\cdot\frac12\cdot1=\frac16\), giving \(8/6=4/3\) in all.`,
  },
  {
    id: 21127, number: 1064, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 17 },
    topic: "Analytic Geometry", difficulty: 1, methods: ["Point-to-Line Distance Formula"],
    question: String.raw`What is the distance between the point \((2,7)\) and the line \(x+7y=16\)?`,
    choices: [String.raw`\(\frac{11\sqrt2}3\)`, String.raw`\(\sqrt{61}\)`, String.raw`\(\frac{7\sqrt2}2\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`Write the line as \(x+7y-16=0\). The perpendicular distance to \(Ax+By+C=0\) is the absolute value of the expression at the point divided by the length of the normal vector \((A,B)\). Here that gives \(\frac{\lvert2+7(7)-16\rvert}{\sqrt{1^2+7^2}}=\frac{35}{5\sqrt2}=\frac{7\sqrt2}{2}\).`,
  },
  {
    id: 21128, number: 1065, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 18 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`What is the distance between the point \((5,-2,4)\) and the line \(\frac{x+4}{2}=\frac{y-1}{3}=z+1\)?`,
    choices: [String.raw`\(3\sqrt5\)`, String.raw`\(\sqrt{93}\)`, String.raw`\(\sqrt{101}\)`, String.raw`\(\sqrt{115}\)`, "NOTA"], answer: "C",
    solution: String.raw`Set the common value equal to \(t\). Then a point on the line is \((2t-4,3t+1,t-1)\). Its squared distance from \((5,-2,4)\) is \((2t-9)^2+(3t+3)^2+(t-5)^2\).

Expanding and completing the square gives \(14t^2-28t+115=14(t-1)^2+101\). The square is nonnegative and vanishes at \(t=1\). The minimum squared distance is \(101\), so the distance is \(\sqrt{101}\).`,
  },
  {
    id: 21129, number: 1066, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 19 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Angle Bisector Theorem"],
    question: String.raw`The acute angle between the lines \(y=\frac34x\) and \(y=-\frac5{12}x\) is bisected by the line \(y=mx\), where \(m\) can be written as \(\frac ab\) for two relatively prime positive integers \(a\) and \(b\). What is the value of \(a+b\)?`,
    choices: [String.raw`\(5\)`, String.raw`\(9\)`, String.raw`\(25\)`, String.raw`\(37\)`, "NOTA"], answer: "B",
    solution: String.raw`Use the triangle with vertices \(O=(0,0)\), \(P=(12,9)\) and \(Q=(12,-5)\). The sides have lengths \(OP=15\), \(OQ=13\), \(PQ=14\). The angle at \(O\) is acute since \(14^2<15^2+13^2\).

By the angle bisector theorem the intersection with \(PQ\) divides it in the ratio \(15:13\). It is \(14(15/28)=15/2\) units below \(P\), at \((12,3/2)\). Hence \(m=(3/2)/12=1/8\), giving \(a+b=9\).`,
  },
  {
    id: 21130, number: 1067, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 20 },
    topic: "Vectors", difficulty: 3, methods: ["Cross Product"],
    question: String.raw`What is the area of a triangle with vertices at \((1,0,-2)\), \((4,-5,-1)\), and \((-3,6,2)\)?`,
    choices: [String.raw`\(\frac{\sqrt{269}}2\)`, String.raw`\(\frac{3\sqrt{55}}2\)`, String.raw`\(3\sqrt{26}\)`, String.raw`\(22\)`, "NOTA"], answer: "C",
    solution: String.raw`Take the first vertex as the starting point. Subtract it from each of the other two to get \(u=\langle3,-5,1\rangle\) and \(v=\langle-4,6,4\rangle\). Their cross product is \(\langle-20-6,-4-12,18-20\rangle=\langle-26,-16,-2\rangle\).

The magnitude gives the area of the parallelogram spanned by the vectors. The triangle takes up half, so its area is \(\frac12\sqrt{26^2+16^2+2^2}=\sqrt{234}=3\sqrt{26}\).`,
  },
  {
    id: 21131, number: 1068, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 21 },
    topic: "Analytic Geometry", difficulty: 4, methods: ["Distance Formula"],
    question: String.raw`Rectangle \(ABCD\) lies on the coordinate plane such that each vertex coincides with a lattice point. If point \(A\) is at \((0,0)\) and point \(C\) is at \((8,2)\), what is the sum of all possible areas of \(ABCD\)?`,
    choices: [String.raw`\(50\)`, String.raw`\(64\)`, String.raw`\(68\)`, String.raw`\(80\)`, "NOTA"], answer: "D",
    solution: String.raw`The diagonals of a rectangle are equal and bisect each other. Thus \(B\) and \(D\) are opposite points on the circle with diameter \(AC\). Its center is \((4,1)\) and its squared radius is \(4^2+1^2=17\).

Since the only way to express \(17\) as a sum of two integer squares is \(1+16\), the offsets from the center are \((\pm1,\pm4)\) and \((\pm4,\pm1)\). Excluding \(A,C\) leaves three pairs.

If \(B=(x,y)\), then \(D=(8-x,2-y)\) and the area is the absolute determinant \(\lvert x(2-y)-y(8-x)\rvert=\lvert2x-8y\rvert\). Choosing one point from each pair, \((0,2),(3,-3),(3,5)\), gives areas \(16,30,34\). Their sum is \(80\).`,
  },
  {
    id: 21132, number: 1069, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 22 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Tangency"],
    question: String.raw`Two circles are drawn on the coordinate plane, given by the equations \((x-5)^2+(y-5)^2=25\) and \((x+5)^2+(y-5)^2=25\). A third circle is drawn external to both circles, such that it is tangent to both circles and the \(x\)-axis. What is the area enclosed by the third circle?`,
    choices: [String.raw`\(\frac{25\pi}{4}\)`, String.raw`\(\frac{50\pi}{9}\)`, String.raw`\(4\pi\)`, String.raw`\(\frac{25\pi}{16}\)`, "NOTA"], answer: "D",
    solution: String.raw`Let the radius of the third circle be \(r\). It is equidistant from the two given centers, so its center lies on the \(y\)-axis. It cannot lie below the \(x\)-axis, since then its distance to \((5,5)\) would exceed \(5+r\). Tangency to the axis therefore gives center \((0,r)\).

External tangency requires \(\sqrt{25+(5-r)^2}=5+r\). Squaring gives \(50-10r+r^2=25+10r+r^2\), or \(20r=25\). Thus \(r=5/4\) and the area is \(\pi(5/4)^2=25\pi/16\).`,
  },
  {
    id: 21133, number: 1070, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 23 },
    topic: "Geometry", difficulty: 2, methods: [],
    question: String.raw`A regular \(n\)-gon (a polygon with \(n\) sides) is circumscribed about a circle with a radius of \(2\). What is the area of the \(n\)-gon, in terms of \(n\)?`,
    choices: [String.raw`\(2n\tan\frac{2\pi}n\)`, String.raw`\(2n\tan\frac\pi n\)`, String.raw`\(4n\tan\frac{2\pi}n\)`, String.raw`\(4n\tan\frac\pi n\)`, "NOTA"], answer: "D",
    solution: String.raw`The apothem of the polygon is the radius of the inscribed circle, \(2\). Drawing segments from the center to every vertex and every side midpoint creates \(2n\) congruent right triangles. The angle at the center of each is \(2\pi/(2n)=\pi/n\).

If the half-side length is \(x\), then \(\tan(\pi/n)=x/2\), so \(x=2\tan(\pi/n)\). The area of each triangle is \(\frac12(2)x=x\). Multiplying by \(2n\) gives \(4n\tan(\pi/n)\).`,
  },
  {
    id: 21134, number: 1071, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 24 },
    topic: "Conic Sections", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`A parabola has the graph of \(4y=x^2+6x-3\). A line going through the focus of the parabola intersects the parabola at \(x=3\) and \(x=A\), where \(A\ne3\). What is the value of \(A\)?`,
    choices: [String.raw`\(-9\)`, String.raw`\(-4\)`, String.raw`\(-\frac{11}3\)`, String.raw`\(-\frac72\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \((x+3)^2=4(y+3)\). The vertex is \((-3,-3)\) and \(4p=4\), so the focus is one unit above it at \((-3,-2)\). At \(x=3\) the parabola gives \(y=6\). The line through the focus and \((3,6)\) has slope \(8/6=4/3\), giving \(y=\frac43x+2\).

Substitution gives \(4(\frac43x+2)=x^2+6x-3\). Clearing denominators gives \(3x^2+2x-33=0\), or \((x-3)(3x+11)=0\). The second intersection has \(A=-11/3\).`,
  },
  {
    id: 21135, number: 1072, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 25 },
    topic: "Conic Sections", difficulty: 3, methods: ["Discriminant Test"],
    question: String.raw`What shape is the conic section defined by the graph \(4x^2+5xy+2y^2-3x+y-2=0\)? If it is a degenerate conic, choose E (NOTA).`,
    choices: ["Circle", "Non-Circular Ellipse", "Parabola", "Hyperbola", "NOTA"], answer: "B",
    solution: String.raw`For \(Ax^2+Bxy+Cy^2+Dx+Ey+F=0\), the discriminant is \(B^2-4AC=5^2-4(4)(2)=-7<0\), so the quadratic part is of ellipse type.

Check that there are distinct real points. At \(y=0\) the equation becomes \(4x^2-3x-2=0\), with positive discriminant \(9+32=41\). This rules out an empty set or a single point. A circle in rectangular coordinates has equal squared coefficients and no mixed term. This ellipse has unequal coefficients and a nonzero \(xy\) term, so it is non-circular.`,
  },
  {
    id: 21136, number: 1073, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 26 },
    topic: "Probability", difficulty: 4, methods: [],
    question: String.raw`A circle with center \(R\) has the point \(A\) lying on its circumference. What is the probability a point chosen uniformly by area inside the circle is closer to \(A\) than to \(R\)?`,
    choices: [String.raw`\(\frac{2\pi-\sqrt3}{4\pi}\)`, String.raw`\(\frac{4\pi-3\sqrt3}{12\pi}\)`, String.raw`\(\frac{2\sqrt3-\pi}{4\pi}\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "B",
    solution: String.raw`Scaling and rotating do not change the area fraction. Use the unit circle, with \(R=(0,0)\) and \(A=(0,1)\). The perpendicular bisector of \(RA\) is \(y=1/2\). Points closer to \(A\) lie above this line.

The chord endpoints are \((\pm\sqrt3/2,1/2)\). Their polar angles are \(\pi/6\) and \(5\pi/6\), so the sector angle is \(2\pi/3\). Subtract the triangle below the arc from the sector to get the cap area \(\frac12(2\pi/3)-\frac12\sin(2\pi/3)=\pi/3-\sqrt3/4\). Divide by \(\pi\) to obtain \(\frac{4\pi-3\sqrt3}{12\pi}\).`,
  },
  {
    id: 21137, number: 1074, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 27 },
    topic: "Combinatorics", difficulty: 5, methods: [],
    question: String.raw`Let \(S\) be the set of all lattice points \((x,y)\) where \(x,y\in\{0,1,2\}\). How many distinct circles pass through at least \(3\) points within \(S\)?`,
    choices: [String.raw`\(58\)`, String.raw`\(60\)`, String.raw`\(76\)`, String.raw`\(84\)`, "NOTA"], answer: "E",
    solution: String.raw`There are \(\binom93=84\) triples. Exclude the three rows, three columns and two diagonals, leaving \(76\) noncollinear triples. Each defines a circle, but four points on the same circle produce four triples. We must count more than just squares.

A circle meets a row in at most two points. If two rows each contain a pair, the pairs have the same midpoint \(x\)-coordinate by symmetry. The three possible pairs of columns have different midpoints, so both rows use the same pair of columns. This gives \(\binom32^2=9\) rectangles. None of their circles contains a fifth grid point. Indeed, on the third row a point in either chosen column would put three points on a vertical line. A point in the unused column would have to lie in a row between the other two if the chosen columns are adjacent (it lies farther from the center horizontally), or outside them if the columns are \(0,2\) (it lies closer horizontally). In both cases its squared horizontal distance changes by \(2\) or \(1\) respectively, while the squared vertical distance changes by \(1\) or \(2\) respectively. These do not cancel.

Otherwise four points have row counts \(2,1,1\). Neither singleton can use a column of the pair. Reflection across the vertical diameter would put a second point in its row. Thus these four points form a kite. With the pair in columns \(0,2\), the singletons must be in column \(1\), and the pair must be in the middle row to give equal radii. This gives one diamond. With columns \(0,1\) or \(1,2\), the singletons are \(3/2\) horizontally from the center and the pair is \(1/2\) away. Their squared horizontal distances differ by \(2\), so the paired row must be an outer row, with squared vertical distance \((3/2)^2\) versus \((1/2)^2\) for the singletons. Both outer rows work for each pair, giving four more circles.

There are \(9+1+4=14\) circles counted four times each. The number of distinct circles is \(76-3(14)=34\), so the answer is NOTA.`,
  },
  {
    id: 21138, number: 1075, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 28 },
    topic: "Complex Numbers", difficulty: 3, methods: ["Distance Formula"],
    question: String.raw`The graph of \(\lvert z-2i+5\rvert+\lvert z-6i-1\rvert=14\) on the Argand plane creates an enclosed region of what area?`,
    choices: [String.raw`\(7\pi\sqrt{13}\)`, String.raw`\(28\pi\sqrt{13}\)`, String.raw`\(21\pi\)`, String.raw`\(42\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`The two absolute values are distances from \(z\) to \(-5+2i\) and \(1+6i\). Their sum is constant, so the curve is an ellipse with foci \((-5,2)\) and \((1,6)\). The distance between the foci is \(\sqrt{6^2+4^2}=2\sqrt{13}\), giving \(c=\sqrt{13}\).

The major axis has length \(2a=14\), so \(a=7\). Now \(b^2=a^2-c^2=49-13=36\), hence \(b=6\). The area is \(\pi ab=42\pi\).`,
  },
  {
    id: 21139, number: 1076, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 29 },
    topic: "Vectors", difficulty: 3, methods: ["Dot Product"],
    question: String.raw`Let \(\vec u,\vec v\), and \(\vec w\) be three vectors on the coordinate plane such that \(\|\vec u\|=\|\vec v\|\) and \(\vec u+\vec v=\langle1,1\rangle\), with \(\vec w=\vec u-\vec v\). If \(\vec w\) is placed to start at the origin, what shape is the locus of all possible endpoints of \(\vec w\)?`,
    choices: ["1 Line", "Parabola", "2 Intersecting Lines", "Hyperbola", "NOTA"], answer: "A",
    solution: String.raw`Set \(s=\vec u+\vec v=\langle1,1\rangle\). Then \(\vec w\cdot s=(\vec u-\vec v)\cdot(\vec u+\vec v)=\|\vec u\|^2-\|\vec v\|^2=0\). If \(\vec w=\langle x,y\rangle\), this says \(x+y=0\).

Conversely, for any such \(\vec w\), take \(\vec u=(s+\vec w)/2\) and \(\vec v=(s-\vec w)/2\). They have the required sum and difference, and equal lengths since \(s\cdot\vec w=0\). Every point on the line \(y=-x\) occurs.`,
  },
  {
    id: 21140, number: 1077, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Analytic Geometry", questionNumber: 30 },
    topic: "Conic Sections", difficulty: 2, methods: [],
    question: String.raw`What is the area of the region enclosed by the graph \(2026^2(x-2026)^2+2026(y+2026)^2=2026^2\)?`,
    choices: [String.raw`\(\frac{\pi}{2026}\)`, String.raw`\(\pi\)`, String.raw`\(\pi\sqrt{2026}\)`, String.raw`\(2026\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`Dividing both sides by \(2026^2\) gives \(\frac{(x-2026)^2}{1}+\frac{(y+2026)^2}{2026}=1\). This is an ellipse centered at \((2026,-2026)\). Its semiaxes are the square roots of the denominators, \(1\) and \(\sqrt{2026}\). Translation does not change area, so its area is \(\pi(1)\sqrt{2026}=\pi\sqrt{2026}\).`,
  },
];
