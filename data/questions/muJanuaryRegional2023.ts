import type { Question } from "@/types/question";

export const muJanuaryRegional2023Questions: Question[] = [
  {
    id: 10682, number: 559, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 1 },
    topic: "Derivatives", difficulty: 1, methods: ["Binomial Theorem"],
    question: String.raw`If \(f(x)=x^5+5x^4+10x^3+10x^2+4x+1\), find \(f'(1)\).`,
    choices: [String.raw`\(73\)`, String.raw`\(75\)`, String.raw`\(77\)`, String.raw`\(79\)`, "NOTA"], answer: "D",
    solution: String.raw`The key here to reduce computation time is to notice that the coefficients almost align with row 5 of Pascal’s Triangle: \(f(x)=x^5+5x^4+10x^3+10x^2+4x+1=(x+1)^5-x\). Thus \(f'(x)=5(x+1)^4-1\) and \(f'(1)=79\).
The coefficient of \(x\) in \((x+1)^5\) is \(5\), so subtracting \(x\) corrects just that coefficient to \(4\). At \(x=1\) the derivative is \(5\cdot2^4-1=80-1\). A check by differentiating term by term gives \(5+20+30+20+4=79\) as well.`,
  },
  {
    id: 10683, number: 560, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 2 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Binomial Theorem"],
    question: String.raw`Using \(f(x)=x^5+5x^4+10x^3+10x^2+4x+1\), find \(\int_0^1f(x)\,dx\).`,
    choices: [String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(9\)`, String.raw`\(10\)`, "NOTA"], answer: "D",
    solution: String.raw`By the binomial theorem, \((x+1)^5\) has coefficients \(1,5,10,10,5,1\). The given coefficient of \(x\) is one smaller, so subtract \(x\) to compensate. Because the derivative of \(x+1\) is \(1\), we can apply the power rule directly to the shifted power.
\[\begin{aligned}
&\int_0^1 f(x)\,dx=\left[\frac{(x+1)^6}{6}-\frac{x^2}{2}\right]_0^1\\
&=\frac{64}{6}-\frac12-\frac16=10.
\end{aligned}\]
The last \(1/6\) comes from the lower endpoint, where \(x+1=1\).`,
  },
  {
    id: 10684, number: 561, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 3 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to3}(x^2+x-2)/(x^2-x-12)\).`,
    choices: [String.raw`\(\frac53\)`, String.raw`\(-\frac53\)`, String.raw`\(\frac75\)`, String.raw`\(-\frac75\)`, "NOTA"], answer: "B",
    solution: String.raw`Both numerator and denominator are polynomials, so the quotient is continuous wherever the denominator is nonzero. Test that condition before trying to factor or cancel anything.
At \(x=3\) the denominator is \(9-3-12=-6\), so direct substitution is valid. The numerator is \(9+3-2=10\), giving \(10/(-6)=-5/3\).
The denominator is negative while the numerator is positive, so the minus sign remains when dividing both by \(2\).`,
  },
  {
    id: 10685, number: 562, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 4 },
    topic: "Limits", difficulty: 2, methods: ["Limit Definition of Derivatives"],
    question: String.raw`Evaluate \(\lim_{x\to0}(\sqrt{2+x}-\sqrt{2-x})/x\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\sqrt2\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`We use the difference quotient definition of the derivative for this problem. Write the numerator as \((\sqrt{2+x}-\sqrt2)+(\sqrt2-\sqrt{2-x})\). With \(f(t)=\sqrt t\), dividing each difference by \(x\) and taking the limit gives \(2f'(2)\). Since \(f'(t)=1/(2\sqrt t)\), the limit is \(\sqrt2/2\).
For the second quotient in particular, take \(h=-x\). Then \((\sqrt2-\sqrt{2-x})/x=(f(2+h)-f(2))/h\), so the two derivative contributions add. Together they give \(2/(2\sqrt2)=\sqrt2/2\).`,
  },
  {
    id: 10686, number: 563, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 5 },
    topic: "Limits", difficulty: 2, methods: [],
    question: String.raw`Evaluate \[\lim_{x\to0}\frac{\sin(3x)\sec(2x)\tan(5x)}{x^4\csc^2(4x)}\].`,
    choices: [String.raw`\(60\)`, String.raw`\(120\)`, String.raw`\(240\)`, String.raw`\(480\)`, "NOTA"], answer: "C",
    solution: String.raw`Replace \(1/\csc^2(4x)\) with \(\sin^2(4x)\). Pair each sine and tangent with one power of \(x\). The limits of \(\sin(3x)/x\), \(\sin(4x)/x\), and \(\tan(5x)/x\) are 3, 4, and 5, while \(\sec(2x)\to1\). Their product is \(3\cdot4^2\cdot5=240\).
The constants come from matching the angle in each denominator. For instance, \(\sin(4x)/x=4\sin(4x)/(4x)\to4\). This factor occurs twice because of the square, accounting for two of the four powers of \(x\). Also \(\tan u/u=(\sin u/u)/\cos u\to1\), which justifies the tangent factor.`,
  },
  {
    id: 10687, number: 564, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 6 },
    topic: "Implicit Differentiation", difficulty: 2, methods: [],
    question: String.raw`Find \(dy/dx\) at \((1,1)\) if \(xy+x^2y^3=xy^2-2x^2y+3\).`,
    choices: [String.raw`\(-\frac12\)`, String.raw`\(-\frac32\)`, String.raw`\(-\frac52\)`, String.raw`\(-\frac72\)`, "NOTA"], answer: "B",
    solution: String.raw`Treat \(y\) as a function of \(x\). For example, the product rule on \(x^2y^3\) gives \(2xy^3+x^2(3y^2y')\). The factor \(y'\) comes from differentiating the inner function.
Differentiate both sides: \(y+xy'+2xy^3+3x^2y^2y'=y^2+2xyy'-4xy-2x^2y'\). Substituting \((1,1)\) gives \(3+4y'=-3\), so \(y'=-3/2\).
In detail, the left side at \((1,1)\) becomes \(1+y'+2+3y'\). The right side is \(1+2y'-4-2y'\), where the derivative terms cancel. Thus \(4y'=-6\), giving \(-3/2\).`,
  },
  {
    id: 10688, number: 565, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 7 },
    topic: "Function Analysis", difficulty: 3, methods: [],
    question: String.raw`Consider a cubic polynomial \(p(x)\). Let the set of \(x\)-values for which \(p'(x)\le0\) be the closed interval \([a,b]\). If the length of this interval is 6 and \((2,2)\) is the inflection point of \(p(x)\), find \(ab\).`,
    choices: [String.raw`\(-8\)`, String.raw`\(-7\)`, String.raw`\(-6\)`, String.raw`\(-5\)`, "NOTA"], answer: "D",
    solution: String.raw`The derivative is a quadratic. It is nonpositive exactly between its roots, so \(a\) and \(b\) are the endpoints where it vanishes. At the vertex of this quadratic, \(p''\) vanishes and changes sign. The vertex must therefore lie halfway between the roots at \(x=2\).
Let \(p(x)=c_3x^3+c_2x^2+c_1x+c_0\). Then \(p'(x)=3c_3x^2+2c_2x+c_1\) and \(p''(x)=6c_3x+2c_2\). The two critical points of \(p\) are at \(x=a\) and \(x=b\). The inflection point has \(x=-c_2/(3c_3)=2\). From Vieta’s formulas, \(a+b=-2c_2/(3c_3)=4\). We also have \(b-a=6\). Solving gives \(a=-1\), \(b=5\). Thus \(ab=-5\).`,
  },
  {
    id: 10689, number: 566, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 8 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`What is \(\lim_{x\to0}\sqrt{1-\cos x}\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(\frac{\sqrt2}2\)`, "DNE", "NOTA"], answer: "A",
    solution: String.raw`A square root requires a nonnegative input. Here \(\cos x\le1\) for every real \(x\), so \(1-\cos x\ge0\) even as \(x\) approaches zero from either side. The cosine tends to \(\cos 0=1\), and the square root is continuous from the right at zero. Substitution therefore gives \(\sqrt{1-1}=\sqrt0=0\).`,
  },
  {
    id: 10690, number: 567, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 9 },
    topic: "Function Analysis", difficulty: 3, methods: ["Critical Points"],
    question: String.raw`What is the range of \(f(x)=xe^{-x^2}\)?`,
    choices: [String.raw`\([-\sqrt2/e^2,\sqrt2/e^2]\)`, String.raw`\([-2/e^4,2/e^4]\)`, String.raw`\([-\sqrt{2e}/(2e),\sqrt{2e}/(2e)]\)`, String.raw`\([-\sqrt[4]e/(2e),\sqrt[4]e/(2e)]\)`, "NOTA"], answer: "C",
    solution: String.raw`First, note that \(f(x)\) has a global maximum and a global minimum, since the limits to negative and positive infinity are 0, there are no discontinuities, and the function takes both signs. We find the critical points: \(f'(x)=e^{-x^2}-2x^2e^{-x^2}=0\), so \(x=\pm1/\sqrt2\). Evaluating gives \(f(\pm1/\sqrt2)=\pm e^{-1/2}/\sqrt2=\pm\sqrt{2e}/(2e)\). These are the only two critical points, so they are the absolute minimum and maximum. The entire closed interval between them is attained by continuity.
The sign check is particularly simple. The factor \(e^{-x^2}\) is always positive, so \(1-2x^2\) controls the sign of \(f'\). From left to right it changes from negative to positive at \(-1/\sqrt2\) and from positive to negative at \(1/\sqrt2\), confirming the minimum and maximum respectively.`,
  },
  {
    id: 10691, number: 568, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 10 },
    topic: "Rate of Change", difficulty: 4, methods: ["Related Rates"],
    question: "Consider a sphere initially of radius 2 units. Its radius grows at 2 units per second. At every instant a right circular cone inscribed inside the sphere has maximum possible volume. What is the rate of change of the volume of the cone after 2 seconds, in cubic units per second?",
    choices: [String.raw`\(\frac{64\pi}3\)`, String.raw`\(\frac{128\pi}3\)`, String.raw`\(\frac{256\pi}3\)`, String.raw`\(\frac{512\pi}3\)`, "NOTA"], answer: "C",
    solution: String.raw`First maximize the volume while the sphere is held fixed, then let its radius grow. In a cross section through the axis, the base plane is \(|h-R|\) from the sphere’s center. This distance and the base radius are legs of a right triangle with hypotenuse \(R\).
Let \(R\) be the sphere radius and \(h\) the cone height. Its base radius satisfies \(r^2=R^2-(h-R)^2=2Rh-h^2\). Thus \(V=\pi(2Rh^2-h^3)/3\). For fixed \(R\) its derivative in \(h\) is \(\pi h(4R-3h)/3\), changing from positive to negative at \(h=4R/3\). The maximum volume is \(32\pi R^3/81\). At 2 seconds \(R=6\) and \(R'=2\), giving \(V'=(32\pi/27)R^2R'=256\pi/3\).
Indeed \(R(t)=2+2t\), and the maximizing height gives \(r^2=2R(4R/3)-(4R/3)^2=8R^2/9\). Substituting these dimensions into \(\pi r^2h/3\) before differentiating accounts for both dimensions changing together.`,
  },
  {
    id: 10692, number: 569, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 11 },
    topic: "Function Analysis", difficulty: 3, methods: [],
    question: String.raw`How many of the following statements about real functions on \(\mathbb R\) are true? I. If \(\lim_{x\to\infty}f(x)=\lim_{x\to-\infty}f(x)=0\), then \(f\) has a global minimum or a global maximum (or both). II. An even function cannot be strictly increasing everywhere or strictly decreasing everywhere. III. If the derivative of an even function exists at \(x=0\), then it must be 0. IV. If \(f\) is differentiable everywhere, then \(f\) is continuous.`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "C",
    solution: String.raw`I is false: set \(f(x)=1/x\) for \(x\ne0\) and \(f(0)=0\). Both limits at infinity are 0, but the function is unbounded in both directions near 0. II is true because opposite inputs give equal outputs. For III the left and right difference quotients of an even function at 0 are negatives of one another, so if they share a limit it must be 0. IV is the differentiability-implies-continuity theorem. Three statements are true.
For III, if \(Q(h)=[f(h)-f(0)]/h\), then evenness gives \(Q(-h)=-Q(h)\). A common limit \(L\) must satisfy \(L=-L\). For IV, \(f(a+h)-f(a)\) is \(h\) times a difference quotient with a finite limit, so it tends to zero at every \(a\).`,
  },
  {
    id: 10693, number: 570, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 12 },
    topic: "Function Analysis", difficulty: 3, methods: ["Discriminant Test"],
    question: String.raw`A cubic polynomial has an inflection point at \((1,3)\), no local minima or local maxima, and has a \(y\)-intercept of 5. What is the minimum possible value of the leading coefficient?`,
    choices: [String.raw`\(-4\)`, String.raw`\(-3\)`, String.raw`\(-2\)`, String.raw`\(-1\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(p(x)=ax^3+bx^2+cx+5\). Then \(p'(x)=3ax^2+2bx+c\) and \(p''(x)=6ax+2b\). Using the inflection point, \(p''(1)=0\) gives \(b=-3a\), and \(p(1)=3\) gives \(c=2a-2\). The other clue we are given is that there are no local minima or maxima. The derivative cannot have two distinct real roots, so its discriminant satisfies \(4b^2-12ac\le0\). Substituting gives \(9a^2-3a(2a-2)\le0\), or \(a(a+2)\le0\). Since a cubic has \(a\ne0\), the minimum is \(-2\), attained by \(p(x)=-2(x-1)^3+3\).
The discriminant condition allows equality. Two distinct roots of a quadratic would each change the sign of \(p'\), producing extrema. At a double root it only touches zero. In the endpoint example \(p'(x)=-6(x-1)^2\) stays nonpositive on both sides of \(1\), exactly as required.`,
  },
  {
    id: 10694, number: 571, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 13 },
    topic: "Differentiability", difficulty: 2, methods: ["Limit Definition of Derivatives"],
    question: String.raw`Define \(f(x)=x^3\cos(1/x^2)\) for \(x\ne0\) and \(f(0)=0\). What is \(f'(0)\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(-1\)`, String.raw`\(2\)`, "DNE", "NOTA"], answer: "E",
    solution: String.raw`The formula involving \(1/x^2\) applies only away from zero, so use the definition of the derivative at the separately defined point. For \(h\ne0\),
\[\begin{aligned}
&\frac{f(h)-f(0)}h=\frac{h^3\cos(1/h^2)-0}h\\
&=h^2\cos(1/h^2).
\end{aligned}\]
Cosine may oscillate, but this quotient stays between \(-h^2\) and \(h^2\). Both bounds tend to zero. The squeeze theorem gives \(f'(0)=0\), which is absent from A–D.`,
  },
  {
    id: 10695, number: 572, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 14 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`A right prism whose base is a regular hexagon initially has side length 1 and height 6. At \(t=0\) the side length and height start to grow at constant rates, with the height growing 6 times as fast as the side length. After 2 seconds the prism’s volume is \(72\sqrt3\). What is the rate of change of the volume after 2 seconds?`,
    choices: [String.raw`\(54\sqrt3\)`, String.raw`\(60\sqrt3\)`, String.raw`\(66\sqrt3\)`, String.raw`\(72\sqrt3\)`, "NOTA"], answer: "A",
    solution: String.raw`Let the constant side growth rate be \(k\). Then \(s=1+kt\) and \(h=6+6kt=6s\). Each of the six equilateral triangles in the base has altitude \(\sqrt3s/2\), hence area \(\sqrt3s^2/4\).
Multiplying the total base area by the height gives \(V=6(\sqrt3s^2/4)(6s)=9\sqrt3s^3\). At two seconds, \(9\sqrt3s^3=72\sqrt3\) implies \(s^3=8\), so \(s=2\) and \(k=(2-1)/2=1/2\).
Differentiate before substituting the instantaneous side length. We get \(V'=27\sqrt3s^2s'=27\sqrt3(2)^2(1/2)=54\sqrt3\) cubic units per second.`,
  },
  {
    id: 10696, number: 573, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 15 },
    topic: "Derivatives", difficulty: 3, methods: ["Chain Rule"],
    question: String.raw`If \(f((4x+3)/(2x+7))=\ln x\), find \(f'(1)\). Assume \(f\) is differentiable at 1.`,
    choices: [String.raw`\(\frac{11}4\)`, String.raw`\(\frac{13}4\)`, String.raw`\(\frac{15}4\)`, String.raw`\(\frac{17}4\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(u=(4x+3)/(2x+7)\). Differentiating \(f(u)=\ln x\) gives \(f'(u)u'=1/x\), so we need the \(x\) for which \(u=1\). By the quotient rule,
\[u'=\frac{4(2x+7)-2(4x+3)}{(2x+7)^2}=\frac{22}{(2x+7)^2}.\]
The inner fraction equals 1 when \(4x+3=2x+7\), or \(x=2\). Its derivative is \(22/(2x+7)^2\). The chain rule at 2 gives \(f'(1)\cdot22/121=1/2\), so \(f'(1)=11/4\).`,
  },
  {
    id: 10697, number: 574, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 16 },
    topic: "Derivatives", difficulty: 2, methods: ["Chain Rule"],
    question: String.raw`If \(u=\ln(\sec x+\tan x)\), what is \(\frac{d}{du}\sec x\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(\sec x\)`, String.raw`\(\tan x\)`, String.raw`\(\sec x\tan x\)`, "NOTA"], answer: "C",
    solution: String.raw`Think of \(\sec x\) as depending on \(u\), which in turn depends on \(x\). By the chain rule, \(d(\sec x)/dx=[d(\sec x)/du](du/dx)\). We can isolate the requested derivative once we know \(du/dx\).
On the domain of the logarithm, \(du/dx=(\sec x\tan x+\sec^2x)/(\sec x+\tan x)=\sec x\). Divide \(d(\sec x)/dx=\sec x\tan x\) by \(du/dx\) to obtain \(\tan x\).
The cancellation works because the numerator factors as \(\sec x(\tan x+\sec x)\) and the logarithm requires \(\tan x+\sec x>0\).`,
  },
  {
    id: 10698, number: 575, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 17 },
    topic: "Derivatives", difficulty: 3, methods: ["Mean Value Theorem"],
    question: String.raw`Let the value of \(c\) that satisfies the Mean Value Theorem for \(y=1/x\) on \([a,b]\) be 6. If \(a,b\) are integers and neither is 1, what is the maximum possible value of \(a+b\)?`,
    choices: [String.raw`\(15\)`, String.raw`\(20\)`, String.raw`\(25\)`, String.raw`\(30\)`, "NOTA"], answer: "B",
    solution: String.raw`The Mean Value Theorem requires continuity throughout the interval and \(6\) strictly inside it. Equating the secant slope to the derivative at \(6\) gives
\[\frac{1/b-1/a}{b-a}=\frac{a-b}{ab(b-a)}=-\frac1{ab}=-\frac1{6^2}.\]
The interval contains 6 and cannot contain 0, so \(0<a<6<b\). Its secant slope is \(-1/(ab)\), and the derivative at 6 is \(-1/36\). Hence \(ab=36\). With 1 excluded, the possible endpoint pairs are \((2,18)\), \((3,12)\), and \((4,9)\). The greatest sum is 20.
The sums are \(20\), \(15\), and \(13\). The factorization \(6\cdot6\) would give an interval of zero length.`,
  },
  {
    id: 10699, number: 576, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 18 },
    topic: "Derivatives", difficulty: 2, methods: [],
    question: String.raw`Let \(f(x)=x^2+1\). For \(a\ne0\), define \(g(a)\) to be the \(x\)-coordinate of the intercept of the tangent line to \(f\) at \((a,f(a))\) with the \(x\)-axis. Which of the following is \(g(a)\)?`,
    choices: [String.raw`\(\frac{1+a^2}{2a}\)`, String.raw`\(\frac{1+a^2}{a}\)`, String.raw`\(\frac{1-a^2}{2a}\)`, String.raw`\(\frac{1-a^2}{a}\)`, "NOTA"], answer: "E",
    solution: String.raw`For any point \((a,f(a))\), the tangent line satisfies \(y-f(a)=f'(a)(x-a)\). Here \(f'(x)=2x\), so \(y-(a^2+1)=2a(x-a)\). To find the \(x\)-intercept, plug in \(y=0\) and solve for \(x\): \(x-a=-(a^2+1)/(2a)\), so \(g(a)=(a^2-1)/(2a)\). This is NOTA.
The condition \(a\ne0\) guarantees a nonhorizontal tangent, so division by \(2a\) is valid. To simplify the intercept, put the two terms over one denominator, \(a-(a^2+1)/(2a)=(2a^2-a^2-1)/(2a)\).`,
  },
  {
    id: 10700, number: 577, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 19 },
    topic: "Differential Equations", difficulty: 2, methods: ["First-Order Linear Equations"],
    question: String.raw`If \(f'(x)+f(x)=1\) and \(f(0)=2\), find \(f(\ln2)\).`,
    choices: [String.raw`\(\frac32\)`, String.raw`\(\frac12\)`, String.raw`\(3\)`, String.raw`\(-1\)`, "NOTA"], answer: "A",
    solution: String.raw`One method to solve this is by manipulating the equation into the form of the product rule. Multiply by a function \(g\) so the left-hand side is \(f'g+g'f\). Thus \(g\) has to be its own derivative, so we can use \(g(x)=e^x\). The equation becomes \((f(x)e^x)'=e^x\). Integrating gives \(f(x)e^x=e^x+C\), or \(f(x)=1+Ce^{-x}\). The initial value gives \(C=1\), so \(f(\ln2)=1+1/2=3/2\).
In the last step \(2=f(0)=1+Ce^0\) fixes the constant. Then \(e^{-\ln 2}=1/e^{\ln 2}=1/2\), so the initial excess of \(1\) above the constant solution has halved.`,
  },
  {
    id: 10701, number: 578, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 20 },
    topic: "Optimization", difficulty: 3, methods: ["Logarithmic Differentiation"],
    question: String.raw`Lu likes to factorize matrices. She wants to spend as much time per day factorizing, but the less time she spends sleeping, the lower her efficiency. The number of matrices she can factor is described by \(f(s)=600s^{0.3}(24-s)^{0.7}\), where \(s\) is the number of hours she sleeps a day. How many hours should she sleep to maximize the number of matrices she can factor? Assume \(f(s)\) need not be a whole number.`,
    choices: [String.raw`\(\frac{36}5\)`, String.raw`\(\frac{38}5\)`, String.raw`\(7\)`, String.raw`\(8\)`, "NOTA"], answer: "A",
    solution: String.raw`The feasible interval is \([0,24]\). In its interior both factors are positive, so taking logs preserves the maximizer and turns the product into a sum.
\[\ln f(s)=\ln600+0.3\ln s+0.7\ln(24-s).\]
On \(0<s<24\), the logarithmic derivative is \(f'(s)/f(s)=0.3/s-0.7/(24-s)\). Setting it to zero gives \(0.3(24-s)=0.7s\), or \(s=7.2=36/5\). The derivative changes from positive to negative and \(f=0\) at both endpoints, so this is the global maximum.
The minus sign comes from differentiating \(24-s\). Over the positive common denominator \(s(24-s)\), the numerator is \(7.2-s\), which verifies the sign change.`,
  },
  {
    id: 10702, number: 579, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 21 },
    topic: "Inverse Functions", difficulty: 3, methods: ["Derivative of Inverse Functions"],
    question: String.raw`Let \(f\) be a strictly increasing invertible differentiable function, and let \(g\) be its differentiable inverse. The graphs are tangent at \(x=4\), their only point of intersection. What is \(f(4)+g(4)+f'(4)+g'(4)\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(8\)`, String.raw`\(10\)`, String.raw`\(12\)`, "NOTA"], answer: "C",
    solution: String.raw`The two graphs reflect into one another across \(y=x\). A unique intersection must be its own reflection, so \(f(4)=g(4)=4\). Their slopes are equal by tangency and reciprocal by the inverse function rule. Since the functions are increasing, both slopes are 1. The sum is \(4+4+1+1=10\).
More explicitly, if the intersection were \((4,b)\) with \(b\ne4\), reflection would give a second intersection \((b,4)\). At the fixed point let \(m\) denote the common slope. Differentiating \(g(f(x))=x\) there gives \(m^2=1\), and increasing functions rule out \(m=-1\).`,
  },
  {
    id: 10703, number: 580, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 22 },
    topic: "Differentiability", difficulty: 3, methods: [],
    question: String.raw`Let \(f\) and its inverse \(g\) be differentiable, strictly increasing functions tangent at their unique intersection \((4,4)\). Let \(h\) be differentiable with \(f(x)\le h(x)\le g(x)\) for all \(x\). What is \(h'(4)+\lim_{x\to4}h(x)\)?`,
    choices: [String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(7\)`, "NOTA"], answer: "B",
    solution: String.raw`At 4 the inequalities force \(h(4)=4\), and continuity gives the same limit. The common positive slopes of the inverse functions are reciprocal, hence both are 1. Since \(h-f\) is nonnegative with a minimum of zero at 4, \((h-f)'(4)=0\) and \(h'(4)=1\). The sum is 5.
To see why the slope is forced, write \(m=f'(4)=g'(4)\) by tangency. Differentiating \(g(f(x))=x\) gives \(m^2=1\), and increasing functions require \(m\ge0\). Also \(h-f\) is differentiable, so its interior minimum forces \(h'(4)-f'(4)=0\). This yields \(1+4=5\).`,
  },
  {
    id: 10704, number: 581, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 23 },
    topic: "Optimization", difficulty: 3, methods: ["Reflection"],
    question: String.raw`Areeq lives at the point \((0,2)\) on the \(xy\)-plane. Each day he goes to his chicken nugget farm at \((4,5)\). However, he must first stop at the river located along the \(x\)-axis to get water. What \(x\)-coordinate on the river should he go to to minimize the distance he has to travel?`,
    choices: [String.raw`\(\frac67\)`, String.raw`\(\frac87\)`, String.raw`\(\frac97\)`, String.raw`\(\frac{10}7\)`, "NOTA"], answer: "B",
    solution: String.raw`Reflect the farm across the river to \((4,-5)\). For any point on the river its distances to the farm and to its reflection agree. The shortest route is therefore the straight segment from \((0,2)\) to \((4,-5)\), crossing \(y=0\) after \(2/7\) of its vertical drop. Its horizontal coordinate is \(4(2/7)=8/7\).
Indeed, by the triangle inequality any detour through a point off that segment is longer. The line through the reflected destination and the home has slope \((-5-2)/(4-0)=-7/4\). Setting \(y=0\) in \(y=2-7x/4\) confirms \(x=8/7\).`,
  },
  {
    id: 10705, number: 582, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 24 },
    topic: "Conic Sections", difficulty: 2, methods: [],
    question: String.raw`Areeq moves to an elliptical island on a lake described by \(9x^2+25y^2=225\). His new home is located at \((4,0)\) and his chicken nugget farm at \((-4,0)\). The only available water is along the edge of the island. What is the minimum distance from home to the farm with a stop at the edge for water?`,
    choices: [String.raw`\(7\)`, String.raw`\(9\)`, String.raw`\(11\)`, String.raw`\(13\)`, "NOTA"], answer: "E",
    solution: String.raw`Taking the ellipse equation and dividing by 225 gives us \(x^2/25+y^2/9=1\). Thus \(a=5\) and \(b=3\), where \(a\) and \(b\) are the semi-major and semi-minor axis lengths, respectively. Since \(a^2-b^2=c^2\) for ellipses, where \(c\) is the distance from the center to either focus, we have \(c=4\). Areeq’s home and his chicken nugget farm are the two foci. For any point on an ellipse, the sum of the distances from each focus to that point is always \(2a\), the length of the major axis. Thus the answer is 10, or NOTA.
For example, stopping at the right vertex \((5,0)\) gives distances \(1\) and \(9\). Since the sum is constant over the entire boundary, this route both attains the minimum and shows why no special choice of stopping point is needed.`,
  },
  {
    id: 10706, number: 583, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 25 },
    topic: "Limits", difficulty: 3, methods: [],
    question: String.raw`If \[\lim_{x\to\infty}\left(\frac{x^4-2x^3+3x^2+6x-1}{x^2-x+5}+g(x)\right)=1\], which of the following is a possible expression for \(g(x)\)?`,
    choices: [String.raw`\(-x^2-x+3\)`, String.raw`\(-x^2-x+4\)`, String.raw`\(-x^2+x-4\)`, String.raw`\(-x^2+x+4\)`, "NOTA"], answer: "D",
    solution: String.raw`The leading terms of the successive divisions are \(x^4/x^2=x^2\), \(-x^3/x^2=-x\), and \(-3x^2/x^2=-3\). Multiplying back gives
\[\begin{aligned}
&(x^2-x+5)(x^2-x-3)\\
&=x^4-2x^3+3x^2-2x-15,
\end{aligned}\]
so subtracting this product from the original numerator leaves \(8x+14\).
Using polynomial division, we find that the quotient is \(x^2-x-3+(8x+14)/(x^2-x+5)\). For a limit to infinity, the fraction goes to zero. In order for the limit to equal 1, \(g(x)\) must cancel out \(x^2-x\). This leaves only C and D as possible choices. Then, since \(-3+4=1\), D is the answer.`,
  },
  {
    id: 10707, number: 584, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 26 },
    topic: "Optimization", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`A particle is moving along the curve \(x^2-y^2=1\) where \(x>0\). The velocity in the \(y\) direction is \(dy/dt=1/(1+y^2)\). At what value of \(x\) is the velocity \(dx/dt\) maximized?`,
    choices: [String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\frac{\sqrt6}2\)`, String.raw`\(\frac{\sqrt{10}}2\)`, String.raw`\(\frac{\sqrt{14}}2\)`, "NOTA"], answer: "B",
    solution: String.raw`Differentiate with respect to time to get \(2x\,dx/dt=2y\,dy/dt\). Since \(x>0\), we can use \(x=\sqrt{1+y^2}\). The velocity to maximize is then
\[v(y)=\frac yx\frac{dy}{dt}=y(1+y^2)^{-3/2}.\]
Differentiating by the product rule gives
\[v'(y)=\frac{1+y^2-3y^2}{(1+y^2)^{5/2}}=\frac{1-2y^2}{(1+y^2)^{5/2}}.\]
For \(y<0\) the velocity itself is negative. On \(y\ge0\) it increases up to \(y=1/\sqrt2\) and decreases thereafter. The requested coordinate is \(x=\sqrt{1+1/2}=\sqrt6/2\).`,
  },
  {
    id: 10708, number: 585, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 27 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Geometric Series"],
    question: String.raw`\(\lfloor x\rfloor\) denotes the floor of \(x\), and \(\{x\}\) denotes its fractional part. For example, \(\lfloor\pi\rfloor=3\) and \(\{\pi\}=0.14159265\ldots\). What is \(\int_0^{100}\frac{\{x\}}{2^{\lfloor x\rfloor}}\,dx\)?`,
    choices: [String.raw`\(1+\frac1{2^{100}}\)`, String.raw`\(1-\frac1{2^{100}}\)`, String.raw`\(1+\frac1{2^{101}}\)`, String.raw`\(1-\frac1{2^{101}}\)`, "NOTA"], answer: "B",
    solution: String.raw`Consider the graph of \(\{x\}/2^{\lfloor x\rfloor}\) on \([n,n+1)\), where \(n\) is a nonnegative integer. The fractional part increases from 0 toward 1, and \(2^{\lfloor x\rfloor}=2^n\) is constant. The area below the line is the area of a triangle with base 1 and height \(1/2^n\), namely \(1/2^{n+1}\). Summing from \(n=0\) to \(99\) gives \(\tfrac12+\tfrac14+\cdots+2^{-100}=1-2^{-100}\) by the finite geometric series formula. The last interval is \([99,100]\), so the sum stops at 99.
Although each graph segment drops back to zero at the next integer, changing finitely many endpoint heights does not affect its area. There are \(100\) terms with first term and ratio \(1/2\), so the sum is \(\frac12(1-2^{-100})/(1-1/2)\).`,
  },
  {
    id: 10709, number: 586, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 28 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`A particle is initially at \((2,0)\). At \(t=0\) it starts moving uniformly counterclockwise in a circle of radius 2, making one complete rotation in 4 seconds. What is the rate of change of its distance from its starting position at \(t=2/3\) seconds?`,
    choices: [String.raw`\(\pi\sqrt3\)`, String.raw`\(\frac{\pi\sqrt3}2\)`, String.raw`\(\frac{\pi\sqrt3}3\)`, String.raw`\(\frac{\pi\sqrt3}4\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(d\) be the distance to \((2,0)\) and let \(\theta\) be the total angle that the particle has swept. In coordinates centered at the circle’s center we may write \(x=2\cos\theta\), \(y=2\sin\theta\) with start \((2,0)\). One rotation in 4 seconds gives \(\theta'=\pi/2\). For distance, \(d^2=(x-2)^2+y^2\), hence \(dd'=(x-2)x'+yy'\). At \(t=2/3\), \(\theta=\pi/3\), \(x=1\), \(y=\sqrt3\), \(d=2\), \(x'=-\pi\sqrt3/2\), and \(y'=\pi/2\). Substitution gives \(d'=\pi\sqrt3/2\).
The rates follow by the chain rule, \(x'=-2\sin\theta\,\theta'\) and \(y'=2\cos\theta\,\theta'\). Thus the distance equation at this instant reads \(2d'=(-1)(-\pi\sqrt3/2)+\sqrt3(\pi/2)=\pi\sqrt3\). Dividing by \(2\) gives the rate of change of the chord length.`,
  },
  {
    id: 10710, number: 587, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 29 },
    topic: "Functions", difficulty: 4, methods: [],
    question: String.raw`Let \(S\) be the set of smooth functions from \(\mathbb R\) to \(\mathbb R\). Define four subsets: \(S_1\) consists of functions with \(\int_0^3 f(x)\,dx=0\); \(S_2\) satisfies \(f''(x)+2\ln(x)f'(x)=\sin(x)f(x)\) for \(x>0\); \(S_3\) contains the strictly increasing functions, strictly decreasing functions, and the zero function; and \(S_4\) satisfies \((f''(x))^2=2f(x)\) everywhere. How many subsets are closed under both addition of any two members and multiplication by any real scalar?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`Linearity of integration gives both closure properties for \(S_1\). The homogeneous linear differential equation in \(S_2\) also preserves sums and scalar multiples. In \(S_3\), \(e^x\) and \(-x\) are members but their sum decreases and then increases. In \(S_4\), \(f(x)=x^4/72\) works since \((x^2/6)^2=2f(x)\), but \(-f\) fails wherever \(x\ne0\). Exactly two subsets satisfy both conditions.
For \(S_2\), move all terms to the left and call the result \(L(f)\). Differentiation and multiplication by fixed functions are linear, so \(L(af+bg)=aL(f)+bL(g)=0\) for any two solutions. For \(S_3\) the derivative of the proposed sum is \(e^x-1\), negative before \(0\) and positive after it. For \(S_4\) negating \(f\) leaves the squared derivative unchanged while reversing the sign of \(2f\).`,
  },
  {
    id: 10711, number: 588, division: "Mu",
    source: { competition: "2023 January Regional", event: "Calculus Individual", questionNumber: 30 },
    topic: "Limits", difficulty: 4, methods: [],
    question: String.raw`If \(\lim_{x\to0}(f(x)^2-1/f(x)^2)=2\) and \(f(x)>1\) on its domain, find \(\lim_{x\to0}(f(x)-1/f(x))\).`,
    choices: [String.raw`\(\sqrt{-2+2\sqrt2}\)`, String.raw`\(\sqrt{2+2\sqrt2}\)`, String.raw`\(\sqrt{2-\sqrt2}\)`, String.raw`\(\sqrt{2+\sqrt2}\)`, "NOTA"], answer: "A",
    solution: String.raw`The given difference of squares and the requested difference are linked by the product \(f(x)^2 f(x)^{-2}=1\). For \(A=f(x)^2\) and \(B=f(x)^{-2}\), the identity \((A+B)^2=(A-B)^2+4AB\) lets us recover the sum without assuming that \(f\) itself has a limit.
Let \(u=f(x)^2-f(x)^{-2}\). Since \(f(x)^2+f(x)^{-2}\) is positive and its square is \(u^2+4\), it tends to \(\sqrt{2^2+4}=2\sqrt2\). Therefore \((f(x)-1/f(x))^2\) tends to \(2\sqrt2-2\). The original expression is positive, so take the positive square root.
Specifically, expanding the requested square subtracts \(2f(x)/f(x)=2\) from that sum, and \(f(x)>1\) guarantees \(f(x)>1/f(x)\).`,
  },
];
