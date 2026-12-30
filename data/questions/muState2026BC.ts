import type { Question } from "@/types/question";

export const muState2026BCQuestions: Question[] = [
  {
    id: 11043, number: 920, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 1 },
    topic: "Limits", difficulty: 1, methods: ["Squeeze Theorem"],
    question: String.raw`Grogu has been taken to the Jedi Temple to train under Luke Skywalker! Before he masters the Force, Grogu must master BC Calculus. Help him get started by evaluating \(\lim_{x\to\infty}\frac{\sin x}x\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(-1\)`, "DNE", "NOTA"], answer: "A",
    solution: String.raw`Since \(-1\le\sin x\le1\), dividing by the positive number \(x\) gives \(-1/x\le(\sin x)/x\le1/x\) for every \(x>0\). As \(x\to\infty\), both outer expressions tend to zero. By the squeeze theorem the middle expression also tends to \(0\), even though \(\sin x\) itself never settles down.`,
  },
  {
    id: 11044, number: 921, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 2 },
    topic: "Power Series", difficulty: 2, methods: [],
    question: String.raw`Find the coefficient of \(x^{2026}\) in the Maclaurin series of \(x^2\cos(x^2)\).`,
    choices: [String.raw`\(-\frac1{506!}\)`, String.raw`\(\frac1{506!}\)`, String.raw`\(-\frac1{1012!}\)`, String.raw`\(\frac1{1012!}\)`, "NOTA"], answer: "D",
    solution: String.raw`Start with the Maclaurin series \(\cos u=\sum_{n=0}^\infty(-1)^nu^{2n}/(2n)!\). Substituting \(u=x^2\) and multiplying by \(x^2\) gives terms \((-1)^nx^{4n+2}/(2n)!\).

Set \(4n+2=2026\) to get \(n=506\). Since this index is even, the sign is positive, and the denominator is \((2\cdot506)!=1012!\). The coefficient is \(1/1012!\).`,
  },
  {
    id: 11045, number: 922, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 3 },
    topic: "Improper Integrals", difficulty: 3, methods: ["Partial Fractions"],
    question: String.raw`Evaluate \(\int_0^\infty\frac{dx}{x^3+x^2+x+1}\).`,
    choices: [String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\frac{\ln2}4\)`, String.raw`\(\frac{\ln2}2\)`, "NOTA"], answer: "A",
    solution: String.raw`Factor the denominator as \((x+1)(x^2+1)\). Partial fractions give \(\frac1{2(x+1)}+\frac{1-x}{2(x^2+1)}\), as can be checked by combining numerators.

Integrating from \(0\) to \(b\) gives \(\frac14\ln\frac{(b+1)^2}{b^2+1}+\frac12\arctan b\), since both terms vanish at zero. As \(b\to\infty\), the fraction inside the logarithm tends to \(1\) and \(\arctan b\to\pi/2\). Thus the integral equals \(\pi/4\).`,
  },
  {
    id: 11046, number: 923, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 4 },
    topic: "Volumes of Revolution", difficulty: 3, methods: ["Disk Method", "Limit Comparison Test"],
    question: String.raw`Grogu rotates the graph of \(y=x^{-p}\) around the \(x\)-axis for \(x\ge1\), forming a solid with finite volume but infinite surface area. What is the range of possible values of \(p\)?`,
    choices: [String.raw`\((\frac12,1)\)`, String.raw`\([\frac34,1)\)`, String.raw`\((\frac12,1]\)`, String.raw`\((\frac12,\frac34]\)`, "NOTA"], answer: "C",
    solution: String.raw`The disk method gives \(V=\pi\int_1^\infty x^{-2p}\,dx\), which is finite precisely when \(2p>1\). For such \(p\) the lateral surface area is \(2\pi\int_1^\infty x^{-p}\sqrt{1+p^2x^{-2p-2}}\,dx\).

The square root tends to \(1\), so by limit comparison the area diverges exactly when \(\int_1^\infty x^{-p}\,dx\) diverges, namely \(p\le1\). Combining the two restrictions gives \((1/2,1]\).`,
  },
  {
    id: 11047, number: 924, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 5 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Changing the Order of Integration"],
    question: String.raw`For continuous \(f\), which of the following equals the sum \(\int_0^{1/\sqrt2}\int_0^y f(x,y)\,dx\,dy+\int_{1/\sqrt2}^1\int_0^{\sqrt{1-y^2}} f(x,y)\,dx\,dy\) for every \(f\)?`,
    choices: [String.raw`\(\int_0^1\int_0^{\sqrt{1-x^2}}\allowbreak f(x,y)\allowbreak\,dy\allowbreak\,dx\)`, String.raw`\(\int_0^{1/\sqrt2}\int_x^{\sqrt{1-x^2}}\allowbreak f(x,y)\allowbreak\,dy\allowbreak\,dx\)`, String.raw`\(\int_{\pi/4}^{\pi/2}\int_0^1\allowbreak f(r\cos\theta,\allowbreak r\sin\theta)\allowbreak\,dr\allowbreak\,d\theta\)`, String.raw`\(\int_0^{\pi/2}\int_0^1\allowbreak f(r\cos\theta,\allowbreak r\sin\theta)\allowbreak\,dr\allowbreak\,d\theta\)`, "NOTA"], answer: "B",
    solution: String.raw`The right boundary is the smaller of \(y\) and \(\sqrt{1-y^2}\), which agree at \(y=1/\sqrt2\). Thus the region lies in the first quadrant inside the unit circle and above the line \(y=x\).

For a fixed \(x\), the lower boundary is \(y=x\) and the upper boundary is \(y=\sqrt{1-x^2}\). These meet at \(x=1/\sqrt2\), so switching the order gives B. A polar integral over this region would also require a factor of \(r\) in the area element.`,
  },
  {
    id: 11048, number: 925, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 6 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Integration by Parts"],
    question: String.raw`Evaluate \(\int_0^\pi e^{2x}\cos x\,dx\).`,
    choices: [String.raw`\(\frac{-e^{2\pi}-1}2\)`, String.raw`\(\frac{1-e^{2\pi}}2\)`, String.raw`\(\frac{-2e^{2\pi}-2}5\)`, String.raw`\(\frac{2e^{2\pi}-2}3\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(I\) for the integral and \(J=\int_0^\pi e^{2x}\sin x\,dx\). Integrate by parts, differentiating the trigonometric factor each time. Then \(I=[e^{2x}\cos x/2]_0^\pi+J/2=-(e^{2\pi}+1)/2+J/2\).

Likewise \(J=[e^{2x}\sin x/2]_0^\pi-I/2=-I/2\). Substitution gives \(I=-(e^{2\pi}+1)/2-I/4\). Multiply by \(4\) and solve for \(I\) to get \((-2e^{2\pi}-2)/5\).`,
  },
  {
    id: 11049, number: 926, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 7 },
    topic: "Differential Equations", difficulty: 2, methods: ["Recursion"],
    question: String.raw`Grogu dislikes differential equations but loves approximation! Given a function \(y(x)\) satisfying \(y(0)=1\) and \(\frac{dy}{dx}=x-y\), what is Grogu’s approximation for \(y(66)\) using Euler’s method with a step size of \(1\)?`,
    choices: [String.raw`\(65\)`, String.raw`\(66\)`, String.raw`\(67\)`, String.raw`\(68\)`, "NOTA"], answer: "A",
    solution: String.raw`Euler’s method adds the current slope times the step size to the current height. With \(x_n=n\) and step size \(1\), the update becomes \(y_{n+1}=y_n+1(n-y_n)=n\).

Thus the first step gives \(y_1=0\) and every subsequent step returns the preceding \(x\)-coordinate. Taking \(n=65\) gives \(y_{66}=65\).`,
  },
  {
    id: 11050, number: 927, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 8 },
    topic: "Series", difficulty: 4, methods: ["Alternating Series Test", "Limit Comparison Test"],
    question: String.raw`How many of the following series are conditionally convergent?

I. \(\sum_{n=1}^\infty\frac1{\sqrt n}\)

II. \(\sum_{n=1}^\infty\frac{(-2)^n}{3^n}\)

III. \(\sum_{n=1}^\infty\sin\left(\frac{n^2+1}{n}\pi\right)\)

IV. \(\sum_{n=1}^\infty ne^{-n}\)

V. \(\sum_{n=2}^\infty\frac{(-1)^n}{n\ln n}\)

VI. \(\sum_{n=1}^\infty\frac1{1+2+\cdots+n}\)`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`I diverges as a \(p\)-series with \(p=1/2\). II converges absolutely by the geometric series test. IV converges absolutely by the ratio test with limit \(1/e\). VI has terms \(2/[n(n+1)]\), bounded by \(2/n^2\), so it too converges absolutely.

III has terms \((-1)^n\sin(\pi/n)\). The magnitudes decrease to zero from \(n=2\) on, but \(\sin(\pi/n)\sim\pi/n\), so the absolute series diverges. V also passes the alternating series test, while \(\int_2^\infty dx/(x\ln x)\) diverges since \(\ln\ln x\to\infty\). Thus exactly III and V converge conditionally.`,
  },
  {
    id: 11051, number: 928, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 9 },
    topic: "Power Series", difficulty: 4, methods: ["Inverse Functions"],
    question: String.raw`The Lagrange inversion theorem states that for the local inverse \(g\) of an analytic function \(f\) with \(f'(a)\ne0\), \(g(y)=a+\sum_{n=1}^\infty g_n\frac{(y-f(a))^n}{n!}\) near \(f(a)\), where \(g_n=\lim_{x\to a}\frac{d^{n-1}}{dx^{n-1}}\left[\left(\frac{x-a}{f(x)-f(a)}\right)^n\right]\). Let \(f(x)=xe^x\). Using the degree \(3\) Taylor polynomial of \(g(y)=f^{-1}(y)\) centered at \(0\) with \(g(0)=0\), approximate the value of \(x\) for which \(xe^x=\frac1{10}\).`,
    choices: [String.raw`\(0.089\)`, String.raw`\(0.1115\)`, String.raw`\(0.129\)`, String.raw`\(0.0915\)`, "NOTA"], answer: "D",
    solution: String.raw`Choose \(a=0\), since \(f(0)=0\). Then the expression being differentiated is \((x/(xe^x))^n=e^{-nx}\). Differentiating \(n-1\) times gives \((-n)^{n-1}e^{-nx}\), whose limit is \(g_n=(-n)^{n-1}\).

The first three values are \(1,-2,9\). Dividing by the corresponding factorials gives \(P_3(y)=y-y^2+\frac32y^3\). Therefore \(x\approx P_3(0.1)=0.1-0.01+0.0015=0.0915\).`,
  },
  {
    id: 11052, number: 929, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 10 },
    topic: "Power Series", difficulty: 3, methods: ["Ratio Test"],
    question: String.raw`Grogu is set on computing \(g(501)\), but Master Skywalker reminds him that Jedi must avoid temptation and recklessness. Let \(g\) be the local inverse of \(f(x)=xe^x\) with \(g(0)=0\). Lagrange inversion gives the Taylor series \(g(y)=\sum_{n=1}^\infty\frac{(-n)^{n-1}}{n!}y^n\) near \(0\). What is its radius of convergence?`,
    choices: [String.raw`\(\ln2\)`, String.raw`\(\frac1e\)`, String.raw`\(1\)`, String.raw`\(\infty\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(a_n=(-n)^{n-1}/n!\). The absolute ratio of successive coefficients is \(\left|\frac{a_{n+1}}{a_n}\right|=\frac{(n+1)^n n!}{(n+1)!\,n^{n-1}}=(1+1/n)^{n-1}\).

This tends to \(e\) because \((1+1/n)^n\to e\) and \(1+1/n\to1\). The ratio test for the full series thus gives convergence for \(e|y|<1\) and divergence for \(e|y|>1\). The radius is \(1/e\).`,
  },
  {
    id: 11053, number: 930, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 11 },
    topic: "Series", difficulty: 3, methods: ["Riemann Sums"],
    question: String.raw`Evaluate \(\sum_{n=1}^\infty\left(\frac1{n-0.5}-\frac1n\right)\).`,
    choices: [String.raw`\(2\ln2\)`, String.raw`\(2\)`, String.raw`\(\frac{3\pi}4\)`, String.raw`\(\frac\pi2\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(H_N=\sum_{n=1}^N1/n\). The first part of the partial sum is twice the sum of reciprocals of the odd integers through \(2N-1\), or \(2(H_{2N}-H_N/2)\). Subtracting \(H_N\) gives \(2(H_{2N}-H_N)\).

This equals \(\frac2N\sum_{k=1}^N\frac1{1+k/N}\), a right-endpoint Riemann sum tending to \(2\int_0^1\frac{dx}{1+x}=2\ln2\).`,
  },
  {
    id: 11054, number: 931, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 12 },
    topic: "Differential Equations", difficulty: 4, methods: ["Chain Rule"],
    question: String.raw`A function \(f(x)\) satisfies \(f(0)=-1\) and \(f'(-x)+f(x)=x^2\) for all \(x\in\mathbb R\). Compute \(f(1)\).`,
    choices: [String.raw`\(-1+2\cos1\)`, String.raw`\(1+\cos1-\sin1\)`, String.raw`\(1-\frac3e\)`, String.raw`\(5-3e\)`, "NOTA"], answer: "B",
    solution: String.raw`Replace \(x\) by \(-x\) to get \(f'(x)+f(-x)=x^2\). This also shows that \(f'\) is differentiable. Differentiate to get \(f''(x)-f'(-x)=2x\). Substituting \(f'(-x)=x^2-f(x)\) gives \(f''+f=x^2+2x\).

A particular solution is \(x^2+2x-2\), so \(f=x^2+2x-2+A\cos x+B\sin x\). From \(f(0)=-1\) we get \(A=1\). The original equation gives \(f'(0)=1\), so \(2+B=1\). Thus \(B=-1\) and \(f(1)=1+\cos1-\sin1\).`,
  },
  {
    id: 11055, number: 932, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 13 },
    topic: "Polar", difficulty: 2, methods: ["Arc Length", "Half-Angle Identity"],
    question: String.raw`Find the arc length of the polar curve \(r=1+\cos\theta\) on the interval \(0\le\theta\le2\pi\).`,
    choices: [String.raw`\(3\pi\)`, String.raw`\(8\)`, String.raw`\(\frac32\pi\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`The polar arc length is \(\int_0^{2\pi}\sqrt{r^2+(dr/d\theta)^2}\,d\theta\). Since \(dr/d\theta=-\sin\theta\), the radicand is \((1+\cos\theta)^2+\sin^2\theta=2+2\cos\theta=4\cos^2(\theta/2)\).

The square root is \(2|\cos(\theta/2)|\). Its two halves have equal integrals by reflection about \(\pi\), so the length is \(4\int_0^\pi\cos(\theta/2)\,d\theta=8\).`,
  },
  {
    id: 11056, number: 933, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 14 },
    topic: "Polar", difficulty: 3, methods: ["Trigonometric Identities"],
    question: String.raw`The lines tangent to the polar curve \(r=1+\cos\theta\) at \(\theta=\alpha\) and \(\theta=\alpha+\pi\) have slopes \(m_1\) and \(m_2\). Find \(m_1m_2\) in terms of \(\alpha\), where defined.`,
    choices: [String.raw`\(\tan^2\alpha\)`, String.raw`\(\cos\alpha\)`, String.raw`\(1+\cos\alpha\)`, String.raw`\(-1\)`, "NOTA"], answer: "D",
    solution: String.raw`Differentiate \(x=(1+\cos\theta)\cos\theta\) and \(y=(1+\cos\theta)\sin\theta\). The slope is \(\frac{\cos\theta+\cos2\theta}{-\sin\theta-\sin2\theta}\). Sum-to-product identities give a common factor of \(2\cos(\theta/2)\), leaving \(-\cot(3\theta/2)\).

Replacing \(\theta\) by \(\theta+\pi\) shifts the cotangent argument by \(3\pi/2\), equivalent to \(\pi/2\) by periodicity. Thus \(m_2=\tan(3\alpha/2)\) and \(m_1m_2=-1\) wherever both slopes exist.`,
  },
  {
    id: 11057, number: 934, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 15 },
    topic: "Fundamental Theorem of Calculus", difficulty: 3, methods: ["U-Substitution", "Chain Rule"],
    question: String.raw`Evaluate \(\left.\frac{d}{dx}\left[\int_0^{x^2}\frac{e^{xt}-1}{t}\,dt\right]\right|_{x=1}\).`,
    choices: [String.raw`\(e-1\)`, String.raw`\(2e-2\)`, String.raw`\(3e-3\)`, String.raw`\(4e-4\)`, "NOTA"], answer: "C",
    solution: String.raw`Near \(x=1\) set \(u=xt\), so \(dt/t=du/u\) and the upper bound becomes \(x^3\). The integral becomes \(\int_0^{x^3}\frac{e^u-1}u\,du\), with the integrand extending continuously to \(1\) at \(u=0\).

By the fundamental theorem of calculus and the chain rule its derivative is \(\frac{e^{x^3}-1}{x^3}\cdot3x^2\). At \(x=1\) this is \(3(e-1)=3e-3\).`,
  },
  {
    id: 11058, number: 935, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 16 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`Evaluate \(\int_{\pi/6}^{\pi/3}\frac{\cos x+x\sin x}{x\cos x}\,dx\).`,
    choices: [String.raw`\(\ln(\frac{\sqrt3}6)\)`, String.raw`\(\ln(2\sqrt3)\)`, String.raw`\(\ln(\frac{\sqrt3}2)\)`, String.raw`\(\ln(\frac{2\sqrt3}3)\)`, "NOTA"], answer: "B",
    solution: String.raw`Divide each term of the numerator by \(x\cos x\) to get \(1/x+\tan x\). Both \(x\) and \(\cos x\) are positive on the given interval, so an antiderivative is \(\ln x-\ln(\cos x)\).

Evaluating at the bounds gives \(\ln\frac{\pi/3}{\pi/6}+\ln\frac{\cos(\pi/6)}{\cos(\pi/3)}=\ln2+\ln\sqrt3=\ln(2\sqrt3)\).`,
  },
  {
    id: 11059, number: 936, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 17 },
    topic: "Parametric", difficulty: 4, methods: [],
    question: String.raw`Grogu is designing a rollercoaster track! He combines exponential and trigonometric shapes with spline interpolation. His position \(\vec r(t)\) is \(\langle st,e^{st}\rangle\) for \(t\le0\), \(\langle P_x(t),P_y(t)\rangle\) for \(0<t<1\), and \(\langle st-s+1,-\sin(st-s)\rangle\) for \(t\ge1\), where \(P_x,P_y\) are polynomials and \(s>0\) is a speed parameter. What is the smallest degree bound for both \(P_x\) and \(P_y\) that allows continuous position, velocity and acceleration for all \(t\), for every choice of \(s>0\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`For each coordinate we must match the value and first two derivatives at both \(0\) and \(1\). These six conditions determine a polynomial of degree at most five. Indeed, the difference of any two solutions would be divisible by \(t^3(t-1)^3\), so the linear system in six coefficients has trivial kernel and is invertible.

To see that degree four cannot always suffice, \(P_x''\) would then be quadratic or lower and vanish at both ends, giving \(P_x''=ct(1-t)\). Equal endpoint slopes \(s\) force \(\int_0^1P_x''\,dt=c/6=0\). This makes \(P_x=st\), which misses \(P_x(1)=1\) unless \(s=1\). Thus the required bound is \(5\).`,
  },
  {
    id: 11060, number: 937, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 18 },
    topic: "Parametric", difficulty: 3, methods: [],
    question: String.raw`Grogu is designing a rollercoaster track! He combines exponential and trigonometric shapes with spline interpolation. His position \(\vec r(t)\) is \(\langle st,e^{st}\rangle\) for \(t\le0\), \(\langle P_x(t),P_y(t)\rangle\) for \(0<t<1\), and \(\langle st-s+1,-\sin(st-s)\rangle\) for \(t\ge1\), where \(P_x,P_y\) are polynomials and \(s>0\) is a speed parameter. Grogu decides continuous acceleration is unimportant and defines \(P_x(t)\) and \(P_y(t)\) as the minimal degree polynomials for which position and velocity are continuous, with \(s=2\). Find \(\vec r(\frac12)\).`,
    choices: [String.raw`\(\langle\frac12,1\rangle\)`, String.raw`\(\langle\frac12,\frac34\rangle\)`, String.raw`\(\langle\frac34,\frac12\rangle\)`, String.raw`\(\langle\frac34,1\rangle\)`, "NOTA"], answer: "A",
    solution: String.raw`At \(0\) the position and velocity are \((0,1)\) and \((2,2)\), so start with \(P_x=at^3+bt^2+2t\) and \(P_y=ct^3+dt^2+2t+1\). At \(1\) we need position \((1,0)\) and velocity \((2,-2)\).

Thus \(a+b=-1\), \(3a+2b=0\), \(c+d=-3\) and \(3c+2d=-4\). Solving gives \(a=c=2\), \(b=-3\) and \(d=-5\). The nonzero cubic coefficients show that lower degrees cannot work. At \(t=1/2\), the coordinates are \(1/4-3/4+1=1/2\) and \(1/4-5/4+2=1\).`,
  },
  {
    id: 11061, number: 938, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 19 },
    topic: "Parametric", difficulty: 5, methods: [],
    question: String.raw`Grogu is designing a rollercoaster track! He combines exponential and trigonometric shapes with spline interpolation. His position \(\vec r(t)\) is \(\langle st,e^{st}\rangle\) for \(t\le0\), \(\langle P_x(t),P_y(t)\rangle\) for \(0<t<1\), and \(\langle st-s+1,-\sin(st-s)\rangle\) for \(t\ge1\), where \(P_x,P_y\) are polynomials and \(s>0\) is a speed parameter. For each \(s\) choose the minimal degree polynomials giving continuous position and velocity. Find the value of \(s\) for which the graph of \(\vec r(t)\) contains a cusp (the rollercoaster stops and reverses at a sharp corner).`,
    choices: [String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, String.raw`\(6\)`, "NOTA"], answer: "B",
    solution: String.raw`Matching positions \((0,1),(1,0)\) and velocities \((s,s),(s,-s)\) at \(0,1\) gives the cubics \(P_x=(2s-2)t^3+(3-3s)t^2+st\) and \(P_y=2t^3-(3+s)t^2+st+1\). They are unique among polynomials of degree at most three since any difference would be divisible by \(t^2(t-1)^2\).

Both derivatives must vanish at a cusp. Adding them gives \(2s(3t-1)(t-1)=0\). Only \(t=1/3\) lies inside the connecting piece. Then \(P_x'(1/3)=(4-s)/3\), so \(s=4\) and both derivatives vanish. The second and third derivative vectors there are \((-6,-10)\) and \((36,12)\), which are nonparallel. The quadratic term reverses the motion and the cubic term separates the two branches, confirming a cusp.`,
  },
  {
    id: 11062, number: 939, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 20 },
    topic: "Applications of Integration", difficulty: 3, methods: ["Cross Sections"],
    question: String.raw`Find the \(z\)-coordinate of the centroid of the region defined by \(x^2+y^2+z^2\le1\) and \(x,y,z\ge0\).`,
    choices: [String.raw`\(\frac38\)`, String.raw`\(\frac1\pi\)`, String.raw`\(\frac13\)`, String.raw`\(\frac4{3\pi}\)`, "NOTA"], answer: "A",
    solution: String.raw`The region occupies an eighth of the unit ball, giving volume \(V=\frac18\cdot\frac{4\pi}3=\pi/6\). At height \(z\) the horizontal cross section is a quarter disk of radius \(\sqrt{1-z^2}\), with area \(\pi(1-z^2)/4\).

Weight each slice by its height to get the first moment \(\frac\pi4\int_0^1z(1-z^2)\,dz=\frac\pi4(\frac12-\frac14)=\pi/16\). Dividing by the volume yields \(\bar z=(\pi/16)/(\pi/6)=3/8\).`,
  },
  {
    id: 11063, number: 940, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 21 },
    topic: "Differential Equations", difficulty: 3, methods: ["First-Order Linear Equations"],
    question: String.raw`Grogu’s frog egg tank is too salty! At time \(t=0\) seconds, the tank contains \(100\) L of a solution of \(9\%\) salt. Grogu begins draining the tank at a rate of \(1\) L/s while pouring in a solution of \(1\%\) salt at a rate of \(2\) L/s. Assume the solution is uniformly mixed at all times and the tank does not overflow. What will the concentration of salt in Grogu’s tank be after \(100\) seconds?`,
    choices: [String.raw`\(3\%\)`, String.raw`\(4\%\)`, String.raw`\(5\%\)`, String.raw`\(6\%\)`, "NOTA"], answer: "A",
    solution: String.raw`The volume is \(V=100+t\) liters. Let \(S\) be the amount of salt in compatible units, so the concentration is \(S/V\). Salt enters at rate \(2(0.01)\) and leaves at rate \(S/V\). Thus \(S'+S/(100+t)=0.02\), with \(S(0)=9\).

Multiply by \(100+t\) to get \([(100+t)S]'=0.02(100+t)\). Integrating gives \(200S(100)-900=0.01(200^2-100^2)=300\). Hence \(S(100)=6\) and the concentration is \(6/200=3\%\).`,
  },
  {
    id: 11064, number: 941, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 22 },
    topic: "Limits", difficulty: 4, methods: ["Squeeze Theorem", "Infinite Series"],
    question: String.raw`Evaluate \(\lim_{n\to\infty} n\sin(2\pi e\,n!)\) for positive integers \(n\).`,
    choices: [String.raw`\(0\)`, String.raw`\(e\)`, String.raw`\(2\pi\)`, "DNE", "NOTA"], answer: "C",
    solution: String.raw`Expand \(e=\sum_{k=0}^\infty1/k!\). After multiplying by \(n!\), every term through \(k=n\) is an integer. By periodicity the sine depends only on the tail \(r_n=\frac1{n+1}+\frac1{(n+1)(n+2)}+\cdots\).

Each denominator factor is at least \(n+1\), so \(1/(n+1)\le r_n\le\sum_{j=1}^\infty(n+1)^{-j}=1/n\). Thus \(r_n\to0\) and \(nr_n\to1\). Now \(n\sin(2\pi r_n)=2\pi(nr_n)\frac{\sin(2\pi r_n)}{2\pi r_n}\to2\pi\).`,
  },
  {
    id: 11065, number: 942, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 23 },
    topic: "Probability", difficulty: 4, methods: ["Symmetry", "Distance Formula"],
    question: "Two points are independently and uniformly chosen at random from the surface of a unit sphere. Find the expected value of the straight-line distance between these two points.",
    choices: [String.raw`\(\frac4\pi\)`, String.raw`\(\frac32\)`, String.raw`\(\frac43\)`, String.raw`\(\frac\pi2\)`, "NOTA"], answer: "C",
    solution: String.raw`By rotational symmetry fix the first point at \((0,0,1)\). If the second point has polar angle \(\theta\), the surface strip has area \(2\pi\sin\theta\,d\theta\). Dividing by \(4\pi\) and using \(z=\cos\theta\) shows that \(z\) is uniform on \([-1,1]\).

The squared distance is \(x^2+y^2+(z-1)^2=2-2z\). Hence the expected distance is \(\frac12\int_{-1}^1\sqrt{2-2z}\,dz=\frac14\int_0^4\sqrt u\,du=\frac43\).`,
  },
  {
    id: 11066, number: 943, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 24 },
    topic: "Limits", difficulty: 2, methods: ["Taylor's Theorem"],
    question: String.raw`Evaluate \(\lim_{x\to0}\frac{8-x^2-8\cos(x/2)}{x^4}\).`,
    choices: [String.raw`\(-\frac1{24}\)`, String.raw`\(-\frac1{48}\)`, String.raw`\(\frac1{48}\)`, String.raw`\(\frac1{24}\)`, "NOTA"], answer: "B",
    solution: String.raw`Use \(\cos u=1-u^2/2!+u^4/4!+O(u^6)\). Substituting \(u=x/2\) and multiplying by \(8\) gives \(8\cos(x/2)=8-x^2+x^4/48+O(x^6)\).

Subtracting this entire expansion from \(8-x^2\) leaves \(-x^4/48+O(x^6)\). Divide by \(x^4\) to get \(-1/48+O(x^2)\), whose limit is \(-1/48\).`,
  },
  {
    id: 11067, number: 944, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 25 },
    topic: "Probability", difficulty: 5, methods: ["Recursion"],
    question: String.raw`Grogu bounces a stone on a pond, starting at height \(1\). Each time the stone bounces, its height \(h\) changes to a new height chosen uniformly at random between \(0\) and \(h\). If the maximum height of a bounce ever drops below \(\frac1{10}\), the next time it hits the pond it will sink. What is the expected number of times the stone will bounce before sinking?`,
    choices: [String.raw`\(e^{9/10}\)`, String.raw`\(\ln(10)\)`, String.raw`\(e\)`, String.raw`\(\ln(10e)\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(F(x)\) be the expected number of future bounces from height \(x\), and put \(a=1/10\). Below \(a\), \(F=0\). For \(a\le x\le1\) each bounce has at least a \(1/10\) chance of being the last, so the expectation is finite. Counting one bounce and averaging over its new height gives \(F(x)=1+\frac1x\int_a^x F(u)\,du\).

Thus \(F(a)=1\). Multiply by \(x\) and differentiate to get \(F(x)+xF'(x)=1+F(x)\), so \(F'(x)=1/x\). Therefore \(F(1)=1+\int_a^1du/u=1+\ln10=\ln(10e)\).`,
  },
  {
    id: 11068, number: 945, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 26 },
    topic: "Improper Integrals", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\int_0^\infty\frac{dx}{(x+\sqrt{1+x^2})^n}\) in terms of \(n>1\).`,
    choices: [String.raw`\(\frac1{2n-2}\)`, String.raw`\(\frac{2n}{n^2-1}\)`, String.raw`\(\frac n{n^2-1}\)`, String.raw`\(\frac1{2n}\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(u=x+\sqrt{1+x^2}\). Multiplying by the conjugate gives \(1/u=\sqrt{1+x^2}-x\), so \(x=(u-u^{-1})/2\) and \(dx=(1+u^{-2})\,du/2\). The bounds become \(1\) and \(\infty\).

Thus the integral is \(\frac12\int_1^\infty(u^{-n}+u^{-n-2})\,du\). Both powers are integrable since \(n>1\). Evaluating gives \(\frac12(\frac1{n-1}+\frac1{n+1})=\frac n{n^2-1}\).`,
  },
  {
    id: 11069, number: 946, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 27 },
    topic: "Fourier Series", difficulty: 3, methods: ["Parity", "Integration by Parts"],
    question: String.raw`Grogu has mastered Taylor series and moves on to Fourier series! The sawtooth function \(f(x)\) satisfies \(f(x)=x/\pi\) for \(-\pi<x<\pi\) and has period \(2\pi\). Its Fourier series is \(\frac a2+\sum_{n=1}^\infty(a_n\cos(nx)+b_n\sin(nx))\), where \(a,a_n,b_n\) are obtained by integrating \(f(x)\) times \(1,\cos(nx),\sin(nx)\), respectively, over \([-\pi,\pi]\) and dividing by \(\pi\). Which of the following is the Fourier series of \(f(x)\)?`,
    choices: [String.raw`\(\sum_{n=1}^\infty\frac{2(-1)^{n+1}}{\pi n}\allowbreak\cos(nx)\)`, String.raw`\(\sum_{n=1}^\infty\frac{2(-1)^{n+1}}{\pi n}\allowbreak\sin(nx)\)`, String.raw`\(\sum_{n=1}^\infty\frac{2(-1)^n}{\pi^2n^2}\allowbreak\cos(nx)\)`, String.raw`\(\sum_{n=1}^\infty\frac{2(-1)^n}{\pi^2n^2}\allowbreak\sin(nx)\)`, "NOTA"], answer: "B",
    solution: String.raw`The sawtooth is odd on \((-\pi,\pi)\), so its constant and cosine coefficients vanish. The product with \(\sin(nx)\) is even, giving \(b_n=\frac2{\pi^2}\int_0^\pi x\sin(nx)\,dx\).

Integration by parts gives \(\frac2{\pi^2}[-x\cos(nx)/n+\sin(nx)/n^2]_0^\pi\). Since \(\sin(n\pi)=0\) and \(\cos(n\pi)=(-1)^n\), this equals \(2(-1)^{n+1}/(\pi n)\). These are the sine coefficients in B.`,
  },
  {
    id: 11070, number: 947, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 28 },
    topic: "Fourier Series", difficulty: 4, methods: [],
    question: String.raw`Something about Fourier series reminds Grogu of orthonormal bases. A real square-integrable function of period \(2\pi\) has Fourier series \(\frac a2+\sum_{n=1}^\infty(a_n\cos(nx)+b_n\sin(nx))\). Given that \(a=2\pi\), \(a_n=\frac{(-1)^n}n\) and \(b_n=\frac1n\), evaluate \(\int_{-\pi}^\pi f(x)^2\,dx\).`,
    choices: [String.raw`\(\frac{25\pi^3}{12}\)`, String.raw`\(\frac{8\pi^3}3\)`, String.raw`\(\frac{13\pi^3}6\)`, String.raw`\(\frac{7\pi^3}3\)`, "NOTA"], answer: "D",
    solution: String.raw`Distinct Fourier basis functions are orthogonal on \([-\pi,\pi]\), so cross terms integrate to zero. Each squared sine or cosine integrates to \(\pi\), while the constant \(1\) integrates to \(2\pi\). Parseval’s identity therefore gives \(2\pi(a/2)^2+\pi\sum_{n=1}^\infty(a_n^2+b_n^2)\).

Here that is \(2\pi^3+2\pi\sum_{n=1}^\infty1/n^2\). Using the Basel sum \(\pi^2/6\) yields \(2\pi^3+\pi^3/3=7\pi^3/3\).`,
  },
  {
    id: 11071, number: 948, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 29 },
    topic: "Fourier Series", difficulty: 5, methods: ["Integration by Parts", "Parity"],
    question: String.raw`Evaluate \(\sum_{n=1}^\infty\frac{(-1)^n}{n^3}\sin(n)\). Try finding a \(2\pi\)-periodic function whose Fourier sine coefficient \(b_n=\frac1\pi\int_{-\pi}^\pi f(x)\sin(nx)\,dx\) contains \(\frac{(-1)^n}{n^3}\).`,
    choices: [String.raw`\(\frac{1-\pi^3}{12}\)`, String.raw`\(\frac{1-\pi^2}{12}\)`, String.raw`\(\frac{2-\pi^2}{12}\)`, String.raw`\(\frac{2-\pi^3}{12}\)`, "NOTA"], answer: "B",
    solution: String.raw`Choose the odd cubic \(f(x)=x^3-\pi^2x\) on \([-\pi,\pi]\), extended periodically. It vanishes at both endpoints, so the first boundary term disappears. By oddness only sine terms occur. Integrating by parts twice gives \(b_n=\frac2\pi\int_0^\pi f(x)\sin(nx)\,dx=-\frac2{\pi n^2}\int_0^\pi6x\sin(nx)\,dx\).

One more integration by parts gives \(\int_0^\pi x\sin(nx)\,dx=-\pi(-1)^n/n\), hence \(b_n=12(-1)^n/n^3\). The Fourier series converges to \(f\) at \(x=1\), where \(f\) is smooth. Divide \(f(1)\) by \(12\) to obtain \((1-\pi^2)/12\).`,
  },
  {
    id: 11072, number: 949, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus BC", questionNumber: 30 },
    topic: "Probability", difficulty: 4, methods: ["Recursion"],
    question: String.raw`Grogu’s last task before he can return to his friend Mando is to evaluate \(\int_0^1x\,dx\). Grogu decides to approximate \(x\) using \(f(x)\), which truncates \(x\) at the first \(0\) in its decimal representation after the decimal point. For example, \(f(0.31402718\ldots)=0.314\). Use terminating decimals when possible and let \(f(x)=x\) if no zero occurs. Help Grogu complete his training by evaluating \(\int_0^1 f(x)\,dx\).`,
    choices: [String.raw`\(\frac49\)`, String.raw`\(\frac{81}{182}\)`, String.raw`\(\frac{45}{91}\)`, String.raw`\(\frac9{20}\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(I=\int_0^1 f(x)\,dx\), the expected truncated value of a uniform random \(x\). The first decimal digit \(d\) is uniform on \(0,\ldots,9\). Given that digit, the remaining decimal tail represents a new uniform number \(u=10x-d\).

When \(d=0\) the result is zero. Otherwise it is \((d+f(u))/10\). Averaging gives \(I=\frac1{100}\sum_{d=1}^9(d+I)=(45+9I)/100\). Therefore \(91I=45\), so \(I=45/91\).`,
  },
];
