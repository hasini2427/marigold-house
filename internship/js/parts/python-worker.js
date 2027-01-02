// python-worker.js
// Runs in its own thread. It loads Pyodide, which is real Python made for the
// browser, and checks your code there.

import { HARNESS } from "./harness.js";

const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.29.3/full/";
let python;

onmessage = ({ data }) => {
  const check = python.globals.get("check");
  const answer = JSON.parse(check(data.code, JSON.stringify(data.job)));
  check.destroy();
  postMessage({ type: "answer", answer });
};

try {
  const { loadPyodide } = await import(`${PYODIDE}pyodide.mjs`);
  python = await loadPyodide({ indexURL: PYODIDE });
  python.runPython(HARNESS);
  postMessage({ type: "ready" });
} catch (error) {
  postMessage({ type: "failed", message: String(error) });
}
