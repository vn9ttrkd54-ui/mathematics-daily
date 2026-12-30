import type { Question } from "@/types/question";

export const muAHSPB2022Questions: Question[] = [
  {
    id: 10922, number: 799, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 1 },
    topic: "Limits", difficulty: 1, methods: ["Rationalization"],
    question: String.raw`Evaluate \(\lim_{x\to0^+}\left(\frac{1}{\sqrt{4-x^2}-2}\right)\).`,
    choices: [String.raw`\(\infty\)`, String.raw`\(0\)`, String.raw`\(-\frac14\)`, String.raw`\(-\infty\)`, "NOTA"], answer: "D",
    solution: String.raw`For small positive \(x\), the square root is slightly less than \(2\). The sign of this difference determines which way the reciprocal grows.

Multiply the numerator and denominator by \(\sqrt{4-x^2}+2\). The denominator becomes \((4-x^2)-4=-x^2\), while the numerator tends to \(4\). Dividing a quantity approaching \(4\) by a negative quantity approaching zero gives a limit of \(-\infty\).`,
  },
  {
    id: 10923, number: 800, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 2 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Derivative of Inverse Functions"],
    question: String.raw`Let \(h(x)=g^{-1}(x)\) and \(g(x)=2x^3+4x^2+2x+5\), where \(g\) is restricted to the domain \((-\infty,-1]\). Compute the value of \(h'(1)\).`,
    choices: [String.raw`\(\frac1{34}\)`, String.raw`\(\frac1{18}\)`, String.raw`\(\frac1{10}\)`, String.raw`\(-\frac12\)`, "NOTA"], answer: "C",
    solution: String.raw`Find the value of \(x\) where \(g(x)=1\). Subtracting \(1\) and grouping terms gives \(x^2(2x+4)+(2x+4)=0\), or \((x^2+1)(2x+4)=0\). The only real solution is \(x=-2\), so \(h(1)=-2\).

On the specified branch, \(g'(x)=2(3x+1)(x+1)\) is positive for \(x<-1\), so \(g\) is one-to-one there. Differentiating \(h(g(x))=x\) gives \(h'(g(x))g'(x)=1\). Since \(g'(-2)=24-16+2=10\), the inverse slope is \(h'(1)=1/10\).`,
  },
  {
    id: 10924, number: 801, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 3 },
    topic: "Differentiability", difficulty: 1, methods: [],
    question: String.raw`Which of the following is/are continuous and differentiable at \(x=0\)?

I. \(f(x)=\frac{1}{x^2-x}\)

II. \(f(x)=\ln(x^2)\)

III. \(f(x)=\sqrt{x}\)

IV. \(f(x)=\tan(x)\)`,
    choices: ["III and II", "I and II", "I, III, and IV", "IV only", "NOTA"], answer: "D",
    solution: String.raw`I and II are undefined at \(0\). The first would require division by zero and the second would require \(\ln 0\). Neither can be continuous there.

III is continuous from the right at \(0\), but its right-hand difference quotient is \(\sqrt h/h=1/\sqrt h\) for \(h>0\). This tends to infinity, so there is no finite derivative.

IV is continuous near \(0\) because \(\cos 0=1\). Its derivative there is \(\sec^2 0=1\). Only IV satisfies both conditions.`,
  },
  {
    id: 10925, number: 802, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 4 },
    topic: "Implicit Differentiation", difficulty: 2, methods: ["Product Rule"],
    question: String.raw`Evaluate \(\frac{dy}{dx}\) for \(y^2x^4-x^2y=4y+24\) at the point \((2,-1)\).`,
    choices: [String.raw`\(\frac9{10}\)`, String.raw`\(\frac32\)`, String.raw`\(-\frac7{10}\)`, String.raw`\(\frac76\)`, "NOTA"], answer: "A",
    solution: String.raw`Rewrite the equation as \(y^2x^4=y(4+x^2)+24\). Both sides equal \(16\) at \((2,-1)\). Differentiate both products, remembering that \(y\) depends on \(x\). This gives \(2yx^4y'+4y^2x^3=(4+x^2)y'+2xy\).

At the given point the equation becomes \(-32y'+32=8y'-4\). Bringing the derivative terms to the right gives \(36=40y'\), so the slope is \(36/40=9/10\).`,
  },
  {
    id: 10926, number: 803, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 5 },
    topic: "Parametric", difficulty: 2, methods: ["Distance Formula"],
    question: String.raw`At \(t=0\), a particle begins to move from the origin according to the velocity vector \(\vec v(t)=\langle4t-5,6t^2-14t\rangle\). Find the distance that the particle is away from the origin at \(t=3\).`,
    choices: [String.raw`\(\frac{9\sqrt{26}}{2}\)`, String.raw`\(3\sqrt{37}\)`, String.raw`\(3\sqrt{10}\)`, String.raw`\(2\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`Integrate the velocity one coordinate at a time. The position has components \(x(t)=2t^2-5t+C_1\) and \(y(t)=2t^3-7t^2+C_2\). From the given information, \(C_1=C_2=0\) since the initial position is the origin.

At \(t=3\) the coordinates are \(18-15=3\) and \(54-63=-9\). We want the straight-line distance back to \((0,0)\). It is \(\sqrt{3^2+(-9)^2}=\sqrt{90}=3\sqrt{10}\).`,
  },
  {
    id: 10927, number: 804, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 6 },
    topic: "Riemann Sums", difficulty: 1, methods: [],
    question: String.raw`Use the Trapezoidal Rule to approximate \(\int_0^6(x^2-3x+3)\,dx\) with \(n=3\).`,
    choices: [String.raw`\(36\)`, String.raw`\(40\)`, String.raw`\(80\)`, String.raw`\(120\)`, "NOTA"], answer: "B",
    solution: String.raw`The width of each strip is \(\Delta x=(6-0)/3=2\). For \(f(x)=x^2-3x+3\), the heights at \(0,2,4,6\) are \(3,1,7,21\) respectively.

Each trapezoid has area equal to its width times the average of its two endpoint heights. Since the width is \(2\), these three areas are \(3+1=4\), \(1+7=8\), and \(7+21=28\). Their sum gives the approximation \(4+8+28=40\).`,
  },
  {
    id: 10928, number: 805, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 7 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to\infty}\left(\frac{\sqrt{18x^8-32x^6}}{3x^4-4x^3-2x-1}\right)\).`,
    choices: [String.raw`\(\sqrt2\)`, String.raw`\(\frac{4\sqrt2}{3}\)`, String.raw`\(6\)`, String.raw`\(0\)`, "NOTA"], answer: "A",
    solution: String.raw`Observe the highest-order terms. Factoring \(x^8\) from under the radical produces \(x^4\sqrt{18-32/x^2}\) because \(\sqrt{x^8}=x^4\).

Divide both numerator and denominator by \(x^4\). The numerator tends to \(\sqrt{18}\), while the denominator \(3-4/x-2/x^3-1/x^4\) tends to \(3\). Their ratio tends to \(\sqrt{18}/3=\sqrt2\).`,
  },
  {
    id: 10929, number: 806, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 8 },
    topic: "Applications of Integration", difficulty: 3, methods: ["Cross Sections"],
    question: String.raw`The base of a solid is the region bounded by the graphs \(4x+2y=12\) and \(x^2=y+9\). Cross sections perpendicular to the \(x\)-axis are equilateral triangles with one side spanning the base. Find the volume of the solid.`,
    choices: [String.raw`\(\frac{40\sqrt3}{3}\)`, String.raw`\(\frac{44\sqrt3}{3}\)`, String.raw`\(\frac{64\sqrt3}{3}\)`, String.raw`\(\frac{256}{3}\)`, "NOTA"], answer: "E",
    solution: String.raw`Find the intersections by setting \(6-2x=x^2-9\). This gives \((x+5)(x-3)=0\), so the bounds are \(-5\) and \(3\). The line lies above the parabola between them. Each triangle has side \(s=15-2x-x^2=16-(x+1)^2\).

Its area is \(\sqrt3\,s^2/4\). Squaring the entire vertical distance is essential. Put \(u=x+1\) to move the bounds to \(-4\) and \(4\). The area is even in \(u\), so the volume is \(\frac{\sqrt3}{2}\int_0^4(256-32u^2+u^4)\,du\).

An antiderivative of the polynomial is \(256u-32u^3/3+u^5/5\). At \(4\) it gives \(1024-2048/3+1024/5=8192/15\) and at \(0\) it gives zero. Thus \(V=4096\sqrt3/15\), which is absent from A–D.`,
  },
  {
    id: 10930, number: 807, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 9 },
    topic: "Rate of Change", difficulty: 1, methods: ["Related Rates"],
    question: String.raw`An empty cylindrical tank is \(18\) meters across on the top and has a depth of \(24\) meters. Time \(t\) is measured in hours. Water is being poured in from the top of the tank at a constant rate of seven cubic meters every thirty minutes. Simultaneously, water is leaking from the bottom of the tank at a constant rate of five cubic meters every hour. Find the rate at which the height (in meters) of the water in the tank is changing with respect to \(t\) while the tank is filling.`,
    choices: [String.raw`\(\frac4{9\pi}\)`, String.raw`\(\frac1{9\pi}\)`, String.raw`\(\frac2{81\pi}\)`, String.raw`\(\frac1{36\pi}\)`, "NOTA"], answer: "B",
    solution: String.raw`Convert the inflow to cubic meters per hour. Seven cubic meters every half hour gives \(14\) per hour. Subtract the leak to get \(dV/dt=14-5=9\).

The diameter of the tank never changes. Its radius is \(18/2=9\) meters, so the volume at water height \(h\) is \(V=\pi(9)^2h=81\pi h\). Differentiating gives \(dV/dt=81\pi\,dh/dt\). Hence \(dh/dt=9/(81\pi)=1/(9\pi)\) meters per hour.`,
  },
  {
    id: 10931, number: 808, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 10 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables"],
    question: String.raw`Which of the following describes the complete implicit curve through \((0,0)\) obtained by integrating \(y\,dy=x\,dx\)?`,
    choices: ["Parallel Lines", "Circle", "Point", "Intersecting Lines", "NOTA"], answer: "D",
    solution: String.raw`Integrating both sides gives \(y^2/2=x^2/2+C\). Since the curve passes through \((0,0)\), we have \(C=0\). Multiply by \(2\) and factor to get \((y-x)(y+x)=0\).

Every point on either line \(y=x\) or \(y=-x\) satisfies this equation. The lines intersect at the origin. The implicit form matters here because the quotient \(x/y\) would be undefined at that point.`,
  },
  {
    id: 10932, number: 809, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 11 },
    topic: "Definite Integrals", difficulty: 2, methods: [],
    question: String.raw`Evaluate \(\int_{1.5}^{15.5}(\lceil x\rceil)^2\,dx\), where \(\lceil x\rceil\) denotes the ceiling function.`,
    choices: [String.raw`\(1143.5\)`, String.raw`\(1365\)`, String.raw`\(1370\)`, String.raw`\(3845\)`, "NOTA"], answer: "B",
    solution: String.raw`On each interval \((k-1,k]\), the ceiling is \(k\). The first half unit contributes \(2^2/2=2\), and the last half unit contributes \(16^2/2=128\). Values at individual endpoints do not change the integral.

Between them are the full unit intervals for \(k=3\) through \(15\). Their contribution is \(\sum_{k=3}^{15}k^2\). Using \(1^2+\cdots+n^2=n(n+1)(2n+1)/6\) gives \(15(16)(31)/6-1-4=1235\). Adding both end pieces yields \(2+1235+128=1365\).`,
  },
  {
    id: 10933, number: 810, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 12 },
    topic: "Limits", difficulty: 1, methods: ["Squeeze Theorem"],
    question: String.raw`Evaluate \(\lim_{x\to0^+}\left[x\cos\left(\frac{2}{\sqrt{x}}\right)\right]\).`,
    choices: [String.raw`\(\infty\)`, String.raw`\(1\)`, String.raw`\(0\)`, String.raw`\(-\infty\)`, "NOTA"], answer: "C",
    solution: String.raw`The argument \(2/\sqrt{x}\) grows without bound, so the cosine oscillates. Its own limit does not exist, but its values always lie between \(-1\) and \(1\).

Multiplying by \(x>0\) gives \(-x\le x\cos(2/\sqrt{x})\le x\). The two bounds both approach \(0\) as \(x\to0^+\). By the Squeeze Theorem, the expression between them must also approach \(0\).`,
  },
  {
    id: 10934, number: 811, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 13 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution"],
    question: String.raw`Compute \(\int_1^{27}\frac{dx}{1+\sqrt[3]{x}}\).`,
    choices: [String.raw`\(6+\ln 8\)`, String.raw`\(30+\ln 64\)`, String.raw`\(3\ln 2-6\)`, String.raw`\(3\ln 3\)`, "NOTA"], answer: "A",
    solution: String.raw`Use the substitution \(u=1+\sqrt[3]{x}\). Then \(x=(u-1)^3\) and \(dx=3(u-1)^2\,du\). The limits change from \(1\) and \(27\) to \(2\) and \(4\).

Expand the numerator and divide by \(u\) to get \(3(u-1)^2/u=3u-6+3/u\). An antiderivative is \(3u^2/2-6u+3\ln u\) since \(u>0\). At \(4\) this is \(3\ln4\), and at \(2\) it is \(-6+3\ln2\). Subtracting gives \(6+3\ln2=6+\ln8\).`,
  },
  {
    id: 10935, number: 812, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 14 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Partial Fractions"],
    question: String.raw`Evaluate \(\int_9^{21}\left(\frac{8}{x^2-2x-15}\right)dx\).`,
    choices: [String.raw`\(\ln(8)\)`, String.raw`\(\ln(2)\)`, String.raw`\(\ln\left(\frac12\right)\)`, String.raw`\(\ln\left(\frac18\right)\)`, "NOTA"], answer: "B",
    solution: String.raw`Factor the denominator as \((x-5)(x+3)\). The numerator is \(8=(x+3)-(x-5)\), so the integrand splits into \(1/(x-5)-1/(x+3)\).

Both factors are positive throughout \([9,21]\). An antiderivative is \(\ln(x-5)-\ln(x+3)\). At \(21\) this gives \(\ln(16/24)=\ln(2/3)\), while at \(9\) it gives \(\ln(4/12)=\ln(1/3)\). Their difference is the logarithm of the ratio \((2/3)/(1/3)=2\), hence \(\ln2\).`,
  },
  {
    id: 10936, number: 813, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 15 },
    topic: "Applications of Integration", difficulty: 1, methods: [],
    question: String.raw`Find the average value of the function \(h(x)=-2x^2-8\) on the interval \([2,6]\).`,
    choices: [String.raw`\(-\frac{136}3\)`, String.raw`\(\frac{56}3\)`, String.raw`\(-\frac{128}3\)`, String.raw`\(-\frac{56}3\)`, "NOTA"], answer: "C",
    solution: String.raw`The average value is the integral divided by the length of the interval, here \(6-2=4\). An antiderivative of \(-2x^2-8\) is \(H(x)=-2x^3/3-8x\).

At the endpoints, \(H(6)=-144-48=-192\) and \(H(2)=-16/3-16=-64/3\). Subtracting the lower value gives \(-192+64/3=-512/3\). Divide by \(4\) to obtain \(-128/3\). The negative sign agrees with \(h(x)<0\) throughout.`,
  },
  {
    id: 10937, number: 814, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 16 },
    topic: "Function Analysis", difficulty: 1, methods: [],
    question: String.raw`Which of the following represents the interval(s) for the value(s) of \(x\) where the function \(f(x)=x^4-2x^3-12x^2+8x-6\) is concave downwards?`,
    choices: [String.raw`\((-\infty,-1)\cup(2,\infty)\)`, String.raw`\((-1,2)\)`, String.raw`\((-2,1)\)`, String.raw`\((-\infty,-2)\cup(1,\infty)\)`, "NOTA"], answer: "B",
    solution: String.raw`Concavity is determined by the second derivative. First \(f'(x)=4x^3-6x^2-24x+8\). Differentiating again gives \(f''(x)=12x^2-12x-24\), which factors as \(12(x-2)(x+1)\).

The second derivative is negative when the two linear factors have opposite signs. This happens when \(x+1>0\) and \(x-2<0\), giving \(-1<x<2\). Outside these two zeros the factors have the same sign, so the graph is concave up there.`,
  },
  {
    id: 10938, number: 815, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 17 },
    topic: "Volumes of Revolution", difficulty: 3, methods: ["Disk Method"],
    question: String.raw`Let \(f(x)\) be a differentiable and continuous function such that \(f(x)>1\) for all \(x\). For one fixed \(a>0\), the volume of the solid formed by revolving the region between the graphs of \(f(x)\) and \(y=1\) on \([0,a]\) about \(y=1\) is \(64a\pi\). Which value of \(f(a)\) is forced by this information? Choose NOTA if no unique value is determined.`,
    choices: [String.raw`\(8\)`, String.raw`\(9\)`, String.raw`\(10\)`, String.raw`\(8\sqrt{\pi}\)`, "NOTA"], answer: "E",
    solution: String.raw`Each disk has radius \(f(x)-1\). Dividing the volume by \(\pi\) gives \(\int_0^a(f(x)-1)^2\,dx=64a\). This fixes an average over one interval. It does not give an identity in the upper endpoint that we can differentiate.

For example, \(f(x)=9\) works because its squared radius is always \(64\). Now take \(f(x)=1+\sqrt{64+8\cos(2\pi x/a)}\). The radicand is at least \(56\), so this function is differentiable everywhere and exceeds \(1\). The cosine integrates to zero over one full period \([0,a]\), giving the same volume.

The second function has \(f(a)=1+\sqrt{72}\), different from \(9\). Thus even two valid functions give different endpoint values, so choose NOTA.`,
  },
  {
    id: 10939, number: 816, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 18 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Trigonometric Identities"],
    question: String.raw`Evaluate \(\int_{\pi/4}^{\pi/3}\sqrt{1+\cos(x)}\,dx\).`,
    choices: [String.raw`\(\sqrt2-\sqrt{2-\sqrt2}\)`, String.raw`\(\sqrt2-\sqrt{8-2\sqrt2}\)`, String.raw`\(\sqrt2-\sqrt{4-2\sqrt2}\)`, String.raw`\(\sqrt6-\sqrt{4+2\sqrt2}\)`, "NOTA"], answer: "C",
    solution: String.raw`Multiply inside the square root by \((1-\cos x)/(1-\cos x)\). The new numerator is \(1-\cos^2 x=\sin^2 x\). Since \(\sin x>0\) throughout this interval, its square root is \(\sin x\). The integrand becomes \(\sin x/\sqrt{1-\cos x}\).

Let \(u=1-\cos x\), so \(du=\sin x\,dx\). Integrating \(u^{-1/2}\) gives \(2\sqrt{1-\cos x}\). At \(\pi/3\) the value is \(2\sqrt{1-1/2}=\sqrt2\). At \(\pi/4\) it is \(2\sqrt{1-\sqrt2/2}=\sqrt{4-2\sqrt2}\). Subtracting gives \(\sqrt2-\sqrt{4-2\sqrt2}\).`,
  },
  {
    id: 10940, number: 817, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 19 },
    topic: "Derivatives", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`Evaluate \(\left.\frac{dy}{dx}\right|_{x=1}\) for the function \(y=x^2+6\arctan(4x)\).`,
    choices: [String.raw`\(\frac{16}5\)`, String.raw`\(\frac{34}5\)`, String.raw`\(\frac{40}{17}\)`, String.raw`\(\frac{58}{17}\)`, "NOTA"], answer: "D",
    solution: String.raw`For \(\arctan(u)\) the derivative with respect to \(x\) is \(u'/(1+u^2)\). Here \(u=4x\), so the factor from the inner derivative is \(4\). Together with the coefficient \(6\), this gives \(y'=2x+24/(1+16x^2)\).

At \(x=1\) the denominator is \(17\). Thus the slope is \(2+24/17=(34+24)/17=58/17\).`,
  },
  {
    id: 10941, number: 818, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 20 },
    topic: "Continuity", difficulty: 2, methods: ["Inverse Functions"],
    question: String.raw`Which of the following statements is/are true for a real-valued function \(f\) defined on \([a,b]\), where \(a<b\)?

I. If \(f(x)\) is differentiable on the interval \((a,b)\), then \(f(x)\) is continuous on the interval \([a,b]\).

II. If \(f(x)\) is continuous on the interval \([a,b]\), then \(f(x)\) has both a maximum and a minimum on the interval \([a,b]\).

III. If \(f(x)\) is either strictly increasing or strictly decreasing on the interval \([a,b]\), then \(f(x)\) has an inverse function defined on its range.`,
    choices: ["I, II, and III", "II and III", "I and II", "III only", "NOTA"], answer: "B",
    solution: String.raw`I is false. For example, set \(f(a)=1\) and \(f(x)=0\) for \(a<x\le b\). This function has derivative zero throughout \((a,b)\), but its right-hand limit at \(a\) is \(0\), different from \(f(a)\).

II is true. The Extreme Value Theorem guarantees that a continuous function on a closed bounded interval attains both extreme values.

III is true. A strictly increasing or strictly decreasing function is one-to-one. Each value in its range therefore has exactly one preimage, which defines the inverse. Only II and III hold.`,
  },
  {
    id: 10942, number: 819, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 21 },
    topic: "Indefinite Integrals", difficulty: 2, methods: ["Reverse Power Rule"],
    question: String.raw`Consider the function \(f(x)\) where \(f'''(x)=48x+36\), \(f''(1)=40\), \(f'(1)=20\), and \(f(0)=16\). What is the value of \(f(2)\)?`,
    choices: [String.raw`\(84\)`, String.raw`\(64\)`, String.raw`\(44\)`, String.raw`\(28\)`, "NOTA"], answer: "A",
    solution: String.raw`Integrate \(f'''\) to obtain \(f''(x)=24x^2+36x+C_1\). At \(x=1\) this gives \(40=24+36+C_1\), so \(C_1=-20\).

Integrate again. Now \(f'(x)=8x^3+18x^2-20x+C_2\). From \(20=8+18-20+C_2\) we get \(C_2=14\).

A final integration gives \(f(x)=2x^4+6x^3-10x^2+14x+C_3\). The value at zero sets \(C_3=16\). Substituting \(2\) yields \(32+48-40+28+16=84\).`,
  },
  {
    id: 10943, number: 820, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 22 },
    topic: "Fundamental Theorem of Calculus", difficulty: 1, methods: ["Chain Rule"],
    question: String.raw`Compute \(f'(4)\) given \(f(x)=\frac{d}{dx}\int_1^{x-2}(t^2+6)\,dt\).`,
    choices: [String.raw`\(10\)`, String.raw`\(7\)`, String.raw`\(4\)`, String.raw`\(2\)`, "NOTA"], answer: "C",
    solution: String.raw`The derivative printed in the definition is part of \(f(x)\) itself. By the Fundamental Theorem of Calculus, evaluate the integrand at the upper limit and multiply by the derivative of that limit. Since \((x-2)'=1\), we get \(f(x)=(x-2)^2+6\).

To find \(f'\) we still need one more derivative. This gives \(f'(x)=2(x-2)\) and \(f'(4)=2(4-2)=4\).`,
  },
  {
    id: 10944, number: 821, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 23 },
    topic: "Differential Equations", difficulty: 2, methods: ["Separation of Variables"],
    question: String.raw`Compute \(y(4)\) given \(y(x)\) is a particular solution to the differential equation \(\frac{dy}{dx}=6y+4xy\) where \(y(1)=e^2\).`,
    choices: [String.raw`\(e^{56}\)`, String.raw`\(e^{50}\)`, String.raw`\(e^{32}\)`, String.raw`\(e^{26}\)`, "NOTA"], answer: "B",
    solution: String.raw`Factor out \(y\) to get \(y'=(6+4x)y\). The initial value is positive, so separate variables and integrate \(dy/y=(6+4x)\,dx\). This gives \(\ln|y|=6x+2x^2+C_1\), or \(y=C_2e^{6x+2x^2}\).

Substituting \(x=1\) gives \(e^2=C_2e^8\), hence \(C_2=e^{-6}\). This solution stays positive for every \(x\). At \(x=4\) the combined exponent is \(-6+6(4)+2(4^2)=50\), so \(y(4)=e^{50}\).`,
  },
  {
    id: 10945, number: 822, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 24 },
    topic: "Definite Integrals", difficulty: 2, methods: ["U-Substitution", "Trigonometric Identities"],
    question: String.raw`Evaluate \(\int_{\pi/4}^{5\pi/6}\csc^4(x)\,dx\).`,
    choices: [String.raw`\(\frac{4+6\sqrt3}3\)`, String.raw`\(\frac{4+4\sqrt3}3\)`, String.raw`\(\frac{2+6\sqrt3}3\)`, String.raw`\(\frac{36+10\sqrt3}{27}\)`, "NOTA"], answer: "A",
    solution: String.raw`Write \(\csc^4 x=\csc^2 x(1+\cot^2 x)\). Let \(u=\cot x\), so \(du=-\csc^2 x\,dx\). Integrating \(-(1+u^2)\) gives the antiderivative \(-\cot x-\cot^3 x/3\).

At \(5\pi/6\) the cotangent is \(-\sqrt3\), so the antiderivative equals \(\sqrt3+3\sqrt3/3=2\sqrt3\). At \(\pi/4\) it is \(-1-1/3=-4/3\). The difference is \(2\sqrt3+4/3=(4+6\sqrt3)/3\).`,
  },
  {
    id: 10946, number: 823, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 25 },
    topic: "Derivatives", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Let \(f^{(n)}(x)\) denote the \(n\)th derivative of the function \(f(x)\). If \(f(x)=(\sin(x))(\cos(x))\), what is the value of \(f^{(10)}(x)\)?`,
    choices: [String.raw`\(512\cos(2x)\)`, String.raw`\(-512\sin(2x)\)`, String.raw`\(-256\cos(2x)\)`, String.raw`\(256\sin(2x)\)`, "NOTA"], answer: "B",
    solution: String.raw`The double-angle identity gives \(f(x)=\tfrac12\sin(2x)\). Differentiate twice to find \(f'(x)=\cos(2x)\) and \(f''(x)=-2\sin(2x)=-4f(x)\).

Every additional pair of derivatives contributes the same multiplier \(-4\). Ten derivatives make five pairs, so \(f^{(10)}(x)=(-4)^5 f(x)\). Multiplying \(-1024\) by the original factor \(1/2\) gives \(-512\sin(2x)\).`,
  },
  {
    id: 10947, number: 824, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 26 },
    topic: "Improper Integrals", difficulty: 3, methods: [],
    question: String.raw`For \(f(x)=\sqrt{\frac{1}{4x-x^2-3}}\), which value of \(c\) in \((1,\frac32)\) satisfies \(f(c)=\frac{1}{3/2-1}\int_1^{3/2}f(x)\,dx\), with the integral interpreted as an improper integral?`,
    choices: [String.raw`\(\frac{\pi-\sqrt{\pi^2+144}}{\pi}\)`, String.raw`\(\frac{9-12\pi}{2\pi}\)`, String.raw`\(\frac{\pi-\sqrt{\pi^2-9}}{\pi}\)`, String.raw`\(\frac{4\pi-\sqrt{4\pi^2-9}}{2\pi}\)`, "NOTA"], answer: "D",
    solution: String.raw`The denominator vanishes at \(1\), so the usual Mean Value Theorem for integrals on a closed interval does not apply. We can still compute the average by taking a limit. Completing the square gives \(4x-x^2-3=1-(x-2)^2\).

An antiderivative on \((1,3)\) is \(\arcsin(x-2)\). As \(x\) approaches \(1\) from the right this tends to \(-\pi/2\). At \(3/2\) it equals \(-\pi/6\). The improper integral is their difference, \(\pi/3\). Dividing by the interval length \(1/2\) gives \(2\pi/3\).

Now set \(1/\sqrt{1-(c-2)^2}=2\pi/3\). Both sides are positive, so squaring and rearranging gives \((c-2)^2=1-9/(4\pi^2)\). Only the negative square-root branch has \(c<2\). Thus \(c=2-\sqrt{4\pi^2-9}/(2\pi)\), about \(1.12\), which lies in the required interval.`,
  },
  {
    id: 10948, number: 825, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 27 },
    topic: "Function Analysis", difficulty: 2, methods: ["Tangency"],
    question: String.raw`Use two iterations of Newton’s Method to approximate the zero of the function \(f(x)=x^2-x-6\) on the interval \([0,4]\) with initial guess \(x_0=2\).`,
    choices: [String.raw`\(\frac{154}{51}\)`, String.raw`\(\frac{12}5\)`, String.raw`\(\frac{10}3\)`, String.raw`\(\frac65\)`, "NOTA"], answer: "A",
    solution: String.raw`The tangent at \(x_n\) crosses the axis at \(x_{n+1}=x_n-f(x_n)/f'(x_n)\). Here \(f'(x)=2x-1\). At \(x_0=2\), we have \(f(2)=-4\) and \(f'(2)=3\), so \(x_1=2-(-4)/3=10/3\).

For the second step, \(f(10/3)=100/9-10/3-6=16/9\) and \(f'(10/3)=17/3\). Thus \(x_2=10/3-16/51=154/51\). This is about \(3.02\), close to the positive zero \(3\).`,
  },
  {
    id: 10949, number: 826, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 28 },
    topic: "Derivatives", difficulty: 2, methods: ["Logarithmic Differentiation"],
    question: String.raw`Find the slope of the tangent line to the graph \(f(\theta)=3^{\tan(\theta)}\) at the point where \(\theta=-\frac{\pi}{4}\).`,
    choices: [String.raw`\(\ln(\sqrt[6]{3})\)`, String.raw`\(\ln(\sqrt[3]{9})\)`, String.raw`\(\ln(3\sqrt3)\)`, String.raw`\(\ln(\sqrt[12]{3})\)`, "NOTA"], answer: "B",
    solution: String.raw`Take logarithms to bring down the exponent. From \(\ln f(\theta)=\tan(\theta)\ln3\) we get \(f'(\theta)/f(\theta)=\sec^2(\theta)\ln3\).

At \(-\pi/4\), the tangent equals \(-1\) and the squared secant equals \(2\). Thus \(f(-\pi/4)=3^{-1}=1/3\), giving the slope \((2/3)\ln3\). Using the power rule for logarithms gives \(\ln(3^{2/3})=\ln(\sqrt[3]{9})\).`,
  },
  {
    id: 10950, number: 827, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 29 },
    topic: "Definite Integrals", difficulty: 2, methods: ["Integration by Parts"],
    question: String.raw`Evaluate \(\int_0^2(xe^{2x})\,dx\).`,
    choices: [String.raw`\(\frac{2+3e^4}{2}\)`, String.raw`\(\frac{1+5e^4}{4}\)`, String.raw`\(\frac{1+3e^4}{4}\)`, String.raw`\(\frac{e^4-1}{4}\)`, "NOTA"], answer: "C",
    solution: String.raw`Use integration by parts with \(u=x\) and \(dv=e^{2x}\,dx\). Then \(du=dx\) and \(v=e^{2x}/2\). The formula \(\int u\,dv=uv-\int v\,du\) gives \(xe^{2x}/2-\frac12\int e^{2x}\,dx\).

An antiderivative is \(xe^{2x}/2-e^{2x}/4\). Its value at \(2\) is \(e^4-e^4/4=3e^4/4\). Its value at \(0\) is \(-1/4\), so the definite integral equals \((1+3e^4)/4\).`,
  },
  {
    id: 10951, number: 828, division: "Mu",
    source: { competition: "2022 February AHS-PB Invitational", event: "Calculus Individual", questionNumber: 30 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to2}\left(\frac{x^3+x^2-4x-4}{x-2}\right)\).`,
    choices: [String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(8\)`, String.raw`\(12\)`, "NOTA"], answer: "D",
    solution: String.raw`Direct substitution gives \(0/0\). Group the numerator as \(x(x^2-4)+(x^2-4)\), which factors into \((x+1)(x-2)(x+2)\).

For every \(x\ne2\) near \(2\) we can cancel \(x-2\). The remaining product \((x+1)(x+2)\) is continuous at \(2\), so the limit is \((2+1)(2+2)=12\).`,
  },
];
