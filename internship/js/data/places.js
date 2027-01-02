// places.js
// Where to apply. Every line was looked up on the day in CHECKED.
// "from" and "to" are the days when you can act. sure: false means that the
// date is a guess, taken from the year before.

export const CHECKED = "2027-01-02";

export const PLACES = [
  { name: "Paid web internships at small companies", who: "Anyone who can show a project", when: "New ones every day", pay: "₹2,000 to ₹30,000 a month on the page checked", road: "now",
    text: "Your best chance right now. Turn off the unpaid ones in the filter.", url: "https://internshala.com/internships/work-from-home-web-development-internships/", site: "Internshala" },
  { name: "Startups on Wellfound", who: "Students with projects", when: "Any time", pay: "Shown on most jobs", road: "now",
    text: "You often write to the founder directly, so a good message counts more than marks.", url: "https://wellfound.com/jobs", site: "Wellfound" },
  { name: "Cisco Women Internship Program", who: "Women in their 4th semester of engineering, any branch, no active backlogs", from: "2027-01-02", to: "2027-01-31", sure: true, pay: "Ask your placement cell", road: "now",
    text: "May and June in Bengaluru. You can only register through your college placement team, in January. Test and interviews are in February. No CGPA limit.", url: "https://careers.cisco.com/global/en/india/cwip", site: "Cisco" },
  { name: "Google Summer of Code 2027", who: "Anyone over 18 who is new to open source", from: "2027-03-15", to: "2027-03-30", sure: true, pay: "$750, $1,500 or $3,000 in India, by project size", road: "now",
    text: "Paid work from home on open source. The list of organisations comes out on 18 February. Pick one and talk to them before you apply.", url: "https://developers.google.com/open-source/gsoc/timeline", site: "Google" },
  { name: "Google's internship for 1st and 2nd years", who: "1st and 2nd-year computer science students", when: "Look every week in January", pay: "Not published", road: "now",
    text: "Search for \"Associate Software Developer Intern\" or \"STEP\" and filter by India. Last time it went up in mid-December. It was not listed yet on 19 December 2026.", url: "https://www.google.com/about/careers/applications/students/", site: "Google" },
  { name: "Microsoft Explore", who: "2nd-year students", when: "This year's may already be closed", pay: "Not published", road: "big",
    text: "The one Microsoft internship made for 2nd-years. No open post for India was found on the day of the check, so look once yourself.", url: "https://careers.microsoft.com/v2/global/en/students", site: "Microsoft" },
  { name: "Google Software Engineering Intern, summer 2028", who: "Mostly 3rd-years. Read the post for the exact years", from: "2027-06-10", to: "2027-06-28", sure: false, pay: "Not published", road: "big",
    text: "For summer 2027 it opened in the middle of June 2026 and closed on 28 June. Be ready by the end of May.", url: "https://www.google.com/about/careers/applications/students/", site: "Google" },
  { name: "Microsoft Software Engineering Intern, summer 2028", who: "At least one semester left afterwards", from: "2027-09-15", to: "2027-10-15", sure: false, pay: "Not published", road: "big",
    text: "The last one was posted on 18 September 2026 and was gone by the end of October.", url: "https://careers.microsoft.com/v2/global/en/students", site: "Microsoft" },
  { name: "Amazon SDE Intern, 6 months", who: "The post that is open now asks for graduates of 2028. The one for 2029 should come next winter", from: "2027-12-10", to: "2028-01-15", sure: false, pay: "Not published", road: "big",
    text: "First an online test of about 90 minutes: 70 for coding, 15 about how you work. Your college has to agree to the six months.", url: "https://www.amazon.jobs/en/jobs/10627794", site: "Amazon" },
];

// What 25 paid internships on Internshala's first page of work-from-home web
// internships asked for (52 were listed, 27 of them unpaid).
export const SKILLS = { total: 52, paid: 25, asked: { HTML: 18, CSS: 15, JavaScript: 13, React: 11, "Node.js": 11, Python: 7, MySQL: 7 } };

// Messages to copy. {company}, {detail}, {name} and {link} are filled in.
export const MESSAGES = {
  apply: { name: "Apply on a job site", text: "Hi {company} team,\n\nI'm a 2nd-year computer science student and I'd like to join you as a web development intern.\n\nI built and published a game with 120 levels in plain JavaScript, with automated tests. You can open it here: {link}\n\nI liked {detail}, and I'd enjoy working on it. I'm free for about 20 hours a week and can start right away.\n\nThank you for reading,\n{name}" },
  founder: { name: "Write to a founder", text: "Hi, I'm {name}, a 2nd-year computer science student.\n\nI tried {company} today and liked {detail}. I'd love to help you build it.\n\nHere is something I made and published: {link}\n\nDo you have room for a paid intern for about 20 hours a week? I'm happy to do a small task first, so that you can see how I work.\n\nThank you,\n{name}" },
  again: { name: "Follow up after a week", text: "Hi {company} team,\n\nI applied for the web development internship last week and I'm still very interested. Is there anything else you need from me?\n\nMy work is here: {link}\n\nThank you,\n{name}" },
  senior: { name: "Ask a senior for advice", text: "Hi, I'm {name}, a 2nd-year student at the same college. I saw that you worked at {company}.\n\nI'm getting ready to apply there. What did you practise most, and what would you do differently? Even two lines would help me a lot.\n\nThank you,\n{name}" },
};

// Signs of a fake internship. "stop" ones are enough on their own.
export const SIGNS = [
  { text: "I have to pay: a fee, a deposit, a laptop or a course", stop: true },
  { text: "They want an OTP, a bank password or a scan of my ID before any contract", stop: true },
  { text: "I got the job without any interview or task" },
  { text: "They only write on WhatsApp or Telegram, from a private number or a Gmail address" },
  { text: "I can't find the company's website or any real employees" },
  { text: "The pay only comes \"later\" or \"if you do well\"" },
];
