// internship.test.mjs
// Runs every solution of the internship page in real Python, and checks that
// the empty starter code does not pass by accident.

import { spawnSync } from "node:child_process";
import { functionName, PROBLEMS, starterCode, STEPS } from "../internship/js/data/steps.js";
import { HARNESS } from "../internship/js/parts/harness.js";

const jobs = PROBLEMS.flatMap((problem) => {
  const job = JSON.stringify({ ...problem, step: undefined, name: functionName(problem) });
  return [[problem.solution, job], [`${starterCode(problem)}pass`, job]];
});
const program = `${HARNESS}
import sys
print(json.dumps([json.loads(check(code, job)) for code, job in json.loads(sys.stdin.read())]))`;
const python = spawnSync("python", ["-c", program], { input: JSON.stringify(jobs), encoding: "utf8" });
if (python.status !== 0) throw new Error(python.stderr || "Python is needed for this test.");
const answers = JSON.parse(python.stdout);

let failed = 0;
PROBLEMS.forEach((problem, i) => {
  const [solved, empty] = [answers[i * 2], answers[i * 2 + 1]];
  const complaints = [
    solved.error && `the solution crashes: ${JSON.stringify(solved.error)}`,
    solved.results?.some((result) => !result.good) && `the solution is wrong: ${JSON.stringify(solved.results)}`,
    empty.results?.every((result) => result.good) && "empty code passes",
    problem.hints.length !== 3 && "three hints are needed",
    problem.tests.length < 3 && "too few tests",
  ].filter(Boolean);
  if (complaints.length) { failed += 1; console.log("BAD", problem.id, complaints.join("; ")); }
});
if (new Set(PROBLEMS.map((problem) => problem.id)).size !== PROBLEMS.length) { failed += 1; console.log("BAD two problems share an id"); }
console.log(failed ? `${failed} problems failed` : `ok  ${PROBLEMS.length} coding problems in ${STEPS.length} steps, every solution passes`);
process.exitCode = failed ? 1 : 0;
