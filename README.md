# Marigold House

A cozy match-3 game that teaches coding, interview questions, the basics of trading and German. Win levels, earn stars, and turn a dusty old house into a home with Biscuit the cat.

**[Play it here](https://hasini2427.github.io/marigold-house/)** or go straight to the **[internship page](https://hasini2427.github.io/marigold-house/internship/)**

![The whole house from above, half repaired](docs/house.png)

## How to play

1. **Learn one small thing.** Each level starts with a short lesson card.
2. **Match tiles.** Swap two tiles to make a line of three. Reach the goal before you run out of moves.
3. **Answer a question** when the bulb is full. A right answer gives you a rocket, a paper plane or a bomb.
4. **Win a star and decorate.** Choose one of three styles for every sofa, wall and lamp.
5. **Practise an interview** with Kai whenever you like.

| | |
|---|---|
| ![A match-3 level](docs/level.png) | ![Choosing a style for the parasol](docs/style.png) |
| ![A question during a level](docs/question.png) | ![A mock interview with Kai](docs/interview.png) |

| The game on a phone | A German lesson with Kai |
|---|---|
| ![The game on a phone](docs/phone.png) | ![A German lesson with words to tap and hear](docs/german.png) |

## Features

- **120 levels** with boxes, metal boxes, dust, ropes and boards of different shapes. After level 120 the harder half comes round again.
- **Five power-ups**, and big blasts when you swap two of them together.
- **A whole house seen from above**, with a camera that moves to the room you are working on. Drag the picture to look around.
- **9 rooms and 70 things to repair**, from the living room to the library, the music room and the pool, each in three styles. Tap a finished object to change it for free.
- **217 mini-lessons:** 31 about Python, JavaScript, HTML and CSS, 52 of interview theory, 27 about shares, charts and risk, and 107 of German. You can switch at any time.
- **Mock interviews with Kai.** Choose a big IT company, a product company, web development or HR. He asks six quick questions and two that you answer in your own words, then says what to practise.
- **Kai teaches German too.** He takes you from your first hello (A1) through A2 and B1 to a first look at B2.
- **German out loud.** Tap a word to hear it, in any browser that has a German voice.
- **Notes for everything**, open from the start. See below.
- **Original SVG art, and music made in the browser.** There are no image or audio files. The tune is a soft piano version of Pachelbel's Canon, played note by note from a list of numbers.
- **Mouse, touch and keyboard**, phones and computers, and support for reduced motion.
- **Saves in the browser.**

The trading lessons are for learning only. They are not financial advice.

The interview questions are written for this game. The topics come from what candidates and preparation guides report, and no company has published them as its official list.

## The notes

![Notes about saying hello in German](docs/notes.png)

**[Open the notes](https://hasini2427.github.io/marigold-house/notes/)**

- **114 topics:** coding, interviews, trading, German, and the ten ideas behind the coding problems.
- **Search** in English or German. You can type `schoen` to find schön.
- **Test yourself:** the questions of each lesson, with the answers folded away.
- **My notes:** write your own under every topic.
- **Save as PDF:** one topic, a whole book such as German A1, or your own notes.

The notes are made from the lessons themselves, so a new lesson gets its notes without extra work.

## The internship page

![Today's three jobs and the eight-week plan](docs/internship.png)

A plan for getting a paid software internship in India, with Kai as the coach.

- **Today:** one problem, one application and one level, next to an eight-week plan.
- **Practice:** 36 Python problems in ten steps, from a first loop to dynamic programming. Your code runs in the browser with [Pyodide](https://pyodide.org), and hints come one at a time. There is also a timed test with two problems in 70 minutes.
- **Apply:** where to apply and when, a list of your applications, messages to copy, and a check for fake internships. The dates were checked on 2 January 2027.
- **Resume:** one page that you save as a PDF, with a check of what is missing.

What you type is saved in your own browser and is not sent anywhere.

## How the code works

Plain HTML, CSS and JavaScript modules. There is no framework and no build step.

| File | What it does |
|---|---|
| `js/board.js` | All the match-3 rules, with no drawing. A move returns a list of steps: tiles cleared, tiles fallen, tiles mixed |
| `js/screens/play.js` | Turns taps and keys into moves, and plays those steps as animations |
| `js/screens/house.js` | The house, the to-do list and choosing a style |
| `js/screens/interview.js` | The mock interview and its score |
| `js/learning.js` | Cuts long lessons into mini-lessons and picks the next question |
| `js/art/iso.js` | Turns a place on the grid of the house into a point on the screen, and draws blocks in 3D |
| `js/parts/camera.js` | Shows the whole house, moves to one room, or follows your finger |
| `js/parts/speak.js` | Reads German words and Kai's questions out loud with the Web Speech API |
| `js/data/` | Levels, rooms and lessons |
| `js/art/` | The drawings: tiles, furniture, the house, the cat and the teachers |
| `js/sound.js` | Music and sounds, made with the Web Audio API |
| `js/state.js` | Saving and loading |
| `notes/js/chapters.js` | Turns the lessons and the coding steps into chapters of notes |
| `notes/js/search.js` | Finds a word in all the notes |
| `css/page.css` | What the notes and the internship page share |
| `internship/js/data/` | The coding problems, the plan and the places to apply |
| `internship/js/parts/python-worker.js` | Runs your Python in its own thread, so an endless loop can't freeze the page |
| `internship/js/parts/harness.js` | The Python code that calls your function and compares the answers |
| `internship/js/screens/` | One file for each page |

Keeping the rules apart from the drawing means they can be tested without a browser.

## Run it

It needs a small local server, because it uses JavaScript modules:

```
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Tests

With [Node.js](https://nodejs.org) and [Python](https://www.python.org) installed:

```
node tests/board.test.mjs
node tests/lessons.test.mjs
node tests/notes.test.mjs
node tests/internship.test.mjs
```

The first checks the rules, and a simple computer player wins every level to prove that it is possible. The second checks that every lesson has a card, questions and answers. The third checks that every lesson has its notes. The fourth runs the solution of every coding problem in Python. `node tests/balance.mjs` uses the same player to work out how many moves each level should give.
