import type { Question } from "@/types/question";

export const muState2025SequencesSeriesQuestions: Question[] = [
  {
    id: 11313, number: 1190, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 1 },
    topic: "Sequences", difficulty: 1, methods: [],
    question: String.raw`Find \(\lim_{n\to\infty}a_n\) if \(a_n\) is defined below. \(a_n=\frac{n^2+2n+3}{2n^2+3n+4}\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(2\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`The leading terms dominate because the numerator and denominator are both quadratic. Divide by \(n^2\) to see \(a_n=\frac{1+2/n+3/n^2}{2+3/n+4/n^2}\). As \(n\to\infty\), all terms with \(n\) in the denominator tend to zero. This leaves the quotient \(1/2\).`,
  },
  {
    id: 11314, number: 1191, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 2 },
    topic: "Power Series", difficulty: 1, methods: ["Taylor Series"],
    question: String.raw`Find \(f(\frac\pi2)\) if \(f\) is given below. \(f(x)=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n+1)!}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(\frac1\pi\)`, String.raw`\(\frac2\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`Multiplying the series by \(x\) changes \(x^{2n}\) to \(x^{2n+1}\). Thus \(xf(x)=\sum_{n=0}^\infty(-1)^nx^{2n+1}/(2n+1)!=\sin x\) by the Maclaurin series for sine. At the given nonzero input we can divide by \(x\), so \(f(\pi/2)=\sin(\pi/2)/(\pi/2)=2/\pi\).`,
  },
  {
    id: 11315, number: 1192, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 3 },
    topic: "Series", difficulty: 1, methods: ["Parity"],
    question: String.raw`Describe the convergence of the sum below. \(\sum_{n=1}^\infty\frac{1+(-1)^n}n\).`,
    choices: ["Absolutely Convergent", "Conditionally Convergent", "Divergent", "Bifurcates", "NOTA"], answer: "C",
    solution: String.raw`When \(n\) is odd the numerator is \(1-1=0\). When \(n=2k\) it is \(1+1=2\), so the term is \(2/(2k)=1/k\). Thus the partial sum through \(n=2N\) equals \(\sum_{k=1}^N1/k\). These harmonic partial sums grow without bound, so the given series diverges.`,
  },
  {
    id: 11316, number: 1193, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 4 },
    topic: "Linear Approximation", difficulty: 1, methods: ["Taylor Series", "Quadratic Formula"],
    question: String.raw`Use the second order Maclaurin series for \(\cos(x)\) to approximate the positive \(x\) value for which \(\cos(x)=4x\).`,
    choices: [String.raw`\(-4+3\sqrt2\)`, String.raw`\(-4-3\sqrt2\)`, String.raw`\(-2+\sqrt2\)`, String.raw`\(-2-\sqrt2\)`, "NOTA"], answer: "A",
    solution: String.raw`For cosine, the value and first two derivatives at zero are \(1,0,-1\). The second-order Maclaurin polynomial is therefore \(1-x^2/2\). Set \(1-x^2/2=4x\) and rearrange to \(x^2+8x-2=0\). The quadratic formula gives \(x=(-8\pm\sqrt{64+8})/2=-4\pm3\sqrt2\). Only \(-4+3\sqrt2\) is positive.`,
  },
  {
    id: 11317, number: 1194, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 5 },
    topic: "Linear Approximation", difficulty: 3, methods: ["Taylor Series", "Mean Value Theorem"],
    question: String.raw`If you wanted to approximately solve \(\cos(ax)=bx\) using the second order Maclaurin series for \(\cos(ax)\), which of the following choices for \(a\) and \(b\) would give the best approximation to the smallest positive root, minimizing the absolute error? Answers are given as \((a,b)\).`,
    choices: [String.raw`\((1,5)\)`, String.raw`\((2,4)\)`, String.raw`\((4,2)\)`, String.raw`\((5,1)\)`, "NOTA"], answer: "A",
    solution: String.raw`The Maclaurin polynomial is most accurate near \(ax=0\). A larger \(b\) steepens the line and a smaller \(a\) slows the change in cosine. Both suggest \((1,5)\). We can verify the root errors directly.

Let \(q\) solve \(1-a^2q^2/2=bq\) with \(q>0\). Then \(q=2/(b+\sqrt{b^2+2a^2})\). Write \(t=aq\). In choice A, \(t<0.2\). In B, C and D the formula gives \(0.4<t<\sqrt2\).

Let \(F(x)=\cos(ax)-bx\). On \([0,\pi/(2a)]\) it decreases from positive to negative and \(b\le\lvert F'(x)\rvert\le a+b\). Its unique root there is the first positive root \(r\). The alternating cosine series gives \(t^4/24-t^6/720\le F(q)\le t^4/24\), so \(q<r\). By the mean value theorem \(F(q)/(a+b)\le r-q\le F(q)/b\).

For A the error is less than \(0.2^4/(24\cdot5)<0.000014\). For each other choice, \(a+b=6\) and \(1-t^2/30>14/15\), so the error exceeds \(0.4^4(14/15)/(24\cdot6)>0.00016\). Therefore A gives the best approximation.`,
  },
  {
    id: 11318, number: 1195, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 6 },
    topic: "Limits", difficulty: 1, methods: ["Taylor Series"],
    question: String.raw`Evaluate the following limit. \(\lim_{x\to0}\frac{e^x-1-x-\frac{x^2}2}{x^3}\).`,
    choices: [String.raw`\(\frac16\)`, String.raw`\(\frac13\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, "NOTA"], answer: "A",
    solution: String.raw`Use the Maclaurin expansion \(e^x=1+x+x^2/2+x^3/6+O(x^4)\). Subtracting \(1+x+x^2/2\) cancels all terms of degree below three, so the numerator becomes \(x^3/6+O(x^4)\). Dividing by \(x^3\) gives \(1/6+O(x)\), which approaches \(1/6\).`,
  },
  {
    id: 11319, number: 1196, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 7 },
    topic: "Power Series", difficulty: 1, methods: ["Root Test"],
    question: String.raw`Find the interval of convergence for the sum below. \(\sum_{n=1}^\infty\frac{2^nx^n}{n^n}\).`,
    choices: [String.raw`\((-\frac12,\frac12)\)`, String.raw`\([-1,1)\)`, String.raw`\([-1,1]\)`, String.raw`\((-\infty,\infty)\)`, "NOTA"], answer: "D",
    solution: String.raw`The numerator and denominator are both \(n\)th powers, so use the root test. For fixed real \(x\) the \(n\)th root of the absolute value of the summand is \(2\lvert x\rvert/n\). Its limit is \(0\), which is less than \(1\) for every choice of \(x\). The interval of absolute convergence is therefore \((-\infty,\infty)\).`,
  },
  {
    id: 11320, number: 1197, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 8 },
    topic: "Binomial Expansion", difficulty: 2, methods: ["Binomial Theorem"],
    question: String.raw`Find the coefficient of \(x^3\) in the Maclaurin series of \(\sqrt{2+x}\).`,
    choices: [String.raw`\(\frac{\sqrt2}{128}\)`, String.raw`\(\frac{\sqrt2}{64}\)`, String.raw`\(\frac{\sqrt2}{32}\)`, String.raw`\(\frac{\sqrt2}{16}\)`, "NOTA"], answer: "A",
    solution: String.raw`Factor out \(\sqrt2\) to write \(\sqrt{2+x}=\sqrt2(1+x/2)^{1/2}\). The generalized binomial theorem gives cubic term \(\sqrt2\binom{1/2}3(x/2)^3\).

Here \(\binom{1/2}3=\frac{(1/2)(-1/2)(-3/2)}{3!}=1/16\). The additional factor of \(1/8\) from cubing \(x/2\) gives the coefficient \(\sqrt2/128\).`,
  },
  {
    id: 11321, number: 1198, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 9 },
    topic: "Geometric Series", difficulty: 2, methods: ["Power Series"],
    question: String.raw`Evaluate the following sum. \(\sum_{n=1}^\infty\frac n{4^n}\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac49\)`, String.raw`\(\frac23\)`, String.raw`\(\frac43\)`, "NOTA"], answer: "B",
    solution: String.raw`For \(\lvert x\rvert<1\) the geometric series gives \(\sum_{n=0}^\infty x^n=1/(1-x)\). Differentiate within the interval of convergence to get \(\sum_{n=1}^\infty nx^{n-1}=1/(1-x)^2\).

Multiplying both sides by \(x\) gives the desired power \(x^n\). Substitute \(x=1/4\) to obtain \(\sum_{n=1}^\infty n/4^n=(1/4)/(1-1/4)^2=(1/4)/(9/16)=4/9\).`,
  },
  {
    id: 11322, number: 1199, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 10 },
    topic: "Sequences", difficulty: 1, methods: [],
    question: String.raw`For a sequence of numbers \(\{a_n\}_{n=1}^\infty\) with \(a_n=\frac{\sqrt{n^2+4}}n\), describe the behavior of the sequence.`,
    choices: ["Monotonically Increasing and Bounded", "Monotonically Increasing and Unbounded", "Monotonically Decreasing and Bounded", "Monotonically Decreasing and Unbounded", "NOTA"], answer: "C",
    solution: String.raw`Since \(n\ge1\), bring the denominator inside the square root to obtain \(a_n=\sqrt{1+4/n^2}\). The quantity \(4/n^2\) strictly decreases with \(n\) and square root is increasing, so \(a_{n+1}<a_n\).

Also \(0<4/n^2\le4\), which gives \(1<a_n\le\sqrt5\). The sequence is monotonically decreasing and bounded, approaching \(1\) from above.`,
  },
  {
    id: 11323, number: 1200, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 11 },
    topic: "Riemann Sums", difficulty: 2, methods: ["Exponential Functions"],
    question: String.raw`Evaluate the following sum. \(\lim_{n\to\infty}\sum_{k=1}^n\frac{\sqrt[n]{e^k}}n\).`,
    choices: [String.raw`\(1\)`, String.raw`\(e-1\)`, String.raw`\(e\)`, String.raw`\(e^2\)`, "NOTA"], answer: "B",
    solution: String.raw`Bring the \(n\)th root into the exponent to obtain \(\sqrt[n]{e^k}=e^{k/n}\). The sum is now \(\sum_{k=1}^n e^{k/n}(1/n)\). This is a right-endpoint Riemann sum for \(f(x)=e^x\) on \([0,1]\), with widths \(1/n\) and sample points \(k/n\). Its limit is \(\int_0^1 e^x\,dx=[e^x]_0^1=e-1\).`,
  },
  {
    id: 11324, number: 1201, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 12 },
    topic: "Geometric Series", difficulty: 2, methods: ["Infinite Geometric Series", "Integration"],
    question: String.raw`Evaluate the following expression. \(\int_0^{1/2}\sum_{n=0}^\infty x^{n+1}\,dx\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\ln(4)-\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(\ln(2)-\frac12\)`, "NOTA"], answer: "D",
    solution: String.raw`On the whole interval \(0\le x\le1/2\), the series \(x+x^2+x^3+\cdots\) is geometric with first term \(x\) and ratio \(x<1\). Its sum is \(x/(1-x)\).

Rewrite this as \(1/(1-x)-1\). The integral becomes \([-\ln(1-x)-x]_0^{1/2}=-\ln(1/2)-1/2=\ln2-1/2\).`,
  },
  {
    id: 11325, number: 1202, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 13 },
    topic: "Sequences and Series", difficulty: 1, methods: [],
    question: String.raw`For some sequence of real numbers \(\{a_n\}_{n=0}^\infty\), \(\sum_{n=1}^{30}a_n=20\), \(\sum_{n=20}^{50}a_n=30\), and \(\sum_{n=1}^{50}a_n=40\). Find \(\sum_{n=20}^{30}a_n\).`,
    choices: [String.raw`\(-90\)`, String.raw`\(-10\)`, String.raw`\(10\)`, String.raw`\(90\)`, "NOTA"], answer: "C",
    solution: String.raw`Adding the first two sums counts every term from \(a_1\) through \(a_{50}\) once and each term from \(a_{20}\) through \(a_{30}\) a second time. Subtract the sum from \(1\) through \(50\) to leave exactly the overlap. Thus \(\sum_{n=20}^{30}a_n=20+30-40=10\).`,
  },
  {
    id: 11326, number: 1203, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 14 },
    topic: "Linear Approximation", difficulty: 1, methods: ["Taylor Series"],
    question: String.raw`Yusuf is trying to find the value of \(\sin(a)\) for some \(a\) very close to \(0\). It is well known that if \(a\) is close to zero, we can approximate \(\sin(a)\approx a\). Which of the functions below would also be valid first-order approximations for \(\sin(a)\) for \(a\) near \(0\), meaning that \(\lim_{a\to0}f(a)/\sin(a)=1\)?

I. \(\cos(a)\)   II. \(\ln(1+a)\)   III. \(e^a\)   IV. \(\tan(a)\).`,
    choices: ["I and II only", "III and IV only", "I and III only", "II and IV only", "NOTA"], answer: "D",
    solution: String.raw`Compare the first nonzero terms of the Taylor series. Since \(\sin a=a+O(a^3)\), a function with leading term \(a\) has the required ratio limit. Both \(\cos a\) and \(e^a\) approach \(1\), so I and III fail.

For II, \(\ln(1+a)=a-a^2/2+O(a^3)\). For IV, \(\tan a=a+a^3/3+O(a^5)\). Dividing either expansion by \(\sin a\) gives a limit of \(1\), so exactly II and IV qualify.`,
  },
  {
    id: 11327, number: 1204, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 15 },
    topic: "Sequences", difficulty: 1, methods: ["Completing the Square"],
    question: String.raw`What is the greatest term in the sequence \(\{a_n\}_{n=0}^\infty\) defined by \(a_n=\frac1{9n^2-30n+34}\)?`,
    choices: [String.raw`\(a_1\)`, String.raw`\(a_2\)`, String.raw`\(a_3\)`, String.raw`\(a_4\)`, "NOTA"], answer: "B",
    solution: String.raw`Complete the square in the denominator to get \(9n^2-30n+34=9(n-5/3)^2+9\). The denominator is positive for every \(n\), so the largest reciprocal occurs when the denominator is smallest.

The closest nonnegative integer to \(5/3\) is \(2\), at distance \(1/3\). Thus the greatest term is \(a_2=1/(9(1/3)^2+9)=1/10\).`,
  },
  {
    id: 11328, number: 1205, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 16 },
    topic: "Limits", difficulty: 2, methods: ["Taylor Series", "Integration"],
    question: String.raw`Evaluate the following expression. \(\lim_{n\to0}\frac1{n^2}\int_0^n\frac{1-\cos(x)}x\,dx\).`,
    choices: [String.raw`\(-\frac12\)`, String.raw`\(-\frac14\)`, String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "C",
    solution: String.raw`The Taylor expansion \(\cos x=1-x^2/2+O(x^4)\) gives \((1-\cos x)/x=x/2+O(x^3)\). Thus the integrand has a removable discontinuity at zero, where its limiting value is \(0\).

Integrate from \(0\) to \(n\) to obtain \(n^2/4+O(n^4)\). After division by \(n^2\) the expression is \(1/4+O(n^2)\), so the limit is \(1/4\).`,
  },
  {
    id: 11329, number: 1206, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 17 },
    topic: "Series", difficulty: 2, methods: ["Limit Comparison Test", "Ratio Test"],
    question: String.raw`Which of the following series convergence tests are either invalid or would give you inconclusive results for the series \(\sum_{n=1}^\infty\frac1{n+1}\)?`,
    choices: ["Integral Test", String.raw`Limit Comparison with \(\sum_{n=1}^\infty\frac1n\)`, "Ratio Test", "Answer choices A, B, and C", "NOTA"], answer: "C",
    solution: String.raw`For the integral test, \(f(x)=1/(x+1)\) is positive, continuous and decreasing on \([1,\infty)\). The integral \([\ln(x+1)]_1^b\) grows without bound as \(b\to\infty\), establishing divergence.

For limit comparison with \(1/n\), the quotient \(n/(n+1)\) tends to \(1\). Thus the series diverges like the harmonic series.

For the ratio test, \(a_{n+1}/a_n=(n+1)/(n+2)\to1\). A ratio limit of \(1\) is inconclusive, so only the ratio test fails to settle this example.`,
  },
  {
    id: 11330, number: 1207, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 18 },
    topic: "Series", difficulty: 2, methods: ["Alternating Series Test"],
    question: String.raw`If you wanted to estimate the sum below to within \(0.001\) using the alternating series error bound, how many terms would you need to include in the approximation? \(\sum_{n=1}^\infty\frac{(-1)^{n+1}}{n^3}\).`,
    choices: [String.raw`\(8\)`, String.raw`\(9\)`, String.raw`\(10\)`, String.raw`\(11\)`, "NOTA"], answer: "B",
    solution: String.raw`The term magnitudes \(1/n^3\) decrease to zero. The alternating series error bound says that the error after \(N\) terms is at most the magnitude of the first omitted term, \(1/(N+1)^3\).

To guarantee an error at most \(0.001=1/1000\), require \((N+1)^3\ge1000\), or \(N+1\ge10\). With \(8\) terms the bound is \(1/729\), still too large. With \(9\) it is \(1/1000\), so \(9\) is the minimum certified by this bound.`,
  },
  {
    id: 11331, number: 1208, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 19 },
    topic: "Power Series", difficulty: 2, methods: ["Ratio Test"],
    question: String.raw`Find the radius of convergence for the series below. \(\sum_{n=0}^\infty\binom{2n}nx^n\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac1e\)`, String.raw`\(e\)`, String.raw`\(4\)`, "NOTA"], answer: "A",
    solution: String.raw`Write the coefficient as \(c_n=(2n)!/(n!)^2\). The ratio of consecutive coefficients is \(c_{n+1}/c_n=\frac{(2n+2)(2n+1)}{(n+1)^2}\), which tends to \(4\).

Including the powers of \(x\) gives a ratio-test limit of \(4\lvert x\rvert\). This is less than \(1\) for \(\lvert x\rvert<1/4\) and greater than \(1\) for \(\lvert x\rvert>1/4\). Hence the radius is \(1/4\), regardless of the endpoint behavior.`,
  },
  {
    id: 11332, number: 1209, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 20 },
    topic: "Number Theory", difficulty: 2, methods: [],
    question: String.raw`What is the remainder when the following sum is divided by \(7\)? \(\sum_{k=1}^{2025}(k^3+k^2+k)\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(N=2025\) and \(T=N(N+1)/2\). The standard power sums give \(\sum_{k=1}^N k=T\), \(\sum_{k=1}^Nk^2=N(N+1)(2N+1)/6\) and \(\sum_{k=1}^Nk^3=T^2\).

Modulo \(7\), \(N\equiv2\), \(N+1\equiv3\) and \(2N+1\equiv5\). Since \(2\) and \(6\) are invertible modulo \(7\), \(T\equiv2\cdot3/2=3\) and the square sum is congruent to \(2\cdot3\cdot5/6=5\). The total is congruent to \(3^2+5+3=17\equiv3\pmod7\).`,
  },
  {
    id: 11333, number: 1210, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 21 },
    topic: "Binomial Expansion", difficulty: 4, methods: ["Binomial Theorem", "Taylor Series", "Half-Angle Identity", "Trig Integrals"],
    question: String.raw`In physics, the period of a pendulum is often given as \(T=2\pi\sqrt{\frac Lg}\) where \(L\) is the length of the string and \(g\) is the acceleration due to gravity. This expression ends up being inaccurate for a large initial displacement \(\theta_0\). The exact period of a pendulum is given by the integral below. \(T=4\sqrt{\frac Lg}\int_0^{\pi/2}\frac1{\sqrt{1-k^2\sin^2(\theta)}}\,d\theta\), where \(k=\sin(\frac{\theta_0}2)\). Find the second order correction to the period of a pendulum (the \(\theta_0^2\) term in the Taylor series for the period of a pendulum).`,
    choices: [String.raw`\(\frac\pi4\sqrt{\frac Lg}\theta_0^2\)`, String.raw`\(\frac\pi8\sqrt{\frac Lg}\theta_0^2\)`, String.raw`\(\frac\pi{16}\sqrt{\frac Lg}\theta_0^2\)`, String.raw`\(\frac\pi{32}\sqrt{\frac Lg}\theta_0^2\)`, "NOTA"], answer: "B",
    solution: String.raw`The binomial series gives \((1-u)^{-1/2}=1+u/2+O(u^2)\). Here \(u=k^2\sin^2\theta\), and \(k=\sin(\theta_0/2)=\theta_0/2+O(\theta_0^3)\). Thus \(k^2=\theta_0^2/4+O(\theta_0^4)\).

The integrand is therefore \(1+\theta_0^2\sin^2\theta/8+O(\theta_0^4)\). The constant term recovers the usual period. To integrate the quadratic term, use \(\sin^2\theta=(1-\cos2\theta)/2\), giving \(\int_0^{\pi/2}\sin^2\theta\,d\theta=\pi/4\).

Multiply by the prefactor to obtain the correction \(4\sqrt{L/g}\cdot(\theta_0^2/8)(\pi/4)=\frac\pi8\sqrt{L/g}\,\theta_0^2\).`,
  },
  {
    id: 11334, number: 1211, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 22 },
    topic: "Limits", difficulty: 2, methods: ["Taylor Series"],
    question: String.raw`Evaluate the following limit. \(\lim_{x\to0}\frac{\tan(\ln(1+x))-\sin(\ln(1+x))}{x^3}\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac13\)`, String.raw`\(\frac16\)`, String.raw`\(\frac1{12}\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(u=\ln(1+x)\). Its Taylor series gives \(u=x-x^2/2+O(x^3)\), so \(u/x\to1\). The other two expansions are \(\tan u=u+u^3/3+O(u^5)\) and \(\sin u=u-u^3/6+O(u^5)\).

Subtracting cancels the linear terms and leaves \((1/3+1/6)u^3+O(u^5)=u^3/2+O(u^5)\). Divide by \(x^3\) to get \((u/x)^3(1/2+O(u^2))\to1/2\).`,
  },
  {
    id: 11335, number: 1212, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 23 },
    topic: "Riemann Sums", difficulty: 2, methods: ["Logarithms", "Integration"],
    question: String.raw`Which of the following sums represents the total error if you were to approximate the area under \(f(x)=\frac1x\) from \(1\) to \(\infty\) with a Left Handed Riemann Sum with subintervals of size \(1\)? Take total error to mean the sum of the errors on the individual subintervals.`,
    choices: [String.raw`\(\sum_{n=1}^\infty(\frac1n-\ln(\frac{n+1}n))\)`, String.raw`\(\sum_{n=1}^\infty(\frac1n-\ln(n))\)`, String.raw`\(\sum_{n=1}^\infty(\frac1n-\frac1{n+1})\)`, String.raw`\(\sum_{n=1}^\infty(\frac{(-1)^n}n-(-1)^n\ln(\frac{n+1}n))\)`, "NOTA"], answer: "A",
    solution: String.raw`On \([n,n+1]\) the left rectangle has width \(1\) and height \(1/n\), so its area is \(1/n\). The true area there is \(\int_n^{n+1}dx/x=\ln(n+1)-\ln n=\ln((n+1)/n)\).

Since \(1/x\) decreases, every rectangle overestimates. The errors are positive and add to \(\sum_{n=1}^\infty(1/n-\ln((n+1)/n))\). Taking each difference first avoids subtracting two infinite totals.`,
  },
  {
    id: 11336, number: 1213, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 24 },
    topic: "Series", difficulty: 2, methods: ["Taylor Series", "Comparison Test"],
    question: String.raw`For the Left Handed Riemann Sum approximating the area under \(f(x)=\frac1x\) from \(1\) to \(\infty\) with subintervals of size \(1\), the total error is \(\sum_{n=1}^\infty(\frac1n-\ln(\frac{n+1}n))\). Determine the convergence of this sum.`,
    choices: ["Absolutely Convergent", "Conditionally Convergent", "Divergent", "Bifurcates", "NOTA"], answer: "A",
    solution: String.raw`Write the logarithm as \(\ln(1+1/n)\). The series \(\ln(1+u)=u-u^2/2+u^3/3-\cdots\) is alternating with decreasing term magnitudes for \(0<u\le1\). Thus \(u-u^2/2\le\ln(1+u)\le u\).

At \(u=1/n\) this gives \(0\le1/n-\ln(1+1/n)\le1/(2n^2)\). The comparison series converges since it is a constant multiple of a \(p\)-series with \(p=2\). Every error term is nonnegative, so convergence is absolute.`,
  },
  {
    id: 11337, number: 1214, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 25 },
    topic: "Limits", difficulty: 4, methods: ["Stirling's Approximation", "Telescoping"],
    question: String.raw`Evaluate the following limit if \(H_n=\sum_{k=1}^n\frac1k\). \(\lim_{n\to\infty}\frac{H_{n!}-n\ln(n)+n}{\ln(n)}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(e\)`, String.raw`\(\frac12\)`, String.raw`\(\frac1e\)`, "NOTA"], answer: "C",
    solution: String.raw`The differences \(1/k-\ln(1+1/k)\) are between \(0\) and \(1/(2k^2)\) by the alternating series for the logarithm. Hence their sum converges to a constant \(\gamma\). The logarithms telescope, giving \(H_m-\ln(m+1)\to\gamma\). Since \(\ln(m+1)-\ln m\to0\), we have \(H_m=\ln m+\gamma+o(1)\).

Use \(m=n!\). By Stirling’s approximation, \(n!\sim\sqrt{2\pi n}(n/e)^n\), so \(\ln(n!)=n\ln n-n+\frac12\ln n+\frac12\ln(2\pi)+o(1)\).

In the numerator the first two terms cancel with \(-n\ln n+n\), leaving \(\frac12\ln n+\frac12\ln(2\pi)+\gamma+o(1)\). Dividing by \(\ln n\) gives limit \(1/2\).`,
  },
  {
    id: 11338, number: 1215, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 26 },
    topic: "Geometric Series", difficulty: 1, methods: ["Infinite Geometric Series"],
    question: String.raw`Generating functions are a way to encode a sequence of numbers into a power series. For some sequence of numbers \(\{a_n\}_{n=0}^\infty\), the generating function is defined as \(\sum_{n=0}^\infty a_nx^n\). Which of the following functions is equal to the generating function of \(a_n=2^n\) on the interval of convergence for the series?`,
    choices: [String.raw`\(\frac1{1-x}\)`, String.raw`\(\frac1{1-2x}\)`, String.raw`\(\frac2{1-x}\)`, String.raw`\(\frac2{1-2x}\)`, "NOTA"], answer: "B",
    solution: String.raw`Substitute \(a_n=2^n\) into the definition. The series becomes \(\sum_{n=0}^\infty2^nx^n=\sum_{n=0}^\infty(2x)^n=1+2x+4x^2+\cdots\). The first term is \(1\) and the ratio is \(2x\). The geometric series converges for \(\lvert2x\rvert<1\), or \(-1/2<x<1/2\). On this interval its sum is \(1/(1-2x)\).`,
  },
  {
    id: 11339, number: 1216, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 27 },
    topic: "Power Series", difficulty: 3, methods: ["Recursion"],
    question: String.raw`Generating functions are a way to encode a sequence of numbers into a power series. For some sequence of numbers \(\{a_n\}_{n=0}^\infty\), the generating function is defined as \(\sum_{n=0}^\infty a_nx^n\). Given that \(L_0=2\), \(L_1=1\), and \(L_n=L_{n-1}+L_{n-2}\), find the generating function for \(L_n\) on its interval of convergence.`,
    choices: [String.raw`\(\frac x{1-x-x^2}\)`, String.raw`\(\frac{2-x}{1-x-x^2}\)`, String.raw`\(\frac{x-2}x\)`, String.raw`\(\frac1{1-x-x^2}\)`, "NOTA"], answer: "B",
    solution: String.raw`Write \(F(x)=\sum_{n=0}^\infty L_nx^n\). Multiplying by \(x\) shifts the terms one place, so \((1-x)F(x)=L_0+(L_1-L_0)x+\sum_{n=2}^\infty(L_n-L_{n-1})x^n\).

Use the recurrence \(L_n-L_{n-1}=L_{n-2}\) and the given initial values to get \((1-x)F(x)=2-x+\sum_{n=2}^\infty L_{n-2}x^n=2-x+x^2F(x)\). Moving the last term to the left gives \((1-x-x^2)F(x)=2-x\), hence \(F(x)=(2-x)/(1-x-x^2)\).`,
  },
  {
    id: 11340, number: 1217, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 28 },
    topic: "Power Series", difficulty: 4, methods: ["Taylor Series", "Parity"],
    question: String.raw`Generating functions are a way to encode a sequence of numbers into a power series. For some sequence of numbers \(\{a_n\}_{n=0}^\infty\), the generating function is defined as \(\sum_{n=0}^\infty a_nx^n\). If \(B_n=\frac1e\sum_{k=0}^\infty\frac{k^n}{k!}\), with \(0^0=1\) in this sum, evaluate the following sum. \(\sum_{n=0}^\infty\frac{B_{2n}}{(2n)!}\).`,
    choices: [String.raw`\(e\)`, String.raw`\(e^{e-1}\)`, String.raw`\(\frac{e^e+e^{1/e}}e\)`, String.raw`\(\frac{e^e+e^{1/e}}{2e}\)`, "NOTA"], answer: "D",
    solution: String.raw`Define \(F(x)=\sum_{n=0}^\infty B_nx^n/n!\). Averaging \(F(1)\) and \(F(-1)\) cancels the odd powers and keeps exactly the desired even terms.

Substitute the given sum for \(B_n\) and sum first over \(n\) to get \(F(x)=\frac1e\sum_{k=0}^\infty\frac1{k!}\sum_{n=0}^\infty\frac{(kx)^n}{n!}=\frac1e\sum_{k=0}^\infty\frac{e^{kx}}{k!}\). This exchange is valid because replacing \(x\) by \(\lvert x\rvert\) gives an absolutely convergent sum, \(e^{e^{\lvert x\rvert}}/e\).

Applying the exponential series again with argument \(e^x\) gives \(F(x)=e^{e^x}/e\). Therefore the answer is \((F(1)+F(-1))/2=(e^e+e^{1/e})/(2e)\).`,
  },
  {
    id: 11341, number: 1218, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 29 },
    topic: "Probability", difficulty: 3, methods: ["Taylor Series", "Integration"],
    question: String.raw`Let \(\{X_n\}_{n=0}^\infty\) be a sequence of random variables that each take on a value within the interval \([0,2]\) with equal probability. Find the expected value of the sum below. \(\sum_{n=0}^\infty\frac{(X_n)^n}{n!}\).`,
    choices: [String.raw`\(\frac{e^2-1}2\)`, String.raw`\(\frac{e^2}2\)`, String.raw`\(e\)`, String.raw`\(2e^2-2\)`, "NOTA"], answer: "A",
    solution: String.raw`All summands are nonnegative and bounded by \(2^n/n!\), whose sum is \(e^2\). Thus we can take expectations term by term. Each variable is uniform on \([0,2]\), with density \(1/2\), so \(E[X_n^n]=\frac12\int_0^2x^n\,dx=\frac{2^n}{n+1}\).

The expectation is \(\sum_{n=0}^\infty\frac{2^n}{(n+1)!}=\frac12\sum_{k=1}^\infty\frac{2^k}{k!}\). This is half the series for \(e^2\) after removing its constant term, giving \((e^2-1)/2\). No assumption of independence is needed.`,
  },
  {
    id: 11342, number: 1219, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 30 },
    topic: "Power Series", difficulty: 3, methods: ["Taylor Series"],
    question: String.raw`We can plug matrices into transcendental functions by using Taylor series. For some matrix, \(A\), \(\sin(A)=A-\frac{A^3}6+\cdots+\frac{(-1)^nA^{2n+1}}{(2n+1)!}+\cdots\). Given that \(A\) has eigenvalues of \(\lambda_1=\frac\pi3\) and \(\lambda_2=\frac{2\pi}3\), and \(\sin(A)=B=\begin{pmatrix}a&b\\c&d\end{pmatrix}\), find the maximum possible value of \(a+b+c+d\). Hint. \(A^n=PD^nP^{-1}\) for \(D=\begin{pmatrix}\lambda_1&0\\0&\lambda_2\end{pmatrix}\) and some matrix \(P\).`,
    choices: [String.raw`\(\frac{\pi^2}9\)`, String.raw`\(\frac{2\pi^2}9\)`, String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(\sqrt3\)`, "NOTA"], answer: "D",
    solution: String.raw`Since \(A\) has two distinct eigenvalues, the diagonalization in the hint applies. Substitute \(A^{2n+1}=PD^{2n+1}P^{-1}\) into every term of the sine series. Factoring \(P\) and \(P^{-1}\) out of the sum gives \(\sin(A)=P\sin(D)P^{-1}\).

Powers of a diagonal matrix raise the diagonal entries to those powers, so \(\sin(D)\) has diagonal entries \(\sin(\pi/3)=\sin(2\pi/3)=\sqrt3/2\) and zero off the diagonal. Thus \(\sin(D)=(\sqrt3/2)I\).

Conjugating this scalar matrix leaves it unchanged. Hence \(a=d=\sqrt3/2\) and \(b=c=0\). The sum is always \(\sqrt3\), so its maximum is also \(\sqrt3\).`,
  },
];
