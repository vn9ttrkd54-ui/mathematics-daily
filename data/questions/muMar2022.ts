import type { Question } from "@/types/question";

export const muMar2022Questions: Question[] = [
  {
    id: 10952, number: 829, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 1 },
    topic: "Implicit Differentiation", difficulty: 1, methods: [],
    question: String.raw`Consider the curve defined by \(xy^2-2x^3=1\) with \(y\ge0\), and let \(D=\frac{d^2y}{dx^2}\). At \((x,y)=(1,2)\), what is the remainder of \(8D\) modulo \(6\)? Choose NOTA if the point is not on the curve or the answer is not listed.`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`Before differentiating, check that the point satisfies the equation. Substituting \(x=1\) and \(y=2\) gives \(1\cdot2^2-2\cdot1^3=4-2=2\). The equation requires this expression to equal \(1\).

In fact, at \(x=1\) we need \(y^2=3\), so the nonnegative branch has \(y=\sqrt3\). There is no derivative of the given curve at \((1,2)\), hence no value of \(8D\) there to reduce modulo \(6\). Choose NOTA.`,
  },
  {
    id: 10953, number: 830, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 2 },
    topic: "Derivatives", difficulty: 1, methods: ["Tangency"],
    question: String.raw`Let \(\frac{df}{dx}=\sin(\pi x)+x^2+3\), \(f(0)=2\), and \(g(x)=\frac1{f(x)}\). Find the tangent line to \(g(x)\) at \(x=0\). If the tangent line to \(g(x)\) is written in the form \(y=mx+b\), what is \(4(b-m)\bmod 6\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`At \(x=0\), the tangent passes through \((0,g(0))\), so \(b=1/f(0)=1/2\). To find the slope, differentiate the reciprocal to get \(g'(x)=-f'(x)/f(x)^2\). The given derivative gives \(f'(0)=0+0+3=3\), hence \(m=-3/4\).

The tangent line is \(y=-3x/4+1/2\). Thus \(4(b-m)=4(1/2+3/4)=5\). Since \(5\) lies between \(0\) and \(6\), the remainder is \(5\).`,
  },
  {
    id: 10954, number: 831, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 3 },
    topic: "Limits", difficulty: 2, methods: [],
    question: String.raw`In an \(\varepsilon\)–\(\delta\) proof of \(\lim_{x\to2}(3x-1)=5\), given \(\varepsilon>0\), which of the listed values is the largest \(\delta\) that can be selected?`,
    choices: [String.raw`\(\delta=\frac{\varepsilon}6\)`, String.raw`\(\delta=0.25\varepsilon\)`, String.raw`\(\delta=0.5\varepsilon\)`, String.raw`\(\delta=3\varepsilon\)`, "NOTA"], answer: "B",
    solution: String.raw`The output error is \(|(3x-1)-5|=3|x-2|\). To keep it below \(\varepsilon\), we need \(|x-2|<\varepsilon/3\). Thus any positive \(\delta\le\varepsilon/3\) works. A larger \(\delta\) would allow \(x=2+\varepsilon/3\), for which the error equals \(\varepsilon\), violating the strict inequality.

Of the listed values, both \(\varepsilon/6\) and \(\varepsilon/4\) work. The larger is \(\varepsilon/4=0.25\varepsilon\). The optimal unrestricted value \(\varepsilon/3\) is not a listed choice.`,
  },
  {
    id: 10955, number: 832, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 4 },
    topic: "Limits", difficulty: 2, methods: ["Squeeze Theorem"],
    question: String.raw`If \(f(1.5)=0\) and \(f(x)\) has the graph shown, evaluate \(\frac{\lim_{x\to1.5} f(2x)f(x)}{\lim_{x\to1.5^+} f(f(2x))}\).`,
    illustration: { src: "/questions/mu-2022-mar-4.svg", alt: "Graph of f with holes at (−1, 3) and (−0.5, 1), a horizontal segment at y = 1 from just right of −0.5 through x = 1, and a curve through (1.5, 0) ending with an open circle at (3, −1). A separate upward curve starts at the filled point (3, 0.5).", width: 440, height: 350 },
    choices: ["DNE", String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`The graph approaches zero from both sides at \(x=1.5\). As \(2x\) approaches \(3\), the two sides of the graph approach different heights, but \(f(2x)\) stays bounded. In particular, near \(x=1.5\) we have \(|f(2x)f(x)|\le 2|f(x)|\). The numerator therefore tends to \(0\).

For the denominator we approach only from the right. Then \(2x\to3^+\) and \(f(2x)\to1/2\). The graph is horizontal at height \(1\) near the input \(1/2\), so the denominator tends to \(1\). The quotient is \(0/1=0\).`,
  },
  {
    id: 10956, number: 833, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 5 },
    topic: "Continuity", difficulty: 3, methods: [],
    question: String.raw`Let \(n\) be the number of points where \(f(x)\) is discontinuous if \(f(x)=\{x/5\}+\lfloor x/2\rfloor\), \(x\in[0,100]\). Here \(\lfloor t\rfloor\) is the greatest integer at most \(t\) and \(\{t\}=t-\lfloor t\rfloor\). Find \(n\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`The fractional part \(\{x/5\}\) jumps down by \(1\) at each positive multiple of \(5\). The floor \(\lfloor x/2\rfloor\) jumps up by \(1\) at each positive multiple of \(2\). At multiples of \(10\) the two jumps cancel exactly, and the value equals both limiting sums. Elsewhere between jumps both terms are continuous.

There are \(20\) positive multiples of \(5\) and \(50\) positive multiples of \(2\) through \(100\). Remove the \(10\) common multiples from both counts. This includes \(100\), where the left limit agrees with the value. At \(0\) the right limit agrees as well. Thus \(n=20+50-2(10)=50\), giving remainder \(2\).`,
  },
  {
    id: 10957, number: 834, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 6 },
    topic: "Derivatives", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`If \(f'(x)=\sin(x^2)\) and \(y=f(x^2+1)\), write \(y'(1)=a\sin b\), where \(a\) and \(b\) are positive integers and \(b\in[\pi,3\pi/2]\) in radians. Find \((a+b)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`Apply the chain rule to the composition. The outer derivative is evaluated at \(x^2+1\) and the inner derivative is \(2x\), so \(y'=2x\sin((x^2+1)^2)\). At \(x=1\) this gives \(2\sin4\).

The only integer between \(\pi\) and \(3\pi/2\) is \(4\). Since \(\sin4\ne0\), we have \(b=4\) and \(a=2\). Their sum is \(6\), whose remainder modulo \(6\) is \(0\). None of A–D is zero.`,
  },
  {
    id: 10958, number: 835, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 7 },
    topic: "Derivatives", difficulty: 2, methods: ["Chain Rule"],
    question: String.raw`If \(f(x)=\cos(x^2-4\lfloor x\rfloor)\), let \(\frac ab=\frac1\pi\left(f'\left(\frac{\sqrt\pi}{2}\right)\right)^2\) where \(a\) and \(b\) are coprime positive integers. Find \((a+b)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(0<\pi<4\), the input \(\sqrt\pi/2\) lies strictly between \(0\) and \(1\). Throughout that open interval the floor is zero, so locally \(f(x)=\cos(x^2)\) and \(f'(x)=-2x\sin(x^2)\).

Substituting gives \(-\sqrt\pi\sin(\pi/4)=-\sqrt{\pi/2}\). Squaring removes the minus sign and gives \(\pi/2\). Dividing by \(\pi\) leaves \(1/2\), so \(a+b=3\), whose remainder is \(3\).`,
  },
  {
    id: 10959, number: 836, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 8 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Derivative of Inverse Functions"],
    question: String.raw`If \(f(x)=x^3+4x^2+6x\), let \((f^{-1})'(-4)=\frac ab\) where \(a\) and \(b\) are coprime positive integers. Find \((b^3-a)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`We need the input that gives \(-4\). Direct substitution gives \(f(-2)=-8+16-12=-4\). The derivative \(f'(x)=3x^2+8x+6\) has discriminant \(64-72<0\) and positive leading coefficient. It is always positive, so the inverse is well defined.

At \(-2\) the derivative is \(12-16+6=2\). The inverse slope at \(-4\) is its reciprocal, \(1/2\). Thus \(b^3-a=8-1=7\), leaving remainder \(1\). Choose NOTA.`,
  },
  {
    id: 10960, number: 837, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 9 },
    topic: "Derivatives", difficulty: 3, methods: ["Trigonometric Identities", "Chain Rule"],
    question: String.raw`For a positive constant \(k\) and \(x>0\), let \(y=\arctan\left(\frac{xk^{2/3}-kx^{2/3}}{(kx)^{2/3}+kx}\right)\). If \(\left.\frac{dy}{dx}\right|_{x=64}=\frac ab\) where \(a,b\) are coprime positive integers, find \(\left(a+\frac{b}{272}\right)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`Divide the numerator and denominator by \((kx)^{2/3}\). With \(u=\sqrt[3]x\) and \(v=\sqrt[3]k\), the fraction becomes \((u-v)/(1+uv)\). This is the tangent of \(\arctan u-\arctan v\). Both angles are between \(0\) and \(\pi/2\), so their difference lies in the principal arctangent range.

Thus \(y=\arctan(x^{1/3})-\arctan(k^{1/3})\). The second term is constant. By the chain rule \(y'=1/[3x^{2/3}(1+x^{2/3})]\). At \(64\), \(x^{2/3}=16\), so the reduced fraction is \(1/(3\cdot16\cdot17)=1/816\). Hence \(a+b/272=1+3=4\), giving remainder \(4\).`,
  },
  {
    id: 10961, number: 838, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 10 },
    topic: "Derivatives", difficulty: 2, methods: ["Half-Angle Identity"],
    question: String.raw`If \(y=\arctan\left(\frac{x}{1+\sqrt{1-x^2}}\right)\), \(|x|\le1\), let \(\sqrt{\frac ab}=\left.\frac{dy}{dx}\right|_{x=1/2}\) where \(a,b\) are coprime positive integers. Find \((a+b)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(\theta=\arcsin x\) so \(\sin\theta=x\) and \(\cos\theta=\sqrt{1-x^2}\) on the principal range. The quotient is \(\sin\theta/(1+\cos\theta)=\tan(\theta/2)\). Since \(\theta/2\) lies between \(-\pi/4\) and \(\pi/4\), taking arctangent gives \(y=\theta/2\).

Differentiate \(y=\tfrac12\arcsin x\) to get \(1/(2\sqrt{1-x^2})\). At \(x=1/2\) this is \(1/\sqrt3=\sqrt{1/3}\). The reduced fraction has \(a=1\) and \(b=3\), so the answer is \(4\).`,
  },
  {
    id: 10962, number: 839, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 11 },
    topic: "Derivatives", difficulty: 2, methods: ["Limit Definition of Derivatives"],
    question: String.raw`If differentiable \(f\) satisfies \(f(5+h)=f(5)f(h)\) for all \(|h|<1\), \(f(5)=-2\), and \(f'(0)=3\), find the least nonnegative remainder of \(f'(5)/2\) modulo \(6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Set \(h=0\) in the given identity. Since \(f(5)\ne0\), it follows that \(f(0)=1\). For \(0<|h|<1\) we can therefore write the difference quotient at \(5\) as \([f(5+h)-f(5)]/h=f(5)[f(h)-f(0)]/h\).

Let \(h\to0\). The last quotient tends to \(f'(0)\), giving \(f'(5)=(-2)(3)=-6\). Dividing by \(2\) gives \(-3\). Since \(-3=(-1)6+3\), its least nonnegative remainder is \(3\).`,
  },
  {
    id: 10963, number: 840, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 12 },
    topic: "Riemann Sums", difficulty: 2, methods: [],
    question: String.raw`Let \(\frac{S}{2022}=\lim_{n\to\infty}\sum_{k=1}^{3n/2}\frac{\pi}{2n}\sin\left(\frac{k\pi}{n}\right)\), where \(n\) runs through the positive even integers. Find \(S\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Take \(\Delta x=\pi/n\). The sine is evaluated at the right endpoints \(k\Delta x\). With \(3n/2\) subintervals the last endpoint is \(3\pi/2\), and the factor \(\pi/(2n)\) is half the width.

The limit is therefore \(\tfrac12\int_0^{3\pi/2}\sin x\,dx\). Using the antiderivative \(-\cos x\) gives \((0-(-1))/2=1/2\). Hence \(S=2022/2=1011\). Since \(1011=6(168)+3\), the remainder is \(3\).`,
  },
  {
    id: 10964, number: 841, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 13 },
    topic: "Limits", difficulty: 3, methods: ["Logarithms", "L'Hopital's Rule"],
    question: String.raw`If \(\left(1+\frac1n\right)^{n+X_n}=e\) for all positive integers \(n\), let \(\lim_{n\to\infty}X_n=\frac ab\) where \(a\) and \(b\) are relatively prime positive integers. Find \((a+b)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Taking natural logs gives \((n+X_n)\ln(1+1/n)=1\). Set \(t=1/n\). Then \(X_n=1/\ln(1+t)-1/t\). Combine the fractions to get \([t-\ln(1+t)]/[t\ln(1+t)]\).

As \(t\to0^+\) both parts tend to zero. Applying L’Hôpital’s rule gives the ratio of \(t/(1+t)\) to \(\ln(1+t)+t/(1+t)\). Divide both by \(t/(1+t)\) to obtain \(1/[1+(1+t)\ln(1+t)/t]\). Since \(\ln(1+t)/t\to1\), the limit is \(1/2\). Thus \(a+b=1+2=3\), with remainder \(3\).`,
  },
  {
    id: 10965, number: 842, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 14 },
    topic: "Limits", difficulty: 2, methods: ["L'Hopital's Rule"],
    question: String.raw`Let \(L=\lim_{x\to0}\frac{\int_0^{x^2}\cos(t^2)\,dt}{x\sin x}\). Find \(136L\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`The numerator and denominator both tend to zero. By the Fundamental Theorem of Calculus and the chain rule, the derivative of the numerator is \(2x\cos((x^2)^2)=2x\cos(x^4)\). The denominator has derivative \(\sin x+x\cos x\).

Apply L’Hôpital’s rule and divide both derivatives by \(x\) for \(x\ne0\). The ratio becomes \(2\cos(x^4)/[(\sin x)/x+\cos x]\). Its limit is \(2/(1+1)=1\). Therefore \(136L=136=6(22)+4\), giving remainder \(4\).`,
  },
  {
    id: 10966, number: 843, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 15 },
    topic: "Implicit Differentiation", difficulty: 3, methods: ["Continued Fractions"],
    question: String.raw`For \(y>0\), let \(x=y+\frac{1}{y+\frac{1}{y+\cdots}}\) be the value of the convergent infinite continued fraction. If \(\frac{dy}{dx}=ax^2+by^2-cxy\) holds for all such \(y\), where \(a,b,c\) are coprime positive integers, find \((a+3b+2c)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`The denominator of the first fraction repeats the entire expression, so \(x=y+1/x\). Rearranging gives \(y=x-1/x\), and differentiating gives \(dy/dx=1+1/x^2\).

To express this in the requested form use \(1=x(x-y)\) and \(1/x=x-y\). Thus \(1+1/x^2=x(x-y)+(x-y)^2\), which expands to \(2x^2+y^2-3xy\). The coefficients are determined because dividing by \(x^2\) gives a polynomial in the varying ratio \(y/x\).

Hence \(a=2\), \(b=1\), and \(c=3\). The expression equals \(2+3+6=11\), leaving remainder \(5\).`,
  },
  {
    id: 10967, number: 844, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 16 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Tangency"],
    question: String.raw`Let \((x_i,y_i)\) be all points on the parabola \(x^2=4y\) at which the normal line passes through \((1,2)\). Find \(\left(\sum_i(x_i^2+y_i^2)\right)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`Write a point of the parabola as \((2t,t^2)\). Its tangent slope is \(x/2=t\). At \(t=0\) the normal is the vertical line \(x=0\), which misses \((1,2)\). For \(t\ne0\) the normal slope is \(-1/t\).

Substituting \((1,2)\) in the normal line gives \(2-t^2=-(1-2t)/t\). Multiplication by \(t\) simplifies this to \(t^3=1\). Thus the only real possibility is \(t=1\), with point of normal contact \((2,1)\).

We count the point where the line is normal, so another crossing of the line and parabola does not contribute. The sum is \(2^2+1^2=5\), whose remainder is \(5\).`,
  },
  {
    id: 10968, number: 845, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 17 },
    topic: "Function Analysis", difficulty: 2, methods: ["Critical Points"],
    question: String.raw`If \(f(x)=Ax^3+Bx^2+C\) has a local extremum at \((2,11)\) and an inflection point at \((1,5)\), find \(|C|^2(|A+1|^2+|B+1|^2)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`At the extremum \(f'(2)=12A+4B=0\), so \(B=-3A\). The inflection condition \(f''(1)=6A+2B=0\) gives the same relation. We also have \(8A+4B+C=11\) and \(A+B+C=5\) from the two points.

Substituting \(B=-3A\) gives \(-4A+C=11\) and \(-2A+C=5\). Subtracting gives \(-2A=6\), hence \(A=-3\), \(B=9\), and \(C=-1\). Indeed \(f''(x)=18(1-x)\) changes sign at \(1\) and is negative at \(2\).

The requested number is \(1(4+100)=104\). Since \(104=6(17)+2\), the remainder is \(2\).`,
  },
  {
    id: 10969, number: 846, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 18 },
    topic: "Optimization", difficulty: 1, methods: ["First Derivative Test"],
    question: String.raw`A point moves along the \(x\)-axis such that its velocity at time \(t\), where \(t>0\), is \(v(t)=\frac{\ln t}{t}\). At what value of \(\ln t\) is \(v\) maximized?`,
    choices: ["There is no maximum", String.raw`\(0\)`, String.raw`\(0.5\)`, String.raw`\(1\)`, "NOTA"], answer: "D",
    solution: String.raw`The quotient rule gives \(v'(t)=(1-\ln t)/t^2\). The denominator is positive, so the sign depends on \(1-\ln t\). This expression vanishes when \(\ln t=1\), or \(t=e\).

The velocity increases for \(0<t<e\) and decreases for \(t>e\), so this critical point is the global maximum. The question asks for the logarithm of the time, giving \(\ln e=1\).`,
  },
  {
    id: 10970, number: 847, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 19 },
    topic: "Improper Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Let \(I=\int_{-\infty}^\infty\frac{1}{\pi(e^x+e^{-x})}\,dx\). Find \(I^{-1}\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`Multiply numerator and denominator by \(e^x\). The integrand becomes \(e^x/[\pi(1+e^{2x})]\). With \(u=e^x\), we have \(du=e^x\,dx\), and the limits become \(0\) and \(\infty\).

Thus \(I=\frac1\pi\int_0^\infty\frac{du}{1+u^2}\). The antiderivative \(\arctan u\) goes from \(0\) to the finite limiting value \(\pi/2\), giving \(I=1/2\). The reciprocal is \(2\), with remainder \(2\).`,
  },
  {
    id: 10971, number: 848, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 20 },
    topic: "Improper Integrals", difficulty: 2, methods: ["Trigonometric Substitution"],
    question: String.raw`Assuming \(31<\pi^3<32\), let \(I=\int_0^1 x^{-1/2}(1-x)^{-1/2}\,dx\). What is \(\lfloor I^3\rfloor\bmod 6\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`Both endpoints are improper. Work first inside \((0,1)\) and put \(x=\sin^2\theta\) with \(0<\theta<\pi/2\). Then \(dx=2\sin\theta\cos\theta\,d\theta\), while \(\sqrt{x(1-x)}=\sin\theta\cos\theta\).

The factors cancel, leaving the constant integrand \(2\). Taking the endpoint limits gives \(I=\int_0^{\pi/2}2\,d\theta=\pi\). Since \(31<\pi^3<32\), its floor is \(31\). The remainder on division by \(6\) is \(1\), so choose NOTA.`,
  },
  {
    id: 10972, number: 849, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 21 },
    topic: "Improper Integrals", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Let \(I=\int_1^\infty\frac{2x^3-1}{x^6+2x^3+9x^2+1}\,dx\). Use \(u=x^2+1/x\) to write \(I=\frac\pi6-\frac AB\arctan\left(\frac CD\right)\), taking the coefficient and the lower-endpoint argument directly from the arctangent antiderivative as reduced positive fractions. Find \((A+B^2+C^3+D^4)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Divide the numerator and denominator by \(x^2\). The numerator becomes \(2x-1/x^2\), precisely \(du/dx\). The denominator becomes \((x^2+1/x)^2+9=u^2+9\). At \(x=1\), \(u=2\), and \(u\) increases without bound.

The transformed integral is \(\int_2^\infty du/(u^2+9)\). An antiderivative is \(\frac13\arctan(u/3)\). Its upper limit is \(\pi/6\), and its lower value is \(\frac13\arctan(2/3)\).

Hence \((A,B,C,D)=(1,3,2,3)\). The expression is \(1+9+8+81=99\), and \(99=6(16)+3\). The remainder is \(3\).`,
  },
  {
    id: 10973, number: 850, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 22 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Symmetry", "Double-Angle Identity"],
    question: String.raw`Let \(I=\int_0^{\pi/2}x\left|\sin^2 x-\frac12\right|\,dx\). Find \(\frac{104I}{\pi}\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`The double-angle identity gives \(|\sin^2 x-1/2|=|\cos(2x)|/2\). Substituting \(u=2x\) gives \(I=J/8\) where \(J=\int_0^\pi u|\cos u|\,du\). The factor \(1/8\) includes one half each from the identity, \(x=u/2\), and \(dx=du/2\).

Reflect the interval by replacing \(u\) with \(\pi-u\). Since \(|\cos(\pi-u)|=|\cos u|\), adding the original and reflected integrals gives \(2J=\pi\int_0^\pi|\cos u|\,du\). Each half of the interval contributes \(1\) to the last integral, so \(J=\pi\).

Thus \(I=\pi/8\) and \(104I/\pi=104/8=13\). The remainder is \(1\), which is absent from the choices. Choose NOTA.`,
  },
  {
    id: 10974, number: 851, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 23 },
    topic: "Definite Integrals", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Let \(u=x-\lfloor x\rfloor\) and \(I=\int_0^5\frac{\arctan u}{1+u^2}\,dx\). Find \(\left(1+\left(\frac{I}{10\pi^2}\right)^{-1}\right)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`On each interval \([k,k+1)\) the fractional part is \(u=x-k\), so \(du=dx\) and \(u\) runs from \(0\) toward \(1\). The values at isolated endpoints do not change the integral. All five unit intervals therefore make the same contribution.

For one interval use \(v=\arctan u\) so \(dv=du/(1+u^2)\). The resulting integral is \(\int_0^{\pi/4}v\,dv=\pi^2/32\). Thus \(I=5\pi^2/32\) and \(I/(10\pi^2)=1/64\). Taking the reciprocal and adding \(1\) gives \(65\), leaving remainder \(5\).`,
  },
  {
    id: 10975, number: 852, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 24 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Integral Properties"],
    question: String.raw`Let \(f(x)=\max\{\sin x,\arcsin(\sin x)\}\). For nonnegative integers \(n\), let \(I_n=\int_0^{2n\pi}f(x)\,dx\). If \(I_{2023}-I_{2022}=\frac{\pi^2-a}{b}\) for positive integers \(a,b\), find \((1+b^a)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`The integrand repeats every \(2\pi\), so the difference is the integral over one full period \([0,2\pi]\). For \(0\le t\le1\), \(\arcsin t\ge t\) because its derivative is at least \(1\) in the interior and it starts at zero. For negative \(t\) the inequality reverses by oddness.

On \([0,\pi]\) the maximum is therefore \(\arcsin(\sin x)\). It equals \(x\) up to \(\pi/2\) and \(\pi-x\) afterwards. Its graph there is a triangle of base \(\pi\) and height \(\pi/2\), with area \(\pi^2/4\). On \([\pi,2\pi]\) the maximum is \(\sin x\), whose integral is \(-2\).

The difference is \(\pi^2/4-2=(\pi^2-8)/4\), giving \(a=8\), \(b=4\). Since \(4^2\equiv4\pmod6\), all positive powers of \(4\) leave remainder \(4\). Adding one gives \(5\).`,
  },
  {
    id: 10976, number: 853, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 25 },
    topic: "Limits", difficulty: 1, methods: ["L'Hopital's Rule"],
    question: String.raw`Let \(L=\lim_{x\to0}\left(\frac{e^{2x}-1}{\tan x}\right)\). Find \(L\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`As \(x\to0\), both \(e^{2x}-1\) and \(\tan x\) approach zero. L’Hôpital’s rule applies, with numerator derivative \(2e^{2x}\) from the chain rule and denominator derivative \(\sec^2 x\).

The new ratio approaches \(2e^0/\sec^2 0=2/1=2\). Hence \(L=2\), and dividing \(2\) by \(6\) leaves remainder \(2\).`,
  },
  {
    id: 10977, number: 854, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 26 },
    topic: "Derivatives", difficulty: 2, methods: ["Logarithmic Differentiation"],
    question: String.raw`What does \(f'(1)\) equal if \(f(x)=(x^2+1)^{2-3x}\)?`,
    choices: [String.raw`\(-0.5\ln(8e)\)`, String.raw`\(-0.5\ln(8/e)\)`, String.raw`\(-1.5\ln2\)`, String.raw`\(-0.5\)`, "NOTA"], answer: "A",
    solution: String.raw`The base and exponent both depend on \(x\). Taking logarithms gives \(\ln f(x)=(2-3x)\ln(x^2+1)\). The product rule then gives \(f'(x)/f(x)=-3\ln(x^2+1)+(2-3x)\frac{2x}{x^2+1}\).

At \(x=1\), the right side becomes \(-3\ln2-1\), and \(f(1)=2^{-1}=1/2\). Multiplying by \(f(1)\) gives \(f'(1)=-\tfrac12(3\ln2+1)\). Since \(3\ln2+1=\ln(8e)\), the result is \(-0.5\ln(8e)\).`,
  },
  {
    id: 10978, number: 855, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 27 },
    topic: "Optimization", difficulty: 3, methods: ["First Derivative Test"],
    question: String.raw`Let \(c\) minimize the total area between \(f(x)=\frac{x^3}{3}-x^2+c\) and the \(x\)-axis from \(x=0\) to \(x=2\). Given \(c=\frac ab\) for coprime positive integers \(a,b\), find \((a+b)\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "D",
    solution: String.raw`Write \(g(x)=x^2-x^3/3\). The area is \(\int_0^2|c-g(x)|\,dx\). Since \(g'(x)=x(2-x)>0\) inside the interval, \(g\) increases from \(0\) to \(4/3\). Outside that range, moving \(c\) toward the range decreases every distance.

For \(0<c<4/3\), let \(r\) be the unique point with \(g(r)=c\). The area is the integral of \(c-g(x)\) from \(0\) to \(r\), plus that of \(g(x)-c\) from \(r\) to \(2\). Differentiating with respect to \(c\) gives \(r-(2-r)=2r-2\). The moving boundary terms vanish since the integrands are zero at \(r\).

As \(c\) increases, \(r\) increases. The derivative changes from negative to positive at \(r=1\), so the minimum occurs at \(c=g(1)=1-1/3=2/3\). Thus \(a+b=5\), leaving remainder \(5\).`,
  },
  {
    id: 10979, number: 856, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 28 },
    topic: "Optimization", difficulty: 2, methods: ["Second Derivative Test"],
    question: String.raw`For what value of \(k\) will \(x+\frac{k}{x}\) have a relative minimum at \(x=-2\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`For \(f(x)=x+k/x\), the derivative is \(f'(x)=1-k/x^2\). The function is differentiable at \(-2\), so any local minimum there requires \(1-k/4=0\). This leaves \(k=4\) as the only candidate.

Now check the type of critical point. The second derivative is \(2k/x^3\). For \(k=4\) it equals \(8/(-8)=-1\) at \(-2\), so the point is a local maximum. No value of \(k\) produces the required minimum. Choose NOTA.`,
  },
  {
    id: 10980, number: 857, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 29 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`Let \(S=\int_{-1}^3\sqrt{1+a^2-2a}\,da\). Find \(S\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`Complete the square to obtain \(1+a^2-2a=(a-1)^2\). The principal square root is \(|a-1|\), which changes formula at \(a=1\).

From \(-1\) to \(1\) the graph decreases linearly from \(2\) to \(0\). From \(1\) to \(3\) it increases linearly back to \(2\). Each triangle has base \(2\) and height \(2\), so each contributes \(2\) square units. Their sum is \(S=4\), leaving remainder \(4\).`,
  },
  {
    id: 10981, number: 858, division: "Mu",
    source: { competition: "2022 March Regional", event: "Calculus Individual", questionNumber: 30 },
    topic: "Combinatorics", difficulty: 1, methods: [],
    question: String.raw`Let \(n\) be the number of distinct letters in “American Heritage Palm Beach,” ignoring spaces and capitalization. Find \(n\bmod 6\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "E",
    solution: String.raw`Count a letter only on its first appearance. “American” gives seven letters, \(a,m,e,r,i,c,n\). “Heritage” adds \(h,t,g\), because its other letters have already appeared.

“Palm” adds \(p,l\), and “Beach” adds just \(b\). Thus \(n=7+3+2+1=13\). Since \(13=6(2)+1\), its remainder is \(1\), so choose NOTA.`,
  },
];
