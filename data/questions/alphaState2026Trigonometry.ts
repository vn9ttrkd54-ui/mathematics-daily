import type { Question } from "@/types/question";

export const alphaState2026TrigonometryQuestions: Question[] = [
  {
    id: 21261, number: 1198, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 1 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`If \(x\) is an acute angle satisfying \(\sin x=\frac35\), find \(\cos(2x)\).`,
    choices: [String.raw`\(\frac45\)`, String.raw`\(\frac7{25}\)`, String.raw`\(\frac{24}{25}\)`, String.raw`\(\frac7{24}\)`, "NOTA"], answer: "B",
    solution: String.raw`The double-angle formula gives \(\cos(2x)=\cos^2x-\sin^2x\). Replace \(\cos^2x\) by \(1-\sin^2x\) to get \(\cos(2x)=1-2\sin^2x\). Substituting the given sine and squaring the fraction yields \(1-2(3/5)^2=1-18/25=7/25\).`,
  },
  {
    id: 21262, number: 1199, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 2 },
    topic: "Trigonometry", difficulty: 1, methods: ["Law of Cosines"],
    question: String.raw`Consider triangle \(ABC\) with \(\angle A=120^\circ\), \(AB=3\), and \(AC=5\). Find the length of \(BC\).`,
    choices: [String.raw`\(7\)`, String.raw`\(3\sqrt3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "A",
    solution: String.raw`The two given sides meet at \(A\), so the law of cosines gives \(BC^2=AB^2+AC^2-2(AB)(AC)\cos A\). Since \(\cos120^\circ=-1/2\), this becomes \(BC^2=3^2+5^2-2(3)(5)(-1/2)=9+25+15=49\). Taking the positive square root gives \(BC=7\).`,
  },
  {
    id: 21263, number: 1200, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 3 },
    topic: "Trigonometry", difficulty: 3, methods: ["Roots of Unity"],
    question: String.raw`Compute \(\cos\left(\frac{2\pi}7\right)+\cos\left(\frac{4\pi}7\right)+\cos\left(\frac{6\pi}7\right)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(-\frac18\)`, String.raw`\(\frac14\)`, "NOTA"], answer: "E",
    solution: String.raw`Set \(\omega=e^{2\pi i/7}\). Since \(\omega^7=1\) and \(\omega\ne1\), the geometric sum \(1+\omega+\cdots+\omega^6=(1-\omega^7)/(1-\omega)\) equals zero.

Take real parts and pair the powers \(k\) and \(7-k\). Their cosines agree because \(\cos(2\pi-u)=\cos u\). Thus \(1+2S=0\), where \(S\) is the requested sum of three cosines. We get \(S=-1/2\), which is NOTA.`,
  },
  {
    id: 21264, number: 1201, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 4 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`Which of the following is equivalent to \(\cos(3x)\) for all values of \(x\)?`,
    choices: [String.raw`\(3\cos x\)`, String.raw`\(\cos x(\cos(2x)-1)\)`, String.raw`\(\cos x(1-4\sin^2x)\)`, String.raw`\(\cos x(2\cos(2x)+1)\)`, "NOTA"], answer: "C",
    solution: String.raw`Expand \(\cos(3x)=\cos(x+2x)=\cos x\cos(2x)-\sin x\sin(2x)\). Substitute \(\cos(2x)=1-2\sin^2x\) and \(\sin(2x)=2\sin x\cos x\). The result is \(\cos x(1-2\sin^2x)-2\sin^2x\cos x\). Factoring out \(\cos x\) gives \(\cos x(1-4\sin^2x)\).`,
  },
  {
    id: 21265, number: 1202, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 1, methods: ["Substitution", "Trigonometric Identities"],
    question: String.raw`Which of the following is a solution to the equation \(4x^3-3x-\frac12=0\)?`,
    choices: [String.raw`\(\cos\left(\frac\pi9\right)\)`, String.raw`\(\cos\left(\frac{2\pi}9\right)\)`, String.raw`\(\cos\left(\frac{4\pi}9\right)\)`, String.raw`\(\cos\left(\frac{8\pi}9\right)\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(x=\cos\theta\). The triple-angle identity gives \(4\cos^3\theta-3\cos\theta=\cos(3\theta)\), so the equation requires \(\cos(3\theta)=1/2\).

For \(\theta=\pi/9\), we have \(3\theta=\pi/3\), whose cosine is \(1/2\). The other choices give tripled angles \(2\pi/3,4\pi/3,8\pi/3\), all with cosine \(-1/2\). Thus only the first listed value works.`,
  },
  {
    id: 21266, number: 1203, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 6 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`In triangle \(ABC\), \(\tan A=1\) and \(\tan B=2\). Find \(\tan C\).`,
    choices: [String.raw`\(-3\)`, String.raw`\(3\)`, String.raw`\(-\frac13\)`, String.raw`\(\frac13\)`, "NOTA"], answer: "B",
    solution: String.raw`Apply the tangent addition formula to get \(\tan(A+B)=\frac{\tan A+\tan B}{1-\tan A\tan B}=\frac{1+2}{1-2}=-3\). The angles of a triangle sum to \(\pi\), so \(C=\pi-(A+B)\). Supplementary angles have opposite tangents, giving \(\tan C=-\tan(A+B)=3\).`,
  },
  {
    id: 21267, number: 1204, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 7 },
    topic: "Trigonometry", difficulty: 1, methods: ["Inverse Functions"],
    question: String.raw`Find \(\arcsin(0)\).`,
    choices: [String.raw`\(\pi\)`, String.raw`\(0\)`, String.raw`\(\frac\pi2\)`, String.raw`\(-\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`The inverse sine returns the unique angle in \([-\pi/2,\pi/2]\) whose sine equals the input. We have \(\sin0=0\), and zero lies in this interval. Although \(\pi\) and \(-\pi\) also have sine zero, both lie outside the principal range. Thus \(\arcsin(0)=0\).`,
  },
  {
    id: 21268, number: 1205, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 8 },
    topic: "Trigonometry", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`Find \(\sin(12345^\circ)\).`,
    choices: [String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(-\frac{\sqrt2}2\)`, String.raw`\(\frac{\sqrt6+\sqrt2}4\)`, String.raw`\(\frac{\sqrt6-\sqrt2}4\)`, "NOTA"], answer: "C",
    solution: String.raw`Sine has period \(360^\circ\), and \(12345-34(360)=105\). Hence \(\sin(12345^\circ)=\sin(105^\circ)\).

Write \(105^\circ=60^\circ+45^\circ\) and apply the sine addition formula. This gives \(\sin60^\circ\cos45^\circ+\cos60^\circ\sin45^\circ=\frac{\sqrt3}2\frac{\sqrt2}2+\frac12\frac{\sqrt2}2=\frac{\sqrt6+\sqrt2}4\).`,
  },
  {
    id: 21269, number: 1206, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 9 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Given \(0<\alpha<\pi\) and \(\cos(\alpha/2)=\frac{\sqrt5}5\), compute \(\sin\left(\alpha-\frac\pi4\right)\).`,
    choices: [String.raw`\(\frac{\sqrt2}{10}\)`, String.raw`\(\frac{\sqrt2}5\)`, String.raw`\(\frac{3\sqrt2}{10}\)`, String.raw`\(\frac{7\sqrt2}{10}\)`, "NOTA"], answer: "D",
    solution: String.raw`The double-angle formula gives \(\cos\alpha=2\cos^2(\alpha/2)-1=2/5-1=-3/5\). Since \(0<\alpha<\pi\), the sine is positive, so \(\sin\alpha=\sqrt{1-9/25}=4/5\).

Using the subtraction formula gives \(\sin(\alpha-\pi/4)=\frac{\sqrt2}2(\sin\alpha-\cos\alpha)=\frac{\sqrt2}2(4/5+3/5)=7\sqrt2/10\).`,
  },
  {
    id: 21270, number: 1207, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 10 },
    topic: "Trigonometry", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`For reals \(x,y\) satisfying \(\tan(x+y)=2\) and \(\tan(x+2y)=3\), the value of \(\lvert\tan x\rvert\) can be written in simplest form as \(\frac mn\) for positive integers \(m,n\). Find \(m+n\).`,
    choices: [String.raw`\(4\)`, String.raw`\(19\)`, String.raw`\(22\)`, String.raw`\(28\)`, "NOTA"], answer: "C",
    solution: String.raw`The difference of the given angles is \(y\). The tangent subtraction formula gives \(\tan y=\frac{3-2}{1+3\cdot2}=1/7\).

Now \(x=(x+y)-y\). Apply the same formula again to get \(\tan x=\frac{2-1/7}{1+2/7}=\frac{13/7}{9/7}=\frac{13}9\). This fraction is positive and reduced, so \(m+n=13+9=22\).`,
  },
  {
    id: 21271, number: 1208, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 11 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Compute the sum of the solutions to the equation \(\sin^3x+\cos^3x=\frac12(\sin x+\cos x)\) in \([0,2\pi)\).`,
    choices: [String.raw`\(\frac{3\pi}2\)`, String.raw`\(\frac{5\pi}2\)`, String.raw`\(3\pi\)`, String.raw`\(4\pi\)`, "NOTA"], answer: "D",
    solution: String.raw`Write \(s=\sin x\) and \(c=\cos x\). Factoring the sum of cubes gives \(s^3+c^3=(s+c)(s^2-sc+c^2)=(s+c)(1-sc)\). Subtract the right side to get \((s+c)(1/2-sc)=0\).

If \(s+c=0\), the solutions are \(3\pi/4\) and \(7\pi/4\). If \(2sc=1\), then \(\sin(2x)=1\), giving \(\pi/4\) and \(5\pi/4\). The four distinct angles sum to \((3+7+1+5)\pi/4=4\pi\).`,
  },
  {
    id: 21272, number: 1209, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 12 },
    topic: "Optimization", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`For real numbers \(x,y\) satisfying \(\sin x+\cos y=1\), find the maximum value of \(\cos x+\sin y\).`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(\sqrt2\)`, String.raw`\(\sqrt3\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(t=\cos x+\sin y\). Adding the squares of the two expressions gives \(1+t^2=(\sin x+\cos y)^2+(\cos x+\sin y)^2=2+2\sin(x+y)\le4\). Hence \(t^2\le3\) and \(t\le\sqrt3\).

To attain this bound, set \(x=\pi/6\) and \(y=\pi/3\). Then \(\sin x+\cos y=1/2+1/2=1\) and \(\cos x+\sin y=\sqrt3/2+\sqrt3/2=\sqrt3\).`,
  },
  {
    id: 21273, number: 1210, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 13 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Consider triangle \(ABC\). Denote the sides opposite to \(\angle A,\angle B,\angle C\) as \(a,b,c\) respectively. If \(\angle C=\frac{2\pi}3\) and \(\frac{\cos A}{1+\sin A}=\frac{\sin(2B)}{1+\cos(2B)}\), what is \(\angle B\)?`,
    choices: [String.raw`\(\frac\pi6\)`, String.raw`\(\frac\pi4\)`, String.raw`\(\frac\pi{12}\)`, String.raw`\(\frac\pi8\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(A+B=\pi/3\), both angles are acute. Double-angle identities turn the right side into \(\frac{2\sin B\cos B}{2\cos^2 B}=\tan B\). Cross-multiplying gives \(\cos A\cos B=\sin B+\sin A\sin B\).

Rearranging yields \(\sin B=\cos A\cos B-\sin A\sin B=\cos(A+B)=1/2\). The only solution with \(0<B<\pi/3\) is \(B=\pi/6\).`,
  },
  {
    id: 21274, number: 1211, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 14 },
    topic: "Polar", difficulty: 1, methods: [],
    question: String.raw`Express the polar coordinates \((10,\frac\pi2)\) in rectangular form.`,
    choices: [String.raw`\((0,5)\)`, String.raw`\((5,0)\)`, String.raw`\((5\sqrt2,5\sqrt2)\)`, String.raw`\((-5,0)\)`, "NOTA"], answer: "E",
    solution: String.raw`For polar coordinates \((r,\theta)\), the rectangular coordinates are \(x=r\cos\theta\) and \(y=r\sin\theta\). Here \(\cos(\pi/2)=0\) and \(\sin(\pi/2)=1\), so the point is \((10\cdot0,10\cdot1)=(0,10)\). This lies on the positive \(y\)-axis ten units above the origin. None of A through D matches, so choose NOTA.`,
  },
  {
    id: 21275, number: 1212, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 15 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`In triangle \(ABC\), if \(\sin\left(B+\frac C2\right)=\frac45\), the value of \(\cos(A-B)\) can be written in simplest form as \(\frac mn\) for positive integers \(m,n\). Find \(m+n\).`,
    choices: [String.raw`\(25\)`, String.raw`\(32\)`, String.raw`\(49\)`, String.raw`\(54\)`, "NOTA"], answer: "B",
    solution: String.raw`Using \(C=\pi-A-B\) gives \(B+C/2=\pi/2-(A-B)/2\). Since \(\sin(\pi/2-u)=\cos u\), the condition becomes \(\cos((A-B)/2)=4/5\).

Now apply the double-angle identity to obtain \(\cos(A-B)=2\cos^2((A-B)/2)-1=2(4/5)^2-1=7/25\). The fraction is reduced, so \(m+n=7+25=32\).`,
  },
  {
    id: 21276, number: 1213, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 16 },
    topic: "Trigonometry", difficulty: 3, methods: ["Sum-to-Product Identity"],
    question: String.raw`Compute \((2\sin(20^\circ)+\cos(10^\circ)+\tan(20^\circ)\sin(10^\circ))^2\).`,
    choices: [String.raw`\(3\)`, String.raw`\(6\)`, String.raw`\(12\)`, String.raw`\(4\)`, "NOTA"], answer: "A",
    solution: String.raw`Write the expression inside the square over the common denominator \(\cos20^\circ\). Its numerator is \(2\sin20^\circ\cos20^\circ+\cos10^\circ\cos20^\circ+\sin20^\circ\sin10^\circ\).

The first term equals \(\sin40^\circ\), and the last two sum to \(\cos(20^\circ-10^\circ)=\sin80^\circ\). By sum-to-product, \(\sin40^\circ+\sin80^\circ=2\sin60^\circ\cos20^\circ\). Canceling the denominator leaves \(2\sin60^\circ=\sqrt3\), whose square is \(3\).`,
  },
  {
    id: 21277, number: 1214, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 17 },
    topic: "Trigonometry", difficulty: 3, methods: ["Sum-to-Product Identity"],
    question: String.raw`In triangle \(ABC\), \(\cos C=\frac12(\sin A+\cos A)=\frac12(\sin B+\cos B)\). The value of \(\cos^2 C\) can be written as \(\frac pq\) with \(\gcd(p,q)=1\) and \(p,q\) positive integers. What is \(p+q\)?`,
    choices: [String.raw`\(19\)`, String.raw`\(21\)`, String.raw`\(23\)`, String.raw`\(25\)`, "NOTA"], answer: "C",
    solution: String.raw`Subtracting the two equal sums and applying sum-to-product gives \(2\sin((A-B)/2)[\cos((A+B)/2)-\sin((A+B)/2)]=0\). Thus either \(A=B\) or \(A+B=\pi/2\). The second case would give \(\cos C=0\) with both \(A,B\) acute, contradicting \(\sin A+\cos A>0\).

Hence \(A=B=\pi/2-C/2\), so \(2\cos C=\cos(C/2)+\sin(C/2)\). Squaring gives \(4(1-\sin^2 C)=1+\sin C\). Divide by \(1+\sin C>0\) to get \(4(1-\sin C)=1\). Thus \(\sin C=3/4\), \(\cos^2 C=7/16\), and \(p+q=23\).`,
  },
  {
    id: 21278, number: 1215, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 18 },
    topic: "Trigonometry", difficulty: 3, methods: ["Sum-to-Product Identity"],
    question: String.raw`Find the value of \(\left(1+\cos\frac\pi5\right)\left(1+\cos\frac{3\pi}5\right)\).`,
    choices: [String.raw`\(1+\frac{\sqrt5}5\)`, String.raw`\(\frac54\)`, String.raw`\(1+\frac{2\sqrt5}5\)`, String.raw`\(1+\frac{\sqrt3}3\)`, "NOTA"], answer: "B",
    solution: String.raw`Put \(t=\pi/5\). We have \(\cos3t=-\cos2t\) and \(\cos t+\cos3t=2\cos2t\cos t\). Thus expanding the product gives \(1+2\cos2t\cos t-\cos t\cos2t=1+\cos t\cos2t\).

Two applications of the double-angle formula give \(4\sin t\cos t\cos2t=\sin4t\). Since \(4t=\pi-t\), \(\sin4t=\sin t\ne0\). Therefore \(\cos t\cos2t=1/4\) and the answer is \(5/4\).`,
  },
  {
    id: 21279, number: 1216, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 19 },
    topic: "Trigonometry", difficulty: 3, methods: ["Double-Angle Identity", "Symmetry"],
    question: String.raw`Compute the value of \(\prod_{i=1}^{10}\cos\left(\frac{i\pi}{11}\right)\).`,
    choices: [String.raw`\(-\frac14\)`, String.raw`\(-\frac1{64}\)`, String.raw`\(-\frac1{256}\)`, String.raw`\(-\frac1{1024}\)`, "NOTA"], answer: "D",
    solution: String.raw`Write \(t=\pi/11\) and \(S=\prod_{k=1}^5\cos(kt)\). Since \(\cos((11-k)t)=-\cos(kt)\), pairing the ten factors gives \((-1)^5 S^2=-S^2\).

Let \(T=\prod_{k=1}^5\sin(kt)>0\). By the double-angle identity, \(32ST=\prod_{k=1}^5\sin(2kt)\). The indices \(2,4,6,8,10\) give the same sines as \(2,4,5,3,1\), respectively, since \(\sin(\pi-u)=\sin u\). Thus \(32ST=T\) and \(S=1/32\). The product is \(-1/1024\).`,
  },
  {
    id: 21280, number: 1217, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 2, methods: ["Law of Sines", "Double-Angle Identity"],
    question: String.raw`In triangle \(ABC\) with \(AB=4\), \(AC=5\), \(BC=6\), compute \(\frac{\cos\left(\frac{A-B+C}2\right)}{\sin(C/2)\cos(C/2)}\).`,
    choices: [String.raw`\(\frac52\)`, String.raw`\(\frac53\)`, String.raw`\(\frac56\)`, String.raw`\(\frac{10}3\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(A+B+C=\pi\), the numerator equals \(\cos((\pi-2B)/2)=\cos(\pi/2-B)=\sin B\). By the double-angle identity, the denominator is \(\frac12\sin C\).

The quotient becomes \(2\sin B/\sin C\). The sides opposite \(B\) and \(C\) are \(AC=5\) and \(AB=4\), respectively. By the law of sines the quotient is \(2(5/4)=5/2\).`,
  },
  {
    id: 21281, number: 1218, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 21 },
    topic: "Optimization", difficulty: 4, methods: ["Law of Cosines", "AM-GM"],
    question: String.raw`Consider triangle \(ABC\). Denote the sides opposite to \(\angle A,\angle B,\angle C\) as \(a,b,c\) respectively. Given that the perpendicular distance from \(A\) to the line \(BC\) is \(\frac a3\), the value of \(\frac{(b+c)^2}{bc}\) has maximum value \(M\) and minimum value \(N\). Compute \(M(M-N)\).`,
    choices: [String.raw`\(3\)`, String.raw`\(7\)`, String.raw`\(9\)`, String.raw`\(17\)`, "NOTA"], answer: "C",
    solution: String.raw`Twice the area is \(bc\sin A=a^2/3\). By the law of cosines, \(a^2=b^2+c^2-2bc\cos A\), so \(\frac{(b+c)^2}{bc}=2+\frac bc+\frac cb=2+3\sin A+2\cos A\).

By AM-GM, the expression is at least \(4\), attained when \(b=c\) by placing \(A\) above the midpoint of \(BC\) at the given height. By Cauchy–Schwarz the expression is at most \(2+\sqrt{13}\), with equality at \((\sin A,\cos A)=(3,2)/\sqrt{13}\).

To realize that angle, take \(b/c=(\sqrt{13}+3)/2\), so \(b/c+c/b=\sqrt{13}\). The law of cosines then gives \(a^2=3bc\sin A\), as required. Thus \(M(M-N)=(2+\sqrt{13})(\sqrt{13}-2)=9\).`,
  },
  {
    id: 21282, number: 1219, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 22 },
    topic: "Trigonometry", difficulty: 2, methods: ["Telescoping"],
    question: String.raw`Given \(x=\frac\pi{24}\), compute the value of \(\sin x\sum_{k=1}^4\frac1{\cos(kx)\cos((k-1)x)}\).`,
    choices: [String.raw`\(\frac{\sqrt3}9\)`, String.raw`\(\frac{\sqrt3}6\)`, String.raw`\(\frac{\sqrt3}3\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "C",
    solution: String.raw`The sine subtraction identity gives \(\sin x=\sin(kx)\cos((k-1)x)-\cos(kx)\sin((k-1)x)\). Divide by \(\cos(kx)\cos((k-1)x)\) to convert each term into \(\tan(kx)-\tan((k-1)x)\).

Summing from \(k=1\) through \(4\) cancels the intermediate tangents. The result is \(\tan(4x)-\tan0=\tan(\pi/6)=\sqrt3/3\).`,
  },
  {
    id: 21283, number: 1220, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 23 },
    topic: "Trigonometry", difficulty: 1, methods: ["Double-Angle Identity"],
    question: String.raw`Determine the value of \(\cos^2\left(\frac\pi{12}\right)-\cos^2\left(\frac{5\pi}{12}\right)\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac{\sqrt3}3\)`, String.raw`\(\frac{\sqrt2}2\)`, String.raw`\(\frac{\sqrt3}2\)`, "NOTA"], answer: "D",
    solution: String.raw`The two angles add to \(\pi/2\), so \(\cos(5\pi/12)=\sin(\pi/12)\). Substituting gives \(\cos^2(\pi/12)-\sin^2(\pi/12)\). This is the double-angle identity \(\cos^2u-\sin^2u=\cos(2u)\) with \(u=\pi/12\). Thus the value is \(\cos(\pi/6)=\sqrt3/2\).`,
  },
  {
    id: 21284, number: 1221, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 24 },
    topic: "Trigonometry", difficulty: 4, methods: ["Tangency", "Double-Angle Identity"],
    question: String.raw`Consider isosceles triangle \(ABC\) satisfying \(AB=AC\). Its orthocenter lies on the incircle of \(\triangle ABC\). Compute \(\sec(\angle BAC)\).`,
    choices: [String.raw`\(\frac32\)`, String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(9\)`, "NOTA"], answer: "D",
    solution: String.raw`Scale so \(AB=AC=1\). Let \(D\) be the midpoint of \(BC\), \(K\) the orthocenter, and \(\angle BAC=2\theta\). The symmetry axis \(AD\) contains \(K\) and the incenter. The incircle touches \(BC\) at \(D\) and \(AB\) at \(E\). Thus \(AD=\cos\theta\), \(BD=BE=\sin\theta\), and \(AE=1-\sin\theta\).

The orthocenter lies inside the triangle, since an obtuse triangle has an exterior orthocenter and a right triangle has it at a vertex. Thus \(K\) is the other intersection of the incircle with \(AD\). Extend \(BK\) to meet \(AC\) at \(H\). Since \(BH\perp AC\), \(AK\cos\theta=AH=AB\cos(2\theta)\).

The tangent-secant theorem gives \((1-\sin\theta)^2=AE^2=AK\cdot AD=\cos(2\theta)=1-2\sin^2\theta\). Simplifying yields \(\sin\theta(3\sin\theta-2)=0\). Hence \(\sin\theta=2/3\) and \(\cos(2\theta)=1/9\), giving \(\sec(\angle BAC)=9\).`,
  },
  {
    id: 21285, number: 1222, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 25 },
    topic: "Trigonometry", difficulty: 4, methods: ["Law of Cosines"],
    question: String.raw`For positive reals \(x,y,z\), suppose \(x^2+y^2=x^2+z^2+\sqrt3 xz=y^2+z^2+yz=16\). Compute \(2xy+xz+\sqrt3 yz\).`,
    choices: [String.raw`\(4\sqrt3\)`, String.raw`\(8\sqrt3\)`, String.raw`\(12\sqrt3\)`, String.raw`\(16\sqrt3\)`, "NOTA"], answer: "D",
    solution: String.raw`Draw rays \(PA,PB,PC\) in that order with successive angles \(90^\circ,120^\circ,150^\circ\), which total \(360^\circ\). Set \(PA=x,PB=y,PC=z\). By the law of cosines, \(AB^2=x^2+y^2\), \(BC^2=y^2+z^2+yz\), and \(CA^2=x^2+z^2+\sqrt3 xz\). All three are \(16\), so \(ABC\) is equilateral with side \(4\).

Each angle at \(P\) is less than \(180^\circ\), placing \(P\) inside the triangle. Sum the areas of the three small triangles using \(\frac12uv\sin\theta\). Four times the total is \(2xy+\sqrt3 yz+xz\). The equilateral triangle has area \(\frac{\sqrt3}4(4^2)=4\sqrt3\), so the answer is \(16\sqrt3\).`,
  },
  {
    id: 21286, number: 1223, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 26 },
    topic: "Trigonometry", difficulty: 3, methods: ["Law of Sines", "Law of Cosines"],
    question: String.raw`In acute triangle \(ABC\), denote the sides opposite to \(\angle A,\angle B,\angle C\) as \(a,b,c\). If \(\frac ba+\frac ab=6\cos C\), compute \(\frac{\tan C}{\tan A}+\frac{\tan C}{\tan B}\).`,
    choices: [String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(\frac92\)`, String.raw`\(6\)`, "NOTA"], answer: "B",
    solution: String.raw`By the law of cosines, \(a^2+b^2=6ab\cos C=3(a^2+b^2-c^2)\). Hence \(2(a^2+b^2)=3c^2\) and \(a^2+b^2-c^2=c^2/2\).

The requested sum is \(\tan C(\cot A+\cot B)=\tan C\frac{\sin(A+B)}{\sin A\sin B}=\frac{\sin^2 C}{\sin A\sin B\cos C}\). By the law of sines, this is \(\frac{c^2}{ab\cos C}\). Substituting \(2ab\cos C=a^2+b^2-c^2=c^2/2\) gives \(4\).`,
  },
  {
    id: 21287, number: 1224, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 27 },
    topic: "Trigonometry", difficulty: 4, methods: ["Quadratic Formula"],
    question: String.raw`In rhombus \(ABCD\), \(\angle A>90^\circ\), \(AB=10\), and \(M\) is the midpoint of \(AD\). Select point \(N\) on side \(CD\) such that \(MN\perp CD\). Given \(\angle MNB=60^\circ\), find \(\cos\angle ABC\). The answer is expressed in simplest form as \(\frac{p\sqrt q-r}{s}\) for positive integers \(p,q,r,s\) with \(q\) squarefree. Compute \(p+q+r+s\).`,
    choices: [String.raw`\(17\)`, String.raw`\(20\)`, String.raw`\(24\)`, String.raw`\(28\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(\theta=\angle ABC=\angle ADC\) be acute. Put \(D=(0,0)\) and \(C=(10,0)\) with \(A\) above \(CD\). Then \(A=(10\cos\theta,10\sin\theta)\) and \(B=(10+10\cos\theta,10\sin\theta)\). The midpoint \(M\) has horizontal coordinate \(5\cos\theta\), so its foot is \(N=(5\cos\theta,0)\).

From the vertical ray \(NM\), the tangent of \(\angle MNB\) is horizontal displacement divided by vertical displacement. Thus \(\sqrt3=(10+5\cos\theta)/(10\sin\theta)\). Put \(u=\cos\theta\). Squaring gives \(12(1-u^2)=(2+u)^2\), or \(13u^2+4u-8=0\).

The positive root is \((-4+\sqrt{432})/26=(6\sqrt3-2)/13\). Thus \(p+q+r+s=6+3+2+13=24\).`,
  },
  {
    id: 21288, number: 1225, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 28 },
    topic: "Trigonometry", difficulty: 3, methods: ["Half-Angle Identity"],
    question: String.raw`Let \(0<x<\frac\pi4\) satisfy \(\sin^4x+\cos^4x=\frac{17}{18}\). The value of \(\sin x\) is expressed in simplest form as \(\frac{p\sqrt q-\sqrt r}{s}\) for positive integers \(p,q,r,s\) with \(q,r\) squarefree. Compute \(p+q+r+s\).`,
    choices: [String.raw`\(17\)`, String.raw`\(18\)`, String.raw`\(19\)`, String.raw`\(23\)`, "NOTA"], answer: "A",
    solution: String.raw`Expand \((\sin^2x+\cos^2x)^2\) to obtain \(\sin^4x+\cos^4x=1-2\sin^2x\cos^2x=1-\frac12\sin^2(2x)\). Thus \(\sin^2(2x)=1/9\). Since \(2x\) is acute, \(\cos(2x)=\sqrt{1-1/9}=2\sqrt2/3\).

The half-angle identity now gives \(\sin x=\sqrt{\frac{3-2\sqrt2}6}=\frac{\sqrt2-1}{\sqrt6}\) because \((\sqrt2-1)^2=3-2\sqrt2\). Rationalizing gives \((2\sqrt3-\sqrt6)/6\). Thus \(p+q+r+s=2+3+6+6=17\).`,
  },
  {
    id: 21289, number: 1226, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 29 },
    topic: "Trigonometry", difficulty: 3, methods: ["Substitution", "Trigonometric Identities"],
    question: String.raw`Compute the product of the distinct real roots of \(\sqrt{1-x^2}=4x^3-3x\).`,
    choices: [String.raw`\(\frac{\sqrt2}8\)`, String.raw`\(\frac18\)`, String.raw`\(\frac{\sqrt2}4\)`, String.raw`\(\frac14\)`, "NOTA"], answer: "D",
    solution: String.raw`The radical requires \(-1\le x\le1\), so let \(x=\cos u\) for \(0\le u\le\pi\). Then \(\sqrt{1-x^2}=\sin u\) because sine is nonnegative here. The triple-angle identity gives \(\cos3u=\sin u=\cos(\pi/2-u)\).

Thus \(3u=\pm(\pi/2-u)+2k\pi\) for integer \(k\). The plus sign gives \(u=\pi/8+k\pi/2\), yielding \(\pi/8,5\pi/8\). The minus sign gives \(u=-\pi/4+k\pi\), yielding \(3\pi/4\).

Since \(\cos(5\pi/8)=-\sin(\pi/8)\) and \(\cos(3\pi/4)=-\sqrt2/2\), the product is \(\frac{\sqrt2}2\cos(\pi/8)\sin(\pi/8)=\frac{\sqrt2}4\sin(\pi/4)=1/4\).`,
  },
  {
    id: 21290, number: 1227, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Trigonometry", questionNumber: 30 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Compute \(\sin\left(\frac{2026\pi}6\right)\).`,
    choices: [String.raw`\(-\frac{\sqrt3}2\)`, String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(\frac12\)`, String.raw`\(-\frac12\)`, "NOTA"], answer: "A",
    solution: String.raw`Sine has period \(2\pi=12\pi/6\). Since \(2026=168\cdot12+10\), subtracting \(168\) full periods reduces the angle to \(10\pi/6=5\pi/3\). This angle is in Quadrant IV with reference angle \(\pi/3\), so its sine is \(-\sin(\pi/3)=-\sqrt3/2\).`,
  },
];
