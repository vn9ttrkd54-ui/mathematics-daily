import { originalDiagramDigests } from "./thetaCreditSnapshot.mjs";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync,readdirSync} from "node:fs";
import test from "node:test";
import {alphaQuestions} from "../data/questions/alpha.ts";

const hash=value=>createHash("sha256").update(JSON.stringify(value)).digest("hex");
const sets=[
  {competition:"2026 January Regional",first:20001,last:20030,event:"Precalculus Individual",originals:Array.from({length:30},(_,i)=>i+1)},
  {competition:"2026 February Regional",first:20031,last:20059,event:"Precalculus Individual",originals:Array.from({length:30},(_,i)=>i+1).filter(n=>n!==28)},
  {competition:"2026 March Regional",first:20061,last:20090,event:"Precalculus Individual",originals:Array.from({length:30},(_,i)=>i+1).filter(n=>n!==22)},
  {competition:"2026 FAMAT State Convention",first:20301,last:20330,event:"Alpha Individual",originals:Array.from({length:30},(_,i)=>i+1)},
];
const credited=alphaQuestions.filter(q=>sets.some(s=>q.id>=s.first&&q.id<=s.last));

test("the four already-present supplied Alpha sets have all 118 original-number credits",()=>{
  assert.equal(credited.length,118);
  for(const set of sets){
    const questions=credited.filter(q=>q.id>=set.first&&q.id<=set.last);
    assert.equal(questions.length,set.originals.length);
    for(const [index,q] of questions.entries()){
      assert.deepEqual(q.source,{competition:set.competition,event:set.event,questionNumber:set.originals[index]});
    }
  }
  assert.equal(alphaQuestions.find(q=>q.id===20058).source.questionNumber,29);
  assert.equal(alphaQuestions.find(q=>q.id===20083).source.questionNumber,23);
  assert.equal(alphaQuestions.find(q=>q.id===20301).source.questionNumber,1);
  assert.equal(alphaQuestions.find(q=>q.id===20330).source.questionNumber,30);
});

test("the original 267 questions retain their content, labels, stable IDs, numbers, and illustration assignments",()=>{
  const existing=alphaQuestions.filter(q=>q.id<=20330);
  const clean=existing.map(q=>{
    const copy={...q};
    delete copy.source;
    return copy;
  });
  assert.equal(existing.length,267);
  assert.equal(hash(clean),"12f464a79d1a217d3a647657da315236d51d97056d9c4f555bb7df949a9ac084");
  // Subsequent Statewide imports are independently covered by alphaStatewide2026.test.mjs.
});

test("pre-existing SVGs match the Alpha credit snapshot after reviewed Chiles revisions",()=>{
  const added2022 = new Set([
    "alpha-2022-ahs-23-solution.svg",
    "alpha-2022-ahs-5-solution.svg",
    "alpha-2022-jan-10-solution.svg",
    "alpha-2022-jan-16.svg",
    "alpha-2022-jan-20.svg",
    "alpha-2022-jan-23.svg",
    "alpha-2022-jan-25.svg",
    "alpha-2022-jan-26-solution.svg",
    "alpha-2022-jan-5.svg",
    "alpha-2022-mar-18-solution.svg",
    "alpha-2022-mar-22-solution.svg",
    "alpha-2022-mar-28-solution.svg",
    "alpha-2022-mar-29-solution.svg",
    "mu-2022-feb-26-solution.svg",
    "mu-2022-jan-13.svg",
    "mu-2022-mar-4.svg"
  ]);
  const files=readdirSync(new URL("../public/questions/",import.meta.url)).filter(file=>file.endsWith(".svg")&&!added2022.has(file)&&!file.includes("-states25-")&&!file.includes("-states26-")&&!file.startsWith("alpha-2023-")&&!file.startsWith("mu-2023-")&&!file.startsWith("theta-2023-")&&!file.startsWith("theta-2024-")&&!file.startsWith("theta-2025-king-")&&!file.startsWith("alpha-2024-")&&!file.startsWith("alpha-2025-")&&!file.startsWith("alpha-january-statewide-2026-")&&!file.startsWith("alpha-king-statewide-2026-")).sort();
  const digests=files.map(file=>[file,createHash("sha256").update(readFileSync(new URL("../public/questions/"+file,import.meta.url))).digest("hex")]);
  assert.equal(hash(originalDiagramDigests(digests)),"357a1b784aab8e74dbe093af5749b1b6259869a0514b1a054b8d29328df443d0");
});
