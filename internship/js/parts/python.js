// python.js
// Sends your code to the Python worker. If the code never ends, the worker is
// stopped and a new one is made, so the page does not freeze.

const LIMIT = 5000;      // milliseconds
let worker;
let ready;               // a promise that is kept when Python has loaded

export function loadPython() {
  ready ??= new Promise((resolve, reject) => {
    worker = new Worker(new URL("./python-worker.js", import.meta.url), { type: "module" });
    worker.onmessage = ({ data }) => (data.type === "ready" ? resolve() : reject(new Error(data.message)));
    worker.onerror = () => reject(new Error("The Python worker could not start."));
  }).catch((error) => {
    stop();              // so that the next try starts fresh
    throw error;
  });
  return ready;
}

function stop() {
  worker?.terminate();
  ready = undefined;
}

// Gives back { results, printed }, { error, printed }, { offline } or { endless }.
export async function runTests(code, job) {
  try {
    await loadPython();
  } catch {
    return { offline: true };
  }
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      stop();
      loadPython().catch(() => {});
      resolve({ endless: true });
    }, LIMIT);
    worker.onmessage = ({ data }) => {
      clearTimeout(timer);
      resolve(data.answer);
    };
    worker.postMessage({ code, job });
  });
}
