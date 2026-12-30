import type { Question } from "@/types/question";

export const muState2026SequencesSeriesQuestions: Question[] = [
  {
    id: 11133, number: 1010, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 1 },
    topic: "Series", difficulty: 1, methods: [],
    question: String.raw`Find \(\sum_{k=1}^6\frac1k\).`,
    choices: [String.raw`\(\frac{47}{20}\)`, String.raw`\(\frac{49}{20}\)`, String.raw`\(\frac{151}{60}\)`, String.raw`\(\frac{307}{120}\)`, "NOTA"], answer: "B",
    solution: String.raw`Writing out the six terms gives \(1+\frac12+\frac13+\frac14+\frac15+\frac16\). Their least common denominator is \(60\), so the sum is \(\frac{60+30+20+15+12+10}{60}=\frac{147}{60}\). Dividing numerator and denominator by \(3\) yields \(49/20\).`,
  },
  {
    id: 11134, number: 1011, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 2 },
    topic: "Series", difficulty: 1, methods: ["Comparison Test"],
    question: String.raw`Find \(\sum_{k=1}^\infty\frac1k\).`,
    choices: [String.raw`\(1\)`, String.raw`\(e\)`, String.raw`\(\pi\)`, "Series Diverges", "NOTA"], answer: "D",
    solution: String.raw`This is the harmonic series. To see why it diverges, note that \(1/x\) decreases on \([1,\infty)\). Each term \(1/k\) is therefore at least \(\int_k^{k+1}dx/x\). The first \(n\) terms sum to at least \(\int_1^{n+1}dx/x=\ln(n+1)\), which tends to infinity. Thus the series diverges.`,
  },
  {
    id: 11135, number: 1012, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 3 },
    topic: "Power Series", difficulty: 1, methods: [],
    question: String.raw`Which of the following functions is equal to \(\sum_{k=1}^\infty\frac{x^k}{2^k(k!)}\) on its interval of convergence?`,
    choices: [String.raw`\(1\)`, String.raw`\(e^{x/2}\)`, String.raw`\(e^{x/2}-1\)`, String.raw`\(e^x\)`, "NOTA"], answer: "C",
    solution: String.raw`Rewrite the summand as \((x/2)^k/k!\). The Maclaurin series \(e^u=\sum_{k=0}^\infty u^k/k!\) converges for every real \(u\). With \(u=x/2\) it matches the given series except for the initial term.

The problem starts at \(k=1\), so remove the \(k=0\) term, which equals \(1\). This gives \(e^{x/2}-1\).`,
  },
  {
    id: 11136, number: 1013, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 4 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\frac{2n^2+3n+4}{3n^2+4n+5}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac23\)`, String.raw`\(\frac13\)`, String.raw`\(0\)`, "NOTA"], answer: "B",
    solution: String.raw`The numerator and denominator are both quadratic. Divide each by \(n^2\) to obtain \(\frac{2+3/n+4/n^2}{3+4/n+5/n^2}\). As \(n\to\infty\), the terms involving \(1/n\) and \(1/n^2\) vanish. Since the denominator tends to the nonzero value \(3\), the quotient tends to \(2/3\).`,
  },
  {
    id: 11137, number: 1014, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 5 },
    topic: "Power Series", difficulty: 1, methods: ["Taylor's Theorem"],
    question: String.raw`Use the Taylor series for \(e^x\) about zero through order \(x^2\). What two values of \(x\) solve the approximate equation obtained by replacing \(e^x\) in \(e^x=\frac52 x\) with that Taylor polynomial?`,
    choices: [String.raw`\(1,2\)`, String.raw`\(0,2\)`, String.raw`\(0,1\)`, String.raw`\(-1,1\)`, "NOTA"], answer: "A",
    solution: String.raw`The quadratic Taylor polynomial of \(e^x\) about zero is \(1+x+x^2/2\). Substitute it to get \(1+x+x^2/2=5x/2\). Multiplying by \(2\) and collecting terms gives \(x^2-3x+2=0\).

Factoring as \((x-1)(x-2)=0\) yields \(1\) and \(2\). These are solutions of the truncated polynomial equation only.`,
  },
  {
    id: 11138, number: 1015, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 6 },
    topic: "Power Series", difficulty: 1, methods: [],
    question: String.raw`What is the coefficient of the \(x^{2026}\) term in the Maclaurin series of \(\ln(1+\frac{x}{2026})\)?`,
    choices: [String.raw`\(-1\)`, String.raw`\(-\frac1{2026}\)`, String.raw`\(-\frac1{2026^{2026}}\)`, String.raw`\(-\frac1{2026^{2027}}\)`, "NOTA"], answer: "D",
    solution: String.raw`Recall the series \(\ln(1+u)=\sum_{k=1}^\infty(-1)^{k+1}u^k/k\) near zero. Put \(u=x/2026\). The required term comes from \(k=2026\), an even index, so its sign is negative.

Its coefficient is \(-\frac1{2026}\left(\frac1{2026}\right)^{2026}=-1/2026^{2027}\).`,
  },
  {
    id: 11139, number: 1016, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 7 },
    topic: "Power Series", difficulty: 2, methods: ["Even Functions"],
    question: String.raw`Find \(f(\ln2)\) if \(f(x)=\sum_{n=0}^\infty\frac{x^{2n}}{(2n)!}\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac34\)`, String.raw`\(\frac54\)`, String.raw`\(2\)`, "NOTA"], answer: "C",
    solution: String.raw`The given series contains precisely the even powers in the series for \(e^x\). Adding the expansions for \(e^x\) and \(e^{-x}\) cancels all the odd powers and doubles the even powers. Hence \(f(x)=(e^x+e^{-x})/2\).

Evaluating at \(x=\ln2\) gives \(f(\ln2)=(2+1/2)/2=5/4\).`,
  },
  {
    id: 11140, number: 1017, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 8 },
    topic: "Definite Integrals", difficulty: 1, methods: ["Symmetry", "Integral Properties"],
    question: String.raw`Let \(f(x)\) be an odd function integrable on every bounded interval such that \(\int_n^{n+1}f(x)\,dx=1\) for all nonnegative integers \(n\). Find \(\int_{-12}^{10} f(x)\,dx\).`,
    choices: [String.raw`\(-2\)`, String.raw`\(-1\)`, String.raw`\(22\)`, String.raw`\(23\)`, "NOTA"], answer: "A",
    solution: String.raw`Split the integral at \(-10\). Since \(f\) is odd, the contributions on \([-10,0]\) and \([0,10]\) cancel. Reflect the remaining piece across the origin to get \(\int_{-12}^{-10}f(x)\,dx=-\int_{10}^{12}f(x)\,dx\).

The intervals \([10,11]\) and \([11,12]\) each contribute \(1\) on the positive side, giving \(-(1+1)=-2\).`,
  },
  {
    id: 11141, number: 1018, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 9 },
    topic: "Limits", difficulty: 1, methods: ["Taylor's Theorem"],
    question: String.raw`Evaluate \(\lim_{x\to0}\frac{\sin x-x+\frac{x^3}6}{x^5}\).`,
    choices: [String.raw`\(\frac15\)`, String.raw`\(\frac1{12}\)`, String.raw`\(\frac1{60}\)`, String.raw`\(\frac1{120}\)`, "NOTA"], answer: "D",
    solution: String.raw`Use \(\sin x=x-x^3/3!+x^5/5!+O(x^7)\) near zero. Subtracting \(x\) and adding \(x^3/6\) cancels the first two terms of this expansion.

The numerator is now \(x^5/120+O(x^7)\). Dividing by \(x^5\) leaves \(1/120+O(x^2)\), whose limit is \(1/120\).`,
  },
  {
    id: 11142, number: 1019, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 10 },
    topic: "Limits", difficulty: 3, methods: [],
    question: String.raw`For how many of the following sequences of functions do both iterated limits exist as real numbers and satisfy \(\lim_{n\to\infty}(\lim_{x\to0}f_n(x))=\lim_{x\to0}(\lim_{n\to\infty}f_n(x))\)?

I. \(f_n(x)=\frac1{1+nx}\)

II. \(f_n(x)=\frac1{x+n}\)

III. \(f_n(x)=\frac n{1+nx}\)

IV. \(f_n(x)=\frac{x+n}{x+n+1}\)`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "C",
    solution: String.raw`Take \(x\to0\) first. The four inner limits are \(1,1/n,n,n/(n+1)\), respectively. As \(n\to\infty\) these give \(1,0,+\infty,1\).

Now fix \(x\ne0\) and take \(n\to\infty\) first. The inner limits are \(0,0,1/x,1\). As \(x\to0\) these give \(0,0\), no two-sided limit, and \(1\). Thus exactly two pairs agree as finite limits, II and IV.`,
  },
  {
    id: 11143, number: 1020, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 11 },
    topic: "Series", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`Describe the convergence of \(\sum_{k=1}^\infty\frac{(-1)^k\cos(\pi k)}{k+2}\).`,
    choices: ["Absolutely Convergent", "Conditionally Convergent", "Divergent", "Bifurcates", "NOTA"], answer: "C",
    solution: String.raw`For integer \(k\), \(\cos(\pi k)=(-1)^k\). Thus the numerator is \((-1)^k(-1)^k=1\), so the terms are all positive. Reindex with \(j=k+2\) to obtain \(\sum_{j=3}^\infty1/j\). Removing the first two terms of the divergent harmonic series leaves a divergent series.`,
  },
  {
    id: 11144, number: 1021, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 12 },
    topic: "Series", difficulty: 1, methods: ["Root Test"],
    question: String.raw`Describe the convergence of \(\sum_{k=0}^\infty\left(\frac{-2k+3}{3k+1}\right)^k\).`,
    choices: ["Absolutely Convergent", "Conditionally Convergent", "Divergent", "Bifurcates", "NOTA"], answer: "A",
    solution: String.raw`The exponent \(k\) suggests the root test. For \(k\ge1\) the \(k\)th root of the absolute value of the term is \(\left|\frac{-2k+3}{3k+1}\right|\). Dividing numerator and denominator by \(k\) gives a limit of \(|-2/3|=2/3\). This is less than \(1\), proving absolute convergence. The initial term does not affect the test.`,
  },
  {
    id: 11145, number: 1022, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 13 },
    topic: "Geometric Series", difficulty: 2, methods: ["Power Series"],
    question: String.raw`Evaluate \(\sum_{k=0}^\infty\frac{k}{7^k}\).`,
    choices: [String.raw`\(\frac76\)`, String.raw`\(\frac7{36}\)`, String.raw`\(\frac67\)`, String.raw`\(\frac{36}7\)`, "NOTA"], answer: "B",
    solution: String.raw`Start with \(\sum_{k=0}^\infty x^k=1/(1-x)\) for \(|x|<1\). Differentiate term by term and multiply by \(x\) to obtain \(\sum_{k=0}^\infty kx^k=x/(1-x)^2\).

Substitute \(x=1/7\), which lies inside the interval of convergence. The sum is \(\frac{1/7}{(1-1/7)^2}=\frac17\cdot\frac{49}{36}=\frac7{36}\).`,
  },
  {
    id: 11146, number: 1023, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 14 },
    topic: "Series", difficulty: 2, methods: ["Comparison Test"],
    question: String.raw`Consider the convergence or divergence of \(\sum_{k=1}^\infty\frac1k\), \(\sum_{k=1}^\infty\frac1{k^2}\), \(\sum_{k=1}^\infty\frac1{k^3}\) and \(\sum_{k=1}^\infty\frac1{2^k}\). How many of these series can be used for a direct comparison test to determine the convergence of \(\sum_{k=1}^\infty\frac1{k^2+1}\)?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, "NOTA"], answer: "A",
    solution: String.raw`We have \(0<1/(k^2+1)\le1/k^2\), and \(\sum1/k^2\) converges. This directly proves convergence. The larger harmonic terms give a divergent upper bound, which proves nothing.

Both \(k^3\) and \(2^k\) eventually exceed \(k^2+1\), so the last two series give smaller terms. A convergent lower bound cannot prove convergence. Thus only one series works.`,
  },
  {
    id: 11147, number: 1024, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 15 },
    topic: "Power Series", difficulty: 2, methods: ["Ratio Test"],
    question: String.raw`Find the radius of convergence of the power series \(\sum_{k=1}^\infty\frac{x^k}{2^k+k}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "D",
    solution: String.raw`For \(x\ne0\), take the absolute ratio of consecutive terms to get \(|x|\frac{2^k+k}{2^{k+1}+k+1}\). Dividing top and bottom by \(2^k\) gives \(|x|\frac{1+k/2^k}{2+(k+1)/2^k}\to|x|/2\).

By the ratio test the series converges for \(|x|<2\) and diverges for \(|x|>2\). The center \(x=0\) gives the zero series, so the radius is \(2\).`,
  },
  {
    id: 11148, number: 1025, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 16 },
    topic: "Riemann Sums", difficulty: 3, methods: ["U-Substitution"],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\sum_{k=1}^n k\sqrt{\frac1{n^4}+\frac{k^2}{n^6}}\).`,
    choices: [String.raw`\(\frac{\sqrt2-1}3\)`, String.raw`\(\frac{\sqrt3-1}3\)`, String.raw`\(\frac13\)`, String.raw`\(\frac{2\sqrt2-1}3\)`, "NOTA"], answer: "D",
    solution: String.raw`Factor \(1/n^2\) out of the square root. The summand is now \(\frac1n\frac kn\sqrt{1+(k/n)^2}\). This is a right-endpoint Riemann sum with width \(1/n\) for \(f(x)=x\sqrt{1+x^2}\) on \([0,1]\).

The limit is \(\int_0^1x\sqrt{1+x^2}\,dx\). Substitute \(u=1+x^2\), so \(du=2x\,dx\). We obtain \(\frac12\int_1^2\sqrt u\,du=[u^{3/2}/3]_1^2=(2\sqrt2-1)/3\).`,
  },
  {
    id: 11149, number: 1026, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 17 },
    topic: "Series", difficulty: 5, methods: ["Geometric Series"],
    question: String.raw`Using the Taylor series for \(\arctan x\), we can write \(4\arctan(1)=\sum_{k=1}^\infty\frac{4(-1)^{k-1}}{2k-1}=\pi\). Denote the \(n\)th partial sum by \(S_n\). Find the least positive integer \(n\) such that \(|\pi-S_n|\le\frac1{1000}\).`,
    choices: [String.raw`\(499\)`, String.raw`\(500\)`, String.raw`\(1999\)`, String.raw`\(2000\)`, "NOTA"], answer: "E",
    solution: String.raw`The next-term error estimate alone cannot prove minimality. Instead use \(\frac1{1+x^2}=\sum_{j=0}^{n-1}(-x^2)^j+\frac{(-x^2)^n}{1+x^2}\). Integrating from \(0\) to \(1\) and multiplying by \(4\) gives \(|\pi-S_n|=4\int_0^1\frac{x^{2n}}{1+x^2}\,dx\).

For \(0<x<1\) we have \(2x<1+x^2<2\), so \(\frac2{2n+1}<|\pi-S_n|<\frac1n\) by integrating the two bounds. At \(n=1000\) the upper bound suffices. For \(n\le999\) the lower bound is at least \(2/1999>1/1000\). Thus the least \(n\) is \(1000\), so choose NOTA.`,
  },
  {
    id: 11150, number: 1027, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 18 },
    topic: "Riemann Sums", difficulty: 4, methods: ["Telescoping"],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\sum_{k=0}^{n-1}\sum_{j=1}^\infty\frac1{nj}\left(\frac kn\right)^j\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(e\)`, String.raw`\(\ln2\)`, "NOTA"], answer: "B",
    solution: String.raw`For each fixed \(j\), the sum over \(k\) is a left-endpoint Riemann sum for \(\frac1j\int_0^1x^j\,dx=1/[j(j+1)]\). Because \(x^j\) is increasing, each such sum lies between zero and this integral.

The upper bounds sum to \(\sum_{j=1}^\infty(1/j-1/(j+1))=1\). In particular the tail beyond \(J\) is at most \(1/(J+1)\) for every \(n\), so we can pass the limit through the sum over \(j\). The result is the telescoping sum \(1\).`,
  },
  {
    id: 11151, number: 1028, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 19 },
    topic: "Series", difficulty: 3, methods: ["Geometric Series"],
    question: String.raw`Evaluate \(1+\frac1{11}+\frac1{111}+\cdots+\frac1{\underbrace{11\cdots1}_{n\text{ ones}}}+\cdots\), rounded to the fourth decimal place.`,
    choices: [String.raw`\(1.1001\)`, String.raw`\(1.1009\)`, String.raw`\(1.1010\)`, String.raw`\(1.1019\)`, "NOTA"], answer: "B",
    solution: String.raw`The number made of \(n\) ones is \(1+10+\cdots+10^{n-1}=(10^n-1)/9\). Thus the sum is \(\sum_{n=1}^\infty9/(10^n-1)\). The first five terms add to \(1.10090819\ldots\).

For \(n\ge6\) each denominator with \(n\) ones exceeds \(10^{n-1}\). The remaining terms therefore total less than \(\sum_{n=6}^\infty10^{1-n}=10^{-5}/0.9\). Even adding this upper bound keeps the sum below \(1.10095\), so it rounds to \(1.1009\).`,
  },
  {
    id: 11152, number: 1029, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 20 },
    topic: "Series", difficulty: 4, methods: ["Alternating Series Test", "Geometric Series"],
    question: String.raw`For a convergent series \(\sum_{k=1}^\infty a_k=S\) define \(C_a(n)=|S-\sum_{k=1}^n a_k|\). Say that \(\sum a_k\) converges faster than \(\sum b_k\) if \(\lim_{n\to\infty}C_a(n)/C_b(n)=0\). Darsh, Aaron and Katie each pick their favorite convergent series. Darsh picks \(\sum_{k=1}^\infty1/2^k\), Aaron picks \(\sum_{k=1}^\infty(-1)^k/k!\) and Katie picks \(\sum_{k=1}^\infty(-1)^{k+1}/k\). Whose series converges faster than both of the others?`,
    choices: ["Darsh", "Aaron", "Katie", "Not Enough Information", "NOTA"], answer: "B",
    solution: String.raw`Darsh’s geometric tail equals \(2^{-n}\). Aaron’s alternating tail has magnitude at most \(1/(n+1)!\). Katie’s alternating tail has magnitude at least the first omitted term’s magnitude minus the second, \(1/(n+1)-1/(n+2)=1/[(n+1)(n+2)]\), since the remaining pairs reinforce this difference.

Thus Aaron’s error divided by each of the others is bounded above by \(2^n/(n+1)!\) and \((n+1)(n+2)/(n+1)!\), respectively. Both tend to zero because factorial growth dominates a fixed exponential or polynomial. Aaron wins.`,
  },
  {
    id: 11153, number: 1030, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 21 },
    topic: "Inequalities", difficulty: 4, methods: ["Geometric Series"],
    question: String.raw`Suppose \(a_n\) is a sequence of positive real numbers such that \(\sum_{n=1}^\infty a_n=2\). What is the maximum possible value of \(\sum_{n=1}^\infty\frac{\sqrt{a_n}}{2^n}\)?`,
    choices: [String.raw`\(\frac43\)`, String.raw`\(\frac83\)`, String.raw`\(\sqrt{\frac23}\)`, String.raw`\(\sqrt{\frac43}\)`, "NOTA"], answer: "C",
    solution: String.raw`Apply Cauchy–Schwarz to the sequences \(\sqrt{a_n}\) and \(2^{-n}\). The square of the desired sum is at most \((\sum a_n)(\sum4^{-n})=2\cdot\frac{1/4}{1-1/4}=2/3\).

Equality requires proportional sequences. Take \(a_n=6\cdot4^{-n}\) so that \(\sqrt{a_n}=\sqrt6\,2^{-n}\) and the given sum is \(6(1/3)=2\). This attains the upper bound \(\sqrt{2/3}\).`,
  },
  {
    id: 11154, number: 1031, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 22 },
    topic: "Sequences", difficulty: 3, methods: ["Squeeze Theorem"],
    question: String.raw`Let \(S\) be the set of all positive solutions to \(\tan x=x\). Denote by \(r_n\) the \(n\)th smallest element of \(S\). Find \(\lim_{n\to\infty}\frac{r_n}n\).`,
    choices: [String.raw`\(\frac1{\sqrt3}\)`, String.raw`\(\sqrt3\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`On each interval \((n\pi,n\pi+\pi/2)\) with \(n\ge1\), \(\tan x-x\) increases from \(-n\pi\) to infinity, since its derivative is \(\tan^2x>0\) inside. There is exactly one root there. On \((0,\pi/2)\) it increases from zero, and on the remaining positive branches where tangent is negative it cannot vanish.

Hence \(n\pi<r_n<n\pi+\pi/2\). Divide by \(n\) to get \(\pi<r_n/n<\pi+\pi/(2n)\). The squeeze theorem gives \(\pi\).`,
  },
  {
    id: 11155, number: 1032, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 23 },
    topic: "Limits", difficulty: 1, methods: ["L'Hopital's Rule"],
    question: String.raw`Evaluate \(\lim_{x\to0}\ln\left(\frac{\sinh(3x/2)}{\sinh(x/2)}\right)\).`,
    choices: [String.raw`\(\ln(\frac12)\)`, String.raw`\(\ln(\frac32)\)`, String.raw`\(\ln2\)`, String.raw`\(\ln3\)`, "NOTA"], answer: "D",
    solution: String.raw`First evaluate the quotient inside the logarithm. It has the form \(0/0\) at zero. By L’Hôpital’s rule its limit equals that of \(\frac{(3/2)\cosh(3x/2)}{(1/2)\cosh(x/2)}\).

Because \(\cosh0=1\), this tends to \(3\). The logarithm is continuous at that positive value, so the required limit is \(\ln3\).`,
  },
  {
    id: 11156, number: 1033, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 24 },
    topic: "Power Series", difficulty: 4, methods: ["Geometric Series", "U-Substitution"],
    question: String.raw`Define the harmonic numbers \(H_n=\sum_{k=1}^n1/k\), with \(H_0=0\). Let \(f(x)=\sum_{k=0}^\infty H_k x^k\). Evaluate \(\int_0^{(e-1)/e}f(x)\,dx\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(\frac1e\)`, String.raw`\(\frac1{e^2}\)`, "NOTA"], answer: "A",
    solution: String.raw`For \(|x|<1\) the series converges absolutely since \(H_k\le k\). Multiply by \(1-x\) and subtract consecutive coefficients. Then \((1-x)f(x)=\sum_{k=1}^\infty(H_k-H_{k-1})x^k=\sum_{k=1}^\infty x^k/k=-\ln(1-x)\).

Thus \(f(x)=-\ln(1-x)/(1-x)\). Set \(u=-\ln(1-x)\), so \(du=dx/(1-x)\). The bounds become \(0\) and \(1\), giving \(\int_0^1u\,du=1/2\).`,
  },
  {
    id: 11157, number: 1034, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 25 },
    topic: "Series", difficulty: 3, methods: ["Comparison Test"],
    question: String.raw`Let \(H_k=\sum_{j=1}^k1/j\) be the harmonic numbers, which satisfy \(H_k-\ln k\to\gamma\), the Euler–Mascheroni constant. What is the least integer \(n\) such that \(\sum_{k=1}^\infty\frac1{(H_k)^n}\) converges?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(4\)`, String.raw`The series doesn’t converge for any \(n\).`, "NOTA"], answer: "D",
    solution: String.raw`For \(n\le0\) the terms are at least \(1\) and cannot tend to zero. For each fixed positive \(n\), we have \(H_k/\ln k\to1\), so \(H_k^n\) grows like \((\ln k)^n\).

Since \((\ln k)^n/k\to0\) by repeated L’Hôpital’s rule, \(H_k^n<k\) for all sufficiently large \(k\). Then \(1/H_k^n>1/k\). Comparison with the divergent harmonic series proves divergence for every integer \(n\).`,
  },
  {
    id: 11158, number: 1035, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 26 },
    topic: "Improper Integrals", difficulty: 4, methods: ["Telescoping"],
    question: String.raw`Define \(H_n=\sum_{k=1}^n1/k\) and \(\gamma=\lim_{n\to\infty}(H_n-\ln n)\). Evaluate \(\int_0^1\left\{\frac1x\right\}\,dx\), where \(\{\frac1x\}\) denotes the fractional part of \(\frac1x\).`,
    choices: [String.raw`\(-\gamma\)`, String.raw`\(1-\gamma\)`, String.raw`\(\gamma\)`, String.raw`\(1+\gamma\)`, "NOTA"], answer: "B",
    solution: String.raw`Set \(u=1/x\). The integral becomes \(\int_1^\infty\{u\}/u^2\,du\). On \(k\le u<k+1\) the fractional part is \(u-k\), giving \(\int_k^{k+1}(1/u-k/u^2)\,du=\ln((k+1)/k)-1/(k+1)\).

Adding these expressions for \(k=1,\ldots,n-1\) gives \(\ln n-(H_n-1)\). The omitted tail is bounded by \(\int_n^\infty u^{-2}\,du=1/n\), so the integral is \(\lim_{n\to\infty}(1+\ln n-H_n)=1-\gamma\).`,
  },
  {
    id: 11159, number: 1036, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 27 },
    topic: "Series", difficulty: 4, methods: ["Telescoping", "Squeeze Theorem"],
    question: String.raw`For \(z>0\) define \(S(z)=\sum_{k=0}^\infty\frac1{(z+k)^2}\). Find \(\lim_{z\to\infty}(z^2S(z)-z)\). You may use the Euler–Maclaurin formula, whose first correction to the integral is the average of the endpoint values.`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(\sum_{k=0}^\infty(\frac1{z+k}-\frac1{z+k+1})=1/z\), subtraction gives \(S(z)-1/z=\sum_{k=0}^\infty1/[(z+k)^2(z+k+1)]\). Each term is between \((z+k+1)^{-3}\) and \((z+k)^{-3}\).

For the decreasing function \(u^{-3}\), integral comparison bounds the sum below by \(\int_{z+1}^\infty u^{-3}\,du=1/[2(z+1)^2]\) and above by \(z^{-3}+\int_z^\infty u^{-3}\,du=z^{-3}+1/(2z^2)\). Multiply by \(z^2\). Both bounds tend to \(1/2\), giving the limit.`,
  },
  {
    id: 11160, number: 1037, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 28 },
    topic: "Sequences", difficulty: 5, methods: ["Stirling's Approximation", "Taylor's Theorem"],
    question: String.raw`Stirling’s approximation is used to approximate factorials for large \(n\), but we can find higher order corrections using the Euler–Maclaurin formula. Suppose \(n!\sim\sqrt{2\pi n}(\frac ne)^n(1+\frac{c_1}n+\frac{c_2}{n^2}+\cdots)\) as an asymptotic expansion, where the \(c_k\) are real. Find \(c_1\). Recall that the first derivative correction in Euler–Maclaurin is \(\frac{B_2}{2!}(f'(b)-f'(a))\), with \(B_2=\frac16\).`,
    choices: [String.raw`\(\frac1{12}\)`, String.raw`\(\frac16\)`, String.raw`\(6\)`, String.raw`\(12\)`, "NOTA"], answer: "A",
    solution: String.raw`Put \(R_n=n!/[\sqrt{2\pi n}(n/e)^n]\). The given expansion implies \(\ln R_n=c_1/n+C/n^2+O(n^{-3})\) for a constant \(C\). Subtract consecutive terms to obtain \(\ln R_{n+1}-\ln R_n=-c_1/n^2+O(n^{-3})\).

From \((n+1)!=(n+1)n!\), the same difference equals \(1-(n+\frac12)\ln(1+1/n)\). Use \(\ln(1+1/n)=1/n-1/(2n^2)+1/(3n^3)+O(n^{-4})\). Multiplying and subtracting gives \(-1/(12n^2)+O(n^{-3})\). Matching coefficients yields \(c_1=1/12\).`,
  },
  {
    id: 11161, number: 1038, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 29 },
    topic: "Differential Equations", difficulty: 4, methods: ["Power Series", "Separation of Variables"],
    question: String.raw`Consider the coupled differential equations \(x'(t)=a\cos(t)y(t)\) and \(y'(t)=a\cos(t)x(t)\), where \(a\) is a positive constant. Impose the initial conditions \(x(0)=1\) and \(y(0)=0\). Suppose \(a\) is small so that we can write the solution as a power series \(x(t)=x_0(t)+ax_1(t)+a^2x_2(t)+\cdots\), where the \(x_k(t)\) are functions to be determined. Find an expression for \(x(t)\) up through order \(a^2\).`,
    choices: [String.raw`\(1+a\cos t+\frac{a^2\cos^2t}2\)`, String.raw`\(1+\frac{a^2\cos^2t}2\)`, String.raw`\(1+a\sin t+\frac{a^2\sin^2t}2\)`, String.raw`\(1+\frac{a^2\sin^2t}2\)`, "NOTA"], answer: "D",
    solution: String.raw`Add and subtract the two equations. With \(u=x+y\) and \(v=x-y\), we obtain \(u'=a\cos t\,u\) and \(v'=-a\cos t\,v\), with \(u(0)=v(0)=1\). Separating variables gives \(u=e^{a\sin t}\) and \(v=e^{-a\sin t}\).

Since \(x=(u+v)/2\), all odd powers in the exponential series cancel. Keeping the constant and quadratic terms gives \(x(t)=1+a^2\sin^2(t)/2+O(a^4)\).`,
  },
  {
    id: 11162, number: 1039, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Sequences & Series", questionNumber: 30 },
    topic: "Limits", difficulty: 5, methods: ["Power Series", "Squeeze Theorem"],
    question: String.raw`Evaluate \(\lim_{n\to\infty}\frac{(-2)^n}{(n+1)!}\allowbreak\int_0^1\ln^{n+1}(x)\ln(1-x)\,dx\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "A",
    solution: String.raw`Expand \(-\ln(1-x)=\sum_{k=1}^\infty x^k/k\). After collecting signs, all terms are nonnegative, so we may integrate term by term. Substituting \(t=-(k+1)\ln x\) gives \(\int_0^1x^k(-\ln x)^{n+1}\,dx=\frac1{(k+1)^{n+2}}\int_0^\infty t^{n+1}e^{-t}\,dt=\frac{(n+1)!}{(k+1)^{n+2}}\) by repeated integration by parts.

Cancel the factorial to obtain \(\sum_{k=1}^\infty\frac1{k(k+1)^2}(\frac2{k+1})^n\). The \(k=1\) term is \(1/4\). All remaining terms together are bounded by \((2/3)^n\sum_{k=2}^\infty1/k^3\), which tends to zero. Thus the limit is \(1/4\).`,
  },
];
