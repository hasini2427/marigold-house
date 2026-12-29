// lessons-html.js
// The theory levels for HTML and CSS. See learning.js for how a lesson works.
// "shows" is drawn on the card, so the player can see what the code makes.

const box = (letter) => `<span class="sample-box">${letter}</span>`;

export const HTML_LESSONS = {
  tags: {
    title: "Bones", topic: "What HTML is, and tags",
    learned: "HTML builds the structure of a page out of elements, and most tags open and close.",
    steps: [
      { teach: ["Every web page is made of three languages. <strong>HTML</strong> is the skeleton, <strong>CSS</strong> is the dress, and <strong>JavaScript</strong> is the movement.", "HTML is not a programming language. It describes what is on the page."] },
      { teach: ["HTML uses <strong>tags</strong>. <code>&lt;p&gt;</code> opens a paragraph and <code>&lt;/p&gt;</code> closes it. The slash means “close”.", "The tags and what is between them are together called an <strong>element</strong>."], code: "<h1>Marigold House</h1>\n<p>Come on in!</p>", shows: "<strong style=\"font-size:1.6em\">Marigold House</strong><br>Come on in!" },
      { ask: "Which language gives a page its structure?", options: ["HTML", "CSS", "Python"], why: "HTML is the skeleton. CSS only changes how it looks." },
      { ask: "Which one is written correctly?", options: ["<p>Hello</p>", "<p>Hello<p>", "<p>Hello</>"], why: "The closing tag needs a slash and the same name." },
      { teach: ["<code>&lt;h1&gt;</code> is the biggest heading and <code>&lt;h6&gt;</code> the smallest. <code>&lt;button&gt;</code> makes a button."], code: "<button>Open</button>", shows: '<span class="sample-button">Open</span>' },
      { type: "Type the closing tag for this heading.", code: "<h1>The Dressing Room___", answer: "</h1>", why: "A slash, then the same name as the opening tag." },
    ],
  },

  nesting: {
    title: "Inside", topic: "Nesting and lists",
    learned: "Elements can go inside other elements. A list is <li> items inside a <ul>.",
    steps: [
      { teach: ["Elements can go <strong>inside</strong> other elements, like boxes in boxes. This is called <strong>nesting</strong>.", "The outer element is the <strong>parent</strong>, and the inner one is its <strong>child</strong>. Close the child before the parent."], code: "<p>She is <strong>awake</strong>.</p>", shows: "She is <strong>awake</strong>." },
      { teach: ["<code>&lt;ul&gt;</code> is a list with dots. The letters mean <strong>unordered list</strong>. Each thing in it is an <code>&lt;li&gt;</code>, a <strong>list item</strong>.", "For a numbered list, use <code>&lt;ol&gt;</code>."], code: "<ul>\n  <li>Gloves</li>\n  <li>Hat</li>\n</ul>", shows: "• Gloves<br>• Hat" },
      { ask: "What does li mean?", options: ["List item", "Line", "Link"], why: "Every item in a ul or an ol is an li." },
      { ask: "Which one is nested correctly?", options: ["<p><em>Hush</em></p>", "<p><em>Hush</p></em>", "<em><p>Hush</em></p>"], why: "The tag that opened last must close first." },
      { order: "Build a list with Mask, then Fan.", lines: ["<ul>", "  <li>Mask</li>", "  <li>Fan</li>", "</ul>"], why: "The ul opens first and closes last, with the items inside." },
      { type: "Type the opening tag that is missing.", code: "<ul>\n  ___Pearls</li>\n</ul>", answer: "<li>", why: "It closes with </li>, so it opens with <li>." },
    ],
  },

  cssrules: {
    title: "The dress", topic: "CSS rules, classes and colour",
    learned: "A CSS rule has a selector and declarations. A dot selects a class.",
    steps: [
      { teach: ["<strong>CSS</strong> decides how a page looks. A rule starts with a <strong>selector</strong>, which says what to change.", "Inside the curly brackets, each line is a <strong>property</strong>, a colon, a <strong>value</strong> and a semicolon."], code: "p {\n  color: crimson;\n}", shows: '<span style="color:crimson">This paragraph is crimson.</span>' },
      { ask: "In color: crimson; which part is the property?", options: ["color", "crimson", "the semicolon"], why: "The property is what you change. The value is what you change it to." },
      { teach: ["A <strong>class</strong> is a label you put on an element in HTML. In CSS, a <strong>dot</strong> selects everything with that label."], code: "<p class=\"note\">Read this.</p>\n\n.note {\n  color: purple;\n}", shows: '<span style="color:purple">Read this.</span>' },
      { fill: "Select everything with the class ribbon.", code: "___ {\n  color: plum;\n}", options: [".ribbon", "ribbon", "<ribbon>"], why: "The dot means class. Without it, CSS looks for a tag called ribbon." },
      { teach: ["<code>opacity</code> sets how solid something is, from <code>0</code> (invisible) to <code>1</code> (solid)."], code: ".glass {\n  opacity: 0.3;\n}", shows: '<span style="opacity:.3">I am barely here.</span>' },
      { ask: "Which opacity makes something half see-through?", options: ["0.5", "5", "1"], why: "0 is invisible and 1 is solid, so 0.5 is halfway." },
      { type: "Type the property that changes the text colour. Mind the spelling.", code: ".letter {\n  ___: plum;\n}", answer: "color", why: "CSS uses the American spelling, color." },
    ],
  },

  flex: {
    title: "Lining up", topic: "Flexbox",
    learned: "display: flex puts the children of a box in a row.",
    steps: [
      { teach: ["Normally, blocks stack from top to bottom. <strong>Flexbox</strong> lays them out in a row instead.", "Put <code>display: flex</code> on the <strong>parent</strong>, and its children line up."], code: ".shelf {\n  display: flex;\n}", shows: `<span class="sample-row">${box("A")}${box("B")}${box("C")}</span>` },
      { ask: "Where do you write display: flex?", options: ["On the parent box", "On each child", "In the HTML tag's name"], why: "The parent arranges its children." },
      { teach: ["<code>gap</code> puts space between the children, and <code>justify-content: center</code> moves them to the middle."], code: ".shelf {\n  display: flex;\n  gap: 20px;\n}", shows: `<span class="sample-row" style="gap:20px">${box("A")}${box("B")}${box("C")}</span>` },
      { ask: "What does gap change?", options: ["The space between the children", "The size of the text", "The colour of the box"], why: "gap is the empty space between items." },
      { type: "Type the value that turns flexbox on.", code: ".planks {\n  display: ___;\n}", answer: "flex", why: "display: flex turns the element into a flex container." },
    ],
  },

  direction: {
    title: "Which way", topic: "flex-direction",
    learned: "flex-direction chooses a row or a column, and -reverse turns the order around.",
    steps: [
      { teach: ["<code>flex-direction</code> decides which way the children go. <code>row</code> runs left to right, and is what you get if you write nothing.", "<code>column</code> runs top to bottom."], code: ".stairs {\n  display: flex;\n  flex-direction: column;\n}", shows: `<span class="sample-row" style="flex-direction:column">${box("A")}${box("B")}${box("C")}</span>` },
      { teach: ["Add <code>-reverse</code> to turn the order around. The HTML stays the same, and only the look changes."], code: ".shelf {\n  display: flex;\n  flex-direction: row-reverse;\n}", shows: `<span class="sample-row" style="flex-direction:row-reverse;justify-content:flex-end">${box("A")}${box("B")}${box("C")}</span>` },
      { ask: "The HTML has the letters T A C. What do you read with row-reverse?", options: ["CAT", "TAC", "ACT"], why: "The row is turned around, so the last letter comes first." },
      { fill: "Stack the children from top to bottom.", code: ".tower {\n  display: flex;\n  flex-direction: ___;\n}", options: ["column", "row", "down"], why: "A column goes up and down, like a pillar." },
      { ask: "What happens if you write flex-direction without display: flex?", options: ["Nothing", "It still works", "The page crashes"], why: "flex-direction only works inside a flex container." },
    ],
  },

  together: {
    title: "Together", topic: "Joining HTML and CSS",
    learned: "A class connects HTML to CSS, and rules can live in a <style> element.",
    steps: [
      { teach: ["Extra information inside an opening tag is called an <strong>attribute</strong>. <code>class</code> is one: a name, <code>=</code>, and a value in quotes."], code: '<button class="bell">Ring</button>', shows: '<span class="sample-button">Ring</span>' },
      { ask: "In <button class=\"bell\">, what is class?", options: ["An attribute", "An element", "A selector"], why: "Attributes go inside the opening tag and tell you more about the element." },
      { teach: ["CSS can live in the same file, inside a <code>&lt;style&gt;</code> element. Big websites keep it in its own <code>.css</code> file.", "<code>background-color</code> paints behind the text, and <code>border-radius</code> rounds the corners."], code: "<style>\n  .bell {\n    background-color: plum;\n    border-radius: 20px;\n  }\n</style>", shows: '<span class="sample-button" style="background:plum;color:#2b0f1c;border-radius:20px">Ring</span>' },
      { fill: "The HTML says class=\"lid\". Which selector matches it?", code: "___ {\n  border-radius: 8px;\n}", options: [".lid", "lid", "class.lid"], why: "A dot, then the same name as in the HTML." },
      { type: "Type the property that rounds the corners.", code: ".lid {\n  ___: 12px;\n}", answer: "border-radius", why: "The bigger the radius, the rounder the corner." },
    ],
  },
};
