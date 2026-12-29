import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Reconstruct the original credit-only catalog for the historical digest tests.
// Chiles #9 was restored later. In #14 the original A and C coincide for a < 0.
export function thetaCreditSnapshot(questions) {
  return questions.filter(q => q.id !== 30009).map(q => q.id === 30014
    ? { ...q, choices: [String.raw`\(-4a\)`, ...q.choices.slice(1)] }
    : q);
}

// Verify the revised Chiles artwork before comparing the historical SVG digests.
export function originalDiagramDigests(digests) {
  const { revisedHistoricalSVGs } = JSON.parse(
    readFileSync(new URL("../docs/question-source-credit-audit.json", import.meta.url), "utf8")
  );
  for (const [file, { after }] of Object.entries(revisedHistoricalSVGs)) {
    assert.equal(digests.find(([name]) => name === file)?.[1], after, file);
  }
  return digests.map(([file, digest]) => [file, revisedHistoricalSVGs[file]?.before ?? digest]);
}
