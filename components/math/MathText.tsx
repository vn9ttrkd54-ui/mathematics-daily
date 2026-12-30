import katex from "katex";
import Image from "next/image";

type MathTextProps = { children: string; className?: string };
const MATH_DELIMITER = /(\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\[\[solution-diagram:(?:theta-states25-t2-10|theta-states25-t2-18|theta-states25-t2-21|theta-states25-t2-24|theta-states25-t2-29|theta-states25-t5-10|theta-states25-t5-12|theta-states25-t5-15|theta-states25-t5-17|theta-states25-t5-21|theta-states25-t5-23|theta-states25-t5-27|theta-states25-t5-28|theta-states25-t5-6|theta-states25-t5-7|theta-states25-t5-9|alpha-states26-a2-18|alpha-states26-a2-28|mu-states26-m1-15|mu-states26-m5-28|theta-states26-t4-1|theta-states26-t4-10|theta-states26-t4-13|theta-states26-t4-14|theta-states26-t4-15|theta-states26-t4-17|theta-states26-t4-19|theta-states26-t4-20|theta-states26-t4-22|theta-states26-t4-23|theta-states26-t4-24|theta-states26-t4-26|theta-states26-t4-7|theta-states26-t6-11|theta-states26-t6-12|theta-states26-t6-19|theta-states26-t6-29|alpha-2023-buchholz-29|alpha-2023-buchholz-6|alpha-2023-buchholz-9|alpha-2023-feb-11|alpha-2023-jan-1|alpha-2023-jan-14|alpha-2023-jan-21|alpha-2023-jan-22|alpha-2023-jan-24|alpha-2023-jan-26|alpha-2023-jan-5|alpha-2023-mar-16|alpha-2023-mar-26|alpha-2022-ahs-23|alpha-2022-ahs-5|alpha-2022-jan-10|alpha-2022-jan-26|alpha-2022-mar-18|alpha-2022-mar-22|alpha-2022-mar-28|alpha-2022-mar-29|mu-2022-feb-26|mu-2023-(?:sw-11|mar-26)|alpha-2024-(?:king-(?:7|15|16|17|18|23|24|29)|mar-19-21)|alpha-2025-(?:state-30|feb-8|feb-3|feb-5|king-17|mar-30)|mu-(?:194|196|201|217|227|302|313|320|325|345|502|558)|theta-2023-(?:jan-(?:26|29)|feb-11)|theta-2024-(?:bc-(?:10|26|27)|jan-29|king-(?:6|7|9|13|17|25|29))|theta-2025-king-14|theta-7|theta-nsu-2026-14|theta-feb-2026-(?:6|11|21|27|28|29))\]\])/g;
// Explicit local allowlist: never interpret arbitrary URLs or HTML from text.
const SOLUTION_DIAGRAMS: Record<string, { src: string; alt: string; width: number; height: number }> = {
  "[[solution-diagram:alpha-states26-a2-18]]": {
    src: "/questions/alpha-states26-a2-18-solution.svg",
    alt: "Four equal petals meet at the origin, one in each quadrant. The curve is symmetric about both axes and the origin.",
    width: 240, height: 240,
  },
  "[[solution-diagram:alpha-states26-a2-28]]": {
    src: "/questions/alpha-states26-a2-28-solution.svg",
    alt: "PR is horizontal from the plane’s starting point P. The final plane location P′ is directly above the peak Q, which is directly above R. PP′ rises at 25° and PQ rises at 20°.",
    width: 390, height: 215,
  },
  "[[solution-diagram:mu-states26-m1-15]]": {
    src: "/questions/mu-states26-m1-15-solution.svg",
    alt: "Four hydrogen atoms at alternate corners of a cube connect to a carbon atom at its center. The four atoms form a regular tetrahedron.",
    width: 300, height: 218,
  },
  "[[solution-diagram:mu-states26-m5-28]]": {
    src: "/questions/mu-states26-m5-28-solution.svg",
    alt: "Regular hexagon KEQING has KE across the top and NI across the bottom. A lies one quarter of the way down EI, with segments to G and N. GX is perpendicular to the extension of KE at X.",
    width: 355, height: 326,
  },
  "[[solution-diagram:theta-states26-t4-1]]": {
    src: "/questions/theta-states26-t4-1-solution.svg",
    alt: "The perpendicular from the center bisects the chord of length 4. The right triangle has legs 2 and 5 and hypotenuse r.",
    width: 224, height: 198,
  },
  "[[solution-diagram:theta-states26-t4-10]]": {
    src: "/questions/theta-states26-t4-10-solution.svg",
    alt: "Rectangle RECT divided at N into triangles with areas 24 above, 40 at left, 36 below, and 20 to the right. The altitude splits height x into h and x − h.",
    width: 284, height: 182,
  },
  "[[solution-diagram:theta-states26-t4-13]]": {
    src: "/questions/theta-states26-t4-13-solution.svg",
    alt: "A right trapezoid split into a square and a right triangle. Its longer diagonal spans 17 horizontally and 12 vertically.",
    width: 221, height: 177,
  },
  "[[solution-diagram:theta-states26-t4-14]]": {
    src: "/questions/theta-states26-t4-14-solution.svg",
    alt: "Number line with open interval from √40 to √202 highlighted within the triangle bounds 2 and 20.",
    width: 345, height: 77,
  },
  "[[solution-diagram:theta-states26-t4-15]]": {
    src: "/questions/theta-states26-t4-15-solution.svg",
    alt: "A central cylinder and two end cones with common axis UR.",
    width: 215, height: 180,
  },
  "[[solution-diagram:theta-states26-t4-17]]": {
    src: "/questions/theta-states26-t4-17-solution.svg",
    alt: "Convex RSTU with RS, ST and TU each labeled 10. Diagonal SU is bisected by the altitude from T. A perpendicular drops from S to RU.",
    width: 246, height: 172,
  },
  "[[solution-diagram:theta-states26-t4-19]]": {
    src: "/questions/theta-states26-t4-19-solution.svg",
    alt: "Quarter circle TRS with P on RT and Q on the arc. PQ and QS meet at right angles and have lengths 6 and 8. The circle extends to X with XS a diameter and XPQ collinear.",
    width: 318, height: 204,
  },
  "[[solution-diagram:theta-states26-t4-20]]": {
    src: "/questions/theta-states26-t4-20-solution.svg",
    alt: "Greta’s range includes three quarters of a disk of radius 14 and an additional quarter disk of radius 4 beyond the short wall.",
    width: 310, height: 318,
  },
  "[[solution-diagram:theta-states26-t4-22]]": {
    src: "/questions/theta-states26-t4-22-solution.svg",
    alt: "A supported arrangement of 23 boxes. From back to front the rows of heights are 3 1 2 1 1, 1 3 1 2 1 and 3 1 1 1 1.",
    width: 280, height: 311,
  },
  "[[solution-diagram:theta-states26-t4-23]]": {
    src: "/questions/theta-states26-t4-23-solution.svg",
    alt: "Right triangle SRT on the coordinate grid. SR rises at 30 degrees from S at the origin and ST lies along the positive horizontal axis.",
    width: 274, height: 175,
  },
  "[[solution-diagram:theta-states26-t4-24]]": {
    src: "/questions/theta-states26-t4-24-solution.svg",
    alt: "Rectangle RSTU with the top edge tangent to the semicircle. The chord RP of length 6 ends on TU. C is the center and Q the far endpoint of the diameter.",
    width: 256, height: 170,
  },
  "[[solution-diagram:theta-states26-t4-26]]": {
    src: "/questions/theta-states26-t4-26-solution.svg",
    alt: "Triangle RST with PQ parallel to ST, SP equal to 40 and QT equal to 32. The bisectors SC and TC meet at the incenter C on PQ.",
    width: 284, height: 194,
  },
  "[[solution-diagram:theta-states26-t4-7]]": {
    src: "/questions/theta-states26-t4-7-solution.svg",
    alt: "Triangle RST with legs 12 and 16, hypotenuse 20, angle bisector RP and midpoint Q of ST.",
    width: 250, height: 216,
  },
  "[[solution-diagram:theta-states26-t6-11]]": {
    src: "/questions/theta-states26-t6-11-solution.svg",
    alt: "Unit square S and its 45-degree rotation T overlap in a quadrilateral with vertices O, P, Q and (0, 1). A blue segment from the origin O to Q on the top of S divides it into two triangles.",
    width: 360, height: 310,
  },
  "[[solution-diagram:theta-states26-t6-12]]": {
    src: "/questions/theta-states26-t6-12-solution.svg",
    alt: "The four side midpoints of a nonsquare rhombus form a rectangle with unequal adjacent sides. All four interior angles of the rectangle are marked as right angles.",
    width: 332, height: 206,
  },
  "[[solution-diagram:theta-states26-t6-19]]": {
    src: "/questions/theta-states26-t6-19-solution.svg",
    alt: "Parallelogram ABCD is inside a rectangle with lower left corner A and upper right corner C. Points B and D are on the same vertical line, D above B.",
    width: 170, height: 324,
  },
  "[[solution-diagram:theta-states26-t6-29]]": {
    src: "/questions/theta-states26-t6-29-solution.svg",
    alt: "Region T is the closed diamond with vertices (±2n, 0) and (0, ±n). Region S extends outward from (±n, 0) in two wedges. Their overlap is the darker region by the left and right tips of the diamond.",
    width: 390, height: 260,
  },
  "[[solution-diagram:theta-states25-t2-10]]": {
    src: "/questions/theta-states25-t2-10-solution.svg",
    alt: "Square RSTU of side 4 with RU centered on the diameter and S and T on the arc. Radius CT is the hypotenuse of right triangle CUT.",
    width: 248, height: 177,
  },
  "[[solution-diagram:theta-states25-t2-18]]": {
    src: "/questions/theta-states25-t2-18-solution.svg",
    alt: "Two concentric circles with the ring shaded. Chord RS touches the smaller circle. CD is perpendicular to RS and DS has length 4.",
    width: 240, height: 212,
  },
  "[[solution-diagram:theta-states25-t2-21]]": {
    src: "/questions/theta-states25-t2-21-solution.svg",
    alt: "Two horizontal rectangles share a vertical edge, and a third spans their join on top. The two ledges have lengths d and x − d.",
    width: 318, height: 184,
  },
  "[[solution-diagram:theta-states25-t2-24]]": {
    src: "/questions/theta-states25-t2-24-solution.svg",
    alt: "A leash is attached at P, the lower end of the left vertical wall of a regular octagon with sides of 60 feet. The main 225° sector and two additional 45° sectors are shaded.",
    width: 322, height: 251,
  },
  "[[solution-diagram:theta-states25-t2-29]]": {
    src: "/questions/theta-states25-t2-29-solution.svg",
    alt: "Square PUNK with right side PU a chord and R the midpoint of NK. Diameter RS meets PU at T, with TS = 4. Radius CP completes right triangle CTP.",
    width: 265, height: 237,
  },
  "[[solution-diagram:theta-states25-t5-10]]": {
    src: "/questions/theta-states25-t5-10-solution.svg",
    alt: "A number line marks 3 and 21 as triangle bounds and highlights the open interval from √63 to 15 for acute triangles.",
    width: 340, height: 72,
  },
  "[[solution-diagram:theta-states25-t5-12]]": {
    src: "/questions/theta-states25-t5-12-solution.svg",
    alt: "Rhombus RSTU has side 12. Its diagonals intersect perpendicularly and split angle U into two 30 degree angles. The half-diagonals measure 6 and 6√3.",
    width: 264, height: 192,
  },
  "[[solution-diagram:theta-states25-t5-15]]": {
    src: "/questions/theta-states25-t5-15-solution.svg",
    alt: "Two adjacent six-by-ten rectangles represent two turns. The stripe runs diagonally from the upper left to the lower right of the unfolded surface.",
    width: 286, height: 245,
  },
  "[[solution-diagram:theta-states25-t5-17]]": {
    src: "/questions/theta-states25-t5-17-solution.svg",
    alt: "A circle with diameter QR split into QS of length 6 and SR of length 4. PS is perpendicular to QR, and QP is dashed. C is the midpoint of QR and radius CP has length 5.",
    width: 264, height: 237,
  },
  "[[solution-diagram:theta-states25-t5-21]]": {
    src: "/questions/theta-states25-t5-21-solution.svg",
    alt: "A right circular cone is inscribed in a sphere with base diameter RS and vertex T below the base. In the cross section, the right triangle OMS has legs 10 − r and 4 and hypotenuse r.",
    width: 260, height: 247,
  },
  "[[solution-diagram:theta-states25-t5-23]]": {
    src: "/questions/theta-states25-t5-23-solution.svg",
    alt: "A right pyramid has square base with corner P and apex Q. A right triangle has hypotenuse PQ of length 130, horizontal leg 50√2 and vertical height h.",
    width: 280, height: 234,
  },
  "[[solution-diagram:theta-states25-t5-27]]": {
    src: "/questions/theta-states25-t5-27-solution.svg",
    alt: "The ceiling and one wall are unfolded into adjacent squares. The diagonal from S to F has horizontal run 3 + 6 and vertical rise 3.",
    width: 281, height: 164,
  },
  "[[solution-diagram:theta-states25-t5-28]]": {
    src: "/questions/theta-states25-t5-28-solution.svg",
    alt: "Two wires run from each pole’s top to the other pole’s base and cross 6 feet above ground. The bases are 12 feet apart and the left pole is 8 feet tall. The horizontal distance from the crossing to the right pole is d.",
    width: 203, height: 340,
  },
  "[[solution-diagram:theta-states25-t5-6]]": {
    src: "/questions/theta-states25-t5-6-solution.svg",
    alt: "T, P, Q and U lie on a line. RT equals RP, while RS, SP and SQ are equal. Angles RTP and SQU measure 50 and 100 degrees. The base angles of RSP are each 50 degrees, leaving 80 degrees at S.",
    width: 394, height: 205,
  },
  "[[solution-diagram:theta-states25-t5-7]]": {
    src: "/questions/theta-states25-t5-7-solution.svg",
    alt: "PT is a radius perpendicular to chord RS at U. PS measures 10 and US measures 8. PU measures 6 and the additional radius TS has length r.",
    width: 258, height: 237,
  },
  "[[solution-diagram:theta-states25-t5-9]]": {
    src: "/questions/theta-states25-t5-9-solution.svg",
    alt: "An altitude splits the lower base into lengths 3 and 6. A diagonal of length 2√13 forms a right triangle with the altitude and the segment of length 6.",
    width: 266, height: 157,
  },
  "[[solution-diagram:alpha-2022-ahs-23]]": {
    src: "/questions/alpha-2022-ahs-23-solution.svg",
    alt: "The circles A and B have probabilities 0.3 and 0.5 and overlap with probability 0.1. The region in A only is a, the region in B only is b, and the region outside both is c.",
    width: 400, height: 218,
  },
  "[[solution-diagram:alpha-2022-ahs-5]]": {
    src: "/questions/alpha-2022-ahs-5-solution.svg",
    alt: "A Venn diagram shows totals of 39 for Spanish, 25 for French and 13 for Japanese. The respective single-language counts are 28, 16 and 7. The Spanish and Japanese only region is a, Spanish and French only is b, French and Japanese only is c, the three-way overlap holds 2, and d is outside all three.",
    width: 420, height: 320,
  },
  "[[solution-diagram:alpha-2022-jan-10]]": {
    src: "/questions/alpha-2022-jan-10-solution.svg",
    alt: "Two lines, one increasing from a negative y-intercept and one decreasing from a positive y-intercept, meet the x-axis to the right of the origin.",
    width: 265, height: 165,
  },
  "[[solution-diagram:alpha-2022-jan-26]]": {
    src: "/questions/alpha-2022-jan-26-solution.svg",
    alt: "Two arrows point right to a shared finish. The faster cyclist starts k miles behind and travels 8a miles, while the slower cyclist travels 8b miles.",
    width: 307, height: 110,
  },
  "[[solution-diagram:alpha-2022-mar-18]]": {
    src: "/questions/alpha-2022-mar-18-solution.svg",
    alt: "The triangle for quadrant II angle α has signed horizontal displacement −9, height 40 and hypotenuse 41. For β the sides are 8, 15 and 17. For θ, half the sum of the angles, the legs are 5 and 37 with hypotenuse the square root of 1394.",
    width: 446, height: 263,
  },
  "[[solution-diagram:alpha-2022-mar-22]]": {
    src: "/questions/alpha-2022-mar-22-solution.svg",
    alt: "Triangle with base from (1, 1) to (3, 1) and apex at (2, 2). A dashed perpendicular marked r joins the centroid C at (2, 4/3) to the line y = −x at (1/3, −1/3).",
    width: 460, height: 375,
  },
  "[[solution-diagram:alpha-2022-mar-28]]": {
    src: "/questions/alpha-2022-mar-28-solution.svg",
    alt: "The 45 degree angle of depression from the horizontal lies at Crossfire. The vertical drop to her prey is 20 feet and the diagonal distance is h.",
    width: 350, height: 312,
  },
  "[[solution-diagram:alpha-2022-mar-29]]": {
    src: "/questions/alpha-2022-mar-29-solution.svg",
    alt: "Two straight lines of slopes approximately 0.618 and −1.618 intersect at the origin. The axes have equal scales.",
    width: 418, height: 296,
  },
  "[[solution-diagram:mu-2022-feb-26]]": {
    src: "/questions/mu-2022-feb-26-solution.svg",
    alt: "Cross section of an inscribed cone. The apex is a distance R above the sphere’s center. The horizontal base is h below the center. Half the base length r and the vertical distance h are legs of a right triangle with hypotenuse R.",
    width: 296, height: 296,
  },
  "[[solution-diagram:alpha-2023-buchholz-29]]": {
    src: "/questions/alpha-2023-buchholz-29-solution.svg",
    alt: "The graph of y = |x² + ax + 5| has two upward outer arms and a reflected middle arch. The line y = a crosses each outer arm and touches the top of the arch, giving three distinct intersections.",
    width: 350, height: 174,
  },
  "[[solution-diagram:alpha-2023-buchholz-6]]": {
    src: "/questions/alpha-2023-buchholz-6-solution.svg",
    alt: "A, C, H, and C′ lie in that order on a horizontal line. B is directly above H. Triangles ABC and ABC′ share altitude BH. The shaded triangle CBC′ shows the difference in area.",
    width: 320, height: 220,
  },
  "[[solution-diagram:alpha-2023-buchholz-9]]": {
    src: "/questions/alpha-2023-buchholz-9-solution.svg",
    alt: "The graph of y = 3 − |x − 1| rises from (−1, 1) to (1, 3) and falls to (2, 2). The shaded region above the x-axis is split at x = 1 into two trapezoids.",
    width: 320, height: 272,
  },
  "[[solution-diagram:alpha-2023-feb-11]]": {
    src: "/questions/alpha-2023-feb-11-solution.svg",
    alt: "Parametric values for x = −4 sin t and y = 2 cos t. At t = 0, π/2 and π, the points are (0, 2), (−4, 0) and (0, −2), respectively.",
    width: 340, height: 122,
  },
  "[[solution-diagram:alpha-2023-jan-1]]": {
    src: "/questions/alpha-2023-jan-1-solution.svg",
    alt: "Sign chart with vertical asymptotes at −3 and 0. The quotient is positive to the left of −3 and to the right of 0, and negative in between.",
    width: 332, height: 109,
  },
  "[[solution-diagram:alpha-2023-jan-14]]": {
    src: "/questions/alpha-2023-jan-14-solution.svg",
    alt: "Synthetic division by x minus 6. The coefficients are 1, −8, 15, −30, 76, −20. The products are 6, −12, 18, −72, 24. The bottom row is 1, −2, 3, −12, 4 with remainder 4.",
    width: 315, height: 99,
  },
  "[[solution-diagram:alpha-2023-jan-21]]": {
    src: "/questions/alpha-2023-jan-21-solution.svg",
    alt: "Two disjoint circles with radii 2 and 1. Their centers differ by 6 horizontally and 4 vertically. The closest points T and S lie on the line segment connecting the centers.",
    width: 315, height: 255,
  },
  "[[solution-diagram:alpha-2023-jan-22]]": {
    src: "/questions/alpha-2023-jan-22-solution.svg",
    alt: "Reference triangle for positive x with adjacent leg 1, opposite leg x, hypotenuse √(x² + 1), and angle θ = arctan(x).",
    width: 295, height: 173,
  },
  "[[solution-diagram:alpha-2023-jan-24]]": {
    src: "/questions/alpha-2023-jan-24-solution.svg",
    alt: "Sign chart for the radicand, with vertical asymptotes at −3 and 0, a hole at −2 and a zero at 1. The signs from left to right are negative, positive, positive, negative, positive.",
    width: 332, height: 109,
  },
  "[[solution-diagram:alpha-2023-jan-26]]": {
    src: "/questions/alpha-2023-jan-26-solution.svg",
    alt: "Triangle with a 30° angle between sides x and √2, and opposite side 1. Angle A is opposite √2 and angle B is opposite x. Image not to scale.",
    width: 254, height: 209,
  },
  "[[solution-diagram:alpha-2023-jan-5]]": {
    src: "/questions/alpha-2023-jan-5-solution.svg",
    alt: "Reference triangle in Quadrant III with signed coordinates −4 and −3, hypotenuse 5, and angle θ measured from the positive x-axis.",
    width: 260, height: 175,
  },
  "[[solution-diagram:alpha-2023-mar-16]]": {
    src: "/questions/alpha-2023-mar-16-solution.svg",
    alt: "A three-by-three matrix with rows (1, 1, 0), (0, 1, 1), and (1, 0, 1).",
    width: 200, height: 144,
  },
  "[[solution-diagram:alpha-2023-mar-26]]": {
    src: "/questions/alpha-2023-mar-26-solution.svg",
    alt: "A cross with twelve sides of length 10. Dashed lines separate four outer squares from a central square.",
    width: 296, height: 296,
  },
  "[[solution-diagram:mu-2023-mar-26]]": {
    src: "/questions/mu-2023-mar-26-solution.svg",
    alt: "Triangle with apex C, base center B, and right base endpoint A. The incircle centered at I touches the base at B and both sloping sides. AI bisects the angle at A.",
    width: 250, height: 311,
  },
  "[[solution-diagram:mu-2023-sw-11]]": {
    src: "/questions/mu-2023-sw-11-solution.svg",
    alt: "The river is 4 miles wide. The destination is 8 miles downstream. The red diagonal swimming path has length Y and lands X miles downstream. The remaining red segment along the shore has length 8 minus X.",
    width: 367, height: 232,
  },
  "[[solution-diagram:alpha-2024-king-15]]": {
    src: "/questions/alpha-2024-king-15-solution.svg",
    alt: "Triangle STR with right angle T. P lies on ST with PT equal to 3 and TR equal to 4. Segment SP is labeled x.",
    width: 256, height: 220,
  },
  "[[solution-diagram:alpha-2024-king-16]]": {
    src: "/questions/alpha-2024-king-16-solution.svg",
    alt: "Unfolded 8 by 6 ceiling and front wall with a straight segment from ceiling center S to floor corner P.",
    width: 236, height: 315,
  },
  "[[solution-diagram:alpha-2024-king-17]]": {
    src: "/questions/alpha-2024-king-17-solution.svg",
    alt: "A westward leg of length m, a 150° turn and a 3-mile leg ending √3 miles from the starting point S.",
    width: 330, height: 150,
  },
  "[[solution-diagram:alpha-2024-king-18]]": {
    src: "/questions/alpha-2024-king-18-solution.svg",
    alt: "Triangle TRS with side TS of length 11 and SR of length 10. Altitude SU meets TR at U.",
    width: 326, height: 216,
  },
  "[[solution-diagram:alpha-2024-king-23]]": {
    src: "/questions/alpha-2024-king-23-solution.svg",
    alt: "R, S and U lie on one straight line with a ray ST forming two adjacent angles.",
    width: 310, height: 145,
  },
  "[[solution-diagram:alpha-2024-king-24]]": {
    src: "/questions/alpha-2024-king-24-solution.svg",
    alt: "Quartic crossing the x-axis at −2 and 2 and tangent at 1. Its outer branches are positive.",
    width: 346, height: 300,
  },
  "[[solution-diagram:alpha-2024-king-29]]": {
    src: "/questions/alpha-2024-king-29-solution.svg",
    alt: "Isosceles trapezoid RSTU with shorter base RS of length 5, legs of length 8 and a resting lion. Feet P and Q lie on UT below R and S.",
    width: 340, height: 194,
  },
  "[[solution-diagram:alpha-2024-king-7]]": {
    src: "/questions/alpha-2024-king-7-solution.svg",
    alt: "Right triangle with angle θ opposite a side of length x and hypotenuse 1.",
    width: 272, height: 164,
  },
  "[[solution-diagram:alpha-2024-mar-19-21]]": {
    src: "/questions/alpha-2024-mar-19-21-solution.svg",
    alt: "Course counts. Only Calculus 24, only Pre-Calculus 2, only Statistics 23. The corresponding pair-only counts are 11, 22 and 27. Three take all courses and 76 take none.",
    width: 350, height: 314,
  },
  "[[solution-diagram:alpha-2025-state-30]]": {
    src: "/questions/alpha-2025-state-30-solution.svg",
    alt: "A disk of radius 3 centered at the origin contains two disks of radius 2 centered at (−1, 0) and (1, 0). The shaded area lies outside both smaller disks.",
    width: 318, height: 318,
  },
  "[[solution-diagram:alpha-2025-feb-8]]": {
    src: "/questions/alpha-2025-feb-8-solution.svg",
    alt: "A radius to the upper right corner makes a right triangle of height 4√5 and base 2√5.",
    width: 320, height: 205,
  },
  "[[solution-diagram:alpha-2025-feb-3]]": {
    src: "/questions/alpha-2025-feb-3-solution.svg",
    alt: "Right triangle with side 2√6 opposite θ and hypotenuse 5.",
    width: 270, height: 155,
  },
  "[[solution-diagram:alpha-2025-feb-5]]": {
    src: "/questions/alpha-2025-feb-5-solution.svg",
    alt: "Number line showing the critical angles π/6, 2π/3, 5π/6 and 4π/3.",
    width: 380, height: 105,
  },
  "[[solution-diagram:alpha-2025-king-17]]": {
    src: "/questions/alpha-2025-king-17-solution.svg",
    alt: "Perpendicular distance d from circle center to a chord; half-chord is 5 and radius is 10.",
    width: 250, height: 220,
  },
  "[[solution-diagram:alpha-2025-mar-30]]": {
    src: "/questions/alpha-2025-mar-30-solution.svg",
    alt: "Possible sequence lengths n and corresponding first terms a, including zero and negative first terms ruled out by the question.",
    width: 324, height: 151,
  },
  "[[solution-diagram:theta-2023-jan-26]]": {
    src: "/questions/theta-2023-jan-26-solution.svg",
    alt: "The circle and ellipse intersect at (3, 4), (−3, 4), (−3, −4), and (3, −4).",
    width: 400, height: 432,
  },
  "[[solution-diagram:theta-2023-jan-29]]": {
    src: "/questions/theta-2023-jan-29-solution.svg",
    alt: "The shaded kite joins the four intersections of two parabolas. Its diagonals lie on perpendicular lines.",
    width: 440, height: 440,
  },
  "[[solution-diagram:theta-2023-feb-11]]": {
    src: "/questions/theta-2023-feb-11-solution.svg",
    alt: "The three boundary lines enclose a triangle with vertices (−6, −11), (−1/2, 0), and (4/3, 0).",
    width: 364, height: 396,
  },
  "[[solution-diagram:theta-2024-bc-10]]": {
    src: "/questions/theta-2024-bc-10-solution.svg",
    alt: "For k equal to 10 the solution is above both lines. The steeper boundary is included and the dashed one is excluded.",
    width: 310, height: 274,
  },
  "[[solution-diagram:theta-2024-bc-26]]": {
    src: "/questions/theta-2024-bc-26-solution.svg",
    alt: "The difference f(x) minus one is negative outside −2 and 2, positive between them except at zero, and zero at zero. The endpoints are excluded.",
    width: 316, height: 126,
  },
  "[[solution-diagram:theta-2024-bc-27]]": {
    src: "/questions/theta-2024-bc-27-solution.svg",
    alt: "The graph of negative x times (x minus seven) squared crosses the axis at 0 and touches it at 7. Detail near the roots.",
    width: 330, height: 215,
  },
  "[[solution-diagram:theta-2024-jan-29]]": {
    src: "/questions/theta-2024-jan-29-solution.svg",
    alt: "The original ellipse and its reflection across y = x/2. The reflected ellipse touches the horizontal line y = −12 at (7, −12).",
    width: 348, height: 316,
  },
  "[[solution-diagram:theta-2024-king-6]]": {
    src: "/questions/theta-2024-king-6-solution.svg",
    alt: "The line y = 16 touches the middle peak at x = 0 and crosses both outer branches.",
    width: 324, height: 215,
  },
  "[[solution-diagram:theta-2024-king-7]]": {
    src: "/questions/theta-2024-king-7-solution.svg",
    alt: "Shaded trapezoid with vertices (8, 2), (10, 2), (10, 7), (8, 8).",
    width: 272, height: 238,
  },
  "[[solution-diagram:theta-2024-king-9]]": {
    src: "/questions/theta-2024-king-9-solution.svg",
    alt: "The region above y = 2 and below the inverted V has vertex (3, 4) and base from (2.5, 2) to (3.5, 2).",
    width: 302, height: 210,
  },
  "[[solution-diagram:theta-2024-king-13]]": {
    src: "/questions/theta-2024-king-13-solution.svg",
    alt: "One possible parabola opens left, touches the y-axis at its vertex and passes through A on the negative x-axis.",
    width: 292, height: 218,
  },
  "[[solution-diagram:theta-2024-king-17]]": {
    src: "/questions/theta-2024-king-17-solution.svg",
    alt: "The particle moves from the origin to (2, 6), turns at a right angle and reaches (20, 0).",
    width: 346, height: 168,
  },
  "[[solution-diagram:theta-2024-king-25]]": {
    src: "/questions/theta-2024-king-25-solution.svg",
    alt: "Counts obtainable using whole packs of four and seven. One is the first gap, and 18 through 21 are consecutive possible totals.",
    width: 330, height: 196,
  },
  "[[solution-diagram:theta-2024-king-29]]": {
    src: "/questions/theta-2024-king-29-solution.svg",
    alt: "Values for x = 1 through 6. The completed rows give −9, −6, −5, −6, −9, −14 with constant second difference −2.",
    width: 348, height: 194,
  },
  "[[solution-diagram:theta-2025-king-14]]": {
    src: "/questions/theta-2025-king-triangle-solution.svg",
    alt: "The original triangle has base 6 and height 3. After translation and a vertical stretch about the translated vertex, the enclosed triangle has base 2 and height 3.",
    width: 460, height: 207,
  },
  "[[solution-diagram:theta-nsu-2026-14]]": {
    src: "/questions/theta-nsu-2026-14-solution.svg",
    alt: "Absolute-value graph h(x) equals |x+2| plus |2x+10|, intersecting y equals 4 at x negative sixteen thirds and negative four.",
    width: 620, height: 430,
  },
  "[[solution-diagram:theta-feb-2026-6]]": {
    src: "/questions/theta-feb-2026-6-solution.svg",
    alt: "The overlap of y at most 4 minus 2x and y at least x over 2 plus 1, with closed boundaries intersecting at six fifths, eight fifths. No overlap lies in Quadrant IV.",
    width: 620, height: 430,
  },
  "[[solution-diagram:theta-feb-2026-11]]": {
    src: "/questions/theta-feb-2026-11-solution.svg",
    alt: "Salt mixture table: 5 percent of 80 pounds, 100 percent of x pounds, and 24 percent of x plus 80 pounds; scaled salt masses 400, 100x, 24x plus 1920.",
    width: 720, height: 250,
  },
  "[[solution-diagram:theta-feb-2026-21]]": {
    src: "/questions/theta-feb-2026-21-solution.svg",
    alt: "Synthetic division by negative 6: coefficients 1, 7, 5, negative 8, negative 14 give quotient coefficients 1, 1, negative 1, negative 2, and remainder negative 2.",
    width: 620, height: 200,
  },
  "[[solution-diagram:theta-feb-2026-27]]": {
    src: "/questions/theta-feb-2026-27-solution.svg",
    alt: "Purple hyperbola H: 3x squared plus xy minus 4y squared equals 1. Orange conjugate hyperbola has right-hand side negative 1. Dashed asymptotes are y equals x and y equals negative three fourths x.",
    width: 620, height: 430,
  },
  "[[solution-diagram:theta-feb-2026-28]]": {
    src: "/questions/theta-feb-2026-28-solution.svg",
    alt: "Descartes root-count possibilities: positive, negative, non-real counts are 2, 0, 2 or 0, 0, 4.",
    width: 720, height: 248,
  },
  "[[solution-diagram:theta-feb-2026-29]]": {
    src: "/questions/theta-feb-2026-29-solution.svg",
    alt: "With wind: rate 200 plus w, time 960 over 200 plus w, distance 960. Against wind: rate 200 minus w, time 640 over 200 minus w, distance 640.",
    width: 720, height: 192,
  },
  "[[solution-diagram:theta-7]]": {
    src: "/questions/theta-7-solution.svg",
    alt: "Balance configurations for package weights 1 through 9 pounds. The object is on the left. Added left weights are none, 1, none, 1, none, none, 1, none, none; right weights are 1; 3; 3; 5; 5; 5 and 1; 5 and 3; 5 and 3; 5, 3 and 1 pounds, respectively.",
    width: 600, height: 720,
  },
  "[[solution-diagram:mu-558]]": {
    src: "/questions/mu-558-solution.svg",
    alt: "Green graph y equals ln of one plus x squared, with the two dashed slope-one-half tangent lines at x equals two minus square root of three and two plus square root of three. Their intercepts bound the three-intersection range.",
    width: 620, height: 380,
  },
  "[[solution-diagram:mu-502]]": {
    src: "/questions/mu-502-solution.svg",
    alt: "Labeled paper fold: crease L between the top and right edges; reflected legs x and z, right-edge segments x and 8 minus x, bottom gap y.",
    width: 620, height: 440,
  },
  "[[solution-diagram:mu-345]]": {
    src: "/questions/mu-345-original-solution.svg",
    alt: "General illustration of signed integrals of a function and its inverse partitioning a rectangle; the example curve is increasing, unlike the decreasing function in the question.",
    width: 558, height: 560,
  },
  "[[solution-diagram:mu-302]]": {
    src: "/questions/mu-302-solution.svg",
    alt: "Solution diagram: a red cylinder rotates about the blue generator line, sweeping the larger green cylinder.",
    width: 280, height: 200,
  },
  "[[solution-diagram:mu-313]]": {
    src: "/questions/mu-313-solution.svg",
    alt: "Solution graph: successively smaller triangular areas between consecutive powers of one-half.",
    width: 432, height: 130,
  },
  "[[solution-diagram:mu-320]]": {
    src: "/questions/mu-320-solution.svg",
    alt: "Schematic counterexample: the green graph g reaches one before the blue graph f becomes positive.",
    width: 156, height: 150,
  },
  "[[solution-diagram:mu-325]]": {
    src: "/questions/mu-325-solution.svg",
    alt: "Reflection diagram showing incident and horizontal reflected rays, the tangent at P, and angles beta, theta one and theta two.",
    width: 227, height: 207,
  },
  "[[solution-diagram:mu-194]]": {
    src: "/questions/mu-194-original-solution.svg",
    alt: "Graph of arccos(cos x): triangular waves of height pi, with zeros at multiples of 2 pi.",
    width: 1353, height: 172,
  },
  "[[solution-diagram:mu-196]]": {
    src: "/questions/mu-196-original-solution.svg",
    alt: "Axial cone cross section through a cube face diagonal. Cube height 1, half-diagonal square root of 2 over 2, extra base radius x times square root of 2 over 2, and height above the cube 1 over x.",
    width: 322, height: 416,
  },
  "[[solution-diagram:mu-201]]": {
    src: "/questions/mu-201-original-solution.svg",
    alt: "Ladder triangle: ground b equals 5, leaning tree segment c equals 3, ladder a equals 7, with angle A equal to 2 pi over 3 at the tree base.",
    width: 387, height: 291,
  },
  "[[solution-diagram:mu-217]]": {
    src: "/questions/mu-217-original-solution.svg",
    alt: "A circle inscribed in a square of side s, with the square inscribed in an equilateral triangle of side a.",
    width: 507, height: 371,
  },
  "[[solution-diagram:mu-227]]": {
    src: "/questions/mu-227-original-solution.svg",
    alt: "A centered ellipse and hyperbola intersecting at four points symmetric about x equals 2 and y equals negative 1.",
    width: 380, height: 354,
  },
};

export default function MathText({ children, className }: MathTextProps) {
  return (
    <span className={className}>
      {children.split(MATH_DELIMITER).map((part, index) => {
        const diagram = Object.hasOwn(SOLUTION_DIAGRAMS, part) ? SOLUTION_DIAGRAMS[part] : undefined;
        if (diagram) return (
          <span key={index} className="my-4 block">
            <Image {...diagram} alt={diagram.alt} unoptimized className="mx-auto h-auto max-w-full rounded-lg bg-white" />
          </span>
        );
        const display = part.startsWith("\\[") && part.endsWith("\\]");
        const inline = part.startsWith("\\(") && part.endsWith("\\)");
        if (!display && !inline) return <span key={index}>{part}</span>;

        const html = katex.renderToString(part.slice(2, -2), {
          displayMode: display,
          throwOnError: false,
          strict: false,
          trust: false,
          maxExpand: 1000,
          output: "htmlAndMathml",
        });
        return <span key={index} className={display ? "my-3 block overflow-x-auto py-1" : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
      })}
    </span>
  );
}
