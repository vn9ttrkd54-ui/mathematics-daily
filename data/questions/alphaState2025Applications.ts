import type { Question } from "@/types/question";

export const alphaState2025ApplicationsQuestions: Question[] = [
  {
    id: 21321, number: 1258, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 1 },
    topic: "Geometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    question: String.raw`Avery the Banker is building a bank in the shape of a cube with side length of \(3\). He wants to encase his bank in a spherical globe so that Tom the Thief can’t rob him of his riches. What is the volume of the smallest sphere he can circumscribe around his bank?`,
    choices: [String.raw`\(9\pi\)`, String.raw`\(9\pi\sqrt2\)`, String.raw`\(18\pi\)`, String.raw`\(18\pi\sqrt2\)`, "NOTA"], answer: "E",
    solution: String.raw`The face diagonal has length \(\sqrt{3^2+3^2}=3\sqrt2\). Joining opposite vertices through the cube adds a third perpendicular edge, so the space diagonal is \(\sqrt{(3\sqrt2)^2+3^2}=3\sqrt3\).

Any enclosing sphere must have at least this diameter. Centering it at the cube’s center with radius \(3\sqrt3/2\) puts all eight vertices on the sphere. Its volume is \(\frac43\pi(\frac{3\sqrt3}{2})^3=\frac{27\pi\sqrt3}{2}\), which is absent from the choices.`,
  },
  {
    id: 21322, number: 1259, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 2 },
    topic: "Sequences and Series", difficulty: 2, methods: ["Geometric Series"],
    question: String.raw`Avery the Banker found a magical genie who gave him two pills to choose from: a red pill, and a blue pill. If he eats the red pill the genie will give him \(100{,}000\) dollars. If he instead eats the blue pill, he will get \(10\) dollars today, \(20\) dollars tomorrow, and so on with the amount he receives each day doubling. Counting today as day \(1\), after how many whole days will eating the blue pill give Avery the Banker more money than if he had taken the red pill?`,
    choices: [String.raw`\(12\)`, String.raw`\(14\)`, String.raw`\(15\)`, String.raw`\(17\)`, "NOTA"], answer: "B",
    solution: String.raw`The sum after \(n\) days if he eats the blue pill is \(10(1+2+4+\cdots+2^{n-1})=10(2^n-1)\). We want \(10(2^n-1)>100{,}000\), or \(2^n>10{,}001\). Since \(2^{13}=8192\) and \(2^{14}=16{,}384\), the first total above the red pill’s payment occurs on day \(14\).`,
  },
  {
    id: 21323, number: 1260, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 3 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Upon seeing Avery, Richardo randomly gets triggered. To calm himself he decides to evaluate some trigonometric functions. What is \(\sin(\frac\pi6)+\sec(\frac\pi3)+\tan(\frac\pi4)\)?`,
    choices: [String.raw`\(\frac72\)`, String.raw`\(3\)`, String.raw`\(1+\sqrt3\)`, String.raw`\(\frac{\sqrt2}2+\sqrt3\)`, "NOTA"], answer: "A",
    solution: String.raw`The special angles give \(\sin(\pi/6)=1/2\) and \(\tan(\pi/4)=1\). Secant is the reciprocal of cosine, so \(\sec(\pi/3)=1/\cos(\pi/3)=1/(1/2)=2\). Summing the three terms gives \(\frac12+2+1=\frac72\).`,
  },
  {
    id: 21324, number: 1261, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 4 },
    topic: "Trigonometry", difficulty: 1, methods: [],
    question: String.raw`Richardo goes on many rampages due to his anger issues which cause his anger levels to fluctuate daily. Richardo’s anger levels can be modeled by the following function: \(f(x)=3\sin(\frac\pi7 x-\frac\pi3)+4\). What is the sum of the period and amplitude of \(f(x)\)?`,
    choices: [String.raw`\(7\)`, String.raw`\(9\)`, String.raw`\(10\)`, String.raw`\(17\)`, "NOTA"], answer: "D",
    solution: String.raw`For \(y=a\sin(bx-c)+d\) the amplitude is \(\lvert a\rvert\) and the period is \(2\pi/\lvert b\rvert\). The horizontal and vertical shifts change neither quantity. Here the period is \(2\pi/(\pi/7)=14\) and the amplitude is \(3\), resulting in a sum of \(17\).`,
  },
  {
    id: 21325, number: 1262, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 5 },
    topic: "Sequences and Series", difficulty: 3, methods: ["Arc Length", "Infinite Geometric Series"],
    question: String.raw`Monkey Boy is swinging back and forth on the trees like a maniac with a vine that is \(5\) meters long. He starts at a \(54^\circ\) angle to the vertical but due to drag he only swings \(20\%\) as far after each swing (a swing is defined as starting and ending at the same spot). Assume the first swing reaches \(54^\circ\) on the opposite side before returning. If Monkey Boy never gets tired and keeps swinging for the rest of eternity, how many meters will he swing?`,
    choices: [String.raw`\(6\pi\)`, String.raw`\(\frac{15\pi}2\)`, String.raw`\(12\pi\)`, String.raw`\(15\pi\)`, "NOTA"], answer: "B",
    solution: String.raw`The arc from the starting position to the vertical is \(\frac{54}{360}\cdot2\pi(5)=\frac{3\pi}{2}\) meters. Getting to the opposite extreme covers two such arcs, and getting back covers two more. The first full swing therefore has length \(4\cdot3\pi/2=6\pi\).

Each subsequent swing covers \(20\%=1/5\) as much distance. The infinite geometric series has sum \(\frac{6\pi}{1-1/5}=\frac{15\pi}{2}\) meters.`,
  },
  {
    id: 21326, number: 1263, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 6 },
    topic: "Complex Numbers", difficulty: 2, methods: ["Conjugates"],
    question: String.raw`Ahan has many imaginary friends. He asks his imaginary friends to each give him a complex number so he can take the product of them. However, he realizes he doesn’t know how to do that. Help out Ahan and evaluate \(\lvert(1+i)(1+3i)(1-2i)(1-i)\rvert\).`,
    choices: [String.raw`\(5\sqrt2\)`, String.raw`\(10\sqrt2\)`, String.raw`\(10\sqrt3\)`, String.raw`\(15\sqrt3\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(1+i\) and \(1-i\) are conjugates, multiply them first to get \(1-i^2=2\). The other factors give \((1+3i)(1-2i)=1-2i+3i-6i^2=7+i\). Thus the entire product is \(14+2i\). Its magnitude is \(\sqrt{14^2+2^2}=\sqrt{200}=10\sqrt2\).`,
  },
  {
    id: 21327, number: 1264, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 7 },
    topic: "Geometry", difficulty: 2, methods: [],
    question: String.raw`As a banker, Avery is very strict about punctuality. He has a meeting with Nick tomorrow at 10:30 to discuss details regarding his recent transactions. Nick was busy listening to his Taylor Swift playlist and arrived \(4\) minutes late at 10:34. What is the degree measure of the smaller angle between the hands at 10:34?`,
    choices: [String.raw`\(79\)`, String.raw`\(96\)`, String.raw`\(113\)`, String.raw`\(120\)`, "NOTA"], answer: "C",
    solution: String.raw`On the clock the \(10\) is at minute mark \(50\). The difference from minute mark \(34\) is \(16\) marks, each worth \(360^\circ/60=6^\circ\), for a separation of \(96^\circ\).

In \(34\) minutes the hour hand has also moved \(\frac{34}{60}\cdot30^\circ=17^\circ\) toward \(11\), farther from the minute hand. This gives \(96^\circ+17^\circ=113^\circ\). Since this is below \(180^\circ\), it is the smaller angle.`,
  },
  {
    id: 21328, number: 1265, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 8 },
    topic: "Logs and Exponents", difficulty: 2, methods: [],
    question: String.raw`Nick places \(10{,}000\) dollars in Avery’s bank because he is financially intelligent. However, he wasn’t smart enough to realize the bank used interest compounded annually instead of simple interest. He believes he will have \(13{,}000\) dollars in three years, but how much money would actually be in Nick’s account in three years at the same annual rate?`,
    choices: [String.raw`\(13000\)`, String.raw`\(13200\)`, String.raw`\(16000\)`, String.raw`\(16384\)`, "NOTA"], answer: "E",
    solution: String.raw`Nick expects a gain of \(13{,}000-10{,}000=3{,}000\) dollars in three years. Simple interest would pay \(1{,}000\) dollars each year, giving an annual rate of \(1{,}000/10{,}000=10\%\).

With annual compounding the balance multiplies by \(1.10\) three times, so it becomes \(10{,}000(1.10)^3=13{,}310\) dollars. None of the amounts listed agrees.`,
  },
  {
    id: 21329, number: 1266, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 9 },
    topic: "Algebra", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Nick’s intelligence quotient (IQ) is jointly proportional to the square of the number of books he has read in the past week and the cube root of the volume of his brain. His IQ is \(90\) when he has read \(4\) books in the past week and his brain has a volume of \(27\). However, he reads \(6\) books the next week and drinks a magical potion that causes his brain to grow to a volume of \(64\). What is his IQ now?`,
    choices: [String.raw`\(135\)`, String.raw`\(180\)`, String.raw`\(270\)`, String.raw`\(420\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(I=kb^2\sqrt[3]V\), where \(b\) counts the books, \(V\) is the volume and \(k\) is constant. The first week gives \(90=k\cdot4^2\cdot3=48k\), so \(k=15/8\). The new volume has cube root \(4\), giving \(I=\frac{15}8\cdot6^2\cdot4=270\).`,
  },
  {
    id: 21330, number: 1267, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 10 },
    topic: "Systems of Equations", difficulty: 2, methods: ["Substitution"],
    question: String.raw`Big Brain Nick’s cranium is \(20\%\) Smart Water. According to scientists, IQ is maximized at \(60\) liters of a \(30\%\) Smart Water solution. Doctor Fishy Rishi prescribed him a \(10\%\) solution and \(60\%\) solution of Smart Water. Currently the volume of his cranium is \(40\) liters. Using a combination of the prescribed medications, how many liters of the \(10\%\) solution would he have to use to get the optimal brain?`,
    choices: [String.raw`\(4\)`, String.raw`\(8\)`, String.raw`\(12\)`, String.raw`\(16\)`, "NOTA"], answer: "A",
    solution: String.raw`Initially there are \(40(0.20)=8\) liters of Smart Water. The target contains \(60(0.30)=18\) liters, so the added \(20\) liters must contain \(10\) liters of Smart Water.

Let \(a\) liters come from the \(10\%\) solution and \(20-a\) from the \(60\%\) solution. Then \(0.10a+0.60(20-a)=10\), so \(12-0.50a=10\). Solving gives \(a=4\) liters.`,
  },
  {
    id: 21331, number: 1268, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 11 },
    topic: "Algebra", difficulty: 2, methods: [],
    question: String.raw`Audi the Engineer is cutting a massive rod to make minirods so he can build his funky car. He can cut up the rod into \(16\) minirods in \(5\) minutes. However, he needs to make \(160\) minirods to complete his car. How long will it take in minutes for him to construct all the minirods needed to fully complete his car given that he works at a constant rate and cuts one piece at a time?`,
    choices: [String.raw`\(50\)`, String.raw`\(51\)`, String.raw`\(52\)`, String.raw`\(53\)`, "NOTA"], answer: "D",
    solution: String.raw`Starting with one rod, each cut increases the total number of pieces by one. Making \(16\) pieces therefore requires \(15\) cuts in \(5\) minutes, a rate of \(3\) cuts per minute. Making \(160\) pieces from one rod requires \(159\) cuts, which takes \(159/3=53\) minutes.`,
  },
  {
    id: 21332, number: 1269, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 12 },
    topic: "Geometry", difficulty: 3, methods: ["Angle Bisector Theorem", "Law of Cosines"],
    question: String.raw`Audi’s car is shaped like the triangle \(ABC\) with side lengths \(AB=5\), \(BC=6\), and \(AC=7\). Because he is an expert engineer he decides to chop the car from \(A\) to a point \(D\) lying on \(BC\) such that \(AD\) bisects angle \(BAC\). What is the length of the cut Audi makes \(AD\)?`,
    choices: [String.raw`\(\frac52\)`, String.raw`\(\frac{\sqrt{15}}7\)`, String.raw`\(\frac{\sqrt{105}}4\)`, String.raw`\(\frac72\)`, "NOTA"], answer: "E",
    solution: String.raw`From the angle bisector theorem \(BD:DC=5:7\). Their sum is \(6\), so \(BD=5/2\) and \(DC=7/2\). Let \(AD=x\). Since \(\angle ADB\) and \(\angle ADC\) are supplementary, their cosines are negatives of each other.

Apply the law of cosines in the two triangles to get \(\frac{x^2+25/4-25}{5x}=-\frac{x^2+49/4-49}{7x}\). Multiplying by \(35x\) gives \(7(x^2-75/4)=-5(x^2-147/4)\), so \(12x^2=315\). Thus \(x^2=105/4\) and \(x=\sqrt{105}/2\). The listed radical in C has denominator \(4\), so none of the choices matches.`,
  },
  {
    id: 21333, number: 1270, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 13 },
    topic: "Algebra", difficulty: 3, methods: [],
    question: String.raw`Because Avery’s Bank is so humongous, he has to take a long flight of stairs to get to his office at the top of the building. He walks \(14\) stairs up and then three stairs down. He then walks a third of the remaining steps before taking a break and going back down two steps since he dropped his phone. Finally, he walks a fifth of the remaining steps up before realizing it’s a holiday and he’s only halfway to his office. How many steps total is it from the ground to Avery the Banker’s office?`,
    choices: [String.raw`\(98\)`, String.raw`\(105\)`, String.raw`\(128\)`, String.raw`\(148\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(t\) be the total number of stairs. After going up \(14\) and down \(3\), he stands on step \(11\) with \(t-11\) left. After walking a third of these and dropping back two, he stands on step \(11+(t-11)/3-2=(t+16)/3\).

He then climbs a fifth of what remains, ending at \(\frac{t+16}3+\frac15(t-\frac{t+16}3)=\frac{7t+64}{15}\). This equals \(t/2\), so \(14t+128=15t\) and \(t=128\). His successive positions are \(11\), \(50\), \(48\) and \(64\), exactly halfway.`,
  },
  {
    id: 21334, number: 1271, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 14 },
    topic: "Geometry", difficulty: 2, methods: ["Pythagorean Theorem"],
    question: String.raw`Audi the Therapist is forcing Richardo to manage his anger issues by confronting what he hates most: apple juice. Terrence pours Richardo some juice into a paper conical topless cup with a radius of \(3\) and a height of \(4\). Refusing to drink the juice, Richardo goes into a fitful rage and tears the cup in a straight line from the rim to the tip, unfolding it into a circular sector. What is the radius of the sector?`,
    choices: [String.raw`\(5\)`, String.raw`\(12\)`, String.raw`\(13\)`, String.raw`\(15\)`, "NOTA"], answer: "A",
    solution: String.raw`The cup’s slant height is the hypotenuse of a right triangle with legs equal to its radius and height. This gives \(\ell=\sqrt{3^2+4^2}=5\). Unrolling the paper preserves every straight segment from the tip to the rim, so the sector has radius \(5\).

As a check, its arc length is the rim circumference \(6\pi\). The sector angle is \(6\pi/5\) radians and its area is \(\frac12(5)(6\pi)=15\pi\), equal to the cone’s lateral area.`,
  },
  {
    id: 21335, number: 1272, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 15 },
    topic: "Algebra", difficulty: 3, methods: [],
    question: String.raw`In Bomar, citizens take pride in themselves for always telling the truth and celebrate their candor on Truth Day which always falls on a weekday. One fine day when you are visiting Bomar, a citizen tells you the following statements:

• If today is Wednesday, then today is Truth Day.

• Tuesday and Thursdays are not Truth Day.

• If today is not Monday, then Friday is Truth Day.

• If today is Monday or Tuesday, then today is the day before Truth Day.

• Today is not Truth Day.

You also know today is not a weekend day. What day is today in Bomar?`,
    choices: ["Monday", "Tuesday", "Wednesday", "Thursday", "NOTA"], answer: "D",
    solution: String.raw`The first and last statements rule out Wednesday. If today were Monday, the fourth statement would make Tuesday Truth Day, contradicting the second statement.

Since today is not Monday, the third statement makes Friday Truth Day. Today cannot be Friday by the last statement. Tuesday would require Wednesday to be Truth Day by the fourth statement, contradicting Friday. Only Thursday remains, and Thursday with Friday as Truth Day satisfies all five statements.`,
  },
  {
    id: 21336, number: 1273, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 16 },
    topic: "Trigonometry", difficulty: 2, methods: ["Double-Angle Identity"],
    question: String.raw`Ahan is once again having trouble doing math. This time he needs your help to simplify an expression. Help him out by simplifying \((\cos2x)(\tan x+\cot x)\).`,
    choices: [String.raw`\(\cot2x\)`, String.raw`\(\csc2x\)`, String.raw`\(2\cot2x\)`, String.raw`\(2\csc2x\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(\tan x+\cot x=\frac{\sin x}{\cos x}+\frac{\cos x}{\sin x}=\frac{\sin^2x+\cos^2x}{\sin x\cos x}\). The numerator is \(1\) and the denominator is \(\sin(2x)/2\). Multiplying by \(\cos2x\) gives \(\frac{2\cos2x}{\sin2x}=2\cot2x\) wherever the original expression is defined.`,
  },
  {
    id: 21337, number: 1274, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 17 },
    topic: "Polynomials", difficulty: 3, methods: ["Remainder Theorem"],
    question: String.raw`Fishy Rishi is thinking of a function \(f(x)\) that is a monic quartic polynomial. He tells \(f(1)=1,f(2)=4,f(3)=9,f(4)=16\). Fishy Rishi is a curious person and wants to know everything there is to know, so he asks you what is \(f(5)\)?`,
    choices: [String.raw`\(25\)`, String.raw`\(34\)`, String.raw`\(36\)`, String.raw`\(49\)`, "NOTA"], answer: "D",
    solution: String.raw`Notice that \(f(x)=x^2\) at \(x=1,2,3,4\). The polynomial \(f(x)-x^2\) still has degree four and leading coefficient one. Its four distinct roots therefore determine it completely as \((x-1)(x-2)(x-3)(x-4)\).

Setting \(x=5\) gives \(f(5)-25=4\cdot3\cdot2\cdot1=24\), hence \(f(5)=49\).`,
  },
  {
    id: 21338, number: 1275, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 18 },
    topic: "Conic Sections", difficulty: 3, methods: ["Eccentricity"],
    question: String.raw`Terrence the Polar Bear has moved into Santa’s house where Vijay the elf makes cookies for him. The cookies are shaped in an ellipse with the polar equation \(r=\frac{16}{5-3\sin(\theta)}\). Terrence can only eat rectangles, so he cuts out a rectangle from the cookie with each of the latus recta being side lengths. What is the area of this rectangular piece?`,
    choices: [String.raw`\(\frac{15}2\)`, String.raw`\(15\)`, String.raw`\(\frac{96}5\)`, String.raw`\(\frac{192}5\)`, "NOTA"], answer: "D",
    solution: String.raw`Divide the numerator and denominator by \(5\) to get \(r=(16/5)/(1-\frac35\sin\theta)\). Thus the eccentricity is \(e=3/5\). The radii at \(\pi/2\) and \(3\pi/2\) are \(8\) and \(2\) in opposite directions, so the major axis has length \(10\) and \(a=5\).

We have \(c=ae=3\) and \(b^2=a^2-c^2=16\). The two latus recta pass through the foci perpendicular to the major axis. Their separation is \(2c=6\), and each has length \(2b^2/a=32/5\). The rectangular area is \(6\cdot32/5=192/5\).`,
  },
  {
    id: 21339, number: 1276, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 19 },
    topic: "Vectors", difficulty: 3, methods: [],
    question: String.raw`Avery the Banker’s house is located at the point \((4,5)\). He must walk to the bank for work at \((10,11)\). His mother is also walking from his home to work at \((8,8)\). His brother Reed is walking from Avery’s house to his own house along the angle bisector of Avery and Avery’s mom’s path. What is the slope of the line Reed is walking along?`,
    choices: [String.raw`\(\frac{5\sqrt2-1}7\)`, String.raw`\(\frac78\)`, String.raw`\(\frac{\sqrt7-3}2\)`, String.raw`\(\frac32\)`, "NOTA"], answer: "A",
    solution: String.raw`The directions from the house are \(\langle6,6\rangle\) and \(\langle4,3\rangle\). Divide by their respective lengths \(6\sqrt2\) and \(5\) to get unit vectors \(\langle\sqrt2/2,\sqrt2/2\rangle\) and \(\langle4/5,3/5\rangle\).

Their sum bisects the angle because it is the diagonal from the common vertex of a rhombus built from those equal-length vectors. Its slope is \(\frac{\sqrt2/2+3/5}{\sqrt2/2+4/5}=\frac{5\sqrt2+6}{5\sqrt2+8}\). Multiplying numerator and denominator by \(8-5\sqrt2\) gives \((10\sqrt2-2)/14=(5\sqrt2-1)/7\).`,
  },
  {
    id: 21340, number: 1277, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 20 },
    topic: "Trigonometry", difficulty: 3, methods: ["Law of Cosines"],
    question: String.raw`Tom gets on the bottom of a Ferris Wheel with a radius of \(30\) meters. The Wheel completes one rotation in \(1\) minute. Tom gets on at the bottom of the wheel and after some time \(t\) seconds, he is \(15\) meters from where he started his ride. What is the smallest possible value of \(t\)?`,
    choices: [String.raw`\(\frac{90}{4\pi}\)`, String.raw`\(\frac{105}{4\pi}\)`, String.raw`\(30\pi\)`, String.raw`\(\frac{135}{4\pi}\)`, "NOTA"], answer: "E",
    solution: String.raw`Let \(\theta\) be the central angle swept out in radians. The straight-line distance from the starting point is a chord. By the law of cosines, \(15^2=30^2+30^2-2(30)^2\cos\theta\), giving \(\cos\theta=7/8\).

The first such angle is \(\arccos(7/8)\), so \(t=\frac{60}{2\pi}\arccos(7/8)\). Since \(7/8>\sqrt3/2=\cos(\pi/6)\), this angle is below \(\pi/6\) and the time is less than \(5\) seconds. Even the smallest listed value, \(90/(4\pi)\), exceeds \(5\).`,
  },
  {
    id: 21341, number: 1278, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 21 },
    topic: "Number Theory", difficulty: 4, methods: [],
    question: String.raw`Wise William is thinking of a number \(n\) such that \(n!\) has \(26\) terminal zeroes in base \(10\) and in base \(9\). How many terminal zeroes does \(n!\) have in base \(8\)?`,
    choices: [String.raw`\(26\)`, String.raw`\(30\)`, String.raw`\(35\)`, String.raw`\(39\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(v_p(n!)\) for the exponent of prime \(p\) in \(n!\). Count multiples of \(p\), then of \(p^2\) for a second copy, and so on. For base \(10\) the limiting factor is \(5\). The count first reaches \(26\) at \(n=110\) since \(\lfloor110/5\rfloor+\lfloor110/25\rfloor=22+4=26\), and rises again at \(115\).

For base \(9=3^2\), \(v_3(n!)\) must be \(52\) or \(53\). At \(110\) it is \(36+12+4+1=53\). At \(111\) it increases to \(54\), so only \(110\) works in both bases.

Now \(v_2(110!)=55+27+13+6+3+1=105\). Each terminal zero in base \(8=2^3\) uses three factors of two, giving \(105/3=35\).`,
  },
  {
    id: 21342, number: 1279, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 22 },
    topic: "Polar", difficulty: 2, methods: ["Completing the Square"],
    question: String.raw`Terrence the Polar Bear really loves bears and polar. To show his love for polar he draws the cardioid \(r=2+2\cos(\theta)\). Looking at the graph he is filled with love and happiness but wants to learn more about this mysterious shape. What is the minimum \(x\)-coordinate of the graph?`,
    choices: [String.raw`\(-1\)`, String.raw`\(-\frac12\)`, String.raw`\(0\)`, String.raw`\(\frac12\)`, "NOTA"], answer: "B",
    solution: String.raw`The \(x\)-coordinate in polar coordinates is \(r\cos\theta\). Substitution gives \(x=2\cos\theta+2\cos^2\theta=2(\cos\theta+\frac12)^2-\frac12\). The square is nonnegative and can equal zero at \(\theta=2\pi/3\), where \(\cos\theta=-1/2\). Thus the minimum is \(-1/2\).`,
  },
  {
    id: 21343, number: 1280, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 23 },
    topic: "Analytic Geometry", difficulty: 3, methods: ["Distance Formula"],
    question: String.raw`Avery’s profits are modeled by the parabola \(y=x^2\). Due to a technical error, the parabola is rotated by some acute angle \(\theta\) clockwise around the origin resulting it in having an \(x\)-intercept at \((4\sqrt{17},0)\). Find \(\tan\theta\).`,
    choices: [String.raw`\(4\)`, String.raw`\(16\)`, String.raw`\(4\sqrt{17}\)`, String.raw`\(32\)`, "NOTA"], answer: "A",
    solution: String.raw`Rotation preserves distance from the origin. Call the original point \((a,a^2)\). Undoing the clockwise rotation moves the positive intercept into the first quadrant, so \(a>0\). Its squared distance satisfies \(a^2+a^4=(4\sqrt{17})^2=272\).

Factor \(a^4+a^2-272=(a^2-16)(a^2+17)=0\), giving \(a=4\). The original point is \((4,16)\) and its ray makes angle \(\theta\) with the positive \(x\)-axis. Hence \(\tan\theta=16/4=4\).`,
  },
  {
    id: 21344, number: 1281, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 24 },
    topic: "Optimization", difficulty: 4, methods: ["AM-GM"],
    question: String.raw`Farmer Bean wants to build a pen to keep his cows in. He wants to build his pen in the shape of a rectangular prism, but he already has the infinitely large side of his barn he can use for one of the sides and the ground to provide a floor. Given that he only has \(10\) square feet of metal to build the walls and ceiling of his pen, what is the maximum volume Farmer Bean can build his pen?`,
    choices: [String.raw`\(\frac{5\sqrt{15}}9\)`, String.raw`\(\frac{5\sqrt{10}}4\)`, String.raw`\(8\)`, String.raw`\(\frac{10\sqrt{15}}9\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(w\) be the width along the barn, \(l\) the depth and \(h\) the height. The ceiling, front wall and two ends use \(lw+wh+2lh\le10\). The product of these three terms is \(2(lwh)^2=2V^2\).

By AM-GM, \(\sqrt[3]{2V^2}\le(lw+wh+2lh)/3\le10/3\). Thus \(V\le\sqrt{(10/3)^3/2}=10\sqrt{15}/9\). This bound is attained when \(lw=wh=2lh=10/3\), for example by taking \(l=h=\sqrt{5/3}\) and \(w=2l\).`,
  },
  {
    id: 21345, number: 1282, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 25 },
    topic: "Combinatorics", difficulty: 3, methods: [],
    question: "Avery must choose a board of trustees to manage his bank. The board contains a President, Vice President, Secretary, and two Tribunes. Due to favoritism, he wants to put his friend Robert on the board. Given that there are eight candidates for the board, how many ways can Avery choose the board members?",
    choices: [String.raw`\(2100\)`, String.raw`\(2400\)`, String.raw`\(2880\)`, String.raw`\(3000\)`, "NOTA"], answer: "A",
    solution: String.raw`Use complementary counting. Choose the two interchangeable Tribunes as an unordered pair, then assign the three distinct offices in order. Without the requirement on Robert there are \(\binom82\cdot6\cdot5\cdot4=3360\) boards.

If Robert is excluded, there are only seven candidates, giving \(\binom72\cdot5\cdot4\cdot3=1260\) boards. Subtracting leaves \(3360-1260=2100\) boards that include Robert.`,
  },
  {
    id: 21346, number: 1283, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 26 },
    topic: "Polar", difficulty: 4, methods: ["Asymptotes", "Triangle Inequality"],
    question: String.raw`Terrence the Polar Bear has encountered some weird curve that he has never seen. In the infinite icy expanse of Antarctica, he sees the polar curve \(2r\theta+4=5\theta-3r\), \(\theta\ge0\), engraved on the snow. Given that he is standing at the polar point \((12,\frac\pi6)\), what is the greatest lower bound of his distance from points on the curve?`,
    choices: [String.raw`\(\frac52\)`, String.raw`\(\frac92\)`, String.raw`\(\frac{19}2\)`, String.raw`\(12\)`, "NOTA"], answer: "C",
    solution: String.raw`Solve for the radius to get \(r=\frac{5\theta-4}{2\theta+3}=\frac52-\frac{23}{2(2\theta+3)}\). For \(\theta\ge0\), this increases from \(-4/3\) toward \(5/2\), so \(\lvert r\rvert<5/2\). The reverse triangle inequality gives a distance greater than \(12-5/2=19/2\) from Terrence to every point.

Take \(\theta=\pi/6+2\pi n\) for positive integers \(n\). The radii are positive on these turns and lie along Terrence’s direction, so the distances are \(12-r\). As \(n\) increases they approach \(19/2\) arbitrarily closely. This proves that \(19/2\) is the greatest lower bound, though no point attains it.`,
  },
  {
    id: 21347, number: 1284, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 27 },
    topic: "Geometry", difficulty: 4, methods: ["Pythagorean Theorem"],
    question: String.raw`Fishy Rishi has found the problem whose solution is the solution to all of life’s problems. The problem gives cyclic quadrilateral \(ABCD\) such that angle \(ACB\) was right. Let \(M\) be the midpoint of \(AC\) and \(AC=4\), \(BC=3\). Given that \(B\), \(M\), and \(D\) are collinear. Find the area of \(ABCD\) so the world’s problems can be solved.`,
    choices: [String.raw`\(\frac{102}{13}\)`, String.raw`\(8\)`, String.raw`\(\frac{108}{13}\)`, String.raw`\(\frac{113}{13}\)`, "NOTA"], answer: "A",
    solution: String.raw`Since \(CM=2\) and \(\angle BCM=90^\circ\), \(BM=\sqrt{2^2+3^2}=\sqrt{13}\). The intersecting chords \(AC\) and \(BD\) satisfy \(DM\cdot MB=AM\cdot MC=4\), so \(DM=4/\sqrt{13}\).

Drop a perpendicular from \(D\) to \(AC\) at \(H\). The right triangles \(DMH\) and \(BMC\) have equal vertical angles at \(M\), so \(DH/BC=DM/BM=4/13\). Hence \(DH=12/13\).

The triangles on opposite sides of \(AC\) have heights \(3\) and \(12/13\). Their combined area is \(\frac12\cdot4(3+12/13)=6+24/13=102/13\).`,
  },
  {
    id: 21348, number: 1285, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 28 },
    topic: "Combinatorics", difficulty: 2, methods: [],
    question: String.raw`Tom the Thief stole a circular pie from Avery’s bank. Since he’s quirky, he selects \(12\) random points along the circumference of the pie and makes every possible linear cut from one point to another. He makes sure that no three cuts intersect at the same interior point. How many interior intersection points are there between cuts on Tom the Thief’s stolen pie?`,
    choices: [String.raw`\(66\)`, String.raw`\(132\)`, String.raw`\(495\)`, String.raw`\(2048\)`, "NOTA"], answer: "C",
    solution: String.raw`Each interior crossing uses two chords with four distinct endpoints. Conversely, any four points on the circle form a convex quadrilateral whose two diagonals cross once in the interior. The other pairings of those endpoints give opposite sides and do not cross.

Since no three cuts meet inside, distinct sets of four points yield distinct crossings. The count is \(\binom{12}4=\frac{12\cdot11\cdot10\cdot9}{4\cdot3\cdot2\cdot1}=495\).`,
  },
  {
    id: 21349, number: 1286, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 29 },
    topic: "Combinatorics", difficulty: 4, methods: [],
    question: "Define a number as a Nolan Number if it is a positive integer with more than one digit and its decimal digits are in an arithmetic progression with nonzero common difference. Find how many Nolan Numbers exist.",
    choices: [String.raw`\(78\)`, String.raw`\(100\)`, String.raw`\(124\)`, String.raw`\(128\)`, "NOTA"], answer: "E",
    solution: String.raw`Count decreasing progressions first. With step size \(d>0\) and \(k\) steps, the first digit may be any of \(kd,kd+1,\ldots,9\), giving \(10-kd\) choices as long as \(kd\le9\). For increasing progressions the first digit ranges from \(1\) to \(9-kd\), giving \(9-kd\) choices because a leading zero is forbidden.

For example, \(d=2\) gives \(8+6+4+2=20\) decreasing numbers and \(7+5+3+1=16\) increasing numbers. Summing over positive \(k\) this way for \(d=1,\ldots,9\) gives decreasing counts \(45,20,12,8,5,4,3,2,1\) and increasing counts \(36,16,9,6,4,3,2,1,0\).

The totals are \(100\) and \(77\), respectively. Both signs of the common difference are allowed, so there are \(177\) Nolan Numbers, absent from the choices.`,
  },
  {
    id: 21350, number: 1287, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Applications", questionNumber: 30 },
    topic: "Trigonometry", difficulty: 2, methods: [],
    question: String.raw`Fishy Rishi is trying to earn his medical degree. The final question on the test is quite tricky help him and evaluate \(\sin(30)\)?`,
    choices: [String.raw`\(\frac12\)`, String.raw`\(\frac{\sqrt3}2\)`, String.raw`\(-\frac12\)`, String.raw`\(-1\)`, "NOTA"], answer: "E",
    solution: String.raw`There is no degree symbol, so the argument is in radians. The listed sine values occur only at rational multiples of \(\pi\), as seen from the special angles \(\pi/6\), \(\pi/3\), \(-\pi/6\), \(-\pi/2\) and their supplementary angles and full turns. Since \(\pi\) is irrational, \(30\) cannot be a nonzero rational multiple of \(\pi\). Thus none of the listed values is exact.`,
  },
];
