// explain.js
// Turns Python's error messages into sentences a beginner can use.

const SYNTAX_RULES = [
  [/unterminated.*string/i, "A piece of text is missing its closing quote."],
  [/was never closed/i, "A bracket was opened but never closed."],
  [/unmatched/i, "There is a closing bracket with no opening bracket before it."],
  [/expected ':'/i, "This line needs a colon : at the end, like every if, for, while, else and def."],
  [/expected an indented block/i, "The line after a colon must be pushed in with four spaces."],
  [/unexpected indent/i, "This line has spaces at the start that it doesn't need."],
  [/unindent does not match/i, "The spaces at the start of this line don't line up with the lines above it."],
  [/Maybe you meant '=='|cannot assign/i, "One = saves a value. Two == asks if things are equal."],
  [/forgot a comma/i, "Something is missing between two values, perhaps a comma."],
];

const CRASH_RULES = {
  NameError: "Python doesn't know this name. Check the spelling, or make the variable before you use it.",
  TypeError: "Two values of different kinds were mixed, or a None was used like a number or a list.",
  IndexError: "The code asked for an item past the end of a list. Is the list empty? Counting starts at 0.",
  KeyError: "The dictionary has no such key. Use .get(key, 0), or check with \"in\" first.",
  AttributeError: "That value doesn't have this. It is often a None: check that the node exists first.",
  RecursionError: "The function calls itself for ever. Check the part that makes it stop.",
  ZeroDivisionError: "Something was divided by zero.",
  UnboundLocalError: "A variable is used before it has a value in this function.",
};

export function explain({ type, message, line }) {
  if (type === "Missing") return `There is no function called ${message}. Keep the first line as it was.`;
  const where = line ? `Line ${line}: ` : "";
  const rule = SYNTAX_RULES.find(([pattern]) => pattern.test(message));
  const help = type === "SyntaxError" || type === "IndentationError" || type === "TabError"
    ? rule?.[1] ?? "Python can't read this line. Look for a missing quote, bracket or colon here or just above."
    : CRASH_RULES[type] ?? "Something went wrong while the code was running.";
  return where + help;
}
