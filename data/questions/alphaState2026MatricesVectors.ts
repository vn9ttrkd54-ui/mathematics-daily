import type { Question } from "@/types/question";

export const alphaState2026MatricesVectorsQuestions: Question[] = [
  {
    id: 21231, number: 1168, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 1 },
    topic: "Matrices", difficulty: 1, methods: ["Determinant"],
    question: String.raw`Welcome to the FAMAT State Convention 2026 Matrices and Vectors test! The Matrices and Vectors test is incredibly unique among all FAMAT and MA\(\Theta\) tests as it contains the highest concentration of university-level concepts despite being an Alpha topic! Most other FAMAT tests only cover the high school curriculum, so it takes a tremendous amount of bravery, knowledge, and skill to take the Matrices and Vectors test. For those of you who are, congratulations! As a previous Matrices and Vectors test taker myself, I, the test writer, have poured an incredible effort into creating what I believe is the greatest Matrices and Vectors test in MA\(\Theta\) history! This test will challenge your Linear Algebra skills like never before, so to all who have read this paragraph, I wish you the best of luck!

Since this is only the beginning of the test, we’ll start off with an easy question. Compute \(\left\lvert\begin{bmatrix}2&0\\2&6\end{bmatrix}-\begin{bmatrix}0&-2\\2&-6\end{bmatrix}\right\rvert\).`,
    choices: [String.raw`\(0\)`, String.raw`\(8\)`, String.raw`\(16\)`, String.raw`\(24\)`, "NOTA"], answer: "D",
    solution: String.raw`First subtract corresponding entries of the two matrices. The result is \(\begin{bmatrix}2-0&0-(-2)\\2-2&6-(-6)\end{bmatrix}=\begin{bmatrix}2&2\\0&12\end{bmatrix}\). The vertical bars ask for the determinant. Using \(ad-bc\) gives \(2(12)-2(0)=24\).`,
  },
  {
    id: 21232, number: 1169, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 2 },
    topic: "Vectors", difficulty: 1, methods: [],
    question: String.raw`Let \(\vec u=\langle2,2,-6\rangle\), \(\vec v=\langle7,7,7\rangle\), and \(\vec w=\langle-1,-2,3\rangle\). Evaluate \(\vec u-\vec w+2\vec v\).`,
    choices: [String.raw`\(\langle17,18,5\rangle\)`, String.raw`\(\langle-7,-9,-7\rangle\)`, String.raw`\(\langle15,14,11\rangle\)`, String.raw`\(\langle10,11,-2\rangle\)`, "NOTA"], answer: "A",
    solution: String.raw`Subtract component by component to obtain \(\vec u-\vec w=\langle2-(-1),2-(-2),-6-3\rangle=\langle3,4,-9\rangle\). Doubling each component of \(\vec v\) gives \(2\vec v=\langle14,14,14\rangle\). Adding gives \(\langle3+14,4+14,-9+14\rangle=\langle17,18,5\rangle\).`,
  },
  {
    id: 21233, number: 1170, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 3 },
    topic: "Matrices", difficulty: 1, methods: [],
    question: String.raw`For a matrix \(M\), \(M_{ij}\) denotes the element in the \(i\)th row and \(j\)th column. Find \(\Bigl(\begin{bmatrix}6&5&2\\10&-10&10\\7&7&7\end{bmatrix}+\begin{bmatrix}-1&13&0\\-5&6&3\\7&7&7\end{bmatrix}+\begin{bmatrix}-2&0&-8\\-5&2&3\\7&7&7\end{bmatrix}\Bigr)_{23}\).`,
    choices: [String.raw`\(-2\)`, String.raw`\(16\)`, String.raw`\(18\)`, String.raw`\(21\)`, "NOTA"], answer: "B",
    solution: String.raw`Matrix addition combines entries in the same position. The subscript \(23\) asks for row \(2\), column \(3\) of the sum. Those entries in the three matrices are \(10\), \(3\), and \(3\), respectively. Adding just these entries gives \(10+3+3=16\).`,
  },
  {
    id: 21234, number: 1171, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 4 },
    topic: "Vectors", difficulty: 2, methods: ["Dot Product"],
    question: String.raw`Let \(\gamma\) be the measure of the smaller of the two angles formed by the vectors \(\langle6,-6\rangle\) and \(\langle-1,7\rangle\). Find \(\sin\gamma\).`,
    choices: [String.raw`\(-\frac45\)`, String.raw`\(-\frac35\)`, String.raw`\(\frac35\)`, String.raw`\(\frac45\)`, "NOTA"], answer: "C",
    solution: String.raw`The dot product is \(6(-1)+(-6)(7)=-48\). The lengths are \(\sqrt{36+36}=\sqrt{72}\) and \(\sqrt{1+49}=\sqrt{50}\), with product \(60\). Thus \(\cos\gamma=-48/60=-4/5\).

The smaller angle lies between \(0\) and \(\pi\), so its sine is nonnegative. Hence \(\sin\gamma=\sqrt{1-16/25}=3/5\).`,
  },
  {
    id: 21235, number: 1172, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 5 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Multiplication"],
    question: String.raw`Which of the following is equal to \(\begin{bmatrix}1&1\\0&1\end{bmatrix}^{2026}\)?`,
    choices: [String.raw`\(\begin{bmatrix}1&2^{2025}\\0&1\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&2^{2026}\\0&1\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&2025\\0&1\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&2026\\0&1\end{bmatrix}\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(A=\begin{bmatrix}1&1\\0&1\end{bmatrix}\). Right multiplication gives \(\begin{bmatrix}1&k\\0&1\end{bmatrix}A=\begin{bmatrix}1&k+1\\0&1\end{bmatrix}\). Thus each multiplication by \(A\) increases only the upper-right entry, adding \(1\).

Starting with \(A^0=I\), whose upper-right entry is \(0\), we obtain \(A^{2026}=\begin{bmatrix}1&2026\\0&1\end{bmatrix}\).`,
  },
  {
    id: 21236, number: 1173, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 6 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Multiplication"],
    question: String.raw`We define a nilpotent matrix as a square matrix \(A\) such that \(A^k=0\) for some positive integer \(k\). Which of the following matrices is nilpotent?`,
    choices: [String.raw`\(\begin{bmatrix}5&5\\1&1\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-2&-6\\1&3\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}3&-9\\-1&3\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}3&9\\-1&-3\end{bmatrix}\)`, "NOTA"], answer: "D",
    solution: String.raw`For the matrix \(D\) in the last choice, \(D^2=\begin{bmatrix}9-9&27-27\\-3+3&-9+9\end{bmatrix}=0\). Thus \(D\) is nilpotent.

For the first three matrices, direct multiplication gives \(A^2=6A\), \(B^2=B\), and \(C^2=6C\). Repeated multiplication only multiplies each nonzero matrix by a nonzero scalar, so none of their positive powers can be the zero matrix.`,
  },
  {
    id: 21237, number: 1174, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 7 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    question: String.raw`Which of the following matrices is the reduced row-echelon form of \(\begin{bmatrix}7&-3&1\\1&7&-3\\-3&1&7\end{bmatrix}\)?`,
    choices: [String.raw`\(\begin{bmatrix}1&0&0\\0&1&1\\0&0&0\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&-7&0\\0&0&1\\0&0&0\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&0&3\\0&2&-1\\0&0&1\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}1&3&0\\0&1&-5\\0&0&0\end{bmatrix}\)`, "NOTA"], answer: "E",
    solution: String.raw`Expand the determinant across the first row. The three minors are \(49+3=52\), \(7-9=-2\), and \(1+21=22\). The determinant is \(7(52)-(-3)(-2)+1(22)=380\).

A nonzero determinant means the matrix has a pivot in every column. In reduced row-echelon form each pivot is \(1\) and all other entries in its column are \(0\). This gives \(I_3\), which is absent from A through D. Choose NOTA.`,
  },
  {
    id: 21238, number: 1175, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 8 },
    topic: "Vectors", difficulty: 2, methods: ["Scalar Triple Product"],
    question: String.raw`Find the volume of the tetrahedron formed by the points \((5,6,5)\), \((2,-3,8)\), \((8,9,10)\), and \((7,7,7)\).`,
    choices: [String.raw`\(7\)`, String.raw`\(8\)`, String.raw`\(9\)`, String.raw`\(10\)`, "NOTA"], answer: "B",
    solution: String.raw`Subtract the last point from the first three to obtain edge vectors \(u=\langle-2,-1,-2\rangle\), \(v=\langle-5,-10,1\rangle\), and \(w=\langle1,2,3\rangle\). Their cross product \(v\times w=\langle-30-2,1+15,-10+10\rangle=\langle-32,16,0\rangle\).

The parallelepiped volume is \(\lvert u\cdot(v\times w)\rvert=\lvert64-16\rvert=48\). A tetrahedron uses half the base area and one third the prism volume for that base and height. Thus its volume is \(48/6=8\).`,
  },
  {
    id: 21239, number: 1176, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 9 },
    topic: "Matrices", difficulty: 1, methods: ["Determinant"],
    question: String.raw`Consider \(\mathcal G=\begin{bmatrix}4&5\\1&2\end{bmatrix}\allowbreak\begin{bmatrix}-3&7\\-5&12\end{bmatrix}\allowbreak\begin{bmatrix}9&-8\\-6&7\end{bmatrix}\allowbreak\begin{bmatrix}-15&9\\12&-7\end{bmatrix}\). Which of the following is equal to the determinant of \(\mathcal G\)?`,
    choices: [String.raw`\(-45\)`, String.raw`\(45\)`, String.raw`\(90\)`, String.raw`\(135\)`, "NOTA"], answer: "D",
    solution: String.raw`The determinant of a product of square matrices equals the product of their determinants. Apply \(ad-bc\) to each factor in order. The four results are \(8-5=3\), \(-36+35=-1\), \(63-48=15\), and \(105-108=-3\). Multiplying gives \(\det\mathcal G=3(-1)(15)(-3)=135\).`,
  },
  {
    id: 21240, number: 1177, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 10 },
    topic: "Matrices", difficulty: 1, methods: ["Determinant"],
    question: String.raw`Let \(\mathcal G=\begin{bmatrix}-2&3&-2\\1&0&5\\0&-1&-4\end{bmatrix}\). Compute \(\det\mathcal G\).`,
    choices: [String.raw`\(-20\)`, String.raw`\(-12\)`, String.raw`\(4\)`, String.raw`\(24\)`, "NOTA"], answer: "C",
    solution: String.raw`The first column contains a zero, so expand along it using signs \(+,-,+\). The first minor is \(0(-4)-5(-1)=5\). The second minor is \(3(-4)-(-2)(-1)=-14\). The third minor is multiplied by zero. Hence \(\det\mathcal G=(-2)(5)-1(-14)=-10+14=4\).`,
  },
  {
    id: 21241, number: 1178, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 11 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Inverse"],
    question: String.raw`Let \(\mathcal G=\begin{bmatrix}-2&3&-2\\1&0&5\\0&-1&-4\end{bmatrix}\). Which of the following is equal to \(\mathcal G^{-1}\)?`,
    choices: [String.raw`\(\small \begin{bmatrix}\frac54&\frac72&\frac{15}4\\1&2&2\\-\frac14&-\frac12&-\frac34\end{bmatrix}\)`, String.raw`\(\small \begin{bmatrix}\frac5{12}&\frac7{12}&\frac{17}{12}\\\frac14&\frac13&-\frac12\\-\frac7{12}&\frac23&-\frac34\end{bmatrix}\)`, String.raw`\(\small \begin{bmatrix}-1&-1&0\\\frac12&2&\frac12\\\frac16&-\frac5{12}&-\frac7{12}\end{bmatrix}\)`, String.raw`\(\small \begin{bmatrix}-\frac15&\frac1{20}&\frac25\\\frac15&\frac3{20}&\frac3{10}\\0&-\frac25&\frac12\end{bmatrix}\)`, "NOTA"], answer: "A",
    solution: String.raw`For each entry, delete its row and column, take the remaining \(2\times2\) determinant, and apply the sign \((-1)^{i+j}\). For example, \(C_{21}=-[3(-4)-(-2)(-1)]=14\). This gives \(C=\begin{bmatrix}5&4&-1\\14&8&-2\\15&8&-3\end{bmatrix}\).

Expanding along the first column gives \(\det\mathcal G=-2(5)+1(14)=4\). Transpose the cofactor matrix and divide by the determinant. Thus \(\mathcal G^{-1}=\frac14\begin{bmatrix}5&14&15\\4&8&8\\-1&-2&-3\end{bmatrix}\), matching A.`,
  },
  {
    id: 21242, number: 1179, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 12 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant", "Matrix Inverse"],
    question: String.raw`Let \(\mathcal G=\begin{bmatrix}-2&3&-2\\1&0&5\\0&-1&-4\end{bmatrix}\). Let \(M_C\) denote the cofactor matrix of \(M\). Compute \(\det(\mathcal G_C)\).`,
    choices: [String.raw`\(16\)`, String.raw`\(64\)`, String.raw`\(144\)`, String.raw`\(256\)`, "NOTA"], answer: "A",
    solution: String.raw`Expanding along the first column gives \(\det\mathcal G=(-2)(5)-1(-14)=4\). The transpose of the cofactor matrix is the adjugate, so \(\mathcal G_C^T=(\det\mathcal G)\mathcal G^{-1}=4\mathcal G^{-1}\).

Transposing preserves the determinant. Multiplying a \(3\times3\) matrix by \(4\) multiplies its determinant by \(4^3\). Hence \(\det(\mathcal G_C)=4^3\det(\mathcal G^{-1})=4^3/4=16\).`,
  },
  {
    id: 21243, number: 1180, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 13 },
    topic: "Vectors", difficulty: 1, methods: ["Cross Product"],
    question: String.raw`Let \(\vec u=\langle2,-1,3\rangle\) and \(\vec v=\langle-2,5,1\rangle\). Find \(\vec u\times\vec v\).`,
    choices: [String.raw`\(\langle-4,-5,-3\rangle\)`, String.raw`\(\langle-16,8,8\rangle\)`, String.raw`\(\langle16,8,8\rangle\)`, String.raw`\(\langle-16,-8,8\rangle\)`, "NOTA"], answer: "D",
    solution: String.raw`The components of the cross product are \(u_2v_3-u_3v_2\), \(u_3v_1-u_1v_3\), and \(u_1v_2-u_2v_1\). Substitution gives \((-1)(1)-3(5)=-16\), \(3(-2)-2(1)=-8\), and \(2(5)-(-1)(-2)=8\). Thus \(\vec u\times\vec v=\langle-16,-8,8\rangle\).`,
  },
  {
    id: 21244, number: 1181, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 14 },
    topic: "Vectors", difficulty: 2, methods: ["Cross Product"],
    question: String.raw`Let \(\vec u=\langle2,-1,3\rangle\) and \(\vec v=\langle-2,5,1\rangle\). Define \(\vec w=\operatorname{proj}_{\vec v}(\vec u)\). Compute \(\lVert(\vec u-\vec w)\times\vec v\rVert\).`,
    choices: [String.raw`\(10\sqrt2\)`, String.raw`\(2\sqrt{65}\)`, String.raw`\(8\sqrt6\)`, String.raw`\(12\sqrt3\)`, "NOTA"], answer: "C",
    solution: String.raw`The projection \(\vec w\) is a scalar multiple of \(\vec v\), so \(\vec w\times\vec v=\vec0\). Distributing the cross product gives \((\vec u-\vec w)\times\vec v=\vec u\times\vec v\).

The components are \(\langle-1-15,-6-2,10-2\rangle=\langle-16,-8,8\rangle\). Its length is \(\sqrt{(-16)^2+(-8)^2+8^2}=\sqrt{384}=8\sqrt6\).`,
  },
  {
    id: 21245, number: 1182, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 15 },
    topic: "Matrices", difficulty: 1, methods: ["Matrix Multiplication"],
    question: String.raw`Let \(\mathcal G=\begin{bmatrix}\frac35&-\frac45&0\\\frac45&\frac35&0\\0&0&3\end{bmatrix}\). For a column vector \(\vec v\in\mathbb R^3\), define \(\vec v_{\mathcal G}=\mathcal G\vec v\). Which of the following is equal to \(\langle-4,-3,7\rangle_{\mathcal G}\)?`,
    choices: [String.raw`\(\langle0,5,\frac73\rangle\)`, String.raw`\(\langle-5,0,21\rangle\)`, String.raw`\(\langle0,-5,21\rangle\)`, String.raw`\(\langle5,0,21\rangle\)`, "NOTA"], answer: "C",
    solution: String.raw`Multiply each row of \(\mathcal G\) by the column vector with entries \(-4,-3,7\). The first component is \(\frac35(-4)-\frac45(-3)=0\). The second is \(\frac45(-4)+\frac35(-3)=(-16-9)/5=-5\). The third is \(3(7)=21\). Combining gives \(\langle0,-5,21\rangle\).`,
  },
  {
    id: 21246, number: 1183, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 16 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Inverse"],
    question: String.raw`Let \(\mathcal G=\begin{bmatrix}\frac35&-\frac45&0\\\frac45&\frac35&0\\0&0&3\end{bmatrix}\) and define \(\vec v_{\mathcal G}=\mathcal G\vec v\) for column vectors. Let \(\langle5,-5,9\rangle=\langle\alpha,\beta,\gamma\rangle_{\mathcal G}\). Which of the following is equal to \(\alpha+\beta+\gamma\)?`,
    choices: [String.raw`\(-5\)`, String.raw`\(-2\)`, String.raw`\(0\)`, String.raw`\(8\)`, "NOTA"], answer: "A",
    solution: String.raw`The last equation is \(3\gamma=9\), so \(\gamma=3\). The first two equations, after multiplying by \(5\), are \(3\alpha-4\beta=25\) and \(4\alpha+3\beta=-25\).

Multiply the first by \(3\) and the second by \(4\), then add to get \(25\alpha=75-100=-25\). Thus \(\alpha=-1\). Substitution gives \(-3-4\beta=25\), so \(\beta=-7\). The sum is \(-1-7+3=-5\).`,
  },
  {
    id: 21247, number: 1184, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 17 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant"],
    question: String.raw`Let \(\mathcal G=\begin{bmatrix}\frac35&-\frac45&0\\\frac45&\frac35&0\\0&0&3\end{bmatrix}\) and define \(\vec v_{\mathcal G}=\mathcal G\vec v\) for column vectors. Let \(\vec g_1=\langle17,-5,0\rangle_{\mathcal G}\), \(\vec g_2=\langle-16,8,5\rangle_{\mathcal G}\), and \(\vec g_3=\langle26,-13,-8\rangle_{\mathcal G}\). Compute \(\det\begin{bmatrix}\vec g_1&\vec g_2&\vec g_3\end{bmatrix}\).`,
    choices: [String.raw`\(-21\)`, String.raw`\(-12\)`, String.raw`\(12\)`, String.raw`\(21\)`, "NOTA"], answer: "D",
    solution: String.raw`Place the original columns in \(M=\begin{bmatrix}17&-16&26\\-5&8&-13\\0&5&-8\end{bmatrix}\). Applying \(\mathcal G\) to each column gives the product \(\mathcal GM\). The determinant of \(\mathcal G\) is \(3(9/25+16/25)=3\).

Expanding \(M\) along its first row gives \(17(-64+65)+16(40)+26(-25)=17+640-650=7\). Hence the requested determinant is \(\det(\mathcal G)\det M=3(7)=21\).`,
  },
  {
    id: 21248, number: 1185, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 18 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant", "Distance Formula"],
    question: String.raw`Let \(\mathcal G=\begin{bmatrix}\frac35&-\frac45&0\\\frac45&\frac35&0\\0&0&3\end{bmatrix}\). Let \(\mathcal R\) be a region in \(\mathbb R^3\) defined by a cube with adjacent vertices at \((-23,11,-8)\) and \((-25,10,-6)\). Every point \(\vec v\) in \(\mathcal R\) is transformed to \(\mathcal G\vec v\) to create a region \(\mathcal R_{\mathcal G}\). What is the volume of \(\mathcal R_{\mathcal G}\)?`,
    choices: [String.raw`\(9\)`, String.raw`\(27\)`, String.raw`\(81\)`, String.raw`\(243\)`, "NOTA"], answer: "C",
    solution: String.raw`Adjacent vertices differ by \(\langle-2,-1,2\rangle\), so the side length is \(\sqrt{4+1+4}=3\). The cube’s volume is \(3^3=27\).

A linear transformation multiplies volume by the absolute value of its determinant. Expanding along the last column gives \(\det\mathcal G=3[(3/5)^2+(4/5)^2]=3\). The transformed volume is \(27\cdot3=81\).`,
  },
  {
    id: 21249, number: 1186, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 19 },
    topic: "Vectors", difficulty: 2, methods: ["Cross Product", "Matrix Multiplication"],
    question: String.raw`Suppose \(\mathcal G=\begin{bmatrix}\frac35&-\frac45&0\\\frac45&\frac35&0\\0&0&1\end{bmatrix}\). Define \(\vec v_{\mathcal G}=\mathcal G\vec v\) for column vectors. Which of the following is equal to \(\langle-4,3,2\rangle_{\mathcal G}\times\langle3,-6,1\rangle_{\mathcal G}\)?`,
    choices: [String.raw`\(\langle1,18,15\rangle\)`, String.raw`\(\langle4,17,15\rangle\)`, String.raw`\(\langle9,13,10\rangle\)`, String.raw`\(\langle15,10,15\rangle\)`, "NOTA"], answer: "A",
    solution: String.raw`The first two coordinates undergo a rotation since \((3/5)^2+(4/5)^2=1\), and the third stays fixed. Rotating both vectors rotates their cross product by the same angle because a rotation preserves lengths, angles, and orientation.

The original cross product is \(\langle3+12,6+4,24-9\rangle=\langle15,10,15\rangle\). Applying \(\mathcal G\) gives \(\langle(45-40)/5,(60+30)/5,15\rangle=\langle1,18,15\rangle\).`,
  },
  {
    id: 21250, number: 1187, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 20 },
    topic: "Vectors", difficulty: 2, methods: ["Cross Product", "Point-to-Line Distance Formula"],
    question: String.raw`In a very distant future, the Galactic United Infantry (GUI) has set up a space highway modeled by the line \(\mathcal H:\langle3,0,3\rangle+t\langle5,-1,7\rangle\). General Jason, a legendary member of GUI, finds himself in space at the coordinates \((-4,2,-6)\) and needs to get to this highway pronto. What is the shortest distance between Jason and the GUI highway, \(\mathcal H\)?`,
    choices: [String.raw`\(\frac{\sqrt6}6\)`, String.raw`\(\frac{\sqrt6}3\)`, String.raw`\(\frac{\sqrt6}2\)`, String.raw`\(\sqrt6\)`, "NOTA"], answer: "B",
    solution: String.raw`From the point \((3,0,3)\) on the highway to Jason the displacement is \(u=\langle-7,2,-9\rangle\). Let \(v=\langle5,-1,7\rangle\) be the line direction. The perpendicular distance is the height of the parallelogram with sides \(u,v\), so it equals \(\lVert u\times v\rVert/\lVert v\rVert\).

Here \(u\times v=\langle14-9,-45+49,7-10\rangle=\langle5,4,-3\rangle\). Thus the distance is \(\sqrt{50}/\sqrt{75}=\sqrt{2/3}=\sqrt6/3\).`,
  },
  {
    id: 21251, number: 1188, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 21 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    question: String.raw`Compute \(\det\Bigl(\begin{bmatrix}6&1\\11&-4\\-1&7\end{bmatrix}\allowbreak\begin{bmatrix}5&-9&-2\\10&-3&0\end{bmatrix}\Bigr)\).`,
    choices: [String.raw`\(-49\)`, String.raw`\(-6\)`, String.raw`\(7\)`, String.raw`\(36\)`, "NOTA"], answer: "E",
    solution: String.raw`Call the two matrices \(M\) and \(N\). Their product is \(3\times3\), but each column of \(MN\) is a linear combination of the two columns of \(M\). Consequently the three columns of the product lie in a space of dimension at most \(2\).

They must be linearly dependent, so \(MN\) is singular and \(\det(MN)=0\). None of the numerical choices is zero, so choose NOTA.`,
  },
  {
    id: 21252, number: 1189, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 22 },
    topic: "Vectors", difficulty: 3, methods: ["Reflection", "Dot Product"],
    question: String.raw`Galactic United Infantry (GUI) Private Hank is moving in space to deliver an incredibly important report to his captain, Gull. Gull sends Hank his coordinates, so Hank begins moving to the point \((9,3,1)\). However, that exact day, the “3D-GUI-GPS” wasn’t working as intended, so Gull accidentally sent Hank his coordinates reflected across the line \(\ell:\langle7,-7,7\rangle+t\langle2,2,1\rangle\). Where is GUI Captain Gull located?`,
    choices: [String.raw`\((13,-9,17)\)`, String.raw`\((10,-7,4)\)`, String.raw`\((8,-13,15)\)`, String.raw`\((2,-6,8)\)`, "NOTA"], answer: "A",
    solution: String.raw`Reflecting twice restores the original point. Let \(P=(9,3,1)\), \(A=(7,-7,7)\) and \(v=\langle2,2,1\rangle\). The projection of \(P\) onto the line has parameter \(t=\frac{(P-A)\cdot v}{v\cdot v}=\frac{4+20-6}{4+4+1}=2\).

The foot is \(H=A+2v=(11,-3,9)\). It is the midpoint of \(P\) and Gull’s true location, so that location is \(2H-P=(22-9,-6-3,18-1)=(13,-9,17)\).`,
  },
  {
    id: 21253, number: 1190, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 23 },
    topic: "Matrices", difficulty: 4, methods: ["Infinite Geometric Series", "Matrix Inverse"],
    question: String.raw`You’ve certainly encountered geometric series before in some way, but have you ever tried to evaluate a geometric series with matrices? Compute \(\sum_{g=0}^{\infty}\begin{bmatrix}\frac56&-\frac16\\1&0\end{bmatrix}^g\).`,
    choices: [String.raw`\(\begin{bmatrix}2&-\frac13\\2&\frac16\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}3&-\frac12\\3&\frac12\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}2&-1\\3&\frac12\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}\frac65&\frac67\\1&0\end{bmatrix}\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(A\) be the given matrix. Its characteristic polynomial is \(\lambda^2-\frac56\lambda+\frac16=(\lambda-\frac12)(\lambda-\frac13)\). The distinct eigenvalues give a basis of eigenvectors, and both powers \((1/2)^n,(1/3)^n\) tend to zero. Thus \(A^n\to0\).

Since \((I-A)(I+A+\cdots+A^n)=I-A^{n+1}\), the sum is \((I-A)^{-1}\). Now \(I-A=\begin{bmatrix}1/6&1/6\\-1&1\end{bmatrix}\) has determinant \(1/3\). Its inverse is \(3\begin{bmatrix}1&-1/6\\1&1/6\end{bmatrix}=\begin{bmatrix}3&-1/2\\3&1/2\end{bmatrix}\).`,
  },
  {
    id: 21254, number: 1191, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 24 },
    topic: "Matrices", difficulty: 4, methods: ["Power Series"],
    question: String.raw`The Maclaurin series \(e^x=\sum_{n=0}^{\infty}\frac{x^n}{n!}\) extends to square matrices, with the zeroth power equal to the identity matrix. Compute \(e^{\begin{bmatrix}4&1\\0&2\end{bmatrix}}\).`,
    choices: [String.raw`\(\begin{bmatrix}e^4&e\\1&e^2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}e^4&\frac{e^4-e^2}2\\0&e^2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}e^4&\frac{e^4+e^2}2\\0&e^2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}e^4&e^6\\0&e^2\end{bmatrix}\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(A\) denote the matrix. Its powers stay upper triangular, with diagonal entries \(4^n,2^n\). If \(b_n\) is the upper-right entry, multiplying \(A^n\) by \(A\) gives \(b_{n+1}=4^n+2b_n\) with \(b_0=0\).

The formula \(b_n=(4^n-2^n)/2\) has the right initial value and satisfies this recurrence, since \(4^n+2b_n=2\cdot4^n-2^n\). Summing \(A^n/n!\) entry by entry thus gives diagonal entries \(e^4,e^2\) and upper-right entry \((e^4-e^2)/2\). This is B.`,
  },
  {
    id: 21255, number: 1192, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 25 },
    topic: "Matrices", difficulty: 3, methods: ["Power Series"],
    question: String.raw`The Maclaurin series \(\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\frac{x^4}4+\cdots\) can be applied to matrices when the series converges. The matrix equivalent of \(1\) is the identity matrix \(I\). Compute \(\ln\left(\begin{bmatrix}4&9\\-1&-2\end{bmatrix}\right)\) using this series.`,
    choices: [String.raw`\(\begin{bmatrix}4&9\\-1&-2\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}-3&6\\-4&3\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}3&9\\-1&-3\end{bmatrix}\)`, String.raw`\(\begin{bmatrix}3&8\\-2&-3\end{bmatrix}\)`, "NOTA"], answer: "C",
    solution: String.raw`Write the argument as \(I+X\). Subtracting the identity changes only the diagonal entries, giving \(X=\begin{bmatrix}3&9\\-1&-3\end{bmatrix}\). Multiplication yields \(X^2=\begin{bmatrix}9-9&27-27\\-3+3&-9+9\end{bmatrix}=0\).

Every higher power is therefore zero. Only the first term of the series survives, so \(\ln(I+X)=X\), the matrix in choice C.`,
  },
  {
    id: 21256, number: 1193, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 26 },
    topic: "Probability", difficulty: 4, methods: ["Matrix Multiplication"],
    question: String.raw`SallesWorld is a very wacky theme park and the days are extremely random! On any given day, the day can be “Gooey”, “Slimy”, or “Sticky”. The probability of each event depends only on what happened the day before. Thankfully, SallesWorld employee Lance has been keeping track of the days and noted down these probabilities in the table. Given that yesterday was “Gooey”, which of the following is closest to the probability that it will be “Gooey” in \(777\) days?`,
    illustration: { src: "/questions/alpha-states26-a5-26.svg", alt: "Columns list yesterday’s state in the order Gooey, Slimy, Sticky. The rows give today’s probabilities. Gooey: 1/2, 1/2, 0. Slimy: 1/2, 1/3, 1/3. Sticky: 0, 1/6, 2/3.", width: 392, height: 210 },
    choices: [String.raw`\(0.33\)`, String.raw`\(0.4\)`, String.raw`\(0.67\)`, String.raw`\(0.75\)`, "NOTA"], answer: "B",
    solution: String.raw`Let \(g,s,t\) be the long-run probabilities of Gooey, Slimy, and Sticky. At equilibrium, the first and third rows give \(g=g/2+s/2\) and \(t=s/6+2t/3\). Thus \(s=g\) and \(t=s/2\). Since \(g+s+t=1\), we get \(g=2/5=0.4\).

To check the approximation, every column assigns at least \(1/3\) to Slimy. We can therefore use a common \(1/3\) chance of going to Slimy each day, whatever the previous state, and use the remaining probabilities otherwise. After the first such common move, the initial state no longer matters. The chance of avoiding it for \(777\) days is \((2/3)^{777}<0.001\), so \(0.4\) is closest.`,
  },
  {
    id: 21257, number: 1194, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 27 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant", "Vieta's Formulas"],
    question: String.raw`Let \(\mathcal G\) be a \(3\times3\) upper-triangular matrix with distinct nonzero elements that satisfies \(\mathcal G^3=2\mathcal G^2+41\mathcal G-42I\). If \(\mathcal G\) has \(6\) nonzero elements, find the sum of the digits of \(\det(\mathcal G^2)\).`,
    choices: [String.raw`\(14\)`, String.raw`\(16\)`, String.raw`\(18\)`, String.raw`\(20\)`, "NOTA"], answer: "C",
    solution: String.raw`An upper-triangular \(3\times3\) matrix has only six positions on or above the diagonal. All six are nonzero, so the diagonal entries are distinct. Powers of a triangular matrix raise each diagonal entry to the same power. Thus each diagonal entry \(x\) satisfies \(x^3-2x^2-41x+42=0\).

The three distinct entries are all the roots of this cubic. Their product is \(-42\) by Vieta’s formulas, and this is \(\det\mathcal G\). Hence \(\det(\mathcal G^2)=(-42)^2=1764\). The digit sum is \(1+7+6+4=18\).`,
  },
  {
    id: 21258, number: 1195, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 28 },
    topic: "Matrices", difficulty: 3, methods: ["Matrix Multiplication"],
    question: String.raw`Jesse suddenly finds himself at Node \(1\) and feels compelled to walk around the directed graph shown. Each minute, starting at minute \(1\), Jesse walks from one node to another (possibly the same) by taking one of the paths in the graph, following the arrows.

Before Jesse begins moving, “Gooey”, a psychic and mathematician, counted the number of paths that start and end at each combination of nodes after \(3\) minutes elapse. He noted his findings in the table. How many complete \(7\)-minute walks start at Node \(1\), are at Node \(2\) after \(3\) minutes, and end at Node \(3\)?`,
    illustration: { src: "/questions/alpha-states26-a5-28.svg", alt: "Node 1 has one arrow to 2 and one to 3. Node 2 has two to 1 and one to 3. Node 3 has two to 2 and a self-loop. Three-minute counts by starting node, ending at nodes 1, 2, 3 respectively, are 4, 6, 6 from 1, then 8, 6, 7 from 2 and 4, 10, 9 from 3.", width: 338, height: 399 },
    choices: [String.raw`\(126\)`, String.raw`\(176\)`, String.raw`\(256\)`, String.raw`\(328\)`, "NOTA"], answer: "A",
    solution: String.raw`The table gives \(6\) ways to go from Node \(1\) to Node \(2\) in the first three minutes. From Node \(2\), the next three minutes allow \(8,6,7\) walks ending at Nodes \(1,2,3\), respectively.

Every node has exactly one outgoing arrow to Node \(3\), including its self-loop. Thus every one of these \(8+6+7=21\) walks has one valid final step. Combining the two stages gives \(6\cdot21=126\) complete walks.`,
  },
  {
    id: 21259, number: 1196, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 29 },
    topic: "Matrices", difficulty: 3, methods: ["Matrix Inverse", "Matrix Multiplication"],
    question: String.raw`At AaronAlternativeSolutions (AAS), workers receive a matrix and must take its inverse and print it before shipping it off to The JiGui Company. Katie, a worker at AAS, received the following matrix.

\(\mathcal G=\begin{bmatrix}2&3&1&0\\2&0&-2&1\\-5&-3&2&-1\\0&-3&0&6\end{bmatrix}\)

After properly taking the inverse and attempting to print it, Katie realizes that there was a printing error on the last row! Therefore, Katie only printed the following.

\(\mathcal G^{-1}=\begin{bmatrix}-4&-\frac{19}3&-\frac{13}3&\frac13\\4&6&4&-\frac13\\-3&-\frac{16}3&-\frac{10}3&\frac13\\\spadesuit&\clubsuit&\heartsuit&\diamondsuit\end{bmatrix}\)

Help Katie fix the issue by finding \(\spadesuit+\clubsuit+\heartsuit+\diamondsuit\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac73\)`, String.raw`\(\frac{14}3\)`, String.raw`\(7\)`, "NOTA"], answer: "D",
    solution: String.raw`Let \(R_j\) be row \(j\) of \(\mathcal G^{-1}\). Since \(\mathcal G\mathcal G^{-1}=I\), multiplying the last row \((0,-3,0,6)\) of \(\mathcal G\) by the inverse gives \(-3R_2+6R_4=(0,0,0,1)\).

Use the printed row \(R_2=(4,6,4,-1/3)\). Adding \(3R_2\) to both sides gives \(6R_4=(12,18,12,0)\), so \(R_4=(2,3,2,0)\). Its entries sum to \(7\).`,
  },
  {
    id: 21260, number: 1197, division: "Alpha",
    source: { competition: "2026 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 30 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant", "Change of Base"],
    question: String.raw`Welcome to the finale of the FAMAT State Convention 2026 Matrices and Vectors test! This was a grueling journey with many highs and lows, but I, the test writer, am incredibly proud that you tackled the questions put before you today!

To celebrate this monumental occasion, for the last time, compute the following determinant, where \(\mathcal G\) is the number of times “\(\mathcal G\)” appears on the original test. Scroll horizontally if needed to see all ten columns.

\[\begin{vmatrix}2&0&0&0&0&0&0&0&0&0\\\mathcal G&6&0&0&0&0&0&0&0&0\\0&\mathcal G&-1&0&0&0&0&0&0&0\\6&0&\mathcal G&\ln(\pi)&0&0&0&0&0&0\\7&-7&0&\mathcal G&\frac79&0&0&0&0&0\\1337&9&10&21&\mathcal G&\log_\pi(\frac12)&0&0&0&0\\\pi&2\pi&3\pi&4\pi&0&\mathcal G&\frac1{\ln2}&0&0&0\\\cos(1)&\sin(1)&\tan(1)&\sec(1)&\csc(1)&\cot(1)&\mathcal G&-\frac1{14}&0&0\\-\sin(1)&\cos(1)&\sec^2(1)&\sec(1)\tan(1)&-\csc(1)\cot(1)&-\csc^2(1)&0&\mathcal G&1013&0\\1&2&3&4&5&6&7&8&\mathcal G&-6\end{vmatrix}\]`,
    choices: [String.raw`\(1013\)`, String.raw`\(2026\)`, String.raw`\(3039\)`, String.raw`\(4052\)`, "NOTA"], answer: "D",
    solution: String.raw`Every entry above the main diagonal is zero. The determinant of this lower-triangular matrix is the product of its diagonal entries, so the value of \(\mathcal G\) is irrelevant.

The three logarithmic factors combine to \(\ln\pi\cdot\log_\pi(1/2)\cdot\frac1{\ln2}=\frac{\ln(1/2)}{\ln2}=-1\) by change of base. The product is therefore \(2\cdot6\cdot(-1)\cdot\frac79\cdot(-1)\cdot(-\frac1{14})\cdot1013\cdot(-6)=4\cdot1013=4052\).`,
  },
];
