import type { Question } from "@/types/question";

export const muState2026IndividualQuestions: Question[] = [
  {
    id: 10982, number: 859, division: "Mu",
    source: { competition: "2026 FAMAT State Convention", event: "Calculus Individual", questionNumber: 26 },
    topic: "Definite Integrals", difficulty: 2, methods: [],
    question: String.raw`During a recent cold snap, a super fabulous tree is throwing iguanas at a rate best modeled by the function \(R(t)=\frac{15}{1+\lfloor t\rfloor}\) iguanas per hour, where \(t\ge 0\) is the time in hours after 6 A.M. Let \(M\) be the number of iguanas predicted by the model from 6 A.M. until 9:30 A.M. Find \(\lceil M\rceil\).`,
    choices: [String.raw`\(32\)`, String.raw`\(29\)`, String.raw`\(30\)`, String.raw`\(31\)`, "NOTA"], answer: "C",
    solution: String.raw`The elapsed time is \(3.5\) hours. Since \(R\) is a rate, the model predicts \(M=\int_0^{3.5}R(t)\,dt\). The floor \(\lfloor t\rfloor\) counts whole hours elapsed, so the rate changes at each integer hour.

On the first three hour-long intervals the floor takes the values \(0,1,2\), giving rates \(15,15/2,5\). On the last half hour the floor is \(3\), giving a rate of \(15/4\). Each interval contributes its rate times its length.

Thus \(M=15+\frac{15}{2}+5+\frac12\cdot\frac{15}{4}=29+\frac38\). Round up only after adding all four contributions. The least integer at least this large is \(\lceil M\rceil=30\).`,
  },
];
