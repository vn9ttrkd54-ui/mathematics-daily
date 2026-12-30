import type { Question } from "@/types/question";

export const alphaMar2022Questions: Question[] = [
  {
    id: 20931, number: 868, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 1 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Which formula gives the least positive period for every allowed value of the constants in \(f(x)=\gamma\sin(x\pm\phi-\theta+\gamma x-2\pi)\), where \(\theta,\phi\), and \(\gamma\) are constants and \(\log\gamma\) is a real number? Use either fixed choice of sign.`,
    choices: [String.raw`\(2\pi\)`, String.raw`\(\pi\)`, String.raw`\(\frac{2\pi}{\gamma}\)`, String.raw`\(\frac{2\pi}{1+\gamma}\)`, "NOTA"], answer: "D",
    solution: String.raw`The real logarithm requires \(\gamma>0\), so the amplitude is nonzero. Combine the two terms containing \(x\) inside the sine to get \((1+\gamma)x\). All other terms in the argument are constant for either choice of sign.

Increasing \(x\) by \(T\) increases the argument by \((1+\gamma)T\). The least positive change in argument that repeats the whole sine wave is \(2\pi\). Since \(1+\gamma>0\), solving \((1+\gamma)T=2\pi\) gives \(T=\frac{2\pi}{1+\gamma}\).`,
  },
  {
    id: 20932, number: 869, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`Let \(f(x)=2\sin\left(\frac{2\pi}{3}x-\frac{\pi}{12}\right)-4\). Suppose \(P\) is the period of \(f(x)\), \(A\) the amplitude, \(B\) the phase shift as written, and \(L\) the vertical shift. Find the value of \(PABLA\).`,
    choices: [String.raw`\(0\)`, String.raw`\(-2\)`, String.raw`\(2\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "E",
    solution: String.raw`The coefficient of \(x\) inside the sine is \(\frac{2\pi}{3}\). Divide the usual sine period \(2\pi\) by this coefficient to get \(P=3\). The factor \(2\) in front gives amplitude \(A=2\), and the constant outside gives vertical shift \(L=-4\).

To find the phase shift, factor out the coefficient of \(x\). The argument becomes \(\frac{2\pi}{3}(x-\frac18)\) because \(\frac{2\pi}{3}\cdot\frac18=\frac{\pi}{12}\). This is a shift to the right, so \(B=\frac18\).

The product contains \(A\) twice. Therefore \(PABLA=3\cdot2\cdot\frac18\cdot(-4)\cdot2=-6\). This is NOTA.`,
  },
  {
    id: 20933, number: 870, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 3 },
    topic: "Hyperbolic Functions", difficulty: 2, methods: ["Substitution", "Quadratic Formula"],
    question: String.raw`Given that \(\cosh x=\frac{e^x+e^{-x}}2\), find the sum of all real values of \(x\) such that \(\cosh x=2\).`,
    choices: [String.raw`\(4\)`, String.raw`\(0\)`, "No such values exist", String.raw`\(\ln(2+\sqrt3)\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(u=e^x\), so \(u>0\) and \(e^{-x}=1/u\). Substituting into the given definition gives \(\frac12(u+1/u)=2\). Multiplying by \(2u\) and moving all terms to one side yields \(u^2-4u+1=0\).

By the quadratic formula, \(u=\frac{4\pm\sqrt{12}}2=2\pm\sqrt3\). Both values are positive, since \(\sqrt3<2\). Each therefore gives one real value of \(x\) by taking a natural logarithm.

The sum is \(\ln(2+\sqrt3)+\ln(2-\sqrt3)\). The arguments multiply to \(4-3=1\), so the logarithms add to \(\ln1=0\).`,
  },
  {
    id: 20934, number: 871, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 4 },
    topic: "Trigonometry", difficulty: 3, methods: ["Symmetry", "Trigonometric Identities"],
    question: String.raw`We say a function \(f(x)\) is symmetric along an interval \((a,b)\) if \(f(x)=f(a+b-x)\) for every \(x\) in that interval. Let \(n\) be an arbitrary positive integer. Which of the following are symmetric along the given interval?

I. \(\ln(\sin x)\) on \((0,\pi)\)

II. \(\ln(\cos x)\) on \((0,\frac{\pi}{2})\)

III. \(\cos x\) on \((0,\pi)\)

IV. \(\sqrt{\tan x}+\sqrt{\cot x}\) on \((0,\frac{\pi}{2})\)

V. \(\frac{1}{\sin^n x+\cos^n x}\) on \((0,\frac{\pi}{2})\)

VI. \(\sin^n x\cos^{2n}x\) on \((0,\pi)\)`,
    choices: ["I, II, III", "III only", "I, V, VI", "III, IV, V, VI", "NOTA"], answer: "E",
    solution: String.raw`On \((0,\pi)\) the reflection replaces \(x\) by \(\pi-x\). Sine stays the same and cosine changes sign. This preserves I because \(\sin x>0\) throughout that interval. It rules out III because, for example, the cosines of \(\pi/3\) and \(2\pi/3\) have opposite signs. It preserves VI because the power \(2n\) removes the sign change in cosine.

On \((0,\pi/2)\) the reflection replaces \(x\) by \(\pi/2-x\). Sine and cosine swap, as do tangent and cotangent. In II the logarithm changes to \(\ln(\sin x)\), which differs from \(\ln(\cos x)\) at \(x=\pi/6\). Thus II fails.

In IV the two square roots simply exchange positions, leaving the sum unchanged. In V the two terms in the denominator exchange positions, leaving the reciprocal unchanged as well.

Exactly I, IV, V, and VI are symmetric. No choice lists that group, so the answer is NOTA.`,
  },
  {
    id: 20935, number: 872, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`What is the reference angle for \(1989^\circ\)?`,
    choices: [String.raw`\(72^\circ\)`, String.raw`\(22^\circ\)`, String.raw`\(9^\circ\)`, String.raw`\(48^\circ\)`, "NOTA"], answer: "C",
    solution: String.raw`Remove whole turns of \(360^\circ\) until the angle lies between \(0^\circ\) and \(360^\circ\). Five turns total \(1800^\circ\), leaving \(1989^\circ-1800^\circ=189^\circ\).

The terminal side lies in quadrant III, just past the negative \(x\)-axis. The reference angle is the acute angle it makes with that axis, which is \(189^\circ-180^\circ=9^\circ\).`,
  },
  {
    id: 20936, number: 873, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 6 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Euler's Formula"],
    question: String.raw`Let \(z=\left(1+e^{\pi i/3}\right)^5\). Find \(\lvert z\rvert\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\sqrt3\)`, String.raw`\(32\)`, String.raw`\(9\sqrt3\)`, "NOTA"], answer: "D",
    solution: String.raw`First find the modulus of \(w=1+e^{\pi i/3}\). By Euler’s formula, \(e^{\pi i/3}=\cos(\pi/3)+i\sin(\pi/3)\), so \(w=\frac32+\frac{\sqrt3}{2}i\).

The square of the modulus is the sum of the squares of the real and imaginary parts. Thus \(\lvert w\rvert^2=\frac94+\frac34=3\), giving \(\lvert w\rvert=\sqrt3\).

Moduli multiply when complex numbers are multiplied. Since \(z=w^5\), we get \(\lvert z\rvert=(\sqrt3)^5=9\sqrt3\).`,
  },
  {
    id: 20937, number: 874, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 7 },
    topic: "Limits", difficulty: 1, methods: ["Removable Discontinuity"],
    question: String.raw`Evaluate the following limit. \(\displaystyle\lim_{x\to0}\frac{x}{x}\)`,
    choices: ["DNE", String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, "NOTA"], answer: "D",
    solution: String.raw`Direct substitution produces \(0/0\), but a limit depends on the values near \(0\). At every nonzero \(x\) we can cancel the common factor \(x\), leaving \(\frac{x}{x}=1\).

For both negative and positive \(x\) approaching \(0\), the quotient stays equal to \(1\). Both one-sided limits are therefore \(1\), so the two-sided limit exists and equals \(1\) even though the quotient is undefined at \(0\).`,
  },
  {
    id: 20938, number: 875, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 8 },
    topic: "Sequences and Series", difficulty: 2, methods: ["Partial Fractions", "Telescoping"],
    question: String.raw`Evaluate \(\displaystyle\sum_{n=0}^{\infty}\frac1{(n+2)(n+1)}\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(\frac32\)`, String.raw`\(\infty\)`, "NOTA"], answer: "B",
    solution: String.raw`The denominator contains consecutive integers, so try subtracting their reciprocals. Putting \(\frac1{n+1}-\frac1{n+2}\) over a common denominator gives the numerator \((n+2)-(n+1)=1\), exactly what we need.

Consider the finite sum through \(n=N\). Its first terms are \((1-\frac12)+(\frac12-\frac13)+(\frac13-\frac14)\). Each negative fraction cancels with the positive fraction in the next term.

The first positive term and the last negative term survive, so the partial sum is \(1-\frac1{N+2}\). Letting \(N\) grow without bound makes the fraction approach zero. The infinite series sums to \(1\).`,
  },
  {
    id: 20939, number: 876, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 9 },
    topic: "Trigonometry", difficulty: 3, methods: ["Inverse Functions", "Double-Angle Identity"],
    question: String.raw`Which of the following is equivalent to \(\tan^{-1}x\) for all real \(x\)? Use the principal inverse trigonometric functions, with \(\cot^{-1}x\) in \((0,\pi)\). In the choices, \(r=\sqrt{1+x^2}\).`,
    choices: [String.raw`\(\frac{\pi}{2}+\cot^{-1}x\)`, String.raw`\(\sin^{-1}\!\left(r\right)\)`, String.raw`\(2\tan^{-1}\!\left(r+x\right)-\frac{\pi}{2}\)`, String.raw`\(\cos^{-1}\!\left(\frac{x}{r}\right)\)`, "NOTA"], answer: "C",
    solution: String.raw`At \(x=0\), the target is \(\tan^{-1}0=0\). Choice A gives \(\pi\), and B and D each give \(\pi/2\). This leaves C to verify for all real \(x\).

Set \(u=\sqrt{1+x^2}+x\). Since \(\sqrt{1+x^2}>\lvert x\rvert\), we have \(u>0\). Therefore \(v=\tan^{-1}u\) lies in \((0,\pi/2)\), and the expression \(\theta=2v-\pi/2\) in C lies in \((-\pi/2,\pi/2)\). This range will let us recover \(\theta\) from its tangent.

Use \(\tan(2v-\pi/2)=-\cot(2v)\). The double-angle identities give \(\sin(2v)=2\sin v\cos v\) and \(\cos(2v)=\cos^2v-\sin^2v\). In \(-\frac{\cos(2v)}{\sin(2v)}\), divide both numerator and denominator by \(\cos^2v\). Since \(\tan v=u\), this gives \(\tan\theta=\frac{u^2-1}{2u}=\frac12(u-1/u)\).

The conjugate \(\sqrt{1+x^2}-x\) multiplies \(u\) to give \(1\), so it equals \(1/u\). Subtraction yields \(u-1/u=2x\). Thus \(\tan\theta=x\), and the range already established forces \(\theta=\tan^{-1}x\). Choice C works for every real \(x\).`,
  },
  {
    id: 20940, number: 877, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 10 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Inverse"],
    question: String.raw`Da Stow is solving the following system of equations by use of several methods.

\(\begin{aligned}13x-14y&=21\\6x-8y&=11\end{aligned}\)

One of the methods he uses involves writing the system as \(\mathbf A\mathbf x=\mathbf B\) for a \(2\times2\) matrix \(\mathbf A\), a \(2\times1\) matrix \(\mathbf x\), and a \(2\times1\) matrix \(\mathbf B\). He finds that \(\mathbf x=\mathbf B\mathbf A^{-1}\) and \(\mathbf x=\begin{bmatrix}\alpha\\\beta\end{bmatrix}\) for rational numbers \(\alpha,\beta\). What is wrong with Da Stow’s approach?`,
    choices: [String.raw`There is nothing wrong with his approach and \(\mathbf x=\begin{bmatrix}7/10\\-17/20\end{bmatrix}\)`, String.raw`\(\mathbf x\) is actually \(\mathbf A^{-1}\mathbf B\)`, String.raw`Since \(\mathbf B\mathbf A^{-1}=\mathbf A^{-1}\mathbf B\), Da Stow is still correct`, String.raw`\(\mathbf x^{-1}\) is actually \((\mathbf A^{-1}\mathbf B)^{-1}\)`, "NOTA"], answer: "B",
    solution: String.raw`The coefficient matrix has determinant \(13(-8)-(-14)(6)=-20\), so it has an inverse. To cancel \(\mathbf A\) in \(\mathbf A\mathbf x=\mathbf B\), multiply both sides on the left by \(\mathbf A^{-1}\).

The left side becomes \((\mathbf A^{-1}\mathbf A)\mathbf x=\mathbf x\). Therefore \(\mathbf x=\mathbf A^{-1}\mathbf B\), as in B. This product has dimensions \((2\times2)(2\times1)\) and produces a column vector.

In the reverse order, the inner dimensions of \((2\times1)(2\times2)\) disagree, so Da Stow’s product is undefined. The numbers in A do satisfy the two equations, but the claimed method cannot produce them. The same dimension error rules out C, and a \(2\times1\) column has no ordinary matrix inverse as required by D.`,
  },
  {
    id: 20941, number: 878, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 11 },
    topic: "Algebra", difficulty: 2, methods: ["Partial Fractions", "Substitution"],
    question: String.raw`Peter the partial fractioning Pterodactyl needs help with a unique partial fraction decomposition problem. He needs to decompose \(-\frac{2t}{(t^4+1)(t+1)}\). Peter has a problem, though. He cannot factor \(t^4+1\) (some of you may know the factoring trick to factor this but ignore that), so he proceeds as follows.

\(-\frac{2t}{(t+1)(t^4+1)}=\frac{A}{t+1}+\frac{f(t)}{t^4+1}\)

By some miracle, Peter can solve his unique problem by choosing a polynomial \(f(t)\) and a constant \(A\). What is the value of \(f(1)\)?`,
    choices: [String.raw`\(2\)`, String.raw`\(1\)`, String.raw`\(-2\)`, String.raw`\(-1\)`, "NOTA"], answer: "C",
    solution: String.raw`Clear the denominators by multiplying by \((t+1)(t^4+1)\). This gives \(-2t=A(t^4+1)+(t+1)f(t)\). Both sides are polynomials that agree for infinitely many values of \(t\), so they are identical. In particular, we can now use \(t=-1\) even though it was excluded from the original fraction.

At \(t=-1\) the term containing \(f\) vanishes, leaving \(2=2A\). Thus \(A=1\).

We only need \(f(1)\), so substitute \(t=1\) directly into the polynomial identity. It gives \(-2=2+2f(1)\). Subtracting \(2\) and dividing by \(2\) yields \(f(1)=-2\).`,
  },
  {
    id: 20942, number: 879, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 12 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`Find the sum of the real solutions for \(x\) in the following equation. \(\log_2x+\log_2(x-3)=2\)`,
    choices: [String.raw`\(3\)`, String.raw`\(-3\)`, String.raw`\(4\)`, String.raw`\(2\)`, "NOTA"], answer: "C",
    solution: String.raw`The logarithms require both \(x>0\) and \(x-3>0\), so keep only solutions with \(x>3\). By the product rule the left side is \(\log_2(x(x-3))\).

Converting to exponential form gives \(x(x-3)=2^2=4\). Rearranging and factoring gives \((x-4)(x+1)=0\), so the candidates are \(4\) and \(-1\).

The negative root is outside the domain. At \(x=4\) the two logs are \(2\) and \(0\), as needed. With only one valid root, the sum is \(4\).`,
  },
  {
    id: 20943, number: 880, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 13 },
    topic: "Sequences and Series", difficulty: 3, methods: ["Infinite Geometric Series"],
    question: String.raw`Let \(f(x)\) be a function defined on \(x=0,1,2,\ldots\). We define \(\mu(x\,;\,f(x))=\displaystyle\sum_{x=0}^{\infty}xf(x)\). Let \(f(x)=\frac1{2^x}\) for \(x=0,1,2,\ldots\). Find the value of \(\mu(x\,;\,f(x))\).`,
    choices: [String.raw`\(4\)`, String.raw`\(3\)`, String.raw`\(2\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`The \(x=0\) term vanishes. Write the desired sum as \(S=\frac12+\frac24+\frac38+\frac4{16}+\cdots\). To justify subtracting infinite sums, first check convergence. The ratio of consecutive terms is \(\frac{x+1}{2x}\le\frac34\) for \(x\ge2\). From there the terms are bounded by a convergent geometric series of ratio \(\frac34\).

Halving the sum shifts all its denominators one place. We get \(\frac S2=\frac14+\frac28+\frac3{16}+\cdots\). Subtract this series from the original. At each denominator \(2^x\) the numerator left over is \(x-(x-1)=1\).

The result is \(\frac S2=\frac12+\frac14+\frac18+\cdots\). This is a geometric series with first term and ratio both \(\frac12\), so its sum is \(\frac{1/2}{1-1/2}=1\). Doubling gives \(S=2\).`,
  },
  {
    id: 20944, number: 881, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 14 },
    topic: "Sequences and Series", difficulty: 3, methods: ["Power Series"],
    question: String.raw`Let \(g(x)=\frac{e^{-10}10^x}{x!}\) for \(x=0,1,2,\ldots\). Define \(\mu(h(x)\,;\,g(x))=\displaystyle\sum_{x=0}^{\infty}h(x)g(x)\) whenever the sum converges. Let \(M(t)=\mu(e^{tx}\,;\,g(x))\). Find the value of \(M(1)\).`,
    choices: [String.raw`\(e^{10}\)`, String.raw`\(e^{10(e-1)}\)`, String.raw`\(1\)`, String.raw`\(e\)`, "NOTA"], answer: "B",
    solution: String.raw`At \(t=1\), the weight \(e^{tx}\) becomes \(e^x\). Substitute into the defining sum to get \(M(1)=\sum_{x=0}^{\infty}e^x\frac{e^{-10}10^x}{x!}\).

The factor \(e^{-10}\) is independent of \(x\), so pull it outside. The other two powers have the same exponent, giving \(e^x10^x=(10e)^x\). Thus \(M(1)=e^{-10}\sum_{x=0}^{\infty}\frac{(10e)^x}{x!}\).

The denominator \(x!\) and the initial index \(0\) match the exponential series \(e^u=\sum_{k=0}^{\infty}\frac{u^k}{k!}\), which converges for every real \(u\). With \(u=10e\) the sum is \(e^{10e}\). Multiplying the exponentials adds their exponents, so \(M(1)=e^{-10+10e}=e^{10(e-1)}\).`,
  },
  {
    id: 20945, number: 882, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 15 },
    topic: "Algebra", difficulty: 1, methods: ["Mathematical Induction"],
    question: String.raw`Consider using induction to prove the following statement. For any nonnegative integer \(n\), \(\displaystyle\sum_{k=0}^n\binom nk=2^n\). Which of the following would be the initial case/base case?`,
    choices: [String.raw`Showing that the statement is true at \(n=100\)`, String.raw`Showing that the statement is true at \(n=-1\)`, String.raw`Showing that the statement is true at \(n=0,1,\ldots\)`, String.raw`Showing that the statement is true at \(n=0\)`, "NOTA"], answer: "D",
    solution: String.raw`Induction begins with the smallest integer covered by the claim. The nonnegative integers start at \(0\), so the initial case is \(n=0\).

Check it directly. There is only one term on the left, \(\binom00=1\), since there is one way to choose nothing from an empty set. The right side is \(2^0=1\) as well.

Starting at \(100\) would skip all smaller nonnegative integers, and \(-1\) is outside the stated range. Checking \(0,1,\ldots\) would mean proving the entire statement. The single base case is D.`,
  },
  {
    id: 20946, number: 883, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 16 },
    topic: "Algebra", difficulty: 2, methods: ["Mathematical Induction"],
    question: String.raw`Consider using induction to prove the following statement. For any nonnegative integer \(n\), \(\displaystyle\sum_{k=0}^n\binom nk=2^n\). Which of the following is NOT a valid induction step starting from the base case \(n=0\)? Take \(m\) to be any integer for which both indices in the choice are nonnegative.`,
    choices: [String.raw`Assuming that the statement is true at \(n=m-1\) and then showing it is true for \(n=m\)`, String.raw`Assuming that the statement is false at \(n=m+1\) and then showing it is false for \(n=m\)`, String.raw`Assuming that the statement is false at \(n=m\) and then showing it is false for \(n=m+1\)`, String.raw`Assuming that the statement is true at \(n=m\) and then showing it is true for \(n=m+1\)`, "NOTA"], answer: "C",
    solution: String.raw`Call the claim at index \(n\) the statement \(P(n)\). Starting from \(P(0)\), we need a way to go from each true statement to the next one. Choice D does exactly this by proving \(P(m)\Rightarrow P(m+1)\). A makes the same step with the indices shifted down by one.

Choice B proves the contrapositive of D. If failure at \(m+1\) would force failure at \(m\), then truth at \(m\) rules out failure at \(m+1\). Thus B also moves truth forward.

Choice C instead says that failure at \(m\) forces failure at \(m+1\). Its contrapositive moves truth backward, from \(m+1\) to \(m\). Knowing the statement is true at \(0\) would give no way to deduce it is true at \(1\). Hence C is the invalid step.`,
  },
  {
    id: 20947, number: 884, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 17 },
    topic: "Parametric", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Suppose I have the parametric equations \(x=\cos^n t\) and \(y=\sin^n t\) for a positive integer \(n\). The Cartesian relation can be written as \(x^\alpha+y^\alpha=\beta\) with \(\alpha,\beta>0\). For even \(n\), restrict to \(x,y\ge0\). Find the expression for \(\alpha/\beta\) valid for every positive integer \(n\).`,
    choices: [String.raw`\(2\)`, String.raw`\(\frac n2\)`, String.raw`\(1\)`, String.raw`\(\frac2n\)`, "NOTA"], answer: "D",
    solution: String.raw`Our goal is to recover the powers in the identity \(\cos^2t+\sin^2t=1\). Take the real \(n\)th root of each coordinate and square it. An odd root recovers the original signed value, while an even root gives its absolute value. Squaring gives the same result either way.

Thus \(x^{2/n}=\cos^2t\) and \(y^{2/n}=\sin^2t\), so \(x^{2/n}+y^{2/n}=1\). This gives \(\alpha=2/n\) and \(\beta=1\).

We can check uniqueness using two points. At \(t=0\) the point \((1,0)\) forces \(\beta=1\). At \(t=\pi/4\), both coordinates equal \(2^{-n/2}\), so \(2\cdot2^{-n\alpha/2}=1\) forces \(n\alpha/2=1\). Hence the ratio is \(\frac2n\) for every \(n\).`,
  },
  {
    id: 20948, number: 885, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 18 },
    topic: "Trigonometry", difficulty: 3, methods: ["Double-Angle Identity", "Trigonometric Identities"],
    question: String.raw`Given that \(\tan(\alpha/2)=5/4\), \(\tan(\beta/2)=3/5\), where \(\alpha\in(\frac{\pi}{2},\pi)\) and \(\beta\in(0,\pi)\), find the value of \(\sin(\alpha+\beta)\).`,
    choices: [String.raw`\(\frac{672}{697}\)`, String.raw`\(\frac{528}{697}\)`, String.raw`\(\frac{455}{697}\)`, String.raw`\(\frac{185}{697}\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(u=\tan(t/2)\). Then \(\sin(t/2)=u\cos(t/2)\) and \(1+u^2=\sec^2(t/2)\), so \(\cos^2(t/2)=1/(1+u^2)\).

In the double-angle formula for sine, \(2\sin(t/2)\cos(t/2)\) becomes \(2u\cos^2(t/2)\). Thus \(\sin t=\frac{2u}{1+u^2}\). For cosine, substitute into \(\cos t=2\cos^2(t/2)-1\) to get \(\cos t=\frac{1-u^2}{1+u^2}\).

For \(\alpha\), putting \(u=5/4\) into these fractions and clearing denominators gives \(\sin\alpha=\frac{2(5)(4)}{16+25}=\frac{40}{41}\) and \(\cos\alpha=\frac{16-25}{16+25}=-\frac9{41}\). The negative cosine agrees with quadrant II.

For \(\beta\), use \(u=3/5\) to obtain \(\sin\beta=\frac{30}{34}=\frac{15}{17}\) and \(\cos\beta=\frac{25-9}{34}=\frac8{17}\). The first two triangles show these ratios, with \(-9\) indicating a horizontal displacement to the left.

Use \(\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta\). The two products have common denominator \(41\cdot17=697\), with numerator \(40(8)-9(15)=185\). The value is \(\frac{185}{697}\).

Alternatively, set \(\theta=(\alpha+\beta)/2\). The tangent addition formula gives \(\tan\theta=\frac{5/4+3/5}{1-(5/4)(3/5)}=\frac{37}{5}\). Since \(0<\theta<\pi\) and its tangent is positive, \(\theta\) is acute. The third triangle has legs \(37\) and \(5\) with hypotenuse \(\sqrt{1394}\). Thus \(\sin(2\theta)=2\sin\theta\cos\theta=\frac{2(37)(5)}{1394}\), again \(\frac{185}{697}\).
[[solution-diagram:alpha-2022-mar-18]]`,
  },
  {
    id: 20949, number: 886, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 19 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Substitution"],
    question: String.raw`A parabola is rotated \(\frac{\pi}{4}\) radians counterclockwise about the origin and passes through the points \((8\sqrt2,8\sqrt2)\), \((\sqrt2,-\sqrt2)\), and \((-\sqrt2,\sqrt2)\). The original parabola (the one that is not rotated) can be written as \(x=ay^2+by+c\). Find the value of \(\sqrt{\left\lvert\frac ca\right\rvert}\).`,
    choices: [String.raw`\(2\)`, String.raw`\(\sqrt2\)`, String.raw`\(2\sqrt2\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`Undo the rotation by turning each point clockwise through \(\pi/4\). For a rotated point \((X,Y)\), the original coordinates are \(x=(X+Y)/\sqrt2\) and \(y=(Y-X)/\sqrt2\). These come from the rotation formulas with \(\cos(-\pi/4)=1/\sqrt2\) and \(\sin(-\pi/4)=-1/\sqrt2\).

The first point has equal coordinates, so it returns to \((16,0)\). The other two have opposite coordinates and return to \((0,-2)\) and \((0,2)\), respectively.

Substituting \((16,0)\) into \(x=ay^2+by+c\) gives \(c=16\). The other points give \(4a-2b+16=0\) and \(4a+2b+16=0\). Adding eliminates \(b\) and yields \(8a+32=0\), so \(a=-4\).

We need only \(c\) and \(a\). Their ratio is \(16/(-4)=-4\). Taking the absolute value before the square root gives \(\sqrt4=2\).`,
  },
  {
    id: 20950, number: 887, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 20 },
    topic: "Function Analysis", difficulty: 4, methods: ["Inverse Functions", "Asymptotes"],
    question: String.raw`How many of the following are true for every real number \(x\)? Work over the reals. An identity must be defined and true for every real \(x\) to count. Use principal inverse trigonometric functions.

I. \(y=\tan^{-1}x\) is bounded.

II. For periodic functions \(f(x)\) and \(g(x)\), \(f(x)+g(x)\) will also be periodic.

III. A function can never intersect its own slant asymptote.

IV. \(\sin(\cos^{-1}x)=\cos(\sin^{-1}x)=\sqrt{1-x^2}\)

V. \(\sin^{-1}(\sin x)=\cos^{-1}(\cos x)=x\)

VI. Suppose \(f(x)\) and \(g(x)\) are complementary trig functions. Then \(f^{-1}(x)+g^{-1}(x)=\frac{\pi}{2}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "A",
    solution: String.raw`I is true. The principal arctangent is defined on all real inputs and takes values strictly between \(-\pi/2\) and \(\pi/2\).

II is false. Take \(f(x)=\cos x\) and \(g(x)=\cos(\sqrt2\,x)\). Each is periodic, and their sum is \(2\) at \(0\). If the sum had a positive period \(T\), both cosines would have to equal \(1\) at \(T\), since neither exceeds \(1\). That would force \(T=2\pi m\) and \(\sqrt2\,T=2\pi n\) for positive integers \(m,n\). Dividing gives \(\sqrt2=n/m\), which is impossible.

III is false. For \(h(x)=x+\frac{x}{1+x^2}\), the difference \(h(x)-x\) approaches zero as \(x\) tends to either infinity, so \(y=x\) is a slant asymptote. Yet \(h(0)=0\), so the two graphs meet at the origin.

IV is a valid identity on \([-1,1]\), but at \(x=2\) neither inverse function has a real value and the square root is also undefined over the reals. It fails the stated requirement.

V fails at \(x=\pi\), since \(\sin^{-1}(\sin\pi)=\sin^{-1}0=0\).

VI also fails the domain requirement. Sine and cosine are complementary functions, yet their real inverses are both undefined at \(x=2\).

Only I holds for every real input, giving a count of \(1\).`,
  },
  {
    id: 20951, number: 888, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 21 },
    topic: "Trigonometry", difficulty: 2, methods: ["Half-Angle Identity"],
    question: String.raw`\(\sin^4\left(\frac{\pi}{12}\right)\) can be written as \(a+b\sqrt3\) where \(a\) and \(b\) are rational numbers in simplest form. Find the value of \(a/b\).`,
    choices: [String.raw`\(-\frac12\)`, String.raw`\(2\)`, String.raw`\(-\frac74\)`, String.raw`\(\frac74\)`, "NOTA"], answer: "C",
    solution: String.raw`The angle \(\pi/12\) is half of the familiar angle \(\pi/6\). Use \(\sin^2t=\frac{1-\cos(2t)}2\) to get \(\sin^2(\pi/12)=\frac{1-\sqrt3/2}{2}=\frac{2-\sqrt3}{4}\).

To obtain the fourth power, square this result. The numerator becomes \((2-\sqrt3)^2=4-4\sqrt3+3\), and the denominator becomes \(16\).

Thus \(a=\frac7{16}\) and \(b=-\frac4{16}=-\frac14\). Dividing cancels the common factor of \(1/16\), giving \(a/b=-\frac74\).`,
  },
  {
    id: 20952, number: 889, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 22 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Point-to-Line Distance Formula"],
    question: String.raw`Let \(A\) be the area of the triangle with vertices at \((1,1)\), \((3,1)\), and \((2,2)\) and let \(r\) be the distance from the centroid of the triangle to the line \(y=-x\). Find the value of \(2\pi rA\).`,
    choices: [String.raw`\(2\pi\)`, String.raw`\(\frac{10\pi\sqrt2}{3}\)`, String.raw`\(\frac{5\sqrt2}{3}\)`, String.raw`\(\sqrt2\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`The horizontal base runs from \((1,1)\) to \((3,1)\) and has length \(2\). The third vertex lies \(1\) unit above that base, so \(A=\frac12(2)(1)=1\).

The centroid is found by averaging each coordinate of the three vertices. Its horizontal coordinate is \((1+3+2)/3=2\) and its vertical coordinate is \((1+1+2)/3=4/3\). Thus \(C=(2,4/3)\).

The shortest distance follows the perpendicular segment from \(C\) to the line. For a line \(ax+by+c=0\), the distance from \((x_0,y_0)\) is \(\frac{\lvert ax_0+by_0+c\rvert}{\sqrt{a^2+b^2}}\). Write \(y=-x\) as \(x+y=0\), so \(a=b=1\) and \(c=0\).

Substituting gives \(r=\frac{\lvert2+4/3\rvert}{\sqrt2}=\frac{5\sqrt2}{3}\). Multiplying by \(2\pi\) and the area \(1\) gives \(\frac{10\pi\sqrt2}{3}\).
[[solution-diagram:alpha-2022-mar-22]]`,
  },
  {
    id: 20953, number: 890, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 23 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`Find the coterminal angle in \((0,2\pi)\) for the sum of the distinct solutions \(x\) in \((0,2\pi)\) of the following equation. \((\sqrt3\cos x-\sin x)(2\cos x-1)=0\)`,
    choices: [String.raw`\(\frac{\pi}{3}\)`, String.raw`\(\frac{\pi}{6}\)`, String.raw`\(\frac{5\pi}{3}\)`, String.raw`\(2\pi\)`, "NOTA"], answer: "E",
    solution: String.raw`Set each factor equal to zero. The first equation is \(\sin x=\sqrt3\cos x\). If \(\cos x=0\), then \(\sin x=\pm1\), which cannot satisfy this equation. Dividing by \(\cos x\) is therefore valid and gives \(\tan x=\sqrt3\). This occurs at \(\pi/3\) and \(4\pi/3\) in the stated interval.

The second factor gives \(\cos x=1/2\). Its reference angle is \(\pi/3\) because \(\cos(\pi/3)=1/2\). Cosine is positive in quadrants I and IV, so these roots are \(\pi/3\) and \(5\pi/3\).

The root \(\pi/3\) occurs in both lists and counts only once. Summing the three distinct roots gives \((1+4+5)\pi/3=10\pi/3\). Subtracting one full turn of \(2\pi\) leaves \(4\pi/3\), which is NOTA.`,
  },
  {
    id: 20954, number: 891, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 24 },
    topic: "Derivatives", difficulty: 1, methods: [],
    question: String.raw`Let \(f(x)\) be the fractional part of \(x\) or more explicitly \(f(x)=x-\lfloor x\rfloor\). Let \(a\) be a real number that is not an integer. What is the value of \(f'(a)\)?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(a\)`, String.raw`\(a+1\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(k=\lfloor a\rfloor\). Since \(a\) is not an integer, it lies strictly between \(k\) and \(k+1\). For every \(x\) in that same open interval, \(\lfloor x\rfloor=k\).

Near \(a\) the function is therefore just the straight line \(f(x)=x-k\), whose slope is \(1\). Equivalently, for sufficiently small nonzero \(h\) we get \(f(a+h)-f(a)=h\), so the difference quotient is \(h/h=1\). Its limit gives \(f'(a)=1\).`,
  },
  {
    id: 20955, number: 892, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 25 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`If \(\sin\alpha=\frac45\) with \(\alpha\in(\frac{\pi}{2},\pi)\) and \(\cos\beta=\frac5{13}\) with \(\beta\in(\frac{3\pi}{2},2\pi)\), find the value of \(\tan(\alpha+\beta)\).`,
    choices: [String.raw`\(\frac{56}{65}\)`, String.raw`\(\frac{63}{65}\)`, String.raw`\(\frac{56}{33}\)`, String.raw`\(-\frac{56}{63}\)`, "NOTA"], answer: "C",
    solution: String.raw`In quadrant II, cosine is negative. The Pythagorean identity gives \(\cos\alpha=-\sqrt{1-(4/5)^2}=-3/5\). In quadrant IV, sine is negative, so \(\sin\beta=-\sqrt{1-(5/13)^2}=-12/13\).

Divide sine by cosine for each angle. This gives \(\tan\alpha=-4/3\) and \(\tan\beta=-12/5\).

In the tangent addition formula, the numerator is \(\tan\alpha+\tan\beta=-\frac{56}{15}\). The denominator is \(1-\tan\alpha\tan\beta=1-\frac{48}{15}=-\frac{33}{15}\).

Divide the numerator by the denominator. The two negatives cancel, as do the common factors of \(1/15\), so \(\tan(\alpha+\beta)=\frac{56}{33}\).`,
  },
  {
    id: 20956, number: 893, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 26 },
    topic: "Systems of Equations", difficulty: 3, methods: ["Vieta's Formulas", "Quadratic Formula"],
    question: String.raw`Find all real solutions \((x,y)\) to the system \(x^2+y^2=1\) and \(xy=\frac{\sqrt2}{4}\).

In the answer choices, let \(a_\pm=\frac{\sqrt{2\pm\sqrt2}}2\), \(b_\pm=\frac{\sqrt6\pm\sqrt2}4\), and \(c_\pm=\frac{\sqrt{2\pm\sqrt3}}2\). The subscript gives the sign to use in the formula.`,
    choices: ["Infinitely many solutions", String.raw`\(\left\{\begin{gathered}\left(a_+,b_+\right),\\\left(b_+,b_-\right)\end{gathered}\right\}\)`, String.raw`\(\left\{\begin{gathered}\left(a_-,a_-\right),\\\left(a_+,a_+\right),\\\left(a_+,a_-\right),\\\left(a_-,a_+\right)\end{gathered}\right\}\)`, String.raw`\(\left\{\begin{gathered}\left(c_-,c_+\right),\\\left(\tfrac12,\tfrac{\sqrt3}2\right),\\\left(\tfrac{\sqrt2}2,\tfrac{\sqrt2}2\right)\end{gathered}\right\}\)`, "NOTA"], answer: "E",
    solution: String.raw`We know the sum of \(x^2\) and \(y^2\). Squaring the product condition also gives their product, \(x^2y^2=(\sqrt2/4)^2=1/8\). Thus \((u-x^2)(u-y^2)=u^2-u+1/8\), so the two squared coordinates are the roots of a single quadratic.

The quadratic formula gives \(u=\frac{1\pm\sqrt{1-4/8}}{2}=\frac{2\pm\sqrt2}{4}\). Write \(p=a_+=\frac{\sqrt{2+\sqrt2}}{2}\) and \(q=a_-=\frac{\sqrt{2-\sqrt2}}{2}\). These positive numbers are the two different coordinate magnitudes, and we can put them in either order.

The original condition \(xy=\sqrt2/4>0\) requires matching signs. Indeed, \(pq=\sqrt{(2+\sqrt2)(2-\sqrt2)}/4=\sqrt2/4\). Thus the solutions are \((p,q)\), \((q,p)\), \((-p,-q)\), and \((-q,-p)\).

There are exactly four, and each of B, C, and D omits both negative pairs. The answer is NOTA.`,
  },
  {
    id: 20957, number: 894, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 3, methods: ["Inverse Functions"],
    question: String.raw`Suppose \(\frac{1+\sqrt2\sin\theta}{1+\sqrt2\cos\theta}=\tan(f(\theta))\) wherever the fraction is defined. Given that \(f(0)=\frac{\pi}{8}\), which value, if any, must \(f(-\frac{\pi}{4})\) equal?`,
    choices: [String.raw`\(\pi\)`, String.raw`\(\frac{\pi}{2}\)`, String.raw`\(\frac{\pi}{4}\)`, String.raw`\(\frac{\pi}{8}\)`, "NOTA"], answer: "E",
    solution: String.raw`At \(\theta=-\pi/4\), sine is \(-\sqrt2/2\) and cosine is \(\sqrt2/2\). The numerator becomes \(1-1=0\) and the denominator becomes \(1+1=2\). Hence \(\tan(f(-\pi/4))=0\), so \(f(-\pi/4)\) must be an integer multiple of \(\pi\).

It is tempting to choose \(\pi\), the only such multiple listed. But tangent repeats every \(\pi\), and the condition at \(0\) fixes the value only at that input. We can verify this by constructing different functions.

Call the given fraction \(R(\theta)\) and let \(F(\theta)=\arctan R(\theta)\). At zero, \(R(0)=1/(1+\sqrt2)=\sqrt2-1\), which equals \(\tan(\pi/8)\) by the half-angle formula. Thus \(F(0)=\pi/8\) and \(F(-\pi/4)=0\).

For any integer \(j\), set \(f(\theta)=F(\theta)+j\pi\lfloor-4\theta/\pi\rfloor\). The floor is always an integer, so this leaves the tangent unchanged. The floor is \(0\) at \(\theta=0\) and \(1\) at \(\theta=-\pi/4\). Thus \(f(0)=\pi/8\) still holds while \(f(-\pi/4)=j\pi\).

Every integer multiple of \(\pi\) is possible. No single listed value is forced, so the answer is NOTA.`,
  },
  {
    id: 20958, number: 895, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 28 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`The legendary Crossfire is stalking her prey (which is on the ground) from atop a building that is \(20\) feet tall. She spots her target at an angle of depression of \(45^\circ\). What is the shortest distance between Crossfire and her prey (in feet)? Treat Crossfire’s position as \(20\) feet above level ground.`,
    choices: [String.raw`\(10\sqrt3\)`, String.raw`\(15\sqrt2\)`, String.raw`\(20\sqrt2\)`, String.raw`\(20\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`The shortest distance is the straight segment from Crossfire to her prey. Call its length \(h\). Drawing a horizontal line at roof height and a vertical segment down to the prey makes a right triangle with hypotenuse \(h\).

The \(45^\circ\) angle of depression is measured down from the horizontal. Its opposite side is the vertical drop of \(20\) feet, so \(\sin45^\circ=20/h\).

Since \(\sin45^\circ=\sqrt2/2\), we get \(h=20/(\sqrt2/2)=20\sqrt2\) feet.
[[solution-diagram:alpha-2022-mar-28]]`,
  },
  {
    id: 20959, number: 896, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 29 },
    topic: "Conic Sections", difficulty: 2, methods: ["Quadratic Formula"],
    question: "Which of the following is the graph of two intersecting lines?",
    choices: [String.raw`\(y^2-2xy+x^2=1\)`, String.raw`\(x^2-xy-y^2=0\)`, String.raw`\(x-xy+y=0\)`, String.raw`\(x^2-y^2=1\)`, "NOTA"], answer: "B",
    solution: String.raw`In A, the equation is \((y-x)^2=1\). Taking both square roots gives \(y=x+1\) and \(y=x-1\). They have the same slope but different intercepts, so they are parallel.

In B, rewrite the equation as \(y^2+xy-x^2=0\). For \(x\ne0\), divide by \(x^2\) and put \(m=y/x\). This gives \(m^2+m-1=0\), whose roots are \(m=\frac{-1\pm\sqrt5}{2}\).

Each distinct root gives a line \(y=mx\). When \(x=0\), the equation requires \(y=0\), including the common point of these two lines. Thus B gives exactly two lines intersecting at the origin.

For comparison, C becomes \((x-1)(y-1)=1\), while D becomes \((x-y)(x+y)=1\). Both are hyperbolas, so B is the only qualifying choice.
[[solution-diagram:alpha-2022-mar-29]]`,
  },
  {
    id: 20960, number: 897, division: "Alpha",
    source: { competition: "2022 March Regional", event: "Precalculus Individual", questionNumber: 30 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms", "Difference of Squares"],
    question: String.raw`If \(a=\ln3\) and \(b=\ln2\), which is \(\frac{\ln(3/2)\ln6}{1-\ln6+\ln2\ln3}\) in terms of \(a\) and \(b\)?`,
    choices: [String.raw`\(\frac{a-b}{a+b}\)`, String.raw`\(\frac{a^2+b^2}{(1-a)(1-b)}\)`, String.raw`\(\frac{(a+b)^2}{ab}\)`, String.raw`\(\frac{a^2-b^2}{(1-a)(1-b)}\)`, "NOTA"], answer: "D",
    solution: String.raw`Use the quotient rule to write \(\ln(3/2)=\ln3-\ln2=a-b\). The product rule gives \(\ln6=\ln3+\ln2=a+b\). The numerator is therefore \((a-b)(a+b)=a^2-b^2\).

In the denominator, \(\ln2\ln3\) is the product of the two logarithms, so it becomes \(ab\). This gives \(1-(a+b)+ab\). Grouping as \((1-a)-b(1-a)\) reveals the common factor \(1-a\), leaving \((1-a)(1-b)\).

Both factors are nonzero because \(2<e<3\) implies \(b<1<a\). Combining numerator and denominator gives \(\frac{a^2-b^2}{(1-a)(1-b)}\).`,
  },
];
