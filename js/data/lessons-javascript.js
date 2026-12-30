// lessons-javascript.js
// The theory levels for JavaScript. See learning.js for how a lesson works.

export const JAVASCRIPT_LESSONS = {
  jsbasics: {
    title: "New tongue", topic: "JavaScript, console.log, let and const",
    learned: "JavaScript makes web pages react. const never changes, and let can change.",
    steps: [
      { teach: ["<strong>JavaScript</strong> is the language that makes web pages react: buttons, games, pop-ups. This game is written in it.", "It shows text with <code>console.log()</code>, just as Python uses <code>print()</code>. Lines usually end with a semicolon."], code: 'console.log("Tap, tap");', output: "Tap, tap" },
      { teach: ["JavaScript makes a variable with a keyword. <code>const</code> is for a value that stays the same. <code>let</code> is for a value that will change.", "To change it later, write its name without <code>let</code>."], code: 'const girl = "Biscuit";\nlet age = 16;\nage = age + 1;\nconsole.log(age);', output: "17" },
      { ask: "The score in a game goes up. Which keyword do you use?", options: ["let", "const", "print"], why: "The score changes, so it needs let." },
      { ask: "What does this print?", code: "let steps = 3;\nsteps = steps + 2;\nconsole.log(steps);", options: ["5", "3", "32"], why: "steps was 3. Adding 2 and storing it again makes it 5." },
      { ask: "What happens if you change a const?", options: ["JavaScript stops with an error", "It changes quietly", "It becomes a string"], why: "const protects the value, so you can't change it by accident." },
    ],
  },

  templates: {
    title: "In the glass", topic: "Template literals",
    learned: "A template literal uses backticks, and ${ } puts a value inside the text.",
    steps: [
      { teach: ["A <strong>template literal</strong> is a string with holes in it. It uses <strong>backticks</strong> <code>`</code>, not quotes. The backtick key is usually above Tab.", "Each hole is <code>${ }</code> with a variable inside. It is JavaScript's version of a Python f-string."], code: 'const name = "Mina";\nconsole.log(`Hello, ${name}`);', output: "Hello, Mina" },
      { fill: "Fill the gap to log Room 7.", code: "const room = 7;\nconsole.log(`Room ___`);", options: ["${room}", "{room}", "room"], why: "JavaScript needs the dollar sign as well as the curly brackets." },
      { ask: "What does this print?", code: 'const n = 4;\nconsole.log("I see ${n}");', options: ["I see ${n}", "I see 4", "I see n"], why: "Those are quotes, not backticks, so the hole does not work." },
      { ask: "What does this print?", code: "const h = 9;\nconst m = 30;\nconsole.log(`${h}:${m}`);", options: ["9:30", "h:m", "39"], why: "Each hole is filled, and the colon between them is plain text." },
    ],
  },

  objects: {
    title: "Labels", topic: "Objects, arrays and filter",
    learned: "An object groups facts about one thing, and filter keeps the items that pass a test.",
    steps: [
      { teach: ["An <strong>object</strong> groups facts about one thing. Each fact has a name, called a <strong>key</strong>, and a value.", "Use a dot to read one."], code: 'const cat = { name: "Ada", eyes: "blue" };\nconsole.log(cat.eyes);', output: "blue" },
      { ask: "What does this print?", code: 'const door = { room: "attic", key: 4 };\nconsole.log(door.key);', options: ["4", "attic", "key"], why: "door.key reads the value stored under key." },
      { teach: ["An <strong>array</strong> is JavaScript's list. Counting starts at <strong>0</strong>, so the first item is <code>[0]</code>."], code: 'const pets = ["moth", "crow"];\nconsole.log(pets[0]);', output: "moth" },
      { ask: "What does this print?", code: 'const pets = ["moth", "crow", "cat"];\nconsole.log(pets[1]);', options: ["crow", "moth", "cat"], why: "0 is moth, so 1 is crow." },
      { teach: ["<code>filter</code> makes a new array with only the items that pass a test.", "Read <code>(n) =&gt; n &gt; 4</code> as “take n, and answer: is n more than 4?” It is a small function called an <strong>arrow function</strong>.", "<code>===</code> asks if two values are equal."], code: "const all = [2, 5, 8];\nconst big = all.filter((n) => n > 4);\nconsole.log(big.length);", output: "2" },
      { fill: "Keep only the red cats.", code: "const red = cats.filter((cat) => cat.colour ___ \"red\");", options: ["===", "=", "=>"], why: "=== compares. A single = would store." },
    ],
  },

  arrays: {
    title: "In order", topic: "Working with arrays",
    learned: "Arrays start at 0, length counts the items, and push adds one to the end.",
    steps: [
      { teach: ["Every item in an array has a number called its <strong>index</strong>. The first index is 0.", "<code>.length</code> tells you how many items there are."], code: 'const keys = ["C", "D", "E"];\nconsole.log(keys.length);', output: "3" },
      { ask: "An array has 3 items. What is the index of the last one?", options: ["2", "3", "1"], why: "The indexes are 0, 1 and 2. The last is always length minus 1." },
      { teach: ["<code>.push()</code> adds an item to the end. Things that arrays can do, like push, are called <strong>methods</strong>."], code: 'const keys = ["C", "D"];\nkeys.push("E");\nconsole.log(keys[2]);', output: "E" },
      { ask: "What does this print?", code: 'const songs = [];\nsongs.push("waltz");\nsongs.push("hymn");\nconsole.log(songs.length);', options: ["2", "0", "1"], why: "The array starts empty, and two songs are pushed." },
      { order: "Make a list, add a note, then log how many there are.", lines: ['const notes = ["A"];', 'notes.push("B");', "console.log(notes.length);"], why: "The list must exist before you add to it, and you count at the end." },
    ],
  },

  forof: {
    title: "The tune", topic: "for...of loops",
    learned: "for...of runs the code in curly brackets once for each item.",
    steps: [
      { teach: ["<code>for...of</code> visits every item in an array. The repeated code goes inside <strong>curly brackets</strong>.", "Python uses spaces to show what belongs to a loop. JavaScript uses curly brackets."], code: 'for (const key of ["C", "D"]) {\n  console.log(key);\n}', output: "C\nD" },
      { ask: "What does this print?", code: "for (const n of [1, 2, 3]) {\n  console.log(n * 10);\n}", options: ["10\n20\n30", "1\n2\n3", "60"], why: "Each number is multiplied by 10 before it is logged." },
      { fill: "Fill the gap.", code: "for (const note ___ notes) {\n  console.log(note);\n}", options: ["of", "in", "="], why: "of gives you the items. JavaScript also has in, but that gives the index numbers." },
      { ask: "What does this print?", code: "let total = 0;\nfor (const n of [2, 3]) {\n  total = total + n;\n}\nconsole.log(total);", options: ["5", "0", "23"], why: "total grows by each number: 0, then 2, then 5." },
      { order: "Build a loop that logs every step.", lines: ["for (const step of steps) {", "  console.log(step);", "}"], why: "Open the loop, do the work, close the bracket." },
    ],
  },

  jsfunctions: {
    title: "Backwards", topic: "Functions and string methods",
    learned: "function makes reusable code, and methods can be chained one after another.",
    steps: [
      { teach: ["In JavaScript, <code>function</code> makes a function. The code goes inside curly brackets, and <code>return</code> hands back the answer."], code: "function double(n) {\n  return n * 2;\n}\n\nconsole.log(double(6));", output: "12" },
      { fill: "Fill the gap so the function gives its answer back.", code: "function half(n) {\n  ___ n / 2;\n}", options: ["return", "console.log", "function"], why: "return hands the value back. console.log only shows it on the screen." },
      { teach: ["Strings have methods too. <code>.split(\"\")</code> cuts a string into an array of letters, and <code>.join(\"\")</code> glues an array back into a string."], code: 'const letters = "cat".split("");\nconsole.log(letters.length);\nconsole.log(letters.join("-"));', output: "3\nc-a-t" },
      { teach: ["<code>.reverse()</code> turns an array around. It works on arrays, not on strings.", "Methods can be <strong>chained</strong>: each one works on the answer of the one before."], code: 'console.log(["a", "b", "c"].reverse().join(""));', output: "cba" },
      { ask: "Why must you split a string before you reverse it?", options: ["Because reverse only works on arrays", "Because strings are too long", "Because split makes it faster"], why: "Split makes the array, reverse turns it, and join makes a string again." },
    ],
  },
};
