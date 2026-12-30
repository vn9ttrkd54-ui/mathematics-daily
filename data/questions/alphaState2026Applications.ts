import type { Question } from "@/types/question";

export const alphaState2026ApplicationsQuestions: Question[] = [
  {
    id: 21141, number: 1078, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 1 },
    topic: "Sequences and Series", difficulty: 2, methods: [],
    question: String.raw`Jordan wants to buy a new laptop that costs \(800\) dollars. She decides to save money every week by putting away \(20\) dollars more each week than the previous week. The first week, she saves \(40\) dollars. After how many weeks of putting away money will Jordan first be able to afford the laptop?`,
    choices: [String.raw`\(6\)`, String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(9\)`, "NOTA"], answer: "C",
    solution: String.raw`Jordan saves \(a_n=40+20(n-1)=20+20n\) dollars in week \(n\). The savings form an arithmetic sequence, so the total after \(n\) weeks is the number of terms times the average of the first and last terms. This gives \(S_n=\frac n2(40+20+20n)=10n^2+30n\).

After seven weeks she has \(S_7=700\) dollars. After eight weeks she has \(S_8=880\) dollars. Since the total increases each week, she first reaches the \(800\)-dollar goal in week \(8\).`,
  },
  {
    id: 21142, number: 1079, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 2 },
    topic: "Inequalities", difficulty: 1, methods: [],
    question: String.raw`A cell phone company’s monthly plan charges a \(25\)-dollar base fee plus \(0.10\) dollars for every megabyte of data used. What is the greatest number of megabytes that can be used in a month if a cell phone user does not want to spend more than \(75\) dollars?`,
    choices: [String.raw`\(50\)`, String.raw`\(100\)`, String.raw`\(250\)`, String.raw`\(500\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(x\) be the number of megabytes used in the month. The total cost must satisfy \(25+0.10x\le75\). Subtract the base fee to get \(0.10x\le50\). Dividing both sides by the positive cost per megabyte gives \(x\le500\). Using exactly \(500\) megabytes costs \(25+50=75\) dollars, so the bound is attainable.`,
  },
  {
    id: 21143, number: 1080, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 3 },
    topic: "Matrices", difficulty: 1, methods: ["Row Operations"],
    question: String.raw`A coffee shop sells three types of drinks, espresso, latte, and cappuccino. One morning, the shop sold \(10\) drinks, made \(30\) dollars in revenue, and sold a total of \(23\) ounces of coffee. Let \(x,y,z\) be the numbers of espressos, lattes, and cappuccinos sold that morning. The shop owner wrote the matrix equation \(\begin{pmatrix}1&1&1\\2&4&3\\2&3&2\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}10\\30\\23\end{pmatrix}\). Which statement is true?`,
    choices: [String.raw`One espresso has a revenue of \(4\) dollars.`, "Three cappuccinos were sold.", "A latte uses the most coffee of the three drinks.", "A cappuccino makes the most revenue of the three drinks.", "NOTA"], answer: "C",
    solution: String.raw`The second row gives revenues of \(2,4,3\) dollars for an espresso, latte, and cappuccino, respectively. This rules out A and D. The last row gives \(2,3,2\) ounces of coffee, respectively, so a latte uses the most coffee.

To check B, subtract twice the first row from the third to obtain \(y=23-20=3\). Subtract twice the first row from the second to get \(2y+z=10\). Thus \(z=4\), so four cappuccinos were sold.`,
  },
  {
    id: 21144, number: 1081, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 4 },
    topic: "Limits", difficulty: 1, methods: ["Asymptotes"],
    question: String.raw`The number of penguins on an island can be modeled by \(p(t)=\frac{mt^2+2}{3t^2+1}\) for time \(t\ge0\) in years. Many years from now, the population will approach \(3000\) penguins. What is \(m\)?`,
    choices: [String.raw`\(1000\)`, String.raw`\(3000\)`, String.raw`\(6000\)`, String.raw`\(9000\)`, "NOTA"], answer: "D",
    solution: String.raw`The long-term population is the limit of \(p(t)\) as \(t\to\infty\). Divide both numerator and denominator by \(t^2\) to write \(p(t)=\frac{m+2/t^2}{3+1/t^2}\). The terms \(2/t^2\) and \(1/t^2\) both tend to zero, leaving \(m/3\). Thus \(m/3=3000\), which gives \(m=9000\).`,
  },
  {
    id: 21145, number: 1082, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 5 },
    topic: "Trigonometry", difficulty: 1, methods: ["Sum-to-Product Identity"],
    question: String.raw`Two speakers are placed in a room and emit pure tones at different frequencies. The first speaker emits a wave \(y_1(t)=\sin(440\pi t)\) and the second speaker emits a wave \(y_2(t)=\sin(460\pi t)\), where \(t\) is the time in seconds. The combined sound wave is given by \(y(t)=y_1(t)+y_2(t)\). Which of the following is equivalent to \(y(t)\)?`,
    choices: [String.raw`\(\sin(450\pi t)\allowbreak\cos(10\pi t)\)`, String.raw`\(2\sin(10\pi t)\allowbreak\cos(450\pi t)\)`, String.raw`\(\sin(45\pi t)\allowbreak\cos(10\pi t)\)`, String.raw`\(2\sin(450\pi t)\allowbreak\cos(10\pi t)\)`, "NOTA"], answer: "D",
    solution: String.raw`Use the sum-to-product identity \(\sin A+\sin B=2\sin\left(\frac{A+B}{2}\right)\cos\left(\frac{A-B}{2}\right)\). Take \(A=460\pi t\) and \(B=440\pi t\). The average of the arguments is \(450\pi t\) and half their difference is \(10\pi t\). Substituting gives \(y(t)=2\sin(450\pi t)\cos(10\pi t)\).`,
  },
  {
    id: 21146, number: 1083, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 6 },
    topic: "Complex Numbers", difficulty: 2, methods: ["De Moivre's Theorem"],
    question: String.raw`Which of the following is not a solution to the equation \(z^6+1=0\)?`,
    choices: [String.raw`\(\frac{\sqrt3}2+\frac12i\)`, String.raw`\(\frac{\sqrt3}2-\frac12i\)`, String.raw`\(-i\)`, String.raw`\(-\frac12-\frac{\sqrt3}2i\)`, "NOTA"], answer: "D",
    solution: String.raw`We need \(z^6=-1\), so \(z\) has modulus \(1\). If its argument is \(\theta\), De Moivre’s theorem gives \(6\theta=\pi+2k\pi\), or \(\theta=(2k+1)\pi/6\).

Choices A, B, and C have arguments \(\pi/6,-\pi/6,-3\pi/6\), respectively, all odd multiples of \(\pi/6\). Choice D has argument \(4\pi/3=8\pi/6\). Its sixth power has argument \(8\pi\) and equals \(1\), so D is the exception.`,
  },
  {
    id: 21147, number: 1084, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 7 },
    topic: "Probability", difficulty: 3, methods: [],
    question: String.raw`The tech company jWatch makes digital watches. Based on historical data, a fixed proportion of all watches are defective. A quality control manager selects \(5\) watches independently at random. The manager will reject the batch if at least \(2\) defective watches are in the sample. The probability that the batch is rejected is \(\frac{47}{128}\). How many defective watches would be expected in a sample of \(100\)?`,
    choices: [String.raw`\(20\)`, String.raw`\(25\)`, String.raw`\(30\)`, String.raw`\(40\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(p\) be the probability that a watch is defective. The batch is accepted if there are zero defects or exactly one defect, which can occur in any of five positions. Thus \((1-p)^5+5p(1-p)^4=1-\frac{47}{128}=\frac{81}{128}\).

Factor the left side as \((1-p)^4(1+4p)\). Trying \(p=1/4\) gives \((3/4)^4\cdot2=81/128\). Increasing \(p\) strictly increases the chance of at least two defects, so this is the unique rate. The expected count is \(100p=25\).`,
  },
  {
    id: 21148, number: 1085, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 8 },
    topic: "Conic Sections", difficulty: 2, methods: ["Substitution"],
    question: String.raw`An art gallery wants to inscribe a rectangular canvas in an elliptical frame, with the sides parallel to the axes of the ellipse. The frame is \(40\) cm across and \(30\) cm tall. Let \(x\) be the horizontal distance in centimeters from the center of the frame to the right edge of the canvas. Which of the following represents the area \(A(x)\) of the canvas in square centimeters?`,
    choices: [String.raw`\(A(x)=3x\sqrt{400-x^2}\)`, String.raw`\(A(x)=6x\sqrt{225-x^2}\)`, String.raw`\(A(x)=3x\sqrt{225-x^2}\)`, String.raw`\(A(x)=\frac34x\sqrt{400-x^2}\)`, "NOTA"], answer: "A",
    solution: String.raw`The ellipse has horizontal and vertical semiaxes \(20\) and \(15\) cm. With the center at the origin, its equation is \(\frac{x^2}{400}+\frac{y^2}{225}=1\). The upper right vertex has positive height \(y=15\sqrt{1-x^2/400}=\frac34\sqrt{400-x^2}\).

By symmetry the canvas is \(2x\) wide and \(2y\) tall. Its area is \(4xy=3x\sqrt{400-x^2}\) square centimeters.`,
  },
  {
    id: 21149, number: 1086, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 9 },
    topic: "Logs and Exponents", difficulty: 1, methods: [],
    question: String.raw`The function \(f(t)=300\log_2(t+2)-15\) is used to model the number of students at a school after \(t\) years. What is the average rate of change in students per year from the second year to the sixth year?`,
    choices: [String.raw`\(50\)`, String.raw`\(75\)`, String.raw`\(150\)`, String.raw`\(300\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(\log_2 8=3\) and \(\log_2 4=2\), the two enrollment values are \(f(6)=300(3)-15=885\) and \(f(2)=300(2)-15=585\). This is an increase of \(885-585=300\) students over \(6-2=4\) years. The average rate of change is \(\frac{f(6)-f(2)}{6-2}=\frac{300}{4}=75\) students per year.`,
  },
  {
    id: 21150, number: 1087, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 10 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Distance Formula"],
    question: String.raw`A defense agency is tracking an unidentified aerial object using two radar stations located \(10\) kilometers apart along a straight east-west axis. Station \(A\) is located at \((0,0)\) and Station \(B\) is located at \((10,0)\). Each station measures the distance to the object at the same moment. Station \(A\) measures the object to be exactly \(13\) kilometers away and Station \(B\) measures the object to be exactly \(17\) kilometers away. If \((x,y)\) is the location of the object, what is the greatest possible value of \(xy\)?`,
    choices: [String.raw`\(4\sqrt{21}\)`, String.raw`\(4\sqrt{42}\)`, String.raw`\(2\sqrt{21}\)`, String.raw`\(2\sqrt{42}\)`, "NOTA"], answer: "D",
    solution: String.raw`The two distance equations are \(x^2+y^2=13^2\) and \((x-10)^2+y^2=17^2\). Subtract the first from the second to eliminate both squared terms. This gives \(100-20x=289-169=120\), so \(x=-1\).

Substitute into the first equation to get \(y^2=168\), or \(y=\pm2\sqrt{42}\). Since \(x\) is negative, the negative value of \(y\) gives the larger product, \(xy=2\sqrt{42}\).`,
  },
  {
    id: 21151, number: 1088, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 11 },
    topic: "Vectors", difficulty: 2, methods: ["Pythagorean Theorem"],
    question: String.raw`A drone is flying across a field to reach a supply drop located due east. Its initial velocity relative to the air is \(\langle24,0\rangle\) meters per second. A steady wind has velocity vector \(\langle-6,8\rangle\) meters per second, where east and north are positive. At what angle must the drone aim to stay on course to reach the supply drop while maintaining its airspeed?`,
    choices: [String.raw`\(\tan^{-1}\left(\frac1{2\sqrt2}\right)\) south of east`, String.raw`\(\tan^{-1}\left(\frac{\sqrt2}2\right)\) south of east`, String.raw`\(\tan^{-1}\left(\frac1{2\sqrt2}\right)\) east of south`, String.raw`\(\tan^{-1}\left(\frac{\sqrt2}2\right)\) east of south`, "NOTA"], answer: "A",
    solution: String.raw`Let \(\langle x,y\rangle\) be the new velocity relative to the air. Adding the wind gives a ground velocity of \(\langle x-6,y+8\rangle\). Flying due east requires \(y=-8\) and \(x>6\).

The airspeed is \(24\), so \(x^2+(-8)^2=24^2\). Thus \(x=\sqrt{512}=16\sqrt2\). The heading is south of east, and the tangent of its angle below the horizontal is \(\frac8{16\sqrt2}=\frac1{2\sqrt2}\). The required angle is \(\tan^{-1}\left(\frac1{2\sqrt2}\right)\) south of east.`,
  },
  {
    id: 21152, number: 1089, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 12 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`At an amusement park, a nighttime show uses three spotlights that rotate at constant speed. The total brightness at time \(t\) in seconds is given by \(B(t)=4\sin\left(\frac{\pi t}{6}\right)+\cos\left(\frac{\pi t}{18}\right)+\sin\left(\frac{\pi t}{15}\right)\). After how many seconds will the entire light show’s brightness pattern first repeat?`,
    choices: [String.raw`\(120\)`, String.raw`\(150\)`, String.raw`\(180\)`, String.raw`\(240\)`, "NOTA"], answer: "C",
    solution: String.raw`A sinusoid with angular frequency \(\omega\) has period \(2\pi/\omega\). The three periods are \(2\pi/(\pi/6)=12\), \(2\pi/(\pi/18)=36\), and \(2\pi/(\pi/15)=30\) seconds.

For the entire pattern to repeat, each distinct frequency must return to its original phase. Since \(12\) divides \(36\), we need the least common multiple of \(36=2^2\cdot3^2\) and \(30=2\cdot3\cdot5\). This is \(2^2\cdot3^2\cdot5=180\) seconds.`,
  },
  {
    id: 21153, number: 1090, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 13 },
    topic: "Optimization", difficulty: 2, methods: ["AM-GM"],
    question: String.raw`A jet’s fuel efficiency (in miles per gallon) is given by \(E(v)=\frac{2400}{v}+0.06v\), where \(v>0\) is the speed (in miles per hour). Which statement is true about \(E(v)\)?`,
    choices: [String.raw`The minimum fuel efficiency occurs at a speed of \(100\) miles per hour.`, String.raw`The minimum fuel efficiency is \(24\) miles per gallon.`, String.raw`As \(v\to\infty\), \(E(v)\to2400\).`, String.raw`As \(v\to0^+\), \(E(v)\to0.06\).`, "NOTA"], answer: "B",
    solution: String.raw`Both terms are positive and their product is \(2400(0.06)=144\). By AM-GM, \(E(v)\ge2\sqrt{144}=24\). Equality holds when the two terms are equal, so \(\frac{2400}{v}=0.06v\) gives \(v^2=40000\) and \(v=200\).

As \(v\to\infty\), the second term grows without bound. As \(v\to0^+\), the first term grows without bound. Thus only the statement that the minimum is \(24\) miles per gallon is true.`,
  },
  {
    id: 21154, number: 1091, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 14 },
    topic: "Logs and Exponents", difficulty: 2, methods: ["Logarithms"],
    question: String.raw`The equation \(T_2=T_1\left(\frac{P_2}{P_1}\right)^{(\gamma-1)/\gamma}\) gives the final temperature \(T_2\) of a gas in terms of the initial temperature \(T_1\), the final pressure \(P_2\), the initial pressure \(P_1\), and the heat capacity ratio \(\gamma\). Which of the following represents an expression for \(\gamma\)? Assume all quantities are positive and \(P_2\ne P_1\).`,
    choices: [String.raw`\(\gamma=\frac{\ln(P_2/P_1)}{\ln(P_2T_1/(P_1T_2))}\)`, String.raw`\(\gamma=\frac{\ln(P_2/P_1)}{\ln(P_2T_2/(P_1T_1))}\)`, String.raw`\(\gamma=\frac{\ln(T_2/T_1)}{\ln(P_2T_1/(P_1T_2))}\)`, String.raw`\(\gamma=\frac{\ln(P_2/P_1)}{\ln(P_1T_1/(P_2T_2))}\)`, "NOTA"], answer: "A",
    solution: String.raw`Divide by \(T_1\) and take natural logarithms. The power rule gives \(\ln(T_2/T_1)=\frac{\gamma-1}{\gamma}\ln(P_2/P_1)\). Multiply by \(\gamma\) and collect terms to get \(\gamma[\ln(P_2/P_1)-\ln(T_2/T_1)]=\ln(P_2/P_1)\).

The difference in brackets is the logarithm of the quotient of the two ratios. Dividing by this difference gives \(\gamma=\frac{\ln(P_2/P_1)}{\ln(P_2T_1/(P_1T_2))}\).`,
  },
  {
    id: 21155, number: 1092, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 15 },
    topic: "Combinatorics", difficulty: 2, methods: ["Mathematical Induction"],
    question: String.raw`Kristal draws chords between \(n\) points on a circle such that no three chords meet at a single interior point and every pair of points is connected by a distinct chord. Kristal conjectures that there are \(R(n)=1+\binom n2+\binom n4\) regions created interior to the circle, for \(n\ge1\). Which of the following is not a step in a proof by induction using the smallest allowed value of \(n\) as the single base case?`,
    choices: [String.raw`Show that \(R(1)=1\) for the base case.`, String.raw`Show that \(R(2)=2\) for the base case.`, String.raw`Assume there are \(1+\binom k2+\binom k4\) regions for \(k\) points.`, String.raw`Show there are \(1+\binom{k+1}2+\binom{k+1}4\) regions for \(k+1\) points.`, "NOTA"], answer: "B",
    solution: String.raw`The claim begins at \(n=1\). One point gives no chords and leaves the disk in one region, as \(1+\binom12+\binom14=1\). Thus A is the base case.

For the induction step, assume the formula holds for \(k\) points and use that assumption to prove it for \(k+1\) points. These are C and D. While \(R(2)=2\) is true, starting at \(2\) alone would leave \(n=1\) unproved, so B is the exception.`,
  },
  {
    id: 21156, number: 1093, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 16 },
    topic: "Sequences and Series", difficulty: 2, methods: ["Infinite Geometric Series"],
    question: String.raw`The first swing of a pendulum is \(24\) inches and each swing (forward or backward) is \(p\%\) of the previous swing. If the pendulum travels a total distance of \(10\) feet before coming to rest, what is \(p\)?`,
    choices: [String.raw`\(90\)`, String.raw`\(80\)`, String.raw`\(75\)`, String.raw`\(64\)`, "NOTA"], answer: "B",
    solution: String.raw`Convert the total distance to \(10\cdot12=120\) inches. The swing lengths are \(24,24r,24r^2,\ldots\), where \(r=p/100\) is the fraction retained after each swing. The finite total requires \(0\le r<1\).

Summing the infinite geometric series gives \(120=\frac{24}{1-r}\), so \(1-r=24/120=1/5\). Thus \(r=4/5\) and \(p=100r=80\).`,
  },
  {
    id: 21157, number: 1094, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 17 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Logarithms"],
    question: String.raw`Suppose the world’s population grows continuously at a constant rate of \(0.93\%\) per year. Which of the following represents the time in years that it will take the world’s population to quadruple?`,
    choices: [String.raw`\(\frac{2\ln2}{0.93}\)`, String.raw`\(\frac{2\ln5}{0.93}\)`, String.raw`\(\frac{2\ln2}{0.0093}\)`, String.raw`\(\frac{2\ln5}{0.0093}\)`, "NOTA"], answer: "C",
    solution: String.raw`Convert the annual percentage to a decimal, \(0.93/100=0.0093\). Under continuous growth the population after \(t\) years is \(P(t)=P_0e^{0.0093t}\). To quadruple, we need \(4P_0=P_0e^{0.0093t}\).

Divide by \(P_0\) and take natural logarithms to get \(0.0093t=\ln4=2\ln2\). Thus \(t=\frac{2\ln2}{0.0093}\) years.`,
  },
  {
    id: 21158, number: 1095, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 18 },
    topic: "Polar", difficulty: 2, methods: ["Symmetry"],
    question: String.raw`Alice wanted to make a design for her company. She created the graph of \(r=4\sin^2\theta\cos^2\theta\) in polar coordinates. Consider the following statements.

I. Alice’s design is symmetric about \(\theta=0\).

II. Alice’s design is symmetric about \(\theta=\frac{\pi}{2}\).

III. Alice’s design is symmetric about the pole.

Which statement(s) are true?`,
    choices: ["I only", "II only", "I and III only", "II and III only", "NOTA"], answer: "E",
    solution: String.raw`Write the radius as \(r=(2\sin\theta\cos\theta)^2=\sin^2(2\theta)\). Reflection across the horizontal axis replaces \(\theta\) by \(-\theta\), giving \(\sin^2(-2\theta)=r\). Reflection across the vertical axis replaces \(\theta\) by \(\pi-\theta\), giving \(\sin^2(2\pi-2\theta)=r\).

For symmetry about the pole, add \(\pi\) to \(\theta\). Again \(\sin^2(2\theta+2\pi)=r\). All three statements are true, which is absent from A through D. Choose NOTA.
[[solution-diagram:alpha-states26-a2-18]]`,
  },
  {
    id: 21159, number: 1096, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 19 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Each day, the depth in feet of water on a dock can be modeled by \(f(t)=4\sin\left(\frac{\pi}{12}t\right)+7\), where \(t\) is the number of hours after midnight. Between what times will the depth of water on the dock be at least \(9\) feet?`,
    choices: ["Between 2:00 am and 10:00 am", "From midnight to 2:00 am and from 10:00 am to midnight", "Between 10:00 am and 2:00 pm", "Between 2:00 pm and 10:00 pm", "NOTA"], answer: "A",
    solution: String.raw`Subtract \(7\) from both sides of \(f(t)\ge9\) and divide by \(4\) to get \(\sin(\pi t/12)\ge1/2\). During one day \(0\le t<24\), so the argument runs through one full cycle. Sine is at least \(1/2\) from \(\pi/6\) through \(5\pi/6\).

Multiply \(\pi/6\le\pi t/12\le5\pi/6\) by \(12/\pi\) to obtain \(2\le t\le10\). This corresponds to 2:00 am through 10:00 am, including the endpoints.`,
  },
  {
    id: 21160, number: 1097, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 3, methods: ["Substitution"],
    question: String.raw`An engineer uses the function \(f(x)=200\sin^2\left(\frac{\pi x}{24}\right)+100\sin\left(\frac{\pi x}{24}\right)\) to model the side profile of a roller coaster track, where \(x\) and \(f(x)\) are measured in meters. The track goes underground whenever \(f(x)<0\). For how many values of \(x\) on \((0,50)\) will the coaster go from above ground to underground as \(x\) increases?`,
    choices: [String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(4\)`, String.raw`\(6\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(s=\sin(\pi x/24)\). Factoring gives \(f(x)=100s(2s+1)\), which is negative precisely when \(-1/2<s<0\). The sine has period \(48\) in \(x\). It is negative on \((24,48)\) and positive elsewhere in the interval except at its zeros.

Within \((24,48)\) it equals \(-1/2\) at arguments \(7\pi/6\) and \(11\pi/6\), giving \(x=28\) and \(44\). Thus the coaster is underground on \((24,28)\) and \((44,48)\). It enters at \(24\) and \(44\), for two crossings.`,
  },
  {
    id: 21161, number: 1098, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 21 },
    topic: "Probability", difficulty: 3, methods: ["Conditional Probability"],
    question: String.raw`You are blindfolded and presented with two bags, each containing a single six-sided die. Bag A contains a fair die but Bag B contains a biased die so that the number \(6\) has probability \(\frac12\) and the remaining values (\(1\) through \(5\)) are equally likely to be rolled. You choose one bag at random, roll the die inside it three times, and observe the values \(6,3,6\) rolled. What is the probability that you chose Bag B?`,
    choices: [String.raw`\(\frac9{10}\)`, String.raw`\(\frac58\)`, String.raw`\(\frac{13}{16}\)`, String.raw`\(\frac{27}{32}\)`, "NOTA"], answer: "D",
    solution: String.raw`In Bag B each of the values \(1\) through \(5\) has probability \(\frac{1/2}{5}=\frac1{10}\). The probability of the observed sequence given Bag B is \(\frac12\cdot\frac1{10}\cdot\frac12=\frac1{40}\). Given Bag A it is \((1/6)^3=1/216\).

Both bags have prior probability \(1/2\), so this common factor cancels when we divide the probability of the sequence from B by the total probability of the sequence. The result is \(\frac{1/40}{1/40+1/216}=\frac{216}{256}=\frac{27}{32}\).`,
  },
  {
    id: 21162, number: 1099, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 22 },
    topic: "Trigonometry", difficulty: 2, methods: ["Arc Length"],
    question: String.raw`A pebble on the ground gets stuck in the tread of a \(28\)-inch diameter bicycle tire. Let \(d\) represent the linear distance (in inches) the wheel has traveled along straight, level ground since the pebble got stuck. Assuming the tire rolls without slipping, which of the following functions represents the height \(h\) (in inches) of the pebble off the ground in terms of \(d\)?`,
    choices: [String.raw`\(h(d)=14\cos(14d)+14\)`, String.raw`\(h(d)=-14\cos\left(\frac d{14}\right)+14\)`, String.raw`\(h(d)=-14\sin\left(\frac d{14}\right)+14\)`, String.raw`\(h(d)=-14\sin\left(\frac{\pi d}{14}\right)\)`, "NOTA"], answer: "B",
    solution: String.raw`The wheel has radius \(14\) inches, so its center stays \(14\) inches above the ground. Rolling a distance \(d\) turns the wheel through an angle \(\theta\) satisfying \(d=14\theta\) by the arc length formula.

The pebble starts directly below the center. Its vertical displacement from the center is therefore \(-14\cos\theta\). Adding the center’s height gives \(h(d)=14-14\cos(d/14)\), which starts at zero as required.`,
  },
  {
    id: 21163, number: 1100, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 23 },
    topic: "Optimization", difficulty: 4, methods: ["Completing the Square"],
    question: String.raw`Norman builds a window \(ABCDE\) whose glass is made from a rectangle and an equilateral triangle on top of the rectangle as shown. The total perimeter of the window \(ABCDE\) is \(P\). The maximum area of the window is \(\frac{m+\sqrt n}{q}P^2\) for positive integers \(m,n,q\) with \(n\) squarefree. What is \(m+n+q\)?`,
    illustration: { src: "/questions/alpha-states26-a2-23.svg", alt: "The window has a rectangular lower part ACDE with vertical sides AE and CD. The equilateral triangular top ABC has its apex B above the midpoint of AC.", width: 170, height: 292 },
    choices: [String.raw`\(121\)`, String.raw`\(132\)`, String.raw`\(139\)`, String.raw`\(141\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(AB=AC=BC=x\) and \(AE=y\). The perimeter is \(3x+2y=P\), so \(y=(P-3x)/2\). Adding the rectangle and triangle areas gives \(A=xy+\frac{\sqrt3}4x^2=\frac P2x-\frac{6-\sqrt3}4x^2\).

Set \(c=6-\sqrt3\). Completing the square yields \(A=\frac{P^2}{4c}-\frac c4(x-P/c)^2\). The maximum occurs at \(x=P/c\), which is feasible because \(c>3\) gives \(0<x<P/3\).

Rationalizing, \(\frac{1}{4(6-\sqrt3)}=\frac{6+\sqrt3}{4(36-3)}=\frac{6+\sqrt3}{132}\). Therefore \(m+n+q=6+3+132=141\).`,
  },
  {
    id: 21164, number: 1101, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 24 },
    topic: "Analytic Geometry", difficulty: 2, methods: ["Distance Formula"],
    question: String.raw`A transportation engineer is designing a circular roundabout. Based on the scale of the drawing, the roundabout passes through points \(A(-4,-2)\), \(B(-2,-6)\), and \(C(4,6)\). What is the perimeter of the roundabout?`,
    choices: [String.raw`\(14\pi\)`, String.raw`\(10\pi\sqrt2\)`, String.raw`\(5\pi\sqrt2\)`, String.raw`\(50\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`Write the circle as \((x-h)^2+(y-k)^2=r^2\). The squared distances from the center to \(A,B,C\) are equal. Subtracting the equation for \(B\) from that for \(A\) gives \(4h-8k-20=0\). Subtracting the one for \(C\) from that for \(B\) gives \(12h+24k-12=0\).

Thus \(h-2k=5\) and \(h+2k=1\), so \(h=3\) and \(k=-1\). Using \(A\), we get \(r^2=(-7)^2+(-1)^2=50\). The perimeter is \(2\pi r=10\pi\sqrt2\).`,
  },
  {
    id: 21165, number: 1102, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 25 },
    topic: "Logs and Exponents", difficulty: 2, methods: [],
    question: String.raw`Newton’s Law of Cooling states that \(T=T_a+(T_0-T_a)e^{kt}\). Here, \(T_0\) is the initial temperature, \(T_a\) is the surrounding temperature, and \(T\) is the temperature at time \(t\). A room has a constant temperature of \(75^\circ\mathrm F\). When a warm pie with temperature \(175^\circ\mathrm F\) is left to cool in the room, the temperature of the pie is \(79^\circ\mathrm F\) after two hours. In the same room, assuming the same cooling constant \(k\), how many hours would it take a \(200^\circ\mathrm F\) cookie to cool to \(76^\circ\mathrm F\)?`,
    choices: [String.raw`\(2.5\)`, String.raw`\(3\)`, String.raw`\(3.5\)`, String.raw`\(4\)`, "NOTA"], answer: "B",
    solution: String.raw`Measure \(t\) in hours. For the pie, \(79-75=(175-75)e^{2k}\), so \(e^{2k}=4/100=1/25\). Taking the positive square root gives \(e^k=1/5\). Thus the temperature difference from the room is multiplied by \(1/5\) each hour.

For the cookie we need \(76-75=(200-75)(1/5)^t\). Rearranging gives \(5^t=125=5^3\), so it takes \(3\) hours.`,
  },
  {
    id: 21166, number: 1103, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 26 },
    topic: "Logs and Exponents", difficulty: 1, methods: ["Geometric Sequence"],
    question: String.raw`The frequency \(f(n)\) of the \(n\)th key on a piano is given by \(f(n)=27.5(\sqrt[12]{2})^{n-1}\), where \(n\ge1\). A perfect fifth spans seven semitone steps, from key \(n\) to key \(n+7\). What is the ratio of the higher frequency to the lower frequency of a perfect fifth?`,
    choices: [String.raw`\(2^{7/12}\)`, String.raw`\(2^{2/3}\)`, String.raw`\(2^{5/12}\)`, String.raw`\(2^{1/3}\)`, "NOTA"], answer: "A",
    solution: String.raw`Each step to the next key multiplies the frequency by \(\sqrt[12]{2}\). In the ratio \(\frac{f(n+7)}{f(n)}\), the common factor \(27.5\) cancels. Subtracting exponents gives \((n+6)-(n-1)=7\), so the ratio is \((\sqrt[12]{2})^7=(2^{1/12})^7=2^{7/12}\). The starting key does not affect this ratio.`,
  },
  {
    id: 21167, number: 1104, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 27 },
    topic: "Geometry", difficulty: 1, methods: ["Arc Length"],
    question: String.raw`The Space Needle in Seattle has a restaurant at the top. The restaurant rotates at a rate of one revolution per hour. A person sits \(21\) meters from the center of the restaurant. How many minutes must pass for them to have traveled \(14\pi\) meters along their circular path?`,
    choices: [String.raw`\(12\)`, String.raw`\(15\)`, String.raw`\(18\)`, String.raw`\(20\)`, "NOTA"], answer: "D",
    solution: String.raw`The person moves along a circle of radius \(21\) meters, so one revolution covers \(2\pi(21)=42\pi\) meters in \(60\) minutes. The required distance is \(\frac{14\pi}{42\pi}=\frac13\) of the circumference. At a constant rate the elapsed time is the same fraction of an hour, or \(\frac13(60)=20\) minutes.`,
  },
  {
    id: 21168, number: 1105, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 28 },
    topic: "Trigonometry", difficulty: 3, methods: [],
    question: String.raw`A plane is flying \(2500\) feet above sea level toward a mountain. The pilot notices the top of the mountain has an angle of elevation of \(20^\circ\). To avoid the peak of the mountain, the pilot immediately changes the angle of elevation of the plane to \(25^\circ\). The airspeed of the plane is \(120\) miles per hour. After \(5\) minutes, the plane is directly above the mountain’s peak. Assuming no wind, in miles, how far above the peak does the plane fly? Recall \(1\) mile \(=5280\) feet.`,
    choices: [String.raw`\(10\sin(25^\circ)\allowbreak(\tan(25^\circ)-\tan(20^\circ))\)`, String.raw`\(10\cos(25^\circ)\allowbreak(\tan(25^\circ)-\tan(20^\circ))\)`, String.raw`\(\frac{125}{265}+10\cos(25^\circ)\allowbreak(\tan(25^\circ)-\tan(20^\circ))\)`, String.raw`\(\frac{125}{265}+10\sin(25^\circ)\allowbreak(\tan(25^\circ)+\tan(20^\circ))\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(P\) and \(P'\) be the initial and final plane locations, \(Q\) the peak, and \(R\) the point below \(Q\) level with \(P\). In \(5/60\) hour the plane flies \(PP'=120(5/60)=10\) miles. The horizontal distance is \(PR=10\cos25^\circ\).

Measured from the same starting altitude, the plane rises \(P'R=PR\tan25^\circ\) and the peak is \(QR=PR\tan20^\circ\) higher than \(P\). Subtracting gives \(P'Q=10\cos25^\circ(\tan25^\circ-\tan20^\circ)\) miles. The original altitude cancels.
[[solution-diagram:alpha-states26-a2-28]]`,
  },
  {
    id: 21169, number: 1106, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 29 },
    topic: "Trigonometry", difficulty: 4, methods: ["Law of Sines", "Law of Cosines", "Heron's Formula"],
    question: "The integer side lengths of a triangle are in arithmetic progression and the largest angle’s measure is twice the smallest. What is the smallest possible area of the triangle?",
    choices: [String.raw`\(\frac74\sqrt6\)`, String.raw`\(\frac74\sqrt7\)`, String.raw`\(\frac{15}4\sqrt6\)`, String.raw`\(\frac{15}4\sqrt7\)`, "NOTA"], answer: "D",
    solution: String.raw`Write the side lengths as \(a,a+d,a+2d\) with \(d>0\) since an equilateral triangle fails the angle condition. Let the smallest angle be \(\theta\). The law of sines gives \(\frac{a+2d}{a}=\frac{\sin2\theta}{\sin\theta}=2\cos\theta\).

The law of cosines also gives \(2\cos\theta=\frac{(a+d)^2+(a+2d)^2-a^2}{(a+d)(a+2d)}=\frac{a+5d}{a+2d}\). Equating yields \((a+2d)^2=a(a+5d)\), so \(4d^2=ad\) and \(a=4d\).

The lengths are \(4d,5d,6d\). At the smallest positive integer \(d=1\), the smallest and largest angles have cosines \(3/4\) and \(1/8=2(3/4)^2-1\), confirming the angle condition. Area scales as \(d^2\), so this triangle minimizes it. With semiperimeter \(15/2\), Heron’s formula gives \(\sqrt{\frac{15}2\cdot\frac72\cdot\frac52\cdot\frac32}=\frac{15}4\sqrt7\).`,
  },
  {
    id: 21170, number: 1107, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Applications", questionNumber: 30 },
    topic: "Trigonometry", difficulty: 2, methods: ["Arc Length"],
    question: String.raw`Chris runs clockwise around a circular track at a constant speed of \(4\) meters per second. It takes Chris \(48\) seconds to complete one lap of the track. From his starting point, it takes \(8\) seconds to reach the northernmost point of the track. Create a coordinate system with the center of the track at the origin and the northernmost point of the track along the positive \(y\)-axis. What are his coordinates in meters after \(16\) seconds?`,
    choices: [String.raw`\(\left(\frac{48}{\pi},\frac{48\sqrt3}{\pi}\right)\)`, String.raw`\(\left(\frac{24\sqrt2}{\pi},\frac{24\sqrt2}{\pi}\right)\)`, String.raw`\(\left(\frac{24\sqrt3}{\pi},\frac{24}{\pi}\right)\)`, String.raw`\(\left(\frac{48\sqrt3}{\pi},\frac{48}{\pi}\right)\)`, "NOTA"], answer: "D",
    solution: String.raw`The circumference is \(4\cdot48=192\) meters, so the radius is \(192/(2\pi)=96/\pi\). Chris is at the top at \(t=8\), where his polar angle is \(\pi/2\). In the next \(8\) seconds he travels \(8/48=1/6\) of a lap clockwise.

His angle at \(t=16\) is therefore \(\pi/2-2\pi/6=\pi/6\). Multiplying \((\cos(\pi/6),\sin(\pi/6))=(\sqrt3/2,1/2)\) by the radius gives \(\left(\frac{48\sqrt3}{\pi},\frac{48}{\pi}\right)\).`,
  },
];
