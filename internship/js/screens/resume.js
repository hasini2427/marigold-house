// resume.js
// A one-page resume. You type on one side and see the paper on the other.

import { escapeHTML, kaiSays, safeLink } from "../parts/ui.js";
import { save, store } from "../store.js";

const FIELDS = [
  ["name", "Your name"], ["contact", "City, phone and email"], ["github", "GitHub address"], ["linkedin", "LinkedIn address"],
  ["college", "College"], ["degree", "Degree and year you finish"], ["marks", "CGPA (leave it out if it is low)"],
];

// Two projects to start with. The rest is for you to fill in.
const START = {
  github: "github.com/hasini2427",
  degree: "B.Tech in Computer Science and Engineering, 2029",
  skills: "Python, JavaScript, HTML, CSS, Git",
  projects: [
    { name: "Marigold House, a match-3 learning game", url: "hasini2427.github.io/marigold-house", tools: "JavaScript, HTML, CSS, SVG", points: "Published a browser game with 120 levels, 9 rooms to decorate and 217 short lessons.\nKept the game rules apart from the drawing, so that 18 automated tests can check them.\nWrote a computer player that proves every level can be won." },
    { name: "Hollow Rose, a game that runs your code", url: "hasini2427.github.io/hollow-rose", tools: "JavaScript, Python, Web Workers", points: "Runs the player's Python and JavaScript in the browser and tests what the code does.\nStops endless loops after 5 seconds, so that the page never freezes.\nExplains error messages in words that beginners understand." },
  ],
  extra: "",
};

const VERBS = /^(built|made|wrote|designed|published|created|kept|runs|stops|explains|added|tested|cut|fixed|led|won|learned|taught|organi[sz]ed|improved|reduced)/i;

const lines = (text) => String(text ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
const shortLink = (address) => {
  const url = safeLink(address);
  return url ? `<a href="${escapeHTML(url)}">${escapeHTML(url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>` : "";
};

function paper(data) {
  const contact = [escapeHTML(data.contact), shortLink(data.github), shortLink(data.linkedin)].filter(Boolean).join(" · ");
  return `<h1>${escapeHTML(data.name) || "Your name"}</h1><p class="contact">${contact}</p>
    <h2>Education</h2><p><b>${escapeHTML(data.college) || "Your college"}</b><br>${escapeHTML(data.degree)}${data.marks ? `, CGPA ${escapeHTML(data.marks)}` : ""}</p>
    <h2>Skills</h2><p>${escapeHTML(data.skills)}</p>
    <h2>Projects</h2>${data.projects.filter((project) => project.name.trim()).map((project) => `<h3>${escapeHTML(project.name)}</h3><p class="tools">${[escapeHTML(project.tools), shortLink(project.url)].filter(Boolean).join(" · ")}</p>
      <ul>${lines(project.points).map((line) => `<li>${escapeHTML(line)}</li>`).join("")}</ul>`).join("")}
    ${lines(data.extra).length ? `<h2>More</h2><ul>${lines(data.extra).map((line) => `<li>${escapeHTML(line)}</li>`).join("")}</ul>` : ""}`;
}

// What a recruiter would notice. Each line is [is it fine?, words].
function checks(data, sheet) {
  const projects = data.projects.filter((project) => project.name.trim());
  const points = projects.flatMap((project) => lines(project.points));
  return [
    [Boolean(data.name?.trim()) && /\S+@\S+\.\S+/.test(data.contact ?? ""), "Your name and an email address are there"],
    [Boolean(data.college?.trim()), "Your college is there"],
    [projects.length > 0 && projects.every((project) => safeLink(project.url)), "Every project has a link that opens"],
    [points.some((line) => /\d/.test(line)), "At least one line has a number in it"],
    [points.length > 0 && points.every((line) => VERBS.test(line)), "Every line starts with what you did: built, wrote, tested"],
    [sheet.scrollHeight <= sheet.clientHeight + 2, "It fits on one page"],
  ];
}

export function resumeScreen(page) {
  const data = { ...structuredClone(START), ...store.resume };
  store.resume = data;

  page.innerHTML = `
    <h1>Resume</h1>
    ${kaiSays("One page, no photo, no colours. I read the projects first. Only keep a line if you can explain it when I ask.")}
    <div class="resume">
      <form class="fields" id="form">
        ${FIELDS.map(([id, label]) => `<label>${label} <input name="${id}" maxlength="160"></label>`).join("")}
        <label>Skills you can answer questions about <input name="skills" maxlength="200"></label>
        ${data.projects.map((_, i) => `<fieldset><legend>Project ${i + 1}</legend>
          <label>Name <input name="name" data-project="${i}" maxlength="120"></label>
          <label>Link <input name="url" data-project="${i}" inputmode="url" maxlength="200"></label>
          <label>Made with <input name="tools" data-project="${i}" maxlength="120"></label>
          <label>What you did, one thing in each line <textarea name="points" data-project="${i}" rows="5"></textarea></label></fieldset>`).join("")}
        ${data.projects.length < 3 ? '<button type="button" class="text-button" id="more">Add a third project</button>' : ""}
        <label>More: courses, clubs, prizes, one in each line <textarea name="extra" rows="3"></textarea></label>
      </form>
      <div class="side">
        <div class="sheet-box"><article class="sheet" aria-label="Your resume"></article></div>
        <ul class="checks"></ul>
        <button class="big-button is-huge" id="print">Save as PDF</button>
        <p class="small">In the window that opens, choose "Save as PDF". What you type stays in this browser and is not sent anywhere.</p>
      </div>
    </div>
    <div class="lesson"><p><b>They will ask about your projects</b></p><p>If AI helped you build something, say so when they ask. Then show that you understand it: open one file and explain it line by line. Practise that before you send the resume. If you can't explain a line yet, learn it or take it out.</p></div>`;

  const form = page.querySelector("#form");
  const sheet = page.querySelector(".sheet");
  const box = page.querySelector(".sheet-box");

  for (const field of form.elements) {
    if (!field.name) continue;
    const from = field.dataset.project ? data.projects[field.dataset.project] : data;
    field.value = from[field.name] ?? "";
  }

  function draw() {
    sheet.innerHTML = paper(data);
    page.querySelector(".checks").innerHTML = checks(data, sheet).map(([fine, text]) => `<li class="${fine ? "is-fine" : ""}"><span>${fine ? "Good" : "To do"}</span>${text}</li>`).join("");
  }
  // The paper always has its real size. It is only shown smaller.
  const fit = () => {
    const scale = box.clientWidth / sheet.offsetWidth;
    sheet.style.transform = `scale(${scale})`;
    box.style.height = `${sheet.offsetHeight * scale}px`;
  };

  form.addEventListener("input", ({ target }) => {
    (target.dataset.project ? data.projects[target.dataset.project] : data)[target.name] = target.value;
    save();
    draw();
  });
  form.addEventListener("submit", (event) => event.preventDefault());
  page.querySelector("#more")?.addEventListener("click", () => {
    data.projects.push({ name: "", url: "", tools: "", points: "" });
    save();
    resumeScreen(page);
    page.querySelector('[data-project="2"]').focus();
  });
  page.querySelector("#print").addEventListener("click", () => {
    const title = document.title;
    document.title = `${data.name?.trim() || "My"} resume`;      // the name of the PDF
    print();
    document.title = title;
  });

  draw();
  fit();
  const watcher = new ResizeObserver(fit);
  watcher.observe(box);
  return () => watcher.disconnect();
}
