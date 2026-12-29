import type { Question } from "@/types/question";

export const muMarchStatewide2023Questions: Question[] = [
  {
    id: 10802, number: 679, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 1 },
    topic: "Derivatives", difficulty: 1, methods: [],
    question: String.raw`If \(f(x) = 2e^{x} + 2\), what is the value of \(f^{''}(1)\)?`,
    choices: [String.raw`\(2e^{x} + C\)`, String.raw`\(8e^{x} + 2\)`, String.raw`\(2e + 2\)`, String.raw`\(2e\)`, "NOTA"], answer: "D",
    solution: String.raw`The two prime marks mean differentiate twice, then substitute the input. Substituting \(x=1\) first would leave a constant and lose the slope information.
The derivative of \(e^x\) is itself. The factor 2 stays in front, while the separate constant 2 disappears on the first differentiation.
\[f'(x)=2e^x+0,\qquad f''(x)=2e^x.\]
Hence \(f''(1)=2e^1=2e\), choice D.`,
  },
  {
    id: 10803, number: 680, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 2 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate: \[\lim_{x \rightarrow - \infty}\frac{x^{6} + 5x^{5} + 4x^{4} + 3x^{3} + 2x^{2} + x + 1}{6x^{6} + 5x^{5} + 4x^{4} + 3x^{3} + 2x^{7} + x + 1}\]`,
    choices: [String.raw`\(- \frac{1}{6}\)`, String.raw`\(\frac{1}{6}\)`, String.raw`\(0\)`, "DNE", "NOTA"], answer: "C",
    solution: String.raw`Look at the exponents before using the leading coefficients. The denominator contains \(2x^7\) near the end, so the two polynomials have different degrees.

Divide every term by \(x^7\). The numerator starts with \(1/x+5/x^2\) and all its remaining terms also tend to zero. In the denominator the term \(2x^7/x^7\) becomes 2, while \(6/x\), \(5/x^2\) and all the other terms vanish.
The limit is therefore \(0/2=0\), choice C. The negative direction affects the sign of \(1/x\) but leaves its limit zero.`,
  },
  {
    id: 10804, number: 681, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 3 },
    topic: "Definite Integrals", difficulty: 2, methods: [],
    question: String.raw`Evaluate: \[\int_{0}^{3}{\left( x^{4} - 4x^{3} + 7x^{2} - 6x + 2 \right)\ dx}\]`,
    choices: [String.raw`\(\frac{46}{5}\)`, String.raw`\(\frac{64}{3}\)`, String.raw`\(\frac{48}{5}\)`, String.raw`\(\frac{64}{15}\)`, "NOTA"], answer: "C",
    solution: String.raw`The coefficients of \(x^4\) and \(x^3\) suggest shifting by 1. Expand the fourth power to see what remains.
\[(x-1)^4=x^4-4x^3+6x^2-4x+1.\]
Subtracting this from the integrand leaves \(x^2-2x+1=(x-1)^2\). Set \(u=x-1\). Then \(du=dx\) and the endpoints become \(-1\) and \(2\).
\[\int_{-1}^2(u^4+u^2)\,du=\left[\frac{u^5}5+\frac{u^3}3\right]_{-1}^2.\]
Both powers at the lower endpoint are negative, so subtracting that value gives
\[\frac{32+1}{5}+\frac{8+1}{3}=\frac{48}{5}.\]
This is C.`,
  },
  {
    id: 10805, number: 682, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 4 },
    topic: "Implicit Differentiation", difficulty: 3, methods: [],
    question: String.raw`Find the slope of the line normal to the curve \(x^{3}y + \ln(x)\ln(y) - x^{2}y^{2} = 1\) at \((e,\ e).\)`,
    choices: [String.raw`\(\frac{e^{4} + 1}{e^{4} - 1}\)`, String.raw`\(\frac{e^{4} - 1}{e^{4} + 1}\)`, String.raw`\(- \frac{e^{4} + 1}{e^{4} - 1}\)`, String.raw`\(- \frac{e^{4} - 1}{e^{4} + 1}\)`, "NOTA"], answer: "D",
    solution: String.raw`First find the tangent slope \(y'\) by treating \(y\) as a function of \(x\). Differentiate each product. In particular, \((\ln y)'=y'/y\) and \((y^2)'=2yy'\).
\[\begin{aligned}
0={}&3x^2y+x^3y'+\frac{\ln y}{x}\\
&+\frac{\ln x}{y}y'-2xy^2-2x^2yy'.
\end{aligned}\]
At \(x=y=e\), both logarithms are 1. Combining the terms with and without \(y'\) gives
\[0=e^3+\frac1e+\left(\frac1e-e^3\right)y'.\]
Multiply by \(e\) and solve to get \(y'=(e^4+1)/(e^4-1)\). The normal is perpendicular to the tangent, so its slope is the negative reciprocal
\[-\frac{e^4-1}{e^4+1},\]
choice D.`,
  },
  {
    id: 10806, number: 683, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 5 },
    topic: "Improper Integrals", difficulty: 4, methods: [],
    question: String.raw`Evaluate as an ordinary improper integral: \[\int_{- 5}^{5}{(x^{3}\tan\left( x^{2} \right) + 1)\sqrt{25 - x^{2}}}dx.\]`,
    choices: [String.raw`\(\frac{25\pi}{4}\)`, String.raw`\(25\)`, String.raw`\(\frac{64}{3}\)`, String.raw`\(\frac{64\pi}{3}\)`, "NOTA"], answer: "E",
    solution: String.raw`Symmetry would cancel the odd term only if the required one-sided integrals exist. Check \(a=\sqrt{\pi/2}\), which lies inside the interval. Here \(\sin(a^2)=1\) and \(\cos(a^2)=0\). The derivative of \(\cos(x^2)\) at \(a\) is \(-2a\ne0\), so near \(a\),
\[\tan(x^2)\sim-\frac1{2a(x-a)}.\]
The factor \(x^3\sqrt{25-x^2}\) tends to a nonzero number. Thus the product has a simple pole. Its integral behaves like a nonzero multiple of \(\ln|x-a|\), which diverges as \(x\) approaches \(a\) from either side. Adding the bounded semicircle term cannot change that.

One such pole suffices to rule out an ordinary improper integral. Canceling opposite infinities would require a principal-value convention. The answer is E.`,
  },
  {
    id: 10807, number: 684, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 6 },
    topic: "Limits", difficulty: 1, methods: ["Rationalization"],
    question: String.raw`Evaluate: \(\lim_{x \rightarrow 9}\frac{18 - 2x}{3 - \sqrt{x}}\)`,
    choices: ["0", "12", "6", "DNE", "NOTA"], answer: "B",
    solution: String.raw`Direct substitution gives \(0/0\), so first look for a common factor. The numerator is \(2(9-x)\), and the square root in the denominator suggests a difference of squares.
\[9-x=(3-\sqrt x)(3+\sqrt x).\]
For \(x\) near 9 with \(x\ne9\), the factor \(3-\sqrt x\) is nonzero. Cancel it to obtain
\[\frac{18-2x}{3-\sqrt x}=2(3+\sqrt x).\]
A limit only depends on nearby values. The simplified expression is continuous at 9, so the limit is \(2(3+3)=12\), choice B.`,
  },
  {
    id: 10808, number: 685, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 7 },
    topic: "Series", difficulty: 4, methods: ["Ratio Test"],
    question: String.raw`Which of the following series diverge? \(I.\sum_{n = 2}^{\infty}\frac{1}{n{(\ln(n))}^{2}}\).  \[II.\sum_{n = 0}^{\infty}\frac{n\sqrt{n} + 2\sqrt{n} + 1}{3n^{3} + 9n^{2} + 9n + 4}\].  \(III.\sum_{n = 1}^{\infty}\frac{n!}{100000000^{n}}\)`,
    choices: ["II and III", "III", "I and II", "I and III", "NOTA"], answer: "B",
    solution: String.raw`For I, the function \(1/[x(\ln x)^2]\) is positive, continuous and decreasing for \(x\ge2\). Use the integral test with \(u=\ln x\) and \(du=dx/x\).
\[\int_{\ln2}^\infty u^{-2}\,du=\left[-\frac1u\right]_{\ln2}^{\infty}=\frac1{\ln2}.\]
This is finite, so I converges.

For II, set aside the finite \(n=0\) term. For \(n\ge1\) the dominant powers suggest comparing the summand \(a_n\) with \(n^{-3/2}\). Dividing the numerator by \(n^{3/2}\) and the denominator by \(n^3\) gives
\[\frac{a_n}{n^{-3/2}}=\frac{1+2/n+n^{-3/2}}{3+9/n+9/n^2+4/n^3}\to\frac13.\]
The comparison series converges because \(3/2>1\). The positive finite ratio gives convergence of II.

For III the ratio of successive terms is \((n+1)/10^8\). Eventually it exceeds 2, so the terms grow and cannot tend to zero. Only III diverges, choice B.`,
  },
  {
    id: 10809, number: 686, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 8 },
    topic: "Linear Approximation", difficulty: 2, methods: [],
    question: String.raw`Isaac is using Newton’s method to approximate the zero of \(f(x) = x^{3} - 3x\), and he uses \(x_{0}\) as his initial guess. To Isaac’s surprise, the next guess he obtains, \(x_{1}\), is undefined. What is a possible value of \(x_{0}\)?`,
    choices: ["1", "0", String.raw`\(\sqrt{3}\)`, "e", "NOTA"], answer: "A",
    solution: String.raw`Newton’s method uses the \(x\)-intercept of the tangent line at the current guess. Its first step is
\[x_1=x_0-\frac{f(x_0)}{f'(x_0)}.\]
A horizontal tangent away from the axis has no such intercept. Solve \(f'(x_0)=3x_0^2-3=0\) to find \(x_0=\pm1\).
At \(x_0=1\), the numerator is \(f(1)=1-3=-2\), while the denominator is zero. This makes \(x_1\) undefined. Only one possible value is requested, so A works.`,
  },
  {
    id: 10810, number: 687, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 9 },
    topic: "Definite Integrals", difficulty: 2, methods: [],
    question: String.raw`Evaluate: \(\int_{0}^{\frac{\pi}{6}}{\sec(x)dx}\)`,
    choices: [String.raw`\(\frac{\ln(3)}{2}\)`, String.raw`\(2 + \sqrt{3}\)`, String.raw`\(\ln{(3)}\)`, String.raw`\(1 + \sqrt{2}\)`, "NOTA"], answer: "A",
    solution: String.raw`To build an antiderivative, notice that the derivative of \(\sec x+\tan x\) factors as
\[\sec x\tan x+\sec^2x=\sec x(\sec x+\tan x).\]
Thus the integrand is \(u'/u\) with \(u=\sec x+\tan x\), which is positive throughout this interval. Its integral is \(\ln u\).
At \(x=0\) we have \(u=1\). At \(x=\pi/6\) we have \(u=2/\sqrt3+1/\sqrt3=\sqrt3\). Subtracting the endpoint values gives
\[\ln\sqrt3-\ln1=\tfrac12\ln3,\]
which is A.`,
  },
  {
    id: 10811, number: 688, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 10 },
    topic: "Differential Equations", difficulty: 2, methods: [],
    question: String.raw`If \(\frac{dy}{dx} + y = 1\) and \(y = 6\) when \(x = 0\), what is \(y\) when \(x = 1\)?`,
    choices: [String.raw`\(5\)`, String.raw`\(\frac{e + 5}{e}\)`, String.raw`\(\frac{5 - e}{e}\)`, String.raw`\(\frac{12}{e}\)`, "NOTA"], answer: "B",
    solution: String.raw`Rewrite the equation as \(y'=-(y-1)\). The constant solution \(y=1\) cannot meet \(y(0)=6\). On the branch through the initial point, separate variables and integrate.
\[\frac{dy}{y-1}=-dx,\qquad \ln|y-1|=-x+C.\]
At \(x=0\) the left side is \(\ln5\), so \(C=\ln5\). Exponentiating gives \(|y-1|=5e^{-x}\). Since \(y(0)-1=5>0\) and this magnitude never vanishes, take the positive sign.
\[y=1+5e^{-x},\qquad y(1)=\frac{e+5}{e}.\]
This is choice B.`,
  },
  {
    id: 10812, number: 689, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 11 },
    topic: "Optimization", difficulty: 3, methods: ["Critical Points"],
    question: "Carter is crossing a river 4 miles wide to get to a concert, which is 8 miles downstream of the point directly across the river from him. Carter is a fast runner and can run at 10 miles/hour, while he can only swim at 6 miles/hour. How long would it take Carter to get to his destination, in minutes, if he travels along the path that takes the minimum amount of time?",
    choices: ["80", "48", "64", "75", "NOTA"], answer: "A",
    solution: String.raw`[[solution-diagram:mu-2023-sw-11]]

Let \(X\) be the distance downstream to the landing point. Landing upstream of the start or past the concert would lengthen both legs compared with landing at the nearer endpoint, so \(0\le X\le8\).
The right triangle gives a swim of \(Y=\sqrt{16+X^2}\) miles. Divide each distance by its speed to get the time in hours.
\[T(X)=\frac{\sqrt{16+X^2}}6+\frac{8-X}{10}.\]
Moving the landing point saves running time but increases swimming time. At the optimum the two rates balance.
\[T'(X)=\frac{X}{6\sqrt{16+X^2}}-\frac1{10}=0.\]
Thus \(5X=3\sqrt{16+X^2}\). Squaring gives \(16X^2=144\), so \(X=3\) and \(Y=5\). Since \(T''(X)=16/[6(16+X^2)^{3/2}]>0\), this gives the unique minimum.
The swim takes \(60(5/6)=50\) minutes and the run takes \(60(5/10)=30\) minutes, giving 80 minutes, choice A.`,
  },
  {
    id: 10813, number: 690, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 12 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`A radioactive carp bit Carter while he was swimming across the river, and as a result, he is undergoing metamorphosis! Carter’s body is currently a cone with a radius of 2 meters and a height of 6 meters, but the radioactive chemicals in his bloodstream are making his volume decrease at a rate of \(36\pi\ m^{3}/s\) such that the ratio between his height and radius remains constant. How fast, in meters per second, is Carter’s height decreasing at this point?`,
    choices: ["3", "6", "9", "18", "NOTA"], answer: "C",
    solution: String.raw`The height-to-radius ratio is \(6/2=3\) throughout the change, so we can eliminate \(h\) before differentiating. Keep \(r\) variable until after taking the derivative. The negative sign in \(V'=-36\pi\) records the loss of volume.
Noting \(h = 3r,\) we get

    \[V = \frac{1}{3}\pi r^{2}(3r) = \pi r^{3}.\]

    Taking the derivative of both sides, we get

    \[V' = 3\pi r^{2}r'\ \Rightarrow \ r' = \frac{- 36\pi}{3\pi \cdot 2^{2}} = - 3.\]

    Thus, \(h' = - 9,\) and since we want the speed that \(h\) is changing, the answer is \(9.\)
In the last step, differentiating \(h=3r\) gives \(h'=3r'=3(-3)\) meters per second.`,
  },
  {
    id: 10814, number: 691, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 13 },
    topic: "Optimization", difficulty: 2, methods: [],
    question: String.raw`Carter goes home after recovering from the radioactive carp attack, and he sees that his neighbor Kayne is building a rectangular fence. Kayne’s house’s wall makes up one side of the fence, while the other three sides are to be built with 30 feet of fencing. Kayne fences off a square area of 100 \(\mathrm{ft}^{2}\), while Carter knows that the maximum amount of area Kayne could have fenced off rectangularly is \(M\) \(\mathrm{ft}^{2}\). What is \(M\)?`,
    choices: [String.raw`\(\frac{225}{2}\)`, String.raw`\(100\)`, String.raw`\(\frac{361}{3}\)`, "125", "NOTA"], answer: "A",
    solution: String.raw`Call the side of the fence opposite the house \(y\), and the other two sides \(x\), then

    \(y + 2x = 30\ \Rightarrow \ y = 30 - 2x\) is our limiting condition.

    We are trying to maximize the fenced off area, which is given by \(A = xy.\)

    Substitute in the limiting condition, we get

    \[A = 30x - 2x^{2}.\]

    Taking the derivative and setting it to 0,

    \[\frac{dA}{dx} = 30 - 4x = 0\ \Rightarrow \ x = \frac{15}{2}.\]

    Substituting x back into limiting condition to solve for y, we get \(y = 15.\) Thus,

    \[A_{\max} = 15 \cdot \frac{15}{2} = \frac{225}{2} = M.\]
The square is just one feasible arrangement. On the entire feasible interval \(0\le x\le15\), the second derivative \(A''(x)=-4\) is negative. This proves the critical point gives the maximum. Its area, \(112.5\) square feet, exceeds the square's 100.`,
  },
  {
    id: 10815, number: 692, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 14 },
    topic: "Rate of Change", difficulty: 3, methods: [],
    question: String.raw`Kayne is racing against Tyler, both starting at the same point. Kayne starts at rest with 0 acceleration and starts to run with constant jerk (derivative of acceleration) of 6 \(m/s^{3}\), while Tyler starts with velocity 4 \(m/s\) and constantly accelerates at a rate of 6 \(m/s^{2}\). The two start racing and reach the finish line at the exact same time. What nonzero distance did both of them run, in meters?`,
    choices: [String.raw`\(\frac{95}{6}\)`, "16", "24", "64", "NOTA"], answer: "D",
    solution: String.raw`Jerk is the derivative of acceleration. Since Kayne starts with velocity and acceleration zero, successively integrating 6 gives acceleration \(6t\), velocity \(3t^2\), and distance \(t^3\). Tyler starts at 4 m/s with acceleration 6, giving velocity \(6t+4\) and distance \(3t^2+4t\). Setting the distances equal gives \(t(t+1)(t-4)=0\). The only positive root is 4, so both run \(4^3=64\) meters.
To see which solutions matter, subtract Tyler's distance from Kayne's and factor.
\[t^3-3t^2-4t=t(t^2-3t-4)=t(t-4)(t+1).\]
The zero at \(t=0\) is the starting line and \(t=-1\) precedes the race. Checking Tyler at \(t=4\) gives \(3(16)+4(4)=64\) as well.`,
  },
  {
    id: 10816, number: 693, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 15 },
    topic: "Definite Integrals", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Evaluate: \(\int_{0}^{\frac{\pi}{3}}{\sec^{5}(x)\tan^{3}(x)dx}.\)`,
    choices: [String.raw`\(12\)`, String.raw`\(\frac{416}{35}\)`, String.raw`\(\frac{59}{5}\)`, String.raw`\(\frac{418}{35}\)`, "NOTA"], answer: "D",
    solution: String.raw`The odd power of tangent lets us reserve one \(\tan x\) and one \(\sec x\) for the differential. The identity \(\tan^2 x=\sec^2 x-1\) then removes every remaining tangent.
Substitute \(u=\sec x\), \(du=\sec x\tan x\,dx\). Factor out \(\sec x\tan x\) before changing variables. The remaining factors give \(\sec^4x\tan^2x=u^4(u^2-1)\) and the new bounds are 1 and 2. Thus \(\int_1^2(u^6-u^4)\,du=[u^7/7-u^5/5]_1^2=418/35\).
In detail, \(\sec0=1\) and \(\sec(\pi/3)=2\), so the endpoint subtraction is
\[\frac{128-1}{7}-\frac{32-1}{5}=\frac{635-217}{35}=\frac{418}{35}.\]`,
  },
  {
    id: 10817, number: 694, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 16 },
    topic: "Applications of Integration", difficulty: 2, methods: [],
    question: String.raw`Find the average value of the function \(f(x) = \frac{3}{1 + 9x^{2}}\) over the interval \(\left\lbrack 0,\ \frac{1}{3} \right\rbrack.\)`,
    choices: [String.raw`\(\frac{\tan^{- 1}\left( \frac{1}{9} \right)}{3}\)`, String.raw`\(\frac{\pi}{4}\)`, String.raw`\(\frac{3\pi}{4}\)`, String.raw`\(\frac{9}{2}\)`, "NOTA"], answer: "C",
    solution: String.raw`The mean value of \(f\) over \([a,b]\) is \(\frac1{b-a}\int_a^b f(x)\,dx\). Here the interval length is \(1/3\) and an antiderivative is \(\arctan(3x)\). Thus the mean is \(3(\arctan1-\arctan0)=3\pi/4\).
To see where the inverse tangent comes from, set \(u=3x\). Then \(3\,dx=du\) and the bounds become 0 and 1.
\[\int_0^1\frac{du}{1+u^2}=[\arctan u]_0^1=\frac{\pi}{4}.\]
This gives the area. Dividing by the width \(1/3\) converts it to the average height, which lies between \(f(1/3)=3/2\) and \(f(0)=3\).`,
  },
  {
    id: 10818, number: 695, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 17 },
    topic: "Definite Integrals", difficulty: 3, methods: ["Parity"],
    question: String.raw`Evaluate: \[\int_{- \frac{\pi}{3}}^{\frac{\pi}{3}}\frac{1}{1 - \sin(x)}\ dx.\]`,
    choices: ["4", String.raw`\(2\sqrt{3}\)`, String.raw`\(3\sqrt{2}\)`, String.raw`\(\sqrt{3}\)`, "NOTA"], answer: "B",
    solution: String.raw`The interval is symmetric about zero. Pair the value at \(x\) with the value at \(-x\) so that the two denominators are conjugates. Let \(a=\pi/3\) and call the integral \(I\). Since \(\sin(-x)=-\sin x\), changing variables to \(u=-x\) gives
\[I=\int_{-a}^{a}\frac{du}{1+\sin u}.\]
Adding the two representations doubles the integral. Inside the sum,
\[\frac1{1-\sin x}+\frac1{1+\sin x}=\frac2{1-\sin^2 x}=2\sec^2 x.\]
Divide by 2 and integrate. Cosine never vanishes on this interval.
\[I=[\tan x]_{-a}^{a}=\sqrt3-(-\sqrt3)=2\sqrt3.\]
This is B.`,
  },
  {
    id: 10819, number: 696, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 18 },
    topic: "Limits", difficulty: 2, methods: ["Exponential Limits"],
    question: String.raw`Simplify: \[\lim_{n \rightarrow \infty}\left( 1 - \frac{1}{n} \right)^{- 3n}\]`,
    choices: [String.raw`\(e^{- 3}\)`, String.raw`\(e^{\frac{1}{3}}\)`, String.raw`\(e^{3}\)`, String.raw`\(e^{- \frac{1}{3}}\)`, "NOTA"], answer: "C",
    solution: String.raw`The base tends to 1 while the exponent grows in magnitude, so substituting the limiting base alone loses the effect of the exponent.
Put \(u=-1/n\). Then \(u\to0^-\) and \(-3n=3/u\). Thus
\[(1-1/n)^{-3n}=\big[(1+u)^{1/u}\big]^3.\]
The logarithm of the bracket is \(\ln(1+u)/u\), which tends to 1 by the derivative of \(\ln x\) at 1. Exponentiating gives \(e\) for the bracket, so the limit is \(e^3\), choice C.`,
  },
  {
    id: 10820, number: 697, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 19 },
    topic: "Power Series", difficulty: 2, methods: [],
    question: String.raw`For a certain function \(f(x),\) its Maclaurin series can be given as \(5 + 3x + 23x^{2} - 7x^{3} + \ldots\) What is \(f^{'''}(0)\)?`,
    choices: ["-7", "21", "-21", "-14", "NOTA"], answer: "E",
    solution: String.raw`The Maclaurin series for a function \(f(x)\) is

    \[\begin{aligned}
&f(x) = f(0) + \frac{f^{(1)}(0) \cdot x}{1!}\\
&+ \frac{f^{(2)}(0) \cdot x^{2}}{2!} + \frac{f^{(3)}(0) \cdot x^{3}}{3!} + \ldots
\end{aligned}\]

    Matching up the coefficients,

    \[\frac{f^{(3)}(0) \cdot x^{3}}{3!} = - 7x^{3},\]

    \[\frac{f^{(3)}(0)}{6} = - 7,\]

    \[f^{'''}(0) = - 42.\]
One can also differentiate the series three times. Terms below degree 3 disappear, and higher powers still contain \(x\) at the end. Only \(-7x^3\) contributes at zero, giving \(-7\cdot3\cdot2\cdot1=-42\). None of A–D matches, so choose E.`,
  },
  {
    id: 10821, number: 698, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 20 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Power Series"],
    question: String.raw`Evaluate: \(\int_{0}^{1}\frac{\ln(1 - x)}{x}\ dx.\)`,
    choices: [String.raw`\(\frac{\pi^{2}}{12}\)`, String.raw`\(\frac{\pi^{2}}{6}\)`, String.raw`\(- \frac{\pi^{2}}{6}\)`, String.raw`\(- \frac{\pi^{2}}{12}\)`, "NOTA"], answer: "C",
    solution: String.raw`The series comes from integrating \(1/(1-t)=1+t+t^2+\cdots\) from 0 to \(x\). Work first with the negative of the requested integral to keep all coefficients positive.
Expand \(-\ln(1-x)=\sum_{n=1}^\infty x^n/n\) for \(0\le x<1\). Dividing by \(x\) gives a series of nonnegative terms, so monotone convergence justifies integrating up to the improper endpoint term by term. Since \(\int_0^1x^{n-1}/n\,dx=1/n^2\), the original integral is \(-\sum_{n=1}^\infty1/n^2=-\pi^2/6\).
More explicitly, the \(n\)th contribution is
\[\frac1n\int_0^1x^{n-1}\,dx=\frac1n\left[\frac{x^n}n\right]_0^1.\]
The two factors of \(1/n\) explain the appearance of the Basel sum \(\sum 1/n^2=\pi^2/6\). Restoring the minus sign agrees with \(\ln(1-x)<0\) throughout \((0,1)\).`,
  },
  {
    id: 10822, number: 699, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 21 },
    topic: "Power Series", difficulty: 3, methods: [],
    question: String.raw`If \(f(x) = x^{3}\cos(x) + x^{2}\sin(x),\) find \(f^{(5)}(0)\).`,
    choices: [String.raw`\(64\)`, String.raw`\(- 80\)`, String.raw`\(- 64\)`, String.raw`\(80\)`, "NOTA"], answer: "B",
    solution: String.raw`The Maclaurin coefficient of \(x^5\) is \(f^{(5)}(0)/5!\). The outside powers tell us how far to expand each factor.
\[x^3\cos x=x^3(1-x^2/2!+\cdots),\]
\[x^2\sin x=x^2(x-x^3/3!+\cdots).\]
The missing terms have degree at least 7 after multiplication and cannot affect this coefficient. The two fifth-degree terms add to \(-(1/2+1/6)x^5=-2x^5/3\).
Multiply by \(5!=120\) to obtain \(f^{(5)}(0)=-80\), choice B.`,
  },
  {
    id: 10823, number: 700, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 22 },
    topic: "Polar Area", difficulty: 4, methods: [],
    question: String.raw`Compute the area inside both of the polar curves \(r(\theta) = 2 + 2\cos(\theta)\) and \(r(\theta) = \ 2 + 2\sin(\theta)\).`,
    choices: [String.raw`\(6\pi - 8\sqrt{2}\)`, String.raw`\(2\pi - \frac{3\sqrt{3}}{2}\)`, String.raw`\(8\pi - 6\sqrt{3}\)`, String.raw`\(3\pi + 6\sqrt{2}\)`, "NOTA"], answer: "A",
    solution: String.raw`Along any ray, the overlap extends from the origin to the smaller of the two radii. Solve \(\sin\theta=\cos\theta\) to locate the switch points \(\pi/4\) and \(5\pi/4\). Between them, \(\sin\theta\ge\cos\theta\), so the cosine curve limits the overlap. Reflection across \(y=x\) exchanges the curves and gives an equal area on the other side.
Using the polar area element \(\tfrac12 r^2\,d\theta\), the factor of 2 from reflection cancels the half.
\[A=\int_{\pi/4}^{5\pi/4}(2+2\cos\theta)^2\,d\theta.\]
Expand and use \(4\cos^2\theta=2+2\cos(2\theta)\). The integrand becomes \(6+8\cos\theta+2\cos(2\theta)\), giving
\[A=[6\theta+8\sin\theta+\sin(2\theta)]_{\pi/4}^{5\pi/4}.\]
The double-angle sine equals 1 at both endpoints. The angle increases by \(\pi\) and the sine drops from \(\sqrt2/2\) to \(-\sqrt2/2\). Thus \(A=6\pi-8\sqrt2\), choice A.`,
  },
  {
    id: 10824, number: 701, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 23 },
    topic: "Definite Integrals", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Evaluate: \(\int_{0}^{1}\left( e^{e^{x}} - e^{e^{x} - x} \right)dx\)`,
    choices: [String.raw`\(e^{e + 1} + 1\)`, String.raw`\(e^{e - 1} - 1\)`, String.raw`\(e^{e - 1} - e\)`, String.raw`\(e^{e + 1} - e\)`, "NOTA"], answer: "C",
    solution: String.raw`Compare the exponents. They differ by \(x\), so \(e^{e^x}=e^{e^x-x}\cdot e^x\). Taking out the common exponential exposes exactly the factor needed for a substitution.
Factor the integrand as \((e^x-1)e^{e^x-x}\). We notice that \(e^x-1\) is the derivative of \(e^x-x\), so substitute \(u=e^x-x\). The bounds are 1 and \(e-1\). Integrating \(e^u\) gives \(e^{e-1}-e\).
Specifically \(u(0)=e^0-0=1\) and \(u(1)=e^1-1=e-1\), so the last step is
\[\int_1^{e-1}e^u\,du=[e^u]_1^{e-1}.\]
The lower endpoint contributes \(e^1=e\), giving C.`,
  },
  {
    id: 10825, number: 702, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 24 },
    topic: "Limits", difficulty: 3, methods: ["Rationalization"],
    question: String.raw`Evaluate: \[\lim_{x \rightarrow \infty}\left( \sqrt{x^{4} + 4x^{3} + 12x^{2} + 9x + 6} - \sqrt{x^{4} + 4x^{3} + 8x^{2} - 4x + 2} \right)\]`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "DNE", "NOTA"], answer: "C",
    solution: String.raw`Both roots grow like \(x^2\), so separate limits would give the indeterminate form \(\infty-\infty\). Let \(A\) and \(B\) be the two radicands. Multiplying by the conjugate gives
\[\sqrt A-\sqrt B=\frac{A-B}{\sqrt A+\sqrt B}.\]
The fourth- and third-degree terms cancel. The surviving coefficients are \(12-8=4\), \(9-(-4)=13\) and \(6-2=4\).
Rationalize the difference. Subtracting the radicands gives \(4x^2+13x+4\). Divide this numerator and the sum of the radicals in the denominator by \(x^2\). Each radical divided by \(x^2\) tends to 1 as \(x\to\infty\), while the numerator tends to 4. The requested limit is \(4/(1+1)=2\).
For example, \(\sqrt A/x^2=\sqrt{A/x^4}\), and \(A/x^4=1+4/x+12/x^2+9/x^3+6/x^4\to1\). The same argument applies to \(B\).`,
  },
  {
    id: 10826, number: 703, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 25 },
    topic: "Optimization", difficulty: 3, methods: [],
    question: String.raw`What is the volume of the largest right circular cylinder that can be inscribed inside a sphere of radius \(6\)?`,
    choices: [String.raw`\(108\pi\)`, String.raw`\(108\sqrt{2}\pi\)`, String.raw`\(96\pi\)`, String.raw`\(96\sqrt{3}\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`Draw a picture of the cylinder inscribed in the sphere of radius 6; it's apparent that if the radius of the cylinder is \(r\) and the height is \(h\), then \(r,\ \frac{h}{2},\) and \(6\) form a right triangle, with \(6^{2} = r^{2} + \frac{h^{2}}{4}.\)

    Thus, our limiting condition is \(r^{2} = 36 - \frac{h^{2}}{4}\) and we need to maximize the volume of the cylinder: \(\pi r^{2}h.\)

    Substituting in \(36 - \frac{h^{2}}{4}\) for \(r^{2}\), we get \(36\pi h - \frac{\pi h^{3}}{4}\) as the volume of the cylinder. Taking the derivative with respect to \(h\) and setting it equal to \(0\), we get

    \[36\pi - \frac{3\pi h^{2}}{4} = 0\ \Rightarrow h = 4\sqrt{3}.\]

    Plugging \(h\) back into \(r^{2} + \frac{h^{2}}{4} = 36\), we get \(r = 2\sqrt{6}.\) Thus, the volume of the largest cylinder that can fit inside the sphere of radius 6 is \(\pi \cdot 24 \cdot 4\sqrt{3} = 96\sqrt{3}\pi.\)
The critical height gives a maximum because \(0\le h\le12\), both endpoint volumes are zero, and \(V'(h)\) changes from positive to negative at \(4\sqrt3\).`,
  },
  {
    id: 10827, number: 704, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 26 },
    topic: "Improper Integrals", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Evaluate: \[\int_{0}^{\frac{\pi}{2}}\frac{\sin^{3}(x)}{\sqrt{\cos(x)}}\ dx.\]`,
    choices: [String.raw`\(\frac{3}{2}\)`, "0", String.raw`\(\frac{9}{4}\)`, String.raw`\(\frac{8}{5}\)`, "NOTA"], answer: "D",
    solution: String.raw`The denominator approaches zero at \(\pi/2\). First integrate to \(b<\pi/2\), then take the limit. Split \(\sin^3x\) into \(\sin^2x\sin x\) and let \(u=\sqrt{\cos x}\). Differentiating \(u^2=\cos x\) gives \(\sin x\,dx=-2u\,du\), while \(\sin^2x=1-\cos^2x=1-u^4\).
The \(u\) in the denominator cancels. Reversing the bounds absorbs the minus sign and gives
\[2\int_{\sqrt{\cos b}}^1(1-u^4)\,du.\]
As \(b\to\pi/2\), the lower bound goes to zero and the new integrand stays continuous there. Hence the integral converges to
\[2[u-u^5/5]_0^1=2(1-1/5)=8/5,\]
choice D.`,
  },
  {
    id: 10828, number: 705, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 27 },
    topic: "Differential Equations", difficulty: 3, methods: ["First-Order Linear Equations"],
    question: String.raw`If \(\frac{dy}{dx} + y = x^{2}\) and \(y = 6\) when \(x = 0\), what is \(y\) when \(x = 2\)?`,
    choices: [String.raw`\(\frac{4e + 4}{e}\)`, String.raw`\(\frac{e^{2} + 4}{e^{2}}\)`, String.raw`\(\frac{e + 2}{e}\)`, String.raw`\(\frac{2e^{2} + 4}{e^{2}}\)`, "NOTA"], answer: "D",
    solution: String.raw`Choose an integrating factor whose derivative equals itself, since the coefficients of \(y'\) and \(y\) are both 1. Multiplying by \(e^x\) makes the left side a product derivative.
\[e^xy'+e^xy=(e^xy)'=x^2e^x.\]
Integrate by parts, differentiating the polynomial each time.
\[\int x^2e^x\,dx=x^2e^x-2\int xe^x\,dx,\]
\[\int xe^x\,dx=xe^x-e^x+C.\]
After collecting constants, \(e^xy=e^x(x^2-2x+2)+C\). At \(x=0\), \(6=2+C\), so \(C=4\). Divide by \(e^x\) and evaluate at 2.
\[y(2)=4-4+2+4e^{-2}=\frac{2e^2+4}{e^2}.\]
This is D.`,
  },
  {
    id: 10829, number: 706, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 28 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Partial Fractions"],
    question: String.raw`Evaluate: \[\int_{0}^{\frac{\pi}{2}}\frac{1}{\sin^{4}{(x)} + \cos^{4}{(x)}}\ dx.\]`,
    choices: [String.raw`\(\frac{\pi}{2}\)`, String.raw`\(\frac{\pi}{\sqrt{2}}\)`, String.raw`\(\pi\)`, String.raw`\(\pi\sqrt{2}\)`, "NOTA"], answer: "B",
    solution: String.raw`Both fourth powers can be expressed in terms of tangent by dividing by \(\cos^4x\). Put \(u=\tan x\), so \(du=\sec^2x\,dx\) and \(\sec^2x=1+u^2\). As \(x\to\pi/2\) from below, \(u\to\infty\). Thus
\[I=\int_0^\infty\frac{1+u^2}{1+u^4}\,du.\]
To factor the denominator write it as \((1+u^2)^2-2u^2\). Define \(Q_\pm=u^2\pm\sqrt2u+1\). Their product is \(1+u^4\), and their sum is \(2(1+u^2)\). Consequently
\[\frac{1+u^2}{1+u^4}=\frac12\left(\frac1{Q_+}+\frac1{Q_-}\right).\]
Complete each square to get \(2Q_\pm=(\sqrt2u\pm1)^2+1\). Substituting \(v=\sqrt2u\pm1\) in each piece gives an antiderivative
\[\frac{\arctan(\sqrt2u+1)+\arctan(\sqrt2u-1)}{\sqrt2}.\]
At zero the angles are \(\pi/4\) and \(-\pi/4\). At infinity both approach \(\pi/2\). Their total change is \(\pi\), giving \(\pi/\sqrt2\), choice B.`,
  },
  {
    id: 10830, number: 707, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 29 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Geometric Series"],
    question: String.raw`Evaluate: \[\int_{0}^{\infty}{e^{- x\ }\left| \sin{(x)} \right|}dx.\]`,
    choices: [String.raw`\(\frac{e^{\pi} + 1}{2(e^{\pi} - 1)}\)`, String.raw`\(\frac{e^{\pi} - 1}{2(e^{\pi} + 1)}\)`, String.raw`\(\frac{e^{\pi} + 1}{2(1 - e^{- \pi})}\)`, String.raw`\(\frac{1 - e^{- \pi}}{2}\)`, "NOTA"], answer: "A",
    solution: String.raw`On \([0,\pi]\) the sine is nonnegative. Let \(I\) be the contribution from that first interval. On \([k\pi,(k+1)\pi]\), put \(x=k\pi+t\). Then \(|\sin x|=\sin t\) and \(e^{-x}=e^{-k\pi}e^{-t}\), so this interval contributes \(e^{-k\pi}I\).
The full integral is therefore \(I/(1-e^{-\pi})\) by the geometric sum formula.

To find \(I\), integrate by parts twice, using \(-e^{-x}\) as the antiderivative of \(e^{-x}\). The sine boundary term vanishes at 0 and \(\pi\), giving
\[I=\int_0^\pi e^{-x}\cos x\,dx.\]
The next integration gives
\[I=[-e^{-x}\cos x]_0^\pi-I=1+e^{-\pi}-I.\]
Thus \(I=(1+e^{-\pi})/2\). Substitute into the total and multiply top and bottom by \(e^\pi\) to obtain \((e^\pi+1)/[2(e^\pi-1)]\), choice A.`,
  },
  {
    id: 10831, number: 708, division: "Mu",
    source: { competition: "2023 March Statewide", event: "Calculus Individual", questionNumber: 30 },
    topic: "Limits", difficulty: 3, methods: ["Power Series"],
    question: String.raw`Evaluate: \[\lim_{x \rightarrow 0}\frac{\ln\left( \frac{\sin(x)}{x} \right)}{x^{2}}\]`,
    choices: [String.raw`\(- \frac{1}{3}\)`, String.raw`\(- \frac{1}{6}\)`, String.raw`\(0\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`Because the denominator is \(x^2\), we need the first nonzero quadratic term in the logarithm. Expand sine through its cubic term before dividing by \(x\).
\[\sin x=x-\frac{x^3}6+O(x^5),\]
\[\frac{\sin x}{x}=1-\frac{x^2}6+O(x^4).\]
Let \(u=\sin x/x-1\). Then \(u\) is of order \(x^2\), so \(u^2\) is of order \(x^4\). In \(\ln(1+u)=u+O(u^2)\), only the first term affects the limit.
\[\frac{\ln(\sin x/x)}{x^2}=\frac{-x^2/6+O(x^4)}{x^2}=-\frac16+O(x^2).\]
The remaining error tends to zero, so the limit is \(-1/6\), choice B.`,
  },
];
