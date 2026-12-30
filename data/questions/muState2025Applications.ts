import type { Question } from "@/types/question";

export const muState2025ApplicationsQuestions: Question[] = [
  {
    id: 11164, number: 1041, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 1 },
    topic: "Optimization", difficulty: 2, methods: ["Second Derivative Test"],
    question: String.raw`The total cost function of a product is given by the following, where \(x\) is the number of units of the product produced. \(C(x)=x^3-\frac{615x^2}{2}+15750x+1800000\). How many units of the product must be produced in order to minimize the total cost of the product?`,
    choices: [String.raw`\(30\)`, String.raw`\(75\)`, String.raw`\(130\)`, String.raw`\(175\)`, "NOTA"], answer: "D",
    solution: String.raw`Differentiate the cost function to find \(C'(x)=3x^2-615x+15750\). Dividing by \(3\) leaves \(x^2-205x+5250=(x-30)(x-175)\), so the critical points are \(30\) and \(175\).

Since \(C''(x)=6x-615\), the first point is a local maximum and the second is a local minimum. For the absolute minimum on \(x\ge0\), compare \(C(175)=498437.5\) with \(C(0)=1800000\). The cost increases beyond \(175\), so \(175\) units minimize it.`,
  },
  {
    id: 11165, number: 1042, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 2 },
    topic: "Optimization", difficulty: 2, methods: ["First Derivative Test", "Integration"],
    question: String.raw`The production manager for a specific Temu product estimates that the marginal cost of production at the factory takes on the following, where \(q\) is the number of items sold. If the fixed cost of the factory is \(1600\) dollars and the following relations hold true, solve for the number of items that minimizes the average cost, \(AC(q)\). \(MC(q)=20+2q\), \(C(q)=\int MC(q)\,dq\), \(AC(q)=\frac{C(q)}q\).`,
    choices: [String.raw`\(30\)`, String.raw`\(35\)`, String.raw`\(40\)`, String.raw`\(45\)`, "NOTA"], answer: "C",
    solution: String.raw`Integrating the marginal cost gives \(C(q)=20q+q^2+K\). The factory incurs its fixed cost even at zero production, so \(C(0)=K=1600\). Thus \(AC(q)=20+q+1600/q\) for \(q>0\).

Differentiate to get \(AC'(q)=1-1600/q^2\). Setting this equal to zero gives \(q^2=1600\). Only \(q=40\) is positive. Average cost falls for \(0<q<40\) and rises for \(q>40\), so \(40\) items minimize it.`,
  },
  {
    id: 11166, number: 1043, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 3 },
    topic: "Optimization", difficulty: 3, methods: ["Chain Rule", "Second Derivative Test"],
    question: String.raw`Sruthi has exactly \(24\) hours before her business final. She has a statistics final directly after the business final, which means she has no time to study in between. Since Sruthi is a business major, she places more emphasis on studying for her business final. Thus, her utility function is as follows, where \(b\) is the score on her business final and \(s\) is the score on her statistics final. \(u(b,s)=0.6\cdot\ln(b)+0.4\cdot\ln(s)\). Unfortunately for her, she is better at statistics than business. For every hour of studying statistics, she will increase her statistics final score by \(3\) points, while every hour of studying business will increase her business final score by \(2\) points. Studying for \(0\) hours will result in a score of \(0\) on both finals. What is the score that Sruthi will get on her statistics final assuming she studies optimally?`,
    choices: [String.raw`\(26.4\)`, String.raw`\(28.8\)`, String.raw`\(31.2\)`, String.raw`\(33.6\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(H_s\) be the hours spent studying statistics. Both scores increase utility, so Sruthi uses all \(24\) hours. Then \(s=3H_s\) and \(b=2(24-H_s)\). Both logarithms require positive scores, giving \(0<H_s<24\).

Substitution gives \(u(H_s)=0.6\ln(2(24-H_s))+0.4\ln(3H_s)\). By the chain rule, \(u'(H_s)=-0.6/(24-H_s)+0.4/H_s\). At a critical point \(0.4(24-H_s)=0.6H_s\), hence \(H_s=9.6\).

Both terms in \(u''(H_s)=-0.6/(24-H_s)^2-0.4/H_s^2\) are negative, so this maximizes utility. Her statistics score is \(3(9.6)=28.8\).`,
  },
  {
    id: 11167, number: 1044, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 4 },
    topic: "Optimization", difficulty: 3, methods: ["Chain Rule", "First Derivative Test"],
    question: String.raw`Sruthi has exactly \(24\) hours before her business final. She has a statistics final directly after the business final, which means she has no time to study in between. Since Sruthi is a business major, she places more emphasis on studying for her business final. Thus, her utility function is as follows, where \(b\) is the score on her business final and \(s\) is the score on her statistics final. \(u(b,s)=0.6\cdot\ln(b)+0.4\cdot\ln(s)\). Unfortunately for her, she is better at statistics than business. For every hour of studying statistics, she will increase her statistics final score by \(3\) points, while every hour of studying business will increase her business final score by \(2\) points. Studying for \(0\) hours will result in a score of \(0\) on both finals. Consider now if Sruthi gets a tutor for statistics. The tutor will help by making it such that for every hour she spends studying statistics, she will increase her statistics final score by \(5\) points instead of \(3\). However, she loses \(4\) hours of study time by going to the tutor as she cannot study at the tutor, and going to the tutor has no direct implication on her final score. What is the score that Sruthi will now get on her statistics final assuming she studies optimally?`,
    choices: [String.raw`\(40\)`, String.raw`\(36\)`, String.raw`\(32\)`, String.raw`\(28\)`, "NOTA"], answer: "A",
    solution: String.raw`The tutor leaves \(24-4=20\) hours for studying. Since increasing either score increases utility, Sruthi uses all \(20\) hours. If she studies statistics for \(H_s\) hours, her scores are \(s=5H_s\) and \(b=2(20-H_s)\).

For \(0<H_s<20\), maximize \(u(H_s)=0.6\ln(2(20-H_s))+0.4\ln(5H_s)\). Differentiation gives \(u'(H_s)=-0.6/(20-H_s)+0.4/H_s=\frac{8-H_s}{H_s(20-H_s)}\).

The denominator is positive, so utility increases up to \(H_s=8\) and decreases thereafter. Her statistics score is \(5(8)=40\).`,
  },
  {
    id: 11168, number: 1045, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 5 },
    topic: "Differential Equations", difficulty: 3, methods: ["First-Order Linear Equations"],
    question: String.raw`Consider the demand function for a specific product as \(D(t)=a-bp(t)\) and the supply function for a specific product is \(S(t)=\alpha+\beta p(t)\) with the following relation to the price of the product \(p(t)\) as a function of time with \(\theta>0\) constant. Assume \(b+\beta>0\). What is the price of the product in the long term, or equivalently as \(t\to\infty\)? \(p'(t)=\theta\cdot[D(t)-S(t)]\).`,
    choices: [String.raw`\(\frac{b-\beta}{a+\alpha}\)`, String.raw`\(\frac{b+\beta}{a+\alpha}\)`, String.raw`\(\frac{a-\alpha}{b+\beta}\)`, String.raw`\(\frac{a+\alpha}{b+\beta}\)`, "NOTA"], answer: "C",
    solution: String.raw`Substitute demand and supply to get \(p'=\theta[(a-\alpha)-(b+\beta)p]\). For the equilibrium price \(p_*\) the bracket vanishes, giving \(p_*=(a-\alpha)/(b+\beta)\).

To see why the price approaches equilibrium, set \(z=p-p_*\). Then \(z'=-\theta(b+\beta)z\), so \(p(t)=p_*+(p(0)-p_*)e^{-\theta(b+\beta)t}\). Both factors in \(\theta(b+\beta)\) are positive, so the exponential decays to zero. The long-term price is \(\frac{a-\alpha}{b+\beta}\).`,
  },
  {
    id: 11169, number: 1046, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 6 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Big-\(\mathcal O\) notation is a notation commonly used in complexity theory to describe the asymptotic behavior of functions. More formally, say we have \(f(x)\) and \(g(x)\) to be defined on a subset of \(\mathbb R\). If there exist constants \(N\) and \(C\) such that the following holds true for all \(n\ge N\), then we say that \(f(x)=\mathcal O(g(x))\). \(\lvert f(n)\rvert\le C\cdot\lvert g(n)\rvert\). To this end, classify \(f(n)\) as follows. \(f(n)=10\log(n)+5(\log(n))^3+7n+6n^2+8n^3\).`,
    choices: [String.raw`\(\mathcal O(n^3)\)`, String.raw`\(\mathcal O(n)\)`, String.raw`\(\mathcal O((\log(n))^3)\)`, String.raw`\(\mathcal O((\log(n)))\)`, "NOTA"], answer: "A",
    solution: String.raw`Divide by the highest power of \(n\). Then \(f(n)/n^3=10\log(n)/n^3+5(\log(n)/n)^3+7/n^2+6/n+8\). Since \(\log(n)/n\to0\), every term except \(8\) tends to zero.

In particular, for sufficiently large \(n\) we have \(\lvert f(n)\rvert\le9n^3\), so \(f(n)=\mathcal O(n^3)\). The other three bounds grow more slowly than \(n^3\), so no fixed constant times one of them will suffice.`,
  },
  {
    id: 11170, number: 1047, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 7 },
    topic: "Derivatives", difficulty: 1, methods: ["Limit Definition of Derivatives"],
    question: String.raw`Partial derivatives are ubiquitous throughout various fields of computer science, namely machine learning. Consider the following definition for a partial derivative, for a function \(f:\mathbb R^n\to\mathbb R\) and \(\mathbf x\in\mathbb R^n\). More specifically, \(\mathbf x\) is the tuple \((x_1,x_2,x_3,\ldots,x_n)\). \(\frac{\partial f}{\partial x_i}=\lim_{h\to0}\frac{f(x_1,x_2,\ldots,x_i+h,\ldots,x_n)-f(\mathbf x)}h\). With this definition in mind, compute the following partial derivative. \(\frac{\partial}{\partial x}(x^2+2y^3)\).`,
    choices: [String.raw`\(x^2+6y^2\)`, String.raw`\(6y^2\)`, String.raw`\(2x+2y^3\)`, String.raw`\(2x\)`, "NOTA"], answer: "D",
    solution: String.raw`In the definition only the \(x\) coordinate changes, so \(y\) stays fixed. Substituting gives \(\lim_{h\to0}\frac{(x+h)^2+2y^3-(x^2+2y^3)}h\). The two \(2y^3\) terms cancel. Expanding the square leaves \((2xh+h^2)/h=2x+h\) for \(h\ne0\). Taking the limit gives \(2x\).`,
  },
  {
    id: 11171, number: 1048, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 8 },
    topic: "Implicit Differentiation", difficulty: 2, methods: ["Product Rule"],
    question: String.raw`Elliptic curve cryptography is a recent breakthrough in public-key cryptography that has been used in popular protocols such as Bitcoin, exploiting the algebraic structure of elliptic curves in finite fields. Say that the elliptic curve is defined as follows. Determine \(y''(x)\) at \(x=0\), given that \(y>0\). \(y^2=x^3+2x+4\).`,
    choices: [String.raw`\(-\frac14\)`, String.raw`\(-\frac18\)`, String.raw`\(\frac12\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`At \(x=0\) the equation gives \(y^2=4\), and the positive branch has \(y=2\). Differentiate implicitly with respect to \(x\) to get \(2yy'=3x^2+2\). At the given point \(4y'=2\), so \(y'=1/2\).

Differentiate again, using the product rule on \(yy'\). This gives \(2(y')^2+2yy''=6x\). At \(x=0\) we obtain \(2(1/2)^2+4y''=0\), hence \(y''=-1/8\).`,
  },
  {
    id: 11172, number: 1049, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 9 },
    topic: "Number Theory", difficulty: 4, methods: ["Logarithms"],
    question: String.raw`Google once had an employment opportunity that involved determining the first \(10\)-digit prime found in the consecutive digits of \(e\). A theorem used to help search for this prime was the Prime Number Theorem as follows, where \(\pi(n)\) denotes the number of primes up to \(n\) inclusive. \(\lim_{n\to\infty}\frac{\pi(n)\cdot\ln(n)}{n}=1\). If one further denotes \(p_n\) and \(c_n\) to be the \(n\)-th prime and \(n\)-th composite respectively, determine the asymptotic approximation of \(p_n\).`,
    choices: [String.raw`\(\frac{n\cdot\ln(n)}{\ln(n)-1}\)`, String.raw`\(\frac{n\cdot\ln(\ln(n))}{\ln(n)}\)`, String.raw`\(n\cdot\ln(n)\)`, String.raw`\(e^n\)`, "NOTA"], answer: "C",
    solution: String.raw`At \(p_n\) there are exactly \(n\) primes, so \(\pi(p_n)=n\). Apply the given limit along this sequence to get \(n\ln(p_n)/p_n\to1\). We need to express the logarithm in terms of \(n\).

Take logarithms of the ratio. Since \(\ln(1)=0\), we get \(\ln n+\ln\ln p_n-\ln p_n\to0\). Divide by \(\ln p_n\) and use \(\ln\ln p_n/\ln p_n\to0\) to conclude \(\ln n/\ln p_n\to1\).

Multiplying the two ratios now gives \(n\ln n/p_n\to1\). Thus \(p_n\sim n\ln n\).`,
  },
  {
    id: 11173, number: 1050, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 10 },
    topic: "Limits", difficulty: 4, methods: ["Logarithms"],
    question: String.raw`Google once had an employment opportunity that involved determining the first \(10\)-digit prime found in the consecutive digits of \(e\). A theorem used to help search for this prime was the Prime Number Theorem as follows, where \(\pi(n)\) denotes the number of primes up to \(n\) inclusive. \(\lim_{n\to\infty}\frac{\pi(n)\cdot\ln(n)}{n}=1\). Let \(p_n\) and \(c_n\) denote the \(n\)-th prime and \(n\)-th composite respectively. Determine the following limit. \(\lim_{n\to\infty}\left(\frac{c_n}n-\frac{c_n}{p_n}-\frac{c_n}{n^2}\right)\).`,
    choices: [String.raw`\(\frac1e\)`, String.raw`\(1\)`, String.raw`\(e\)`, String.raw`\(e^2\)`, "NOTA"], answer: "B",
    solution: String.raw`The Prime Number Theorem implies \(\pi(k)/k\to0\), since \(\pi(k)\ln k/k\to1\) while \(\ln k\to\infty\). Up to \(c_n\) there are \(n\) composites, \(\pi(c_n)\) primes and the number \(1\), which belongs to neither group. Thus \(n=c_n-\pi(c_n)-1\).

Divide by \(c_n\) to see \(n/c_n\to1\), so \(c_n/n\to1\). Also \(n/p_n=\pi(p_n)/p_n\to0\). Factoring the expression gives \(\frac{c_n}n(1-\frac n{p_n}-\frac1n)\), whose limit is \(1(1-0-0)=1\).`,
  },
  {
    id: 11174, number: 1051, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 11 },
    topic: "Optimization", difficulty: 2, methods: ["First Derivative Test"],
    question: String.raw`The Lennard-Jones potential (\(V_{\mathrm{LJ}}(r)\)) describes the potential energy between two interacting particles whose equation is described below, with \(r\) denoting the distance between the two particles’ centers and \(\epsilon\) as a positive constant. \(V_{\mathrm{LJ}}(r)=4\epsilon\cdot\left[\left(\frac1r\right)^{12}-\left(\frac1r\right)^6\right]\). At what distance \(r\) does the Lennard-Jones potential reach its minimum?`,
    choices: [String.raw`\(2^{1/6}\)`, String.raw`\(2^{1/3}\)`, String.raw`\(2^{1/2}\)`, String.raw`\(2^{2/3}\)`, "NOTA"], answer: "A",
    solution: String.raw`Write the potential as \(4\epsilon(r^{-12}-r^{-6})\). Differentiating gives \(V'_{\mathrm{LJ}}(r)=4\epsilon(-12r^{-13}+6r^{-7})=\frac{24\epsilon}{r^{13}}(r^6-2)\).

At positive distances the factor \(24\epsilon/r^{13}\) is positive. Thus the derivative changes from negative to positive at \(r^6=2\). The potential reaches its minimum at \(r=2^{1/6}\).`,
  },
  {
    id: 11175, number: 1052, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 12 },
    topic: "Series", difficulty: 2, methods: ["Power Series"],
    question: String.raw`The following is a visualization of a finite one-dimensional ionic crystal, in which the anions are denoted with a \(-\) symbol in the center of the circle, while the cations are denoted with a \(+\) symbol in the center of the circle. The Madelung constant allows us to characterize crystal structures through a unique number, which can be written as follows if there are \(n\) ions for the one-dimensional case. \(\mathcal M_n=\sum_{i=1}^n\frac{2\cdot(-1)^{i-1}}i\). What is the value of the Madelung constant as we add sufficiently many ions to our one-dimensional ionic crystal, or equivalently when \(n\to\infty\)?`,
    illustration: { src: "/questions/mu-states25-m1-12.svg", alt: "A row of eight ions starting with a larger negative ion. Four large negative circles alternate with four small positive circles.", width: 400, height: 68 },
    choices: [String.raw`\(\frac{\ln(2)}2\)`, String.raw`\(\ln(2)\)`, String.raw`\(2\ln(2)\)`, String.raw`\(4\ln(2)\)`, "NOTA"], answer: "C",
    solution: String.raw`Factor out \(2\) to see \(\mathcal M_n=2(1-\frac12+\frac13-\cdots+\frac{(-1)^{n-1}}n)\). These are twice the partial sums of the series for \(\ln(1+x)\) at \(x=1\).

To verify the endpoint, integrate the finite geometric sum \(1-t+\cdots+(-t)^{n-1}=\frac{1-(-t)^n}{1+t}\) from \(0\) to \(1\). The integral on the left is \(\mathcal M_n/2\). The first term on the right integrates to \(\ln2\), and the remaining integral has magnitude at most \(\int_0^1t^n\,dt=1/(n+1)\). It tends to zero, so the limit is \(2\ln2\).`,
  },
  {
    id: 11176, number: 1053, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 13 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables", "Integration"],
    question: String.raw`A rate law is a differential equation that describes the rate of change of a reactant (or product) concentration with time. Determine the half-time (when \([A]=0.5[A]_0\)) for the second order reaction described by the following rate law. \(\frac12\cdot\frac{d[A]}{dt}=-k\cdot[A]^2\).`,
    choices: [String.raw`\(\frac{[A]_0}{2k}\)`, String.raw`\(\frac1{2k[A]_0}\)`, String.raw`\(\frac{[A]_0}{k\ln(2)}\)`, String.raw`\(\frac{\ln(2)}{k[A]_0}\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(a(t)=[A]\) and \(a_0=[A]_0\). Multiply the rate law by \(2\) and separate variables to obtain \(a^{-2}\,da=-2k\,dt\). Integrate from \(a_0\) to \(a(t)\) and from \(0\) to \(t\) to get \(-1/a(t)+1/a_0=-2kt\).

At the half-time \(a(t)=a_0/2\). Thus \(2kt=2/a_0-1/a_0=1/a_0\), which gives \(t=1/(2k[A]_0)\).`,
  },
  {
    id: 11177, number: 1054, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 14 },
    topic: "Differential Equations", difficulty: 4, methods: ["First-Order Linear Equations", "Reverse Product Rule"],
    question: String.raw`A beaker contains \(8\) mL of water in which is dissolved \(32\) mg of chemical. A solution containing \(2\) mg/mL of the chemical flows into the beaker at a rate of \(4\) mL/min, and the well-stirred mixture flows out at a rate of \(2\) mL/min. What is the concentration of chemical in the beaker after \(20\) minutes?`,
    choices: [String.raw`\(\frac{19}{18}\,\frac{\mathrm{mg}}{\mathrm{mL}}\)`, String.raw`\(\frac{25}{18}\,\frac{\mathrm{mg}}{\mathrm{mL}}\)`, String.raw`\(\frac{31}{18}\,\frac{\mathrm{mg}}{\mathrm{mL}}\)`, String.raw`\(\frac{37}{18}\,\frac{\mathrm{mg}}{\mathrm{mL}}\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(Q(t)\) be the mass of chemical in mg after \(t\) minutes. The volume increases by \(4-2=2\) mL/min, so the concentration is \(Q(t)/(8+2t)\). Chemical enters at \(4(2)=8\) mg/min and leaves at \(2Q(t)/(8+2t)\) mg/min.

Thus \(Q'+Q/(t+4)=8\). Multiply by \(t+4\) to recognize a product derivative, \([(t+4)Q]'=8(t+4)\). Integrating gives \((t+4)Q=4(t+4)^2+C\). Since \(Q(0)=32\), we have \(128=64+C\), hence \(C=64\).

At \(t=20\) the volume is \(48\) mL and the mass is \(Q(20)=96+64/24=296/3\) mg. Divide to get \(\frac{296}{3\cdot48}=\frac{37}{18}\) mg/mL.`,
  },
  {
    id: 11178, number: 1055, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 15 },
    topic: "Improper Integrals", difficulty: 3, methods: ["U-Substitution", "Integration by Parts"],
    question: String.raw`The Maxwell-Boltzmann distribution allows us to characterize the distribution of speeds for a gas of molecules of mass \(m\) at temperature \(T\). We can compute the average speed of a gas molecule using the following equation. \(\overline{f(u)}=\int_0^\infty4\pi\cdot\left(\frac m{2\pi k_BT}\right)^{3/2}\cdot u^3\cdot e^{-\frac{mu^2}{2k_BT}}\,du\). What is the average speed of a gas per the Maxwell-Boltzmann distribution?`,
    choices: [String.raw`\(\sqrt{\frac{8k_BT}{\pi m}}\)`, String.raw`\(\sqrt{\frac{6k_BT}{\pi m}}\)`, String.raw`\(\sqrt{\frac{3k_BT}{\pi m}}\)`, String.raw`\(\sqrt{\frac{2k_BT}{\pi m}}\)`, "NOTA"], answer: "A",
    solution: String.raw`Set \(a=m/(2k_BT)>0\). Factor out \(4\pi(a/\pi)^{3/2}\), leaving \(\int_0^\infty u^3e^{-au^2}\,du\). For \(w=au^2\) we have \(u^2=w/a\) and \(u\,du=dw/(2a)\), so this integral becomes \(\frac1{2a^2}\int_0^\infty we^{-w}\,dw\).

Integration by parts gives \(\int_0^\infty we^{-w}\,dw=[-(w+1)e^{-w}]_0^\infty=1\), since the exponential dominates the linear factor. Restoring the constant gives \(\frac{4\pi(a/\pi)^{3/2}}{2a^2}=\frac2{\sqrt{\pi a}}=\sqrt{\frac{8k_BT}{\pi m}}\).`,
  },
  {
    id: 11179, number: 1056, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 16 },
    topic: "Optimization", difficulty: 2, methods: ["Quotient Rule", "First Derivative Test"],
    question: String.raw`In a circuit for Ahmed’s electrical engineering class, the voltage \(V\) (in volts) and resistance \(r\) (in Ohms) are fixed, positive values. However, the resistance \(R\) (in Ohms) of the load is varied in an attempt to measure the power \(P\). What value of \(R\) maximizes the power? \(P=\left(\frac V{r+R}\right)^2\cdot R\).`,
    choices: [String.raw`\(\frac r4\)`, String.raw`\(\frac r2\)`, String.raw`\(r\)`, String.raw`\(2r\)`, "NOTA"], answer: "C",
    solution: String.raw`Treat \(V\) and \(r\) as constants in \(P(R)=V^2R/(r+R)^2\). The quotient rule gives \(P'(R)=V^2\frac{(r+R)^2-2R(r+R)}{(r+R)^4}=V^2\frac{r-R}{(r+R)^3}\).

Since \(r>0\) and \(R\ge0\), the sign is determined by \(r-R\). The power increases for \(R<r\) and decreases for \(R>r\), so it is greatest when \(R=r\).`,
  },
  {
    id: 11180, number: 1057, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 17 },
    topic: "Applications of Integration", difficulty: 3, methods: ["Integration"],
    question: String.raw`The robotics team is attempting to make an appendage for their robot, modeled by the region bounded between \(y=x^3\) and \(y=\sqrt{x}\). To optimally place the appendage on the robot, the contact point should be at the center of mass of the appendage. What is the center of mass of this appendage, assuming uniform density?`,
    choices: [String.raw`\((\frac5{28},\frac15)\)`, String.raw`\((\frac5{12},\frac15)\)`, String.raw`\((\frac{12}{25},\frac37)\)`, String.raw`\((\frac{12}{25},\frac15)\)`, "NOTA"], answer: "C",
    solution: String.raw`The curves meet at \(x=0,1\), with \(\sqrt{x}\) above \(x^3\) between those points. The area is \(A=\int_0^1(\sqrt x-x^3)\,dx=2/3-1/4=5/12\). Uniform density cancels from each ratio of moment to mass.

A vertical strip has horizontal coordinate \(x\), so its contribution gives \(A\bar x=\int_0^1 x(\sqrt x-x^3)\,dx=2/5-1/5=1/5\). Its vertical midpoint is \((\sqrt x+x^3)/2\). Multiplying this by the strip height gives \(A\bar y=\frac12\int_0^1(x-x^6)\,dx=\frac12(1/2-1/7)=5/28\).

Divide each moment by \(5/12\) to obtain \((\bar x,\bar y)=(12/25,3/7)\).`,
  },
  {
    id: 11181, number: 1058, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 18 },
    topic: "Optimization", difficulty: 3, methods: ["Double-Angle Identity", "First Derivative Test"],
    question: String.raw`A civil engineer is attempting to design a trough for holding water, which is formed by taking a piece of sheet metal \(60\) cm wide and folding the \(20\) cm on either end up. Determine the angle \(\theta\) that will maximize the amount of water that the trough can hold.`,
    illustration: { src: "/questions/mu-states25-m1-18.svg", alt: "A horizontal 20 cm bottom and two outward-sloping 20 cm sides. Each side forms angle theta with a dotted outward extension of the horizontal bottom.", width: 352, height: 129 },
    choices: [String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi3\)`, String.raw`\(\frac{2\pi}5\)`, String.raw`\(\frac\pi2\)`, "NOTA"], answer: "B",
    solution: String.raw`The length is fixed, so maximize the trapezoidal cross-sectional area. Each sloping side adds \(20\cos\theta\) to the top width and gives height \(20\sin\theta\). The bases are \(20\) and \(20+40\cos\theta\), so \(A=400(1+\cos\theta)\sin\theta\).

Differentiate to obtain \(A'=400(\cos\theta+\cos2\theta)\). Set \(c=\cos\theta\) and use \(\cos2\theta=2c^2-1\) to factor \(A'=400(2c-1)(c+1)\).

As the fold angle increases from zero, \(c\) decreases. The derivative changes from positive to negative at \(c=1/2\), while \(c+1\) stays positive for the possible folds. Thus \(\theta=\pi/3\) maximizes capacity.`,
  },
  {
    id: 11182, number: 1059, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 19 },
    topic: "Differential Equations", difficulty: 3, methods: ["Exponential Functions"],
    question: String.raw`To study some thermodynamic properties, Jacob places a pan of warm water, which is \(46^\circ\mathrm C\), into a refrigerator. Ten minutes later, the water’s temperature was \(39^\circ\). Ten minutes after that, the water’s temperature was \(33^\circ\). What is the temperature of the refrigerator? Assume Newton’s law of cooling and a constant refrigerator temperature.`,
    choices: [String.raw`\(-3^\circ\mathrm C\)`, String.raw`\(-6^\circ\mathrm C\)`, String.raw`\(-9^\circ\mathrm C\)`, String.raw`\(-12^\circ\mathrm C\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(R\) be the refrigerator temperature in degrees Celsius. Newton’s law of cooling gives \(T(t)=R+(46-R)e^{-kt}\). During each ten-minute interval the temperature difference from \(R\) is multiplied by the same factor \(e^{-10k}\).

Equating consecutive ratios, \(\frac{39-R}{46-R}=\frac{33-R}{39-R}\). Hence \((39-R)^2=(46-R)(33-R)\). Expanding gives \(1521-78R+R^2=1518-79R+R^2\), so \(R=-3\). The refrigerator is at \(-3^\circ\mathrm C\).`,
  },
  {
    id: 11183, number: 1060, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 20 },
    topic: "Differential Equations", difficulty: 2, methods: ["Integration"],
    question: String.raw`In mechanics, it is often important to understand how solids behave under stress. To this end, consider a beam of length \(L\) affixed to a wall. A specific quantity mechanical engineers are interested in is the vertical deflection (\(v(x)\)) at some point \(x\) along the bar. The differential equation below governs the relation between these two as follows, where \(q,E,I\) are constants. \(\frac{d^2v}{dx^2}=-\frac1{EI}\cdot\left(-\frac{qx^2}2+qLx-\frac{qL^2}2\right)\). What is \(v(L)\), or the vertical deflection at the end of the bar, if it is known that \(v(0)=v'(0)=0\) (meaning no deflection occurs where the bar is mounted)?`,
    choices: [String.raw`\(\frac{qL^4}{2EI}\)`, String.raw`\(\frac{qL^4}{3EI}\)`, String.raw`\(\frac{qL^4}{6EI}\)`, String.raw`\(\frac{qL^4}{8EI}\)`, "NOTA"], answer: "D",
    solution: String.raw`Distribute the minus sign to write \(v''(x)=\frac q{EI}(x^2/2-Lx+L^2/2)\). Integrating once gives \(v'(x)=\frac q{EI}(x^3/6-Lx^2/2+L^2x/2)+C_1\). Since \(v'(0)=0\), \(C_1=0\).

Integrating again gives \(v(x)=\frac q{EI}(x^4/24-Lx^3/6+L^2x^2/4)+C_2\), with \(C_2=0\) by \(v(0)=0\). Substituting \(x=L\) yields \(v(L)=\frac{qL^4}{EI}(\frac1{24}-\frac16+\frac14)=\frac{qL^4}{8EI}\).`,
  },
  {
    id: 11184, number: 1061, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 21 },
    topic: "Limits", difficulty: 4, methods: ["Taylor Series"],
    question: String.raw`Oftentimes when we utilize derivatives in applied math, we attempt to approximate them since some derivatives do not have an analytic form. To this end, what would be the value of the following limit given \(f(x)=\sqrt{1+x}\)? \(\lim_{h\to0}\frac{4}{h}\allowbreak\bigl[f(h)-f(-h)-2(f(\frac h2)-f(-\frac h2))\bigr]\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(\frac38\)`, String.raw`\(\frac12\)`, String.raw`\(\frac34\)`, "NOTA"], answer: "E",
    solution: String.raw`Expand \(f(t)=\sqrt{1+t}\) near zero. Its first derivatives there are \(f'(0)=1/2\), \(f''(0)=-1/4\) and \(f'''(0)=3/8\). Thus \(f(t)=1+t/2-t^2/8+t^3/16+o(t^3)\). In the difference \(D(t)=f(t)-f(-t)\) the even powers cancel, leaving \(D(t)=t+t^3/8+o(t^3)\).

Substitute \(t=h/2\) and double to get \(2D(h/2)=h+h^3/32+o(h^3)\). The linear terms cancel when we subtract, so \(4(D(h)-2D(h/2))=3h^3/8+o(h^3)\).

The denominator in the question is \(h\). Dividing gives \(3h^2/8+o(h^2)\to0\), so none of the four listed values is correct. The value \(3/8\) would require a denominator of \(h^3\).`,
  },
  {
    id: 11185, number: 1062, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 22 },
    topic: "Linear Approximation", difficulty: 2, methods: ["Tangency"],
    question: String.raw`Newton’s method is a common root-finding algorithm, converging quite nicely to the true root if our initial guess is not too far from the true root. To this end, determine \(x_2\) (approximation for root after \(2\) iterations of Newton’s method) with \(x_0=5\) on the following polynomial. \(f(x)=x^3-7x^2+8x-3\).`,
    choices: [String.raw`\(\frac{183}{32}\)`, String.raw`\(\frac{187}{32}\)`, String.raw`\(\frac{191}{32}\)`, String.raw`\(6\)`, "NOTA"], answer: "A",
    solution: String.raw`Newton’s method takes the \(x\)-intercept of the tangent line at each approximation. Thus \(x_{k+1}=x_k-f(x_k)/f'(x_k)\), where \(f'(x)=3x^2-14x+8\).

First, \(f(5)=125-175+40-3=-13\) and \(f'(5)=75-70+8=13\), giving \(x_1=5-(-13)/13=6\). Next, \(f(6)=216-252+48-3=9\) and \(f'(6)=108-84+8=32\). Therefore \(x_2=6-9/32=183/32\).`,
  },
  {
    id: 11186, number: 1063, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 23 },
    topic: "Definite Integrals", difficulty: 4, methods: ["Symmetry"],
    question: String.raw`The Legendre polynomials \(\{P_n(x)\}\) are utilized heavily in numerical integration, and are a set of orthogonal polynomials over the interval \([-1,1]\). This means that if \(P_n(x)\) denotes an \(n\)-th degree Legendre polynomial and \(n\ne m\), the following holds true. \(\int_{-1}^1P_n(x)\cdot P_m(x)\,dx=0\). Furthermore, stipulating \(P_n(1)=1\) for all non-negative \(n\) uniquely determines these polynomials. What is \(P_2(2)\)?`,
    choices: [String.raw`\(\frac72\)`, String.raw`\(\frac92\)`, String.raw`\(\frac{11}2\)`, String.raw`\(\frac{13}2\)`, "NOTA"], answer: "C",
    solution: String.raw`The constant polynomial must be \(P_0(x)=1\). Write \(P_1(x)=ax+b\). Orthogonality to \(1\) gives \(\int_{-1}^1(ax+b)\,dx=2b=0\) because the odd term integrates to zero. Then \(P_1(1)=1\) gives \(a=1\), so \(P_1(x)=x\).

Write \(P_2(x)=Ax^2+Bx+C\). Its product with \(x\) integrates to \(2B/3\) on \([-1,1]\) since \(Ax^3\) and \(Cx\) are odd. Thus \(B=0\). Orthogonality to \(1\) now gives \(2A/3+2C=0\).

Combining \(A+3C=0\) with \(A+C=P_2(1)=1\) gives \(C=-1/2\) and \(A=3/2\). Hence \(P_2(2)=(3\cdot2^2-1)/2=11/2\).`,
  },
  {
    id: 11187, number: 1064, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 24 },
    topic: "Improper Integrals", difficulty: 3, methods: ["Integration by Parts", "Gaussian Integral"],
    question: String.raw`A classical method in numerical integration that is also used to approximate integrals is using a Monte Carlo estimator, which allows us to approximate integrals through sample averages of realizations of a random variable across the domain. This is useful in probability theory as we often encounter expectations that we cannot compute. With this motivation, evaluate the following integral with the given assumption. \(\int_{-\infty}^{\infty}x^4\cdot e^{-x^2/2}\,dx\) given \(\int_{-\infty}^{\infty}e^{-x^2/2}\,dx=\sqrt{2\pi}\).`,
    choices: [String.raw`\(15\sqrt{2\pi}\)`, String.raw`\(5\sqrt{2\pi}\)`, String.raw`\(3\sqrt{2\pi}\)`, String.raw`\(\sqrt{2\pi}\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(x^4=x^3\cdot x\) and integrate by parts with \(u=x^3\) and \(dv=xe^{-x^2/2}\,dx\). Then \(du=3x^2\,dx\) and \(v=-e^{-x^2/2}\). The boundary term \(-x^3e^{-x^2/2}\) tends to zero at both ends, leaving \(3\int_{-\infty}^\infty x^2e^{-x^2/2}\,dx\).

Repeat with \(u=x\) and the same \(dv\). Again \(-xe^{-x^2/2}\) vanishes at both ends. Since \(du=dx\), the result is \(3\int_{-\infty}^\infty e^{-x^2/2}\,dx=3\sqrt{2\pi}\).`,
  },
  {
    id: 11188, number: 1065, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 25 },
    topic: "Optimization", difficulty: 3, methods: ["Distance Formula", "Second Derivative Test"],
    question: String.raw`When constructing curve-fitting polynomials, we are often interested in minimizing the total squared deviation of the points given against the points predicted by the curve fit. To this end, what point with non-negative \(y\)-coordinate on the curve \(x=3-2y^2\) is closest to \((-4,0)\)?`,
    choices: [String.raw`\((3,0)\)`, String.raw`\((0,\frac{\sqrt6}2)\)`, String.raw`\((-\frac32,\frac32)\)`, String.raw`\((-\frac{15}4,\frac{3\sqrt6}4)\)`, "NOTA"], answer: "D",
    solution: String.raw`The squared distance from \((x,y)\) to \((-4,0)\) is \((x+4)^2+y^2\). Minimizing this also minimizes the distance, since square root is increasing. On the curve \(y^2=(3-x)/2\), so minimize \(F(x)=(x+4)^2+(3-x)/2\) for \(x\le3\).

Setting \(F'(x)=2(x+4)-1/2=0\) gives \(x=-15/4\). This is the minimum since \(F''(x)=2>0\). Then \(y^2=(3+15/4)/2=27/8\). Taking the non-negative root yields \((-15/4,3\sqrt6/4)\).`,
  },
  {
    id: 11189, number: 1066, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 26 },
    topic: "Optimization", difficulty: 2, methods: ["Second Derivative Test"],
    question: String.raw`Two balls with mass \(m_1\) and \(m_2\) are connected by a rigid rod of length \(L\) and negligible mass. If minimizing the moment of inertia \(\mathcal I(x)\) will give us the location of the center of mass \(\bar x\), what is \(\bar x\)? \(\mathcal I(x)=m_1x^2+m_2(L-x)^2\).`,
    choices: [String.raw`\(\frac{m_2L}{m_1+m_2}\)`, String.raw`\(\frac{m_1L}{m_1+m_2}\)`, String.raw`\(\frac{m_1^2L^2}{(m_1+m_2)^2}\)`, String.raw`\(\frac{m_2^2L^2}{(m_1+m_2)^2}\)`, "NOTA"], answer: "A",
    solution: String.raw`Differentiate with respect to \(x\). The derivative of \(L-x\) contributes a minus sign, giving \(\mathcal I'(x)=2m_1x-2m_2(L-x)\). Equating this to zero gives \(m_1x=m_2L-m_2x\), so \((m_1+m_2)x=m_2L\).

For positive masses this point lies between \(0\) and \(L\), and \(\mathcal I''(x)=2(m_1+m_2)>0\). Thus the minimum occurs at \(\bar x=\frac{m_2L}{m_1+m_2}\).`,
  },
  {
    id: 11190, number: 1067, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 27 },
    topic: "Applications of Integration", difficulty: 2, methods: ["Integration", "Cross Sections"],
    question: String.raw`A cylinder of length \(L\) and radius \(r\ll L\) has non-uniform resistivity \(\rho(l)=\rho_0 l/L\) along its length \(0<l<L\). Find the total resistance \(R_0\) of the cylinder from end to end, using the following formula. \(R=\frac{\rho l}{A}\).`,
    choices: [String.raw`\(\frac{\rho_0}{L\pi r^2}\)`, String.raw`\(\frac{\rho_0}{2L\pi r^2}\)`, String.raw`\(\frac{\rho_0\cdot L}{\pi r^2}\)`, String.raw`\(\frac{\rho_0\cdot L}{2\pi r^2}\)`, "NOTA"], answer: "D",
    solution: String.raw`A thin slice at position \(l\) has length \(dl\), cross-sectional area \(A=\pi r^2\) and local resistivity \(\rho_0l/L\). Its resistance is \(dR=\rho(l)\,dl/A=\frac{\rho_0l}{L\pi r^2}\,dl\).

The slices are in series, so their resistances add along the length. Integrating from one end to the other gives \(R_0=\frac{\rho_0}{L\pi r^2}\int_0^L l\,dl=\frac{\rho_0}{L\pi r^2}\left[\frac{l^2}2\right]_0^L=\frac{\rho_0L}{2\pi r^2}\).`,
  },
  {
    id: 11191, number: 1068, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 28 },
    topic: "Differential Equations", difficulty: 3, methods: ["Separation of Variables", "Exponential Functions"],
    question: String.raw`A conducting bar of mass \(M\) and length \(L\) moves on two frictionless parallel rails in the presence of a uniform magnetic field of magnitude \(B\), with a resistor of resistance \(R\) connecting the two rails. If the bar is given an initial velocity of \(v(0)=v_i>0\), what is the distance the bar travels after sufficient time has passed, or equivalently as \(t\to\infty\)? \(M\cdot\frac{dv}{dt}=\frac{-B^2L^2}{R}\cdot v\).`,
    choices: [String.raw`\(\frac{v_iM}{B^2L^2R}\)`, String.raw`\(\frac{v_iMR}{B^2L^2}\)`, String.raw`\(\frac{v_iMB^2}{RL^2}\)`, String.raw`\(\frac{v_iML^2}{RB^2}\)`, "NOTA"], answer: "B",
    solution: String.raw`Set \(k=B^2L^2/(RM)>0\). Separate variables to get \(dv/v=-k\,dt\). Integrating gives \(\ln\lvert v\rvert=-kt+C\), so the initial condition yields \(v(t)=v_i e^{-kt}\).

Velocity stays positive, so the distance traveled is the integral of velocity. At time \(T\) this is \(\int_0^T v_i e^{-kt}\,dt=\frac{v_i}k(1-e^{-kT})\). Letting \(T\to\infty\) makes the exponential vanish and leaves \(v_i/k=\frac{v_iMR}{B^2L^2}\).`,
  },
  {
    id: 11192, number: 1069, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 29 },
    topic: "Limits", difficulty: 3, methods: ["Taylor Series"],
    question: String.raw`Planck’s law for blackbody radiation states that for a given frequency \(\nu\) and the absolute temperature \(T\), the spectral energy density of an object can be defined as follows. Note that \(h,c\) and \(k_B\) are constants. Determine the leading term proportional to \(T\) in the approximation of the formula when the temperature is sufficiently high, or equivalently as \(T\to\infty\). \(\rho(T,\nu)=\frac{8\pi h\nu^3}{c^3}\cdot\frac1{e^{h\nu/(k_BT)}-1}\).`,
    choices: [String.raw`\(\frac{4\pi k_BT\nu^2}{c^3}\)`, String.raw`\(\frac{4\pi k_BT\nu^2}{c^3}\cdot e^{-\frac{h\nu}{k_BT}}\)`, String.raw`\(\frac{8\pi k_BT\nu^2}{c^3}\)`, String.raw`\(\frac{8\pi k_BT\nu^2}{c^3}\cdot e^{-\frac{h\nu}{k_BT}}\)`, "NOTA"], answer: "C",
    solution: String.raw`With frequency fixed, \(x=h\nu/(k_BT)\) tends to zero as \(T\) increases. The Taylor series \(e^x=1+x+x^2/2+\cdots\) gives \(e^x-1=x+O(x^2)\). Thus the reciprocal has leading term \(1/x=k_BT/(h\nu)\).

Multiplying by the prefactor gives \(\frac{8\pi h\nu^3}{c^3}\frac{k_BT}{h\nu}=\frac{8\pi k_BT\nu^2}{c^3}\). This is the term proportional to \(T\). The exponential in choice D also approaches \(1\), but retaining it gives a coefficient that still depends on \(T\).`,
  },
  {
    id: 11193, number: 1070, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Applications", questionNumber: 30 },
    topic: "Differential Equations", difficulty: 3, methods: ["Chain Rule", "Half-Angle Identity"],
    question: String.raw`Schrödinger’s 1-D box can be visualized easily as a bead sliding along a wire located on the \(x\)-axis in the interval between \(0\) and \(L\), where \(L\) is the length of the box. Schrödinger’s equation gives us the following relation on the wave function \(\psi_n(x)\). \(\frac{d^2\psi_n(x)}{dx^2}=\frac{-8\pi^2mE_n}{h^2}\cdot\psi_n(x)\). Furthermore, we know that the wave function in question has the following form of some unknown amplitude \(A\), with \(n\in\mathbb Z^+\). \(\psi_n(x)=A\cdot\sin\left(\frac{n\pi x}L\right)\). Determine \(E_n\) for the particle in the 1-D box, noting that the wave function above must satisfy the normalization condition as follows. \(\int_0^L[\psi_n(x)]^2\,dx=1\).`,
    choices: [String.raw`\(\frac{n^2h^2}{8mL^2}\)`, String.raw`\(\frac{n^2h^2}{4mL^2}\)`, String.raw`\(\frac{n^2h^2}{2mL^2}\)`, String.raw`\(\frac{n^2h^2}{mL^2}\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(k=n\pi/L\). The identity \(\sin^2(kx)=(1-\cos(2kx))/2\) changes normalization into \(1=A^2[x/2-\sin(2kx)/(4k)]_0^L=A^2L/2\), since \(\sin(2n\pi)=0\). Thus we may take \(A=\sqrt{2/L}\).

Differentiating gives \(\psi_n'=Ak\cos(kx)\) and \(\psi_n''=-Ak^2\sin(kx)=-k^2\psi_n\). The normalized function is nonzero somewhere, so the two expressions for \(\psi_n''\) require \(k^2=8\pi^2mE_n/h^2\). Substituting \(k=n\pi/L\) and canceling \(\pi^2\) gives \(E_n=n^2h^2/(8mL^2)\).`,
  },
];
