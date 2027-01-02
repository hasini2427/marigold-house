// plan.js
// The eight-week plan: about 90 minutes a day. "link" goes to a page of this
// site (#...) or to a free guide.

export const PLAN = [
  { name: "Get ready to be seen", jobs: [
    { id: "w1-resume", text: "Fill in your resume and save it as a PDF", link: "#resume" },
    { id: "w1-github", text: "Write a short profile page on GitHub and pin your two best projects", link: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme" },
    { id: "w1-cell", text: "Ask your placement cell which internships 2nd-year students can apply for this month" },
    { id: "w1-code", text: "Practice: First steps", step: "first" },
  ] },
  { name: "Start applying", jobs: [
    { id: "w2-five", text: "Send your first 5 applications", link: "#apply" },
    { id: "w2-react", text: "React: read the Quick Start. Most paid web internships ask for it", link: "https://react.dev/learn" },
    { id: "w2-code", text: "Practice: Sets and dictionaries", step: "dict" },
  ] },
  { name: "Learn React by building", jobs: [
    { id: "w3-game", text: "Build the tic-tac-toe game from the React guide, typing every line yourself", link: "https://react.dev/learn/tutorial-tic-tac-toe" },
    { id: "w3-five", text: "Send 5 applications, and follow up on last week's", link: "#apply" },
    { id: "w3-code", text: "Practice: Two pointers", step: "pointers" },
  ] },
  { name: "Your own React project", jobs: [
    { id: "w4-app", text: "Start a small app of your own with React, such as a to-do list for your classes" },
    { id: "w4-five", text: "Send 5 applications", link: "#apply" },
    { id: "w4-code", text: "Practice: Sliding window", step: "window" },
  ] },
  { name: "Add a server", jobs: [
    { id: "w5-node", text: "Node: make a small server with Express", link: "https://expressjs.com/en/starter/hello-world.html" },
    { id: "w5-sql", text: "SQL: do lessons 1 to 6", link: "https://sqlbolt.com/" },
    { id: "w5-five", text: "Send 5 applications", link: "#apply" },
    { id: "w5-code", text: "Practice: Stack", step: "stack" },
  ] },
  { name: "Put it online", jobs: [
    { id: "w6-online", text: "Connect your app to your server, put it online and add it to your resume", link: "#resume" },
    { id: "w6-mock", text: "Do a mock interview with Kai in the game until you get 80%", link: "../" },
    { id: "w6-code", text: "Practice: Binary search", step: "search" },
  ] },
  { name: "Interview week", jobs: [
    { id: "w7-explain", text: "Explain each project out loud in 2 minutes: what it does, the hardest part, what you would change" },
    { id: "w7-hr", text: "Do the HR mock interview in the game", link: "../" },
    { id: "w7-five", text: "Send 5 applications, and follow up on old ones", link: "#apply" },
    { id: "w7-code", text: "Practice: Linked lists", step: "linked" },
  ] },
  { name: "Turn towards big tech", jobs: [
    { id: "w8-test", text: "Do your first timed test", link: "#test" },
    { id: "w8-code", text: "Practice: Trees", step: "trees" },
    { id: "w8-next", text: "After this week: Graphs, then Dynamic programming, then one problem every day until summer", link: "#practice" },
  ] },
];
