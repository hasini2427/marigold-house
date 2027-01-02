// problem.js
// One coding problem: the text, a place to write, tests, hints and the answer.

import { functionName, PROBLEMS, starterCode } from "../data/steps.js";
import { addEditor } from "../parts/editor.js";
import { explain } from "../parts/explain.js";
import { loadPython, runTests } from "../parts/python.js";
import { escapeHTML, kaiSays } from "../parts/ui.js";
import { save, store, today } from "../store.js";
import { showClock, testIsRunning } from "./test.js";

// Shows a value the way Python writes it.
export function python(value) {
  if (value === null) return "None";
  if (value === true) return "True";
  if (value === false) return "False";
  if (Array.isArray(value)) return `[${value.map(python).join(", ")}]`;
  if (typeof value === "object") return `{${Object.entries(value).map(([key, item]) => `${python(key)}: ${python(item)}`).join(", ")}}`;
  return JSON.stringify(value);
}

const callWith = (problem, given) => `${functionName(problem)}(${given.map(python).join(", ")})`;

export function problemScreen(page, id) {
  const problem = PROBLEMS.find((item) => item.id === id) ?? PROBLEMS[0];
  const inTest = testIsRunning() && store.test.ids.includes(problem.id);
  const [given, right] = problem.tests[0];
  let hints = 0;

  page.innerHTML = `
    <p class="crumb"><a href="${inTest ? "#test" : `#practice/${problem.step.id}`}">‹ ${inTest ? "Timed test" : problem.step.name}</a>${inTest ? '<span class="clock" role="timer"></span>' : ""}</p>
    <div class="problem">
      <section class="question">
        <h1>${problem.name}</h1>
        <p>${escapeHTML(problem.text)}</p>
        <p class="example"><code>${escapeHTML(callWith(problem, given))}</code> gives <code>${escapeHTML(python(right))}</code></p>
        ${inTest ? "" : `<details class="reminder"><summary>${problem.step.name}: the idea again</summary><div class="lesson">${problem.step.lesson}</div></details>
        <ol class="hints"></ol>
        <div class="row"><button class="big-button is-blue" id="hint">Hint</button><button class="text-button" id="answer" hidden>Show the answer</button></div>`}
      </section>
      <section class="work">
        <label for="code">Your Python code</label>
        <textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-describedby="keys"></textarea>
        <div class="row"><button class="big-button" id="run">Run the tests</button><button class="text-button" id="reset">Start over</button></div>
        <p class="small" id="keys">Ctrl and Enter runs the tests. Tab adds spaces. Press Esc first to leave the box with Tab.</p>
        <div class="result" role="status"></div>
      </section>
    </div>`;

  const $ = (selector) => page.querySelector(selector);
  const code = $("#code");
  code.value = store.code[problem.id] ?? starterCode(problem);
  const grow = () => { code.rows = Math.max(9, code.value.split("\n").length + 1); };
  grow();
  addEditor(code, { onRun: run, onChange() {
    store.code[problem.id] = code.value;
    save();
    grow();
  } });
  loadPython().catch(() => {});      // start early, so that the first run is quick

  async function run() {
    if ($("#run").disabled) return;
    $("#run").disabled = true;
    $(".result").innerHTML = "<p>Running. The first time, Python has to load, which can take a while.</p>";
    const answer = await runTests(code.value, { ...problem, step: undefined, name: functionName(problem) });
    if (!page.contains(code)) return;      // another page is open by now
    $("#run").disabled = false;
    showResult(answer);
  }

  function showResult({ results, error, printed, offline, endless }) {
    const shown = printed ? `<p class="small">Your code printed:</p><pre class="printed">${escapeHTML(printed)}</pre>` : "";
    if (offline) return say("Python could not load. Check your internet connection and run it again.", "kind");
    if (endless) return say("Your code ran for 5 seconds and did not finish. Look at your while loop: what makes it stop?", "kind");
    if (error) return say(escapeHTML(explain(error)), "kind", shown);

    const wrong = results.findIndex((result) => !result.good);
    if (wrong < 0) return solved(shown);
    const [inputs, expected] = problem.tests[wrong];
    const { answer, error: crash } = results[wrong];
    const good = results.filter((result) => result.good).length;
    say(`${good} of ${results.length} tests are right. Look at this one.`, "kind", `
      <dl class="compare"><dt>Call</dt><dd><code>${escapeHTML(callWith(problem, inputs))}</code></dd>
        <dt>Should give</dt><dd><code>${escapeHTML(python(expected))}</code></dd>
        <dt>Yours</dt><dd>${crash ? escapeHTML(explain(crash)) : `<code>${escapeHTML(answer)}</code>${answer === "None" ? " Did you forget return?" : ""}`}</dd></dl>${shown}`);
  }

  function say(text, mood, more = "") {
    $(".result").innerHTML = `${kaiSays(text, mood)}${more}`;
  }

  function solved(shown) {
    if (!store.solved[problem.id]) store.solved[problem.id] = today();
    if (inTest && !store.test.solved.includes(problem.id)) store.test.solved.push(problem.id);
    // You did it without the answer this time.
    if (!$(".solution")) delete store.peeked[problem.id];
    save();
    if (inTest) return say("All tests are right. Back to the test for the next one.", "joy", '<a class="big-button" href="#test">Back to the test</a>');
    const next = PROBLEMS.find(({ id: other }) => !store.solved[other]);
    say("All tests are right. Now say out loud how it works and how fast it is, as you would in an interview.", "joy", `${shown}
      <div class="lesson"><p><b>Kai's way</b></p><pre class="code">${escapeHTML(problem.solution)}</pre><p>${escapeHTML(problem.why)}</p><p>Speed: <b>${escapeHTML(problem.speed)}</b></p>
      ${problem.like ? `<p>Now you can try <b>${problem.like}</b> on LeetCode.</p>` : ""}</div>
      ${next ? `<a class="big-button" href="#problem/${next.id}">Next: ${next.name}</a>` : '<a class="big-button" href="#test">Do a timed test</a>'}`);
  }

  $("#run").addEventListener("click", run);
  // The first click asks, the second one does it.
  $("#reset").addEventListener("click", ({ target }) => {
    if (!target.dataset.sure) {
      target.dataset.sure = "yes";
      target.textContent = "Delete my code?";
      return;
    }
    delete target.dataset.sure;
    target.textContent = "Start over";
    delete store.code[problem.id];
    save();
    code.value = starterCode(problem);
    grow();
    code.focus();
  });
  $("#hint")?.addEventListener("click", ({ target }) => {
    $(".hints").insertAdjacentHTML("beforeend", `<li>${escapeHTML(problem.hints[hints])}</li>`);
    hints += 1;
    if (hints === problem.hints.length) {
      target.hidden = true;
      $("#answer").hidden = false;
    }
  });
  $("#answer")?.addEventListener("click", ({ target }) => {
    target.hidden = true;
    store.peeked[problem.id] = true;
    save();
    $(".hints").insertAdjacentHTML("afterend", `<div class="lesson solution"><pre class="code">${escapeHTML(problem.solution)}</pre><p>${escapeHTML(problem.why)} Speed: <b>${escapeHTML(problem.speed)}</b></p><p>Read it, close it, then write it yourself from memory.</p></div>`);
  });
  return inTest ? showClock($(".clock")) : undefined;
}
