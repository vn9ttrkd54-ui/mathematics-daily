import type { Question } from "@/types/question";

export const muState2025LimitsDerivativesQuestions: Question[] = [
  {
    id: 11284, number: 1161, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 1 },
    topic: "Limits", difficulty: 1, methods: ["Exponential Functions"],
    question: String.raw`Let \(p(x)=\frac{2e^x}{1+e^x}\). Evaluate \(\lim_{x\to\infty}p(x)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(\infty\)`, "NOTA"], answer: "C",
    solution: String.raw`The exponential term dominates the constant in the denominator. To make this precise, divide numerator and denominator by \(e^x\) to obtain \(p(x)=2/(e^{-x}+1)\). As \(x\to\infty\), \(e^{-x}=1/e^x\to0\). Thus the limit is \(2/(0+1)=2\).`,
  },
  {
    id: 11285, number: 1162, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 2 },
    topic: "Differentiability", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`Let \(q(x)=\lvert x+1\rvert-\lvert x-1\rvert\). Evaluate the derivative of \(q(x)\) at \(x=1\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "E",
    solution: String.raw`For \(-1<x<1\) we have \(q(x)=(x+1)-(1-x)=2x\). For \(x>1\) both expressions inside the absolute values are positive, so \(q(x)=(x+1)-(x-1)=2\).

The pieces meet at \(q(1)=2\), but the left derivative is \(2\) and the right derivative is \(0\). These slopes disagree, so the derivative does not exist. None of the four numbers applies.`,
  },
  {
    id: 11286, number: 1163, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 3 },
    topic: "Derivatives", difficulty: 2, methods: ["Mean Value Theorem", "Quadratic Formula"],
    question: String.raw`Let \(r(x)=x^3-6x^2+11x-6\). Determine the sum of all the \(x\)-values that satisfy the conclusion of the Mean Value Theorem for Derivatives for \(r(x)\) on the domain \([2,3]\).`,
    choices: [String.raw`\(\frac{2\sqrt3}3\)`, String.raw`\(\frac{6-\sqrt3}3\)`, String.raw`\(\frac{6+\sqrt3}3\)`, String.raw`\(4\)`, "NOTA"], answer: "C",
    solution: String.raw`Factor \(r(x)=(x-1)(x-2)(x-3)\) to see \(r(2)=r(3)=0\). The secant slope on \([2,3]\) is therefore zero. We need every \(c\) strictly between \(2\) and \(3\) for which \(r'(c)=0\).

The derivative is \(3c^2-12c+11\), whose roots are \((12\pm\sqrt{144-132})/6=(6\pm\sqrt3)/3\). The smaller root is below \(2\), so only the larger root contributes. The sum is \((6+\sqrt3)/3\).`,
  },
  {
    id: 11287, number: 1164, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 4 },
    topic: "Derivatives", difficulty: 1, methods: ["Double-Angle Identity", "Chain Rule"],
    question: String.raw`Let \(s(x)=\sin(x)\sec(\frac x2)\). Evaluate the derivative of \(s(x)\) at \(x=\frac\pi3\).`,
    choices: [String.raw`\(-\frac{\sqrt3}6\)`, String.raw`\(\frac{5\sqrt3}{12}\)`, String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(\frac{2\sqrt3}3\)`, "NOTA"], answer: "C",
    solution: String.raw`Use \(\sin x=2\sin(x/2)\cos(x/2)\) and \(\sec(x/2)=1/\cos(x/2)\). The cosine is nonzero near \(\pi/3\), so \(s(x)=2\sin(x/2)\) there. The chain rule gives \(s'(x)=2\cos(x/2)(1/2)=\cos(x/2)\). Therefore \(s'(\pi/3)=\cos(\pi/6)=\sqrt3/2\).`,
  },
  {
    id: 11288, number: 1165, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 5 },
    topic: "Inverse Functions", difficulty: 2, methods: ["Derivative of Inverse Functions", "Quotient Rule"],
    question: String.raw`Let \(p(x)=\frac{2e^x}{1+e^x}\). Evaluate the derivative of the inverse of \(p(x)\) at \(x=\frac32\).`,
    choices: [String.raw`\(\frac38\)`, String.raw`\(\frac23\)`, String.raw`\(\frac32\)`, String.raw`\(\frac83\)`, "NOTA"], answer: "D",
    solution: String.raw`First find the input \(u\) with \(p(u)=3/2\). Cross multiplication gives \(4e^u=3+3e^u\), so \(e^u=3\) and \(u=\ln3\).

The quotient rule gives \(p'(x)=\frac{2e^x(1+e^x)-2e^{2x}}{(1+e^x)^2}=\frac{2e^x}{(1+e^x)^2}\). Thus \(p'(\ln3)=6/16=3/8\). The inverse derivative is its reciprocal, \((p^{-1})'(3/2)=1/p'(\ln3)=8/3\).`,
  },
  {
    id: 11289, number: 1166, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 6 },
    topic: "Limits", difficulty: 1, methods: ["Absolute Value"],
    question: String.raw`Let \(q(x)=\lvert x+1\rvert-\lvert x-1\rvert\). Evaluate \(\lim_{x\to-\infty}\lvert q(x)\rvert\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, "NOTA"], answer: "D",
    solution: String.raw`As \(x\to-\infty\) we can restrict attention to \(x<-1\). Then \(x+1\) and \(x-1\) are both negative, so \(q(x)=-(x+1)-(-(x-1))=-x-1+x-1=-2\). The requested limit includes an outer absolute value. Since \(\lvert-2\rvert=2\) throughout this interval, the limit is \(2\).`,
  },
  {
    id: 11290, number: 1167, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 7 },
    topic: "Limits", difficulty: 1, methods: ["L'Hopital's Rule", "Chain Rule"],
    question: String.raw`Let \(r(x)=x^3-6x^2+11x-6\). Evaluate \(\lim_{x\to0}\frac{r(3x)-r(2x)}{2x}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac{11}2\)`, String.raw`\(11\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`At \(x=0\) the numerator is \(r(0)-r(0)=0\) and the denominator is zero. Apply L’Hôpital’s rule, taking care of the two inner derivatives, to get \(\lim_{x\to0}\frac{3r'(3x)-2r'(2x)}2\). Since \(r'(x)=3x^2-12x+11\) is continuous, this equals \((3-2)r'(0)/2=11/2\).`,
  },
  {
    id: 11291, number: 1168, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 8 },
    topic: "Limits", difficulty: 1, methods: ["Exponential Limits", "L'Hopital's Rule"],
    question: String.raw`Let \(s(x)=\sin(x)\sec(\frac x2)\). Evaluate \(\lim_{x\to0}(1+s(x))^{\frac1{s(x)}}\).`,
    choices: [String.raw`\(1\)`, String.raw`\(e\)`, String.raw`\(\ln2\)`, String.raw`\(e^2\)`, "NOTA"], answer: "B",
    solution: String.raw`Near zero, \(s(x)=2\sin(x/2)\) tends to \(0\) and \(1+s(x)>0\). Set \(u=s(x)\). The logarithm of the expression is \(\ln(1+u)/u\), which gives the form \(0/0\).

L’Hôpital’s rule gives \(\lim_{u\to0}\frac{1/(1+u)}1=1\). Exponentiating gives the original limit \(e^1=e\).`,
  },
  {
    id: 11292, number: 1169, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 9 },
    topic: "Differentiability", difficulty: 3, methods: ["Quotient Rule"],
    question: String.raw`Let \(p(x)=\frac{2e^x}{1+e^x}\) and \(r(x)=x^3-6x^2+11x-6\). There is some pair \((c,d)\) that makes the piecewise function below differentiable. \(j(x)=\begin{cases}c\cdot p(x)+d&x<2\\r(x)&x\ge2.\end{cases}\) Find \(d\).`,
    choices: [String.raw`\(e^2+1\)`, String.raw`\(\frac{(e^2+1)^2}{2e}\)`, String.raw`\(-\frac{(e^2+1)^2}{2e^2}\)`, String.raw`\(\frac{(e^2+1)^3}{4e^4}\)`, "NOTA"], answer: "A",
    solution: String.raw`At \(x=2\), differentiability requires both matching values and matching slopes. The slope condition is \(cp'(2)=r'(2)\). By the quotient rule \(p'(x)=2e^x/(1+e^x)^2\), while \(r'(2)=3(2)^2-12(2)+11=-1\). Thus \(c=-(1+e^2)^2/(2e^2)\).

Continuity gives \(cp(2)+d=r(2)=0\). Hence \(d=-cp(2)=\frac{(1+e^2)^2}{2e^2}\frac{2e^2}{1+e^2}=e^2+1\).`,
  },
  {
    id: 11293, number: 1170, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 10 },
    topic: "Derivatives", difficulty: 2, methods: ["Parity"],
    question: String.raw`Let \(q(x)=\lvert x+1\rvert-\lvert x-1\rvert\) and \(s(x)=\sin(x)\sec(\frac x2)\). Let \(k(x)=s(x)q(x)\). Calculate the sum \(k'(\frac\pi3)+k'(-\frac\pi3)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\sqrt3\)`, String.raw`\(2\sqrt3\)`, String.raw`\(4\sqrt3\)`, "NOTA"], answer: "A",
    solution: String.raw`Substitution gives \(q(-x)=\lvert x-1\rvert-\lvert x+1\rvert=-q(x)\). Also \(s\) is odd because sine is odd and secant is even. Their product \(k\) is even, so \(k(-x)=k(x)\).

Both factors are differentiable at \(\pm\pi/3\) since these points avoid the corners of \(q\) and the poles of the secant. Differentiating the symmetry identity gives \(-k'(-x)=k'(x)\). The requested values therefore sum to zero.`,
  },
  {
    id: 11294, number: 1171, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 11 },
    topic: "Optimization", difficulty: 2, methods: ["Second Derivative Test"],
    question: String.raw`Find the maximum total surface area of a right cylinder inscribed coaxially within a right circular cone with a radius of \(R\) and a height of four times its radius.`,
    choices: [String.raw`\(\frac14\pi R^2\)`, String.raw`\(\frac34\pi R^2\)`, String.raw`\(\frac83\pi R^2\)`, String.raw`\(\pi R^2\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(r\) and \(h\) be the cylinder’s radius and height. The smaller cone above it has radius \(r\) and height \(4R-h\). Similar triangles give \(r/(4R-h)=R/(4R)=1/4\), so \(h=4R-4r\).

Including both circular bases, the area is \(A=2\pi r^2+2\pi rh=8\pi Rr-6\pi r^2\). Then \(A'=8\pi R-12\pi r=0\) gives \(r=2R/3\). Since \(A''=-12\pi<0\) and this radius lies in \((0,R)\), the maximum is \(8\pi R(2R/3)-6\pi(2R/3)^2=8\pi R^2/3\).`,
  },
  {
    id: 11295, number: 1172, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 12 },
    topic: "Limits", difficulty: 1, methods: [],
    question: String.raw`Evaluate \(\lim_{x\to\infty}\sin\left(\arctan\left(\frac1x\right)\right)\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, "DNE", "NOTA"], answer: "B",
    solution: String.raw`Work from the innermost expression outward. As \(x\to\infty\), \(1/x\to0\). Since arctangent is continuous at \(0\), \(\arctan(1/x)\to\arctan(0)=0\). Sine is also continuous at zero, so the limit is \(\sin(0)=0\).`,
  },
  {
    id: 11296, number: 1173, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 13 },
    topic: "Limits", difficulty: 1, methods: ["Trigonometric Identities"],
    question: String.raw`Evaluate \(\lim_{x\to0}\sin\left(\arctan\left(\frac1x\right)\right)\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(0\)`, String.raw`\(1\)`, "DNE", "NOTA"], answer: "D",
    solution: String.raw`For real \(u\), the angle \(\arctan u\) has positive cosine, so \(\sin(\arctan u)=u/\sqrt{1+u^2}\). With \(u=1/x\) this becomes \(\frac{\lvert x\rvert}{x\sqrt{1+x^2}}\).

For \(x>0\) the expression is \(1/\sqrt{1+x^2}\), which tends to \(1\). For \(x<0\) it is \(-1/\sqrt{1+x^2}\), which tends to \(-1\). The one-sided limits disagree, so the two-sided limit does not exist.`,
  },
  {
    id: 11297, number: 1174, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 14 },
    topic: "Implicit Differentiation", difficulty: 2, methods: ["Nested Functions", "Chain Rule"],
    question: String.raw`Let \(y=e^{x+e^{x+\cdots}}\) for \(x<-1\). Find \(\frac{dy}{dx}\).`,
    choices: [String.raw`\(\frac1{1-y}\)`, String.raw`\(\frac1{1+y}\)`, String.raw`\(\frac y{1-y}\)`, String.raw`\(\frac y{1+y}\)`, "NOTA"], answer: "C",
    solution: String.raw`The nested expression repeats inside the outer exponential, so \(y=e^{x+y}\). For \(x<-1\), starting the iteration at zero produces increasing values bounded above by \(e^{x+1}<1\). Thus the limit exists and \(0<y<1\).

Take logarithms to obtain \(\ln y=x+y\). Implicit differentiation gives \(y'/y=1+y'\). Rearranging yields \((1-y)y'=y\), and since \(y<1\), \(\frac{dy}{dx}=\frac y{1-y}\).`,
  },
  {
    id: 11298, number: 1175, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 15 },
    topic: "Optimization", difficulty: 3, methods: ["Quadratic Formula", "First Derivative Test"],
    question: String.raw`A manufacturer received a shipment of rectangular cardboard sheets, with each sheet having length \(a\) and width \(b\). The manufacturer seeks to cut a small identical square out of each corner of the sheet so that the sides can be folded upwards to create a cardboard box of maximal volume. What is the length of each square cut?`,
    choices: [String.raw`\(\frac{a+b-\sqrt{a^2-ab+b^2}}{12}\)`, String.raw`\(\frac{a+b+\sqrt{a^2-ab+b^2}}{12}\)`, String.raw`\(\frac{a+b-\sqrt{a^2-ab+b^2}}6\)`, String.raw`\(\frac{a+b+\sqrt{a^2-ab+b^2}}6\)`, "NOTA"], answer: "C",
    solution: String.raw`If the square has side \(c\), the box has height \(c\) and base dimensions \(a-2c\) and \(b-2c\). Hence \(V=c(a-2c)(b-2c)=4c^3-2(a+b)c^2+abc\). The feasible interval is \(0<c<\min(a,b)/2\).

Solving \(V'=12c^2-4(a+b)c+ab=0\) by the quadratic formula gives \(c=(a+b\pm\sqrt{a^2-ab+b^2})/6\). The volume is positive inside the interval and zero at both endpoints, so it has an interior maximum.

Since \(V'\) is an upward-opening quadratic, only the smaller root changes the sign from positive to negative. The required side length is \(\frac{a+b-\sqrt{a^2-ab+b^2}}6\).`,
  },
  {
    id: 11299, number: 1176, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 16 },
    topic: "Limits", difficulty: 2, methods: ["Telescoping", "L'Hopital's Rule"],
    question: String.raw`Let \(L=\lim_{x\to0}\sum_{n=1}^{100}\left(\frac{(n+1)^x-n^x}x\right)\). Evaluate \(e^L\).`,
    choices: [String.raw`\(99\)`, String.raw`\(100\)`, String.raw`\(101\)`, String.raw`\(102\)`, "NOTA"], answer: "C",
    solution: String.raw`The sum is finite, so take the limit of each term separately. The numerator tends to \(1-1=0\). By L’Hôpital’s rule its quotient with \(x\) tends to \(\ln(n+1)-\ln n\), since \(\frac d{dx}a^x=a^x\ln a\).

Thus \(L=(\ln2-\ln1)+(\ln3-\ln2)+\cdots+(\ln101-\ln100)\). The intermediate terms cancel, giving \(L=\ln101-\ln1=\ln101\). Therefore \(e^L=101\).`,
  },
  {
    id: 11300, number: 1177, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 18 },
    topic: "Limits", difficulty: 3, methods: ["L'Hopital's Rule", "Product Rule"],
    question: String.raw`Evaluate \(\lim_{x\to0}\frac{x\ln(1+x^2)+2\arctan(x)-2x}{x\tan^2(x)}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac16\)`, String.raw`\(\frac13\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(N(x)=x\ln(1+x^2)+2\arctan x-2x\). Factor the expression as \(\frac{N(x)}{x^3}(\frac{x}{\tan x})^2\). The second factor tends to \(1\), so only the first needs further work.

By the product rule, \(N'(x)=\ln(1+x^2)+\frac{2x^2}{1+x^2}+\frac2{1+x^2}-2=\ln(1+x^2)\). Applying L’Hôpital’s rule to \(N(x)/x^3\) gives \(\ln(1+x^2)/(3x^2)\), still of form \(0/0\). Applying it again gives \(\frac{2x}{6x(1+x^2)}\to1/3\).`,
  },
  {
    id: 11301, number: 1178, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 19 },
    topic: "Limits", difficulty: 3, methods: ["Logarithms", "Taylor's Theorem"],
    question: String.raw`Evaluate \(\lim_{h\to0}\frac{\ln P-2\ln(1+x^2)}{h^2}\), where \(P=1+(x+h)^2+(x-h)^2+(x^2-h^2)^2\).`,
    choices: [String.raw`\(\frac{2-2x^2}{(1+x^2)^2}\)`, String.raw`\(\frac{2+2x^2}{(1+x^2)^2}\)`, String.raw`\(\frac{2-2x^2}{1+x^2}\)`, String.raw`\(\frac{2+2x^2}{1+x^2}\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \((x^2-h^2)^2=(x+h)^2(x-h)^2\), the first logarithm’s argument factors as \((1+(x+h)^2)(1+(x-h)^2)\). Let \(F(x)=\ln(1+x^2)\). The numerator is \(F(x+h)-2F(x)+F(x-h)\).

Expand \(F(x\pm h)=F(x)\pm hF'(x)+h^2F''(x)/2+o(h^2)\). Constant and linear terms cancel, so after division by \(h^2\) the limit is \(F''(x)\). Since \(F'(x)=2x/(1+x^2)\), the quotient rule gives \(F''(x)=\frac{2(1+x^2)-4x^2}{(1+x^2)^2}=\frac{2-2x^2}{(1+x^2)^2}\).`,
  },
  {
    id: 11302, number: 1179, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 20 },
    topic: "Optimization", difficulty: 3, methods: ["Pythagorean Theorem", "Second Derivative Test"],
    question: String.raw`Standing on a riverbank, Chick is trying to make his way across the \(1\) kilometer wide river to his friend Herbie, who is \(10\) kilometers along the opposite bank from the point directly across from Chick. Chick can run at a speed of \(5\) kilometers per hour, but can only swim at \(3\) kilometers per hour. To reach Herbie as fast as possible, how many kilometers should Chick run?`,
    choices: [String.raw`\(9.00\)`, String.raw`\(9.25\)`, String.raw`\(9.50\)`, String.raw`\(9.75\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(r\) be the distance run along the bank. The swim must cover \(10-r\) kilometers parallel to the bank and \(1\) kilometer across it, so its length is \(\sqrt{1+(10-r)^2}\). The travel time is \(T(r)=r/5+\sqrt{1+(10-r)^2}/3\).

Differentiating gives \(T'(r)=1/5-(10-r)/(3\sqrt{1+(10-r)^2})\). Set \(u=10-r\). At a critical point \(3\sqrt{1+u^2}=5u\), so \(u>0\). Squaring gives \(9+9u^2=25u^2\) and hence \(u=3/4\).

Since \(T''(r)=1/(3(1+(10-r)^2)^{3/2})>0\), this minimizes time. Chick should run \(10-3/4=9.25\) kilometers.`,
  },
  {
    id: 11303, number: 1180, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 21 },
    topic: "Limits", difficulty: 2, methods: ["Taylor Series"],
    question: String.raw`Evaluate \(\lim_{x\to0}\frac{x^2\sin(x)-x\cos(x)+x}{(\ln(1+x))^3}\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac12\)`, String.raw`\(1\)`, String.raw`\(\frac32\)`, "NOTA"], answer: "D",
    solution: String.raw`Write the numerator as \(x^2\sin x+x(1-\cos x)\). Near zero, \(\sin x=x+O(x^3)\) and \(1-\cos x=x^2/2+O(x^4)\). Thus the numerator is \(x^3+x^3/2+O(x^5)=3x^3/2+O(x^5)\).

Since \(\ln(1+x)=x+O(x^2)\), the denominator is \(x^3(1+O(x))\). Divide both by \(x^3\) and let \(x\to0\) to obtain \((3/2)/1=3/2\).`,
  },
  {
    id: 11304, number: 1181, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 22 },
    topic: "Limits", difficulty: 4, methods: ["Mean Value Theorem", "Comparison Test"],
    question: String.raw`Evaluate \(\lim_{x\to\infty}\sum_{n=2}^\infty\allowbreak\Bigl(\bigl(x^n+\frac1n x^{n-1}\bigr)^{1/n}-x\Bigr)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(\frac{\pi^2}6\)`, String.raw`\(\infty\)`, "NOTA"], answer: "E",
    solution: String.raw`For \(x>0\) factor out \(x\) to get \(a_n(x)=x((1+1/(nx))^{1/n}-1)\). The mean value theorem applied to \(t^{1/n}\) between \(1\) and \(1+1/(nx)\) gives \(a_n(x)=\frac1{n^2}\xi^{1/n-1}\) for some \(\xi\) between those endpoints.

For fixed \(n\), \(\xi\to1\) as \(x\to\infty\), so \(a_n(x)\to1/n^2\). Also \(0\le a_n(x)\le1/n^2\) since \(\xi\ge1\) and the exponent is negative. Thus every tail is bounded uniformly by the corresponding convergent tail of \(\sum1/n^2\), allowing the limit to pass through the sum.

The result is \(\sum_{n=2}^\infty1/n^2=\pi^2/6-1\) by the Basel sum. The missing \(n=1\) term makes this different from choice C, so none of the listed values is correct.`,
  },
  {
    id: 11305, number: 1182, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 23 },
    topic: "Derivatives", difficulty: 2, methods: ["Double-Angle Identity", "Power Rule"],
    question: String.raw`Define \(D^{(n)}(f(x),g(x))\) for non-negative integer \(n\) and arbitrary functions \(f(x)\) and \(g(x)\) to be the \(n\)th derivative of \(f(x)\) with respect to \(g(x)\). For example, \(D^{(1)}(e^x,x)=e^x\) and \(D^{(0)}(f(x),g(x))=f(x)\). Evaluate \(D^{(2)}(\sin(x)\sin(2x),\cos(x))\).`,
    choices: [String.raw`\(-12\cos(x)\)`, String.raw`\(-3\cos^2(x)+1\)`, String.raw`\(-6\cos^2(x)+\frac32\)`, String.raw`\(-2\cos^3(x)+2\cos(x)\)`, "NOTA"], answer: "A",
    solution: String.raw`Since the derivative is with respect to \(\cos x\), put \(u=\cos x\). Use \(\sin(2x)=2\sin x\cos x\) to write \(\sin x\sin(2x)=2\sin^2x\cos x=2(1-u^2)u=2u-2u^3\).

The first derivative with respect to \(u\) is \(2-6u^2\) and the second is \(-12u\). Replacing \(u\) by \(\cos x\) gives \(-12\cos x\).`,
  },
  {
    id: 11306, number: 1183, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 24 },
    topic: "Derivatives", difficulty: 3, methods: ["Partial Fractions", "Power Rule"],
    question: String.raw`Define \(D^{(n)}(f(x),g(x))\) for non-negative integer \(n\) and arbitrary functions \(f(x)\) and \(g(x)\) to be the \(n\)th derivative of \(f(x)\) with respect to \(g(x)\). For example, \(D^{(1)}(e^x,x)=e^x\) and \(D^{(0)}(f(x),g(x))=f(x)\). Evaluate \(D^{(n)}(\frac x{x^2+3x+2},x)\).`,
    choices: [String.raw`\((-1)^n(n!)((x+2)^{-(n+1)}-(x+1)^{-(n+1)})\)`, String.raw`\((-1)^n(n!)(2(x+2)^{-(n+1)}-(x+1)^{-(n+1)})\)`, String.raw`\((-1)^n(n!)(2(x+2)^{-(n+1)}+2(x+1)^{-(n+1)})\)`, String.raw`\((-1)^n(n!)((x+2)^{-(n+1)}+2(x+1)^{-(n+1)})\)`, "NOTA"], answer: "B",
    solution: String.raw`Factor the denominator as \((x+1)(x+2)\) and use \(x=2(x+1)-(x+2)\). This gives \(\frac x{x^2+3x+2}=\frac2{x+2}-\frac1{x+1}\).

Each derivative of \((x+c)^{-1}\) lowers the exponent by one. The successive multipliers are \(-1,-2,\ldots,-n\), whose product is \((-1)^nn!\). Thus the \(n\)th derivative is \((-1)^nn!(2(x+2)^{-(n+1)}-(x+1)^{-(n+1)})\). The same expression gives the original function for \(n=0\).`,
  },
  {
    id: 11307, number: 1184, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 25 },
    topic: "Differential Equations", difficulty: 3, methods: ["Nested Functions", "Separation of Variables", "Integration"],
    question: String.raw`Define \(D^{(n)}(f(x),g(x))\) for non-negative integer \(n\) and arbitrary functions \(f(x)\) and \(g(x)\) to be the \(n\)th derivative of \(f(x)\) with respect to \(g(x)\). For example, \(D^{(1)}(e^x,x)=e^x\) and \(D^{(0)}(f(x),g(x))=f(x)\). Let \(y=D^{(1)}(\tan(x),\allowbreak D^{(1)}(\tan(x),\allowbreak D^{(1)}(\tan(x),\ldots)))\) with \(y(0)=0\). Interpret the nesting as \(y=D^{(1)}(\tan(x),y)\) on \(0<x<\pi/2\), taking the positive branch continuous at \(0\). Find \(y'(\frac\pi4)\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac1{\sqrt2}\)`, String.raw`\(1\)`, String.raw`\(\sqrt2\)`, "NOTA"], answer: "D",
    solution: String.raw`The repeated inner expression is \(y\), so \(y=d(\tan x)/dy\). By the chain rule \(yy'=\sec^2x\), or \(y\,dy=d(\tan x)\). Integrating gives \(y^2/2=\tan x+C\). Continuity and \(y(0)=0\) give \(C=0\).

The positive branch is \(y=\sqrt{2\tan x}\). The sign matters because the negative branch would also approach zero. Using \(y'=\sec^2x/y\) at \(\pi/4\) yields \(y'(\pi/4)=2/\sqrt2=\sqrt2\).`,
  },
  {
    id: 11308, number: 1185, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 26 },
    topic: "Derivatives", difficulty: 2, methods: ["Power Rule"],
    question: String.raw`Define \(D^{(n)}(f(x),g(x))\) for non-negative integer \(n\) and arbitrary functions \(f(x)\) and \(g(x)\) to be the \(n\)th derivative of \(f(x)\) with respect to \(g(x)\). For example, \(D^{(1)}(e^x,x)=e^x\) and \(D^{(0)}(f(x),g(x))=f(x)\). Let \(a(x)=\lim_{n\to\infty}\sum_{i=0}^n\allowbreak D^{(i)}(\sin(\frac\pi6),x)\allowbreak\frac{x^{2i+1}}{(2i+1)!}\). Evaluate \(a(\frac\pi6)\).`,
    choices: [String.raw`\(\frac{\pi}{12}\)`, String.raw`\(\frac12\)`, String.raw`\(\frac\pi6\)`, String.raw`\(\frac{\sqrt3}2\)`, "NOTA"], answer: "A",
    solution: String.raw`Although the odd powers resemble a sine series, the expression being differentiated is the constant \(\sin(\pi/6)=1/2\). Thus every derivative with \(i\ge1\) vanishes.

The zeroth derivative is the original constant, so each partial sum equals \(D^{(0)}(\sin(\pi/6),x)\cdot x^1/1!=x/2\). Its limit is \(a(x)=x/2\), giving \(a(\pi/6)=\pi/12\).`,
  },
  {
    id: 11309, number: 1186, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 27 },
    topic: "Limits", difficulty: 4, methods: ["Chain Rule", "Product Rule", "Exponential Limits"],
    question: String.raw`Define \(D^{(n)}(f(x),g(x))\) for non-negative integer \(n\) and arbitrary functions \(f(x)\) and \(g(x)\) to be the \(n\)th derivative of \(f(x)\) with respect to \(g(x)\). For example, \(D^{(1)}(e^x,x)=e^x\) and \(D^{(0)}(f(x),g(x))=f(x)\). Let \(b(x)=\lim_{n\to\infty}e^{-nx}\prod_{i=0}^n\allowbreak D^{(1)}(e^xx^n,x^n)\) for \(x>0\). Find \(\ln(b'(2))\).`,
    choices: [String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(4+\ln2\)`, String.raw`\(6+2\ln2\)`, "NOTA"], answer: "C",
    solution: String.raw`This practice version uses a first derivative and normalizes the product by \(e^{-nx}\) because the intended solution differentiates once and retains just one factor of \(e^x\).

Differentiate the two functions with respect to \(x\) and divide to get \(\frac{d(e^xx^n)}{d(x^n)}=\frac{e^xx^n+ne^xx^{n-1}}{nx^{n-1}}=e^x(1+x/n)\). There are \(n+1\) identical factors, so the normalized product equals \(e^{-nx}e^{(n+1)x}(1+x/n)^{n+1}=e^x(1+x/n)^{n+1}\).

As \(n\to\infty\), \((1+x/n)^n\to e^x\) and the extra factor tends to \(1\). Hence \(b(x)=e^{2x}\), so \(b'(2)=2e^4\) and \(\ln(b'(2))=4+\ln2\).`,
  },
  {
    id: 11310, number: 1187, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 28 },
    topic: "Probability", difficulty: 4, methods: ["Tangency", "Quotient Rule"],
    question: String.raw`Let \(f(x)=\frac{x^2-1}{x^2+1}\) and let \(h\) be a uniformly randomly chosen number from the interval \((-3,0)\cup(0,3)\). Express the probability that the \(y\)-intercept of the normal line to \(f(x)\) at \(x=h\) will be less than \(3\) in the form \(\frac{\sqrt[b]a}c\), where \(a,b\), and \(c\) are positive integers and the fraction is in simplest form. Find the product \(abc\).`,
    choices: [String.raw`\(30\)`, String.raw`\(60\)`, String.raw`\(90\)`, String.raw`\(120\)`, "NOTA"], answer: "B",
    solution: String.raw`By the quotient rule \(f'(x)=4x/(x^2+1)^2\). The normal slope at \(h\ne0\) is \(-1/f'(h)\), so setting \(x=0\) in \(y-f(h)=-(x-h)/f'(h)\) gives intercept \(f(h)+h/f'(h)=\frac{h^2-1}{h^2+1}+\frac{(h^2+1)^2}4\).

Put \(u=h^2+1>1\). The inequality becomes \(1-2/u+u^2/4<3\). Multiplying by \(4u\) and factoring gives \(u^3-8u-8=(u+2)(u^2-2u-4)<0\). Since \(u+2>0\), this reduces to \((u-1)^2<5\), or \(h^4<5\).

By symmetry, favorable values have total length \(2\sqrt[4]5\) in a set of length \(6\). The probability is \(\sqrt[4]5/3\), giving \(abc=5\cdot4\cdot3=60\).`,
  },
  {
    id: 11311, number: 1188, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 29 },
    topic: "Polar", difficulty: 4, methods: ["Tangency", "Trigonometric Identities"],
    question: String.raw`Polar curves of the form \(r=k_1e^{\theta\tan k_2}\) for constants \(k_1\) and \(k_2\) are termed equiangular spirals. For the two equiangular spirals \(r=ae^{\theta\tan b}\) and \(r=ae^{\theta\cot b}\) with \(1\le a<10\) and \(\frac\pi4<b<\frac\pi2\), consider the tangent lines to the curves at a given value of \(\theta_1\). Calculate the measure of the acute angle formed between these two lines. In choice D, let \(u=\tan(b+\theta_1)\) and \(v=\tan(\frac\pi2-b+\theta_1)\).`,
    choices: [String.raw`\(\frac\pi2\)`, String.raw`\(2b-\frac\pi2\)`, String.raw`\(\tan(\frac\pi2-b-\theta_1)\)`, String.raw`\(\arctan\left(\frac{u+v}{1-uv}\right)\)`, "NOTA"], answer: "B",
    solution: String.raw`For a polar curve, differentiate \((r\cos\theta,r\sin\theta)\). The tangent vector is \(r'(\cos\theta,\sin\theta)+r(-\sin\theta,\cos\theta)\). Its radial and perpendicular components are \(r'\) and \(r\), so when both are positive the tangent makes angle \(\arctan(r/r')\) with the outward radius.

For the first spiral \(r'=r\tan b\), so this angle is \(\arctan(\cot b)=\pi/2-b\). For the second, \(r'=r\cot b\), giving \(\arctan(\tan b)=b\). The common radial angle \(\theta_1\) cancels on subtraction.

Since \(\pi/4<b<\pi/2\), their positive difference \(b-(\pi/2-b)=2b-\pi/2\) is acute.`,
  },
  {
    id: 11312, number: 1189, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Limits & Derivatives", questionNumber: 30 },
    topic: "Optimization", difficulty: 4, methods: ["Determinant", "First Derivative Test"],
    question: String.raw`Let Art’s position in the Cartesian plane be represented by \(A\), Bill’s position by \(B\), and the origin by \(O\). From times \(t=2\) to \(t=3\), inclusive, the positions of points \(A\) and \(B\) can be parameterized as \((3t^2-15t,-5t)\) and \((5t^2-27,t^3-10)\), respectively. Within which of the following time intervals does the maximum value of the area of triangle \(\triangle ABO\) occur?`,
    choices: [String.raw`\([2,2.2]\)`, String.raw`\((2.2,2.4]\)`, String.raw`\((2.4,2.6]\)`, String.raw`\((2.6,2.8]\)`, "NOTA"], answer: "D",
    solution: String.raw`By the shoelace formula, twice the area is \(\lvert F(t)\rvert\), where \(F(t)=(3t^2-15t)(t^3-10)+5t(5t^2-27)=3t^5-15t^4+25t^3-30t^2+15t\).

Differentiate to get \(F'(t)=15(t^4-4t^3+5t^2-4t+1)\). The polynomial in parentheses is \((t-1)^4-t^2=(t^2-3t+1)(t^2-t+1)\). The second factor is always positive, and the first has roots \((3\pm\sqrt5)/2\).

Only \(t_*=(3+\sqrt5)/2\) lies in \([2,3]\). The function \(F\) decreases up to \(t_*\) and then increases. Since \(F(2)=-34\) and \(F(3)=-36\), it is negative throughout, so its absolute value is greatest at its minimum. Thus the area is greatest at \(t_*\approx2.618\), in \((2.6,2.8]\).`,
  },
];
