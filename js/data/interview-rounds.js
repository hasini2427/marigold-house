// interview-rounds.js
// The mock interviews with Kai. "subjects" are the books of the interview
// course that the quick questions come from (see learning.js).
//
// No round is an official list. The names say which kind of company tends to
// ask that mix, going by what candidates and preparation guides report.

export const ROUNDS = {
  service: { name: "Big IT company", detail: "The kind of mix reported for TCS, Infosys, Wipro and Accenture", subjects: ["OOP", "Databases", "Languages", "HR"], open: ["yourself", "pillars", "project", "hire", "move"] },
  product: { name: "Product company", detail: "The kind of mix reported for Google, Amazon and Microsoft", subjects: ["Data structures", "Operating systems", "Networks", "OOP"], open: ["hard", "failed", "duplicate", "url", "project"] },
  web: { name: "Web developer", detail: "JavaScript, the web, databases and your projects", subjects: ["Languages", "Networks", "Databases"], open: ["closure", "url", "project", "feedback"] },
  hr: { name: "HR round", detail: "You, your stories and the company", subjects: ["HR"], open: ["yourself", "hire", "weakness", "failed", "team", "feedback", "move"] },
};

// Questions that you answer in your own words. "points" is what a good answer
// has, and "example" is one way to say it.
export const OPEN = {
  yourself: { ask: "Tell me about yourself.", points: ["What you study or do now", "One project, and your part in it", "Why you want this job"], example: "I'm a second-year computer science student. This year I built a puzzle game in JavaScript and put it online. I enjoyed making it easy to use, so I'd like to learn how a real web team works." },
  project: { ask: "Walk me through a project you are proud of.", points: ["What it does and who it is for", "Which tools you chose, and why", "One difficult problem and how you solved it", "What you would improve"], example: "I made a match-3 game that teaches coding. I used plain JavaScript because I wanted to understand the basics. The falling tiles were hard, so I kept the rules in one file and tested them alone. Next I'd add more levels." },
  hire: { ask: "Why should we hire you?", points: ["Something this job needs", "Proof that you can do it", "That you want to learn"], example: "You need someone who can build web pages. I've put two projects online, and I tested both on phones. I learn quickly: I picked up Git this year and now use it every day." },
  weakness: { ask: "What is your biggest weakness?", points: ["A real, small weakness", "What you do about it", "How it is getting better"], example: "I used to start coding before I had a plan. Now I write the steps on paper first, and I throw away much less code." },
  failed: { ask: "Tell me about a time you failed.", points: ["The situation, in one or two sentences", "What you did yourself", "How it ended", "What you do differently now"], example: "In my first group project I finished my part late, and we lost marks. I told the team why and helped with the testing. Since then I share a small plan every week, and I haven't missed a deadline." },
  hard: { ask: "Tell me about the hardest bug you have fixed.", points: ["What went wrong", "How you looked for the cause", "What you changed", "What you learned"], example: "A window in my game opened over the wrong screen. I wrote down each step and saw it only happened with fast clicks. A timer was still running, so I blocked clicks until it finished. I learned to test fast clicks too." },
  team: { ask: "Tell me about a disagreement in a team.", points: ["What it was about", "That you listened to the other side", "What you did to solve it", "The result"], example: "A friend wanted a framework and I didn't. We each listed the pros and cons, and tried both for one evening. The framework saved time, so we used it, and I learned something new." },
  feedback: { ask: "How do you handle criticism?", points: ["That you listen first", "A real example", "What you changed"], example: "I listen and ask for an example. A tester told me my first game was confusing. I cut half of the rules, and the next person could play without help." },
  move: { ask: "Would you move to another city for this job?", points: ["A clear, honest answer", "A reason, said politely"], example: "Yes, I'm open to that. I'd just like to know the city a few weeks before, so I can plan it well." },
  pillars: { ask: "Explain the four pillars of OOP with a small example.", points: ["Encapsulation: data and code together, guarded", "Abstraction: hides how it works", "Inheritance: a class reuses another", "Polymorphism: one call, many forms"], example: "Take animals in a game. Each keeps its own health, which only its methods change: encapsulation. I call move() without knowing how it works: abstraction. Cat reuses Animal: inheritance. And speak() sounds different for each one: polymorphism." },
  duplicate: { ask: "How would you find a number that appears twice in a list?", points: ["Ask about the size or order of the list", "The simple way: compare all pairs, O(n²)", "The better way: a set, O(n)", "The price: extra memory"], example: "First I'd ask how long the list is and if it's sorted. Comparing every pair works, but it's O(n²). I'd walk through once and put each number in a set. If it's already there, that's the answer. That is O(n) time and O(n) space." },
  url: { ask: "What happens when you type a web address and press Enter?", points: ["DNS finds the IP address", "A connection opens (TCP, and TLS for https)", "An HTTP request and its answer", "The browser draws the page"], example: "The browser asks DNS for the IP address. It opens a TCP connection, with TLS for https. It sends a GET request, and the server answers with HTML. The browser then loads the CSS and JavaScript and draws the page." },
  closure: { ask: "What is a closure, and where would you use one?", points: ["A function that remembers outer variables", "They stay after the outer function ends", "A use, such as a counter or a private value"], example: "It's a function that remembers the variables around it, even after the outer function has finished. I'd use one for a counter, so no other code can change the number." },
};
