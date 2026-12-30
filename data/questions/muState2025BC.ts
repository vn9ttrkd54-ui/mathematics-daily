import type { Question } from "@/types/question";

export const muState2025BCQuestions: Question[] = [
  {
    id: 11224, number: 1101, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 1 },
    topic: "Limits", difficulty: 1, methods: ["Logarithms", "L'Hopital's Rule"],
    question: String.raw`Evaluate \(\lim_{x\to1}x^{\frac1{x-1}}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\ln(2)\)`, String.raw`\(e\)`, "DNE", "NOTA"], answer: "C",
    solution: String.raw`Near \(1\) the base is positive, so write the power as \(\exp(\ln(x)/(x-1))\). Its exponent has the indeterminate form \(0/0\). By L’Hôpital’s rule, \(\lim_{x\to1}\frac{\ln x}{x-1}=\lim_{x\to1}\frac{1/x}1=1\). Continuity of the exponential now gives \(e^1=e\).`,
  },
  {
    id: 11225, number: 1102, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 2 },
    topic: "Limits", difficulty: 1, methods: ["L'Hopital's Rule"],
    question: String.raw`Evaluate \(\lim_{x\to0}\frac{e^x-x-\cos(x)}{\sin(x)-\ln(1+x)}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "DNE", "NOTA"], answer: "C",
    solution: String.raw`Both numerator and denominator vanish at \(x=0\). L’Hôpital’s rule gives \(\lim_{x\to0}\frac{e^x-1+\sin x}{\cos x-1/(1+x)}\). This still has the form \(0/0\).

Apply the rule a second time to get \(\lim_{x\to0}\frac{e^x+\cos x}{-\sin x+1/(1+x)^2}\). Now the denominator approaches \(1\), so the limit is \((1+1)/(0+1)=2\).`,
  },
  {
    id: 11226, number: 1103, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 3 },
    topic: "Improper Integrals", difficulty: 2, methods: ["Trigonometric Substitution"],
    question: String.raw`Evaluate \(\int_1^2\frac1{x^2\sqrt{4-x^2}}\,dx\).`,
    choices: [String.raw`\(\frac{\sqrt3}4\)`, String.raw`\(\frac{\sqrt3}{12}\)`, String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(\frac{\sqrt3}8\)`, "NOTA"], answer: "A",
    solution: String.raw`Use \(x=2\sin u\). Then \(dx=2\cos u\,du\) and \(\sqrt{4-x^2}=2\cos u\) for \(\pi/6\le u\le\pi/2\). Since the original denominator vanishes at \(2\), first take the upper bound below \(\pi/2\).

Cancel the cosine factors to get \(\frac14\lim_{b\to(\pi/2)^-}\int_{\pi/6}^b\csc^2 u\,du\). The antiderivative is \(-\cot u\), so this equals \(\frac14(\cot(\pi/6)-0)=\sqrt3/4\).`,
  },
  {
    id: 11227, number: 1104, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 4 },
    topic: "Power Series", difficulty: 2, methods: ["Taylor Series", "Logarithms"],
    question: String.raw`Which of the following functions is equal to the sum below where it converges for an arbitrary constant \(a>0\)? \(\ln(a)+\sum_{n=1}^\infty(-1)^{n+1}\frac{(x-a)^n}{na^n}\).`,
    choices: [String.raw`\(\ln(a+x)\)`, String.raw`\(\ln(ax)\)`, String.raw`\(\ln(x-a)\)`, String.raw`\(\ln(x)\)`, "NOTA"], answer: "D",
    solution: String.raw`Recall \(\ln(1+u)=\sum_{n=1}^\infty(-1)^{n+1}u^n/n\) for \(-1<u\le1\). Here \(u=(x-a)/a\) since \(u^n=(x-a)^n/a^n\). Thus \(1+u=x/a\).

The series converges for \(0<x\le2a\), including the alternating harmonic endpoint. On that interval the expression becomes \(\ln a+\ln(x/a)=\ln x\).`,
  },
  {
    id: 11228, number: 1105, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 5 },
    topic: "Function Analysis", difficulty: 2, methods: ["Quotient Rule", "First Derivative Test"],
    question: String.raw`Find the range of the function below. \(f(x)=\frac{e^x-1}{3+e^{2x}}\).`,
    choices: [String.raw`\([-\frac13,\frac16]\)`, String.raw`\((-\frac13,\frac16]\)`, String.raw`\((-\frac13,1)\)`, String.raw`\([-\frac12,\frac16]\)`, "NOTA"], answer: "B",
    solution: String.raw`The denominator is positive, so \(f\) is continuous everywhere. The quotient rule gives \(f'(x)=\frac{e^x(3+e^{2x})-2e^{2x}(e^x-1)}{(3+e^{2x})^2}=\frac{-e^x(e^x-3)(e^x+1)}{(3+e^{2x})^2}\).

The derivative is positive before \(x=\ln3\) and negative after it. The maximum is \(f(\ln3)=(3-1)/(3+9)=1/6\). As \(x\to-\infty\) the function approaches \(-1/3\), and as \(x\to\infty\) it approaches \(0\). The lower endpoint is never attained, so the range is \((-1/3,1/6]\).`,
  },
  {
    id: 11229, number: 1106, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 6 },
    topic: "Volumes of Revolution", difficulty: 3, methods: ["Pappus's Theorem", "Cross Sections"],
    question: String.raw`A solid is formed by revolving the disk \((x-3)^2+(y-4)^2\le1\) around the line \(y=mx\) for some constant \(m\). If the maximum and minimum values of the volume of this solid are \(A\) and \(B\) respectively, what is \(\frac AB\)?`,
    choices: [String.raw`\(10\pi\)`, String.raw`\(\frac{15\pi}2\)`, String.raw`\(10\)`, String.raw`\(15\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(d\) be the distance from the center \((3,4)\) to the axis of rotation. The smallest possible \(d\) is \(0\) when \(m=4/3\). The largest is the center’s distance from the origin, \(5\), attained when the line is perpendicular to \((3,4)\), at \(m=-3/4\).

To see that volume increases with \(d\), take a slice perpendicular to the axis with half-chord length \(s\). Its rotation gives area \(\pi(d+s)^2\) if \(d\le s\) and \(\pi((d+s)^2-(d-s)^2)=4\pi ds\) otherwise. Both expressions increase with \(d\) and agree at \(d=s\).

At \(d=0\) the solid is a unit ball, so \(B=4\pi/3\). At \(d=5\) the axis misses the disk. By Pappus’s theorem \(A=(2\pi\cdot5)\pi=10\pi^2\). Thus \(A/B=15\pi/2\).`,
  },
  {
    id: 11230, number: 1107, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 7 },
    topic: "Derivatives", difficulty: 3, methods: ["Taylor Series", "Trigonometric Identities"],
    question: String.raw`Evaluate \(\left.\frac{d^{2025}}{dx^{2025}}[\sin(1+x^3)]\right\rvert_{x=0}\).`,
    choices: [String.raw`\(\frac{2025!}{675!}\sin(1)\)`, String.raw`\(\frac{2025!}{675!}\cos(1)\)`, String.raw`\(-\frac{2025!}{675!}\cos(1)\)`, String.raw`\(-\frac{2025!}{675!}\sin(1)\)`, "NOTA"], answer: "C",
    solution: String.raw`The addition formula gives \(f(x)=\sin(1)\cos(x^3)+\cos(1)\sin(x^3)\). We want the coefficient of \(x^{2025}=(x^3)^{675}\). The cosine series has only even powers of its argument, so this term comes entirely from \(\cos(1)\sin(x^3)\).

In the sine series \(2n+1=675\) gives \(n=337\), so the coefficient is \((-1)^{337}\cos(1)/675!=-\cos(1)/675!\). Since it also equals \(f^{(2025)}(0)/2025!\), the derivative is \(-\frac{2025!}{675!}\cos(1)\).`,
  },
  {
    id: 11231, number: 1108, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 8 },
    topic: "Parametric", difficulty: 1, methods: ["Pythagorean Theorem"],
    question: String.raw`Grogu is searching for blue macarons in the \(xy\)-plane. His position at time \(t\) seconds (\(t\) may be negative) is given by \(\vec r(t)=\langle3t-t^3,t-t^2\rangle\). Compute Grogu’s speed in units per second at time \(t=3\).`,
    choices: [String.raw`\(25\)`, String.raw`\(24\)`, String.raw`\(6\sqrt{10}\)`, String.raw`\(\sqrt{601}\)`, "NOTA"], answer: "D",
    solution: String.raw`Speed is the magnitude of velocity. Differentiate each component of the position to obtain \(\vec r'(t)=\langle3-3t^2,1-2t\rangle\). At \(t=3\) this is \(\langle3-27,1-6\rangle=\langle-24,-5\rangle\). Its magnitude is \(\sqrt{(-24)^2+(-5)^2}=\sqrt{576+25}=\sqrt{601}\) units per second.`,
  },
  {
    id: 11232, number: 1109, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 9 },
    topic: "Parametric", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`Grogu is searching for blue macarons in the \(xy\)-plane. His position at time \(t\) seconds (\(t\) may be negative) is given by \(\vec r(t)=\langle3t-t^3,t-t^2\rangle\). Grogu visits the point \((A,B)\) twice. What is \(A+B\)?`,
    choices: [String.raw`\(-4\)`, String.raw`\(-2\)`, String.raw`\(0\)`, String.raw`\(2\)`, "NOTA"], answer: "A",
    solution: String.raw`Complete the square to write \(y(t)=1/4-(t-1/2)^2\). Two distinct times with the same \(y\) must be \(t=1/2+c\) and \(t=1/2-c\) for some \(c>0\).

Equate the horizontal positions. Their difference is \(6c-((1/2+c)^3-(1/2-c)^3)=9c/2-2c^3\). Setting this equal to zero and dividing by \(2c\) gives \(c^2=9/4\), hence \(c=3/2\).

The times are \(2\) and \(-1\). Substituting either gives \((A,B)=(-2,-2)\), so \(A+B=-4\).`,
  },
  {
    id: 11233, number: 1110, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 10 },
    topic: "Parametric", difficulty: 2, methods: ["Integration"],
    question: String.raw`Grogu is searching for blue macarons in the \(xy\)-plane. His position at time \(t\) seconds (\(t\) may be negative) is given by \(\vec r(t)=\langle3t-t^3,t-t^2\rangle\). Find the area of the first quadrant region bounded by Grogu’s path and the \(x\)-axis.`,
    choices: [String.raw`\(\frac{13}{20}\)`, String.raw`\(\frac7{20}\)`, String.raw`\(\frac12\)`, String.raw`\(\frac{13}{60}\)`, "NOTA"], answer: "B",
    solution: String.raw`Intersections with the \(x\)-axis occur when \(t-t^2=t(1-t)=0\), so the times are \(0\) and \(1\). Between them \(x,y\ge0\) and \(x'(t)=3-3t^2\ge0\), so the path traces the upper boundary from left to right.

Use \(dx=x'(t)\,dt\) to get \(A=\int_0^1(t-t^2)(3-3t^2)\,dt=\int_0^1(3t-3t^2-3t^3+3t^4)\,dt\). Thus \(A=[3t^2/2-t^3-3t^4/4+3t^5/5]_0^1=7/20\).`,
  },
  {
    id: 11234, number: 1111, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 11 },
    topic: "Limits", difficulty: 2, methods: ["Binomial Theorem", "Exponential Limits"],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\sum_{k=0}^n\frac{\binom nk}{n^k}\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(\pi\)`, String.raw`\(e\)`, "NOTA"], answer: "D",
    solution: String.raw`Rewrite each summand as \(\binom nk1^{n-k}(1/n)^k\). The binomial theorem then combines all \(n+1\) terms into \((1+1/n)^n\).

Taking the logarithm gives \(n\ln(1+1/n)\). With \(u=1/n\) this is \(\ln(1+u)/u\to1\) as \(u\to0^+\). Exponentiating yields \(e\).`,
  },
  {
    id: 11235, number: 1112, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 12 },
    topic: "Optimization", difficulty: 1, methods: ["Critical Points"],
    question: String.raw`The population \(P\) of Darshes at time \(t\) can be modeled by the differential equation below where \(P(0)=1\). \(\frac{dP}{dt}=5P(120-P)\). What is the population of Darshes equal to when it is growing the fastest?`,
    choices: [String.raw`\(24\)`, String.raw`\(48\)`, String.raw`\(60\)`, String.raw`\(\frac{\ln(119)}{600}\)`, "NOTA"], answer: "C",
    solution: String.raw`We want the largest growth rate, so maximize \(G(P)=5P(120-P)\) directly as a function of population. Its derivative is \(G'(P)=5(120-2P)\), which vanishes at \(P=60\).

The graph is a downward-opening parabola, so this gives the maximum. Starting at \(1\), the population increases through \(60\) on its way toward the carrying capacity of \(120\). The requested population is \(60\).`,
  },
  {
    id: 11236, number: 1113, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 13 },
    topic: "Polar", difficulty: 2, methods: ["Arc Length"],
    question: String.raw`Which of the following integrals evaluates to the surface area of the polar curve \(r=f(\theta)\) revolved around the \(x\)-axis for \(\alpha\le\theta\le\beta\)? Assume the smooth curve lies on or above the \(x\)-axis and traces the surface once.`,
    choices: [String.raw`\(2\pi\int_\alpha^\beta r\sin(\theta)\allowbreak\sqrt{r^2+(\frac{dr}{d\theta})^2}\allowbreak\,d\theta\)`, String.raw`\(2\pi\int_\alpha^\beta r\cos(\theta)\allowbreak\sqrt{r^2+(\frac{dr}{d\theta})^2}\allowbreak\,d\theta\)`, String.raw`\(2\pi\int_\alpha^\beta r\sin(\theta)\allowbreak\sqrt{1+(\frac{dr}{d\theta})^2}\allowbreak\,d\theta\)`, String.raw`\(2\pi\int_\alpha^\beta r\cos(\theta)\allowbreak\sqrt{1+(\frac{dr}{d\theta})^2}\allowbreak\,d\theta\)`, "NOTA"], answer: "A",
    solution: String.raw`The distance to the axis of rotation is \(y=r\sin\theta\). A short piece of curve of length \(ds\) sweeps out area \(2\pi y\,ds\).

Write \(x=r\cos\theta\) and \(y=r\sin\theta\). Then \(x'=r'\cos\theta-r\sin\theta\) and \(y'=r'\sin\theta+r\cos\theta\). Squaring and adding cancels the cross terms, giving \(ds=\sqrt{r^2+(r')^2}\,d\theta\). Thus the surface area is \(2\pi\int_\alpha^\beta r\sin\theta\sqrt{r^2+(dr/d\theta)^2}\,d\theta\).`,
  },
  {
    id: 11237, number: 1114, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 14 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Integration by Parts"],
    question: String.raw`It is well known that applying integration by parts to the Gamma function \(\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}\,dt\) yields the identity \(\Gamma(x+1)=x\Gamma(x)\) for all \(x>0\). Using a similar approach on the function \(L(x)=\int_{-\infty}^\infty(1+it)^{-x}e^{it}\,dt\) where \(i=\sqrt{-1}\), which of the following is equal to \(L(x+1)\) for all \(x>0\)?`,
    choices: [String.raw`\(\frac1{x+1}L(x)\)`, String.raw`\(\frac1xL(x)\)`, String.raw`\(\frac1{x^2}L(x)\)`, String.raw`\(-\frac1{x^2}L(x)\)`, "NOTA"], answer: "B",
    solution: String.raw`In \(L(x+1)\) choose \(u=e^{it}\) and \(dv=(1+it)^{-x-1}\,dt\). The chain rule gives \(du=ie^{it}\,dt\) and \(v=-(1+it)^{-x}/(ix)\). First integrate by parts over finite bounds.

The boundary term \(-e^{it}(1+it)^{-x}/(ix)\) has magnitude \((1+t^2)^{-x/2}/x\), which tends to zero at either end since \(x>0\). The remaining integral is \(-\int v\,du=\frac1x\int_{-\infty}^\infty e^{it}(1+it)^{-x}\,dt\). Thus \(L(x+1)=L(x)/x\). This passage to the limit is valid since the original \(L(x+1)\) integrand has magnitude \((1+t^2)^{-(x+1)/2}\), integrable at both tails.`,
  },
  {
    id: 11238, number: 1115, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 15 },
    topic: "Series", difficulty: 4, methods: ["Alternating Series Test", "Stirling's Approximation", "Limit Comparison Test"],
    question: String.raw`Which of the following best describes the convergence of the series below? It may be helpful to know that \(\lim_{n\to\infty}\sqrt{2\pi n}\left(\frac ne\right)^n/n!=1\). \(\sum_{n=1}^\infty(-1)^{n+1}\frac{(2n-1)!!}{(2n)!!}=\frac12-\frac{1\cdot3}{2\cdot4}+\frac{1\cdot3\cdot5}{2\cdot4\cdot6}-\cdots\).`,
    choices: ["Absolutely convergent", "Conditionally convergent", "Oscillating", String.raw`Divergent to \(\infty\) or \(-\infty\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(a_n=(2n-1)!!/(2n)!!\). The even factors multiply to \(2^nn!\), so the odd factors multiply to \((2n)!/(2^nn!)\). Hence \(a_n=(2n)!/(4^n(n!)^2)\).

The given form of Stirling’s approximation yields \(a_n\sim\frac{\sqrt{4\pi n}(2n/e)^{2n}}{4^n(2\pi n)(n/e)^{2n}}=\frac1{\sqrt{\pi n}}\). Thus \(a_n\to0\) but \(\sum a_n\) diverges by limit comparison with the \(p\)-series for \(p=1/2\).

For the signed series, check monotonicity directly. Since \(a_{n+1}/a_n=(2n+1)/(2n+2)<1\), the terms decrease in magnitude to zero. The alternating series test gives convergence, so the convergence is conditional.`,
  },
  {
    id: 11239, number: 1116, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 16 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Changing the Order of Integration", "U-Substitution"],
    question: String.raw`Evaluate \(\int_0^1\int_y^{\sqrt y}\frac yx e^{x^2}\,dx\,dy\).`,
    choices: [String.raw`\(\frac{e-2}4\)`, String.raw`\(\frac{e-1}2\)`, String.raw`\(\frac{e-1}4\)`, "Divergent", "NOTA"], answer: "A",
    solution: String.raw`The region \(0\le y\le1\), \(y\le x\le\sqrt y\) can also be written \(0\le x\le1\), \(x^2\le y\le x\). The integrand is bounded there away from its single undefined point at the origin since \(0\le y/x\le1\). Reverse the order to integrate in \(y\) first.

The result is \(\int_0^1\frac{e^{x^2}}x[y^2/2]_{x^2}^x\,dx=\frac12\int_0^1(x-x^3)e^{x^2}\,dx\). With \(u=x^2\), this is \(\frac14\int_0^1(1-u)e^u\,du\). Since \(((2-u)e^u)'=(1-u)e^u\), the value is \(\frac14[(2-u)e^u]_0^1=(e-2)/4\).`,
  },
  {
    id: 11240, number: 1117, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 17 },
    topic: "Limits", difficulty: 2, methods: [],
    question: String.raw`The multivariable limit \(\lim_{(x,y)\to(a,b)} f(x,y)\) exists and equals \(L\) if and only if \(f(x,y)\) approaches \(L\) as \((x,y)\) approaches \((a,b)\) along any path in the \(xy\)-plane. Evaluate \(\lim_{(x,y)\to(0,0)}\frac{x^2y}{x^4+y^2}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, "DNE", "NOTA"], answer: "D",
    solution: String.raw`First take the path \(y=0\). For \(x\ne0\) the fraction is \(0/x^4=0\), so this path gives limit \(0\).

Now choose \(y=x^2\) so that both terms in the denominator have the same size. Then \(\frac{x^2y}{x^4+y^2}=\frac{x^4}{x^4+x^4}=1/2\) for every \(x\ne0\). The two paths approach the same point with different limits, so the multivariable limit does not exist.`,
  },
  {
    id: 11241, number: 1118, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 18 },
    topic: "Differentiability", difficulty: 4, methods: ["Limit Definition of Derivatives"],
    question: String.raw`The multivariable limit \(\lim_{(x,y)\to(a,b)} f(x,y)\) exists and equals \(L\) if and only if \(f(x,y)\) approaches \(L\) as \((x,y)\) approaches \((a,b)\) along any path in the \(xy\)-plane. Applying the fact that \(f'(z_0)=\lim_{z\to z_0}\frac{f(z)-f(z_0)}{z-z_0}\) where \(z=x+iy\), how many of the following complex valued functions are differentiable for all values of \(z\) in the complex plane? I. \(\bar z\)   II. \(\lvert z\rvert^2\)   III. \(z^2\)   IV. \(\frac1z\)   V. \(e^z\)   VI. \(\arctan(z)\). (Hint. The derivatives of III–VI have the same algebraic expressions in terms of \(z\) as their real counterparts in terms of \(x\) where defined.)`,
    choices: [String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, "NOTA"], answer: "E",
    solution: String.raw`III and V have derivatives \(2z\) and \(e^z\) everywhere. IV is undefined at \(z=0\). VI cannot be differentiable everywhere since the derivative \(1/(1+z^2)\) has singularities at \(z=\pm i\).

For I the difference quotient for increment \(h\) is \(\bar h/h\). It equals \(1\) for real \(h\) and \(-1\) for purely imaginary \(h\). Thus the required limit fails.

For II it suffices to test one point, say \(z_0=1\). For a real increment \(t\), the quotient is \(((1+t)^2-1)/t=2+t\to2\). For an imaginary increment \(it\) it is \((1+t^2-1)/(it)=-it\to0\). Thus II also fails. Only \(2\) functions qualify, which is none of the listed numbers.`,
  },
  {
    id: 11242, number: 1119, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 19 },
    topic: "Differential Equations", difficulty: 4, methods: ["Separation of Variables", "Partial Fractions"],
    question: String.raw`Functions \(f(x)\) and \(g(x)\) are differentiable and satisfy the equation below for \(x,a,b>0\). \(\int_a^b f(x)g(x)\,dx=af(a)+bg(b)\). If \(f(1)=\frac12\), compute \(f(2)\).`,
    choices: [String.raw`\(\frac23\)`, String.raw`\(\frac14\)`, String.raw`\(\frac13\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(b=a\) to get \(0=a(f(a)+g(a))\). Since \(a>0\), \(g=-f\). Substitution gives \(-\int_a^b f(x)^2\,dx=af(a)-bf(b)\). Differentiate in \(b\) by the fundamental theorem of calculus to obtain \(-f(b)^2=-f(b)-bf'(b)\).

Writing \(y=f(x)\) gives \(xy'=y^2-y\). Separate variables using \(\frac1{y(y-1)}=\frac1{y-1}-\frac1y\). Integrating yields \(\ln\lvert(y-1)/y\rvert=\ln x+C\), so \((y-1)/y=Kx\).

Since \(y(1)=1/2\), \(K=-1\). Hence \(1-1/y=-x\), giving \(f(x)=1/(1+x)\). This solution stays strictly between \(0\) and \(1\) for \(x>0\), so the division is valid throughout. Thus \(f(2)=1/3\).`,
  },
  {
    id: 11243, number: 1120, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 20 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Inverse Functions", "U-Substitution"],
    question: String.raw`Evaluate \(\int_0^e xe^{-xe^{-xe^{\cdots}}}\,dx\).`,
    choices: [String.raw`\(\frac{e-1}2\)`, String.raw`\(\frac{e+1}2\)`, String.raw`\(e+1\)`, String.raw`\(e-1\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(y\) denote the nested expression. The tail is another copy of the same expression, so \(y=xe^{-y}\), or \(x=ye^y\). The function \(u\mapsto ue^u\) is strictly increasing for \(u\ge0\), with values \(0\) and \(e\) at \(u=0\) and \(1\).

To check convergence, write \(T(u)=xe^{-u}\). Then \(T(T(u))\) is increasing, with derivative \(xT(u)e^{-T(u)}\le x/e\le1\) since \(ve^{-v}\le1/e\) for \(v\ge0\). Equality is possible only at an isolated point, so \(T(T(u))-u\) is strictly decreasing and has just one zero, the fixed point \(y\). Starting from zero, the even iterates increase toward this fixed point and are bounded by it. The odd iterates therefore tend to \(T(y)=y\) as well.

Now substitute \(x=ue^u\), \(dx=(1+u)e^u\,du\). Since the integrand becomes \(u\), the integral is \(\int_0^1(u^2+u)e^u\,du=[(u^2-u+1)e^u]_0^1=e-1\).`,
  },
  {
    id: 11244, number: 1121, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 21 },
    topic: "Applications of Integration", difficulty: 5, methods: ["Trigonometric Substitution", "Integration by Parts"],
    question: String.raw`The line segment connecting the points \((\sin(\theta),\cos(\theta),\theta)\) and \((0,0,\theta)\) sweeps out a spiral ramp as \(\theta\) ranges from \(0\) to \(2\pi\). If the surface area of (the top side of) this ramp is equal to \(\pi(A\sqrt B+\ln(C+D\sqrt B))\) for integers \(A,B,C,D\) and square-free \(B\), what is \(A+B+C+D\)?`,
    choices: [String.raw`\(5\)`, String.raw`\(7\)`, String.raw`\(9\)`, String.raw`\(11\)`, "NOTA"], answer: "A",
    solution: String.raw`A point of the ramp is \((r\sin\theta,r\cos\theta,\theta)\) for \(0\le r\le1\). Increasing \(r\) by \(dr\) moves a distance \(dr\) along the segment. At fixed \(r\), turning through \(d\theta\) gives horizontal arc length \(r\,d\theta\) and vertical rise \(d\theta\). These combine to give length \(\sqrt{1+r^2}\,d\theta\) perpendicular to the segment.

The area element is thus \(\sqrt{1+r^2}\,dr\,d\theta\), giving total area \(2\pi\int_0^1\sqrt{1+r^2}\,dr\). Let \(r=\tan u\), so \(dr=\sec^2u\,du\). This gives \(2\pi I\) with \(I=\int_0^{\pi/4}\sec^3 u\,du\).

Integrate by parts, differentiating \(\sec u\) and integrating \(\sec^2 u\). Then \(I=[\sec u\tan u]_0^{\pi/4}-\int_0^{\pi/4}\sec u\tan^2u\,du\). Using \(\tan^2u=\sec^2u-1\) yields \(I=\sqrt2-I+[\ln(\sec u+\tan u)]_0^{\pi/4}\).

Thus the area is \(\pi(\sqrt2+\ln(1+\sqrt2))\), giving \(1+2+1+1=5\).`,
  },
  {
    id: 11245, number: 1122, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 22 },
    topic: "Rate of Change", difficulty: 5, methods: ["Tangency", "Pythagorean Theorem"],
    question: String.raw`Jack is running counterclockwise around a circular track of radius \(1\) meter at a rate of \(4\) meters per second. At time \(t=0\) seconds, Sai is at the center of the track and begins chasing Jack at \(2\) meters per second in a way such that she is always moving directly towards Jack. If \(d(t)\) denotes the distance in meters between Sai and Jack at time \(t\), compute \(\lim_{t\to\infty}d(t)\). (Hint. The limit exists.)`,
    choices: [String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(\frac12\)`, String.raw`\(\frac1{\sqrt3}\)`, String.raw`\(\frac1{\sqrt2}\)`, "NOTA"], answer: "A",
    solution: String.raw`In a steady chase Sai rotates at Jack’s angular speed of \(4\) radians per second. Her speed is \(2\), so the radius of her circle is \(2/4=1/2\). Since she moves toward Jack, the line from Sai to Jack is tangent to her circle. The center, Sai and Jack form a right triangle with hypotenuse \(1\) and one leg \(1/2\). Thus the limiting distance is \(\sqrt{1-(1/2)^2}=\sqrt3/2\).

To justify the steady chase using the hint, view the plane in coordinates rotating with Jack. Write Sai’s position as a complex number \(z\), so Jack is fixed at \(1\) and \(d=\lvert1-z\rvert\). Her pursuit velocity and the rotation of the axes give \(z'=2(1-z)/d-4iz\). If \(d\to0\), then \(z\to1\) but the imaginary part of \(z'\) is eventually less than \(-1\) since the pursuit term has magnitude \(2\). This is impossible.

Let \(L>0\) be the given limit and \(a=2/L\). Then \(z'+(a+4i)z=a+\epsilon(t)\), where \(\epsilon(t)=(2/d-a)(1-z)\to0\). Subtract the constant solution \(z_*=a/(a+4i)\) of the equation with zero error. If \(\lvert\epsilon\rvert\le\delta\) after time \(T\), integrating with factor \(e^{(a+4i)t}\) gives \(\lvert z(t)-z_*\rvert\le e^{-a(t-T)}\lvert z(T)-z_*\rvert+\delta/a\). Taking \(\delta\) arbitrarily small proves \(z\to z_*\), the steady position used above.`,
  },
  {
    id: 11246, number: 1123, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 23 },
    topic: "Probability", difficulty: 3, methods: ["Infinite Geometric Series", "Integration"],
    question: String.raw`Yusuf and Tiger have a coin with probability \(p\) of landing heads uniformly selected from the interval \((0,1)\). They take turns flipping the coin until someone wins by flipping heads. If Yusuf goes first, what is the probability that he wins?`,
    choices: [String.raw`\(\frac1{e-1}\)`, String.raw`\(\ln(2)\)`, String.raw`\(\frac{\pi^2}6-1\)`, String.raw`\(\frac23\)`, "NOTA"], answer: "B",
    solution: String.raw`Fix the coin’s probability \(p\) for the entire game. Yusuf wins on his first turn with probability \(p\). If both players flip tails, which happens with probability \((1-p)^2\), the game returns to its starting state.

Thus the chance of a Yusuf win is \(p+p(1-p)^2+p(1-p)^4+\cdots=\frac p{1-(1-p)^2}=\frac1{2-p}\). Since \(p\) was chosen uniformly, average this probability over \((0,1)\) to get \(\int_0^1\frac{dp}{2-p}=[-\ln(2-p)]_0^1=\ln2\).`,
  },
  {
    id: 11247, number: 1124, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 24 },
    topic: "Probability", difficulty: 5, methods: ["Infinite Geometric Series", "Integration by Parts"],
    question: String.raw`Yusuf and Tiger each have a coin with probabilities of landing heads \(p_Y\) and \(p_T\) independently and uniformly selected from the interval \((0,1)\). They take turns flipping their own coin until someone wins by flipping heads. If Yusuf goes first, what is the probability that he wins?`,
    choices: [String.raw`\(\frac1{e-1}\)`, String.raw`\(\ln(2)\)`, String.raw`\(\frac{\pi^2}6-1\)`, String.raw`\(\frac23\)`, "NOTA"], answer: "C",
    solution: String.raw`Fix \(p_Y=x\) and \(p_T=y\). Yusuf wins immediately with probability \(x\). With probability \((1-x)(1-y)\) both players flip tails and restart. Thus his win probability satisfies \(p=x+(1-x)(1-y)p\), giving \(p=x/(x+y-xy)\).

Average over the unit square. Integrating in \(y\) first gives \(\int_0^1\frac{x}{x+(1-x)y}\,dy=[\frac{x}{1-x}\ln(x+(1-x)y)]_0^1=-\frac{x\ln x}{1-x}\).

Expand \(x/(1-x)=\sum_{n=1}^\infty x^n\). All terms \(-x^n\ln x\) are nonnegative on \((0,1)\), so we may integrate term by term. By parts, \(\int_0^1-x^n\ln x\,dx=[-\frac{x^{n+1}\ln x}{n+1}]_0^1+\frac1{n+1}\int_0^1x^n\,dx=\frac1{(n+1)^2}\) since \(x^{n+1}\ln x\to0\) at zero.

The probability is \(\sum_{k=2}^\infty1/k^2\). Removing the first term from the Basel sum \(\sum_{k=1}^\infty1/k^2=\pi^2/6\) gives \(\pi^2/6-1\).`,
  },
  {
    id: 11248, number: 1125, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 25 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Complexifying the Integral"],
    question: String.raw`Evaluate \(\int_0^{2\pi}\sin(x)\allowbreak\cos(3x)\allowbreak\sin(4x)\allowbreak\cos(5x)\allowbreak\cos(7x)\,dx\).`,
    choices: [String.raw`\(0\)`, String.raw`\(-\frac\pi8\)`, String.raw`\(\frac{3\pi}{16}\)`, String.raw`\(\frac\pi{16}\)`, "NOTA"], answer: "B",
    solution: String.raw`Use \(\sin u=(e^{iu}-e^{-iu})/(2i)\) and \(\cos u=(e^{iu}+e^{-iu})/2\). The product has denominator \((2i)^2\cdot2^3=-32\). Each numerator term is a signed exponential \(e^{ikx}\) with \(k=\pm1\pm3\pm4\pm5\pm7\).

For every nonzero integer \(k\), \(\int_0^{2\pi}e^{ikx}\,dx=0\). To achieve \(k=0\), the positive and negative frequencies must each total \(10\). The only partition is \(1+4+5=3+7\), and either group can be positive.

The two sine factors have the same exponent sign in each surviving term. Their numerator signs multiply to \(+1\) both times, so the constant term is \(2/(-32)=-1/16\). Integration yields \(-2\pi/16=-\pi/8\).`,
  },
  {
    id: 11249, number: 1126, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 26 },
    topic: "Probability", difficulty: 4, methods: ["Geometric Probability", "Law of Cosines"],
    question: String.raw`Beginning at the origin of the \(xy\)-plane, Aaron turns towards a random direction (not necessarily parallel to either axis) and jumps forward \(1\) unit. He repeats this process twice more. Assume the directions are independent and uniform. Determine the probability that, after these \(3\) jumps, Aaron is within \(1\) unit of the origin.`,
    choices: [String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi8\)`, String.raw`\(\frac13\)`, String.raw`\(\frac14\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(r_j\) denote the distance from the origin after jump \(j\). For \(j=2,3\) let \(\theta_j\) be the smaller angle between the jump direction and the direction back to the origin. Each angle is uniform on \([0,\pi]\) regardless of previous jumps.

Since \(r_1=1\), the law of cosines gives \(r_2=\sqrt{2-2\cos\theta_2}=2\sin(\theta_2/2)\). Then \(r_3^2=1+r_2^2-2r_2\cos\theta_3\). Apart from the zero-probability case \(r_2=0\), the condition \(r_3<1\) is \(\cos\theta_3>r_2/2=\sin(\theta_2/2)\).

Cosine decreases on \([0,\pi]\), so \(\theta_3<(\pi-\theta_2)/2\). The favorable part of the angle square is a triangle of base \(\pi\) and height \(\pi/2\). Dividing its area by \(\pi^2\) gives \(1/4\). The boundary has probability zero.`,
  },
  {
    id: 11250, number: 1127, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 27 },
    topic: "Implicit Differentiation", difficulty: 3, methods: ["Product Rule"],
    question: String.raw`The radius of curvature of a curve in the \(xy\)-plane is defined as the radius of the circle tangent to the curve at a given point which best approximates the curve near that point. It is given by \(R=\frac{(1+(\frac{dy}{dx})^2)^{3/2}}{\lvert\frac{d^2y}{dx^2}\rvert}\). Compute the radius of curvature of the ellipse \(x^2-xy+y^2=1\) at the point \((1,1)\).`,
    choices: [String.raw`\(\frac{\sqrt2}6\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\frac{2\sqrt2}5\)`, String.raw`\(\frac{\sqrt2}3\)`, "NOTA"], answer: "D",
    solution: String.raw`Implicit differentiation gives \(2x-y-xy'+2yy'=0\), so \(y'=(y-2x)/(2y-x)\). At \((1,1)\) this is \(-1\).

Differentiate the first equation again, using the product rule on \(xy'\) and \(yy'\). We get \(2-2y'+2(y')^2+(2y-x)y''=0\). Substituting the point and slope gives \(2+2+2+y''=0\), or \(y''=-6\).

The radius is \(R=\frac{(1+(-1)^2)^{3/2}}{\lvert-6\rvert}=\frac{2\sqrt2}6=\frac{\sqrt2}3\).`,
  },
  {
    id: 11251, number: 1128, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 28 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Tangency", "Distance Formula"],
    question: String.raw`The radius of curvature of a curve in the \(xy\)-plane is defined as the radius of the circle tangent to the curve at a given point which best approximates the curve near that point. It is given by \(R=\frac{(1+(\frac{dy}{dx})^2)^{3/2}}{\lvert\frac{d^2y}{dx^2}\rvert}\). In terms of \(t\), find the center of the circle of curvature of radius \(R\) whose center is above the point of tangency and which is tangent to the graph of \(y=x^2\) at the point \((t,t^2)\).`,
    choices: [String.raw`\((2t+4t^3,\frac12+3t^2)\)`, String.raw`\((-4t^3,\frac12+3t^2)\)`, String.raw`\((2t+4t^3,\frac12+2t^2)\)`, String.raw`\((-4t^3,\frac12+t+2t^2)\)`, "NOTA"], answer: "B",
    solution: String.raw`At \(x=t\) the derivatives are \(y'=2t\) and \(y''=2\), so \(R=(1+4t^2)^{3/2}/2\). The tangent direction is \(\langle1,2t\rangle\). Since the parabola is concave up, choose the upward perpendicular direction \(\langle-2t,1\rangle\) toward the center.

Divide by the vector’s length \(\sqrt{1+4t^2}\) and multiply by \(R\). The displacement to the center is \(\frac{1+4t^2}2\langle-2t,1\rangle=\langle-t-4t^3,1/2+2t^2\rangle\). Adding this to \((t,t^2)\) gives \((-4t^3,1/2+3t^2)\).`,
  },
  {
    id: 11252, number: 1129, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 29 },
    topic: "Limits", difficulty: 5, methods: ["Taylor's Theorem", "Stirling's Approximation", "Gaussian Integral"],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\frac1{n!}\int_0^n x^n e^{-x}\,dx\). (Hint. Consider a second degree Taylor approximation of the function \(\ln(x)-x\).)`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac1e\)`, String.raw`\(1-\frac1e\)`, String.raw`\(1\)`, "NOTA"], answer: "E",
    solution: String.raw`Substitute \(x=nu\) to write the expression as \(\frac{n^{n+1}}{n!}\int_0^1e^{nf(u)}\,du\), where \(f(u)=\ln u-u\). Its maximum occurs at \(1\) since \(f'(u)=1/u-1\ge0\) on \((0,1]\). There \(f(1)=-1\), \(f'(1)=0\) and \(f''(1)=-1\).

Set \(t=\sqrt n(1-u)\) and factor out \(e^{-n}\). The expression becomes \(\frac{\sqrt n(n/e)^n}{n!}\int_0^{\sqrt n}e^{n(f(1-t/\sqrt n)+1)}\,dt\). By Taylor’s theorem the exponent tends to \(-t^2/2\) for each fixed \(t\).

To justify using this approximation inside the integral, observe \(f''(u)=-1/u^2\le-1\) on \((0,1]\). Taylor’s remainder therefore gives \(f(u)\le-1-(1-u)^2/2\). Extend the integrand by zero beyond \(\sqrt n\). It is bounded by the integrable function \(e^{-t^2/2}\), so dominated convergence gives the half-Gaussian integral \(\int_0^\infty e^{-t^2/2}\,dt=\sqrt{2\pi}/2\).

By Stirling’s approximation, \(n!\sim\sqrt{2\pi n}(n/e)^n\). The prefactor tends to \(1/\sqrt{2\pi}\), so the limit is \(1/2\), which is none of the listed answers.`,
  },
  {
    id: 11253, number: 1130, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus BC", questionNumber: 30 },
    topic: "Differential Equations", difficulty: 5, methods: ["Recursion", "Exponential Functions"],
    question: String.raw`Function \(f(x)\) satisfies the equations below for all non-integers \(x\). \(f(x)=f(x-1)+2f(x-2)\) and \(f'(x)=10f(x-1)+4f(x-2)\). If \(f(\frac13)=f(\frac23)=1\), compute \(f(\frac43)\).`,
    choices: [String.raw`\(\frac{2-e^2}{e^2+1}\)`, String.raw`\(\frac{e^3-2}{e^3+1}\)`, String.raw`\(\frac{e^2-2}{e^2+1}\)`, String.raw`\(\frac{2-e^3}{e^3+1}\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(x=n+t\) with \(n\) an integer and \(0<t<1\). Fixing \(t\), the sequence \(y_n=f(n+t)\) satisfies \(y_n=y_{n-1}+2y_{n-2}\). The characteristic equation \(r^2-r-2=(r-2)(r+1)=0\) gives \(f(n+t)=a(t)2^n+b(t)(-1)^n\). Both coefficients depend differentiably on \(t\) since they can be solved from \(f(t)\) and \(f(1+t)\).

Differentiate in \(t\) and compare with the second given equation. On the right, the \(2^n\) coefficient is \((10/2+4/4)a=6a\), while the \((-1)^n\) coefficient is \((-10+4)b=-6b\). Since the two sequences are independent, \(a'=6a\) and \(b'=-6b\). Thus \(a(t)=ce^{6t}\) and \(b(t)=de^{-6t}\).

Let \(U=ce^2\) and \(V=de^{-2}\). The values at \(1/3\) and \(2/3\) give \(U+V=1\) and \(e^2U+e^{-2}V=1\). Multiply the latter by \(e^2\) and subtract the former to get \((e^4-1)U=e^2-1\), hence \(U=1/(e^2+1)\) and \(V=e^2/(e^2+1)\).

Finally, \(4/3=1+1/3\), so \(f(4/3)=2U-V=(2-e^2)/(e^2+1)\).`,
  },
];
