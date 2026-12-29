import type { Question } from "@/types/question";

export const muMarchRegional2023Questions: Question[] = [
  {
    id: 10772, number: 649, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 1 },
    topic: "Derivatives", difficulty: 1, methods: [],
    question: String.raw`Legosi thinks of a function of the form \(f(x)=ax^2+bx+c\). He tells Louis that \(f(0)=2\), \(f'(0)=3\), and \(f'(1)=5\). With this information, Louis responds with the correct value of \(f(1)\). What value did Louis say?`,
    choices: [String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(6\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`Use the conditions at zero first. In the polynomial, setting \(x=0\) removes both variable terms. In the derivative, it removes the term involving \(a\). That leaves just one unknown for the last condition.
From \(f(0)=2\) we get \(c=2\). We then compute \(f'(x)=2ax+b\), so \(f'(0)=3\) gives \(b=3\), and finally \(f'(1)=5\) gives \(2a+3=5\), hence \(a=1\). We can then compute \(f(1)=1+3+2=6\).
As a check, the resulting \(f(x)=x^2+3x+2\) has derivative \(2x+3\), with the required slopes 3 and 5.`,
  },
  {
    id: 10773, number: 650, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 2 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to0}\cos(x)/x\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(-1\)`, "Does not exist", "NOTA"], answer: "D",
    solution: String.raw`Check the numerator before using any rule for a \(0/0\) limit. Continuity gives \(\cos 0=1\), so for all sufficiently small \(|x|\) we have \(\cos x>1/2\). Consequently \(|\cos x/x|>1/(2|x|)\), which grows without bound.
The numerator approaches 1 and stays positive near zero. The denominator approaches zero through negative values from the left and positive values from the right. The one-sided limits are \(-\infty\) and \(+\infty\), so the two-sided limit does not exist.`,
  },
  {
    id: 10774, number: 651, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 3 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Integral Properties"],
    question: String.raw`If \(\int_0^2 f(x)\,dx=1\), \(\int_1^3 f(x)\,dx=2\), and \(\int_1^2 f(x)\,dx=4\), compute \(\int_0^3 f(x)\,dx\).`,
    choices: [String.raw`\(5\)`, String.raw`\(7\)`, String.raw`\(3\)`, String.raw`\(-1\)`, "NOTA"], answer: "D",
    solution: String.raw`By domain additivity, \(\int_0^3 f=\int_0^1 f+\int_1^2 f+\int_2^3 f\). Since \(\int_0^2 f=1\) and \(\int_1^3 f=2\) count their overlap \(\int_1^2f=4\) twice, we subtract it once. This gives \(\int_0^3f=1+2-4=-1\).
The negative value is possible because integrals measure signed area. The two outer pieces contribute \(1-4=-3\) and \(2-4=-2\), respectively. Adding the three disjoint pieces gives \(-3+4-2=-1\).`,
  },
  {
    id: 10775, number: 652, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 4 },
    topic: "Derivatives", difficulty: 1, methods: ["Product Rule"],
    question: String.raw`If \(f(3)=1\) and \(f'(3)=10\), compute the derivative of \(x^2f(x)\) at \(x=3\).`,
    choices: [String.raw`\(93\)`, String.raw`\(60\)`, String.raw`\(96\)`, String.raw`\(69\)`, "NOTA"], answer: "C",
    solution: String.raw`Both factors depend on \(x\). Differentiate one at a time, leaving the other unchanged, and add the two contributions.
\[\frac{d}{dx}[x^2f(x)]=2x f(x)+x^2 f'(x).\]
Only now substitute \(x=3\). The change in the first factor contributes \(2\cdot3\cdot1=6\), and the change in \(f\) contributes \(3^2\cdot10=90\). The total is \(6+90=96\), choice C.`,
  },
  {
    id: 10776, number: 653, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 5 },
    topic: "Derivatives", difficulty: 2, methods: [],
    question: String.raw`Compute the \(x\)-intercept of the normal line to the graph of \(y=x^2+x\) at \((2,6)\).`,
    choices: [String.raw`\(\frac45\)`, String.raw`\(-4\)`, String.raw`\(\frac{32}5\)`, String.raw`\(32\)`, "NOTA"], answer: "D",
    solution: String.raw`Since \(y'=2x+1\), the tangent slope at \(x=2\) is 5. The normal is perpendicular to the tangent, so its slope is the negative reciprocal \(-1/5\). Use the given point in point-slope form.
\[y-6=-\frac15(x-2).\]
At the \(x\)-intercept, \(y=0\). Multiplying both sides by \(-5\) gives \(30=x-2\), hence \(x=32\). This also fits the slope geometrically. Dropping 6 units requires running \(5\cdot6=30\) units rightward from \(x=2\).`,
  },
  {
    id: 10777, number: 654, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 6 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to2}(x^2+8x-20)/(x-2)\).`,
    choices: [String.raw`\(12\)`, String.raw`\(10\)`, String.raw`\(-8\)`, "Does not exist", "NOTA"], answer: "A",
    solution: String.raw`Direct substitution gives \(0/0\). To remove that indeterminacy, look for two numbers whose product is \(-20\) and sum is 8. They are 10 and \(-2\), so the numerator has the same \(x-2\) factor as the denominator.
We can factor \(x^2+8x-20=(x+10)(x-2)\), so for \(x\ne2\), \((x^2+8x-20)/(x-2)=x+10\). The desired limit is then \(\lim_{x\to2}(x+10)=12\).
The cancellation is valid on both sides of 2. The missing value at the point itself does not affect the limit.`,
  },
  {
    id: 10778, number: 655, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 7 },
    topic: "Improper Integrals", difficulty: 2, methods: [],
    question: String.raw`Evaluate \(\int_0^5\frac{1}{\sqrt{|x-1|}}\,dx\).`,
    choices: [String.raw`\(6\)`, String.raw`\(3\)`, String.raw`\(2\)`, "Diverges", "NOTA"], answer: "A",
    solution: String.raw`The absolute value switches formulas at the very point where the denominator vanishes. For \(x<1\) the integrand is \((1-x)^{-1/2}\), and for \(x>1\) it is \((x-1)^{-1/2}\). The power rule gives \(2\sqrt u\) in either substitution, with a minus sign on the left because \(du=-dx\) there.
We first split the integral at 1. These integrals can be evaluated with \(u=1-x\) and \(u=x-1\) respectively. Because the integrand is unbounded at 1, take the limits separately: the left part is \(\lim_{b\to1^-}[-2\sqrt{1-x}]_0^b=2\), and the right part is \(\lim_{a\to1^+}[2\sqrt{x-1}]_a^5=4\). Both converge, giving \(2+4=6\).`,
  },
  {
    id: 10779, number: 656, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 8 },
    topic: "Continuity", difficulty: 1, methods: ["Intermediate Value Theorem"],
    question: String.raw`If \(f\) is a continuous function satisfying \(f(0)=0\) and \(f(1)=1\), for which of the following values of \(y\) does there necessarily exist an \(x\) such that \(f(x)=y\)?`,
    choices: [String.raw`\(\frac{20}{23}\)`, String.raw`\(-\frac13\)`, String.raw`\(\sqrt2\)`, String.raw`\(\pi\)`, "NOTA"], answer: "A",
    solution: String.raw`By the intermediate value theorem, for any \(0\le y\le1\) there must be a \(0\le x\le1\) such that \(y=f(x)\). This means \(y=20/23\) works. The other choices lie outside this interval and are not guaranteed.
To see why no outside value is forced, take a function equal to 0 for \(x<0\), equal to \(x\) on \([0,1]\), and equal to 1 for \(x>1\). It is continuous at both joins and has exactly the range \([0,1]\).`,
  },
  {
    id: 10780, number: 657, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 9 },
    topic: "Derivatives", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`If \(f(6)=1\), \(f'(6)=10\), \(f(9)=100\), and \(f'(9)=1000\), compute the derivative of \(f(x^2)\) at \(x=3\).`,
    choices: [String.raw`\(10\)`, String.raw`\(6000\)`, String.raw`\(1000\)`, String.raw`\(600\)`, "NOTA"], answer: "B",
    solution: String.raw`There are two inputs to track. Write \(u=x^2\). At \(x=3\), the input to \(f\) is \(u=9\), while the rate of change of this input is \(du/dx=2(3)=6\). We therefore need \(f'(9)\) and multiply it by 6.
By the chain rule, \(\frac d{dx}f(x^2)=f'(x^2)\cdot2x\). Plugging in \(x=3\) gives \(1000(2)(3)=6000\).
Using \(f'(6)\) would confuse the rate at which the inner function changes with the value it takes.`,
  },
  {
    id: 10781, number: 658, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 10 },
    topic: "Continuity", difficulty: 2, methods: [],
    question: String.raw`Suppose \(\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)\) for all \(0<a<1\) (in particular, both limits exist). Is \(f\) necessarily continuous over \((0,1)\)? Is \(f\) necessarily differentiable over \((0,1)\)?`,
    choices: ["no; no", "yes; no", "yes; yes", "no; yes", "NOTA"], answer: "A",
    solution: String.raw`The common limit need not equal the function value. For example, set \(f(1/2)=1\) and \(f(x)=0\) otherwise. Every one-sided limit exists and agrees with its opposite, but the function is discontinuous at \(1/2\). It cannot be differentiable there either.
Indeed, the common limit at \(1/2\) is 0, while the specified value is 1. For \(h\ne0\) near zero the difference quotient there equals \((0-1)/h=-1/h\), which has no finite limit. The same example answers both questions.`,
  },
  {
    id: 10782, number: 659, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 11 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`Let \(I=[0,1]\), and suppose \(X\) is a continuous random variable with probability density \(f_X(x)=6x(1-x)\) on \(I\). Compute \(\Pr(X<1/3\text{ or }X>2/3)\).`,
    choices: [String.raw`\(\frac{14}{27}\)`, String.raw`\(\frac13\)`, String.raw`\(\frac{13}{27}\)`, String.raw`\(\frac23\)`, "NOTA"], answer: "A",
    solution: String.raw`Note that this is \(1-\Pr(1/3\le X\le2/3)\). From the definition of a PDF, \[\begin{aligned}
&\Pr(1/3\le X\le2/3)=\int_{1/3}^{2/3}6x(1-x)\,dx\\
&=[3x^2-2x^3]_{1/3}^{2/3}=13/27
\end{aligned}\], so our desired probability is \(1-13/27=14/27\).
For the endpoint arithmetic, \(3(2/3)^2-2(2/3)^3=20/27\), while \(3(1/3)^2-2(1/3)^3=7/27\). Their difference is the middle probability. The two tails each have probability \(7/27\) by symmetry about \(1/2\).`,
  },
  {
    id: 10783, number: 660, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 12 },
    topic: "Probability", difficulty: 1, methods: [],
    question: String.raw`Let \(I=[0,1]\), and suppose \(X\) is a continuous random variable with PDF \(f_X(x)=Cx^3\). Find the unique value of \(C\) such that \(f_X(x)\) is indeed a probability density function. (Hint: \(\Pr(0\le X\le1)=1\); can you turn this into something that will let you compute \(C\)?)`,
    choices: [String.raw`\(\frac13\)`, String.raw`\(3\)`, String.raw`\(\frac14\)`, String.raw`\(4\)`, "NOTA"], answer: "D",
    solution: String.raw`Note that \(\Pr(0\le X\le1)\) covers all possible values of \(X\) and thus is equal to 1. It follows that \(\int_0^1f_X(x)\,dx=1\) (this holds for any PDF over its full interval of support). We thus want \(1=\int_0^1Cx^3\,dx=[Cx^4/4]_0^1=C/4\), so \(C=4\).
There are two requirements for a density. The area condition fixes \(C\) uniquely because the integral is \(C\) times the nonzero number \(1/4\). The other condition holds too, since \(4x^3\ge0\) for every \(x\) in the support.`,
  },
  {
    id: 10784, number: 661, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 13 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`Let \(I=[0,\infty)\), and suppose \(X\) is a continuous random variable with CDF \(F_X(x)=1-2^{-x}\) on \(I\). If \(f_X\) is its continuous probability density, compute \(f_X(1)\). (Hint: write the CDF in terms of an integral of the PDF.)`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(\frac12\ln2\)`, String.raw`\(\ln2\)`, "NOTA"], answer: "C",
    solution: String.raw`Note that \(F_X(x)=\Pr(X\le x)=\int_0^x f_X(t)\,dt\). Taking the derivative of both sides (using the first fundamental theorem of calculus since \(f_X\) is continuous) gives \(F_X'(x)=f_X(x)\). Therefore \(f_X(1)=F_X'(1)=2^{-1}\ln(2)=\tfrac12\ln(2)\).
The positive sign comes from two negatives. Writing \(2^{-x}=e^{-x\ln2}\) gives \((2^{-x})'=-(\ln2)2^{-x}\). Subtracting this derivative from the derivative of 1 leaves \((\ln2)2^{-x}\).`,
  },
  {
    id: 10785, number: 662, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 14 },
    topic: "Probability", difficulty: 4, methods: [],
    question: String.raw`Let \(I=(-\infty,\infty)\), and suppose \(X\) is a continuous random variable with continuous PDF \(f_X\) and CDF \(F_X\). Compute \(\lim_{x\to\infty}(f_X(x)+F_X(x))\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "Not enough information", "NOTA"], answer: "D",
    solution: String.raw`Every CDF tends to 1 at positive infinity. However, a continuous density with finite integral need not tend to zero. For example, at each positive integer \(n\) put a triangular peak of height 1 and base width \(2^{-n}\), with zero density between the peaks. The total area is \(1/2\), so double the heights to obtain a probability density. Its values alternate between peaks of height 2 and gaps of height 0 arbitrarily far out. In contrast, a normal density tends to zero. The data do not determine a limit.
For the doubled peaks, each triangle has area \(\tfrac12(2^{-n})(2)=2^{-n}\) and these areas sum to 1. Along \(x=n\) the requested sum tends to \(2+1=3\), but along \(x=n+1/2\) it tends to \(0+1=1\). The two sequences rule out a common limit.`,
  },
  {
    id: 10786, number: 663, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 15 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`Let \(I=[0,1]\), and suppose \(X\) is a continuous random variable with PDF \(f_X(x)=\frac{4/\pi}{1+x^2}\). Compute \(E(X)\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac8\pi\ln2\)`, String.raw`\(\frac4\pi\ln2\)`, String.raw`\(\frac2\pi\ln2\)`, "NOTA"], answer: "D",
    solution: String.raw`The density weights each possible value of \(X\). Integrating the density alone would give total probability 1. For the mean, multiply it by the value \(x\) first.
\[E(X)=\frac4\pi\int_0^1\frac{x}{1+x^2}\,dx.\]
The numerator matches half the derivative of the denominator. For \(u=1+x^2\), \(x\,dx=du/2\) and the endpoints become 1 and 2. Thus
\[E(X)=\frac2\pi[\ln u]_1^2=\frac2\pi\ln2.\]`,
  },
  {
    id: 10787, number: 664, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 16 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Binomial Theorem"],
    question: String.raw`Evaluate \(\int_1^2(x^5-4x^4+6x^3-4x^2+x)\,dx\).`,
    choices: [String.raw`\(\frac1{30}\)`, String.raw`\(\frac{11}{30}\)`, String.raw`\(-\frac1{30}\)`, String.raw`\(-\frac{11}{30}\)`, "NOTA"], answer: "B",
    solution: String.raw`Factor out the common \(x\). The remaining coefficients \(1,-4,6,-4,1\) are the alternating entries in the fourth row of Pascal's triangle, giving \((x-1)^4\). A shift by 1 then makes the fourth power a single monomial.
You could do this directly, or you could notice that this is \(\int_1^2x(x-1)^4\,dx\), which after \(u=x-1\), \(du=dx\) gives \(\int_0^1(u+1)u^4\,du=[u^6/6+u^5/5]_0^1=11/30\).
Here \(x=u+1\), so the two powers that remain are \(u^5\) and \(u^4\). At the upper bound their antiderivatives give \(1/6+1/5=(5+6)/30\).`,
  },
  {
    id: 10788, number: 665, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 17 },
    topic: "Area Between Curves", difficulty: 2, methods: [],
    question: String.raw`For \(n>0\), let \(R\) be the finite region bounded by \(y=0\), \(y=x^n\), \(x=0\), and \(x=2\). If the portion of \(R\) to the right of \(x=1\) has area 7 times the portion to the left of \(x=1\), find \(n\).`,
    choices: [String.raw`\(6\)`, String.raw`\(3\)`, String.raw`\(2\)`, String.raw`\(7\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(L\) be the area to the left of \(x=1\). The area to the right is \(7L\), so the entire area is \(L+7L=8L\). The graph is nonnegative, so the integral from 0 to any \(b\) in the interval is precisely the accumulated area
\[A(b)=\int_0^b x^n\,dx=\frac{b^{n+1}}{n+1}.\]
Thus \(A(2)/A(1)=2^{n+1}=8=2^3\). Matching exponents gives \(n+1=3\), or \(n=2\). Indeed, the two areas are \(1/3\) and \(7/3\).`,
  },
  {
    id: 10789, number: 666, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 18 },
    topic: "Differential Equations", difficulty: 3, methods: ["Separation of Variables"],
    question: String.raw`There exists a differentiable function \(f:(-2,2)\to\mathbb R\) satisfying \(f(0)=1\) and \(f'(x)+x(f(x))^2+x=0\) throughout the interval. Compute the smallest \(x>0\) such that \(f(x)=0\).`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(\frac{\sqrt\pi}2\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac{\sqrt{2\pi}}2\)`, "NOTA"], answer: "D",
    solution: String.raw`Factor the terms containing \(x\) to get \(f'=-x(1+f^2)\). The factor \(1+f^2\) is always positive, so dividing by it is safe. The chain rule identifies the resulting left side as the derivative of \(\arctan(f(x))\).
Since \(f'/(1+f^2)=-x\), integration gives \(\arctan f(x)=\pi/4-x^2/2\) using \(f(0)=1\). At a zero the left side is zero, so \(x^2=\pi/2\). The positive solution is \(\sqrt{2\pi}/2\).
In detail, \(\arctan f(0)=\arctan1=\pi/4\) fixes the constant. For \(x>0\), \(\pi/4-x^2/2\) decreases strictly until it crosses zero at \(\sqrt{\pi/2}<2\), so this is the first positive zero.`,
  },
  {
    id: 10790, number: 667, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 19 },
    topic: "Definite Integrals", difficulty: 3, methods: [],
    question: String.raw`Evaluate \(\int_0^1\sqrt{\frac{1-x}{1+x}}\,dx\).`,
    choices: [String.raw`\(\frac{\pi+2}2\)`, String.raw`\(\frac{\pi-2}2\)`, String.raw`\(\frac{\pi-2}4\)`, String.raw`\(\frac{\pi+2}4\)`, "NOTA"], answer: "B",
    solution: String.raw`For the first substitution, the bounds 0 and 1 correspond to \(\theta=\pi/2\) and 0. On that interval the half-angle sine and cosine are nonnegative. Thus
\[\sqrt{\frac{1-\cos\theta}{1+\cos\theta}}=\sqrt{\frac{2\sin^2(\theta/2)}{2\cos^2(\theta/2)}}=\tan(\theta/2).\]
If you remember your trig identities (in particular tangent half angle and sine double angle), the substitution \(x=\cos\theta\), \(dx=-\sin\theta\,d\theta\) gives \[\begin{aligned}
&\int_0^{\pi/2}\tan(\theta/2)\sin\theta\,d\theta\\
&=\int_0^{\pi/2}2\sin^2(\theta/2)\,d\theta=\int_0^{\pi/2}(1-\cos\theta)\,d\theta
\end{aligned}\], which evaluates to \([\theta-\sin\theta]_0^{\pi/2}=(\pi-2)/2\). Alternatively, write \((1-x)/(1+x)=-1+2/(1+x)\) and substitute \(x=2\cos^2u-1\). This gives \[\int_0^{\pi/4}4\sin^2u\,du=[2u-\sin(2u)]_0^{\pi/4}=\pi/2-1\].`,
  },
  {
    id: 10791, number: 668, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 20 },
    topic: "Linear Approximation", difficulty: 2, methods: [],
    question: String.raw`A sequence \(x_0,x_1,x_2,\ldots\) is generated such that \(x_n\) is the approximation of a root of \(y=x^2\) using \(n\) iterations of Newton’s method with initial guess \(x_0=1\). Find the smallest \(n\) such that \(x_n<1/2023\).`,
    choices: [String.raw`\(11\)`, String.raw`\(12\)`, String.raw`\(1011\)`, String.raw`\(1012\)`, "NOTA"], answer: "A",
    solution: String.raw`Newton's method takes the intercept of the current tangent as the next guess. Here the update simplifies exactly at every positive guess.
\[x_{n+1}=x_n-\frac{x_n^2}{2x_n}=\frac{x_n}2.\]
The tangent line to \(y=x^2\) at \((a,a^2)\) has slope \(2a\) and thus equation \(2ax-y=a^2\). The \(x\)-intercept of this line is then \(a/2\) for \(a\ne0\). Therefore \(x_1=1/2\), \(x_2=1/4\), and inductively \(x_n=1/2^n\). Since \(2^{10}<2023<2^{11}\), the smallest \(n\) such that \(1/2^n<1/2023\) is 11.
In particular \(x_{10}=1/1024\) is still too large, whereas \(x_{11}=1/2048\) is small enough.`,
  },
  {
    id: 10792, number: 669, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 21 },
    topic: "Area Between Curves", difficulty: 4, methods: [],
    question: String.raw`Two parabolas have common focus \((0,0)\) and directrices \(x+y=4\) and \(x+y=-4\) respectively. These two parabolas bound a finite region of area \(K\). Find \(K\).`,
    choices: [String.raw`\(\frac{64}3\)`, String.raw`\(\frac{16}3\)`, String.raw`\(\frac{32}3\)`, String.raw`\(\frac{128}3\)`, "NOTA"], answer: "C",
    solution: String.raw`The common chord lies on \(x+y=0\), halfway between the two directrices. Each point on this line is \(2\sqrt2\) from either directrix, so a point on both parabolas must be \(2\sqrt2\) from the focus. This gives two endpoints on opposite sides of the origin. Each vertex is halfway from the focus to its directrix.
Notice that the parabolas share a latus rectum (the chord through the focus parallel to the directrix), and that this chord splits the region into two parabolic caps. The distance from the focus to either directrix is the distance from \((0,0)\) to \((2,2)\), or \(2\sqrt2\). Each cap therefore has base \(b=4\sqrt2\) and height \(h=\sqrt2\). Its area is \(2bh/3\): integrate \(h(1-4x^2/b^2)\) from \(-b/2\) to \(b/2\). The two caps together have area \(2(2/3)(4\sqrt2)(\sqrt2)=32/3\).`,
  },
  {
    id: 10793, number: 670, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 22 },
    topic: "Series", difficulty: 4, methods: ["Telescoping"],
    question: String.raw`Jack has the series \(1-\tfrac12+\tfrac13-\tfrac14+\tfrac15-\tfrac16+\cdots\), which he knows has sum \(\ln2\). Craving variety in his life, he rearranges the terms to get \(1-\tfrac12-\tfrac14+\tfrac13-\tfrac16-\tfrac18+\tfrac15-\tfrac1{10}-\tfrac1{12}+\cdots\), where there are two even-denominator terms for each odd one. Compute the sum of Jack’s new series.`,
    choices: [String.raw`\(2\ln2\)`, String.raw`\(\ln2\)`, String.raw`\(\frac12\ln2\)`, String.raw`\(\frac14\ln2\)`, "NOTA"], answer: "C",
    solution: String.raw`Simply counting the terms would miss the effect of the rearrangement. The original series converges conditionally, since its absolute values form the harmonic series. Instead, take the first \(3m\) terms in their new order. The first two terms of each triple share a factor because \(4k-2=2(2k-1)\).
The \(k\)th group of three sums to \(1/(2k-1)-1/(4k-2)-1/(4k)=\tfrac12(1/(2k-1)-1/(2k))\). The partial sums at group boundaries therefore tend to \(\tfrac12\ln2\). The extra one or two terms in partial groups tend to zero, so the whole rearranged series has that sum.`,
  },
  {
    id: 10794, number: 671, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 23 },
    topic: "Applications of Integration", difficulty: 4, methods: [],
    question: String.raw`Let \(R\) be the set of all points in \(xyz\)-space satisfying \(0\le x\le1\), \(y=2x\), and \(0\le z\le xy^2\). In particular, \(R\) can be viewed as a subset of the two-dimensional plane \(y=2x\). Find the area of \(R\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac{\sqrt5}2\)`, String.raw`\(\sqrt5\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "C",
    solution: String.raw`The region is a vertical sheet. A strip between \(x\) and \(x+dx\) has its base along the sloping line in the \(xy\)-plane. Since \(dy=2\,dx\), the Pythagorean theorem gives the strip width \(\sqrt{dx^2+dy^2}\). Its height is the upper \(z\)-bound minus zero.
The vertical height above the line \(y=2x\) is \(xy^2=4x^3\). A horizontal displacement \(dx\) along that line corresponds to actual distance \(ds=\sqrt{1+2^2}\,dx=\sqrt5\,dx\). Integrating height times width gives \(\int_0^1 4x^3\sqrt5\,dx=\sqrt5\).
The antiderivative is \(\sqrt5\,x^4\). Its change from 0 to 1 is \(\sqrt5\).`,
  },
  {
    id: 10795, number: 672, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 24 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`A ladder of length 14 ft is resting against a wall that makes an angle of \(120^\circ\) with the ground (the ladder is on the side of the wall that makes the \(120^\circ\) angle). The base of the ladder is currently 6 ft from the base of the wall and is sliding away from it at 2 ft/sec. The speed at which the top of the ladder is sliding parallel to the wall is \(k\) ft/sec. Find \(k\).`,
    choices: [String.raw`\(\frac{20}{11}\)`, String.raw`\(\frac{22}{13}\)`, String.raw`\(\frac{12}7\)`, String.raw`\(\frac{26}{15}\)`, "NOTA"], answer: "B",
    solution: String.raw`The ladder is opposite the \(120^\circ\) angle, so the cross term in the cosine law is \(-2bt\cos120^\circ=bt\). At the given instant \(t^2+6t-160=(t-10)(t+16)=0\), and a length must be positive. Keep both lengths variable when differentiating, since \((bt)'=b't+bt'\).
Let \(b\) and \(t\) be the distances along ground and wall. By the law of cosines \(196=b^2+t^2+bt\). At \(b=6\) the positive solution is \(t=10\). Differentiate to get \((2t+b)t'=-(2b+t)b'\). Inserting \(b'=2\) gives \(t'=-44/26=-22/13\). Speed is the positive magnitude.`,
  },
  {
    id: 10796, number: 673, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 25 },
    topic: "Definite Integrals", difficulty: 4, methods: [],
    question: String.raw`If the value of \(\int_0^{\pi/2}\frac{5\sin x}{\sin x+2\cos x}\,dx\) can be written as \(a\pi+\ln(b)\) for rational \(a,b\), compute \(a+b\).`,
    choices: [String.raw`\(3\)`, String.raw`\(\frac92\)`, String.raw`\(\frac32\)`, String.raw`\(\frac34\)`, "NOTA"], answer: "B",
    solution: String.raw`The two useful numerators are \(D\) itself, which cancels the denominator, and \(D'=\cos x-2\sin x\), which produces a logarithm. To isolate sine, subtract twice the second numerator from the first. Indeed, \(D-2D'=5\sin x\). Also \(D>0\) on this interval, so \(\ln D\) is defined throughout.
Let \(D=\sin x+2\cos x\), \(I=\int_0^{\pi/2}\sin x/D\,dx\) and \(J=\int_0^{\pi/2}\cos x/D\,dx\). Our desired integral is \(5I\). We can easily compute \(I+2J=\int_0^{\pi/2}1\,dx=\pi/2\). Also \(-2I+J=\int_0^{\pi/2}D'/D\,dx=[\ln D]_0^{\pi/2}=-\ln2\). Finally, \(5I=(I+2J)-2(-2I+J)=\pi/2+\ln4\), for an answer of \(1/2+4=9/2\).`,
  },
  {
    id: 10797, number: 674, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 26 },
    topic: "Optimization", difficulty: 4, methods: ["Critical Points"],
    question: "Compute the smallest possible volume of a right circular cone that has an inscribed sphere of radius 1.",
    choices: [String.raw`\(3\pi\)`, String.raw`\(\frac{8\pi}3\)`, String.raw`\(2\pi\)`, String.raw`\(\frac{7\pi}3\)`, "NOTA"], answer: "B",
    solution: String.raw`The section through the axis has base radius \(BA\) and height \(BC\). Its inscribed circle touches the base and the slanted side, so its center is equally distant from both. This places \(I\) on the angle bisector at \(A\). Once we find the angle, the right triangle gives \(BC=BA\tan(2\theta)\).
Consider a cross section of the cone. Let \(\theta=\angle BAI\) and note that \(AI\) is an angle bisector, so \(\angle BAC=2\theta\). Let \(IB=1\) and \(BA=x\). Then \(\tan\theta=1/x\), so \(\tan(2\theta)=2x/(x^2-1)\), and thus \(BC=2x^2/(x^2-1)\). It follows that the volume is \((2\pi/3)x^4/(x^2-1)\). Rewriting the last fraction as \(x^2+1+1/(x^2-1)\) and differentiating gives \(2x-2x/(x^2-1)^2\). We must have \(x>1\) since \(\angle BAC<90^\circ\). The derivative is negative for \(1<x<\sqrt2\) and positive for \(x>\sqrt2\), so the minimum occurs at \(x=\sqrt2\). The minimum volume is \(8\pi/3\).
[[solution-diagram:mu-2023-mar-26]]`,
  },
  {
    id: 10798, number: 675, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 27 },
    topic: "Analytic Geometry", difficulty: 4, methods: ["Point-to-Line Distance Formula"],
    question: String.raw`Find the \(x\)-intercept of the unique line of positive slope that is tangent to both \(y=\sqrt{x}\) and \((x+1)^2+y^2=1\).`,
    choices: [String.raw`\(-6\)`, String.raw`\(-4\)`, String.raw`\(-2\)`, String.raw`\(-8\)`, "NOTA"], answer: "A",
    solution: String.raw`Let the square-root graph touch the line at \((a^2,a)\) with \(a>0\). The derivative of \(\sqrt{x}\) is \(1/(2\sqrt{x})\), so the slope there is \(1/(2a)\). The tangent equation \(y-a=(x-a^2)/(2a)\) rearranges to \(x-2ay+a^2=0\).
For this line to touch the circle, its perpendicular distance from the center \((-1,0)\) must equal the radius \(1\). The point-to-line distance formula gives
\[\frac{|a^2-1|}{\sqrt{1+4a^2}}=1.\]
Squaring gives \((a^2-1)^2=1+4a^2\), which simplifies to \(a^2(a^2-6)=0\). The root \(a=0\) would give a vertical tangent at the origin. Since \(a>0\), only \(a=\sqrt6\) works. Setting \(y=0\) in the tangent equation gives the intercept \(x=-a^2=-6\).`,
  },
  {
    id: 10799, number: 676, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 28 },
    topic: "Power Series", difficulty: 5, methods: [],
    question: String.raw`For \(0\le x\le1\), the dilogarithm is given by \[\operatorname{Li}_2(x)=\sum_{n=1}^\infty x^n/n^2=-\int_0^x\ln(1-t)/t\,dt\]. (As an exercise for after the test, verify that the second equality holds.) By differentiating and then integrating, rewrite \(\operatorname{Li}_2(x)+\operatorname{Li}_2(1-x)\) in terms of standard mathematical functions and use this to compute \(\operatorname{Li}_2(1/2)=\sum_{n=1}^\infty1/(n^2\,2^n)\). You may find the identity \(\sum_{n=1}^\infty1/n^2=\pi^2/6\) useful.`,
    choices: [String.raw`\(\frac{\pi^2}6-\ln^2 2\)`, String.raw`\(\frac{\pi^2}6+\ln^2 2\)`, String.raw`\(\frac{\pi^2}{12}+\frac12\ln^2 2\)`, String.raw`\(\frac{\pi^2}{12}-\frac12\ln^2 2\)`, "NOTA"], answer: "D",
    solution: String.raw`By the Fundamental Theorem of Calculus, \(\operatorname{Li}_2'(t)=-\ln(1-t)/t\). When the input is \(1-x\), the inner derivative \(-1\) reverses this sign. Recognize the resulting pair of terms by the product rule.
On \((0,1)\) the derivative of the sum is \(-\ln(1-x)/x+\ln(x)/(1-x)\), which is the derivative of \(-\ln x\ln(1-x)\). The two expressions therefore differ by a constant. Let \(x\to0^+\): the log product tends to 0 and the sum tends to \(\operatorname{Li}_2(1)=\pi^2/6\). Setting \(x=1/2\) gives \(2\operatorname{Li}_2(1/2)=\pi^2/6-\ln^2 2\). Divide by two.
At zero, \(\ln(1-x)\) behaves like \(-x\), and \(x\ln x\to0\), justifying the endpoint step. Since \(\ln(1/2)=-\ln2\), the final value is \(\pi^2/12-(\ln2)^2/2\).`,
  },
  {
    id: 10800, number: 677, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 29 },
    topic: "Probability", difficulty: 4, methods: [],
    question: "Gouhin shoots two bamboo arrows at a circular target of radius 1 such that each point on the target is equally likely to be hit and the two shots are independent. Find the expected value of the distance between the center of the target and the arrow that is farther from the center, taking the common distance in the case of a tie. (Hint: consider the cumulative distribution of the larger distance.)",
    choices: [String.raw`\(\frac34\)`, String.raw`\(\frac56\)`, String.raw`\(\frac23\)`, String.raw`\(\frac45\)`, "NOTA"], answer: "D",
    solution: String.raw`Uniformity over a disk means equal probabilities for equal areas. The radius alone is therefore not uniform. Write \(M=\max(R_1,R_2)\) for the farther shot.
For \(0\le r\le1\) one arrow lands within distance \(r\) with probability \(\pi r^2/\pi=r^2\). The larger distance is at most \(r\) precisely when both are within that disk, which by independence has probability \(r^4\). The corresponding density is \(4r^3\). Its mean is \(\int_0^1r(4r^3)\,dr=4/5\).
Differentiating \(F_M(r)=r^4\) gives the density used above. The mean is \([4r^5/5]_0^1=4/5\), larger than the single-shot mean \(\int_0^1 2r^2\,dr=2/3\), as expected.`,
  },
  {
    id: 10801, number: 678, division: "Mu",
    source: { competition: "2023 March Regional", event: "Calculus Individual", questionNumber: 30 },
    topic: "Riemann Sums", difficulty: 4, methods: [],
    question: String.raw`Evaluate \[\lim_{n\to\infty}\sum_{i=1}^{n-1}\frac{i}{n+i}\ln\left(\frac{i+1}{i}\right)\].`,
    choices: [String.raw`\(\ln2\)`, String.raw`\(\ln((1+e)/2)\)`, String.raw`\(\ln(2e/(1+e))\)`, String.raw`\(1-\ln2\)`, "NOTA"], answer: "A",
    solution: String.raw`The logarithmic factor is close to \(1/i\), but we must control the total error from all \(n-1\) terms. The function \(1/t\) decreases on \([i,i+1]\), so
\[\frac1{i+1}\le\int_i^{i+1}\frac{dt}{t}=\ln\frac{i+1}{i}\le\frac1i.\]
Multiply throughout by \(i/(n+i)\). The upper bound becomes \(1/(n+i)\), and the distance between the bounds is \(1/[(n+i)(i+1)]\). Summing these distances gives at most
\[\frac1n\sum_{j=2}^n\frac1j\le\frac{\ln n}{n}\to0.\]
Thus we can evaluate the limit using the upper bounds alone. Write their sum as
\[\frac1n\sum_{i=1}^{n-1}\frac1{1+i/n}.\]
Adding the missing last right endpoint changes the sum by just \(1/(2n)\). It is now a Riemann sum for \(\int_0^1 dx/(1+x)=[\ln(1+x)]_0^1=\ln2\), choice A.`,
  },
];
