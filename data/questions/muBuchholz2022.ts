import type { Question } from "@/types/question";

export const muBuchholz2022Questions: Question[] = [
  {
    id: 10832, number: 709, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 1 },
    topic: "Derivatives", difficulty: 1, methods: ["Power Rule"],
    question: String.raw`Let \(f(x)=x^5-10x^4+40x^3-80x^2+80x-32\). Find \(f'(2)\).`,
    choices: [String.raw`\(-64\)`, String.raw`\(0\)`, String.raw`\(2\)`, String.raw`\(32\)`, "NOTA"], answer: "B",
    solution: String.raw`Using the power rule, lower each positive exponent by one and multiply by the original exponent. The constant term drops out, leaving \(f'(x)=5x^4-40x^3+120x^2-160x+80\).

At \(x=2\) the terms give \(80-320+480-320+80=0\). Alternatively, note that \(f(x)=(x-2)^5\), so \(f'(x)=5(x-2)^4\) vanishes at \(x=2\).`,
  },
  {
    id: 10833, number: 710, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 2 },
    topic: "Rate of Change", difficulty: 1, methods: ["Power Rule"],
    question: String.raw`Eric and Eddie are making a pizza. Let \(R(s)\) and \(D(s)\) be first-quadrant functions representing the enjoyment Eric and Eddie, respectively, get out of a pizza as a function of \(s\), the amount of sauce on the pizza. \(R(s)=-4s^2+64s+13\) because Eric can get lost in the sauce. \(D(s)=s^2\) because Eddie is a saucy boy. For what value of \(s\) are the marginal enjoyments gained from adding more sauce equal for both Eric and Eddie?`,
    choices: [String.raw`\(6.4\)`, String.raw`\(8\)`, String.raw`\(8.2\)`, String.raw`\(13\)`, "NOTA"], answer: "A",
    solution: String.raw`Marginal enjoyment measures how quickly enjoyment changes as the amount of sauce increases. We therefore want the rates \(R'(s)\) and \(D'(s)\) to agree.

Differentiate to get \(R'(s)=-8s+64\) and \(D'(s)=2s\). Setting these equal gives \(64=10s\), so \(s=6.4\). At this amount, each enjoys the next small addition of sauce at a rate of \(12.8\) units of enjoyment per unit of sauce.`,
  },
  {
    id: 10834, number: 711, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 3 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Let \(P(x)=x^4+3x^3-7x^2-15x+18\). Find \(\lim_{x\to2}\sqrt{P(x)}\), requiring both one-sided real limits to exist and agree.`,
    choices: [String.raw`\(-18\)`, String.raw`\(0\)`, String.raw`\(0.5\)`, String.raw`\(2\)`, "NOTA"], answer: "E",
    solution: String.raw`Direct substitution gives \(\sqrt{0}\), but we also need to check where the square root is real. Factoring the radicand gives \((x-2)(x-1)(x+3)^2\).

Near \(2\) the last two factors are positive, so the sign is determined by \(x-2\). From the right the square root tends to \(0\). Just to the left the radicand is negative, so there is no real left-hand limit. The required two-sided limit does not exist.`,
  },
  {
    id: 10835, number: 712, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 4 },
    topic: "Optimization", difficulty: 3, methods: ["Completing the Square"],
    question: String.raw`Let \(t\) be a real number in the interval \((0,1)\). The function \(f(x)=x^te^x\) has exactly one inflection point in the first quadrant. The \(x\)-coordinate of the point of inflection can be described by \(g(t)\). Find the maximum possible value of \(g(t)\).`,
    choices: [String.raw`\(\frac1{16}\)`, String.raw`\(\frac18\)`, String.raw`\(\frac14\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "C",
    solution: String.raw`Differentiate with respect to \(x\), treating \(t\) as a constant. The product rule gives \(f'(x)=e^xx^{t-1}(x+t)\). Differentiating again and factoring yields \(f''(x)=e^xx^{t-2}[(x+t)^2-t]\).

For \(x>0\) the factors outside the brackets are positive. The bracket changes sign where \(x+t=\sqrt t\), since \(x+t\) is positive and increasing. This gives \(g(t)=\sqrt t-t\), which is positive for \(0<t<1\).

Now let \(u=\sqrt t\). Completing the square gives \(g(t)=u-u^2=\frac14-(u-\frac12)^2\). Its maximum is \(\frac14\), attained when \(u=\frac12\), or \(t=\frac14\).`,
  },
  {
    id: 10836, number: 713, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 5 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Tangency"],
    question: String.raw`The tangent lines to \(f(x)=x^2+4x+3\) and \(g(x)=x^2-2x+5\) at \(x=2\) intersect at the point \((a,b)\). Find \(a+b\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "C",
    solution: String.raw`The line tangent to \(f\) at \(x=2\) has slope \(f'(2)=4+4=8\) and passes through \((2,15)\). Its equation is \(y-15=8(x-2)\), or \(y=8x-1\).

Similarly, \(g'(2)=4-2=2\) and \(g(2)=5\). The second tangent is \(y-5=2(x-2)\), or \(y=2x+1\).

At the intersection \(8a-1=2a+1\), giving \(a=\frac13\). Then \(b=2a+1=\frac53\) and \(a+b=2\).`,
  },
  {
    id: 10837, number: 714, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 6 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Derivative of Inverse Functions"],
    question: String.raw`Let \(f(x)=2x^3+3x+2\) and \(g(x)=f^{-1}(x)\). What is the slope of the line normal to \(g(x)\) at \(x=\frac{15}{4}\)?`,
    choices: [String.raw`\(\frac29\)`, String.raw`\(\frac34\)`, String.raw`\(\frac43\)`, String.raw`\(\frac92\)`, "NOTA"], answer: "E",
    solution: String.raw`To find \(g(\frac{15}{4})\), look for an input of \(f\) whose output is \(\frac{15}{4}\). Indeed, \(f(\frac12)=\frac14+\frac32+2=\frac{15}{4}\). This input is unique since \(f'(x)=6x^2+3>0\).

The inverse has tangent slope \(g'(\frac{15}{4})=1/f'(\frac12)\). Since \(f'(\frac12)=\frac92\), the tangent slope is \(\frac29\). The normal is perpendicular to the tangent, so its slope is the negative reciprocal, \(-\frac92\). None of the listed slopes is negative.`,
  },
  {
    id: 10838, number: 715, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 7 },
    topic: "Rate of Change", difficulty: 2, methods: ["Related Rates"],
    question: String.raw`Kira the Klown is blowing up a balloon for Kasra the Kid in the shape of a cylinder capped by two hemispheres, and the total length of the balloon is \(22\) times the radius of the cylinder and hemispheres. At what rate, in inches per second, is the radius changing when the radius is \(0.5\) in if Kira is blowing in air at a rate of \(32\) in\(^3\)/second?`,
    choices: [String.raw`\(\frac2\pi\)`, String.raw`\(\frac{25}{9\pi}\)`, String.raw`\(\frac{192}{35\pi}\)`, String.raw`\(\frac{81}{7\pi}\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(r\) denote the common radius. The hemispheres each contribute \(r\) to the total length, so the cylinder alone is \(22r-2r=20r\) long. The two caps together have the volume of a sphere.

Adding the volumes gives \(V=\pi r^2(20r)+\frac43\pi r^3=\frac{64}{3}\pi r^3\). Because the cylinder length changes with \(r\), it matters that we made this substitution before differentiating.

Differentiate with respect to time to obtain \(\frac{dV}{dt}=64\pi r^2\frac{dr}{dt}\). At \(r=\frac12\) we have \(32=16\pi\frac{dr}{dt}\), so the radius grows at \(\frac2\pi\) inches per second.`,
  },
  {
    id: 10839, number: 716, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 8 },
    topic: "Linear Approximation", difficulty: 1, methods: [],
    question: String.raw`For a certain differentiable function \(f(x)\), \(f'(x)=x^2f(x)+2\). Give the linear approximation for \(f(\frac13)\) using the fact that \(f(\frac23)=9\).`,
    choices: [String.raw`\(2\)`, String.raw`\(7\)`, String.raw`\(12\)`, String.raw`\(17\)`, "NOTA"], answer: "B",
    solution: String.raw`Use the tangent line at the known point \((\frac23,9)\). The differential equation supplies its slope directly, since \(f'(\frac23)=(\frac23)^2\cdot9+2=6\).

The change in input is \(\frac13-\frac23=-\frac13\). A line of slope \(6\) changes in height by \(6(-\frac13)=-2\) over that step. Thus \(f(\frac13)\approx9-2=7\).`,
  },
  {
    id: 10840, number: 717, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 9 },
    topic: "Rate of Change", difficulty: 4, methods: ["Related Rates"],
    question: String.raw`Andrew, Bailey, and Milaan go to the park. Bailey sits on the edge of a merry-go-round while Milaan spins it. Andrew supervises Bailey from the ground beside the merry-go-round. The merry-go-round is a circle of radius \(6\sqrt2\) feet and is spun continuously about its center at \(\frac{7\pi}{12}\) radians/second. Andrew and Bailey are \(12-6\sqrt2\) feet apart when closest. The absolute value of the rate, in radians/second, at which Andrew should pivot his head in order to watch Bailey \(1\) second after Bailey passes the point closest to him can be expressed as \(\frac{(a\sqrt b-c)\pi}{d}\), where \(a,b,c,\) and \(d\) are positive integers, \(b\) is not divisible by the square of any prime, and \(\gcd(a,c,d)=1\). Find \(a+b+c+d\).`,
    choices: [String.raw`\(41\)`, String.raw`\(42\)`, String.raw`\(43\)`, String.raw`\(44\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(A,B,C\) stand for Andrew, Bailey, and the center, respectively, and use the same letters for the angles of their triangle. Since \(AC\) is the closest separation plus the radius, \(AC=12\) and \(BC=6\sqrt2\). Andrew’s head turns at the rate of change of \(A\).

At the instant in question \(C=\frac{7\pi}{12}\) and \(C'=\frac{7\pi}{12}\). The other two angles add to \(\frac{5\pi}{12}\). The law of sines gives \(\sin B=\sqrt2\sin A\), since \(AC/BC=\sqrt2\). The pair \(A=\frac\pi6\), \(B=\frac\pi4\) satisfies both equations. It is unique because, as \(A\) increases, \(B\) decreases and both are acute.

Differentiate the sine equation with respect to time to get \(\cos B\,B'=\sqrt2\cos A\,A'\). Substituting the angles gives \(B'=\sqrt3 A'\). The angle sum is constant, so \(A'+B'+C'=0\) and \((1+\sqrt3)A'=-\frac{7\pi}{12}\).

Taking the absolute value and rationalizing yields \(\lvert A'\rvert=\frac{(7\sqrt3-7)\pi}{24}\). The requested sum is \(7+3+7+24=41\).`,
  },
  {
    id: 10841, number: 718, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 10 },
    topic: "Limits", difficulty: 2, methods: ["Mean Value Theorem", "Limit Definition of Derivatives"],
    question: String.raw`Let \(c\) be the least value of \(x\) guaranteed by the Mean Value Theorem for Derivatives for \(f(x)=x^4-2x^3+5x-4\) applied on the interval \([-2,3]\). Find \(\lim_{x\to c}\frac{3f(c)-3f(x)}{2x-2c}\).`,
    choices: [String.raw`\(\frac83\)`, String.raw`\(4\)`, String.raw`\(6\)`, String.raw`\(9\)`, "NOTA"], answer: "E",
    solution: String.raw`The polynomial is continuous on \([-2,3]\) and differentiable inside it. The Mean Value Theorem guarantees a point where the tangent slope equals the secant slope. Since \(f(3)=38\) and \(f(-2)=18\), that slope is \((38-18)/5=4\).

Every admissible \(c\) satisfies \(f'(c)=4\), so we can skip finding the least one. Reversing the subtraction in the numerator gives \(-\frac32\cdot\frac{f(x)-f(c)}{x-c}\). The second factor tends to \(f'(c)\), so the limit is \(-\frac32(4)=-6\), which is not listed.`,
  },
  {
    id: 10842, number: 719, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 11 },
    topic: "Function Analysis", difficulty: 3, methods: ["Chain Rule", "Double-Angle Identity"],
    question: String.raw`Over what fraction of the interval \((-\pi,\pi)\) does \(f(x)=\cos(x)\) satisfy exactly two of the following conditions? \(f(x)\) is decreasing, \(f(x)\) is concave up, and \(f(x)<\frac{d}{dx}(f(2x))\).`,
    choices: [String.raw`\(\frac1{16}\)`, String.raw`\(\frac1{12}\)`, String.raw`\(\frac13\)`, String.raw`\(\frac34\)`, "NOTA"], answer: "E",
    solution: String.raw`The first two conditions require \(f'(x)=-\sin x<0\) and \(f''(x)=-\cos x>0\), respectively. For the third, the chain rule gives \(\frac{d}{dx}\cos(2x)=-2\sin(2x)=-4\sin x\cos x\). Thus the third condition is \(\cos x(1+4\sin x)<0\).

For \(0<x<\pi\), the first condition holds and \(1+4\sin x>0\). Hence the second and third conditions agree, giving either one or three true conditions.

For \(-\pi<x<0\), the first condition fails. We need both others, so \(\cos x<0\) forces \(-\pi<x<-\frac\pi2\), and then the last inequality requires \(\sin x>-\frac14\). Writing \(u=x+\pi\) gives \(\sin x=-\sin u\), so the desired interval has length \(\arcsin(\frac14)\). Isolated endpoints do not affect length.

The fraction is \(\frac{\arcsin(1/4)}{2\pi}\). Since \(\sin(\frac\pi8)=\frac{\sqrt{2-\sqrt2}}2>\frac14\), this fraction is less than \(\frac1{16}\), the smallest listed choice.`,
  },
  {
    id: 10843, number: 720, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 12 },
    topic: "Differentiability", difficulty: 1, methods: ["Mean Value Theorem", "Intermediate Value Theorem"],
    question: String.raw`Consider the following four theorems applied to a function \(f(x)\) on an interval \([a,b]\) in their standard calculus formulations. The theorems are the Intermediate Value Theorem, Extreme Value Theorem, Mean Value Theorem for Derivatives, and Rolle’s Theorem. Let \(q\) be the number of these theorems for which “\(f(x)\) is continuous on \([a,b]\)” is a necessary precondition (abbreviated IANP), \(r\) the number for which “\(f(x)\) is differentiable on \([a,b]\)” IANP, \(s\) the number for which “\(f(x)\) is differentiable on \((a,b)\)” IANP, and \(t\) the number for which “\(f(a)=f(b)\)” IANP. Find \(q+r+s+t\).`,
    choices: [String.raw`\(5\)`, String.raw`\(6\)`, String.raw`\(7\)`, String.raw`\(8\)`, "NOTA"], answer: "C",
    solution: String.raw`All four theorems assume continuity on the closed interval, so \(q=4\). None requires derivatives at the endpoints, giving \(r=0\).

The Intermediate and Extreme Value Theorems concern the values attained by a continuous function. Even a function with a corner can meet their hypotheses. The Mean Value Theorem and Rolle’s Theorem also require differentiability in the open interval, so \(s=2\).

Rolle’s Theorem alone requires equal endpoint values, making \(t=1\). The total is \(4+0+2+1=7\).`,
  },
  {
    id: 10844, number: 721, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 13 },
    topic: "Limits", difficulty: 2, methods: ["Exponential Limits"],
    question: String.raw`Amy writes a function in honor of her favorite Chopin Waltz (Waltz in E Major). Let \(f(n)=(1-\frac1{2n})^{3n}\). Evaluate \(\lim_{n\to\infty}\ln(f(n))\).`,
    choices: [String.raw`\(-\frac32\)`, String.raw`\(-\frac16\)`, String.raw`\(\frac32\)`, String.raw`\(6\)`, "NOTA"], answer: "A",
    solution: String.raw`To match the standard limit \((1+\frac am)^m\to e^a\), make the substitution \(m=2n\). Then \(3n=\frac32m\), so \(f(n)=[(1-\frac1m)^m]^{3/2}\).

The expression inside the brackets tends to \(e^{-1}\). Taking the power gives \(f(n)\to e^{-3/2}\). The logarithm is continuous at this positive number, so the desired limit is \(\ln(e^{-3/2})=-\frac32\).`,
  },
  {
    id: 10845, number: 722, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 14 },
    topic: "Continuity", difficulty: 1, methods: ["Squeeze Theorem"],
    question: String.raw`Let \(f(x)=x\) if \(x\) is rational and \(f(x)=-x\) if \(x\) is irrational. At which of the following points is \(f(x)\) continuous?`,
    choices: [String.raw`\((0,0)\)`, String.raw`\((1,1)\)`, String.raw`\((e,-e)\)`, String.raw`\((\pi,-\pi)\)`, "NOTA"], answer: "A",
    solution: String.raw`Every interval around a number \(c\) contains both rational and irrational numbers. Along rational inputs approaching \(c\) the function approaches \(c\), while along irrational inputs it approaches \(-c\). These can agree only when \(c=0\).

At zero, \(\lvert f(x)\rvert=\lvert x\rvert\) for either type of input. As \(x\) tends to \(0\), this distance tends to \(0\) too. Thus the limit is \(0=f(0)\), proving continuity at \((0,0)\).`,
  },
  {
    id: 10846, number: 723, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 15 },
    topic: "Polynomials", difficulty: 2, methods: [],
    question: String.raw`Let \(P(x)\) be the unique monic cubic polynomial satisfying \(P(2)=0\), \(P'(2)=0\), and \(P(1)=5\). The inflection point of \(P(x)\) has coordinates \((a,b)\). Find \(a+b\).`,
    choices: [String.raw`\(10\)`, String.raw`\(12\)`, String.raw`\(14\)`, String.raw`\(16\)`, "NOTA"], answer: "D",
    solution: String.raw`Since \(P(2)=P'(2)=0\), the factor \(x-2\) occurs at least twice. The leading coefficient is \(1\), so write \(P(x)=(x-2)^2(x-r)\). Then \(P(1)=1-r=5\), giving \(r=-4\).

Expand \(P(x)=(x-2)^2(x+4)\) to get \(x^3-12x+16\). Thus \(P'(x)=3x^2-12\) and \(P''(x)=6x\). The second derivative changes sign from negative to positive at \(x=0\), so the inflection point is \((0,P(0))=(0,16)\). Hence \(a+b=16\).`,
  },
  {
    id: 10847, number: 724, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 16 },
    topic: "Implicit Differentiation", difficulty: 1, methods: [],
    question: String.raw`Let \(P=(1,\frac{3\sqrt3}{2})\) be a point on the ellipse \(\frac{x^2}4+\frac{y^2}9=1\). Find the slope of the line passing through \(P\) and tangent to \(\frac{x^2}4+\frac{y^2}9=1\).`,
    choices: [String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(-\frac{\sqrt3}2\)`, String.raw`\(\sqrt3\)`, String.raw`\(-\sqrt3\)`, "NOTA"], answer: "B",
    solution: String.raw`Differentiate the ellipse equation with respect to \(x\), treating \(y\) as a function of \(x\). The chain rule gives \(\frac x2+\frac{2y}{9}y'=0\), so the slope is \(y'=-\frac{9x}{4y}\).

Substitute the coordinates of \(P\) to get \(-\frac9{6\sqrt3}=-\frac{\sqrt3}2\). The negative sign agrees with the ellipse sloping downward in the first quadrant.`,
  },
  {
    id: 10848, number: 725, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 17 },
    topic: "Function Analysis", difficulty: 2, methods: ["First Derivative Test"],
    question: String.raw`Konwoo the Krab moves along the \(x\)-axis so that his position at time \(0\le t\le6\) is given by \(x(t)=t^3-9t^2+24t+105\). On what open interval(s) is Konwoo’s speed increasing?`,
    choices: [String.raw`\((2,3)\)`, String.raw`\((4,6)\)`, String.raw`\((0,2)\) and \((4,6)\)`, String.raw`\((2,3)\) and \((4,6)\)`, "NOTA"], answer: "D",
    solution: String.raw`Konwoo’s velocity is \(v(t)=x'(t)=3(t-2)(t-4)\) and his acceleration is \(a(t)=v'(t)=6(t-3)\). His speed is \(\lvert v\rvert\), so it increases when the velocity and acceleration have the same sign. In particular, a negative velocity becoming more negative means he is speeding up.

Velocity is negative on \((2,4)\) and positive on \((0,2)\) and \((4,6)\). Acceleration is negative before \(3\) and positive after \(3\). Both are negative on \((2,3)\) and both are positive on \((4,6)\). These are the two intervals of increasing speed.`,
  },
  {
    id: 10849, number: 726, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 18 },
    topic: "Optimization", difficulty: 3, methods: ["Pythagorean Theorem", "First Derivative Test"],
    question: String.raw`Mrs. P is making a Bundt cake that can be modelled by a cylindrical shell of thickness \(4\) inches that is standing on one of its bases. She wants to cover her cake with a silver dome that can be modelled by a semi-spherical shell of radius \(2\sqrt{10}\) inches and no thickness. What is the volume, in cubic inches, of the largest Bundt cake she can fit under the dome?`,
    choices: [String.raw`\(24\pi\sqrt{15}\)`, String.raw`\(32\pi\sqrt6\)`, String.raw`\((160-32\sqrt5)\pi\)`, String.raw`\(40\pi\sqrt{10}\)`, "NOTA"], answer: "A",
    solution: String.raw`Let \(x\) be the inner radius, so the outer radius is \(x+4\). Centering the cake under the dome keeps its farthest edge as close to the axis as possible. For a fixed \(x\), the tallest cake has its upper outer rim touching the dome.

In a vertical cross section the height \(h\) and outer radius are legs of a right triangle with hypotenuse \(2\sqrt{10}\). Thus \(h=\sqrt{40-(x+4)^2}\) and \(0\le x\le2\sqrt{10}-4\). Subtracting the inner disk from the outer one gives base area \(\pi[(x+4)^2-x^2]=8\pi(x+2)\).

The volume is \(V=8\pi(x+2)h\). Since \(h'=-(x+4)/h\), the product rule gives \(V'=\frac{8\pi}{h}[h^2-(x+2)(x+4)]\) in the interior. Substituting for \(h^2\) factors the bracket as \(2(1-x)(x+8)\).

The volume increases up to \(x=1\) and decreases thereafter. At \(x=1\) the outer radius is \(5\), so \(h=\sqrt{15}\). The maximum volume is \(8\pi(3)\sqrt{15}=24\pi\sqrt{15}\) cubic inches.`,
  },
  {
    id: 10850, number: 727, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 19 },
    topic: "Implicit Differentiation", difficulty: 2, methods: ["Product Rule"],
    question: String.raw`For the relationship \(y=2^x+xy\), find \(\frac{d^2y}{dx^2}\) at \((0,1)\).`,
    choices: [String.raw`\(\ln(2)+1\)`, String.raw`\([\ln(2)]^2+2\)`, String.raw`\([\ln(2)]^2+\ln(2)+1\)`, String.raw`\([\ln(2)]^2+2\ln(2)+2\)`, "NOTA"], answer: "D",
    solution: String.raw`Differentiate with respect to \(x\), remembering that both factors of \(xy\) vary. This gives \(y'=2^x\ln2+y+xy'\). At \((0,1)\), the last term is zero, so \(y'(0)=\ln2+1\).

Differentiate the full equation again. The derivative of \(y+xy'\) is \(y'+y'+xy''\), giving \(y''=2^x(\ln2)^2+2y'+xy''\).

Now substitute \(x=0\). We get \(y''(0)=(\ln2)^2+2(\ln2+1)\), which expands to \((\ln2)^2+2\ln2+2\).`,
  },
  {
    id: 10851, number: 728, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 20 },
    topic: "Linear Approximation", difficulty: 1, methods: ["Tangency"],
    question: "What is the concept behind “Newton’s Method” in calculus?",
    choices: [String.raw`Using a differential equation to approximate a function’s value at a certain \(x\) in steps`, String.raw`Using the \(x\)-intercepts of tangent lines to approximate a root of a function`, "Adding the areas of infinitely small rectangles to approximate an area", "Adding the areas of infinitely small sectors to approximate an area", "NOTA"], answer: "B",
    solution: String.raw`At a current guess \(x_n\), approximate the graph by its tangent line \(y=f(x_n)+f'(x_n)(x-x_n)\). The desired root is where the graph reaches height zero, so use the point where this line reaches height zero as the next guess.

Setting \(y=0\) gives \(x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}\) when \(f'(x_n)\ne0\). Repeating this step uses successive tangent-line \(x\)-intercepts to approximate a root.`,
  },
  {
    id: 10852, number: 729, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 21 },
    topic: "Derivatives", difficulty: 2, methods: ["Chain Rule"],
    question: String.raw`Find \(\frac{d}{dx}\left[\sum_{j=1}^{2021}(-1)^j\ln(j^2x)\right]\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac1{2021x}\)`, String.raw`\(\frac{2022}x\)`, String.raw`\(8254655261x\)`, "NOTA"], answer: "E",
    solution: String.raw`This is a finite sum, so differentiate one term at a time. For fixed \(j\) and \(x>0\), the derivative of \(\ln(j^2x)\) is \(\frac{j^2}{j^2x}=\frac1x\). All dependence on \(j\) in the derivative comes from the alternating sign.

The first two derivatives are \(-\frac1x\) and \(\frac1x\), which cancel. Pairing in this way cancels the first \(2020\) terms. The last index, \(2021\), is odd, so the derivative is \(-\frac1x\). None of the listed expressions matches.`,
  },
  {
    id: 10853, number: 730, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 22 },
    topic: "Limits", difficulty: 2, methods: ["Limit Definition of Derivatives"],
    question: String.raw`Find \(\lim_{x\to0}\frac{6^x-3^x-2^x+1}{x^2}\).`,
    choices: [String.raw`\(\ln(2)\)`, String.raw`\(\ln(3)\)`, String.raw`\(\ln(6)\)`, String.raw`\(\ln(2)\ln(3)\)`, "NOTA"], answer: "D",
    solution: String.raw`Since \(6^x=3^x2^x\), the numerator factors as \((3^x-1)(2^x-1)\). Split \(x^2\) into one factor of \(x\) for each part. The expression becomes \(\frac{3^x-1}{x}\cdot\frac{2^x-1}{x}\).

For any positive base \(a\), the limit of \(\frac{a^x-1}{x}\) at zero is the derivative of \(a^x\) at \(0\), namely \(a^0\ln a=\ln a\). Both factors therefore have finite limits, and their product tends to \(\ln(2)\ln(3)\).`,
  },
  {
    id: 10854, number: 731, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 23 },
    topic: "Optimization", difficulty: 3, methods: ["First Derivative Test"],
    question: String.raw`Jeffrey needs to read something on the whiteboard, which is \(6\) feet tall, centered directly in front of him, and the bottom of which is \(8\) feet off the ground. He is too energy-efficient to take out his glasses, so he decides to look using the camera of his phone, holding it \(6\) feet off the ground. He can choose any positive finite distance from the board and tilt his phone as needed. Over all such choices, what is the minimum vertical angle of view, in radians, that lets him capture the full height of the middle of the board within his picture?`,
    choices: [String.raw`\(\arctan(2)-\arctan(\frac12)\)`, String.raw`\(\arctan(6)-\arctan(\frac16)\)`, String.raw`\(\frac\pi2\)`, String.raw`\(\pi\)`, "NOTA"], answer: "E",
    solution: String.raw`At horizontal distance \(d>0\), the top and bottom of the board are \(8\) and \(2\) feet above the phone. The angle between the two sight lines is \(\theta(d)=\arctan(8/d)-\arctan(2/d)\). This is the smallest field of view needed there.

At every finite \(d>0\) the first arctangent exceeds the second, so \(\theta(d)>0\). As \(d\to\infty\), both tend to zero. He can make the angle arbitrarily small but cannot attain zero. Thus there is no minimum.

To see why the first choice is tempting, differentiate to obtain \(\theta'(d)=\frac2{d^2+4}-\frac8{d^2+64}\). Over a common positive denominator the numerator is \(6(16-d^2)\). The angle increases until \(d=4\), then decreases. Thus \(\arctan(2)-\arctan(\frac12)\) is the maximum, the angle needed to guarantee a full picture at every distance.`,
  },
  {
    id: 10855, number: 732, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 24 },
    topic: "Optimization", difficulty: 3, methods: ["AM-GM", "Determinant"],
    question: String.raw`A line passing through \((2,3)\) intersects the positive \(x\)-axis and positive \(y\)-axis at \(A\) and \(B\), respectively. Find the minimum possible area of the triangle with vertices \(A,B,\) and \((4,4)\).`,
    choices: [String.raw`\(4+2\sqrt3\)`, String.raw`\(4+4\sqrt3\)`, String.raw`\(8+4\sqrt3\)`, String.raw`\(8+8\sqrt3\)`, "NOTA"], answer: "A",
    solution: String.raw`A line joining two positive intercepts has negative slope. Write the slope as \(-k\) with \(k>0\). The equation \(y=3-k(x-2)\) gives intercepts \(A=(2+3/k,0)\) and \(B=(0,3+2k)\).

Write \(A=(a,0)\) and \(B=(0,b)\). From \((4,4)\) the vectors to these points are \((a-4,-4)\) and \((-4,b-4)\). The area is half the absolute value of their determinant, or \(\frac12\lvert ab-4a-4b\rvert\).

Substitution gives \(ab=12+4k+9/k\) and \(4a+4b=20+8k+12/k\). Thus the area is \(4+2k+\frac{3}{2k}\).

The last two terms are positive with product \(3\), so AM-GM gives a sum of at least \(2\sqrt3\). Equality requires \(2k=\frac{3}{2k}\), attained at \(k=\frac{\sqrt3}2\). The minimum area is \(4+2\sqrt3\).`,
  },
  {
    id: 10856, number: 733, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 25 },
    topic: "Derivatives", difficulty: 2, methods: ["Logarithmic Differentiation"],
    question: String.raw`Let \(f(x)=x^3e^x\ln^5(x)\). Find \(f'(e)\).`,
    choices: [String.raw`\(e^{e+3}+3e^{e+2}\)`, String.raw`\(e^{e+3}+5e^{e+2}\)`, String.raw`\(e^{e+3}+8e^{e+2}\)`, String.raw`\(8e^{e+3}\)`, "NOTA"], answer: "C",
    solution: String.raw`The three factors are positive near \(e\), so take logarithms there. With \(y=f(x)\) we have \(\ln y=3\ln x+x+5\ln(\ln x)\).

Differentiate implicitly to obtain \(\frac{y'}y=\frac3x+1+\frac5{x\ln x}\). The last term includes the derivative \(1/x\) of the inner logarithm.

At \(x=e\), \(\ln e=1\) and \(y=e^3e^e=e^{e+3}\). Multiply by \(y\) to get \(f'(e)=e^{e+3}(1+\frac8e)=e^{e+3}+8e^{e+2}\).`,
  },
  {
    id: 10857, number: 734, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 26 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Reflection", "Tangency"],
    question: String.raw`There are two unique lines with slopes \(m_1\) and \(m_2\) that are tangent to both \(y=e^x\) and \(y=\ln(x)\). Find \(m_1m_2\).`,
    choices: [String.raw`\(-e\)`, String.raw`\(-1\)`, String.raw`\(1\)`, String.raw`\(e\)`, "NOTA"], answer: "C",
    solution: String.raw`The graphs of inverse functions are reflections across \(y=x\). Reflecting a common tangent swaps the two curves, so its image is another common tangent. Interchanging \(x\) and \(y\) in \(y=mx+b\) shows that the reflected slope is \(1/m\) for \(m\ne0\).

Both slopes are positive since the exponential derivative is positive. A common tangent could keep its slope under reflection only if that slope were \(1\). But the exponential has slope \(1\) at \((0,1)\) and the logarithm at \((1,0)\), giving distinct lines \(y=x+1\) and \(y=x-1\).

Reflection must therefore exchange the two given lines. Their slopes are reciprocals, so \(m_1m_2=1\).`,
  },
  {
    id: 10858, number: 735, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 27 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`Points \(B\) and \(C\) lie on the positive \(y\)-axis such that segment \(BC\) has length \(1\) and \(B\) has a greater \(y\)-coordinate than \(C\). Point \(A\) is at \((1,1)\). Segment \(BC\) falls along the \(y\)-axis at a uniform rate of \(2\) units per second. In radians per second, find the speed at which \(\angle BAC\) is changing when \(C=(0,1)\).`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(\frac32\)`, String.raw`\(2\)`, "NOTA"], answer: "B",
    solution: String.raw`Write \(C=(0,c)\) and \(B=(0,c+1)\), where \(\frac{dc}{dt}=-2\). Looking left from \(A\), each point is one unit away horizontally. Their signed heights above \(A\) are \(c-1\) and \(c\).

Measure both sight lines from the leftward horizontal, taking upward angles as positive. The angle between them is \(\theta=\arctan c-\arctan(c-1)\). This formula still works as \(C\) moves below the horizontal.

The chain rule gives \(\frac{d\theta}{dt}=(\frac1{1+c^2}-\frac1{1+(c-1)^2})\frac{dc}{dt}\). At \(c=1\) this is \((\frac12-1)(-2)=1\). The angular speed is \(1\) radian per second.`,
  },
  {
    id: 10859, number: 736, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 28 },
    topic: "Polynomials", difficulty: 2, methods: ["Product Rule"],
    question: String.raw`Consider the monic cubic \(P(x)=x^3-x^2+2x+5\). \(P(x)\) has distinct roots \(a,b,\) and \(c\). Which of the following expressions are equal to \(P'(x)\) for all \(x\ne a,b,c\)?

I. \(3x^2-2x+2\)

II. \((x-b)(x-c)+(x-a)(x-c)+(x-a)(x-b)\)

III. \(P(x)\left(\frac1{x-a}+\frac1{x-b}+\frac1{x-c}\right)\)`,
    choices: ["I only", "I and II only", "I and III only", "I, II, and III", "NOTA"], answer: "D",
    solution: String.raw`Differentiate the expanded polynomial term by term to get \(P'(x)=3x^2-2x+2\), which proves I.

The polynomial is monic, so \(P(x)=(x-a)(x-b)(x-c)\). Apply the product rule by differentiating one factor at a time. Each differentiated factor becomes \(1\), leaving the product of the other two. Adding those three products gives II.

For \(x\) away from the roots, \(P(x)/(x-a)=(x-b)(x-c)\), and similarly for the other two denominators. Distributing \(P(x)\) in III recovers II exactly. All three are correct.`,
  },
  {
    id: 10860, number: 737, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 29 },
    topic: "Polynomials", difficulty: 3, methods: ["Product Rule", "Quotient Rule"],
    question: String.raw`Consider the monic cubic \(P(x)=x^3-x^2+2x+5\). \(P(x)\) has distinct roots \(a,b,\) and \(c\). Compute \(\frac1{(1-a)^2}+\frac1{(1-b)^2}+\frac1{(1-c)^2}\).`,
    choices: [String.raw`\(-\frac{19}{49}\)`, String.raw`\(-\frac{23}{49}\)`, String.raw`\(-\frac{27}{49}\)`, String.raw`\(-\frac{31}{49}\)`, "NOTA"], answer: "A",
    solution: String.raw`Factor \(P(x)=(x-a)(x-b)(x-c)\). The product rule gives three terms in \(P'(x)\), each missing one of these factors. Dividing by \(P(x)\) away from its roots leaves \(\frac{P'(x)}{P(x)}=\frac1{x-a}+\frac1{x-b}+\frac1{x-c}\).

Differentiate both sides. Each reciprocal acquires a minus sign and a squared denominator. Thus the desired sum is the negative derivative of \(P'/P\) at \(1\). By the quotient rule this is \(\frac{[P'(1)]^2-P(1)P''(1)}{[P(1)]^2}\).

We have \(P(1)=7\), \(P'(1)=3-2+2=3\), and \(P''(1)=6-2=4\). Substituting gives \(\frac{9-28}{49}=-\frac{19}{49}\). The negative value is possible because the roots need not all be real.`,
  },
  {
    id: 10861, number: 738, division: "Mu",
    source: { competition: "2022 January Buchholz Statewide Invitational", event: "Calculus Individual", questionNumber: 30 },
    topic: "Optimization", difficulty: 2, methods: ["Quotient Rule", "First Derivative Test"],
    question: String.raw`Let \(x\) be the real number such that \(\frac{x}{1+x^2+x^4}\) is maximized. Find \(6x^2+1\).`,
    choices: [String.raw`\(\sqrt{11}\)`, String.raw`\(\sqrt{13}\)`, String.raw`\(\sqrt{15}\)`, String.raw`\(\sqrt{17}\)`, "NOTA"], answer: "B",
    solution: String.raw`The denominator is always positive, so a positive input gives a larger value than any nonpositive input. On \(x>0\) the quotient rule gives \(f'(x)=\frac{1-x^2-3x^4}{(1+x^2+x^4)^2}\).

The numerator decreases from \(1\) to negative values and crosses zero exactly once on this interval. Hence the function increases and then decreases, attaining its global maximum where \(3x^4+x^2=1\).

Multiply this equation by \(12\) and add \(1\) to get \(36x^4+12x^2+1=13\). The left side is \((6x^2+1)^2\). Since \(6x^2+1\) is positive, it equals \(\sqrt{13}\).`,
  },
];
