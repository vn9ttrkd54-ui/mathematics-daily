import type { Question } from "@/types/question";

export const alphaState2025MatricesVectorsQuestions: Question[] = [
  {
    id: 21411, number: 1348, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 1 },
    topic: "Vectors", difficulty: 1, methods: ["Dot Product"],
    question: String.raw`Evaluate \(\langle20,25\rangle\cdot\langle25,20\rangle\).`,
    choices: [String.raw`\(500\)`, String.raw`\(1000\)`, String.raw`\(1025\)`, String.raw`\(2025\)`, "NOTA"], answer: "B",
    solution: String.raw`The dot product pairs corresponding components and adds their products. Here the first components give \((20)(25)=500\) and the second components give \((25)(20)=500\). Thus \(\langle20,25\rangle\cdot\langle25,20\rangle=500+500=1000\). The result is a scalar.`,
  },
  {
    id: 21412, number: 1349, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 2 },
    topic: "Vectors", difficulty: 1, methods: ["Dot Product"],
    question: String.raw`Find \(x\) such that \(\langle20,25\rangle\) and \(\langle x,4\rangle\) are orthogonal.`,
    choices: [String.raw`\(-\frac{16}5\)`, String.raw`\(-5\)`, String.raw`\(5\)`, String.raw`\(\frac{16}5\)`, "NOTA"], answer: "B",
    solution: String.raw`Two nonzero vectors are orthogonal when their dot product is zero. Here \(\langle20,25\rangle\cdot\langle x,4\rangle=20x+(25)(4)\). Setting this equal to zero gives \(20x+100=0\), so \(x=-100/20=-5\). Indeed the two products \(-100\) and \(100\) cancel.`,
  },
  {
    id: 21413, number: 1350, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 3 },
    topic: "Vectors", difficulty: 1, methods: [],
    question: String.raw`What is the unit vector in the opposite direction of \(\langle1,2,2\rangle\)?`,
    choices: [String.raw`\(\langle-\frac13,-\frac23,-\frac23\rangle\)`, String.raw`\(\langle\frac13,\frac23,\frac23\rangle\)`, String.raw`\(\langle\frac15,\frac25,\frac25\rangle\)`, String.raw`\(\langle-\frac15,-\frac25,-\frac25\rangle\)`, "NOTA"], answer: "A",
    solution: String.raw`The length of the given vector is \(\sqrt{1^2+2^2+2^2}=\sqrt9=3\). Dividing by \(3\) gives a vector of length \(1\) in the original direction. To point in the opposite direction, negate every component. The result is \(\langle-1/3,-2/3,-2/3\rangle\), whose squared length is \((1+4+4)/9=1\).`,
  },
  {
    id: 21414, number: 1351, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 4 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Inverse"],
    question: String.raw`Let \(A=\begin{bmatrix}2&0\\2&5\end{bmatrix}^{-1}\). Find \(a_{11}+a_{21}\).`,
    choices: [String.raw`\(-\frac3{10}\)`, String.raw`\(\frac3{10}\)`, String.raw`\(-\frac15\)`, String.raw`\(\frac15\)`, "NOTA"], answer: "B",
    solution: String.raw`The determinant of the original matrix is \(2(5)-0(2)=10\). For a two-by-two inverse, interchange the diagonal entries, negate the other two entries and divide by the determinant. This gives \(A=\frac1{10}\begin{bmatrix}5&0\\-2&2\end{bmatrix}\).

Both requested entries are in the first column. Their sum is \(5/10+(-2/10)=3/10\).`,
  },
  {
    id: 21415, number: 1352, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 5 },
    topic: "Systems of Equations", difficulty: 1, methods: ["Row Operations"],
    question: String.raw`Find all values of \(h\) so that the lines \(x+hy=-4\) and \(2x-6y=6\) do not intersect.`,
    choices: [String.raw`\(h=-3\)`, String.raw`\(h\ne-3\)`, String.raw`\(h=3\)`, String.raw`\(h\ne3\)`, "NOTA"], answer: "A",
    solution: String.raw`Multiply the first equation by \(2\) to get \(2x+2hy=-8\). Subtract the second equation to obtain \((2h+6)y=-14\). If \(2h+6\ne0\), we can solve for \(y\) and then for \(x\), giving an intersection.

For no solution we need \(2h+6=0\), or \(h=-3\). This produces the contradiction \(0=-14\), so the lines are distinct and parallel.`,
  },
  {
    id: 21416, number: 1353, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 6 },
    topic: "Matrices", difficulty: 2, methods: ["Determinant"],
    question: String.raw`Find the largest integer, \(x\), such that \(\begin{bmatrix}2&3&x\\x&6&8\\x+1&9&13\end{bmatrix}\) is singular.`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "C",
    solution: String.raw`The determinant of the matrix needs to be zero. Expand across the first row with signs \(+,-,+\). The three contributions are \(2(78-72)\), \(-3(13x-8(x+1))\), and \(x(9x-6(x+1))\).

Adding gives \(12-3(5x-8)+x(3x-6)=3x^2-21x+36\). Factor this as \(3(x-3)(x-4)\). The determinant vanishes at \(3\) and \(4\). The larger integer is \(4\).`,
  },
  {
    id: 21417, number: 1354, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 7 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant"],
    question: String.raw`Jae is solving a system of equations (with variables \(x,y,\) and \(z\) in that order in all equations) using Cramer’s Rule. It turns out that \(x=\dfrac{\begin{vmatrix}7&1&1\\6&-1&2\\0&-2&1\end{vmatrix}}{\begin{vmatrix}2&1&1\\2&-1&2\\1&-2&1\end{vmatrix}}\). What is the value of \(z\) of this system of equations?`,
    choices: [String.raw`\(0\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "D",
    solution: String.raw`The denominator is the determinant of the coefficient matrix. The numerator for \(x\) replaces the first column with the constants, so the right-hand sides are \(7,6,0\). The equations are \(2x+y+z=7\), \(2x-y+2z=6\), and \(x-2y+z=0\).

For \(z\), replace the third column instead. Its determinant is \(\begin{vmatrix}2&1&7\\2&-1&6\\1&-2&0\end{vmatrix}\). Expanding along the first row gives \(2(12)-1(-6)+7(-3)=9\). The original determinant is \(2(3)-1(0)+1(-3)=3\). Hence \(z=9/3=3\).`,
  },
  {
    id: 21418, number: 1355, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 8 },
    topic: "Matrices", difficulty: 2, methods: ["Row Operations", "Determinant"],
    question: String.raw`Given \(\begin{vmatrix}a&b&c\\d&e&f\\g&h&i\end{vmatrix}=k\), evaluate \(\begin{vmatrix}g-a&h-b&i-c\\a&b&c\\d+5a&e+5b&f+5c\end{vmatrix}\) in terms of \(k\).`,
    choices: [String.raw`\(k\)`, String.raw`\(-k\)`, String.raw`\(4k\)`, String.raw`\(-4k\)`, "NOTA"], answer: "A",
    solution: String.raw`Denote the original rows by \(R_1,R_2,R_3\). Subtract \(R_1\) from \(R_3\) and add \(5R_1\) to \(R_2\). Adding a multiple of one row to another leaves the determinant unchanged. The rows are now \(R_1,R_2+5R_1,R_3-R_1\).

To move the last row to the top, swap it with the middle row and then with the first. Each swap negates the determinant, so these two swaps multiply it by \((-1)^2=1\). The requested determinant is \(k\).`,
  },
  {
    id: 21419, number: 1356, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 9 },
    topic: "Vectors", difficulty: 2, methods: ["Scalar Triple Product"],
    question: String.raw`Find the volume of the parallelepiped with edges corresponding to the vectors \(\langle0,1,1\rangle\), \(\langle2,0,2\rangle\), and \(\langle0,2,5\rangle\).`,
    choices: [String.raw`\(-1\)`, String.raw`\(-6\)`, String.raw`\(6\)`, String.raw`\(1\)`, "NOTA"], answer: "C",
    solution: String.raw`The volume is the absolute value of the scalar triple product. Put the three vectors in the rows of a determinant. Expanding down the first column of \(\begin{vmatrix}0&1&1\\2&0&2\\0&2&5\end{vmatrix}\) leaves only the \(2\) in row two. Its cofactor has negative sign, giving \(-2(1\cdot5-1\cdot2)=-6\).

The sign records the orientation of the three vectors. Taking the absolute value gives volume \(6\).`,
  },
  {
    id: 21420, number: 1357, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 10 },
    topic: "Matrices", difficulty: 3, methods: ["Matrix Multiplication"],
    question: String.raw`Let \(A=\left(\begin{bmatrix}-\frac12&-\frac{\sqrt3}2\\\frac{\sqrt3}2&-\frac12\end{bmatrix}\right)^{2025}\). Find \(a_{11}+a_{21}\).`,
    choices: [String.raw`\(\frac{-1+\sqrt3}2\)`, String.raw`\(\frac{1-\sqrt3}2\)`, String.raw`\(\frac{1+\sqrt3}2\)`, String.raw`\(1\)`, "NOTA"], answer: "D",
    solution: String.raw`The matrix inside the power has the form \(\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix}\) with \(\theta=2\pi/3\). It rotates each vector through \(120^\circ\). Multiplying rotation matrices adds their angles, so three applications make a full turn and give the identity.

Since \(2025=3\cdot675\), we have \(A=I^{675}=I\). Its first column is \(\begin{bmatrix}1\\0\end{bmatrix}\), so \(a_{11}+a_{21}=1+0=1\).`,
  },
  {
    id: 21421, number: 1358, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 11 },
    topic: "Vectors", difficulty: 2, methods: ["Cross Product", "Planes"],
    question: String.raw`A plane goes through the points \((1,2,3)\), \((-1,1,0)\), and \((2,-1,1)\). If \((4,3,z)\) is on this plane, find \(z\).`,
    choices: [String.raw`\(1\)`, String.raw`\(3\)`, String.raw`\(5\)`, String.raw`\(7\)`, "NOTA"], answer: "D",
    solution: String.raw`Subtract the first point from each of the other two. Two vectors on the plane are \(\langle-2,-1,-3\rangle\) and \(\langle1,-3,-2\rangle\). Their cross product is \(\langle2-9,-3-4,6+1\rangle=\langle-7,-7,7\rangle\). This is a nonzero normal vector, which we can scale to \(\langle1,1,-1\rangle\).

Using the first point, the plane has equation \((x-1)+(y-2)-(z-3)=0\), or \(x+y-z=0\). Substituting \((4,3,z)\) gives \(4+3-z=0\), so \(z=7\).`,
  },
  {
    id: 21422, number: 1359, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 12 },
    topic: "Vectors", difficulty: 3, methods: ["Dot Product", "Double-Angle Identity"],
    question: String.raw`If \(\theta\) is the angle between two vectors \(\langle1,3\rangle\) and \(\langle2,-2\rangle\), find \(\sin(2\theta)\).`,
    choices: [String.raw`\(-\frac35\)`, String.raw`\(-\frac45\)`, String.raw`\(\frac35\)`, String.raw`\(\frac45\)`, "NOTA"], answer: "B",
    solution: String.raw`The dot product is \(1(2)+3(-2)=-4\) and the lengths are \(\sqrt{10}\) and \(\sqrt8\). Thus \(\cos\theta=-4/\sqrt{80}\). The magnitude of their cross product in three dimensions is \(\lvert1(-2)-3(2)\rvert=8\). Since \(0\le\theta\le\pi\), we obtain \(\sin\theta=8/\sqrt{80}\).

By the double-angle identity, \(\sin(2\theta)=2\sin\theta\cos\theta=2(8)(-4)/80=-4/5\). The negative sign is consistent with the obtuse angle between the vectors.`,
  },
  {
    id: 21423, number: 1360, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 13 },
    topic: "Vectors", difficulty: 2, methods: ["Planes", "Distance Formula"],
    question: String.raw`Find the distance from the point \((10,20,25)\) to the plane \(x+2y+2z=1\).`,
    choices: [String.raw`\(11\)`, String.raw`\(\frac{98}3\)`, String.raw`\(33\)`, String.raw`\(\frac{100}3\)`, "NOTA"], answer: "C",
    solution: String.raw`Write the plane as \(x+2y+2z-1=0\). Substituting the point in the left side gives \(10+2(20)+2(25)-1=99\). This measures the displacement along the normal scaled by the normal’s length.

The normal \(\langle1,2,2\rangle\) has length \(\sqrt{1+4+4}=3\). Divide the absolute value of the previous result by this length to get the perpendicular distance \(99/3=33\).`,
  },
  {
    id: 21424, number: 1361, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 14 },
    topic: "Matrices", difficulty: 1, methods: ["Matrix Multiplication"],
    question: String.raw`Let \(A\) be a \(3\times3\) matrix, \(B\) be a \(3\times4\) matrix, and \(C\) be a \(4\times4\) matrix. Which of the following can never exist?`,
    choices: [String.raw`\(A^{-1}\)`, String.raw`\(AB\)`, String.raw`\(BC\)`, String.raw`\(CB\)`, "NOTA"], answer: "D",
    solution: String.raw`To multiply matrices, the number of columns of the first matrix has to equal the number of rows of the second matrix. The inner dimensions of \(AB\) are both \(3\) and those of \(BC\) are both \(4\), so both products exist.

The inverse of \(A\) exists whenever \(A\) is nonsingular, for example if \(A\) is the identity. For \(CB\) the inner dimensions are \(4\) and \(3\). These cannot agree, so \(CB\) can never exist.`,
  },
  {
    id: 21425, number: 1362, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 15 },
    topic: "Systems of Equations", difficulty: 2, methods: ["Row Operations"],
    question: String.raw`Find \(x+y+z\) where \(\begin{aligned}2x+4y+4z&=1\\2x+5y+2z&=-1\\y+3z&=8.\end{aligned}\)`,
    choices: [String.raw`\(-4\)`, String.raw`\(-3.5\)`, String.raw`\(-3\)`, String.raw`\(-2.5\)`, "NOTA"], answer: "B",
    solution: String.raw`Subtracting the first equation from the second eliminates \(x\) and gives \(y-2z=-2\). Subtract this result from the third equation \(y+3z=8\) to get \(5z=10\). Hence \(z=2\) and then \(y=8-3(2)=2\).

The first equation now reads \(2x+8+8=1\), so \(x=-15/2\). Therefore \(x+y+z=-15/2+2+2=-7/2=-3.5\).`,
  },
  {
    id: 21426, number: 1363, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 16 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant"],
    question: String.raw`How many of the following correctly describe \(\begin{bmatrix}0&1&-2\\-1&0&3\\2&-3&0\end{bmatrix}\)?

i. singular, ii. symmetric, iii. antisymmetric, iv. idempotent, v. nilpotent, vi. invertible, vii. triangular, viii. upper triangular, ix. lower triangular, x. square.`,
    choices: [String.raw`\(2\)`, String.raw`\(3\)`, String.raw`\(4\)`, String.raw`\(5\)`, "NOTA"], answer: "B",
    solution: String.raw`Call the matrix \(M\). It is square and satisfies \(M^T=-M\), so it is antisymmetric. Since \(\det M=\det M^T=\det(-M)=-\det M\) in size three, its determinant is zero. It is singular and cannot be invertible.

The opposite signs across the diagonal rule out symmetry. Nonzero entries both above and below the diagonal rule out all three triangular descriptions. The first entry of \(M^2\) is \(-1-4=-5\), so \(M^2\ne M\).

Multiplication gives \(M^3=-14M\), so every odd power \(M^{2k+1}=(-14)^kM\) is nonzero. A nilpotent matrix would have all sufficiently high powers zero. Only i, iii, and x hold, for a total of \(3\).`,
  },
  {
    id: 21427, number: 1364, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 17 },
    topic: "Vectors", difficulty: 1, methods: ["Planes"],
    question: String.raw`Which of the following vectors is normal to the plane \(x-2y+2z=1\)?`,
    choices: [String.raw`\(\langle1,-2,2\rangle\)`, String.raw`\(\langle2,1,0\rangle\)`, String.raw`\(\langle1,1,-1\rangle\)`, String.raw`\(\langle5,-10,15\rangle\)`, "NOTA"], answer: "A",
    solution: String.raw`The plane \(ax+by+cz=d\) has normal \(\langle a,b,c\rangle\) because the displacement between any two points in the plane has dot product zero with that vector. Here the coefficients give \(\langle1,-2,2\rangle\). Any nonzero multiple would also work, but choice D has last component \(15\) where a factor of \(5\) would give \(10\).`,
  },
  {
    id: 21428, number: 1365, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 18 },
    topic: "Matrices", difficulty: 2, methods: ["Matrix Multiplication"],
    question: String.raw`Find \(x\) such that \(A=\begin{bmatrix}3&-6\\x&-2\end{bmatrix}\) is an idempotent matrix.`,
    choices: [String.raw`\(-2\)`, String.raw`\(1\)`, String.raw`\(2\)`, String.raw`\(3\)`, "NOTA"], answer: "B",
    solution: String.raw`If \(A\) is idempotent, \(A^2=A\). Multiply each row of \(A\) by each column to obtain \(A^2=\begin{bmatrix}9-6x&-18+12\\3x-2x&-6x+4\end{bmatrix}\). The off-diagonal entries already equal \(-6\) and \(x\).

The diagonal entries require \(9-6x=3\) and \(-6x+4=-2\). Each equation gives \(x=1\), so the same value satisfies every entry.`,
  },
  {
    id: 21429, number: 1366, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 19 },
    topic: "Matrices", difficulty: 4, methods: ["Determinant", "Power Series"],
    question: String.raw`Define a sequence of matrices as \(M_n=\begin{bmatrix}\frac1{n^2}&\frac{(-1)^{n+1}}n\\\frac1{n!}&n(\frac12)^n\end{bmatrix}\). Find the determinant of the resultant matrix \(\sum_{n=1}^\infty M_n\).`,
    choices: [String.raw`\(0\)`, String.raw`\(\frac{\pi^2}3-e\ln(2)-\ln(2)\)`, String.raw`\(\frac{\pi^2}3-e\ln(2)+\ln(2)\)`, String.raw`\(\frac{\pi^2}3-e\ln(2)\)`, "NOTA"], answer: "C",
    solution: String.raw`Sum the matrices entry by entry before taking the determinant. The upper left entry is the Basel sum \(\sum_{n\ge1}1/n^2=\pi^2/6\). The upper right is the alternating harmonic sum \(\ln2\), from the series for \(\ln(1+x)\) at \(x=1\).

The lower left is \(e-1\) because the exponential series for \(e\) starts at \(n=0\) with term \(1\). For the lower right, differentiate the geometric series and multiply by \(x\) to get \(\sum_{n\ge1}nx^n=x/(1-x)^2\). At \(x=1/2\) this gives \(2\).

The determinant is \((\pi^2/6)(2)-(e-1)\ln2=\pi^2/3-e\ln2+\ln2\).`,
  },
  {
    id: 21430, number: 1367, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 20 },
    topic: "Matrices", difficulty: 2, methods: ["Row Operations"],
    question: String.raw`Jae is using an augmented matrix to find the solution of a system of linear equations. Which of the following row operations will not change the solution set of an arbitrary linear system with at least three rows? Interpret powers and logarithms of rows entry by entry.

i. \(R_1\leftrightarrow R_2\)

ii. \(R_2\gets R_2+(R_1)^3\)

iii. \(R_1\gets R_2+R_3\)

iv. \(R_2\gets R_3+3R_2\)

v. \(R_3\gets3R_3\)

vi. \(R_1\gets R_1-\ln(R_2)\)`,
    choices: ["i, v only", "i, iv, v only", "i, iii, iv, v only", "i, ii, v only", "NOTA"], answer: "B",
    solution: String.raw`Swapping two equations (i) and multiplying an equation by a nonzero number (v) are reversible. For iv, first multiply row two by \(3\), then add row three. Subtracting row three and dividing by \(3\) would recover the original row.

In iii the old first equation is lost. In ii, cubing the entries of the equation \(x=2\) produces \(x=8\), so adding this to a second copy of \(x=2\) gives \(2x=10\) and destroys the original solution. Operation vi is even undefined if any entry is zero. Only i, iv, and v always preserve the solutions.`,
  },
  {
    id: 21431, number: 1368, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 21 },
    topic: "Matrices", difficulty: 3, methods: ["Eigenvalues", "Determinant"],
    question: String.raw`Let \(A=\begin{bmatrix}2&0&2&5\\1&3&4&0\\-1&-3&0&0\\3&0&1&-2\end{bmatrix}\). Find the sum of the sum of all eigenvalues of \(A\) and the product of all eigenvalues of \(A\), counting multiplicity.`,
    choices: [String.raw`\(-231\)`, String.raw`\(-228\)`, String.raw`\(-225\)`, String.raw`\(-222\)`, "NOTA"], answer: "C",
    solution: String.raw`The sum of all eigenvalues is the trace, \(2+3+0-2=3\). Their product is the determinant. To compute it, add the second row to the third. This preserves the determinant and leaves row three equal to \((0,0,4,0)\).

Expand at the \(4\) in position \((3,3)\) to get \(4\begin{vmatrix}2&0&5\\1&3&0\\3&0&-2\end{vmatrix}\). The middle column now has just one nonzero entry, giving \(4(3)[2(-2)-5(3)]=12(-19)=-228\). Adding the trace gives \(3-228=-225\).`,
  },
  {
    id: 21432, number: 1369, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 22 },
    topic: "Matrices", difficulty: 3, methods: ["Eigenvalues", "Conjugates"],
    question: String.raw`Let \(A\) be a \(3\times3\) matrix whose entries are real numbers. Which of the following statements is (are) true?

i. \(A\) could have two of its eigenvalues being \(1+2i\) and \(1-i\).

ii. If \(A\) has \(3\) as an eigenvalue with algebraic multiplicity \(2\), then \(A\) can have a non-real eigenvalue.

iii. If \(A\) has \(5\) as an eigenvalue with algebraic multiplicity \(3\), then \(5\) is the only eigenvalue of \(A\).

iv. The product of the eigenvalues of \(A\) is always the trace of \(A\).`,
    choices: ["i, ii only", "iii only", "i, ii, iii only", "i, ii, iii, iv only", "NOTA"], answer: "B",
    solution: String.raw`A real matrix has a characteristic polynomial with real coefficients, so nonreal eigenvalues occur in conjugate pairs. A cubic has only three roots counting multiplicity.

In i, the two proposed values also require \(1-2i\) and \(1+i\). These are four distinct values, which is impossible. In ii, two copies of \(3\) leave only one place, too few for a nonreal pair. In iii, three copies of \(5\) fill all places, so this statement is true.

The product of eigenvalues is the determinant. For the identity matrix the product is \(1\) and the trace is \(3\), disproving iv. Thus only iii holds.`,
  },
  {
    id: 21433, number: 1370, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 23 },
    topic: "Matrices", difficulty: 1, methods: ["Eigenvalues"],
    question: String.raw`Suppose \(A\) is a \(2\times2\) matrix with the eigenvector \(\begin{bmatrix}1\\2\end{bmatrix}\) associated with eigenvalue \(\lambda\). If \(A\begin{bmatrix}1\\2\end{bmatrix}=\begin{bmatrix}4\\8\end{bmatrix}\), find \(\lambda\).`,
    choices: [String.raw`\(\frac14\)`, String.raw`\(-4\)`, String.raw`\(4\)`, String.raw`\(0\)`, "NOTA"], answer: "C",
    solution: String.raw`By definition, an eigenvector \(v\) with eigenvalue \(\lambda\) satisfies \(Av=\lambda v\). Here the first component gives \(\lambda\cdot1=4\), so \(\lambda=4\). The second component confirms it because \(4\cdot2=8\). We need the factor taking the original vector to its image, which is why the reciprocal is incorrect.`,
  },
  {
    id: 21434, number: 1371, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 24 },
    topic: "Matrices", difficulty: 3, methods: ["Determinant", "Matrix Inverse"],
    question: String.raw`Is the set of real \(2\times2\) matrices with determinant \(1\) under matrix multiplication a group? Recall that a group requires closure, associativity, an identity, and an inverse in the set for every element.`,
    choices: ["Yes", "No, not associative", "No, no identity", "No, not all elements have inverses", "NOTA"], answer: "A",
    solution: String.raw`For any two such matrices \(A\) and \(B\), \(\det(AB)=\det(A)\det(B)=1\cdot1=1\). Thus the product belongs to the set. Matrix multiplication is associative, and the identity matrix \(I\) has determinant \(1\) and satisfies \(AI=IA=A\).

Since \(\det A=1\) is nonzero, \(A\) has an inverse. Moreover \(\det(A^{-1})=1/\det A=1\), so this inverse also belongs to the set. All group requirements are satisfied.`,
  },
  {
    id: 21435, number: 1372, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 25 },
    topic: "Matrices", difficulty: 3, methods: ["Matrix Multiplication"],
    question: String.raw`Is the set of real \(2\times2\) symmetric matrices with nonzero determinant under matrix multiplication a group? Recall that a group requires closure, associativity, an identity, and an inverse in the set for every element.`,
    choices: ["Yes", "No, not associative", "No, no identity", "No, not all elements have inverses", "NOTA"], answer: "E",
    solution: String.raw`Consider \(A=\begin{bmatrix}1&2\\2&3\end{bmatrix}\) and \(B=\begin{bmatrix}2&3\\3&0\end{bmatrix}\). Both are symmetric, with nonzero determinants \(-1\) and \(-9\). Yet \(AB=\begin{bmatrix}8&3\\13&6\end{bmatrix}\) is not symmetric because \(3\ne13\). The set fails closure.

Matrix multiplication is associative and the identity is symmetric. Each inverse is symmetric because \((A^{-1})^T=(A^T)^{-1}=A^{-1}\). Its determinant is also nonzero. Thus the set is not a group, and none of B, C, or D gives the actual reason. Choose NOTA.`,
  },
  {
    id: 21436, number: 1373, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 26 },
    topic: "Matrices", difficulty: 3, methods: ["Matrix Multiplication", "Matrix Inverse"],
    question: String.raw`Is the set of real \(2\times2\) orthogonal matrices under matrix multiplication a group? Hint: a matrix \(A\) is orthogonal if \(AA^T=I\), where \(I\) is the identity matrix. A group requires closure, associativity, an identity, and an inverse in the set for every element.`,
    choices: ["Yes", "No, not associative", "No, no identity", "No, not all elements have inverses", "NOTA"], answer: "A",
    solution: String.raw`For any two orthogonal matrices \(A,B\), the transpose reverses the order of a product. Therefore \((AB)(AB)^T=ABB^TA^T=AIA^T=I\). This verifies closure. Multiplication is associative, and \(II^T=I\) shows the identity belongs to the set.

The relation \(AA^T=I\) makes \(A^T\) the inverse of the square matrix \(A\). Thus \(A^TA=I\) too, which shows that \(A^T\) is itself orthogonal. Every element has an inverse in the set, so this is a group.`,
  },
  {
    id: 21437, number: 1374, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 27 },
    topic: "Vectors", difficulty: 3, methods: ["Determinant"],
    question: String.raw`Find all real values of \(c\) so that \(\begin{bmatrix}2\\5\end{bmatrix}\) is in \(\operatorname{Span}\left\{\begin{bmatrix}1\\-1\end{bmatrix},\begin{bmatrix}3\\c\end{bmatrix}\right\}\). The span is the set of all real linear combinations of the given vectors.`,
    choices: [String.raw`\(c=0\)`, String.raw`All \(c\) except \(0\)`, String.raw`\(c=-3\)`, String.raw`All \(c\) except \(-3\)`, "NOTA"], answer: "D",
    solution: String.raw`We need scalars \(x,y\) with \(x+3y=2\) and \(-x+cy=5\). Adding the equations gives \((c+3)y=7\). If \(c=-3\) this says \(0=7\), so the target is outside the span.

For every other \(c\) take \(y=7/(c+3)\) and \(x=2-3y\). These satisfy both equations. Equivalently, the matrix with the given columns has determinant \(c+3\), so the columns span the whole plane whenever \(c\ne-3\).`,
  },
  {
    id: 21438, number: 1375, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 28 },
    topic: "Vectors", difficulty: 3, methods: [],
    question: String.raw`Assume \(u,v,\) and \(w\) are nonzero vectors in \(\mathbb R^n\) where \(u\) and \(v\) are not scalar multiples of each other and \(c_1u+c_2v=w\) for some real numbers \(c_1\) and \(c_2\). The span of two vectors consists of their real linear combinations. If \(\operatorname{Span}\{u,v\}=\operatorname{Span}\{v,w\}\), which condition must hold?`,
    choices: [String.raw`\(c_1=0\)`, String.raw`\(c_1\ne0\)`, String.raw`\(c_2=0\)`, String.raw`\(c_2\ne0\)`, "NOTA"], answer: "B",
    solution: String.raw`Since \(u\) and \(v\) are independent, they span a plane. If \(c_1=0\), then \(w=c_2v\), and the span of \(v,w\) would be just the line through \(v\). Therefore \(c_1\ne0\) is necessary.

It is also sufficient. We can recover \(u=(w-c_2v)/c_1\) from \(v,w\), and \(w\) already belongs to the span of \(u,v\). There is no restriction on \(c_2\). For example \(w=u\) and \(w=u+v\) both give equality of the spans.`,
  },
  {
    id: 21439, number: 1376, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 29 },
    topic: "Vectors", difficulty: 3, methods: [],
    question: String.raw`Assume \(u,v,\) and \(w\) are nonzero vectors in \(\mathbb R^n\) where \(u\) and \(v\) are not scalar multiples of each other and \(c_1u+c_2v=w\) for some real numbers \(c_1\) and \(c_2\). The span of two vectors consists of their real linear combinations. Which condition is necessary and sufficient for \(\operatorname{Span}\{v,w\}\) not to contain \(u\)?`,
    choices: [String.raw`\(c_1=0\)`, String.raw`\(c_1\ne0\)`, String.raw`\(c_2=0\)`, String.raw`\(c_2\ne0\)`, "NOTA"], answer: "A",
    solution: String.raw`If \(c_1\ne0\), rearrange the given relation to get \(u=(w-c_2v)/c_1\). This would express \(u\) in the span of \(v,w\), so exclusion requires \(c_1=0\). Conversely, \(c_1=0\) gives \(w=c_2v\), so that span is the line through \(v\). The independent vector \(u\) cannot lie on it.

Although \(c_2\ne0\) follows in this case because \(w\ne0\), it is insufficient by itself. For example \(w=u+v\) has \(c_2=1\) but \(u=w-v\) is in the span. Only A is equivalent to the required exclusion.`,
  },
  {
    id: 21440, number: 1377, division: "Alpha",
    source: { competition: "2025 FAMAT State Convention", event: "Alpha Matrices & Vectors", questionNumber: 30 },
    topic: "Vectors", difficulty: 4, methods: ["Dot Product"],
    question: String.raw`For \(x,y,z\in\mathbb R\) not all zero, find \(\displaystyle\max\left(\frac{-xz-xy+yz}{x^2+y^2+z^2}\right)-\min\left(\frac{-xz-xy+yz}{x^2+y^2+z^2}\right)\).`,
    choices: [String.raw`\(1\)`, String.raw`\(\frac43\)`, String.raw`\(\frac32\)`, String.raw`\(2\)`, "NOTA"], answer: "C",
    solution: String.raw`Write \(v=\langle x,y,z\rangle\) and \(w=\langle-z,-x,y\rangle\). The numerator is \(v\cdot w\) and both vectors have squared length \(S=x^2+y^2+z^2\). By the dot product bound, the quotient is at most \(1\). Taking \((x,y,z)=(1,-1,-1)\) makes \(v=w\), so this maximum is attained.

For the minimum, expand \((x-y-z)^2=S+2(-xz-xy+yz)\). The quotient is therefore \(-1/2+(x-y-z)^2/(2S)\). Since \(S>0\) the smallest possible value is \(-1/2\), attained for example at \((1,1,0)\). Subtracting the extrema gives \(1-(-1/2)=3/2\).`,
  },
];
