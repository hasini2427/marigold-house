// lessons-python.js
// The theory levels for Python. See learning.js for how a lesson works.

export const PYTHON_LESSONS = {
  print: {
    title: "First words", topic: "What code is, and print()",
    learned: "A program is a list of instructions, and print() shows text on the screen.",
    steps: [
      { teach: ["A <strong>program</strong> is a list of instructions for a computer. It reads them from top to bottom, one line at a time.", "<strong>Python</strong> is a language for writing those instructions. It is popular because it reads almost like English."] },
      { teach: ["<code>print()</code> shows something on the screen.", "Text goes inside <strong>quotes</strong>. Programmers call a piece of text a <strong>string</strong>."], code: 'print("Hello, cat")', output: "Hello, cat" },
      { ask: "What does this print?", code: 'print("Good night")', options: ["Good night", 'print("Good night")', '"Good night"'], why: "Only the words inside the quotes are shown. The quotes mark where the string starts and ends." },
      { ask: "What is a string?", options: ["A piece of text", "A kind of number", "An error message"], why: "A string is text, written between quotes." },
      { order: "Tap the lines so the program prints Knock, then Who is there?", lines: ['print("Knock")', 'print("Who is there?")'], why: "Python runs from top to bottom, so the first line prints first." },
    ],
  },

  variables: {
    title: "Name tags", topic: "Variables and joining strings",
    learned: "A variable is a name for a value, and + joins strings together.",
    steps: [
      { teach: ["A <strong>variable</strong> is a labelled box. It keeps a value so that you can use it later.", "The label goes on the left, then <code>=</code>, then the value. In code, <code>=</code> means “store this”, not “is equal to”."], code: 'flower = "rose"\nprint(flower)', output: "rose" },
      { ask: "What does this print?", code: 'pet = "moth"\nprint(pet)', options: ["moth", "pet", '"moth"'], why: "There are no quotes around pet inside print(), so Python opens the box and shows what is in it." },
      { teach: ["<code>+</code> joins two strings. It adds no space of its own, so put the space inside the quotes."], code: 'flower = "rose"\nprint("A red " + flower)', output: "A red rose" },
      { fill: "Which word goes in the gap to print Hello, Mina?", code: 'name = "Mina"\nprint("Hello, " + ___)', options: ["name", '"name"', "Mina"], why: "name without quotes means the box. With quotes it would be only the word name." },
      { ask: "What does this print?", code: 'age = 6\nage = 7\nprint(age)', options: ["7", "6", "13"], why: "A box holds one value. Storing 7 replaces the 6." },
    ],
  },

  numbers: {
    title: "Counting", topic: "Numbers, // and %, and f-strings",
    learned: "// divides into whole groups, % gives the leftovers, and an f-string puts values inside text.",
    steps: [
      { teach: ["Numbers have no quotes, so Python can do maths with them: <code>+</code> add, <code>-</code> subtract, <code>*</code> multiply, <code>/</code> divide."], code: "print(4 * 3)", output: "12" },
      { teach: ["<code>//</code> divides and keeps only the <strong>whole</strong> groups.", "<code>%</code> is called <strong>modulo</strong>. It gives what is <strong>left over</strong>. Think of 7 sweets for 2 people: 3 each, and 1 left."], code: "print(7 // 2)\nprint(7 % 2)", output: "3\n1" },
      { ask: "What does this print?", code: "print(10 // 3)", options: ["3", "3.33", "1"], why: "Three whole groups of 3 fit into 10." },
      { ask: "What does this print?", code: "print(10 % 3)", options: ["1", "3", "0"], why: "10 is three groups of 3, with 1 left over." },
      { teach: ["An <strong>f-string</strong> puts values inside text. Write <code>f</code> before the first quote, and put each variable in curly brackets."], code: 'candles = 5\nprint(f"I see {candles} candles")', output: "I see 5 candles" },
      { fill: "Which one makes it print Room 9?", code: 'number = 9\nprint(f"Room ___")', options: ["{number}", "number", "(number)"], why: "Curly brackets tell the f-string to open the box called number." },
    ],
  },

  decisions: {
    title: "Decisions", topic: "True, False and if",
    learned: "A comparison is True or False, and if runs its indented code only when it is True.",
    steps: [
      { teach: ["A <strong>comparison</strong> asks a yes or no question. The answer is <code>True</code> or <code>False</code>, which are called <strong>booleans</strong>.", "<code>&lt;</code> less than, <code>&gt;</code> more than, <code>&gt;=</code> at least, <code>==</code> equal to."], code: "print(5 > 3)", output: "True" },
      { ask: "What is the difference between = and ==?", options: ["= stores a value, == compares two values", "They mean the same", "== stores a value, = compares two values"], why: "Mixing them up is one of the most common mistakes in programming." },
      { teach: ["<code>if</code> runs code only when its question is True. The line ends with a colon.", "The spaces at the start of the next line are called <strong>indentation</strong>. They show which lines belong to the <code>if</code>."], code: 'hour = 23\nif hour > 21:\n    print("Go to bed")', output: "Go to bed" },
      { ask: "What does this print?", code: 'age = 10\nif age >= 18:\n    print("Enter")\nprint("Goodbye")', options: ["Goodbye", "Enter\nGoodbye", "Enter"], why: "10 is not at least 18, so the indented line is skipped. The last line is not indented, so it always runs." },
      { order: "Build a program that prints Run if the cat is near.", lines: ["near = True", "if near:", '    print("Run")'], why: "First store the value, then ask the question, then the indented line." },
    ],
  },

  loops: {
    title: "Again, again", topic: "Lists and for loops",
    learned: "A list keeps many values in order, and a for loop repeats code once for each one.",
    steps: [
      { teach: ["A <strong>list</strong> keeps many values in order. It uses square brackets, with commas between the values."], code: 'cats = ["Ada", "Bea", "Cora"]\nprint(len(cats))', output: "3" },
      { teach: ["A <strong>for loop</strong> repeats its indented code once for every item. Each time round, the variable holds the next item.", "Loops save you from writing the same line again and again."], code: 'for cat in ["Ada", "Bea"]:\n    print(cat)', output: "Ada\nBea" },
      { ask: "How many lines does this print?", code: 'for key in [1, 2, 3, 4]:\n    print("click")', options: ["4", "1", "10"], why: "There are four items, so the loop runs four times." },
      { fill: "Fill the gap so that every name is printed.", code: 'names = ["Ada", "Bea"]\nfor name in ___:\n    print(name)', options: ["names", "name", "print"], why: "After in comes the list to go through." },
      { ask: "What does this print?", code: "for n in [1, 5, 9]:\n    if n > 4:\n        print(n)", options: ["5\n9", "1\n5\n9", "1"], why: "The loop looks at every number, but the if only lets 5 and 9 through." },
    ],
  },

  functions: {
    title: "Spells", topic: "Functions, return and else",
    learned: "A function is reusable code with a name, and return hands its answer back.",
    steps: [
      { teach: ["A <strong>function</strong> is code with a name, so you can use it many times. <code>def</code> makes one.", "The name in the brackets is a <strong>parameter</strong>: a value you hand to the function."], code: 'def greet(name):\n    print("Hello, " + name)\n\ngreet("Bea")', output: "Hello, Bea" },
      { teach: ["<code>return</code> hands an answer back to the line that called the function. The function stops there."], code: "def double(n):\n    return n * 2\n\nprint(double(4))", output: "8" },
      { ask: "What does this print?", code: "def add_one(n):\n    return n + 1\n\nprint(add_one(6))", options: ["7", "6", "n + 1"], why: "6 goes in as n, and 6 + 1 comes back." },
      { teach: ["<code>else</code> is the other path. It runs when the <code>if</code> was False."], code: 'age = 12\nif age >= 18:\n    print("adult")\nelse:\n    print("child")', output: "child" },
      { ask: "Why do programmers use functions?", options: ["To reuse code without writing it again", "To make text bold", "To stop the computer"], why: "Write it once, use it anywhere, and fix it in one place." },
      { order: "Build a function that says if a number is big.", lines: ["def size(n):", "    if n > 100:", '        return "big"', "    else:", '        return "small"'], why: "def first, then if with its answer, then else with its answer." },
    ],
  },
};
