import type { Question } from "@/types/question";

import { alphaQuestions } from "./alpha.ts";
import { muQuestions as muSource } from "./mu.ts";
import { thetaQuestions as thetaSource } from "./theta.ts";
import { withIntegrationMethods } from "./integrationMethods.ts";

export { alphaQuestions };
export const muQuestions = muSource.map(withIntegrationMethods);
export const thetaQuestions = thetaSource.map(withIntegrationMethods);

export const questions: Question[] = [
  ...muQuestions,
  ...alphaQuestions,
  ...thetaQuestions,
];
