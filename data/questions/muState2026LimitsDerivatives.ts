import type { Question } from "@/types/question";

export const muState2026LimitsDerivativesQuestions: Question[] = [
  {
    id: 11103, number: 980, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 1 },
    topic: "Derivatives", difficulty: 1, methods: ["Tangency"],
    question: String.raw`Ganyu is currently standing on the curve \(y=x^3+14\cos(x-3)\) at the point where \(x=3\). She then shoots an arrow that travels in a straight line tangent to the curve at her current standing point, which will stop when it hits the \(y\)-axis at the point \((0,b)\). Find \(b\).`,
    choices: [String.raw`\(2\)`, String.raw`\(-12\)`, String.raw`\(-40\)`, String.raw`\(-54\)`, "NOTA"], answer: "C",
    solution: String.raw`The curve passes through \((3,41)\) because \(3^3+14\cos0=27+14=41\). Taking a derivative yields \(y'=3x^2-14\sin(x-3)\), so the tangent slope at \(x=3\) is \(27\).

The tangent line is \(y-41=27(x-3)\), or \(y=27x-40\). Setting \(x=0\) gives the intercept \(b=-40\).`,
  },
  {
    id: 11104, number: 981, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 2 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Find \(\lim_{n\to0^+}\frac{\sin(\sqrt n)}{\sqrt n}\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(2\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`Set \(u=\sqrt n\). As \(n\) tends to zero from above, \(u\) also tends to zero from above. The expression is now \(\sin u/u\), whose limit is \(1\) in radians. Equivalently, the quotient is the difference quotient \((\sin u-\sin0)/(u-0)\), tending to \(\cos0=1\).`,
  },
  {
    id: 11105, number: 982, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 3 },
    topic: "Limits", difficulty: 1, methods: ["L'Hopital's Rule"],
    question: String.raw`Evaluate \(\lim_{n\to0}\frac{\sqrt2\cos(n^2-\pi/4)-1}{n^2}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(-1\)`, String.raw`\(2\)`, String.raw`\(-2\)`, "NOTA"], answer: "A",
    solution: String.raw`Substitution yields \(0/0\), since \(\sqrt2\cos(-\pi/4)=1\). Using L’Hôpital’s rule, differentiate the numerator and denominator to obtain \(\frac{-2n\sqrt2\sin(n^2-\pi/4)}{2n}\).

Cancel \(2n\) for \(n\ne0\), then use continuity of sine. The limit is \(-\sqrt2\sin(-\pi/4)=-\sqrt2(-\sqrt2/2)=1\).`,
  },
  {
    id: 11106, number: 983, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 4 },
    topic: "Derivatives", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`Given that \(f(e^x+x^3+3x+1)=x^3+2x+1\), find \(f'(2)\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(\frac{13}4\)`, String.raw`\(\frac72\)`, "NOTA"], answer: "B",
    solution: String.raw`We need the input of \(f\) to be \(2\). Setting \(x=0\) gives \(e^0+0+0+1=2\). Differentiate the identity using the chain rule to get \((e^x+3x^2+3)f'(e^x+x^3+3x+1)=3x^2+2\).

At \(x=0\) this becomes \(4f'(2)=2\), so \(f'(2)=1/2\).`,
  },
  {
    id: 11107, number: 984, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 5 },
    topic: "Implicit Differentiation", difficulty: 2, methods: ["Product Rule"],
    question: String.raw`Compute the slope of the line normal to the curve \(2x^3y^2+x^2y=20\) at \((2,1)\).`,
    choices: [String.raw`\(-\frac79\)`, String.raw`\(-\frac75\)`, String.raw`\(\frac57\)`, String.raw`\(\frac97\)`, "NOTA"], answer: "D",
    solution: String.raw`Treat \(y\) as a function of \(x\) and differentiate both products. We obtain \(6x^2y^2+4x^3yy'+2xy+x^2y'=0\). At \((2,1)\) this gives \(24+32y'+4+4y'=0\), so \(36y'=-28\) and the tangent slope is \(-7/9\).

The normal is perpendicular to the tangent, so its slope is the negative reciprocal, \(9/7\).`,
  },
  {
    id: 11108, number: 985, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 6 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates"],
    question: String.raw`A sphere’s radius is given by \(r(t)=t^2+4t\) at time \(t\ge0\). Determine the rate at which the volume of the sphere increases when the radius of the sphere is equal to \(12\).`,
    choices: [String.raw`\(576\pi\)`, String.raw`\(768\pi\)`, String.raw`\(4608\pi\)`, String.raw`\(6912\pi\)`, "NOTA"], answer: "C",
    solution: String.raw`The volume is \(V=\frac43\pi r^3\), so differentiation with respect to time gives \(dV/dt=4\pi r^2\,dr/dt\). At radius \(12\), \(t^2+4t-12=(t-2)(t+6)=0\). The nonnegative solution is \(t=2\).

At this time \(dr/dt=2t+4=8\). Thus the volume increases at \(4\pi(12)^2(8)=4608\pi\) cubic units per unit time.`,
  },
  {
    id: 11109, number: 986, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 7 },
    topic: "Optimization", difficulty: 3, methods: ["First Derivative Test"],
    question: String.raw`Hu Tao is making a new coffin, which takes the form of a right hexagonal prism with regular hexagons as the base and top. If Hu Tao has \(243\sqrt3\) square units of wood at her disposal, compute the height of the coffin with maximal volume given these constraints.`,
    choices: [String.raw`\(3\)`, String.raw`\(3\sqrt3\)`, String.raw`\(9\)`, String.raw`\(12\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(s\) be the side of the base and \(h\) the height. Six equilateral triangles give base area \(3\sqrt3s^2/2\). Including both ends and six side faces, \(6sh+3\sqrt3s^2=243\sqrt3\), so \(h=\sqrt3(81-s^2)/(2s)\).

The volume is \(V=(3\sqrt3s^2/2)h=\frac94(81s-s^3)\) for \(0<s<9\). Since \(V'=\frac94(81-3s^2)\) changes from positive to negative at \(s=3\sqrt3\), that side length maximizes volume. Substitution gives \(h=9\).`,
  },
  {
    id: 11110, number: 987, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 8 },
    topic: "Polynomials", difficulty: 3, methods: ["Vieta's Formulas"],
    question: String.raw`Let \(r_1,r_2,r_3\) be the roots of \(f(x)=x^3-3x+1\). Compute \(\prod_{n=1}^3 f'(r_n)\).`,
    choices: [String.raw`\(-81\)`, String.raw`\(-27\)`, String.raw`\(27\)`, String.raw`\(81\)`, "NOTA"], answer: "A",
    solution: String.raw`Taking the derivative gives \(f'(x)=3x^2-3=3(x-1)(x+1)\). Thus the product is \(27\prod_{n=1}^3(r_n-1)\prod_{n=1}^3(r_n+1)\).

The polynomial is monic, so \(f(a)=\prod_{n=1}^3(a-r_n)\). Reversing the three factors’ signs gives \(\prod(r_n-a)=-f(a)\). Hence the desired product is \(27f(1)f(-1)=27(-1)(3)=-81\).`,
  },
  {
    id: 11111, number: 988, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 9 },
    topic: "Power Series", difficulty: 3, methods: ["Ratio Test"],
    question: String.raw`Determine the radius of convergence of the series \(\sum_{n=1}^\infty\binom{4n}{2n}x^{2n}\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac14\)`, String.raw`\(\frac18\)`, String.raw`\(\frac1{16}\)`, "NOTA"], answer: "B",
    solution: String.raw`Use the ratio test on successive terms. Writing the binomial coefficients as factorials and canceling common factors gives \(\frac{(4n+4)(4n+3)(4n+2)(4n+1)}{(2n+2)^2(2n+1)^2}|x|^2\).

Dividing top and bottom by \(n^4\) gives a limit of \(4^4|x|^2/2^4=16|x|^2\). The series converges when this is less than \(1\) and diverges when it exceeds \(1\), so the radius is \(1/4\).`,
  },
  {
    id: 11112, number: 989, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 10 },
    topic: "Function Analysis", difficulty: 2, methods: [],
    question: String.raw`How many inflection points does the function \(y=3x^5-25x^4+80x^3-120x^2\) have?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "B",
    solution: String.raw`Differentiate twice to get \(y'=15x^4-100x^3+240x^2-240x\) and \(y''=60x^3-300x^2+480x-240=60(x-1)(x-2)^2\).

The second derivative vanishes at \(1\) and \(2\). The squared factor has the same sign on both sides of \(2\), while \(x-1\) changes sign at \(1\). Thus concavity changes only at \(x=1\), giving one inflection point.`,
  },
  {
    id: 11113, number: 990, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 11 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables", "U-Substitution"],
    question: String.raw`Compute \(f(\sqrt{\ln3})\), given that \(y=f(x)\) satisfies \(\frac{dy}{dx}=xye^{x^2}\) and \(f(0)=1\).`,
    choices: [String.raw`\(e^4\)`, String.raw`\(e^2\)`, String.raw`\(e^{3/2}\)`, String.raw`\(e\)`, "NOTA"], answer: "D",
    solution: String.raw`Separate variables to get \(dy/y=xe^{x^2}\,dx\). Substituting \(u=x^2\) on the right gives \(\ln|y|=\frac12e^{x^2}+C\). The initial value \(y(0)=1\) gives \(C=-1/2\) and selects the positive solution.

Thus \(y=\exp((e^{x^2}-1)/2)\). At \(x=\sqrt{\ln3}\) the exponent is \((3-1)/2=1\), so the value is \(e\).`,
  },
  {
    id: 11114, number: 991, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 12 },
    topic: "Limits", difficulty: 2, methods: ["L'Hopital's Rule"],
    question: String.raw`Find \(\lim_{n\to0}\frac{\int_0^n(1+6x-e^x)\,dx}{n^2}\).`,
    choices: [String.raw`\(\frac52\)`, String.raw`\(3\)`, String.raw`\(5\)`, "DNE", "NOTA"], answer: "A",
    solution: String.raw`The integral and denominator both tend to zero, so apply L’Hôpital’s rule. By the fundamental theorem of calculus, differentiating the integral with respect to its upper bound gives \(1+6n-e^n\).

The new quotient \((1+6n-e^n)/(2n)\) still has the form \(0/0\). Applying L’Hôpital’s rule a second time gives \(\lim_{n\to0}(6-e^n)/2=(6-1)/2=5/2\).`,
  },
  {
    id: 11115, number: 992, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 13 },
    topic: "Function Analysis", difficulty: 3, methods: ["Critical Points"],
    question: String.raw`Find the sum of the \(x\)-coordinates of the critical points of \(y=\ln(x-2)-\frac{x^3}3+2x^2-2x\).`,
    choices: [String.raw`\(-6\)`, String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(8\)`, "NOTA"], answer: "E",
    solution: String.raw`The logarithm restricts the domain to \(x>2\). On this domain \(y'=1/(x-2)-x^2+4x-2\). Set \(u=x-2>0\) to rewrite \(y'=0\) as \(1/u-u^2+2=0\), or \(u^3-2u-1=0\).

Factor as \((u+1)(u^2-u-1)=0\). Only \(u=(1+\sqrt5)/2\) is positive. Thus the sole critical point has \(x=2+u=(5+\sqrt5)/2\), which is absent from A through D. Choose NOTA.`,
  },
  {
    id: 11116, number: 993, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 14 },
    topic: "Fundamental Theorem of Calculus", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`Determine \(\frac{d}{dx}\left(\int_0^{x^2}\frac1{\sqrt{2+\cot^2t}}\,dt\right)\) at \(x=\frac{\sqrt\pi}2\).`,
    choices: [String.raw`\(\sqrt{\frac\pi2}\)`, String.raw`\(\sqrt{\frac\pi3}\)`, String.raw`\(\sqrt{\frac12}\)`, String.raw`\(\sqrt{\frac13}\)`, "NOTA"], answer: "B",
    solution: String.raw`The integrand has limit zero at the lower endpoint. By the fundamental theorem of calculus and the chain rule, the derivative is \(2x/\sqrt{2+\cot^2(x^2)}\).

At \(x=\sqrt\pi/2\) we have \(x^2=\pi/4\), so \(\cot(x^2)=1\) and \(2x=\sqrt\pi\). Substitution gives \(\sqrt\pi/\sqrt3=\sqrt{\pi/3}\).`,
  },
  {
    id: 11117, number: 994, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 15 },
    topic: "Derivatives", difficulty: 2, methods: ["Binomial Theorem"],
    question: String.raw`Let \(y=(x+1)^2(x+2)(x+3)^3\). Compute \(\frac{d^2y}{dx^2}\) at \(x=0\).`,
    choices: [String.raw`\(182\)`, String.raw`\(261\)`, String.raw`\(364\)`, String.raw`\(522\)`, "NOTA"], answer: "D",
    solution: String.raw`Since we evaluate the second derivative at \(0\), only the term of degree two contributes. Expand the first two factors to get \(x^3+4x^2+5x+2\) and the last to get \(x^3+9x^2+27x+27\).

The coefficient of \(x^2\) in the product is \(4\cdot27+5\cdot27+2\cdot9=261\). Differentiating \(261x^2\) twice yields \(2\cdot261=522\).`,
  },
  {
    id: 11118, number: 995, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 16 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`Klee and Jean lie at the same point on the circumference of a circle of radius \(25\). Klee then begins running counterclockwise along the circumference at a rate of \(10\) units per second, while Jean remains at her initial location. Find the rate, in units per second, at which the straight-line distance between Jean and Klee is changing when they are \(14\) units apart for the first time.`,
    choices: [String.raw`\(\frac{14}5\)`, String.raw`\(\frac{28}5\)`, String.raw`\(\frac{48}5\)`, String.raw`\(\frac{96}5\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(\theta\) be the central angle swept out by Klee. Her angular velocity is \(\theta'=10/25=2/5\) radians per second. Bisect the isosceles triangle formed by the radii to see that the chord length is \(d=50\sin(\theta/2)\).

Differentiate to obtain \(d'=25\theta'\cos(\theta/2)\). The first time \(d=14\), \(\sin(\theta/2)=7/25\) and the cosine is positive, so \(\cos(\theta/2)=24/25\). Thus \(d'=25(2/5)(24/25)=48/5\).`,
  },
  {
    id: 11119, number: 996, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 17 },
    topic: "Limits", difficulty: 2, methods: ["Absolute Value"],
    question: String.raw`Yae Miko uses the epsilon-delta definition of a limit to prove that \(\lim_{n\to2}(n^2-1)=3\). If she chooses \(\delta=0.1\) for some value \(\varepsilon\), what is the smallest possible value of \(\varepsilon\)?`,
    choices: [String.raw`\(0.39\)`, String.raw`\(0.41\)`, String.raw`\(0.76\)`, String.raw`\(0.84\)`, "NOTA"], answer: "B",
    solution: String.raw`We require \(0<|n-2|<0.1\) to imply \(|n^2-4|<\varepsilon\). On \(1.9<n<2.1\), the function \(n^2-4\) is increasing. Its values at the two excluded endpoints would be \(-0.39\) and \(0.41\).

Therefore the absolute error is strictly less than \(0.41\) but can come arbitrarily close to it from below as \(n\to2.1^-\). The smallest working \(\varepsilon\) is \(0.41\).`,
  },
  {
    id: 11120, number: 997, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 18 },
    topic: "Derivatives", difficulty: 3, methods: ["Tangency"],
    question: String.raw`Let \(\ell\) be the unique line tangent to both \(y=x^2+2x-6\) and \(y=x^2-2x+6\). Find the \(x\)-intercept of \(\ell\).`,
    choices: [String.raw`\(\frac53\)`, String.raw`\(\frac{11}5\)`, String.raw`\(-1\)`, String.raw`\(-10\)`, "NOTA"], answer: "A",
    solution: String.raw`Let the points of tangency have \(x\)-coordinates \(a\) and \(b\), respectively. Using the derivatives for the slopes, the tangent lines are \(y=(2a+2)x-a^2-6\) and \(y=(2b-2)x-b^2+6\).

Equal slopes give \(b-a=2\), and equal intercepts give \(b^2-a^2=12\). Thus \((b-a)(b+a)=12\) implies \(b+a=6\). Solving gives \(a=2,b=4\). The common line is \(y=6x-10\), so its \(x\)-intercept is \(10/6=5/3\).`,
  },
  {
    id: 11121, number: 998, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 19 },
    topic: "Limits", difficulty: 2, methods: ["Binomial Theorem"],
    question: String.raw`Determine the value of \(\lim_{t\to0}\frac{2\sqrt{1-t}-2+t}{t^2}\).`,
    choices: [String.raw`\(-\frac12\)`, String.raw`\(-\frac14\)`, String.raw`\(-\frac18\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`By the binomial expansion, \((1-t)^{1/2}=1-\frac12t+\frac{(1/2)(-1/2)}{2!}t^2+O(t^3)=1-\frac12t-\frac18t^2+O(t^3)\).

Multiply by \(2\) and subtract \(2-t\). The constant and linear terms cancel, leaving \(-t^2/4+O(t^3)\). After division by \(t^2\) we get \(-1/4+O(t)\), which tends to \(-1/4\).`,
  },
  {
    id: 11122, number: 999, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 20 },
    topic: "Differential Equations", difficulty: 4, methods: ["Product Rule"],
    question: String.raw`Determine the value of \(f(\pi)\), given that \(y=f(x)\) satisfies \((y-y'')\cos x+2y'\sin x=0\) wherever \(\cos x\ne0\), \(f(0)=-2\), and \(f'(0)=-1\). Assume that the product \(f(x)\cos x\) extends to a twice continuously differentiable function across \(x=\pi/2\).`,
    choices: [String.raw`\(2\)`, String.raw`\(-\pi-2\)`, String.raw`\(\pi-2\)`, String.raw`\(\pi+2\)`, "NOTA"], answer: "D",
    solution: String.raw`Write \(g(x)=f(x)\cos x\). The product rule gives \(g'=f'\cos x-f\sin x\) and \(g''=(f''-f)\cos x-2f'\sin x\). The equation says \(g''=0\), and the extension condition ensures this remains true across \(\pi/2\).

Thus \(g\) is linear. The initial values give \(g(0)=-2\) and \(g'(0)=-1\), so \(g(x)=-x-2\). Since \(\cos\pi=-1\), \(f(\pi)=(-\pi-2)/(-1)=\pi+2\). Only the product extends through \(\pi/2\), where \(f\) itself has a pole.`,
  },
  {
    id: 11123, number: 1000, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 21 },
    topic: "Derivatives", difficulty: 2, methods: ["Logarithmic Differentiation"],
    question: String.raw`Let \(y=(x+3)^2(x+1)^4\sqrt x\). Compute \(\frac{dy}{dx}\) at \(x=1\).`,
    choices: [String.raw`\(512\)`, String.raw`\(704\)`, String.raw`\(768\)`, String.raw`\(1280\)`, "NOTA"], answer: "C",
    solution: String.raw`Near \(x=1\) all factors are positive. Taking natural logs gives \(\ln y=2\ln(x+3)+4\ln(x+1)+\frac12\ln x\). Differentiate to get \(y'/y=2/(x+3)+4/(x+1)+1/(2x)\).

At \(x=1\) this equals \(1/2+2+1/2=3\). Since \(y(1)=4^2\cdot2^4\cdot1=256\), we obtain \(y'(1)=3\cdot256=768\).`,
  },
  {
    id: 11124, number: 1001, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 22 },
    topic: "Derivatives", difficulty: 3, methods: ["Trigonometric Identities", "Product Rule"],
    question: String.raw`Given that \(f(x)=\frac{\tan^2(3x)-\tan^2 x}{1-(\tan x\tan(3x))^2}\), compute \(f'(\frac\pi{12})\).`,
    choices: [String.raw`\(\frac{8\sqrt3}3\)`, String.raw`\(\frac{16\sqrt3}3\)`, String.raw`\(\frac{20\sqrt3}3\)`, String.raw`\(8\sqrt3\)`, "NOTA"], answer: "D",
    solution: String.raw`Factor both differences of squares. Pair \(\tan3x+\tan x\) with \(1-\tan3x\tan x\) and \(\tan3x-\tan x\) with \(1+\tan3x\tan x\). By the tangent addition and subtraction formulas, \(f(x)=\tan4x\tan2x\).

The derivative is \(4\sec^2(4x)\tan2x+2\tan4x\sec^2(2x)\). At \(x=\pi/12\) the angles are \(\pi/3\) and \(\pi/6\), giving \(4(4)(\sqrt3/3)+2\sqrt3(4/3)=8\sqrt3\).`,
  },
  {
    id: 11125, number: 1002, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 23 },
    topic: "Derivatives", difficulty: 2, methods: ["Chain Rule"],
    question: String.raw`Find a possible \(f(x)\) on \(0<x<\pi/2\), given that \(f(x)\) satisfies \(\frac{d(\tan x)}{df}=\sec^2x\tan x\).`,
    choices: [String.raw`\(\ln(\sin x)\)`, String.raw`\(\ln(\cos x)\)`, String.raw`\(\ln(\sec x)\)`, String.raw`\(\ln(\csc x)\)`, "NOTA"], answer: "A",
    solution: String.raw`The chain rule gives \(\frac{d(\tan x)}{dx}=\frac{d(\tan x)}{df}\frac{df}{dx}\). Substitute the given derivative to obtain \(\sec^2x=\sec^2x\tan x\,f'(x)\).

Cancel \(\sec^2x\) and divide by \(\tan x\) to get \(f'(x)=\cot x=\cos x/\sin x\). Integrating with \(u=\sin x\) yields \(f(x)=\ln(\sin x)+C\) on this interval. Taking \(C=0\) gives A.`,
  },
  {
    id: 11126, number: 1003, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 24 },
    topic: "Power Series", difficulty: 3, methods: ["Binomial Theorem", "Product Rule"],
    question: String.raw`Using the binomial theorem, we can derive that \(\sum_{n=0}^\infty\binom{2n}n x^n=\frac1{\sqrt{1-4x}}\) for \(x\in[-\frac14,\frac14)\). Find \(\sum_{n=0}^\infty(n+1)\binom{2n}n(\frac29)^n\).`,
    choices: [String.raw`\(7\)`, String.raw`\(9\)`, String.raw`\(12\)`, String.raw`\(15\)`, "NOTA"], answer: "D",
    solution: String.raw`To create the factor \(n+1\), multiply the given power series by \(x\) and differentiate term by term. This is valid inside the radius of convergence since \(2/9<1/4\). The new terms are \((n+1)\binom{2n}n x^n\).

The derivative of \(x(1-4x)^{-1/2}\) is \((1-4x)^{-1/2}+2x(1-4x)^{-3/2}\). At \(x=2/9\), \(1-4x=1/9\), so the sum is \(3+(4/9)27=15\).`,
  },
  {
    id: 11127, number: 1004, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 25 },
    topic: "Riemann Sums", difficulty: 3, methods: ["Product Rule", "Double-Angle Identity"],
    question: String.raw`Compute \(\lim_{n\to\infty}\sum_{k=1}^n\Bigl(\frac\pi{4n}\cos^2(\frac{k\pi}{4n})-\frac{\pi^2 k}{16n^2}\sin(\frac{k\pi}{2n})\Bigr)\).`,
    choices: [String.raw`\(\frac\pi{4\sqrt2}\)`, String.raw`\(-\frac\pi{4\sqrt2}\)`, String.raw`\(\frac\pi8\)`, String.raw`\(-\frac\pi8\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(\Delta\theta=\pi/(4n)\) and \(\theta_k=k\Delta\theta\). The summand is \((\cos^2\theta_k-\theta_k\sin(2\theta_k))\Delta\theta\). This is a right-endpoint Riemann sum for \(\int_0^{\pi/4}(\cos^2\theta-\theta\sin2\theta)\,d\theta\).

By the product rule, \((\theta\cos^2\theta)'=\cos^2\theta-2\theta\sin\theta\cos\theta\), which is exactly the integrand. The result is \([\theta\cos^2\theta]_0^{\pi/4}=(\pi/4)(1/2)=\pi/8\).`,
  },
  {
    id: 11128, number: 1005, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 26 },
    topic: "Power Series", difficulty: 3, methods: ["Recursion"],
    question: String.raw`For the differential equation \(y''-xy'-y=0\), the series \(y=\sum_{n=0}^\infty a_nx^n\) is a solution. If \(a_0=1\) and \(a_1=3\), compute \(a_6\).`,
    choices: [String.raw`\(\frac1{48}\)`, String.raw`\(\frac1{24}\)`, String.raw`\(\frac1{16}\)`, String.raw`\(\frac18\)`, "NOTA"], answer: "A",
    solution: String.raw`In \(y''\) the coefficient of \(x^n\) is \((n+2)(n+1)a_{n+2}\). In \(xy'\) it is \(na_n\), and in \(y\) it is \(a_n\). The equation forces \((n+2)(n+1)a_{n+2}=(n+1)a_n\) for every \(n\ge0\).

Cancel \(n+1\) to get \(a_{n+2}=a_n/(n+2)\). Starting from \(a_0=1\) gives \(a_2=1/2\), \(a_4=1/8\) and \(a_6=1/48\). The odd coefficients never enter this calculation.`,
  },
  {
    id: 11129, number: 1006, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 27 },
    topic: "Limits", difficulty: 3, methods: ["Taylor's Theorem", "Exponential Limits"],
    question: String.raw`Compute the value of \(\lim_{n\to\infty}\left(\sqrt n\tan(\frac1{\sqrt n})\right)^n\).`,
    choices: [String.raw`\(1\)`, String.raw`\(e^{1/3}\)`, String.raw`\(e^{-1/3}\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`Use the Maclaurin expansion \(\tan u=u+u^3/3+O(u^5)\). Substituting \(u=1/\sqrt n\) and multiplying by \(\sqrt n\) gives the base \(1+1/(3n)+O(n^{-2})\).

Take the natural logarithm of the full expression. Since \(\ln(1+v)=v+O(v^2)\) near zero, the logarithm is \(n(1/(3n)+O(n^{-2}))=1/3+O(1/n)\). Exponentiating the limiting value gives \(e^{1/3}\).`,
  },
  {
    id: 11130, number: 1007, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 28 },
    topic: "Rate of Change", difficulty: 5, methods: ["Related Rates"],
    question: String.raw`Regular hexagon \(KEQING\) has side length \(4\). Point \(A\) starts traversing line segment \(EI\), initially coinciding with point \(E\) and moving toward point \(I\). If point \(A\) is travelling at a rate of \(13\) units per second, then the rate, in radians per second, at which \(\angle GAN\) is changing when \(EA=\sqrt3\) can be represented as \(\frac YU\) for relatively prime positive integers \(Y\) and \(U\). Find \(Y+U\).`,
    choices: [String.raw`\(77\)`, String.raw`\(181\)`, String.raw`\(505\)`, String.raw`\(594\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(x=EA\) and drop the perpendicular from \(G\) to the extension of \(KE\) at \(X\). The \(30^\circ\)–\(60^\circ\)–\(90^\circ\) triangle \(XKG\) gives \(XK=2\), \(XG=2\sqrt3\). Thus \(XE=6\) and \(EI=4\sqrt3\).

Near \(x=\sqrt3\), let \(\alpha,\beta\) be the angles that \(AG,AN\) make below the leftward horizontal through \(A\). Then \(\angle GAN=\beta-\alpha\), with \(\tan\alpha=(2\sqrt3-x)/6\) and \(\tan\beta=(4\sqrt3-x)/4\).

Since \(x'=13\), differentiating the arctangents at \(x=\sqrt3\) gives \(\alpha'=-13\cdot6/(36+3)=-2\) and \(\beta'=-13\cdot4/(16+27)=-52/43\). The requested rate is \(-52/43+2=34/43\), so \(Y+U=34+43=77\).
[[solution-diagram:mu-states26-m5-28]]`,
  },
  {
    id: 11131, number: 1008, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 29 },
    topic: "Derivatives", difficulty: 3, methods: ["Power Series", "Geometric Series"],
    question: String.raw`Determine \(\frac{d^5}{dx^5}\left(\frac{x^2-2x+1}{x^3-9x^2+27x-26}\right)\) at \(x=3\).`,
    choices: [String.raw`\(480\)`, String.raw`\(120\)`, String.raw`\(-120\)`, String.raw`\(-480\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(u=x-3\). The denominator becomes \(1+u^3\) and the numerator is \((u+2)^2=u^2+4u+4\). Near \(u=0\) the geometric expansion gives \(1/(1+u^3)=1-u^3+u^6-\cdots\).

The only way to obtain \(u^5\) in the product is \(u^2(-u^3)\), so its coefficient is \(-1\). The fifth derivative at \(x=3\) is \(5!\) times that coefficient, giving \(-120\).`,
  },
  {
    id: 11132, number: 1009, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 30 },
    topic: "Continuity", difficulty: 3, methods: ["Mean Value Theorem"],
    question: String.raw`How many of the following statements are true?

I. There exists a function that is continuous everywhere but differentiable nowhere.

II. There exists a function that is continuous at only a finite number of points.

III. There exists a function which is continuous nowhere.

IV. For an everywhere-differentiable function \(f(x)\) on an interval \([a,b]\) with \(a<b\), it is possible for there to be more than one value of \(c\in(a,b)\) such that \(f'(c)=\frac{f(b)-f(a)}{b-a}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`], answer: "E",
    solution: String.raw`I is true by the classical Weierstrass example of a continuous nowhere-differentiable function. For III, take \(D(x)=1\) for rational \(x\) and \(0\) otherwise. Every interval contains both kinds of numbers, so \(D\) is discontinuous everywhere.

For II, \(xD(x)\) is continuous at zero by \(|xD(x)|\le|x|\), and nowhere else because the two limiting values at any nonzero \(a\) are \(a\) and \(0\). For IV, take \(f(x)=x\). Every interior point has derivative \(1\), the common secant slope. Thus all four statements are true.`,
  },
];
