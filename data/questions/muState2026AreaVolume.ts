import type { Question } from "@/types/question";

export const muState2026AreaVolumeQuestions: Question[] = [
  {
    id: 11013, number: 890, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 1 },
    topic: "Geometry", difficulty: 1, methods: [],
    question: String.raw`Mr. P likes to have his things well coordinated. Ever the observationalist, he begins timing the movement of his ducks in seconds. His ducks start at \((1,0)\), \((-1,\sqrt3)\), and \((-3,0)\). What is the area of the triangle initially formed by Mr. P’s ducks?`,
    choices: [String.raw`\(1\)`, String.raw`\(\sqrt3\)`, String.raw`\(2\sqrt3\)`, String.raw`\(4\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`Use the two points on the \(x\)-axis for the base. Its length is \(1-(-3)=4\). The perpendicular distance from \((-1,\sqrt3)\) to the \(x\)-axis is \(\sqrt3\), so this is a triangle with base \(4\) and height \(\sqrt3\). Its area is \(\frac12(4)\sqrt3=2\sqrt3\).`,
  },
  {
    id: 11014, number: 891, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 2 },
    topic: "Parametric", difficulty: 3, methods: [],
    question: String.raw`Mr. P likes to have his things well coordinated. His first duck travels counterclockwise along \(x^2+y^2=1\) at \(1\) unit/s, starting at \((1,0)\). His second duck travels clockwise along \(x^2+y^2=4\) at \(2\) units/s, starting at \((-1,\sqrt3)\). His third duck travels counterclockwise along \(x^2+y^2=9\) at \(3\) units/s, starting at \((-3,0)\). All start at the same time.

What is the area of the triangle formed by Mr. P’s ducks after \(\frac\pi4\) seconds?`,
    choices: [String.raw`\(1\)`, String.raw`\(\sqrt2\)`, String.raw`\(\sqrt3\)`, String.raw`\(2\)`, "NOTA"], answer: "D",
    solution: String.raw`Angular speed is linear speed divided by radius. Each duck turns through one radian per second. The first and third ducks start opposite each other and turn in the same direction, so they always form a base of length \(1+3=4\) through the origin.

At \(t=\pi/4\) this base is tilted at \(\pi/4\). The second duck begins at angle \(2\pi/3\) and moves clockwise, so its angle relative to the base is \(2\pi/3-2(\pi/4)=\pi/6\). Its height above the base is \(2\sin(\pi/6)=1\), giving area \(\frac12(4)(1)=2\).`,
  },
  {
    id: 11015, number: 892, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 3 },
    topic: "Parametric", difficulty: 3, methods: [],
    question: String.raw`Mr. P likes to have his things well coordinated. His first duck travels counterclockwise along \(x^2+y^2=1\) at \(1\) unit/s, starting at \((1,0)\). His second duck travels clockwise along \(x^2+y^2=4\) at \(2\) units/s, starting at \((-1,\sqrt3)\). His third duck travels counterclockwise along \(x^2+y^2=9\) at \(3\) units/s, starting at \((-3,0)\). All start at the same time.

How many seconds does it take for Mr. P to get all his ducks in a row? That is, when are they first collinear?`,
    choices: [String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi3\)`, String.raw`\(\frac{2\pi}3\)`, String.raw`\(\frac{5\pi}6\)`, "NOTA"], answer: "B",
    solution: String.raw`Each duck has angular speed \(1\) since its speed equals its radius. The first and third ducks remain opposite each other on a line through the origin that turns counterclockwise through angle \(t\). The second duck has angle \(2\pi/3-t\).

They are collinear when the difference \(2\pi/3-2t\) is a multiple of \(\pi\). This angle starts strictly between \(0\) and \(\pi\) and decreases, so its first such value is \(0\). Solving \(2\pi/3-2t=0\) gives \(t=\pi/3\) seconds.`,
  },
  {
    id: 11016, number: 893, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 4 },
    topic: "Definite Integrals", difficulty: 4, methods: [],
    question: String.raw`Mr. P likes to have his things well coordinated. His first duck travels counterclockwise along \(x^2+y^2=1\) at \(1\) unit/s, starting at \((1,0)\). His second duck travels clockwise along \(x^2+y^2=4\) at \(2\) units/s, starting at \((-1,\sqrt3)\). His third duck travels counterclockwise along \(x^2+y^2=9\) at \(3\) units/s, starting at \((-3,0)\). All start at the same time.

What is the average area of the triangle formed by Mr. P’s ducks between the start time and the first time they are all in a row?`,
    choices: [String.raw`\(\frac{3\sqrt3}\pi\)`, String.raw`\(\frac6\pi\)`, String.raw`\(\frac{6\sqrt3}\pi\)`, String.raw`\(\frac9\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`Dividing each speed by its radius gives angular speed \(1\). The first and third ducks stay opposite each other, forming a base of length \(4\) at angle \(t\). The second duck’s angle is \(2\pi/3-t\), so its angle relative to the base drops from \(2\pi/3\) to \(0\) at \(T=\pi/3\), the first alignment.

The height is \(2\sin(2\pi/3-2t)\) throughout this interval, so the area is \(4\sin(2\pi/3-2t)\). Integrating gives \([2\cos(2\pi/3-2t)]_0^{\pi/3}=2-(-1)=3\). Divide by the elapsed time \(T\) to get the average \(9/\pi\).`,
  },
  {
    id: 11017, number: 894, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 5 },
    topic: "Volumes of Revolution", difficulty: 3, methods: ["Shell Method", "Integration by Parts"],
    question: String.raw`Jack’s head is bounded by the \(x\)-axis, \(y=\arctan x\), and \(x=1\). His torso lies on the \(y\)-axis. When Jack gets excited he makes a \(360^\circ\) rotation about his torso’s axis! What is the volume of the shape Jack’s head traces out when he gets excited?`,
    choices: [String.raw`\(\frac{\pi^2-\pi}{2}\)`, String.raw`\(\frac{\pi^2}{2}-\pi\)`, String.raw`\(\pi^2-\frac\pi2\)`, String.raw`\(\pi^2-\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`A vertical strip generates a cylindrical shell of radius \(x\) and height \(\arctan x\). Thus \(V=2\pi\int_0^1 x\arctan x\,dx\). Integrate by parts with \(u=\arctan x\) and \(dv=x\,dx\). Then \(du=dx/(1+x^2)\) and \(v=x^2/2\).

This gives \(V=\pi[x^2\arctan x]_0^1-\pi\int_0^1\frac{x^2}{1+x^2}\,dx\). Write the fraction as \(1-1/(1+x^2)\). We get \(V=\pi^2/4-\pi[x-\arctan x]_0^1=\pi^2/2-\pi\).`,
  },
  {
    id: 11018, number: 895, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 6 },
    topic: "Optimization", difficulty: 4, methods: ["First Derivative Test"],
    question: String.raw`Jack’s head is bounded by the \(x\)-axis, \(y=\arctan x\), and \(x=1\). Jack asks Romir how to be cool. Romir suggests that Jack don a pair of titanium sunglasses with frames in the shape of two congruent rectangles side by side, sharing a vertical side. Their bottoms lie on the \(x\)-axis, their rightmost edge is on \(x=1\), and their upper left corner is on the curve. Jack wants to flex his immense CivE earnings and maximizes the total side length of frame, counting the shared side once. What is the total area of the sunglasses?`,
    choices: [String.raw`\(\frac{2-\sqrt2}2\arctan\frac{\sqrt2}2\)`, String.raw`\(\frac{2-\sqrt3}2\arctan\frac{\sqrt3}2\)`, String.raw`\((2-\sqrt2)\arctan\frac{\sqrt2}2\)`, String.raw`\((2-\sqrt3)\arctan\frac{\sqrt3}2\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(w\) be the combined width. The left edge lies at \(x=1-w\), so the height is \(\arctan(1-w)\). Two horizontal runs of length \(w\) and three vertical sides give \(L=2w+3\arctan(1-w)\).

Differentiate to get \(L'=2-\frac3{1+(1-w)^2}\). It decreases from \(1/2\) to \(-1\) on \([0,1]\), so the unique zero maximizes the length. Solving gives \((1-w)^2=1/2\), hence \(w=1-\sqrt2/2\). The combined area is width times height, \(\frac{2-\sqrt2}{2}\arctan\frac{\sqrt2}{2}\).`,
  },
  {
    id: 11019, number: 896, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 7 },
    topic: "Polar Area", difficulty: 2, methods: [],
    question: String.raw`“Jo jo jo,” hollers Santiago Claus, “Welcome to the pole!” You start heading South to get back to your FAMAT test, but because of the Earth’s rotation you start tracing out the spiral \(r=-\theta\), beginning at the pole at \(\theta=0\) and walking outwards until you reach Orlando’s latitude at \(r=6\). What is the total area bounded by your path and the radial segment from your endpoint to the pole?`,
    choices: [String.raw`\(9\)`, String.raw`\(18\)`, String.raw`\(36\)`, String.raw`\(72\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(r=-\theta\), the endpoint \(r=6\) corresponds to \(\theta=-6\). This arc spans \(6\) radians, less than a full turn, so there is no overlap. Use increasing limits to calculate a positive area. The polar area formula gives \(\frac12\int_{-6}^0(-\theta)^2\,d\theta=[\theta^3/6]_{-6}^0=36\).`,
  },
  {
    id: 11020, number: 897, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 8 },
    topic: "Polar Area", difficulty: 3, methods: [],
    question: String.raw`What is the area of intersection between the regions enclosed by the polar graphs \(2r^2=1\) and \(r=\sin\theta+\cos\theta\)?`,
    choices: [String.raw`\(\frac\pi6-\frac{\sqrt3}8\)`, String.raw`\(\frac\pi3-\frac{\sqrt3}8\)`, String.raw`\(\frac\pi3-\frac{\sqrt3}4\)`, String.raw`\(\frac{2\pi}3-\frac{\sqrt3}2\)`, "NOTA"], answer: "C",
    solution: String.raw`Multiply the second equation by \(r\) to obtain \(x^2+y^2=x+y\), or \((x-1/2)^2+(y-1/2)^2=1/2\). The first circle is \(x^2+y^2=1/2\). The common radius \(R=1/\sqrt2\) also equals the distance between the centers.

Each intersection point forms an equilateral triangle with the centers, so the lens consists of two circular segments with central angle \(2\pi/3\). Subtract the triangle from each sector. The area is \(2\cdot\frac12R^2(2\pi/3-\sin(2\pi/3))=\pi/3-\sqrt3/4\).`,
  },
  {
    id: 11021, number: 898, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 9 },
    topic: "Polar Area", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Find the area bounded by \(x^2+2y^2=\frac{x}{\sqrt{x^2+y^2}}\), including the origin as a limiting point of the curve.`,
    choices: [String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`Substitute \(x=r\cos\theta\) and \(y=r\sin\theta\) with \(r>0\). The equation becomes \(r^2(1+\sin^2\theta)=\cos\theta\). The right side must be positive, so the full loop is traced from \(-\pi/2\) to \(\pi/2\), approaching the origin at each endpoint.

The area is \(\frac12\int_{-\pi/2}^{\pi/2}\frac{\cos\theta}{1+\sin^2\theta}\,d\theta\). Set \(u=\sin\theta\), giving \(\frac12[\arctan u]_{-1}^{1}=\pi/4\).`,
  },
  {
    id: 11022, number: 899, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 10 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\displaystyle\int_0^{\pi/2}\frac{1}{(\sin x+3\cos x)^2}\,dx\).`,
    choices: [String.raw`\(\frac16\)`, String.raw`\(\frac13\)`, String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi3\)`, "NOTA"], answer: "B",
    solution: String.raw`For \(0\le x<\pi/2\), divide numerator and denominator by \(\cos^2x\). The integrand becomes \(\sec^2x/(\tan x+3)^2\), suggesting \(u=\tan x+3\) with \(du=\sec^2x\,dx\).

The lower bound is \(3\) and \(u\) tends to infinity at the upper endpoint. Therefore the integral is \(\int_3^\infty u^{-2}\,du=\lim_{b\to\infty}[-1/u]_3^b=1/3\).`,
  },
  {
    id: 11023, number: 900, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 11 },
    topic: "Volumes of Revolution", difficulty: 3, methods: ["Pappus's Theorem"],
    question: String.raw`What is the volume of the shape formed by rotating the region enclosed by the polar graph \(r=\sin\theta\) about the \(x\)-axis? Hint: \(V=2\pi d A\), where \(d\) is the axis-to-centroid distance.`,
    choices: [String.raw`\(\frac{\pi^2}{8}\)`, String.raw`\(\frac{\pi^2}{4}\)`, String.raw`\(\frac{\pi^2}{2}\)`, String.raw`\(\pi^2\)`, "NOTA"], answer: "B",
    solution: String.raw`Multiplying by \(r\) gives \(r^2=r\sin\theta\), so \(x^2+y^2=y\). Complete the square to get \(x^2+(y-1/2)^2=1/4\). This disk has area \(A=\pi/4\) and centroid \((0,1/2)\).

The \(x\)-axis touches the disk only at the origin. By Pappus’s theorem its volume of revolution equals its area times the distance the centroid travels, \(V=(\pi/4)(2\pi\cdot1/2)=\pi^2/4\).`,
  },
  {
    id: 11024, number: 901, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 12 },
    topic: "Volumes of Revolution", difficulty: 5, methods: ["Pappus's Theorem"],
    question: String.raw`What is the volume of the shape formed by rotating the region enclosed by the polar graph \(r=\sin(2\theta)\) about the \(x\)-axis? Hint: \(B(m,n)=2\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta=\frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}\).`,
    choices: [String.raw`\(\frac{8\pi}{105}\)`, String.raw`\(\frac{16\pi}{105}\)`, String.raw`\(\frac{32\pi}{105}\)`, String.raw`\(\frac{64\pi}{105}\)`, "NOTA"], answer: "D",
    solution: String.raw`This four-leaf rose has one petal in each quadrant. Each lower petal sweeps the same solid as the petal directly above it, so count only the two upper petals. They produce congruent solids on opposite sides of \(x=0\).

For the first-quadrant petal, Pappus’s theorem gives \(V_1=2\pi\iint y\,dA\). With \(y=r\sin\theta\) and \(dA=r\,dr\,d\theta\), integrating \(r^2\) from \(0\) to \(\sin(2\theta)\) gives \(V_1=\frac{2\pi}{3}\int_0^{\pi/2}\sin^3(2\theta)\sin\theta\,d\theta\).

Expand \(\sin(2\theta)=2\sin\theta\cos\theta\) and put \(u=\sin\theta\). The integral becomes \(8\int_0^1u^4(1-u^2)\,du=8(1/5-1/7)=16/35\). Thus \(V_1=32\pi/105\). Doubling gives \(64\pi/105\).`,
  },
  {
    id: 11025, number: 902, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 13 },
    topic: "Volumes of Revolution", difficulty: 5, methods: ["Pappus's Theorem"],
    question: String.raw`What is the volume of the shape formed by rotating the region inside the first-quadrant loop of the polar graph \(r^2=\sin(2\theta)\) about the \(x\)-axis? You may use \(B(m,n)=2\int_0^{\pi/2}\sin^{2m-1}\theta\cos^{2n-1}\theta\,d\theta=\frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}\). Hint: \(\Gamma(z)\Gamma(1-z)=\frac{\pi}{\sin(\pi z)}\).`,
    choices: [String.raw`\(\frac{\pi^2}{16}\)`, String.raw`\(\frac{\pi^2}{8}\)`, String.raw`\(\frac{\pi^2}{4}\)`, String.raw`\(\frac{\pi^2}{2}\)`, "NOTA"], answer: "B",
    solution: String.raw`The first loop is traced for \(0\le\theta\le\pi/2\). Its area is \(\frac12\int_0^{\pi/2}\sin(2\theta)\,d\theta=1/2\). By Pappus’s theorem its volume is \(2\pi\) times the first moment \(M=\iint y\,dA\).

Using \(y=r\sin\theta\) and \(dA=r\,dr\,d\theta\), integrate \(r^2\) up to \(\sqrt{\sin(2\theta)}\). This gives \(M=\frac13\int_0^{\pi/2}\sin^{3/2}(2\theta)\sin\theta\,d\theta\). Expanding the double angle gives the powers \(\sin^{5/2}\theta\cos^{3/2}\theta\) and a factor \(2^{3/2}/3\). Thus \(M=\frac{\sqrt2}{3}B(7/4,5/4)\).

Since \(\Gamma(z+1)=z\Gamma(z)\), the beta factor is \(\frac{3}{32}\Gamma(3/4)\Gamma(1/4)=\frac{3\pi\sqrt2}{32}\) by the hint. Hence \(M=\pi/16\) and \(V=2\pi M=\pi^2/8\). Rotating both loops would give \(\pi^2/4\) because their solids lie on opposite sides of \(x=0\).`,
  },
  {
    id: 11026, number: 903, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 14 },
    topic: "Analytic Geometry", difficulty: 3, methods: [],
    question: String.raw`J Tiggle is interested in goofification. To perform this arduous transformation, he multiplies \(\begin{pmatrix}1&4\\3&4\end{pmatrix}\) by \((x,y)^T\) to receive goofy coordinates \((x',y')^T\).

When \(x^2+y^2=1\) undergoes goofification it becomes an ellipse. What is the maximum \(y'\)-coordinate of this ellipse?`,
    choices: [String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(8\)`, "NOTA"], answer: "B",
    solution: String.raw`Read the second row of the matrix to get \(y'=3x+4y\). For a point on the unit circle, \((3x+4y)^2+(4x-3y)^2=25(x^2+y^2)=25\). The second square is nonnegative, so \(y'\le5\).

To attain this bound we need \(4x=3y\) and a positive value of \(3x+4y\). The point \((3/5,4/5)\) lies on the unit circle and gives \(y'=9/5+16/5=5\), so the bound is the maximum.`,
  },
  {
    id: 11027, number: 904, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 15 },
    topic: "Polar Area", difficulty: 5, methods: ["Determinant"],
    question: String.raw`J Tiggle is interested in goofification. To perform this arduous transformation, he multiplies \(\begin{pmatrix}1&4\\3&4\end{pmatrix}\) by \((x,y)^T\) to receive goofy coordinates \((x',y')^T\).

Serious Sam enjoys the shape bounded by the graph of \(x^4+y^4=xy\). Much to his chagrin, J Tiggle transforms this serious shape with goofification. What is the area of Serious Sam’s shape now?`,
    choices: [String.raw`\(\frac\pi8\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\pi\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`The equation forces \(xy\ge0\), giving congruent loops in quadrants I and III. Substitute \(x=r\cos\theta\) and \(y=r\sin\theta\) to get \(r^2=\frac{\sin\theta\cos\theta}{\cos^4\theta+\sin^4\theta}\) away from the origin.

Doubling the first loop’s area cancels the factor \(1/2\) in the polar area formula. Put \(u=\tan\theta\). Since \(d\theta=du/(1+u^2)\), the original total area is \(\int_0^\infty\frac{u}{1+u^4}\,du=[\frac12\arctan(u^2)]_0^\infty=\pi/4\).

A linear map scales area by the absolute determinant. The factor is \(\lvert1\cdot4-4\cdot3\rvert=8\), so the new area is \(8(\pi/4)=2\pi\).`,
  },
  {
    id: 11028, number: 905, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 16 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Chain Rule"],
    question: String.raw`Aaron likes to make things more complex. He hands you the following integral and chuckles manically. Evaluate \(\displaystyle\int_{-\pi/2}^{\pi/2}e^{i(x+e^{ix})}\,dx\), where \(i^2=-1\).`,
    choices: [String.raw`\(e-\frac1e\)`, String.raw`\(e+\frac1e\)`, String.raw`\(-e+\frac1e\)`, String.raw`\(-e-\frac1e\)`, "NOTA"], answer: "A",
    solution: String.raw`Split the exponent to write the integrand as \(e^{ix}e^{i e^{ix}}\). The derivative of \(i e^{ix}\) is \(i^2e^{ix}=-e^{ix}\), so the chain rule gives an antiderivative \(-e^{i e^{ix}}\).

At \(x=\pi/2\) we have \(e^{ix}=i\), giving \(-e^{-1}\). At \(x=-\pi/2\) we have \(e^{ix}=-i\), giving \(-e\). Taking the upper value minus the lower gives \(e-1/e\).`,
  },
  {
    id: 11029, number: 906, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 17 },
    topic: "Conic Sections", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`What is the area of the shape bounded by \(2\lvert z-1\rvert=\lvert\operatorname{Re}(z)+3\rvert\) in the Argand plane?`,
    choices: [String.raw`\(\frac{8\sqrt3}{9}\pi\)`, String.raw`\(\frac{16\sqrt3}{9}\pi\)`, String.raw`\(\frac{32\sqrt3}{9}\pi\)`, String.raw`\(\frac{64\sqrt3}{9}\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(z=x+iy\). Squaring both nonnegative sides gives \(4((x-1)^2+y^2)=(x+3)^2\), or \(3x^2-14x+4y^2-5=0\). Completing the square yields \(3(x-7/3)^2+4y^2=64/3\).

Divide by \(64/3\) to see that the squared semiaxes are \(64/9\) and \(16/3\). The ellipse has area \(\pi(8/3)(4/\sqrt3)=32\sqrt3\pi/9\).`,
  },
  {
    id: 11030, number: 907, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 18 },
    topic: "Complex Numbers", difficulty: 2, methods: [],
    question: String.raw`What is the area of the shape bounded in the Argand plane by the curve traced out as \(f(\theta)=(1+i)e^{i\theta}\) ranges over all \(\theta\in\mathbb R\)?`,
    choices: [String.raw`\(\pi\)`, String.raw`\(\sqrt2\pi\)`, String.raw`\(2\pi\)`, String.raw`\(2\sqrt2\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`The number \(e^{i\theta}\) has magnitude \(1\) and takes every direction as \(\theta\) varies. Multiplying by \(1+i\) shifts the angle by \(\pi/4\) and scales the magnitude by \(\sqrt{1^2+1^2}=\sqrt2\). Thus the curve is a full circle centered at the origin, and its enclosed area is \(\pi(\sqrt2)^2=2\pi\).`,
  },
  {
    id: 11031, number: 908, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 19 },
    topic: "Improper Integrals", difficulty: 5, methods: ["Gaussian Integral"],
    question: String.raw`Evaluate \(\displaystyle\int_{-\infty}^\infty\cos(2x^2)\,dx\). Hint: \(\int_{-\infty}^\infty e^{-zx^2}\,dx=\sqrt{\pi}/\sqrt z\) for \(\operatorname{Re}(z)>0\), taking the square root with positive real part.`,
    choices: [String.raw`\(\sqrt{\frac\pi8}\)`, String.raw`\(\sqrt{\frac\pi4}\)`, String.raw`\(\sqrt{\frac\pi2}\)`, String.raw`\(\sqrt\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`Use \(z=\varepsilon-2i\) with \(\varepsilon>0\) so that the hint applies. The real part of \(e^{-zx^2}\) is \(e^{-\varepsilon x^2}\cos(2x^2)\), and its integral is the real part of \(\sqrt\pi/\sqrt{\varepsilon-2i}\).

To justify letting \(\varepsilon\) decrease to zero, convergence on every bounded interval is uniform. For a tail starting at \(R>0\), integrate \(e^{-zx^2}\) by parts using \((e^{-zx^2})'=-2zx e^{-zx^2}\). The boundary term at infinity vanishes, and the term at \(R\) plus the integral of \(1/(2|z|x^2)\) is bounded by \(1/(|z|R)\le1/(2R)\). This holds even at \(\varepsilon=0\), and the negative tail is identical.

Now \(\sqrt{-2i}=1-i\) on this branch. The limiting integral has real part \(\operatorname{Re}(\sqrt\pi/(1-i))=\sqrt\pi/2=\sqrt{\pi/4}\).`,
  },
  {
    id: 11032, number: 909, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 20 },
    topic: "Volumes of Revolution", difficulty: 4, methods: ["Pappus's Theorem"],
    question: String.raw`Alina’s had enough of this complexity. To ensure the rest of the test will only be a quarter as hard, she turns to quaternions \(a+bi+cj+dk\) with real coefficients. In the table, multiply the unit at the left by the one at the top. For a unit direction \(u=ai+bj+ck\), let \(q=\cos(\phi/2)+u\sin(\phi/2)\). The map \(p\mapsto qpq^{-1}\) rotates the point \(p=xi+yj+zk\) by \(\phi\) radians about the line through the origin in direction \(u\).

Find the volume of the shape traced out in the \(ijk\)-grid when every point \(p=x_0i+y_0j\) such that \(x_0^2-2x_0+y_0^2\le0\) is rotated by the following function as \(\theta\) ranges over \([0,\pi/2]\). \(f(p)=(\cos\theta+j\sin\theta)p(\cos\theta-j\sin\theta)\).`,
    illustration: { src: "/questions/mu-states26-m2-quaternions.svg", alt: "Quaternion multiplication table. Columns in order 1, i, j, k. Rows 1: 1, i, j, k. i: i, −1, k, −j. j: j, −k, −1, i. k: k, j, −i, −1.", width: 228, height: 176 },
    choices: [String.raw`\(\frac{\pi^2}4\)`, String.raw`\(\frac{\pi^2}2\)`, String.raw`\(\pi^2\)`, String.raw`\(2\pi^2\)`, "NOTA"], answer: "C",
    solution: String.raw`The two factors have the form \(q\) and \(q^{-1}\) for a rotation about the \(j\)-axis through \(2\theta\). Thus the disk sweeps a half turn, from \(0\) to \(\pi\).

Completing the square gives \((x_0-1)^2+y_0^2\le1\), a unit disk centered one unit from the axis. Its area is \(\pi\). The disk merely touches the axis, and the centroid travels a semicircle of radius \(1\) and length \(\pi\). By Pappus’s theorem the swept volume is \(\pi\cdot\pi=\pi^2\).`,
  },
  {
    id: 11033, number: 910, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 21 },
    topic: "Volumes of Revolution", difficulty: 5, methods: ["Cross Sections"],
    question: String.raw`Alina’s had enough of this complexity. To ensure the rest of the test will only be a quarter as hard, she turns to quaternions \(a+bi+cj+dk\) with real coefficients. In the table, multiply the unit at the left by the one at the top. For a unit direction \(u=ai+bj+ck\), let \(q=\cos(\phi/2)+u\sin(\phi/2)\). The map \(p\mapsto qpq^{-1}\) rotates the point \(p=xi+yj+zk\) by \(\phi\) radians about the line through the origin in direction \(u\).

Find the volume of the shape traced out in the \(ijk\)-grid when every point \(p=x_0i+y_0j\) such that \(x_0,y_0\ge0\) and \(x_0+y_0\le1\) is rotated by the following function as \(\theta\) ranges over \([0,\pi]\). For \(u=(i+j-k)/\sqrt3\), \(f(p)=(\cos\theta+u\sin\theta)p(\cos\theta-u\sin\theta)\).`,
    illustration: { src: "/questions/mu-states26-m2-quaternions.svg", alt: "Quaternion multiplication table. Columns in order 1, i, j, k. Rows 1: 1, i, j, k. i: i, −1, k, −j. j: j, −k, −1, i. k: k, j, −i, −1.", width: 228, height: 176 },
    choices: [String.raw`\(\frac{\sqrt3\pi}{18}\)`, String.raw`\(\frac{\sqrt3\pi}{9}\)`, String.raw`\(\frac{\sqrt3\pi}{6}\)`, String.raw`\(\frac{\sqrt3\pi}{3}\)`, "NOTA"], answer: "A",
    solution: String.raw`The unit axis vector is \(u=(1,1,-1)/\sqrt3\). The actual rotation angle is \(2\theta\), so each point makes a full turn. Slice the triangle along \(x_0+y_0=s\) for \(0\le s\le1\). Every point in that slice projects to distance \(h=s/\sqrt3\) along the axis.

The squared distance from the axis is \(x_0^2+y_0^2-h^2\). It is largest at either endpoint of the segment and smallest at its midpoint \((s/2,s/2,0)\). Hence \(R^2=s^2-s^2/3=2s^2/3\) and \(r^2=s^2/2-s^2/3=s^2/6\).

Rotating the segment sweeps an annulus of area \(\pi(R^2-r^2)=\pi s^2/2\). Use \(dh=ds/\sqrt3\) for the thickness. Then \(V=\frac{\pi}{2\sqrt3}\int_0^1s^2\,ds=\frac{\sqrt3\pi}{18}\).`,
  },
  {
    id: 11034, number: 911, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 22 },
    topic: "Quaternions", difficulty: 5, methods: [],
    question: String.raw`Alina’s had enough of this complexity. To ensure the rest of the test will only be a quarter as hard, she turns to quaternions \(a+bi+cj+dk\) with real coefficients. In the table, multiply the unit at the left by the one at the top. For a unit direction \(u=ai+bj+ck\), let \(q=\cos(\phi/2)+u\sin(\phi/2)\). The map \(p\mapsto qpq^{-1}\) rotates the point \(p=xi+yj+zk\) by \(\phi\) radians about the line through the origin in direction \(u\).

Oh no! Katie was computing the rotation of every point \(p=x_0i+y_0j\) such that \(0\le x_0,y_0\le1\) around the parametric line \((i+j)t\), \(t\in\mathbb R\), by \(\frac\pi2\) radians using a quaternion function \(f(p)\), but she forgot to multiply by \(q^{-1}\) at the end. What is the area bounded by her points in the \(ijk\)-grid now? Ignore the real part.`,
    illustration: { src: "/questions/mu-states26-m2-quaternions.svg", alt: "Quaternion multiplication table. Columns in order 1, i, j, k. Rows 1: 1, i, j, k. i: i, −1, k, −j. j: j, −k, −1, i. k: k, j, −i, −1.", width: 228, height: 176 },
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\sqrt2\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`Normalize the axis to \((i+j)/\sqrt2\) and use half the rotation angle, \(\pi/4\). This gives \(q=1/\sqrt2+(i+j)/2\). Katie computes only \(qp\).

The unit square is spanned by \(i\) and \(j\). Since \(ji=-k\) and \(ij=k\), the imaginary parts of \(qi\) and \(qj\) are \(u=(1/\sqrt2,0,-1/2)\) and \(v=(0,1/\sqrt2,1/2)\). The map is linear, so the image is a parallelogram.

Its squared area is \(\|u\|^2\|v\|^2-(u\cdot v)^2=(3/4)^2-(-1/4)^2=1/2\). Taking the positive square root gives \(\sqrt2/2\).`,
  },
  {
    id: 11035, number: 912, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 23 },
    topic: "Area Between Curves", difficulty: 4, methods: ["Tangency"],
    question: String.raw`There exists a unique value of \(k\) such that the graphs of \(y=4\sqrt x\) and \(y=e^{kx}\) are tangent to each other. What is the area of the closed region in the first quadrant bounded by the two graphs and the \(y\)-axis for that value of \(k\)?`,
    choices: [String.raw`\(\frac{e(2\sqrt e-3)}{24}\)`, String.raw`\(\frac{e(2\sqrt e-3)}{12}\)`, String.raw`\(\frac{e(3\sqrt e-4)}{24}\)`, String.raw`\(\frac{e(3\sqrt e-4)}{12}\)`, "NOTA"], answer: "A",
    solution: String.raw`At tangency \(x=a>0\), the values and slopes agree. Thus \(4\sqrt a=e^{ka}\) and \(2/\sqrt a=ke^{ka}\). Divide the second equality by the first to get \(k=1/(2a)\), hence \(4\sqrt a=\sqrt e\) and \(a=e/16\).

The exponential starts above the root curve. Before \(a\), the root curve has greater slope than at \(a\), and the exponential has smaller slope, so the gap decreases to zero. The area is \(\int_0^a(e^{kx}-4\sqrt x)\,dx\). This equals \(2a(\sqrt e-1)-\frac83a^{3/2}=\frac{e(2\sqrt e-3)}{24}\).`,
  },
  {
    id: 11036, number: 913, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 24 },
    topic: "Improper Integrals", difficulty: 3, methods: ["Comparison Test"],
    question: String.raw`The graph of \(y=1/x\) with \(x>1\) is rotated about the \(x\)-axis to form a vuvuzela. The outside of the vuvuzela is given a uniform, infinitely thin coat of yellow paint, and the inside is filled with purple paint. Let \(Y\) be the numerical surface area painted yellow in square units and \(P\) the numerical volume filled with purple paint in cubic units, using the same unit of length. Find \(Y-P\) as the length tends to infinity.`,
    choices: [String.raw`\(-\infty\)`, String.raw`\(0\)`, String.raw`\(\pi\)`, String.raw`\(\infty\)`, "NOTA"], answer: "D",
    solution: String.raw`Cut the horn off at \(x=b\). The disk method gives the purple volume \(P_b=\pi\int_1^b x^{-2}\,dx=\pi(1-1/b)\), bounded above by \(\pi\).

For the outside, \(y'=-1/x^2\). The surface area of revolution is \(Y_b=2\pi\int_1^b\frac1x\sqrt{1+x^{-4}}\,dx\). Because the square root is at least \(1\), we have \(Y_b\ge2\pi\ln b\). Hence \(Y_b-P_b\ge2\pi\ln b-\pi\), which tends to positive infinity.`,
  },
  {
    id: 11037, number: 914, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 25 },
    topic: "Optimization", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`Daniel cannot stop capping, so Jeffery challenges him to do it spherically. In response, Daniel uses the plane \(z=n\) to slice the unit sphere centered at the origin, with the smaller piece being his spherical cap. Ever the exquisite capper, Daniel selected \(0<n<1\) to maximize the absolute difference between twice the flat surface area \(F\) and the curved surface area \(C\) of his cap, \(\lvert2F-C\rvert\). Which \(n\) did he choose?`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`The plane cuts a circle of radius \(\sqrt{1-n^2}\) from the unit sphere, giving \(F=\pi(1-n^2)\). The cap height is \(1-n\), so the curved area formula \(2\pi Rh\) gives \(C=2\pi(1-n)\).

Then \(2F-C=2\pi(n-n^2)\) is positive for \(0<n<1\). Complete the square to write the absolute difference as \(2\pi(\frac14-(n-\frac12)^2)\). It is largest when the square vanishes at \(n=1/2\).`,
  },
  {
    id: 11038, number: 915, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 26 },
    topic: "Geometric Series", difficulty: 3, methods: [],
    question: String.raw`For real \(\lvert x\rvert<1\), which of the following is identically equal to \(\displaystyle\sum_{n=0}^\infty x^n\sin((n+1)\theta)\) for real \(\theta\)?`,
    choices: [String.raw`\(\frac{\sin\theta}{1-2x\sin\theta+x^2}\)`, String.raw`\(\frac{\cos\theta}{1-2x\sin\theta+x^2}\)`, String.raw`\(\frac{\sin\theta}{1-2x\cos\theta+x^2}\)`, String.raw`\(\frac{\cos\theta}{1-2x\cos\theta+x^2}\)`, "NOTA"], answer: "C",
    solution: String.raw`By Euler’s formula \(\sin((n+1)\theta)\) is the imaginary part of \(e^{i(n+1)\theta}\). The complex series has first term \(e^{i\theta}\) and ratio \(xe^{i\theta}\) of magnitude less than \(1\), so its sum is \(\frac{e^{i\theta}}{1-xe^{i\theta}}\).

Multiply top and bottom by \(1-xe^{-i\theta}\) to get \(\frac{e^{i\theta}-x}{1-2x\cos\theta+x^2}\). Its denominator is real, and the imaginary part of the numerator is \(\sin\theta\). Thus the answer is \(\frac{\sin\theta}{1-2x\cos\theta+x^2}\).`,
  },
  {
    id: 11039, number: 916, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 27 },
    topic: "Geometric Series", difficulty: 4, methods: ["Integration by Parts"],
    question: String.raw`For real \(\theta\) that is not an integer multiple of \(2\pi\), evaluate \(\displaystyle\int_0^1x^{2026}\ln^2x\,dx+\lim_{r\to1^-}\sum_{n=1}^\infty r^n\cos(n\theta)\).`,
    choices: [String.raw`\(-\frac2{2027^3}-\frac12\)`, String.raw`\(\frac2{2027^3}-\frac12\)`, String.raw`\(-\frac2{2027^3}+\frac12\)`, String.raw`\(\frac2{2027^3}+\frac12\)`, "NOTA"], answer: "B",
    solution: String.raw`With \(t=-\ln x\), the integral becomes \(\int_0^\infty t^2e^{-2027t}\,dt\). Two integrations by parts reduce this to \(\frac2{2027^2}\int_0^\infty e^{-2027t}\,dt=2/2027^3\). The boundary terms vanish because exponential decay dominates powers of \(t\).

For \(0<r<1\), the sum is the real part of \(re^{i\theta}/(1-re^{i\theta})\). Multiplying by the conjugate gives \(\frac{r\cos\theta-r^2}{1-2r\cos\theta+r^2}\). Since \(\cos\theta\ne1\), its limit is \(\frac{\cos\theta-1}{2(1-\cos\theta)}=-1/2\). Adding gives \(2/2027^3-1/2\).`,
  },
  {
    id: 11040, number: 917, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 28 },
    topic: "Volumes of Revolution", difficulty: 5, methods: ["Disk Method"],
    question: String.raw`The volume of the solid formed by rotating the region in the fourth quadrant bounded by the coordinate axes, the graph of \(y=\frac{\ln x}{\sqrt{x^2-x+1}}\), and \(x=1\) about the \(x\)-axis is equal to \(\frac{p\pi^q}{r\sqrt3}\), where \(p,q,r\) are positive integers with \(p,r\) coprime. Find \(p+q+r\).`,
    choices: [String.raw`\(36\)`, String.raw`\(41\)`, String.raw`\(90\)`, String.raw`\(95\)`, "NOTA"], answer: "D",
    solution: String.raw`The disk radius is \(-y\) for \(0<x<1\), so \(V=\pi\int_0^1\frac{\ln^2x}{1-x+x^2}\,dx\). Write \(\phi=\pi/3\). Taking imaginary parts of the geometric series \(e^{i\phi}/(1-xe^{i\phi})\) gives \(\frac1{1-x+x^2}=\frac2{\sqrt3}\sum_{n=1}^\infty x^{n-1}\sin(n\phi)\).

The substitution \(u=-n\ln x\) gives \(\int_0^1 x^{n-1}\ln^2x\,dx=2/n^3\), using two integrations by parts on \(\int_0^\infty u^2e^{-u}\,du\). The sum of the absolute integrals converges by comparison with \(\sum 2/n^3\), justifying integration term by term. Thus \(V=\frac{4\pi}{\sqrt3}\sum_{n=1}^\infty\sin(n\phi)/n^3\).

To evaluate the sum, the Fourier series of \((t-\pi)^2\) on \([0,2\pi]\) is \(\pi^2/3+4\sum_{n\ge1}\cos(nt)/n^2\). The constant is the mean, the sine terms vanish by symmetry, and integrating \(\frac1\pi\int_0^{2\pi}(t-\pi)^2\cos(nt)\,dt\) by parts twice gives \(4/n^2\).

Subtract the mean and integrate from \(0\) to \(\phi\), which is valid by uniform convergence. Dividing by \(4\) gives \(\sum_{n\ge1}\sin(n\phi)/n^3=\pi^2\phi/6-\pi\phi^2/4+\phi^3/12=5\pi^3/162\). Therefore \(V=10\pi^4/(81\sqrt3)\) and \(p+q+r=10+4+81=95\).`,
  },
  {
    id: 11041, number: 918, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 29 },
    topic: "Riemann Sums", difficulty: 4, methods: ["AM-GM"],
    question: String.raw`Mr. J plays a game on the real number line. He starts at the number \(1\) with \(0\) points and repeats the following process. When he moves from the real number \(a\) to the real number \(b\), with \(a<b\le100\), he gains \(\frac{4(b-a)}{(a+b)^2}\) points. After he moves and gains points for moving to the number \(100\), he stops. The number of points Mr. J ends with after any finite game will always be less than \(P\). Find the minimum possible value of \(P\).`,
    choices: [String.raw`\(\frac{98}{99}\)`, String.raw`\(\frac{99}{100}\)`, String.raw`\(\frac{100}{101}\)`, String.raw`\(1\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(a<b\) are positive, \((a+b)^2>4ab\). Each move therefore earns strictly less than \(\frac{b-a}{ab}=\frac1a-\frac1b\). The latter differences telescope over a game to \(1-1/100=99/100\), so this is a strict upper bound.

For sharpness, divide \([1,100]\) into equal steps. Each score is \((b-a)f((a+b)/2)\) with \(f(x)=1/x^2\). Their sum is a midpoint Riemann sum tending to \(\int_1^{100}x^{-2}\,dx=99/100\). Scores approach this bound as closely as desired, so no smaller \(P\) works.`,
  },
  {
    id: 11042, number: 919, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 30 },
    topic: "Quaternions", difficulty: 2, methods: [],
    question: String.raw`Congratulations on skipping to question 30. Haha! \(im\cdot jk\). Given that \(m\) is the volume of the tetrahedron formed by connecting the origin, \(i\), \(j\), and \(k\) in the \(ijk\)-grid, what’s the value of this product? Use quaternion multiplication, with \(i^2=j^2=k^2=ijk=-1\).`,
    choices: [String.raw`\(-\frac16\)`, String.raw`\(-\frac12\)`, String.raw`\(\frac12\)`, String.raw`\(\frac16\)`, "NOTA"], answer: "A",
    solution: String.raw`The base with vertices \(0,i,j\) is a right triangle with legs \(1\), so its area is \(1/2\). The vertex \(k\) has height \(1\) above it. Thus \(m=\frac13\cdot\frac12\cdot1=1/6\).

The real scalar \(m\) commutes with each quaternion unit, so \((im)(jk)=m(ijk)\). The order of the three units stays fixed and \(ijk=-1\), giving \(-m=-1/6\).`,
  },
];
