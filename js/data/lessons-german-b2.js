// lessons-german-b2.js
// German, fourth level: a first look at advanced German, idioms and culture.
// See lessons-german-a1.js for how these lessons work.

export const GERMAN_B2 = {
  regret: {
    topic: "If only I had …",
    steps: [
      { teach: ["For something that didn't happen in the past, use <strong>hätte</strong> or <strong>wäre</strong> + past form."], words: [["Ich hätte mehr gelernt.", "I would have studied more."], ["Ich wäre gern gekommen.", "I would have liked to come."], ["Wenn ich das gewusst hätte!", "If only I had known that!"]] },
      { fill: "Fill the gap: “I would have stayed.” (bleiben uses sein)", line: "Ich ___ geblieben.", options: ["wäre", "hätte", "würde"], why: "Verbs that use sein take wäre." },
      { ask: "“Ich hätte das Auto gekauft.” Did I buy it?", options: ["No", "Yes", "I'm buying it now"], why: "hätte + past form: it never happened." },
      { fill: "Fill the gap: “If I had known that, …”", line: "Wenn ich das gewusst ___, …", options: ["hätte", "hatte", "habe"], why: "Unreal, so it needs the dots: hätte." },
    ],
  },

  reported: {
    topic: "He said that …",
    steps: [
      { teach: ["Newspapers use the <strong>Konjunktiv I</strong> to report what someone said, without saying if it is true. With er and sie, it is the verb stem + <strong>-e</strong>. For sein, it is <strong>sei</strong>."], words: [["Er sagt, er sei krank.", "He says he is ill."], ["Sie sagt, sie habe keine Zeit.", "She says she has no time."], ["Er sagt, er komme später.", "He says he's coming later."]] },
      { fill: "Fill the gap: “The minister says the plan is good.” (news style)", line: "Der Minister sagt, der Plan ___ gut.", options: ["sei", "ist", "wäre"], why: "sei reports his words. The newspaper doesn't say if it agrees." },
      { ask: "Where will you mostly see the Konjunktiv I?", options: ["In the news", "In a café", "In love letters"], why: "In everyday talk, people say “Er sagt, er ist krank”." },
      { ask: "“Sie sagt, sie habe angerufen.” Is it certain that she called?", options: ["No, it is only what she says", "Yes, it is a fact", "No, she says she didn't"], why: "habe shows that these are her words." },

      { teach: ["The <strong>Futur II</strong> says what will have happened. In real life, it is mostly used to <strong>guess</strong> about the past."], words: [["Bis morgen werde ich es gelesen haben.", "I will have read it by tomorrow."], ["Er wird den Bus verpasst haben.", "He has probably missed the bus."]] },
      { ask: "“Sie wird geschlafen haben.” What does it usually mean?", options: ["She was probably asleep", "She will go to sleep", "She wants to sleep"], why: "A guess about the past." },
      { order: "Build it: “He has probably forgotten it.”", sentence: true, lines: ["Er", "wird", "es", "vergessen", "haben"], why: "wird is second, and “vergessen haben” is at the end." },
      { ask: "How often do people use the Futur II?", options: ["Rarely", "In every sentence", "Only in questions"], why: "Understand it, but don't lose sleep over it." },
    ],
  },

  participles: {
    topic: "The sleeping cat",
    steps: [
      { teach: ["A verb can describe a noun. Add <strong>-d</strong> for something happening now, or use the past form for something finished. Then add the normal ending."], words: [["die schlafende Katze", "the sleeping cat"], ["das lachende Kind", "the laughing child"], ["das gekochte Ei", "the boiled egg"], ["die geschlossene Tür", "the closed door"]] },
      { fill: "Fill the gap: “the singing bird” (singen)", line: "der ___ Vogel", options: ["singende", "gesungene", "singen"], why: "It is happening now: singen + d + e." },
      { ask: "What does “die gekaufte Jacke” mean?", options: ["the jacket that was bought", "the jacket that is buying", "the cheap jacket"], why: "The past form shows that it is finished." },
      { ask: "What is “fließendes Wasser”? (fließen: to flow)", options: ["running water", "frozen water", "boiled water"], why: "fließen + d + es: water that is flowing. And “fließend Deutsch” is fluent German!" },
    ],
  },

  pairs: {
    topic: "Words in pairs",
    steps: [
      { teach: ["Some joining words come in twos. They make your German sound very elegant."], words: [["sowohl … als auch", "both … and"], ["entweder … oder", "either … or"], ["weder … noch", "neither … nor"], ["zwar … aber", "it's true that … but"], ["je … desto", "the … the"]] },
      { fill: "Fill the gap: “neither tea nor coffee”", line: "weder Tee ___ Kaffee", options: ["noch", "oder", "auch"], why: "weder always goes with noch." },
      { ask: "“Je mehr ich lerne, desto besser spreche ich.” What does it mean?", options: ["The more I learn, the better I speak", "I learn more than I speak", "Either I learn or I speak"], why: "After je the verb is at the end. After desto it comes right behind the describing word." },
      { fill: "Fill the gap: “She speaks both German and English.”", line: "Sie spricht sowohl Deutsch ___ Englisch.", options: ["als auch", "noch", "oder"], why: "sowohl … als auch: both … and." },
    ],
  },

  formal: {
    topic: "Formal German",
    steps: [
      { teach: ["A formal email has a fixed start and end. After the comma in the first line, you go on with a small letter."], words: [["Sehr geehrte Frau Weber,", "Dear Ms Weber,"], ["Sehr geehrter Herr Weber,", "Dear Mr Weber,"], ["Sehr geehrte Damen und Herren,", "Dear Sir or Madam,"], ["Mit freundlichen Grüßen", "Kind regards"]] },
      { fill: "Fill the gap: “Dear Mr Klein,” (formal)", line: "Sehr ___ Herr Klein,", options: ["geehrter", "geehrte", "geehrtes"], why: "Herr is a der word: geehrter. For Frau it is geehrte." },
      { ask: "You don't know who will read your email. How do you start?", options: ["Sehr geehrte Damen und Herren,", "Hallo Leute,", "Lieber Freund,"], why: "It is the safe choice for any office." },
      { ask: "How do you end a formal email?", options: ["Mit freundlichen Grüßen", "Hab dich lieb", "Tschüss!"], why: "Then a new line and your full name." },

      { teach: ["Some small words take the <strong>genitive</strong>. You will read them a lot, and they make your own writing stronger."], words: [["wegen des Wetters", "because of the weather"], ["trotz des Regens", "in spite of the rain"], ["während der Woche", "during the week"], ["statt eines Autos", "instead of a car"]] },
      { fill: "Fill the gap: “in spite of the rain” (der Regen)", line: "trotz ___ Regens", options: ["des", "dem", "den"], why: "trotz takes the genitive in formal German." },
      { ask: "What does “während der Prüfung” mean?", options: ["during the exam", "after the exam", "because of the exam"], why: "während is during." },
      { ask: "“Wegen dem Wetter” instead of “wegen des Wetters”. Where will you hear it?", options: ["In everyday talk", "In law books", "Never"], why: "Many people use the dative when they speak. In writing, keep the genitive." },
    ],
  },

  idioms: {
    topic: "Idioms and slang",
    steps: [
      { teach: ["You can't translate these word for word, but Germans say them all the time."], words: [["Ich verstehe nur Bahnhof.", "It's all Greek to me. (I only understand “station”.)"], ["Das ist mir Wurst.", "I don't care. (That's sausage to me.)"], ["Ich drücke dir die Daumen.", "I'll cross my fingers. (I press my thumbs.)"], ["Da liegt der Hund begraben.", "That's the real problem. (The dog is buried there.)"]] },
      { ask: "Someone explains quantum physics. You say “Ich verstehe nur Bahnhof.” What do you mean?", options: ["I don't understand a thing", "I'm going to the station", "I understand everything"], why: "Word for word: I only understand “station”." },
      { ask: "You have an exam. A friend says “Ich drücke dir die Daumen!” What do they mean?", options: ["Good luck!", "Hurry up!", "Your hands are cold!"], why: "Germans press their thumbs and don't cross their fingers." },
      { ask: "What does “Das ist mir Wurst” mean?", options: ["I don't care", "I'm hungry", "That's my sausage"], why: "People also write it Wurscht, the way it sounds in the south." },

      { teach: ["Slang among friends. Use it with people your age, not in an interview."], words: [["krass", "wow / extreme"], ["geil", "awesome (a bit rude for some people)"], ["Alter!", "Dude!"], ["Bock haben", "to feel like it"], ["chillen", "to relax"]] },
      { ask: "A friend asks “Hast du Bock auf Kino?” What does it mean?", options: ["Do you feel like going to the cinema?", "Do you have a cinema ticket?", "Did you like the film?"], why: "Bock auf etwas haben: to feel like something." },
      { ask: "Which word should you NOT use in a job interview?", options: ["geil", "interessant", "gern"], why: "It began as a rude word. With friends it's normal, but not at work." },
      { ask: "What does “Krass!” express?", options: ["Surprise", "Hunger", "Politeness"], why: "It works for good and bad surprises." },
    ],
  },

  regions: {
    topic: "North, south and beyond",
    steps: [
      { teach: ["German is an official language in Germany, Austria and Switzerland, and in a few smaller places. Even hello changes as you travel."], words: [["Moin!", "Hello (in the north, all day long)"], ["Servus!", "Hello or bye (Bavaria, Austria)"], ["Grüß Gott!", "Good day (Bavaria, Austria)"], ["Grüezi!", "Hello (Switzerland)"]] },
      { ask: "Someone says “Moin!” to you at 5 pm. Where are you probably?", options: ["In Hamburg", "In Vienna", "In Zurich"], why: "Moin works at any time of day in the north." },
      { ask: "Where do people say “Grüezi”?", options: ["In Switzerland", "In Berlin", "In Hamburg"], why: "Swiss German sounds very different, but people there can speak standard German too." },
      { ask: "In which country is German NOT an official language?", options: ["Spain", "Austria", "Switzerland"], why: "Liechtenstein, Luxembourg and Belgium have it as an official language too." },

      { teach: ["Germany has 16 states, called <strong>Bundesländer</strong>. Berlin is the capital and a state of its own. The country was divided from 1949 to <strong>1990</strong>, and the Berlin Wall opened in <strong>1989</strong>."], words: [["die Hauptstadt", "the capital city"], ["das Bundesland", "the state"], ["die Mauer", "the wall"], ["die Wiedervereinigung", "the reunification"]] },
      { ask: "What is a “Bundesland”?", options: ["One of the 16 states", "A national park", "A border"], why: "Bavaria (Bayern) and Hesse (Hessen) are two of them." },
      { type: "In which year did the Berlin Wall open?", answer: "1989", why: "On 9 November 1989. Reunification followed on 3 October 1990." },
      { ask: "What does “die Hauptstadt” mean?", options: ["the capital city", "the main street", "the big head"], why: "Haupt is main, and Stadt is city." },
    ],
  },

  culture: {
    topic: "Life in Germany",
    steps: [
      { teach: ["A few habits that surprise newcomers: be <strong>on time</strong>, most shops are closed on Sundays, and Sunday is quiet time, so no drilling!", "You also pay a deposit on many bottles and get it back at the shop."], words: [["pünktlich", "on time"], ["die Ruhezeit", "quiet time"], ["das Pfand", "the bottle deposit"], ["die Mülltrennung", "sorting the rubbish"]] },
      { ask: "Your friend invites you for 7 pm. When do you arrive?", options: ["At about 7", "At 8", "At 5"], why: "Being pünktlich shows respect. If you're late, send a message." },
      { ask: "What can you usually NOT do on a Sunday in Germany?", options: ["Shop at most supermarkets", "Visit a museum", "Go for a walk"], why: "Shops at big stations are often open. Buy your food on Saturday!" },
      { ask: "What is “das Pfand”?", options: ["Money you get back for a bottle", "A frying pan", "A fine for being late"], why: "A frying pan is die Pfanne." },

      { teach: ["Every season has its feast. Christmas is mainly celebrated on the evening of <strong>24 December</strong>, called Heiligabend."], words: [["das Oktoberfest", "the big festival in Munich"], ["der Weihnachtsmarkt", "the Christmas market"], ["Frohe Weihnachten!", "Merry Christmas!"], ["Guten Rutsch!", "Happy New Year! (a good slide)"], ["Alles Gute zum Geburtstag!", "Happy birthday!"]] },
      { ask: "When do people say “Guten Rutsch!”?", options: ["Just before New Year", "On the ice", "At a wedding"], why: "You wish them a good slide into the new year." },
      { ask: "When do most families in Germany open their Christmas presents?", options: ["On the evening of 24 December", "On the morning of 25 December", "On 6 January"], why: "On Heiligabend, Christmas Eve." },
      { ask: "Your friend's birthday is tomorrow. Should you say “Alles Gute” today?", options: ["No, many think it brings bad luck", "Yes, early is polite", "Yes, but only by phone"], why: "In Germany, you wait until the day itself." },

      { teach: ["After primary school, children go to different schools. The <strong>Abitur</strong> is the final exam that opens the door to university. Public universities charge no or very low fees in most states."], words: [["die Grundschule", "primary school"], ["das Gymnasium", "the school that leads to the Abitur"], ["das Abitur", "the final school exam"], ["die Ausbildung", "job training, at work and at school"], ["das Semester", "the semester"]] },
      { ask: "What is a “Gymnasium” in Germany?", options: ["A type of school", "A sports hall", "A fitness club"], why: "A false friend. A sports hall is die Turnhalle." },
      { ask: "What is an “Ausbildung”?", options: ["Job training", "A building", "A school trip"], why: "You learn in a company and at a school at the same time." },
      { ask: "Which exam opens the door to university?", options: ["das Abitur", "der Termin", "die Grundschule"], why: "Students from other countries need a certificate that counts as equal to it." },
    ],
  },
};
