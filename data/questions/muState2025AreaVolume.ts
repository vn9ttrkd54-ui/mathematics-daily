import type { Question } from "@/types/question";

export const muState2025AreaVolumeQuestions: Question[] = [
  {
    id: 11194, number: 1071, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 1 },
    topic: "Conic Sections", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`Evaluate the area bounded by the curve \(\lvert x+y\rvert^2+\lvert x-y\rvert^2=8\).`,
    choices: [String.raw`\(2\sqrt2\)`, String.raw`\(4\sqrt3\)`, String.raw`\(4\pi\)`, String.raw`\(8\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`Since the absolute values are squared, \(\lvert x+y\rvert^2=(x+y)^2\) and \(\lvert x-y\rvert^2=(x-y)^2\). The mixed terms \(2xy\) and \(-2xy\) cancel when we expand and add, giving \(2x^2+2y^2=8\). Divide by two to get \(x^2+y^2=4\), a circle of radius \(2\). Its area is \(\pi(2)^2=4\pi\).`,
  },
  {
    id: 11195, number: 1072, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 2 },
    topic: "Area Between Curves", difficulty: 2, methods: ["Periodicity"],
    question: String.raw`Compute the area bounded by \(\sin(x)\) and \(\cos(x)\) between two consecutive points of intersection.`,
    choices: [String.raw`\(2\sqrt2\)`, String.raw`\(2\)`, String.raw`\(2+2\sqrt2\)`, String.raw`\(4\)`, "NOTA"], answer: "A",
    solution: String.raw`At the intersections \(\tan x=1\), so consecutive solutions are \(\pi/4\) and \(5\pi/4\). On this interval \(\sin x\) is above \(\cos x\), as we can check at \(\pi/2\). The absolute difference repeats every \(\pi\), so any adjacent pair gives the same area.

Integrate the difference to get \(\int_{\pi/4}^{5\pi/4}(\sin x-\cos x)\,dx=[-\cos x-\sin x]_{\pi/4}^{5\pi/4}=\sqrt2-(-\sqrt2)=2\sqrt2\).`,
  },
  {
    id: 11196, number: 1073, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 3 },
    topic: "Volumes of Revolution", difficulty: 1, methods: ["Integration", "Disk Method"],
    question: String.raw`Compute the volume of the solid of revolution formed by revolving the finite region bounded by \(y=x^2\) and \(y=x^3\) about the \(x\)-axis.`,
    choices: [String.raw`\(\frac{\pi}{12}\)`, String.raw`\(\frac{2\pi}{35}\)`, String.raw`\(\frac\pi8\)`, String.raw`\(\frac{3\pi}{28}\)`, "NOTA"], answer: "B",
    solution: String.raw`The intersections satisfy \(x^2(1-x)=0\), so the bounds are \(0\) and \(1\). On this interval \(x^2\ge x^3\ge0\). A vertical slice rotates into a washer with outer radius \(x^2\) and inner radius \(x^3\).

Subtract the two disk areas and integrate to get \(V=\pi\int_0^1(x^4-x^6)\,dx=\pi[x^5/5-x^7/7]_0^1=\pi(1/5-1/7)=2\pi/35\).`,
  },
  {
    id: 11197, number: 1074, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 4 },
    topic: "Optimization", difficulty: 2, methods: ["First Derivative Test"],
    question: String.raw`Po-Shen Loh is designing a special edition drink named Potion Low! For this latest product he’s finalized the shape to be right circular cylinders. However, the factory has informed him that each can can only use \(24\pi\) ft\(^2\) of material. Find the maximum volume one can of Potion Low can hold (in ft\(^3\))?`,
    choices: [String.raw`\(4\pi\)`, String.raw`\(8\pi\)`, String.raw`\(12\pi\)`, String.raw`\(16\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`For radius \(r\) and height \(h\), the two circular ends use \(2\pi r^2\) and the side uses \(2\pi rh\). The maximum uses all the material, so \(24\pi=2\pi r^2+2\pi rh\). Solving gives \(h=12/r-r\).

Substitute into \(V=\pi r^2h\) to get \(V(r)=\pi(12r-r^3)\) for \(0<r<\sqrt{12}\). Then \(V'(r)=\pi(12-3r^2)\) changes from positive to negative at \(r=2\). The height is \(12/2-2=4\), so the maximum volume is \(\pi(2)^2(4)=16\pi\) cubic feet.`,
  },
  {
    id: 11198, number: 1075, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 5 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates", "Pythagorean Theorem"],
    question: String.raw`Unhappy with the end product, Po-Shen Loh ends up picking a different design for his Potion Low cans, an inverted regular hexagonal pyramid of height \(4\) in and slant height \(8\) in. He begins pouring the drink into the can at a constant rate of \(72\sqrt3\) in\(^3\)/sec. How fast, in in/sec, is the height of the drink rising when the height of the drink is \(2\) in?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(2\sqrt3\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`The slant height, vertical height and apothem of the top hexagon form a right triangle. The apothem is \(\sqrt{8^2-4^2}=4\sqrt3\). A regular hexagon of side \(s\) consists of six equilateral triangles with altitude \(s\sqrt3/2\), so the top side length is \(8\).

At half the full height, similarity gives a liquid surface of side \(4\). Its area is \(6(\sqrt3/4)4^2=24\sqrt3\). A thin layer of thickness \(dh\) adds volume \(dV=A(h)\,dh\), so \(dV/dt=A(h)\,dh/dt\). At \(h=2\) this gives \(dh/dt=72\sqrt3/(24\sqrt3)=3\) in/sec.`,
  },
  {
    id: 11199, number: 1076, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 6 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Symmetry", "Integral Properties"],
    question: String.raw`\(f(x)\) and \(g(x)\) are an odd and even function, respectively, which satisfy the following statements. \(\int_{-1}^3 f(x)\,dx=4\), \(\int_{-3}^5 f(x)\,dx=-6\), \(\int_{-1}^{-4} g(x)\,dx=-3\), \(\int_4^5 g(x)\,dx=7\). Assuming \(f(x)\) and \(g(x)\) are continuous functions with domain \(\mathbb R\), compute \(\int_1^5(2f(x)-3g(x))\,dx\).`,
    choices: [String.raw`\(-34\)`, String.raw`\(-16\)`, String.raw`\(24\)`, String.raw`\(26\)`, "NOTA"], answer: "A",
    solution: String.raw`An odd function integrates to zero over symmetric bounds. Removing \([-1,1]\) from the first integral gives \(\int_1^3 f(x)\,dx=4\). Removing \([-3,3]\) from the second gives \(\int_3^5 f(x)\,dx=-6\). Thus \(\int_1^5 f(x)\,dx=-2\).

Reverse the third integral to get \(\int_{-4}^{-1}g(x)\,dx=3\). Evenness gives the same value on \([1,4]\). Adding the last integral gives \(\int_1^5g(x)\,dx=3+7=10\). By linearity the answer is \(2(-2)-3(10)=-34\).`,
  },
  {
    id: 11200, number: 1077, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 7 },
    topic: "Area Between Curves", difficulty: 2, methods: ["Logarithms", "U-Substitution"],
    question: String.raw`Compute the area bounded by \(y=\frac{1-2x}{1-x+x^2}\) and \(y=\frac1{1+x}\) on the interval \([0,3]\).`,
    choices: [String.raw`\(\ln20\)`, String.raw`\(\ln16\)`, String.raw`\(\ln49\)`, String.raw`\(\ln28\)`, "NOTA"], answer: "D",
    solution: String.raw`Subtract the first curve from the second. The difference is \(\frac{3x^2}{(1+x)(1-x+x^2)}\ge0\) on \([0,3]\) since \(1-x+x^2=(x-1/2)^2+3/4\). Thus we can integrate in that order without splitting the interval.

The integrand is \(\frac1{1+x}+\frac{2x-1}{1-x+x^2}\). Each numerator is the derivative of its denominator. Therefore the area is \([\ln(1+x)+\ln(1-x+x^2)]_0^3=\ln4+\ln7=\ln28\).`,
  },
  {
    id: 11201, number: 1078, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 8 },
    topic: "Optimization", difficulty: 2, methods: ["First Derivative Test", "Symmetry"],
    question: String.raw`A rectangle is inscribed between the \(x\)-axis and the curve \(f(x)=9-x^2\) such that one side lies along the \(x\)-axis. Compute the maximum possible area of this rectangle.`,
    choices: [String.raw`\(6\sqrt3\)`, String.raw`\(20\)`, String.raw`\(12\sqrt3\)`, String.raw`\(16\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`The top corners have equal heights, so by the symmetry of the parabola their \(x\)-coordinates are \(-a\) and \(a\) for \(0<a<3\). The width is \(2a\) and the height is \(9-a^2\), giving \(A(a)=18a-2a^3\).

Differentiate to get \(A'(a)=18-6a^2\). This changes from positive to negative at \(a=\sqrt3\), so the maximum area is \(2\sqrt3(9-3)=12\sqrt3\).`,
  },
  {
    id: 11202, number: 1079, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 9 },
    topic: "Volumes of Revolution", difficulty: 2, methods: [],
    question: String.raw`Triangle \(ZLU\) is a right triangle with both legs lying on the \(x\) and \(y\) axes. The solid formed by revolving \(\triangle ZLU\) about the \(x\)-axis has a volume of \(21\pi\). Similarly, the volume of the solid formed when revolving about the \(y\)-axis is \(49\pi\). Compute the area of \(\triangle ZLU\).`,
    choices: [String.raw`\(\frac{7\sqrt[3]3}2\)`, String.raw`\(14\)`, String.raw`\(\frac{21}2\)`, String.raw`\(28\)`, "NOTA"], answer: "C",
    solution: String.raw`Let the horizontal and vertical legs be \(h\) and \(r\). Rotation about the \(x\)-axis produces a cone of radius \(r\) and height \(h\), so \(\pi r^2h/3=21\pi\). The other rotation interchanges the roles, giving \(\pi h^2r/3=49\pi\).

Multiplying \(r^2h=63\) and \(h^2r=147\) gives \((rh)^3=63\cdot147=9261=21^3\). Hence \(rh=21\) and the triangle’s area is \(rh/2=21/2\).`,
  },
  {
    id: 11203, number: 1080, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 10 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Integration", "Mean Value Theorem"],
    question: String.raw`Evaluate the value of \(c\) which is guaranteed by the Mean Value Theorem for Integrals for the function \(f(x)=\frac1{\sqrt x}\) on the interval \([4,9]\).`,
    choices: [String.raw`\(\frac{25}4\)`, String.raw`\(4\)`, String.raw`\(\frac25\)`, String.raw`\(\sqrt[3]{225}\)`, "NOTA"], answer: "A",
    solution: String.raw`The theorem says that \(f(c)\) equals the average value of \(f\) on this interval. That average is \(\frac1{9-4}\int_4^9 x^{-1/2}\,dx=\frac15[2\sqrt x]_4^9=\frac25\).

Now solve \(1/\sqrt c=2/5\). Taking reciprocals gives \(\sqrt c=5/2\), so \(c=25/4\), which lies in \([4,9]\).`,
  },
  {
    id: 11204, number: 1081, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 11 },
    topic: "Area Between Curves", difficulty: 2, methods: ["Integration"],
    question: String.raw`Carter the Cartographer is investigating a parabolic path and has pinpointed \(3\) locations which lie on its graph, \((-2,0)\), \((0,-4)\), and \((6,8)\). Compute the area bounded by the path and the \(x\)-axis.`,
    choices: [String.raw`\(6\)`, String.raw`\(9\)`, String.raw`\(12\)`, String.raw`\(18\)`, "NOTA"], answer: "D",
    solution: String.raw`Use the given root to write \(y=a(x+2)(x-r)\). The other points give \(-2ar=-4\) and \(8a(6-r)=8\). Thus \(ar=2\) and \(6a-ar=1\), so \(a=1/2\) and \(r=4\).

The parabola opens upward and lies below the axis between its roots. Thus the area is \(\int_{-2}^4-\frac12(x+2)(x-4)\,dx=[-x^3/6+x^2/2+4x]_{-2}^4\). The endpoint values are \(40/3\) and \(-14/3\), giving \(18\).`,
  },
  {
    id: 11205, number: 1082, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 12 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Trig-Identities Manipulation", "U-Substitution"],
    question: String.raw`Evaluate \(\int_0^{\pi/2}\frac{e^{\sin(x)}}{\tan(x)\csc(x)}\,dx\).`,
    choices: [String.raw`\(e\)`, String.raw`\(2e-2\)`, String.raw`\(e+1\)`, String.raw`\(e-1\)`, "NOTA"], answer: "D",
    solution: String.raw`Inside the interval, \(\tan x\csc x=(\sin x/\cos x)(1/\sin x)=1/\cos x\). Thus the integrand simplifies to \(e^{\sin x}\cos x\), which extends continuously to both endpoints.

Let \(u=\sin x\), so \(du=\cos x\,dx\) and the bounds become \(0\) and \(1\). The integral is \(\int_0^1e^u\,du=e^1-e^0=e-1\).`,
  },
  {
    id: 11206, number: 1083, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 13 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Absolute Values", "Periodicity", "Trig-Identities Manipulation"],
    question: String.raw`Find the total area bound by \(y=5\sin(x)+12\cos(x)\) and the \(x\)-axis on the interval \([0,2\pi]\). Note that total area is equivalent to the integral of the absolute value of a function.`,
    choices: [String.raw`\(52\)`, String.raw`\(48\)`, String.raw`\(26\)`, String.raw`\(20\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(\sqrt{5^2+12^2}=13\), choose \(\phi\) with \(\cos\phi=5/13\) and \(\sin\phi=12/13\). The addition formula gives \(y=13\sin(x+\phi)\).

A shift by \(\phi\) does not change an integral over a full period. The positive and negative half-waves have equal unsigned areas, so the total is \(13\int_0^{2\pi}\lvert\sin x\rvert\,dx=26\int_0^\pi\sin x\,dx=26(2)=52\).`,
  },
  {
    id: 11207, number: 1084, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 14 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Integration", "Integral Properties"],
    question: String.raw`Evaluate \(\int_{-5}^5\lfloor x\rfloor^2\,dx\). Note that the function \(\lfloor x\rfloor\) returns the greatest integer less than or equal to \(x\).`,
    choices: [String.raw`\(25\)`, String.raw`\(60\)`, String.raw`\(85\)`, String.raw`\(110\)`, "NOTA"], answer: "C",
    solution: String.raw`On each unit interval \([k,k+1)\) the floor is \(k\), so its square contributes \(k^2\) times a width of \(1\). For example, \(\lfloor-4.5\rfloor=-5\), so the first interval contributes \(25\).

The last full interval is \([4,5)\), and the single point \(x=5\) contributes no area. Thus the integral is \(\sum_{k=-5}^4 k^2=25+16+9+4+1+0+1+4+9+16=85\).`,
  },
  {
    id: 11208, number: 1085, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 15 },
    topic: "Volumes of Revolution", difficulty: 1, methods: ["Integration", "Disk Method"],
    question: String.raw`Let \(R\) be the 1st quadrant region bounded by the curve \(x^4+4y^2=16\) and the coordinate axes. Compute the volume of the solid obtained by revolving \(R\) about the \(x\)-axis.`,
    choices: [String.raw`\(6\pi\)`, String.raw`\(\frac{32\pi}5\)`, String.raw`\(\frac{22\pi}3\)`, String.raw`\(9\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`The equation already contains \(y^2\), the square of the disk radius. Solve for it to get \(y^2=(16-x^4)/4\). The positive \(x\)-intercept comes from \(x^4=16\), so \(x=2\).

Integrating disk areas from \(0\) to \(2\) gives \(V=\pi\int_0^2(4-x^4/4)\,dx=\pi[4x-x^5/20]_0^2=\pi(8-32/20)=32\pi/5\).`,
  },
  {
    id: 11209, number: 1086, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 16 },
    topic: "Area Between Curves", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Define \(R\) as the region bounded by \(f(x)=\frac{\sqrt x}{x+1}\) and the \(x\)-axis on the interval \([0,4]\). If the area of \(R\) can be written in the form \(A+B\tan^{-1}(C)\), where \(A,B\), and \(C\) are integers with \(C>0\), evaluate \(A+B+C\).`,
    choices: [String.raw`\(4\)`, String.raw`\(8\)`, String.raw`\(17\)`, String.raw`\(24\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(f(x)\ge0\), the area is \(\int_0^4\frac{\sqrt x}{x+1}\,dx\). Eliminate the square root by setting \(x=u^2\) with \(u\ge0\). Then \(dx=2u\,du\) and \(u\) runs from \(0\) to \(2\).

Rewrite the integral as \(\int_0^2\frac{2u^2}{u^2+1}\,du=\int_0^2(2-\frac2{1+u^2})\,du\). Evaluating \([2u-2\tan^{-1}u]_0^2\) gives \(4-2\tan^{-1}(2)\). Thus \(A+B+C=4-2+2=4\).`,
  },
  {
    id: 11210, number: 1087, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 17 },
    topic: "Applications of Integration", difficulty: 3, methods: ["Cross Sections", "U-Substitution"],
    question: String.raw`Define \(R\) as the region bounded by \(f(x)=\frac{\sqrt x}{x+1}\) and the \(x\)-axis on the interval \([0,4]\). Compute the volume of the solid whose base is bounded by \(R\), given that cross sections taken perpendicular to the \(x\)-axis are semicircles.`,
    choices: [String.raw`\(\frac\pi8(\ln5-\frac45)\)`, String.raw`\(\frac\pi8(4-\ln5)\)`, String.raw`\(\frac\pi2(\ln5-\frac45)\)`, String.raw`\(\frac\pi2(\frac43-\frac12\ln5)\)`, "NOTA"], answer: "A",
    solution: String.raw`The vertical segment in the base has length \(f(x)\), the diameter of the semicircle. Its area is \(\frac12\pi(f(x)/2)^2=\frac\pi8\frac{x}{(x+1)^2}\).

Use \(u=x+1\) so \(x=u-1\). The volume becomes \(\frac\pi8\int_1^5(\frac1u-\frac1{u^2})\,du=\frac\pi8[\ln u+1/u]_1^5\). Evaluating gives \(\frac\pi8(\ln5+1/5-1)=\frac\pi8(\ln5-4/5)\).`,
  },
  {
    id: 11211, number: 1088, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 18 },
    topic: "Analytic Geometry", difficulty: 3, methods: [],
    question: String.raw`Consider square \(ABCD\) with side length \(10\). Let \(M\) and \(N\) be the midpoints of \(\overline{AB}\) and \(\overline{BC}\) respectively. Compute the area of the central quadrilateral bounded by \(\overline{BD},\overline{ND},\overline{AC}\), and \(\overline{MC}\).`,
    choices: [String.raw`\(10\)`, String.raw`\(\frac{25}3\)`, String.raw`\(5\)`, String.raw`\(\frac53\)`, "NOTA"], answer: "C",
    solution: String.raw`Place the vertices at \(A=(0,0)\), \(B=(10,0)\), \(C=(10,10)\) and \(D=(0,10)\). Then \(M=(5,0)\) and \(N=(10,5)\). The lines \(BD,ND,AC,MC\) have equations \(y=10-x\), \(y=10-x/2\), \(y=x\) and \(y=2x-10\), respectively.

Equating each pair that crosses inside the square gives the vertices in order \(P=(5,5)\), \(Q=(20/3,20/3)\), \(R=(8,6)\) and \(S=(20/3,10/3)\). For example, \(ND\) and \(MC\) meet where \(10-x/2=2x-10\), giving \(R\).

The shoelace formula gives half the absolute difference of the two diagonal products summed around the polygon. Here the sums are \(5(20/3)+(20/3)6+8(10/3)+(20/3)5=400/3\) and \(5(20/3)+(20/3)8+6(20/3)+(10/3)5=430/3\). Thus the area is \((430-400)/6=5\).`,
  },
  {
    id: 11212, number: 1089, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 19 },
    topic: "Volumes of Revolution", difficulty: 3, methods: ["Shell Method", "Integration by Parts"],
    question: String.raw`Let \(R\) be the region bounded above by \(y=2\) and below by \(1+\sin(x)\) on the interval \([\frac\pi2,\frac{5\pi}2]\). Let \(V\) be the volume of the solid formed when \(R\) is revolved about the \(y\)-axis. If \(V\) can be written in the form \(m\pi^n\), where \(m\) and \(n\) are positive integers, compute \(m+n\).`,
    choices: [String.raw`\(6\)`, String.raw`\(8\)`, String.raw`\(9\)`, String.raw`\(15\)`, "NOTA"], answer: "C",
    solution: String.raw`A vertical strip rotates into a cylindrical shell of radius \(x\) and height \(2-(1+\sin x)=1-\sin x\). Hence \(V=2\pi\int_{\pi/2}^{5\pi/2}x(1-\sin x)\,dx\).

For the second term, integration by parts with \(u=x\) and \(dv=\sin x\,dx\) gives \(\int x\sin x\,dx=-x\cos x+\sin x\). At both endpoints this expression is \(1\), so its contribution cancels.

The remaining volume is \(2\pi[x^2/2]_{\pi/2}^{5\pi/2}=2\pi(25\pi^2-\pi^2)/8=6\pi^3\). Therefore \(m+n=6+3=9\).`,
  },
  {
    id: 11213, number: 1090, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 20 },
    topic: "Optimization", difficulty: 3, methods: ["Triangle Inequality"],
    question: String.raw`Bam is located at \((0,1/4)\) and must reach \((3,11)\) after stopping at a waterfall which can be modeled as the function \(y=x^2\). Compute the minimum distance Bam must travel on this journey. Hint. For a point \(P\) on a parabola, the distance to the focus is equal to the distance from the directrix.`,
    choices: [String.raw`\(\frac{45}4\)`, String.raw`\(\frac{43}4\)`, String.raw`\(8\sqrt2\)`, String.raw`\(\frac{49}4\)`, "NOTA"], answer: "A",
    solution: String.raw`Compare \(x^2=y\) with \(x^2=4py\). Here \(p=1/4\), so Bam starts at the focus \(F=(0,1/4)\) and the directrix is \(y=-1/4\). For a stop \(P\) on the waterfall, let \(Q\) lie directly below it on the directrix. The hint gives \(FP=QP\).

Writing \(B=(3,11)\), the total distance is \(QP+PB\ge QB\). The shortest distance from \(B\) to the directrix is the vertical distance \(11+1/4=45/4\). This bound is attained by choosing \(P=(3,9)\), since then \(Q,P,B\) lie in that order on a vertical line. Thus the minimum is \(45/4\).`,
  },
  {
    id: 11214, number: 1091, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 21 },
    topic: "Polar Area", difficulty: 3, methods: ["Trig Integrals", "Difference of Squares"],
    question: String.raw`Let \(A\) be the area that is inside \(r=2-\cos(\theta)\) and outside \(r=3+\cos(\theta)\). If \(A\) can be written in the form \(m\sqrt n-\frac{m\pi}n\), where \(m\) and \(n\) are squarefree relatively prime positive integers, compute \(m+n\).`,
    choices: [String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(13\)`, String.raw`\(14\)`, "NOTA"], answer: "B",
    solution: String.raw`Both radii are positive. The desired region occurs where \(2-\cos\theta\ge3+\cos\theta\), or \(\cos\theta\le-1/2\). This gives \(2\pi/3\le\theta\le4\pi/3\).

Subtract the squared radii and use the difference of squares. The sum of the radii is \(5\) and the difference is \(-1-2\cos\theta\). Therefore \(A=\frac12\int_{2\pi/3}^{4\pi/3}(-5-10\cos\theta)\,d\theta\).

Evaluating \([-5\theta/2-5\sin\theta]_{2\pi/3}^{4\pi/3}\) gives \(5\sqrt3-5\pi/3\), so \(m+n=5+3=8\).`,
  },
  {
    id: 11215, number: 1092, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 22 },
    topic: "Applications of Integration", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Compute the \(x\)-coordinate of the centroid of the region which is bound by \(y=\sqrt{1-x^2}\) and positive \(x\) and \(y\) axes.`,
    choices: [String.raw`\(\frac4{3\pi}\)`, String.raw`\(\frac\pi6\)`, String.raw`\(\frac2{3\pi}\)`, String.raw`\(\frac13\)`, "NOTA"], answer: "A",
    solution: String.raw`The region is a quarter of the unit disk, so \(A=\pi/4\). A vertical strip at \(x\) has area \(\sqrt{1-x^2}\,dx\). Multiply by its distance \(x\) from the \(y\)-axis to find the moment \(M_y=\int_0^1x\sqrt{1-x^2}\,dx\).

Let \(u=1-x^2\), so \(du=-2x\,dx\). Reversing the bounds gives \(M_y=\frac12\int_0^1u^{1/2}\,du=1/3\). Therefore \(\bar x=M_y/A=(1/3)/(\pi/4)=4/(3\pi)\).`,
  },
  {
    id: 11216, number: 1093, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 23 },
    topic: "Geometric Series", difficulty: 3, methods: ["Infinite Geometric Series", "Integration"],
    question: String.raw`Define \(g(x)=e^{-x}\). Let \(R_n\) be defined as the region bounded by \(g(x)\), \(x=2n\), \(x=2n+1\), and the \(x\)-axis. Given that \(A_n\) is the area of the region \(R_n\), compute \(\sum_{i=0}^\infty A_i\).`,
    choices: [String.raw`\(\frac e{e-1}\)`, String.raw`\(\frac{2e}{e+1}\)`, String.raw`\(\frac e{e+1}\)`, String.raw`\(\frac e{e^2+1}\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(g\) is positive, \(A_n=\int_{2n}^{2n+1}e^{-x}\,dx=[-e^{-x}]_{2n}^{2n+1}=e^{-2n}(1-e^{-1})\). Thus the areas form a geometric sequence with first term \(1-e^{-1}\) and ratio \(e^{-2}<1\).

Summing gives \(\frac{1-e^{-1}}{1-e^{-2}}\). Factor the denominator as \((1-e^{-1})(1+e^{-1})\) to obtain \(1/(1+e^{-1})=e/(e+1)\).`,
  },
  {
    id: 11217, number: 1094, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 24 },
    topic: "Volumes of Revolution", difficulty: 4, methods: ["Shell Method", "Integration by Parts", "Infinite Geometric Series"],
    question: String.raw`Define \(g(x)=e^{-x}\). Let \(R_n\) be defined as the region bounded by \(g(x)\), \(x=2n\), \(x=2n+1\), and the \(x\)-axis. Let \(V_n\) be the volume of the solid formed when \(R_n\) is revolved about the \(y\)-axis. Compute \(\frac1{2\pi}\sum_{i=0}^\infty V_i\).`,
    choices: [String.raw`\(\frac{e^2}{e+1}\)`, String.raw`\((\frac e{e-1})^2\)`, String.raw`\(\frac e{e^2+1}\)`, String.raw`\((\frac e{e+1})^2\)`, "NOTA"], answer: "D",
    solution: String.raw`The shell radius is \(x\) and its height is \(e^{-x}\). After dividing by \(2\pi\), each volume contributes \(\int_{2n}^{2n+1}xe^{-x}\,dx\). Integration by parts gives the antiderivative \(-(x+1)e^{-x}\), so this term is \((2n+1)e^{-2n}-(2n+2)e^{-(2n+1)}\).

Set \(q=1/e\). The sum is \(S=1-2q+3q^2-4q^3+\cdots\). The series converges absolutely since the ratio of successive magnitudes tends to \(q<1\). Add \(qS=q-2q^2+3q^3-\cdots\) to get \((1+q)S=1-q+q^2-q^3+\cdots=1/(1+q)\).

Thus \(S=1/(1+q)^2=(e/(e+1))^2\).`,
  },
  {
    id: 11218, number: 1095, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 25 },
    topic: "Improper Integrals", difficulty: 3, methods: ["Integration by Parts"],
    question: String.raw`Compute the volume under the surface \(z=\frac xy e^{-x/y}\) over the region \(D\) defined by \(0\le x<\infty\) and \(0<y\le1\).`,
    choices: [String.raw`\(\frac e2\)`, String.raw`\(\frac{e\sqrt2}4\)`, String.raw`\(e\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "D",
    solution: String.raw`The surface is nonnegative, so integrate its height over the given region. At each fixed \(y>0\) the inner integral is \(\int_0^\infty(x/y)e^{-x/y}\,dx\). Integrate by parts with \(u=x\) and \(dv=e^{-x/y}\,dx/y\) to get \(v=-e^{-x/y}\).

An antiderivative is \(-xe^{-x/y}-ye^{-x/y}=-(x+y)e^{-x/y}\). This tends to zero as \(x\to\infty\) and equals \(-y\) at zero. Thus the inner integral equals \(y\). The volume is \(\int_0^1y\,dy=[y^2/2]_0^1=1/2\).`,
  },
  {
    id: 11219, number: 1096, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 26 },
    topic: "Polar", difficulty: 3, methods: ["Arc Length", "Half-Angle Identity", "Trig Integrals"],
    question: String.raw`Define a cardioid-shaped path with equation \(r=5(1-\cos\theta)\). A point \(P\) begins at \((0,0)\) and travels clockwise around the path at a uniform speed. Compute the distance the point has traveled the first time it returns to \((0,0)\).`,
    choices: [String.raw`\(5\)`, String.raw`\(10\)`, String.raw`\(20\)`, String.raw`\(40\)`, "NOTA"], answer: "D",
    solution: String.raw`The radius vanishes only at multiples of \(2\pi\), so the first return completes the cardioid. Length is independent of direction, so integrate from \(0\) to \(2\pi\). The polar arc length element is \(ds=\sqrt{r^2+(dr/d\theta)^2}\,d\theta\).

Since \(dr/d\theta=5\sin\theta\), the square root becomes \(5\sqrt{(1-\cos\theta)^2+\sin^2\theta}=5\sqrt{2-2\cos\theta}=10\sin(\theta/2)\), where the sine is nonnegative on this interval. Hence \(L=[-20\cos(\theta/2)]_0^{2\pi}=40\).`,
  },
  {
    id: 11220, number: 1097, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 27 },
    topic: "Polar", difficulty: 4, methods: ["Arc Length", "Symmetry", "U-Substitution"],
    question: String.raw`Define a cardioid-shaped path with equation \(r=5(1-\cos\theta)\). A point \(P\) begins at \((0,0)\) and travels clockwise around the path at a uniform speed. Compute the average distance from \(P\) to the \(x\)-axis. Note that the location of the point is uniformly distributed along the path itself.`,
    choices: [String.raw`\(4\)`, String.raw`\(\frac{10}\pi\)`, String.raw`\(2.5\)`, String.raw`\(\frac{5\sqrt2}2\)`, "NOTA"], answer: "A",
    solution: String.raw`Uniform distribution along the path means weighting distance by arc length \(ds\). The upper and lower halves are reflections, so average \(y=r\sin\theta\) over the upper half. Here \(ds=\sqrt{r^2+(dr/d\theta)^2}\,d\theta=5\sqrt{2-2\cos\theta}\,d\theta=10\sin(\theta/2)\,d\theta\).

The upper half has length \(\int_0^\pi10\sin(\theta/2)\,d\theta=20\). Its average height is therefore \(\frac1{20}\int_0^\pi5(1-\cos\theta)\sin\theta\cdot5\sqrt{2-2\cos\theta}\,d\theta\).

With \(u=1-\cos\theta\), \(du=\sin\theta\,d\theta\) and the bounds are \(0,2\). The average becomes \(\frac{5\sqrt2}4\int_0^2u^{3/2}\,du=\frac{5\sqrt2}4\cdot\frac25\,2^{5/2}=4\).`,
  },
  {
    id: 11221, number: 1098, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 28 },
    topic: "Polar Area", difficulty: 4, methods: ["Trig Integrals", "Distance Formula", "Double-Angle Identity"],
    question: String.raw`Let \(P\) be the locus of points such that the product of the distances to \((-2,0)\) and \((2,0)\) is \(4\). Compute the area bounded by \(P\). Hint. \(x^2+y^2=r^2\).`,
    choices: [String.raw`\(4\)`, String.raw`\(8\)`, String.raw`\(4\sqrt2\)`, String.raw`\(16\)`, "NOTA"], answer: "B",
    solution: String.raw`Square the product of distances to obtain \(16=((x+2)^2+y^2)((x-2)^2+y^2)\). This is a difference of squares, so \(16=(r^2+4)^2-16x^2\). Substituting \(x=r\cos\theta\) and canceling \(16\) gives \(r^4+8r^2=16r^2\cos^2\theta\).

Away from the origin divide by \(r^2\) to get \(r^2=8(2\cos^2\theta-1)=8\cos(2\theta)\). The right loop runs from \(-\pi/4\) to \(\pi/4\), where the radius returns to zero. Its area is \(\frac12\int_{-\pi/4}^{\pi/4}8\cos(2\theta)\,d\theta=[2\sin(2\theta)]_{-\pi/4}^{\pi/4}=4\). The left loop is its reflection, giving total area \(8\).`,
  },
  {
    id: 11222, number: 1099, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 29 },
    topic: "Area Between Curves", difficulty: 4, methods: ["Integration"],
    question: String.raw`Let \(R\) be the region bounded above by \(y=-x^2+2x\) and below by the \(x\)-axis. Let \(S\) be the sum of the values of \(A\) such that \(y=Ax^2\) splits \(R\) into two regions whose areas are in a \(1:3\) ratio. If \(S\) can be written in the form \(\frac{m\sqrt n}p\), where \(m\) and \(p\) are relatively prime positive integers and \(n\) is a squarefree positive integer, find \(m+n+p\).`,
    choices: [String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(13\)`, "NOTA"], answer: "B",
    solution: String.raw`The area under a quadratic \(kx(d-x)\) between roots \(0\) and \(d\) is \(\int_0^d k(dx-x^2)\,dx=kd^3/6\). Here \(k=1\) and \(d=2\), so \(R\) has area \(4/3\). A \(1:3\) split gives areas \(1/3\) and \(1\).

We need \(A>0\) to cut the interior. Subtracting the two curves gives \(2x-(A+1)x^2\), with roots \(0\) and \(2/(A+1)\). The area between them is \(\frac{A+1}6(\frac2{A+1})^3=\frac4{3(A+1)^2}\).

Setting this equal to \(1/3\) gives \(A=1\), and setting it equal to \(1\) gives \(A=2/\sqrt3-1\). Both are positive. Their sum is \(S=2/\sqrt3=2\sqrt3/3\), so \(m+n+p=2+3+3=8\).`,
  },
  {
    id: 11223, number: 1100, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Area & Volume", questionNumber: 30 },
    topic: "Probability", difficulty: 3, methods: ["Point-to-Line Distance Formula", "Integration"],
    question: String.raw`Consider triangle \(ZLU\) with side lengths \(30\), \(40\), and \(50\). A point \(P\) is randomly placed uniformly within the triangle. Compute the expected value of the sums of the distances from \(P\) to the sides of \(ZLU\).`,
    choices: [String.raw`\(\frac{40}3\)`, String.raw`\(\frac{94}3\)`, String.raw`\(\frac{80}3\)`, String.raw`\(\frac{110}3\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(30^2+40^2=50^2\), take \(Z=(0,30)\), \(L=(40,0)\) and \(U=(0,0)\). The distances from \((x,y)\) to the legs are \(x\) and \(y\). The hypotenuse has equation \(3x+4y-120=0\). Inside the triangle the distance to it is \((120-3x-4y)/5\), so the sum is \(24+(2x+y)/5\).

By linearity of expectation we need \(24+(2E[X]+E[Y])/5\). The mean position of a uniformly chosen point is the centroid, the average of the vertices, so \((E[X],E[Y])=(40/3,10)\). Substitution gives \(24+(80/3+10)/5=94/3\).

Alternatively, the triangle has area \(600\), so average the sum by integration. With \(h=30-3x/4\) the average is \(\frac1{600}\int_0^{40}((24+2x/5)h+h^2/10)\,dx\). Expanding gives \(\frac1{600}\int_0^{40}(810-21x/2-39x^2/160)\,dx=(32400-8400-5200)/600=94/3\).`,
  },
];
