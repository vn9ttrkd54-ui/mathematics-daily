import type { Question } from "@/types/question";

export const muState2026ApplicationsQuestions: Question[] = [
  {
    id: 10983, number: 860, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 1 },
    topic: "Optimization", difficulty: 1, methods: ["Critical Points"],
    question: String.raw`Rolando’s RICE farm produces \(f(t)=\lvert t\ln t\rvert\) grains of rice per hour, where \(t\) is the number of consecutive hours his farm has been operating. Set \(f(0)=0\). Rolando is not a very skilled mechanic. He can only get his RICE farm operational for one hour before it breaks down and he has to restart it! Find the maximum output of Rolando’s RICE farm, in grains of rice per hour.`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac1e\)`, String.raw`\(-\frac1e\)`, String.raw`\(e\)`, "NOTA"], answer: "B",
    solution: String.raw`First, note that \(t\ln t\) is negative for \(0<t<1\). Thus we find the critical points of \(f(t)=-t\ln t\) to look for the maximum. By the product rule, \(f'(t)=-\ln t-1\). Setting this equal to zero gives \(\ln t=-1\), or \(t=1/e\).

At both endpoints of the interval \(f\) is zero, so our maximum is \(f(1/e)=-(1/e)\ln(1/e)=1/e\).`,
  },
  {
    id: 10984, number: 861, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 2 },
    topic: "Applications of Integration", difficulty: 3, methods: ["Absolute Value", "Integration by Parts"],
    question: String.raw`Rolando’s RICE farm produces \(f(t)=\lvert t\ln t\rvert\) grains of rice per hour, where \(t\) is the number of consecutive hours his farm has been operating. Rolando calls his good friend Roshini to figure out what’s wrong. “You silly goose!” Roshini exclaims after reviewing \(f(t)\). “Just don’t restart it after one hour next time.” Rolando follows her advice and keeps his farm running for one consecutive day. How many grains of rice did he produce that day?`,
    choices: [String.raw`\(24\ln(24)\)`, String.raw`\(288\ln(24)-\frac{575}4\)`, String.raw`\(288\ln(24)-\frac{287}2\)`, String.raw`\(288\ln(24)-144\)`, "NOTA"], answer: "C",
    solution: String.raw`Integrate the rate over \(24\) hours. Since \(\ln t\) changes sign at \(1\), the total is \(-\int_0^1 t\ln t\,dt+\int_1^{24}t\ln t\,dt\). Integrate by parts with \(u=\ln t\) and \(dv=t\,dt\) to get \(F(t)=\frac{t^2}2\ln t-\int\frac t2\,dt=\frac{t^2}2\ln t-\frac{t^2}4\).

As \(t\to0^+\), \(t^2\ln t\to0\) by L’Hôpital’s rule applied to \(\ln t/t^{-2}\). Thus the total is \(F(24)-2F(1)=288\ln(24)-144+\frac12=288\ln(24)-\frac{287}2\).`,
  },
  {
    id: 10985, number: 862, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 3 },
    topic: "Applications of Integration", difficulty: 2, methods: ["Integration by Parts"],
    question: String.raw`Roshini’s RICE farm produces \(g(t)=\ln(t+1)\) pounds of rice per hour, where \(t\) is the number of consecutive hours her farm has been operating. “Well, well, well,” Rolando proclaims manically, “it seems I have surpassed your daily production in just one day.” Roshini then reminds him there are \(7{,}000\) grains in a pound. How many pounds of rice did Roshini’s RICE farm produce during its first day of operation?`,
    choices: [String.raw`\(\ln(25)\)`, String.raw`\(25\ln(25)\)`, String.raw`\(25\ln(25)-25\)`, String.raw`\(25\ln(25)-24\)`, "NOTA"], answer: "D",
    solution: String.raw`The rate is already in pounds per hour, so integrate it over the first \(24\) hours. Substitute \(u=1+t\) to get \(\int_0^{24}\ln(1+t)\,dt=\int_1^{25}\ln u\,du\).

Integrating by parts, we differentiate \(\ln u\) and integrate \(1\), giving \(u\ln u-\int 1\,du=u\ln u-u+C\). At the bounds this gives \((25\ln25-25)-(0-1)=25\ln25-24\) pounds.`,
  },
  {
    id: 10986, number: 863, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 4 },
    topic: "Limits", difficulty: 1, methods: ["L'Hopital's Rule"],
    question: String.raw`Rolando’s and Roshini’s RICE farms have output rates \(f(t)=\lvert t\ln t\rvert\) grains per hour and \(g(t)=\ln(t+1)\) pounds per hour, respectively, \(t\) hours after starting up. “Don’t make me angry!” quips Rolando. “At least I have a higher output when \(t=0\)!” “At least, right after \(t=0\),” he adds. Find \(\lim_{t\to0^+}\frac{f(t)}{g(t)}\).`,
    choices: [String.raw`\(-\infty\)`, String.raw`\(1\)`, String.raw`\(e\)`, String.raw`\(\infty\)`, "NOTA"], answer: "D",
    solution: String.raw`As we approach zero from the right, \(t\ln t\) is negative. Its limit is zero since \(\ln t/(1/t)\) has limit zero by L’Hôpital’s rule. Also \(\ln(1+t)\to0\).

We can therefore apply L’Hôpital’s rule to \(-t\ln t/\ln(1+t)\). The ratio of derivatives is \(\frac{-\ln t-1}{1/(1+t)}\). Its denominator approaches \(1\) while \(-\ln t\) grows without bound, giving \(+\infty\).`,
  },
  {
    id: 10987, number: 864, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 5 },
    topic: "Rate of Change", difficulty: 1, methods: [],
    question: String.raw`Jiggy is getting worried. Is reading all this flavor text wasting my time? he thinks. Looking up at the 60-minute timer, he sees \(t\) minutes remaining. Looking at his page, he sees he has only solved \(n\) questions! At least how fast, in questions per minute, must he complete the remainder of the 30-question test if he wants to finish on time?`,
    choices: [String.raw`\(\frac nt\)`, String.raw`\(\frac{30-n}{60-t}\)`, String.raw`\(\frac n{60-t}\)`, String.raw`\(\frac{60-n}{30-t}\)`, "NOTA"], answer: "E",
    solution: String.raw`Jiggy has \(30-n\) questions left and \(t\) minutes to solve them. At an average rate of \(r\) questions per minute he can finish \(rt\) questions in that time. To finish on time he needs \(rt\ge30-n\), so his minimum rate is \((30-n)/t\). The expression in B uses the elapsed time instead of the time remaining. None of the choices gives the required rate.`,
  },
  {
    id: 10988, number: 865, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 6 },
    topic: "Applications of Integration", difficulty: 3, methods: ["Quotient Rule"],
    question: String.raw`Fish gills use countercurrent exchange to filter oxygen from their surroundings. Along a lamella in the gills of Hanfeius, the partial pressure of oxygen in the water is \(w(x)=\frac{760}{(x+1)^3}\) mmHg, where \(x\) is the distance along the lamella in mm. Meanwhile, the pressure in the capillaries is \(c(x)=\frac{760x}{(x+1)^3}\) mmHg. Assume the flow of oxygen per unit length from the water to the capillaries at \(x\) is directly proportional to the pressure difference. Find the ratio between the amount of oxygen a \(\frac23\) mm long lamella filters and the amount a \(\frac14\) mm lamella filters in the same time frame.`,
    choices: [String.raw`\(\frac32\)`, String.raw`\(\frac43\)`, String.raw`\(\frac54\)`, String.raw`\(\frac65\)`, "NOTA"], answer: "A",
    solution: String.raw`For a lamella of length \(L\), integrate \(k(w(x)-c(x))\) from \(0\) to \(L\) and multiply by the time. The time, proportionality constant \(k\) and factor of \(760\) all cancel in the ratio.

The quotient rule gives \(\frac{d}{dx}\frac{x}{(x+1)^2}=\frac{1-x}{(x+1)^3}\), so the remaining integral equals \(L/(L+1)^2\). This is \(6/25\) for \(L=2/3\) and \(4/25\) for \(L=1/4\), giving a ratio of \(3/2\).`,
  },
  {
    id: 10989, number: 866, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 7 },
    topic: "Probability", difficulty: 1, methods: [],
    question: String.raw`“You call these Applications?” scoffs geneticist JT. “How about some real genomics?” In JT’s model of brainrot, each person has two independent alleles, each either normal (\(nrm\)) or pathogenic (\(skbd\)). Two copies of \(skbd\) cause brainrot, while people with exactly one copy are called carriers. If \(42\%\) of Gen Z are carriers, then there are two possible values for the frequency of the \(skbd\) allele in Gen Z. Find their positive difference.`,
    choices: [String.raw`\(0.1\)`, String.raw`\(0.2\)`, String.raw`\(0.3\)`, String.raw`\(0.4\)`, "NOTA"], answer: "D",
    solution: String.raw`If the frequency of \(skbd\) is \(p\), the frequency of \(nrm\) is \(1-p\). A carrier has one of each. Either copy can be the \(skbd\) copy, so the probability of being a carrier is \(2p(1-p)\).

Equating this to \(0.42\) and rearranging gives \(p^2-p+0.21=(p-0.3)(p-0.7)=0\). Both roots are valid frequencies. Their positive difference is \(0.7-0.3=0.4\).`,
  },
  {
    id: 10990, number: 867, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 8 },
    topic: "Probability", difficulty: 2, methods: [],
    question: String.raw`In JT’s model, a person has brainrot if both copies of a gene are the \(skbd\) allele. Each parent contributes one of their two copies at random. Mr. P’s maternal grandmother has brainrot. Assume his maternal grandfather and his father are independently drawn from the general population, which has a \(skbd\) allele frequency of \(0.4\). What is the probability that Mr. P is brainrotted?`,
    choices: [String.raw`\(0.16\)`, String.raw`\(0.25\)`, String.raw`\(0.28\)`, String.raw`\(0.36\)`, "NOTA"], answer: "C",
    solution: String.raw`Mr. P’s maternal grandmother has two copies of \(skbd\), so she definitely passed one to his mother. His mother has a \(1/2\) chance of passing that copy to Mr. P and a \(1/2\) chance of passing her father’s copy, which has probability \(0.4\) of being \(skbd\).

Thus the chance Mr. P gets \(skbd\) from his mother is \(0.5+0.5(0.4)=0.7\). Independently he gets it from his father with probability \(0.4\). The probability of both is \(0.7(0.4)=0.28\).`,
  },
  {
    id: 10991, number: 868, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 9 },
    topic: "Sequences", difficulty: 5, methods: ["Recursion"],
    question: String.raw`Times are changing! In JT’s large-population model, each person has two independently sampled alleles, each either \(skbd\) or \(nrm\). People with two copies of \(skbd\) have brainrot and a \(60\%\) chance of getting sucked into their smartphones, rendering them unable to reproduce. Otherwise, people randomly pair up and have two offspring, each parent randomly contributing one of their two alleles per offspring. Let \(B(t)\) be the frequency of \(skbd\) in generation \(t=0,1,2,\ldots\) before these losses. Treat all proportions as exact. Given \(B(0)=0.5\), find \(\lim_{t\to\infty}tB(t)\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac35\)`, String.raw`\(1\)`, String.raw`\(\frac53\)`, "NOTA"], answer: "D",
    solution: String.raw`Write \(p=B(t)\). A fraction \(p^2\) have brainrot. Removing \(0.6p^2\) of the population removes that same fraction of all allele copies, each a copy of \(skbd\). Thus the frequency passed on is \(B(t+1)=\frac{p-0.6p^2}{1-0.6p^2}\).

For \(0<p<1\) this is positive and smaller than \(p\), since \(1-0.6p<1-0.6p^2\). Hence the sequence decreases to a limit. The only fixed points are \(0\) and \(1\), so starting at \(0.5\) forces the limit to be \(0\).

Subtract reciprocals to get \(\frac1{B(t+1)}-\frac1{B(t)}=\frac{0.6(1-p)}{1-0.6p}\to0.6\). The average of the first \(t\) differences tends to the same limit and telescopes to \((1/B(t)-2)/t\). Therefore \(1/(tB(t))\to0.6\) and \(tB(t)\to5/3\).`,
  },
  {
    id: 10992, number: 869, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 10 },
    topic: "Probability", difficulty: 3, methods: ["Integration by Parts", "U-Substitution"],
    question: String.raw`“Discrete inheritance is quite trivial,” chides geneticist JT. “Let’s get more convoluted.” In two massive populations \(P_1\) and \(P_2\), heights in meters have probability densities \(f_X(x)=e^{-x}\) and \(f_Y(x)=\frac2{\sqrt\pi}e^{-x^2}\), respectively, for \(x\ge0\), and zero otherwise. Angelina wants to find someone short to stand next to. First, she correctly selects the population with the shortest expected height, and then she randomly selects someone from that population and stands next to them. If Angelina is \(1.5\) meters tall, what is the difference between Angelina’s height and the expected value of the randomly selected person’s height?`,
    choices: [String.raw`\(0.5\)`, String.raw`\(1\)`, String.raw`\(1.5-\frac2{\sqrt\pi}\)`, String.raw`\(1.5-\frac1{\sqrt\pi}\)`, "NOTA"], answer: "D",
    solution: String.raw`For a continuous height distribution, multiply the density by \(x\) and integrate. Integration by parts gives \(E[X]=\int_0^\infty xe^{-x}\,dx=[-(x+1)e^{-x}]_0^\infty=1\).

For the second population use \(u=x^2\), so \(du=2x\,dx\). Then \(E[Y]=\frac1{\sqrt\pi}\int_0^\infty e^{-u}\,du=1/\sqrt\pi\). Since this is less than \(1\), Angelina selects \(P_2\). Subtracting its mean from her height gives \(1.5-1/\sqrt\pi\) meters.`,
  },
  {
    id: 10993, number: 870, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 11 },
    topic: "Probability", difficulty: 3, methods: ["Integration by Parts", "Gaussian Integral"],
    question: String.raw`“Consistency is the name of the game!” exclaim the residents of population \(P_2\). The probability density of their heights \(Y\) in meters is \(f_Y(x)=\frac2{\sqrt\pi}e^{-x^2}\) for \(x\ge0\) and zero otherwise. Given that the variance is defined as \(\int_0^\infty(x-\mu)^2f_Y(x)\,dx\), where \(\mu\) is the expected value of \(Y\), what is the variance of this height distribution?`,
    choices: [String.raw`\(\frac12-\frac1\pi\)`, String.raw`\(\frac12-\frac2\pi\)`, String.raw`\(1-\frac1\pi\)`, String.raw`\(\frac12-\frac2\pi+\frac2{\pi\sqrt\pi}\)`, "NOTA"], answer: "A",
    solution: String.raw`Expanding the square and using \(\int_0^\infty f_Y(x)\,dx=1\) gives \(E[Y^2]-2\mu E[Y]+\mu^2=E[Y^2]-\mu^2\). Here \(\mu=\frac1{\sqrt\pi}[-e^{-x^2}]_0^\infty=1/\sqrt\pi\).

For \(E[Y^2]\) use integration by parts with \(u=x\) and \(dv=2xe^{-x^2}\,dx\). The boundary term \(-xe^{-x^2}\) vanishes at both ends, leaving \(\frac1{\sqrt\pi}\int_0^\infty e^{-x^2}\,dx=1/2\) by normalization of the density. Thus the variance is \(1/2-1/\pi\).`,
  },
  {
    id: 10994, number: 871, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 12 },
    topic: "Improper Integrals", difficulty: 3, methods: ["Completing the Square", "Gaussian Integral"],
    question: String.raw`Geneticist JT postulates a given offspring has a height equal to the sum of its parents’ independent heights. The parents’ height densities on the nonnegative axis are given by the formulas \(f_X(x)=e^{-x}\) and \(f_Y(x)=\frac2{\sqrt\pi}e^{-x^2}\). Instead of computing the offspring’s density, extend both formulas to all real inputs for this calculation and evaluate \(\int_{-\infty}^\infty f_X(x-t)f_Y(t)\,dt\).`,
    choices: [String.raw`\(2e^{-(x-\frac14)}\)`, String.raw`\(2e^{-(x+\frac14)}\)`, String.raw`\(\sqrt\pi e^{-(x-\frac14)}\)`, String.raw`\(\sqrt\pi e^{-(x+\frac14)}\)`, "NOTA"], answer: "A",
    solution: String.raw`Substituting the extended formulas gives \(\frac{2e^{-x}}{\sqrt\pi}\int_{-\infty}^\infty e^{t-t^2}\,dt\). Complete the square to write \(t-t^2=-(t-\frac12)^2+\frac14\).

Substituting \(u=t-\frac12\) leaves the infinite bounds unchanged. Since the original \(Y\) density integrates to \(1\) and \(e^{-u^2}\) is even, \(\int_{-\infty}^\infty e^{-u^2}\,du=\sqrt\pi\). Thus we obtain \(\frac{2e^{-x+1/4}}{\sqrt\pi}\sqrt\pi=2e^{-(x-1/4)}\).`,
  },
  {
    id: 10995, number: 872, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 13 },
    topic: "Optimization", difficulty: 3, methods: ["Critical Points", "Vieta's Formulas"],
    question: String.raw`Scott always confuses allele with Allee! The Allee effect describes decreased population growth at low population density, due to less cooperation, for example. Combined with resource competition at high density, this leads to the population growth curve \(\frac{dN}{dt}=-rN(1-\frac NA)(1-\frac NK)\). Find the sum of the \(N\)-values where the population growth rate reaches an absolute minimum or maximum on \(N\in[0,K]\) if \(0<A<K\) and \(r>0\).`,
    choices: [String.raw`\(\frac13(A+K)\)`, String.raw`\(\frac12(A+K)\)`, String.raw`\(\frac23(A+K)\)`, String.raw`\(A+K\)`, "NOTA"], answer: "C",
    solution: String.raw`The growth rate is zero at \(0,A,K\), negative on \((0,A)\) and positive on \((A,K)\). Thus its absolute minimum and maximum occur inside the first and second intervals, respectively.

Differentiate the rate with respect to \(N\) to get \(-\frac{r}{AK}(3N^2-2(A+K)N+AK)\). Both extrema are critical points, so they account for both roots of this quadratic. By Vieta’s formulas their sum is \(2(A+K)/3\).`,
  },
  {
    id: 10996, number: 873, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 14 },
    topic: "Optimization", difficulty: 2, methods: ["Second Derivative Test"],
    question: String.raw`Atoms form bonds when their total potential energy as a function of distance \(x>0\) between the two atoms, \(U(x)\), is minimized. For two atoms, their electric repulsion potential energy is \(U_c(x)=k\frac{q^2}x\) and their harmonic potential energy is \(U_H(x)=\frac12k(x-r)^2\). Given \(k>0\), \(q=2\) and \(r=1\), at what value of \(x\) do the two atoms bond?`,
    choices: [String.raw`\(1\)`, String.raw`\(1.5\)`, String.raw`\(2\)`, String.raw`\(2.5\)`, "NOTA"], answer: "C",
    solution: String.raw`Add the two energies and divide by the positive constant \(k\), which does not affect the minimizing distance. We need to minimize \(F(x)=4/x+\frac12(x-1)^2\).

Setting \(F'(x)=-4/x^2+x-1=0\) gives \(x^3-x^2-4=0\). Substituting \(x=2\) gives \(8-4-4=0\). Since \(F''(x)=8/x^3+1>0\) throughout the positive axis, the derivative increases from negative to positive at this unique minimum.`,
  },
  {
    id: 10997, number: 874, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 15 },
    topic: "Geometry", difficulty: 3, methods: ["Distance Formula"],
    question: String.raw`In methane (\(\mathrm{CH_4}\)), four hydrogens are each attached to a central carbon. These four hydrogens form the vertices of a regular tetrahedron to minimize potential energy. Given that the bond length between a hydrogen and the central carbon is approximately \(1\) angstrom (Å), what is the side length of this tetrahedron, in Å, using that approximation?`,
    choices: [String.raw`\(\sqrt3\)`, String.raw`\(\frac{\sqrt6}3\)`, String.raw`\(\frac{2\sqrt3}3\)`, String.raw`\(\frac{2\sqrt6}3\)`, "NOTA"], answer: "D",
    solution: String.raw`Inscribe the tetrahedron in a cube centered at the carbon. Use the four vertices \((1,1,1),\allowbreak(-1,-1,1),\allowbreak(1,-1,-1),\allowbreak(-1,1,-1)\), each scaled by \(1/\sqrt3\) to put it one angstrom from the origin.

Any two of these points differ in exactly two coordinates by \(2/\sqrt3\) each. Thus every edge has the same length, namely \(\sqrt{(2/\sqrt3)^2+(2/\sqrt3)^2}=2\sqrt6/3\) angstroms.
[[solution-diagram:mu-states26-m1-15]]`,
  },
  {
    id: 10998, number: 875, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 16 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables"],
    question: String.raw`Aaron the Analytical Chemist loves his rate laws! In the model for the rate-limiting step of glycolysis, \(\mathrm{C_6H_{13}O_9P+ATP}\to\mathrm{C_6H_{14}O_{12}P_2+ADP}\), the concentration \(y=[\mathrm{C_6H_{13}O_9P}]\) satisfies \(\frac{dy}{dt}=-ky[\mathrm{ATP}]\) with \(t\) in seconds. A Leydig cell maintains a constant \([\mathrm{ATP}]\) of \(1\) M. Given that the initial \(y\) is \(0.5\) M and \(k=\frac1{60}\,\mathrm{M}^{-1}\mathrm{s}^{-1}\), what will \(y\) be after one minute, in M?`,
    choices: [String.raw`\(\frac1{2\sqrt[60]{e}}\)`, String.raw`\(\frac1{2e}\)`, String.raw`\(\frac12 e\)`, String.raw`\(\frac12\sqrt[60]{e}\)`, "NOTA"], answer: "B",
    solution: String.raw`Using the given constant ATP concentration, the rate law reduces to \(dy/dt=-y/60\). Separate variables to get \(dy/y=-dt/60\). Integrating from the initial time to \(t\) gives \(\ln(y(t)/0.5)=-t/60\).

Exponentiating, \(y(t)=0.5e^{-t/60}\). Since one minute is \(60\) seconds, \(y(60)=0.5e^{-1}=1/(2e)\) M.`,
  },
  {
    id: 10999, number: 876, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 17 },
    topic: "Differential Equations", difficulty: 3, methods: ["Separation of Variables"],
    question: String.raw`Romir the unc enjoys extolling the good ol’ days. In his time, people still knew what DVDs were! Consider the rate model for the reaction \(\mathrm{COCl_2+2ROH}\to\mathrm{CO(OR)_2+2HCl}\). At the Romir Rhine, the initial \([\mathrm{COCl_2}]\) is \(1\) M and the initial \([\mathrm{ROH}]\) is \(2\) M. Let \(x=[\mathrm{COCl_2}]\) and \(y=[\mathrm{ROH}]\). With time in seconds, \(\frac{dx}{dt}=-kxy^2\), and \(\mathrm{ROH}\) is depleted twice as fast as \(\mathrm{COCl_2}\). Given \(k=1\,\mathrm{M}^{-2}\mathrm{s}^{-1}\), what is \([\mathrm{COCl_2}]\) after \(21\) seconds, in M?`,
    choices: [String.raw`\(\frac1{14}\)`, String.raw`\(\frac1{13}\)`, String.raw`\(\frac1{12}\)`, String.raw`\(\frac1{11}\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(dy/dt=2\,dx/dt\), the difference \(y-2x\) stays constant. It starts at \(2-2(1)=0\), so \(y=2x\) throughout the reaction. Substituting this into the rate law gives \(dx/dt=-x(2x)^2=-4x^3\).

Separate variables and integrate \(x^{-3}\,dx=-4\,dt\) to get \(-1/(2x^2)=-4t+C\). At \(t=0\) we have \(x=1\), so \(C=-1/2\). Thus \(x(21)=1/\sqrt{8(21)+1}=1/13\) M.`,
  },
  {
    id: 11000, number: 877, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 18 },
    topic: "Rate of Change", difficulty: 4, methods: ["Related Rates", "Product Rule"],
    question: String.raw`Aaron the Analytical Chemist takes up a job working kids’ birthday parties! It’s not the ideal job, but it uses the ideal gas law \(PV=nRT\), where \(P\) is pressure, \(V\) is volume, \(n\) is the number of moles of gas, \(R\) is the molar gas constant and \(T\) is temperature. Aaron puts a rigid \(50\) L tank and the big balloon it is filling next to a barbecue. No gas escapes the system. Both have the same temperature, now \(360\) K and rising at \(5\) K per minute. The pressure of the tank is \(7.2\) atm but decreasing at \(0.5\) atm per minute, and the balloon has pressure \(1\) atm. The volume of the balloon is \(72\) L and increasing at \(13\) L per minute. What is the rate of change of pressure of the balloon, in atm per minute?`,
    choices: [String.raw`\(-0.5\)`, String.raw`\(-0.25\)`, String.raw`\(0.25\)`, String.raw`\(0.5\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(p\) denote tank pressure and \(P,V\) the balloon’s pressure and volume. Add the ideal gas laws to get \(50p+PV=nRT\), where the total number of moles \(n\) is constant. At this instant \(nR=(50\cdot7.2+72)/360=1.2\).

Differentiate to get \(50p'+P'V+PV'=nRT'\). Substituting the rates gives \(50(-0.5)+72P'+1(13)=1.2(5)\). Thus \(72P'=18\), giving \(P'=0.25\) atm per minute.`,
  },
  {
    id: 11001, number: 878, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 19 },
    topic: "Sequences", difficulty: 3, methods: [],
    question: String.raw`Ishika the Inventor adores iguanas. She painstakingly crafted a one-of-a-kind metal iguana with initial length \(L_0\), yet she left it all alone in the sun! The metal she used is weird. Over the course of each positive integer minute \(k\), its length increases by a factor of \(1+\frac a{k+1}\) and then it cools infinitely fast without contracting. If Ishika can only get back to her iguana after \(n\) minutes, how long will the iguana be? Express in terms of the positive integers \(n,a\) and the initial length \(L_0\).`,
    choices: [String.raw`\(\frac1{n+1}\binom{n+a+1}{a}L_0\)`, String.raw`\(\frac1n\binom{n+a}{a+1}L_0\)`, String.raw`\(\frac1n\binom{n+a+1}{a+1}L_0\)`, String.raw`\(\frac1{n+1}\binom{n+a+1}{a+1}L_0\)`, "NOTA"], answer: "D",
    solution: String.raw`Multiply the successive expansion factors. The length after \(n\) minutes is \(L_0\prod_{k=1}^n\frac{k+a+1}{k+1}=L_0\frac{(a+2)(a+3)\cdots(a+n+1)}{2\cdot3\cdots(n+1)}\).

The numerator is \((a+n+1)!/(a+1)!\) and the denominator is \((n+1)!\). Writing \((n+1)!=(n+1)n!\) leaves the binomial coefficient \(\binom{n+a+1}{a+1}\) times \(L_0/(n+1)\).`,
  },
  {
    id: 11002, number: 879, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 20 },
    topic: "Probability", difficulty: 1, methods: [],
    question: String.raw`Ishika the Inventor is back at it again! Her laser-eyed metal iguana has four sequential polarizers. The probability that a photon passes through a polarizer, given that it just passed through the previous one, is \(\cos^2\theta\), where \(\theta\) is the angle between the polarizers. A photon has just passed through the first polarizer. Say each polarizer is rotated by \(45^\circ\) relative to the previous one. What’s the probability that the photon passes all remaining polarizers?`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac1{16}\)`, String.raw`\(\frac14\)`, String.raw`\(\frac18\)`, "NOTA"], answer: "D",
    solution: String.raw`Only three polarizers remain, since the photon has already passed the first. At each step the probability of passing the next polarizer given passage through the preceding ones is \(\cos^2(45^\circ)=(\sqrt2/2)^2=1/2\).

Multiply the three successive conditional probabilities to get \((1/2)(1/2)(1/2)=1/8\).`,
  },
  {
    id: 11003, number: 880, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 21 },
    topic: "Probability", difficulty: 3, methods: [],
    question: String.raw`Ishika’s laser-eyed metal iguana has four sequential polarizers. A photon has passed the first. Model the pass or miss at each remaining polarizer as an independent trial, recorded even if an earlier trial is a miss, with pass probability \(\cos^2\theta\) for angle \(\theta\) to the previous polarizer. Renegade Rishitha is on a mission to sabotage the laser eyes. She shifts the second polarizer to be \(30^\circ\) with respect to the previous one, the third to be \(60^\circ\) to the previous one, and the last by an unknown amount. She experimentally calculates that the probability of missing the fourth polarizer given at least one miss is \(\frac47\). What is the angle between the third and last polarizer, between \(0^\circ\) and \(90^\circ\)?`,
    choices: [String.raw`\(\cos^{-1}(\frac{\sqrt3}5)\)`, String.raw`\(\cos^{-1}(\frac{2\sqrt3}5)\)`, String.raw`\(\cos^{-1}(\frac{\sqrt{13}}5)\)`, String.raw`\(\cos^{-1}(\frac25)\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(p=\cos^2\theta\) be the last pass probability. The second and third pass probabilities are \(\cos^2(30^\circ)=3/4\) and \(\cos^2(60^\circ)=1/4\), so the probability of at least one miss is \(1-3p/16\).

Missing the fourth guarantees at least one miss. Thus \(\frac{1-p}{1-3p/16}=\frac47\), or \(7-7p=4-3p/4\). Solving gives \(p=12/25\). Take the nonnegative square root to get \(\theta=\cos^{-1}(2\sqrt3/5)\).`,
  },
  {
    id: 11004, number: 881, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 22 },
    topic: "Systems of Equations", difficulty: 2, methods: [],
    question: String.raw`An inertia tensor is a \(3\times3\) symmetric matrix describing the distribution of mass in a rigid body. The diagonal elements represent the moments of inertia about the \(x,y,z\) axes while the off-diagonal elements represent products of inertia. The eigenvalues are called principal moments and their associated eigenvectors give the principal axes. Now that you’ve read this TED talk, here’s an inertia tensor \(M=\begin{bmatrix}4&-1&-1\\-1&4&-1\\-1&-1&4\end{bmatrix}\). Which answer choice is not a valid associated principal moment and principal axis pair?`,
    choices: [String.raw`\(5,\langle-1,0,1\rangle\)`, String.raw`\(5,\langle-1,1,0\rangle\)`, String.raw`\(2,\langle3,3,3\rangle\)`, String.raw`\(5,\langle0,-2,2\rangle\)`, "NOTA"], answer: "E",
    solution: String.raw`For a nonzero vector \(v=(x,y,z)^T\) we need \(Mv=\lambda v\). Let \(s=x+y+z\). The first component is \(4x-y-z=5x-s\), and the other two follow the same pattern. Hence \(Mv=5v-s(1,1,1)^T\).

In A, B and D the coordinates sum to zero, so all have eigenvalue \(5\). In C the sum is \(9\), giving \(Mv=(6,6,6)^T=2v\). Every listed pair is valid, so the answer is NOTA.`,
  },
  {
    id: 11005, number: 882, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 23 },
    topic: "Differential Equations", difficulty: 3, methods: [],
    question: String.raw`Anastasia is playing with her cat Muesli when she notices that one of the cat toys begins to act like a mass-spring system with spring constant \(k=5\) and mass \(m=1\). As Muesli bats at the end, the system becomes driven by an external force. Let \(x(t)\) denote the mass’s displacement from equilibrium. The system satisfies \(mx''(t)-cx'(t)+kx(t)=0\), where \(c\) is the driving coefficient. Assume \(c=6\), \(x(0)=0\) m and \(x'(0)=1\) m/s. Find \(x(2)\). Try \(x(t)=e^{rt}\). The general solution is a linear combination of these functions for the distinct values of \(r\).`,
    choices: [String.raw`\(\frac14(e^{10}-e^2)\)`, String.raw`\(\frac14(e^5-e)\)`, String.raw`\(\frac14(e^2-e^{10})\)`, String.raw`\(\frac14(e-e^5)\)`, "NOTA"], answer: "A",
    solution: String.raw`Substituting \(e^{rt}\) into \(x''-6x'+5x=0\) gives \(e^{rt}(r^2-6r+5)=0\). The exponential never vanishes, so \((r-1)(r-5)=0\). Thus \(x(t)=Ae^t+Be^{5t}\).

The initial displacement gives \(A+B=0\) and the initial velocity gives \(A+5B=1\). Subtract to get \(4B=1\), hence \(B=1/4\) and \(A=-1/4\). At \(t=2\) the displacement is \((e^{10}-e^2)/4\).`,
  },
  {
    id: 11006, number: 883, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 24 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables"],
    question: String.raw`A lump of radioactive material generates heat as it decays. The rate of decay is directly proportional to \(N\), the number of undecayed nuclei, by a constant factor \(\lambda=0.2\). Suppose the temperature of the lump, \(T(t)\), cools toward the ambient temperature of \(25^\circ\) Celsius but is also heated at a rate equal to the magnitude of the instantaneous decay rate. Assume Newton’s law of cooling with constant \(k=0.3\). Find the rate of change of temperature at time \(t=5\), given that \(N(0)=100\) and \(T(5)=50^\circ\) Celsius.`,
    choices: [String.raw`\(-22.5-20e^{-1}\)`, String.raw`\(20e^{-1}-22.5\)`, String.raw`\(-7.5-20e^{-1}\)`, String.raw`\(20e^{-1}-7.5\)`, "NOTA"], answer: "D",
    solution: String.raw`The number of undecayed nuclei satisfies \(N'=-0.2N\). Separating variables gives \(\ln(N/100)=-0.2t\), so \(N(t)=100e^{-0.2t}\). At time \(5\) the heating rate is \(\lvert N'(5)\rvert=0.2(100e^{-1})=20e^{-1}\).

Newton’s law contributes \(-k(T-25)=-0.3(50-25)=-7.5\) at that instant. Adding the heating and cooling terms gives \(T'(5)=20e^{-1}-7.5\).`,
  },
  {
    id: 11007, number: 884, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 25 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables"],
    question: String.raw`Daniel the Doofus likes quantum mechanics a little too much. For a time-independent potential, he separates a particle’s wave function as \(\Psi(x,t)=\psi(x)\phi(t)\). The time equation is \(i\hbar\frac{\phi'(t)}{\phi(t)}=E\), where \(i^2=-1\), \(\hbar=h/(2\pi)>0\) and \(E\) is a positive constant. If \(\lvert\phi(t)\rvert=1\) and we choose the phase so that \(\phi(0)=1\), what is \(\phi(t)\)?`,
    choices: [String.raw`\(e^{\frac E{i\hbar}}\)`, String.raw`\(e^{\frac{i\hbar}{Et}}\)`, String.raw`\(e^{-\frac{iEt}\hbar}\)`, String.raw`\(e^{-\frac{i\hbar}{Et}}\)`, "NOTA"], answer: "C",
    solution: String.raw`Since \(1/i=-i\), the equation becomes \(\phi'(t)=(-iE/\hbar)\phi(t)\). A function with derivative equal to a constant times itself has the form \(\phi(t)=Ce^{-iEt/\hbar}\).

The exponential has modulus \(1\) for real \(t\), so the modulus condition gives \(\lvert C\rvert=1\). Setting \(t=0\) fixes the phase by giving \(C=1\). Thus \(\phi(t)=e^{-iEt/\hbar}\).`,
  },
  {
    id: 11008, number: 885, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 26 },
    topic: "Differential Equations", difficulty: 4, methods: [],
    question: String.raw`Liz loves lying down. She lies down on the \(x\)-axis, covering \(x\in(0,1)\), as she is one meter tall. This has the unfortunate side effect of creating an infinite potential well! The potential \(v(x)\) is zero inside the interval, and the wave function \(\psi(x)\) is zero outside it, including both endpoints. Inside, \(-\frac{\hbar^2}{2m}\psi''(x)+v(x)\psi(x)=E\psi(x)\), where \(m,\hbar>0\). If \(\psi\) must be continuous and not identically zero, which of the following is a possible energy level \(E\)?`,
    choices: [String.raw`\(\frac{\pi^2\hbar^2}m\)`, String.raw`\(\frac{2\pi^2\hbar^2}m\)`, String.raw`\(\frac{3\pi^2\hbar^2}m\)`, String.raw`\(\frac{4\pi^2\hbar^2}m\)`, "NOTA"], answer: "B",
    solution: String.raw`For the positive choices set \(k=\sqrt{2mE}/\hbar\). Inside the well the equation becomes \(\psi''+k^2\psi=0\), with solutions \(A\cos(kx)+B\sin(kx)\). Continuity at \(0\) forces \(A=0\).

We need \(B\ne0\), so vanishing at \(1\) requires \(\sin k=0\), or \(k=n\pi\) for a positive integer \(n\). Thus \(E=n^2\pi^2\hbar^2/(2m)\). The choices require \(n^2=2,4,6,8\), respectively. Only \(4\) is a square, so \(n=2\) gives choice B.`,
  },
  {
    id: 11009, number: 886, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 27 },
    topic: "Probability", difficulty: 3, methods: ["Trigonometric Substitution"],
    question: String.raw`The probability of finding a particle between \(x=a\) and \(x=b\) meters is \(\frac1A\int_a^b\lVert\Psi(x,t)\rVert^2\,dx\), where \(A=\int_{-\infty}^\infty\lVert\Psi(x,t)\rVert^2\,dx\). Given \(\Psi(x,t)=\frac{e^{-2\pi ti}}{1+x^2}\), where \(i^2=-1\), what is the probability you will find this particle within one meter of the origin?`,
    choices: [String.raw`\(\frac12+\frac1\pi\)`, String.raw`\(1+\frac2\pi\)`, String.raw`\(\frac1{4\pi}+\frac1{2\pi^2}\)`, String.raw`\(\frac1{2\pi}+\frac1{\pi^2}\)`, "NOTA"], answer: "A",
    solution: String.raw`The complex exponential has modulus one, so the integrand is \((1+x^2)^{-2}\). Set \(x=\tan u\). Then \(dx=\sec^2u\,du\) and the integrand times \(dx\) becomes \(\cos^2u\,du\), with antiderivative \(u/2+\sin(2u)/4\).

The whole line corresponds to \(-\pi/2<u<\pi/2\), giving \(A=\pi/2\). The interval \([-1,1]\) corresponds to \([-\pi/4,\pi/4]\), giving \(\pi/4+1/2\). Divide by \(A\) to obtain \(1/2+1/\pi\).`,
  },
  {
    id: 11010, number: 887, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 28 },
    topic: "Power Series", difficulty: 4, methods: ["Recursion"],
    question: String.raw`Sihwan stands at \(x=0\) and exerts a funky gravitational pull on a particle such that \(v(x)=E+\frac{\hbar^2}{2mx}\). The spatial part of the Schrödinger equation is \(-\frac{\hbar^2}{2m}\psi''(x)+v(x)\psi(x)=E\psi(x)\), where \(m,\hbar>0\). Which of the following is a valid solution \(\psi(x)\) for \(x>0\)? Try substituting \(\psi(x)=\sum_{n=1}^\infty a_nx^n\).`,
    choices: [String.raw`\(\sum_{n=1}^\infty\frac1{n!}x^n\)`, String.raw`\(\sum_{n=1}^\infty\frac1{(n!)^2}x^n\)`, String.raw`\(\sum_{n=1}^\infty\frac n{(n!)^2}x^n\)`, String.raw`\(\sum_{n=1}^\infty\frac{n^2}{(n!)^2}x^n\)`, "NOTA"], answer: "C",
    solution: String.raw`Substitute \(v(x)\) and cancel the \(E\psi\) terms. Multiplying by \(2mx/\hbar^2\) leaves \(x\psi''=\psi\). The coefficient of \(x^n\) on the left comes from differentiating \(a_{n+1}x^{n+1}\) twice, so \((n+1)n a_{n+1}=a_n\) for \(n\ge1\).

Each choice has \(a_1=1\). Iterating gives \(a_n=1/[(n-1)!n!]=n/(n!)^2\), as in C. The term ratio in magnitude is \(|x|/[n(n+1)]\to0\), so the series converges for all \(x\).`,
  },
  {
    id: 11011, number: 888, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 29 },
    topic: "Differential Equations", difficulty: 3, methods: ["Partial Fractions", "Separation of Variables"],
    question: String.raw`Suppose \(P(t)\) is the population of bunnies on an island \(t\) months from now. The population is represented by the model \(\frac{dP}{dt}=0.0004P(P-250)\). Suppose there are currently \(500\) bunnies on the island. According to the model, there exists a doomsday time \(t=T\) such that as \(t\to T^-\) the population of bunnies goes to \(+\infty\). What is \(T\), rounded to the nearest month?`,
    choices: [String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(16\)`, String.raw`\(250\)`, "NOTA"], answer: "A",
    solution: String.raw`Separate variables and multiply by \(250\) to get \(\left(\frac1{P-250}-\frac1P\right)dP=0.1\,dt\). Integrating from \(P(0)=500\) gives \(\ln((P-250)/P)=0.1t+\ln(1/2)\).

Exponentiate and solve to get \(P=250/(1-e^{0.1t}/2)\). The denominator first reaches zero when \(e^{0.1T}=2\) and is positive before then. Thus \(T=10\ln2\approx6.93\), which rounds to \(7\) months.`,
  },
  {
    id: 11012, number: 889, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Applications", questionNumber: 30 },
    topic: "Rate of Change", difficulty: 1, methods: [],
    question: String.raw`Jiggy’s done it again! And just in the nick of time, eh? If Jiggy solved questions at a rate in questions per minute equal to the frequency in cycles per unit of \(f(x)=\sin(hx)\), how long, in minutes, did it take him to finish this 30-question test? Recall that \(h>0\) and \(\hbar=\frac h{2\pi}\).`,
    choices: [String.raw`\(\frac{60\pi}\hbar\)`, String.raw`\(\frac{30}\hbar\)`, String.raw`\(30\hbar\)`, String.raw`\(60\pi\hbar\)`, "NOTA"], answer: "B",
    solution: String.raw`One complete cycle occurs when the input \(hx\) increases by \(2\pi\), so the period is \(2\pi/h\). The frequency is the reciprocal of the period, \(h/(2\pi)=\hbar\).

Jiggy solves \(\hbar\) questions each minute. Divide the total number of questions by that rate to obtain \(30/\hbar\) minutes.`,
  },
];
