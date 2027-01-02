// store.js
// Everything you write is saved in this browser only. Nothing is sent anywhere.

const KEY = "marigold-internship";

export const today = () => {
  const now = new Date();
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())).toISOString().slice(0, 10);
};
export const daysBetween = (from, to) => Math.round((Date.parse(to) - Date.parse(from)) / 86400000);

export const store = {
  started: today(),     // the first day of the plan
  done: {},             // finished jobs of the plan: { "w1-resume": true }
  code: {},             // your code for each problem
  solved: {},           // { pair: "2027-01-05" }
  peeked: {},           // problems where you looked at the solution
  test: null,           // the timed test that is running
  lastTest: null,       // { day, solved, minutes }
  jobs: [],             // your applications
  resume: {},           // what you typed into the resume
};

try {
  Object.assign(store, JSON.parse(localStorage.getItem(KEY)));
} catch {
  // Saving is blocked or the save is broken: start fresh.
}

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    // The page still works, it just can't remember.
  }
}
