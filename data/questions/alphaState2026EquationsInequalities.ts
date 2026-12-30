import type { Question } from "@/types/question";

export const alphaState2026EquationsInequalitiesQuestions: Question[] = [
  {
    id: 21201, number: 1138, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 1 },
    topic: "Algebra", difficulty: 1, methods: [],
    question: String.raw`Solve for \(x\) in \(20x+26=2026\).`,
    choices: [String.raw`\(x=100\)`, String.raw`\(x=200\)`, String.raw`\(x=1000\)`, String.raw`\(x=2000\)`, "NOTA"], answer: "A",
    solution: String.raw`Subtract \(26\) from each side to isolate the term containing \(x\). This gives \(20x=2026-26=2000\). Dividing by \(20\) gives \(x=2000/20=100\). Substituting back confirms that \(20(100)+26=2000+26=2026\).`,
  },
  {
    id: 21202, number: 1139, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 2 },
    topic: "Quadratics", difficulty: 1, methods: ["Vieta's Formulas"],
    question: String.raw`Find the product of the solutions to \(x^2+20x+26=1\).`,
    choices: [String.raw`\(-26\)`, String.raw`\(-20\)`, String.raw`\(20\)`, String.raw`\(26\)`, "NOTA"], answer: "E",
    solution: String.raw`Subtract \(1\) from both sides to put the quadratic in standard form, \(x^2+20x+25=0\). For roots \(r,s\) the monic polynomial factors as \((x-r)(x-s)=x^2-(r+s)x+rs\). Thus the constant term of the rearranged polynomial gives \(rs=25\). Since \(25\) is absent from the list, choose NOTA.`,
  },
  {
    id: 21203, number: 1140, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 3 },
    topic: "Number Theory", difficulty: 2, methods: [],
    question: String.raw`Find the number of ordered pairs of integer solutions to \(xy-20x-26y=0\).`,
    choices: [String.raw`\(4\)`, String.raw`\(8\)`, String.raw`\(16\)`, String.raw`\(32\)`, "NOTA"], answer: "D",
    solution: String.raw`Add \(26\cdot20\) to both sides to complete the product \((x-26)(y-20)=520\). Every nonzero integer divisor \(d\) of \(520\) gives exactly one ordered pair, with \(x=26+d\) and \(y=20+520/d\).

Since \(520=2^3\cdot5\cdot13\), the exponents in a positive divisor have \(4,2,2\) choices. This gives \(16\) positive divisors and \(16\) negative divisors, hence \(32\) ordered pairs.`,
  },
  {
    id: 21204, number: 1141, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 4 },
    topic: "Polynomials", difficulty: 4, methods: ["Vieta's Formulas"],
    question: String.raw`Given the following equations for complex numbers \(a,b,c\), write \(a^4+b^4+c^4=\frac IN\) in lowest terms with \(I,N\) positive integers. Find \(I+N\).

\(\begin{aligned}a+b+c&=1\\a^2+b^2+c^2&=4\\a^3+b^3+c^3&=9\end{aligned}\)`,
    choices: [String.raw`\(13\)`, String.raw`\(79\)`, String.raw`\(103\)`, String.raw`\(127\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(s=ab+bc+ca\) and \(p=abc\). Squaring the first equation gives \(1=4+2s\), so \(s=-3/2\). Each of \(a,b,c\) satisfies \((t-a)(t-b)(t-c)=t^3-t^2+st-p=0\).

Sum \(t^3=t^2-st+p\) over the three roots to get \(9=4-s+3p\), so \(p=7/6\). Multiplying the same identity by \(t\) before summing gives \(a^4+b^4+c^4=9-4s+p=9+6+7/6=97/6\). Hence \(I+N=97+6=103\).`,
  },
  {
    id: 21205, number: 1142, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 5 },
    topic: "Quadratics", difficulty: 1, methods: ["Vieta's Formulas"],
    question: String.raw`The sum of the roots of \(f(x)=x^2+ax+b\) is \(b+1\), and the product of the roots is \(a+1\). Find \(f(-1)\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "D",
    solution: String.raw`By Vieta’s formulas the sum of the roots is \(-a\) and their product is \(b\). Thus \(-a=b+1\) and \(b=a+1\). Substituting the second equation into the first gives \(-a=a+2\), so \(a=-1\) and \(b=0\). Evaluating the polynomial gives \(f(-1)=1-a+b=1-(-1)+0=2\).`,
  },
  {
    id: 21206, number: 1143, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 6 },
    topic: "Polynomials", difficulty: 1, methods: [],
    question: String.raw`If the roots of \(f(x)=x^3-2x^2+3x-4\) are \(a,b\), and \(c\), find \((5-a)(5-b)(5-c)\).`,
    choices: [String.raw`\(47\)`, String.raw`\(86\)`, String.raw`\(101\)`, String.raw`\(125\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(f\) is a monic cubic with roots \(a,b,c\), it factors as \(f(x)=(x-a)(x-b)(x-c)\). Evaluating at \(x=5\) gives exactly the requested product. Using the original polynomial, \(f(5)=5^3-2(5^2)+3(5)-4=125-50+15-4=86\).`,
  },
  {
    id: 21207, number: 1144, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 7 },
    topic: "Binomial Expansion", difficulty: 3, methods: ["Binomial Theorem"],
    question: String.raw`Find the number of coefficients in the simplified expansion of \((2x+3y)^{2025}\) that are not divisible by \(72\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`The coefficient of \(x^ky^{2025-k}\) is \(\binom{2025}k2^k3^{2025-k}\). Since \(72=2^3\cdot3^2\), every \(3\le k\le2023\) supplies enough factors of both primes.

At \(k=0\) the coefficient is odd. At \(k=1\) the binomial coefficient \(2025\) is odd, so the term has only one factor of \(2\). At \(k=2\), \(\binom{2025}2=2025\cdot1012\) is even and supplies the needed factor of \(2\).

At \(k=2024\) the binomial coefficient \(2025\) supplies the missing factor of \(3\). At \(k=2025\) there are no factors of \(3\). Thus precisely \(k=0,1,2025\) fail, giving \(3\) coefficients.`,
  },
  {
    id: 21208, number: 1145, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 8 },
    topic: "Combinatorics", difficulty: 2, methods: [],
    question: String.raw`Find the coefficient of the \(x^3\) term in the simplified expansion of \((x^3+x^2+x+1)^4\).`,
    choices: [String.raw`\(12\)`, String.raw`\(15\)`, String.raw`\(20\)`, String.raw`\(35\)`, "NOTA"], answer: "C",
    solution: String.raw`Choosing a term \(x^{a_j}\) from each of the four factors produces \(x^{a_1+a_2+a_3+a_4}\). Each choice contributes coefficient \(1\). We need \(a_1+a_2+a_3+a_4=3\) with each exponent between \(0\) and \(3\).

The upper bound holds automatically for nonnegative integers totaling \(3\). By stars and bars, arranging three stars and three dividers gives \(\binom63=20\) possible ordered choices.`,
  },
  {
    id: 21209, number: 1146, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 9 },
    topic: "Polynomials", difficulty: 1, methods: ["Substitution"],
    question: String.raw`Find the sum of the coefficients in the simplified expansion of \((x^2-3x+2)^3\).`,
    choices: [String.raw`\(-8\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(8\)`, "NOTA"], answer: "B",
    solution: String.raw`For a polynomial \(\sum_k a_kx^k\), setting \(x=1\) makes every power of \(x\) equal to \(1\). The value then equals the sum of the coefficients \(\sum_k a_k\). Substituting directly into the given expression gives \((1^2-3\cdot1+2)^3=0^3=0\).`,
  },
  {
    id: 21210, number: 1147, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 10 },
    topic: "Polynomial Equations", difficulty: 2, methods: [],
    question: String.raw`There are \(p\) complex solutions to \(x^p=p\), counting multiplicity. Which of the following is the most restrictive true statement about the value of \(p\)?`,
    choices: [String.raw`\(p\) is a nonnegative integer.`, String.raw`\(p\) is a positive integer.`, String.raw`\(p\) is an even positive integer.`, String.raw`\(p\) is an odd positive integer.`, "NOTA"], answer: "A",
    solution: String.raw`Because \(p\) counts solutions, it must be a nonnegative integer. For any positive integer \(p\), the polynomial \(x^p-p\) has degree \(p\) and therefore has \(p\) complex roots counted with multiplicity.

The case \(p=0\) also works. The constant polynomial \(x^0-0=1\) has zero roots. Thus no restriction to positive integers, even or odd, is necessary, and A is the strongest valid statement.`,
  },
  {
    id: 21211, number: 1148, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 11 },
    topic: "Inequalities", difficulty: 3, methods: [],
    question: String.raw`Solve for real \(x\) in \(\frac{3-4x+4x^2-x^3}{x^3-3x^2-x+3}\ge1\).`,
    choices: [String.raw`\(x\in(-\infty,-1)\cup(1,2]\)`, String.raw`\(x\in(-\infty,-1)\cup[0,\frac12]\cup(1,3)\cup(3,\infty)\)`, String.raw`\(x\in(-1,1)\cup[2,3)\cup(3,\infty)\)`, String.raw`\(x\in(-1,0]\cup[\frac12,1)\)`, "NOTA"], answer: "D",
    solution: String.raw`The denominator factors as \((x+1)(x-1)(x-3)\), so exclude \(-1,1,3\). Subtracting \(1\) leaves numerator \(-2x^3+7x^2-3x=-x(2x-1)(x-3)\). Cancel the common factor and reverse the sign to get \(\frac{x(2x-1)}{(x+1)(x-1)}\le0\).

This fraction is positive for \(x>1\) where defined. It changes sign at each of \(1,1/2,0,-1\), so it is negative on \((1/2,1)\) and \((-1,0)\). Include the zeros \(0,1/2\) but exclude the denominator zeros. The answer is \((-1,0]\cup[1/2,1)\).`,
  },
  {
    id: 21212, number: 1149, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 12 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`The Seattle Mariners face the Toronto Blue Jays in a best-of-\(3\) (first to \(2\) wins) series in the MLB playoffs. Assume games are independent and the probability that the Mariners win any individual game is a fixed value \(p>\frac12\). Comparing the probabilities of winning the series in \(2\) games and in \(3\) games, which of the following can you conclude?`,
    choices: [String.raw`The Seattle Mariners are more likely to win in \(2\) games for every such \(p\).`, String.raw`They are more likely to win in \(3\) games exactly when \(p>\frac23\).`, String.raw`They are more likely to win in \(3\) games exactly when \(p<\frac23\).`, String.raw`They are more likely to win in \(3\) games exactly when \(p<\frac34\).`, "NOTA"], answer: "A",
    solution: String.raw`To win in two games the Mariners need two straight wins, with probability \(p^2\). To win in three games they must split the first two games in either order, then win the last. This has probability \(2p(1-p)p=2p^2(1-p)\).

Subtract the second probability from the first to get \(p^2[1-2(1-p)]=p^2(2p-1)\). This is positive for every \(p>1/2\), so a two-game win is always more likely than a three-game win.`,
  },
  {
    id: 21213, number: 1150, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 13 },
    topic: "Optimization", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`Find the minimum possible value of \(x^2y^2-2x^2y+6xy^2+4x^2-12xy+12y^2+24x-24y+96\) for real numbers \(x\) and \(y\).`,
    choices: [String.raw`\(57\)`, String.raw`\(72\)`, String.raw`\(96\)`, String.raw`\(135\)`, "NOTA"], answer: "A",
    solution: String.raw`The terms containing \(x^2\) and \(x\) factor as \((x^2+6x)(y^2-2y+4)\). The remaining terms are \(12y^2-24y+96=12(y^2-2y+4)+48\). Thus the expression equals \((x^2+6x+12)(y^2-2y+4)+48\).

Complete both squares to get \(((x+3)^2+3)((y-1)^2+3)+48\). Each factor is at least \(3\), and both reach \(3\) at \(x=-3,y=1\). The minimum is \(3\cdot3+48=57\).`,
  },
  {
    id: 21214, number: 1151, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 14 },
    topic: "Number Theory", difficulty: 3, methods: ["Optimization"],
    question: String.raw`For positive integers \(A,B\), and \(C\), let \(q=\frac1A+\frac1B+\frac1C\). If \(q<1\), then the maximum possible value of \(q\) is \(r\). Find the sum of the digits of \(\left\lfloor\frac1{1-r}\right\rfloor\).`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(6\)`, "Value does not exist", "NOTA"], answer: "C",
    solution: String.raw`Order the denominators as \(2\le A\le B\le C\). For \(A\ge4\), \(q\le3/4\). For \(A=3\), we must have \(C\ge4\), so \(q\le1/3+1/3+1/4=11/12\).

If \(A=2\), then \(B\ge3\). For \(B\ge5\) the sum is at most \(1/2+2/5=9/10\). For \(B=4\) we need \(C\ge5\), giving \(q\le19/20\). For \(B=3\) we need \(C>6\), so \(C=7\) gives the largest possible sum, \(1/2+1/3+1/7=41/42\).

This exceeds the other bounds. Hence \(1/(1-r)=42\) and the digit sum is \(4+2=6\).`,
  },
  {
    id: 21215, number: 1152, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 15 },
    topic: "Inequalities", difficulty: 3, methods: ["AM-GM"],
    question: String.raw`For real values \(a,b,c\), and \(d\), \(a^2+b^2+c^2+d^2=1\). Find the maximum possible value of \((a+\sqrt2 b)(\sqrt3 c+2d)\).`,
    choices: [String.raw`\(\frac{\sqrt6}2\)`, String.raw`\(\frac{\sqrt{10}}2\)`, String.raw`\(\frac{\sqrt{21}}2\)`, String.raw`\(\sqrt6\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(u=a^2+b^2\) and \(v=c^2+d^2\), so \(u+v=1\). Cauchy–Schwarz gives \(\lvert a+\sqrt2 b\rvert\le\sqrt{3u}\) and \(\lvert\sqrt3 c+2d\rvert\le\sqrt{7v}\). The product is at most \(\sqrt{21}\sqrt{uv}\le\sqrt{21}(u+v)/2=\sqrt{21}/2\) by AM-GM.

For equality take \((a,b)=(1,\sqrt2)/\sqrt6\) and \((c,d)=(\sqrt3,2)/\sqrt{14}\). Both pairs are proportional to their coefficient vectors, and \(u=v=1/2\). The bound is attained.`,
  },
  {
    id: 21216, number: 1153, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 16 },
    topic: "Logs and Exponents", difficulty: 2, methods: [],
    question: String.raw`For some integer \(n\), \(n^n=2^{2048}\). Which of the following is true for some integer \(k\)?`,
    choices: [String.raw`\(n=k^k\)`, String.raw`\(n=k^{2k}\)`, String.raw`\(n=(2k)^k\)`, String.raw`\(n=2k^{2k}\)`, "NOTA"], answer: "A",
    solution: String.raw`The right side exceeds \(1\), ruling out nonpositive \(n\). No odd prime can divide \(n\), so write \(n=2^m\) with \(m\) a positive integer. Then \(n^n=2^{m2^m}\), so \(m2^m=2048=2^{11}\).

Taking \(m=8\) works because \(8\cdot2^8=2^{11}\), and \(m2^m\) is strictly increasing. Thus \(n=256=4^4\), giving A with \(k=4\). For positive \(k\), B and D jump past \(256\) between \(k=2\) and \(3\), and C between \(3\) and \(4\). Nonpositive \(k\) cannot give \(256\).`,
  },
  {
    id: 21217, number: 1154, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 17 },
    topic: "Number Theory", difficulty: 4, methods: ["Difference of Squares"],
    question: String.raw`Characterize the number of positive integer values of \(n\) for which \(n^4+4^n\) is prime.

Hint. Consider the factorization of \(x^4+4y^4\).`,
    choices: [String.raw`There are no such \(n\).`, String.raw`There is one such \(n\).`, String.raw`There are multiple (but finitely many) such \(n\).`, String.raw`There are infinitely many such \(n\).`, "NOTA"], answer: "B",
    solution: String.raw`For even \(n\), \(n^4+4^n\) is even and greater than \(2\). For odd \(n=2m+1\), put \(y=2^m\), so \(4^n=4y^4\).

Complete a square to factor \(n^4+4y^4=(n^2+2y^2)^2-(2ny)^2=((n-y)^2+y^2)((n+y)^2+y^2)\). For \(m\ge1\) both factors are at least \(y^2\ge4\), making the number composite. The remaining case \(m=0\) gives \(n=1\) and \(1^4+4=5\), a prime. Exactly one value works.`,
  },
  {
    id: 21218, number: 1155, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 18 },
    topic: "Number Theory", difficulty: 4, methods: ["Modular Arithmetic", "Difference of Squares"],
    question: String.raw`There are exactly \(4\) positive integer values of \(n\le30\) such that \(n^4+4\) is a semiprime, meaning \(n^4+4=p_1p_2\) for primes \(p_1\) and \(p_2\). Find the sum of those values of \(n\).

Hint. Consider the factorization of \(x^4+4y^4\).`,
    choices: [String.raw`\(38\)`, String.raw`\(48\)`, String.raw`\(58\)`, String.raw`\(68\)`, "NOTA"], answer: "B",
    solution: String.raw`Write \(n^4+4=(n^2+2)^2-(2n)^2=((n-1)^2+1)((n+1)^2+1)\). For \(n=1\) the result is prime. For \(n>1\) both factors must be prime. Even \(n\) makes both factors even, with the larger greater than \(2\), so \(n\) must be odd.

If \(5\nmid n\), then \(n\equiv\pm1,\pm2\pmod5\) gives \(n^4\equiv1\pmod5\). Thus a factor must equal \(5\). Solving \((n\pm1)^2+1=5\) for \(n>1\) leaves \(n=3\).

The odd multiples of \(5\) in range are \(5,15,25\). These and \(3\) are the only candidates, and the problem guarantees four values. Their sum is \(3+5+15+25=48\).`,
  },
  {
    id: 21219, number: 1156, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 19 },
    topic: "Logs and Exponents", difficulty: 4, methods: ["Change of Base", "Vieta's Formulas"],
    question: String.raw`Given the following system with solutions in the real numbers, find the maximum possible value of \(\log_a b\).

\(\begin{aligned}\log_a b+\log_b c+\log_c a&=8\\\log_a c+\log_b a+\log_c b&=\frac{25}2\end{aligned}\)`,
    choices: [String.raw`\(3+\frac{\sqrt{10}}2\)`, String.raw`\(3+\frac{\sqrt{17}}2\)`, String.raw`\(3+\frac{\sqrt{34}}2\)`, String.raw`\(3+\frac{\sqrt{42}}2\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(x=\log_a b\), \(y=\log_b c\), \(z=\log_c a\). By change of base their product is \(xyz=1\). The first sum gives \(x+y+z=8\). The second gives \(1/x+1/y+1/z=25/2\), so \(xy+yz+zx=25/2\).

Expanding \(2(t-x)(t-y)(t-z)\) yields \(2t^3-16t^2+25t-2=(t-2)(2t^2-12t+1)\). Thus the roots are \(2\) and \(3\pm\sqrt{34}/2\).

The largest root \(x=3+\sqrt{34}/2\) is attainable. Set \(a=2,b=2^x,c=b^2\). Then \(\log_b c=2\) and \(\log_c a=1/(2x)\), the remaining root since the product is \(1\).`,
  },
  {
    id: 21220, number: 1157, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 20 },
    topic: "Logs and Exponents", difficulty: 1, methods: [],
    question: String.raw`If \(\sqrt[4]{\sqrt[3]{\sqrt{x}}}=2025\) and \(\sqrt{\sqrt{\sqrt{x}}}=q\), find \(\log_{45}q\).`,
    choices: [String.raw`\(3\)`, String.raw`\(6\)`, String.raw`\(12\)`, String.raw`\(24\)`, "NOTA"], answer: "B",
    solution: String.raw`The first nested radical equals \(x^{(1/2)(1/3)(1/4)}=x^{1/24}\). The second equals \(x^{(1/2)^3}=x^{1/8}\). Since \(1/8=3/24\), we have \(q=(x^{1/24})^3=2025^3\).

Now \(2025=45^2\), so \(q=(45^2)^3=45^6\). Taking the logarithm to base \(45\) gives \(6\).`,
  },
  {
    id: 21221, number: 1158, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 21 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`For which value of \(\theta\in[0,\pi]\) is it true that \(\sin\theta+\sqrt3\cos\theta=\sqrt2\)?`,
    choices: [String.raw`\(\frac\pi{12}\)`, String.raw`\(\frac{5\pi}{12}\)`, String.raw`\(\frac{7\pi}{12}\)`, String.raw`\(\frac{11\pi}{12}\)`, "NOTA"], answer: "B",
    solution: String.raw`Divide by \(2\). Since \(\cos(\pi/3)=1/2\) and \(\sin(\pi/3)=\sqrt3/2\), the sine addition formula gives \(\sin(\theta+\pi/3)=\sqrt2/2\).

The shifted angle lies in \([\pi/3,4\pi/3]\). Of the two angles \(\pi/4\) and \(3\pi/4\) in one period with this sine, only \(3\pi/4\) lies in that interval. Hence \(\theta=3\pi/4-\pi/3=5\pi/12\).`,
  },
  {
    id: 21222, number: 1159, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 22 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Find the least possible value of \(\cos\theta\), given \(\sin(2\theta)=\frac{2\sqrt2}3\).`,
    choices: [String.raw`\(-\frac{\sqrt6}3\)`, String.raw`\(-\frac23\)`, String.raw`\(-\frac{\sqrt3}3\)`, String.raw`\(-\frac{\sqrt2}3\)`, "NOTA"], answer: "A",
    solution: String.raw`The Pythagorean identity gives \(\cos^2(2\theta)=1-8/9=1/9\), so \(\cos(2\theta)=\pm1/3\). Now \(\cos^2\theta=(1+\cos(2\theta))/2\) is either \(2/3\) or \(1/3\).

The smallest candidate is \(-\sqrt{2/3}=-\sqrt6/3\). It is attained in Quadrant III with \(\sin\theta=-\sqrt3/3\), since \(2\sin\theta\cos\theta=2\sqrt2/3\).`,
  },
  {
    id: 21223, number: 1160, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 23 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Find the maximum possible value of \(\sin(\sin\theta)+\cos(\sin\theta)\) for real \(\theta\).`,
    choices: [String.raw`\(\frac{\sqrt2\sin1}2\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\sqrt2\sin1\)`, String.raw`\(\sqrt2\)`, "NOTA"], answer: "D",
    solution: String.raw`Put \(u=\sin\theta\), so \(u\) can be any number in \([-1,1]\). By the angle addition formula \(\sin u+\cos u=\sqrt2\sin(u+\pi/4)\), which is at most \(\sqrt2\).

Equality requires the last sine to equal \(1\). We may take \(u=\pi/4\) because \(\pi/4<1\). Choosing \(\theta=\arcsin(\pi/4)\) therefore attains the maximum \(\sqrt2\).`,
  },
  {
    id: 21224, number: 1161, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 24 },
    topic: "Inequalities", difficulty: 3, methods: ["AM-GM"],
    question: String.raw`The least possible value of \(\cot\theta+\sec^2\theta\) for \(\theta\in(0,\frac\pi2)\) is \(m\). Find \(\lfloor m^2\rfloor\).`,
    choices: [String.raw`\(6\)`, String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(9\)`, "NOTA"], answer: "C",
    solution: String.raw`Set \(t=\tan\theta>0\). Then \(\cot\theta+\sec^2\theta=1+t^2+1/t\). Split \(1/t\) into two equal terms. AM-GM gives \(t^2+\frac1{2t}+\frac1{2t}\ge3\sqrt[3]{1/4}\), with equality when \(t^3=1/2\).

Thus \(m=1+3\sqrt[3]{1/4}\). Since \((5/8)^3<1/4<(2/3)^3\), we have \(23/8<m<3\). Squaring gives \(8<529/64<m^2<9\). The floor is \(8\).`,
  },
  {
    id: 21225, number: 1162, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 25 },
    topic: "Trigonometry", difficulty: 3, methods: ["Sum-to-Product Identity"],
    question: String.raw`The interval on \([0,2\pi)\) where \(\sin(\theta+1)\le\sin(\theta+2)\le\sin(\theta+3)\le\sin(\theta+4)\) is \(\theta\in[\theta_1,\theta_2]\). Find \(\theta_2-\theta_1\).`,
    choices: [String.raw`\(\pi-2\)`, String.raw`\(2\pi-5\)`, String.raw`\(\pi-1\)`, String.raw`\(2\pi-4\)`, "NOTA"], answer: "A",
    solution: String.raw`Each successive difference is \(2\sin(1/2)\cos(\theta+k+1/2)\) for \(k=1,2,3\). Since \(\sin(1/2)>0\), cosine must be nonnegative at \(\theta+3/2,\theta+5/2,\theta+7/2\).

These arguments span \(2<\pi\), so they cannot cross the gap of length \(\pi\) between nonnegative cosine intervals. In the given range the only interval that can hold all three is \([3\pi/2,5\pi/2]\).

Thus \(\theta_1=3\pi/2-3/2\) and \(\theta_2=5\pi/2-7/2\). The length is \(\pi-2\).`,
  },
  {
    id: 21226, number: 1163, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 26 },
    topic: "Inequalities", difficulty: 4, methods: ["AM-GM"],
    question: String.raw`Suppose \(x>2\) and \(y>3\). Find the minimum possible value of \(\frac{(x+y)^2}{\sqrt{x^2-4}+\sqrt{y^2-9}}\).`,
    choices: [String.raw`\(\frac{13}2\)`, String.raw`\(10\)`, String.raw`\(11\)`, String.raw`\(\frac{180}{13}\)`, "NOTA"], answer: "B",
    solution: String.raw`Write the denominator as \(\sqrt{(x+2)(x-2)}+\sqrt{(y+3)(y-3)}\). Cauchy–Schwarz bounds it above by \(\sqrt{(x+y+5)(x+y-5)}=\sqrt{(x+y)^2-25}\).

Let \(v=\sqrt{(x+y)^2-25}>0\). The quotient is at least \(\frac{v^2+25}v=v+25/v\ge10\) by AM-GM. To attain this, take \(x=2\sqrt2,y=3\sqrt2\). The numerator is \(50\) and the denominator is \(2+3=5\), giving exactly \(10\).`,
  },
  {
    id: 21227, number: 1164, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 27 },
    topic: "Functions", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Let \(f\) be a real-valued function such that \(2xf(2-x^2)+3f(-x)=4\) for all real \(x\). If \(f(2)=\frac AB\) in lowest terms for positive integers \(A,B\), find \(A+B\).`,
    choices: [String.raw`\(65\)`, String.raw`\(67\)`, String.raw`\(69\)`, String.raw`\(71\)`, "NOTA"], answer: "A",
    solution: String.raw`At \(x=2\), both arguments of \(f\) equal \(-2\). Thus \(4f(-2)+3f(-2)=4\), giving \(f(-2)=4/7\).

At \(x=-2\) the first argument stays \(-2\) and the second becomes \(2\). Hence \(-4f(-2)+3f(2)=4\). Substitute to get \(3f(2)=4+16/7=44/7\), so \(f(2)=44/21\). The fraction is reduced, giving \(A+B=44+21=65\).`,
  },
  {
    id: 21228, number: 1165, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 28 },
    topic: "Functions", difficulty: 3, methods: ["Substitution"],
    question: String.raw`Let \(f\) be a real-valued function such that \(2xf(2-x^2)+3f(-x)=4\) for all real \(x\). If \(f(\sqrt2)-f(\sqrt3)=\frac{A\sqrt2+B\sqrt3}{C}\) in simplest form for positive integers \(A,B,C\), find \(A+B+C\).`,
    choices: [String.raw`\(11\)`, String.raw`\(17\)`, String.raw`\(19\)`, String.raw`\(25\)`, "NOTA"], answer: "D",
    solution: String.raw`At \(x=0\), \(3f(0)=4\), so \(f(0)=4/3\). At \(x=-1\) we get \(-2f(1)+3f(1)=4\), so \(f(1)=4\). At \(x=1\) this gives \(8+3f(-1)=4\), so \(f(-1)=-4/3\).

For \(x=-\sqrt2\), the equation gives \(3f(\sqrt2)=4+2\sqrt2 f(0)=4+8\sqrt2/3\). For \(x=-\sqrt3\) it gives \(3f(\sqrt3)=4+2\sqrt3 f(-1)=4-8\sqrt3/3\).

Subtract and divide by \(3\) to obtain \((8\sqrt2+8\sqrt3)/9\). Thus \(A+B+C=8+8+9=25\).`,
  },
  {
    id: 21229, number: 1166, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 29 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Absolute Value"],
    question: String.raw`The area of the finite region bounded by the graphs of \(f(x)=\lvert\lvert x\rvert+2x-5\rvert\) and the line \(y=7\) is equal to \(\frac AB\) in lowest terms for positive integers \(A,B\). Find \(A+B\).`,
    choices: [String.raw`\(36\)`, String.raw`\(42\)`, String.raw`\(49\)`, String.raw`\(56\)`, "NOTA"], answer: "D",
    solution: String.raw`For \(x<0\), \(f(x)=\lvert x-5\rvert=5-x\), meeting \(y=7\) at \(x=-2\). The gap from the line grows from \(0\) to \(2\) on \([-2,0]\), forming a triangle of area \(2\).

For \(x\ge0\), \(f(x)=\lvert3x-5\rvert\). On \([0,5/3]\) the gap grows from \(2\) to \(7\), giving a trapezoid of area \(\frac{2+7}2\cdot\frac53=15/2\). From \(5/3\) to the intersection at \(x=4\) the gap falls to zero, giving a triangle of area \(\frac12\cdot\frac73\cdot7=49/6\).

The total is \(2+15/2+49/6=53/3\), so \(A+B=56\).`,
  },
  {
    id: 21230, number: 1167, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Equations & Inequalities", questionNumber: 30 },
    topic: "Parametric", difficulty: 1, methods: [],
    question: String.raw`A cool feature of WolframAlpha is that you can search “<name> curve” with the name of a Pokémon and be presented with equations that define a graph that looks like that Pokémon! Shown below is the graph that looks like my second-favorite Pokémon, Mudkip (so you can now say that uve herd ur test-writer liekz mudkipz, their favorite is Clodsire). The equations governing this graph begin as follows.

\(x(t)=\bigl(\bigl(-\frac76\sin\bigl(\frac{25}{16}-11t\bigr)-\frac{26}{21}\sin\bigl(\frac{23}{15}-9t\bigr)-\cdots\bigr)\cdots\bigr)\cdots\)

\(y(t)=\bigl(\bigl(-\frac{13}{20}\sin\bigl(\frac{23}{15}-12t\bigr)-\frac{22}{17}\sin\bigl(\frac{25}{16}-11t\bigr)-\cdots\bigr)\cdots\bigr)\cdots\)

What word describes these equations, referring to the manner in which \(x\) and \(y\) are defined, noting the usage of a separate variable \(t\)?`,
    illustration: { src: "/questions/alpha-states26-a4-30.svg", alt: "Blue curves trace a Mudkip outline across the x- and y-axes, with a tall head fin above the origin and a broad tail to the right.", width: 222, height: 243 },
    choices: ["Characteristic", "Dummy", "Parametric", "Polar", "NOTA"], answer: "C",
    solution: String.raw`For each value of \(t\), the two equations produce a horizontal coordinate \(x(t)\) and a vertical coordinate \(y(t)\). Together these give one point \((x(t),y(t))\). As \(t\) varies, the point traces the curve. The shared independent variable \(t\) is called a parameter, so the equations are parametric.`,
  },
];
