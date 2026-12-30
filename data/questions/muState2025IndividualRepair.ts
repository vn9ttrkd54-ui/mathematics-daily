import type { Question } from "@/types/question";

export const muState2025IndividualRepairQuestions: Question[] = [
  {
    id: 11163, number: 1040, division: "Mu",
    source: { competition: "2025 FAMAT State Convention", event: "Calculus Individual", questionNumber: 17 },
    topic: "Rate of Change", difficulty: 3, methods: ["Related Rates"],
    question: String.raw`Sand is being poured onto a pile in a way such that it always forms a cone whose diameter equals its height. If the sand is being poured at a rate of \(4\pi\) cubic feet per second, find the rate (in feet per second) at which the height of the pile is growing when there are \(486\pi\) cubic feet of sand in the pile.`,
    choices: [String.raw`\(\frac1{81}\)`, String.raw`\(\frac2{81}\)`, String.raw`\(\frac4{81}\)`, String.raw`\(\frac8{81}\)`, "NOTA"], answer: "C",
    solution: String.raw`Let \(r\) be the radius and \(h\) the height, both measured in feet. The diameter equals the height, so \(h=2r\). Substituting this into the volume formula gives \(V=\frac13\pi r^2h=\frac23\pi r^3\). At the instant in question, \(\frac23\pi r^3=486\pi\), so \(r^3=729\) and \(r=9\).

Differentiate the volume formula with respect to time before inserting this radius. Both \(V\) and \(r\) vary, so \(\frac{dV}{dt}=2\pi r^2\frac{dr}{dt}\). Substituting the known rate gives \(4\pi=2\pi(9)^2\frac{dr}{dt}\), hence \(\frac{dr}{dt}=\frac{2}{81}\). The question asks for the height rate. Since \(h=2r\), we have \(\frac{dh}{dt}=2\frac{dr}{dt}=\frac{4}{81}\) feet per second.`,
  },
];
