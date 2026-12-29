// lessons-german-a2.js
// German, second level: everyday life, the past and the dative.
// See lessons-german-a1.js for how these lessons work.

export const GERMAN_A2 = {
  shopping: {
    topic: "Shopping and hotels",
    steps: [
      { teach: ["In a shop, start with <strong>Ich suche …</strong> (I'm looking for). It takes the accusative, so der words get <strong>einen</strong>."], words: [["Ich suche einen Pullover.", "I'm looking for a jumper."], ["Haben Sie das in Blau?", "Do you have this in blue?"], ["Das ist zu teuer.", "That's too expensive."], ["Ich nehme es.", "I'll take it."]] },
      { ask: "What does “Das ist zu teuer” mean?", options: ["That's too expensive", "That's too cheap", "That's for two"], why: "zu before a describing word means too. teuer is expensive, billig is cheap." },
      { ask: "You want to buy it. What do you say?", options: ["Ich nehme es.", "Ich suche es.", "Ich weiß es nicht."], why: "nehmen means to take." },
      { fill: "Fill the gap: “I'm looking for a jacket.” (die Jacke)", line: "Ich suche ___ Jacke.", options: ["eine", "einen", "ein"], why: "die words don't change in the accusative." },

      { teach: ["Booking a room? <strong>für</strong> means for, and <strong>von … bis …</strong> means from … to …"], words: [["Ich möchte ein Zimmer buchen.", "I'd like to book a room."], ["für zwei Nächte", "for two nights"], ["von Montag bis Mittwoch", "from Monday to Wednesday"], ["Ist das Frühstück inklusive?", "Is breakfast included?"]] },
      { ask: "What does “für zwei Nächte” mean?", options: ["for two nights", "for two people", "at two at night"], why: "One Nacht, two Nächte." },
      { order: "Build the sentence: “I would like to book a room.”", sentence: true, lines: ["Ich", "möchte", "ein", "Zimmer", "buchen"], why: "möchte is second, and the other verb goes to the end." },
      { ask: "What is “das Frühstück”?", options: ["breakfast", "dinner", "an early train"], why: "früh is early and Stück is piece: the early piece of food." },
    ],
  },

  compound: {
    topic: "Long words",
    steps: [
      { teach: ["German builds long words out of short ones. Read them <strong>from the back</strong>: the last part says what it is.", "The last part also decides the article: <strong>die</strong> Hand + <strong>der</strong> Schuh = <strong>der</strong> Handschuh."], words: [["der Handschuh", "the glove (hand shoe)"], ["der Kühlschrank", "the fridge (cool cupboard)"], ["das Krankenhaus", "the hospital (house for the sick)"], ["die Haustür", "the front door (house door)"]] },
      { ask: "What is “der Handschuh”?", options: ["a glove", "a sandal", "a handshake"], why: "A shoe for your hand!" },
      { fill: "Fill the gap: “the house key” (das Haus + der Schlüssel)", line: "___ Hausschlüssel", options: ["der", "das", "die"], why: "The last part decides: der Schlüssel." },
      { ask: "“Zahn” is tooth and “Arzt” is doctor. What is a “Zahnarzt”?", options: ["a dentist", "a toothbrush", "a dental chair"], why: "The last part says what it is: a doctor, for teeth." },
    ],
  },

  perfect: {
    topic: "Talking about the past",
    steps: [
      { teach: ["You know <strong>Ich habe gespielt</strong>. Many common verbs are irregular: their past form ends in <strong>-en</strong>, and the vowel can change. Learn them one by one."], words: [["Ich habe gegessen.", "I ate."], ["Ich habe getrunken.", "I drank."], ["Ich habe geschlafen.", "I slept."], ["Ich habe das gesehen.", "I saw that."], ["Ich habe geschrieben.", "I wrote."]] },
      { fill: "Fill the gap: “I drank tea.” (trinken)", line: "Ich habe Tee ___.", options: ["getrunken", "getrinkt", "trinken"], why: "Like English: drink, drunk. trinken, getrunken." },
      { ask: "What does “Ich habe gut geschlafen” mean?", options: ["I slept well", "I sleep well", "I am sleepy"], why: "schlafen is to sleep, and geschlafen is slept." },
      { type: "essen, sehen, schreiben. Type the missing word: “Ich habe Pizza ___.” (I ate pizza.)", answer: "gegessen", why: "essen gets an extra g: gegessen." },

      { teach: ["When you <strong>move</strong> from one place to another, or <strong>change</strong>, the past uses <strong>sein</strong> instead of haben."], words: [["Ich bin gegangen.", "I went (on foot)."], ["Ich bin nach Berlin gefahren.", "I went to Berlin."], ["Er ist gekommen.", "He came."], ["Ich bin aufgewacht.", "I woke up."], ["Ich bin zu Hause geblieben.", "I stayed at home. (An exception!)"]] },
      { fill: "Fill the gap: “I went to Munich.”", line: "Ich ___ nach München gefahren.", options: ["bin", "habe", "war"], why: "You moved, so it is sein: ich bin gefahren." },
      { fill: "Fill the gap: “She bought bread.”", line: "Sie ___ Brot gekauft.", options: ["hat", "ist", "war"], why: "Buying isn't moving from place to place, so it is haben." },
      { ask: "Which verb makes its past with sein?", options: ["kommen", "essen", "lernen"], why: "Coming is moving: Ich bin gekommen." },

      { teach: ["Verbs with <strong>be-</strong>, <strong>ver-</strong> or <strong>er-</strong>, and verbs in <strong>-ieren</strong>, get <strong>no ge-</strong>.", "Separable verbs hide the ge in the middle: ein<strong>ge</strong>kauft."], words: [["Ich habe es verstanden.", "I understood it."], ["Ich habe bezahlt.", "I paid."], ["Ich habe studiert.", "I studied at university."], ["Ich habe eingekauft.", "I went shopping."], ["Ich habe dich angerufen.", "I called you."]] },
      { fill: "Fill the gap: “I paid.” (bezahlen)", line: "Ich habe ___.", options: ["bezahlt", "gebezahlt", "begezahlt"], why: "Verbs that start with be- don't take ge-." },
      { ask: "What is the past form of “einkaufen”?", options: ["eingekauft", "geeinkauft", "einkauft"], why: "ein + ge + kauft. The ge goes in the middle." },
      { ask: "What does “Ich habe dich angerufen” mean?", options: ["I called you", "I'm calling you", "You called me"], why: "anrufen, angerufen: to call by phone." },
    ],
  },

  couldmust: {
    topic: "I could, I had to",
    steps: [
      { teach: ["Can, must and want use a short past form, not haben. Take the umlaut away and add <strong>-te</strong>."], words: [["ich konnte", "I could (können)"], ["ich musste", "I had to (müssen)"], ["ich wollte", "I wanted to (wollen)"], ["ich durfte", "I was allowed to (dürfen)"]] },
      { fill: "Fill the gap: “I had to work yesterday.”", line: "Ich ___ gestern arbeiten.", options: ["musste", "müsste", "muss"], why: "The past is musste, without dots. müsste means “would have to”." },
      { ask: "What does “Ich wollte schlafen” mean?", options: ["I wanted to sleep", "I will sleep", "I would sleep"], why: "Careful: ich will means I want, not I will. wollte is wanted." },
      { type: "Type the missing word: “Ich ___ nicht kommen.” (I couldn't come.)", answer: "konnte", why: "können becomes konnte." },
    ],
  },

  accusative: {
    topic: "Me, you, him",
    steps: [
      { teach: ["In the accusative, the people change too, just like I → me and he → him in English."], words: [["mich", "me"], ["dich", "you"], ["ihn", "him / it (der words)"], ["uns", "us"], ["Ich liebe dich.", "I love you."]] },
      { fill: "Fill the gap: “Do you see me?”", line: "Siehst du ___?", options: ["mich", "ich", "mir"], why: "You see whom? Me: mich." },
      { ask: "“Der Kuchen ist lecker. Ich esse ___.” Which word is right?", options: ["ihn", "er", "es"], why: "Kuchen is a der word, so “it” is ihn here." },
      { type: "Type the missing word: “Ich liebe ___.” (I love you.)", answer: "dich", why: "Ich liebe dich. A very important sentence." },

      { teach: ["After these five words comes <strong>always</strong> the accusative: <strong>durch, für, gegen, ohne, um</strong>. Many learners remember them as “DOGFU”."], words: [["für dich", "for you"], ["ohne mich", "without me"], ["durch den Park", "through the park"], ["gegen den Wind", "against the wind"], ["um den Tisch", "around the table"]] },
      { fill: "Fill the gap: “This is for my brother.”", line: "Das ist für ___ Bruder.", options: ["meinen", "mein", "meinem"], why: "für takes the accusative, and Bruder is a der word: meinen." },
      { ask: "What does “ohne dich” mean?", options: ["without you", "with you", "for you"], why: "ohne is without." },
      { fill: "Fill the gap: “We walk through the park.” (der Park)", line: "Wir gehen durch ___ Park.", options: ["den", "der", "dem"], why: "durch takes the accusative: der becomes den." },
    ],
  },

  dative: {
    topic: "The dative",
    steps: [
      { teach: ["The dative is the third case. It shows <strong>to whom</strong> or <strong>for whom</strong> something is done.", "der and das become <strong>dem</strong>. die becomes <strong>der</strong>. The plural becomes <strong>den</strong>, and the noun adds -n."], words: [["Ich helfe dem Mann.", "I help the man."], ["Ich helfe der Frau.", "I help the woman."], ["Ich helfe dem Kind.", "I help the child."], ["Ich helfe den Kindern.", "I help the children."]] },
      { fill: "Fill the gap: “I give the dog water.” (der Hund)", line: "Ich gebe ___ Hund Wasser.", options: ["dem", "den", "der"], why: "Who gets the water? The dog, so it is dative: dem Hund." },
      { fill: "Fill the gap: “I help the woman.”", line: "Ich helfe ___ Frau.", options: ["der", "die", "dem"], why: "In the dative, die becomes der. helfen always takes the dative." },
      { ask: "What does the dative usually show?", options: ["Who receives something", "Who does something", "When something happens"], why: "The doer is nominative, the thing is accusative, and the receiver is dative." },

      { teach: ["“To me” is <strong>mir</strong>, and “to you” is <strong>dir</strong>. Some everyday phrases need them where English doesn't."], words: [["Kannst du mir helfen?", "Can you help me?"], ["Das gefällt mir.", "I like that. (It pleases me.)"], ["Es geht mir gut.", "I'm fine."], ["Mir ist kalt.", "I'm cold."], ["Es tut mir leid.", "I'm sorry."]] },
      { fill: "Fill the gap: “Can you help me?”", line: "Kannst du ___ helfen?", options: ["mir", "mich", "ich"], why: "helfen takes the dative: mir." },
      { ask: "You feel cold. What do you say?", options: ["Mir ist kalt.", "Ich bin kalt.", "Ich habe kalt."], why: "“Ich bin kalt” would mean you are a cold person." },
      { ask: "What does “Das gefällt mir” mean?", options: ["I like that", "That fell on me", "That belongs to me"], why: "gefallen means to please. “That belongs to me” is Das gehört mir." },

      { teach: ["After these words comes <strong>always</strong> the dative: <strong>aus, bei, mit, nach, seit, von, zu</strong>.", "Two of them melt together: zu dem = <strong>zum</strong>, zu der = <strong>zur</strong>."], words: [["mit dem Bus", "by bus (with the bus)"], ["bei meiner Mutter", "at my mother's"], ["zum Bahnhof", "to the station"], ["zur Schule", "to school"], ["seit einem Jahr", "for a year (and still)"]] },
      { fill: "Fill the gap: “I go by train.” (der Zug)", line: "Ich fahre mit ___ Zug.", options: ["dem", "den", "der"], why: "mit always takes the dative." },
      { fill: "Fill the gap: “I'm going to the doctor.” (der Arzt)", line: "Ich gehe ___ Arzt.", options: ["zum", "zur", "zu den"], why: "zu + dem = zum." },
      { ask: "“Ich lerne seit einem Jahr Deutsch.” What does it mean?", options: ["I've been learning German for a year", "I learned German a year ago", "I'll learn German in a year"], why: "seit + present means it started then and is still going on." },
    ],
  },

  places: {
    topic: "In, on, under",
    steps: [
      { teach: ["Nine small words can take <strong>both</strong> cases: in, an, auf, über, unter, vor, hinter, neben, zwischen.", "Ask <strong>where to?</strong> (movement) → accusative. Ask <strong>where?</strong> (no movement) → dative."], words: [["Die Katze springt auf den Tisch.", "The cat jumps onto the table."], ["Die Katze sitzt auf dem Tisch.", "The cat sits on the table."], ["Ich gehe in die Küche.", "I go into the kitchen."], ["Ich bin in der Küche.", "I'm in the kitchen."]] },
      { fill: "Fill the gap: “The cat sleeps under the bed.” (das Bett)", line: "Die Katze schläft unter ___ Bett.", options: ["dem", "das", "den"], why: "Where? No movement, so it is dative: dem Bett." },
      { fill: "Fill the gap: “I put the book on the table.” (der Tisch)", line: "Ich lege das Buch auf ___ Tisch.", options: ["den", "dem", "der"], why: "Where to? The book moves there, so it is accusative: den Tisch." },
      { ask: "“Ich gehe in die Schule.” Why is it “die” and not “der”?", options: ["There is movement to a place", "Schule is a der word", "It is a question"], why: "Movement to a place takes the accusative. “Ich bin in der Schule” is dative." },
    ],
  },

  joining: {
    topic: "Joining sentences",
    steps: [
      { teach: ["<strong>und, aber, oder, denn</strong> simply join two sentences. The word order stays the same."], words: [["und", "and"], ["aber", "but"], ["oder", "or"], ["denn", "because"], ["Ich bin müde, aber glücklich.", "I'm tired but happy."]] },
      { fill: "Fill the gap: “I'd like to come, but I have no time.”", line: "Ich möchte kommen, ___ ich habe keine Zeit.", options: ["aber", "oder", "und"], why: "aber means but." },
      { ask: "After “denn”, where is the verb?", options: ["In second place, as normal", "At the end", "In first place"], why: "Ich bleibe hier, denn ich bin müde. Nothing moves." },
      { ask: "What does “Tee oder Kaffee?” mean?", options: ["Tea or coffee?", "Tea and coffee?", "Order coffee?"], why: "oder means or. It has nothing to do with ordering." },

      { teach: ["<strong>weil</strong> also means because, and people say it far more often. But it sends the verb to the <strong>very end</strong>.", "Ich <strong>bin</strong> müde → …, weil ich müde <strong>bin</strong>."], words: [["Ich lerne Deutsch, weil es Spaß macht.", "I'm learning German because it's fun."], ["Ich bleibe hier, weil ich müde bin.", "I'm staying here because I'm tired."]] },
      { order: "Finish it: “I'm eating …” (because I am hungry)", sentence: true, lines: ["weil", "ich", "Hunger", "habe"], why: "After weil, the verb habe waits until the end." },
      { ask: "Which “weil” sentence is correct?", options: ["…, weil ich keine Zeit habe.", "…, weil ich habe keine Zeit.", "…, weil habe ich keine Zeit."], why: "weil sends the verb to the end." },
      { ask: "What is the difference between “denn” and “weil”?", options: ["weil sends the verb to the end", "weil means but", "denn is only for questions"], why: "Same meaning, different word order." },
    ],
  },

  compare: {
    topic: "Comparing things",
    steps: [
      { teach: ["To compare, add <strong>-er</strong>, like small → smaller. “Than” is <strong>als</strong>. Short words often get an umlaut: groß → <strong>größer</strong>.", "German never uses a word for “more” here: interessant → interessant<strong>er</strong>."], words: [["kleiner als", "smaller than"], ["größer als", "bigger than"], ["älter als", "older than"], ["besser als", "better than (gut)"], ["so groß wie", "as big as"]] },
      { fill: "Fill the gap: “The dog is bigger than the cat.”", line: "Der Hund ist größer ___ die Katze.", options: ["als", "wie", "dann"], why: "Different: als. The same: so … wie." },
      { ask: "How do you say “more interesting”?", options: ["interessanter", "mehr interessant", "interessantmehr"], why: "Just add -er, however long the word is." },
      { type: "gut (good), am besten (best). Type the word for “better”.", answer: "besser", why: "gut, besser, am besten: just like good, better, best." },

      { teach: ["For the most of all, use <strong>am …-sten</strong>. And “I like … best” is <strong>am liebsten</strong>."], words: [["am kleinsten", "the smallest"], ["am schnellsten", "the fastest"], ["am größten", "the biggest"], ["am besten", "the best"], ["Ich trinke am liebsten Tee.", "I like drinking tea best."]] },
      { fill: "Fill the gap: “The train is the fastest.”", line: "Der Zug ist am ___.", options: ["schnellsten", "schneller", "schnell"], why: "am + -sten is for the most of all." },
      { ask: "What does “Ich esse am liebsten Pizza” mean?", options: ["I like eating pizza best", "I love my pizza", "I rarely eat pizza"], why: "gern, lieber, am liebsten: like, prefer, like best." },
      { ask: "Which is the right order, from weak to strong?", options: ["gern, lieber, am liebsten", "am liebsten, gern, lieber", "lieber, am liebsten, gern"], why: "It is irregular, like gut, besser, am besten." },
    ],
  },

  reflexive: {
    topic: "Myself, yourself",
    steps: [
      { teach: ["Some verbs need an extra “myself”, called a <strong>reflexive pronoun</strong>: mich, dich, <strong>sich</strong>, uns. English often leaves it out."], words: [["Ich freue mich.", "I'm happy / I'm looking forward."], ["Ich wasche mich.", "I wash (myself)."], ["Er interessiert sich für Musik.", "He is interested in music."], ["Wir treffen uns.", "We're meeting."], ["Beeil dich!", "Hurry up!"]] },
      { fill: "Fill the gap: “I'm looking forward to it.”", line: "Ich freue ___ darauf.", options: ["mich", "sich", "mir"], why: "ich goes with mich." },
      { fill: "Fill the gap: “She is interested in art.”", line: "Sie interessiert ___ für Kunst.", options: ["sich", "sie", "ihr"], why: "er, sie and es all use sich." },
      { ask: "A friend shouts “Beeil dich!” What should you do?", options: ["Hurry up", "Sit down", "Be quiet"], why: "sich beeilen means to hurry." },
    ],
  },

  adjectives: {
    topic: "Adjective endings",
    steps: [
      { teach: ["Before a noun, a describing word gets an ending. After <strong>der, die, das</strong> it is <strong>-e</strong>. In the accusative of der words, in the dative and in the plural it is <strong>-en</strong>."], words: [["der alte Hund", "the old dog"], ["die kleine Katze", "the small cat"], ["das neue Haus", "the new house"], ["Ich sehe den alten Hund.", "I see the old dog."], ["die neuen Schuhe", "the new shoes"]] },
      { fill: "Fill the gap: “the old house”", line: "das ___ Haus", options: ["alte", "alt", "altes"], why: "After das: -e." },
      { fill: "Fill the gap: “I see the small dog.”", line: "Ich sehe den ___ Hund.", options: ["kleinen", "kleine", "kleiner"], why: "When der has changed to den, the ending is -en." },
      { ask: "“Der Hund ist alt.” Why does alt have no ending here?", options: ["It comes after ist, not before a noun", "Hund is a short word", "It is a mistake"], why: "Only a describing word directly before a noun gets an ending." },

      { teach: ["<strong>ein</strong> doesn't show if a word is der or das. So the describing word shows it: <strong>-er</strong> for der, <strong>-es</strong> for das, <strong>-e</strong> for die."], words: [["ein alter Hund", "an old dog (der)"], ["eine kleine Katze", "a small cat (die)"], ["ein neues Haus", "a new house (das)"], ["Ich habe einen alten Hund.", "I have an old dog."]] },
      { fill: "Fill the gap: “a new car” (das Auto)", line: "ein ___ Auto", options: ["neues", "neue", "neuer"], why: "das Auto: the s of das moves to the describing word." },
      { fill: "Fill the gap: “a good friend” (der Freund)", line: "ein ___ Freund", options: ["guter", "gutes", "guten"], why: "der Freund: the r of der moves to the describing word." },
      { ask: "Why is it “ein alter Hund” but “der alte Hund”?", options: ["ein doesn't show the gender, so alter does", "ein is plural", "alter means older"], why: "One of the two words has to show the gender. That is the whole secret." },
    ],
  },

  phone: {
    topic: "Phone and doctor",
    steps: [
      { teach: ["Germans often answer the phone with their <strong>last name</strong>. At the end you say <strong>Auf Wiederhören</strong>: until we hear each other again."], words: [["Hier ist Anna Schmidt.", "This is Anna Schmidt."], ["Kann ich mit Herrn Weber sprechen?", "Can I speak to Mr Weber?"], ["Einen Moment, bitte.", "One moment, please."], ["Auf Wiederhören!", "Goodbye (on the phone)"]] },
      { ask: "When do you say “Auf Wiederhören”?", options: ["At the end of a phone call", "At the start of a phone call", "When you leave a shop"], why: "hören is to hear. Face to face it is Auf Wiedersehen: sehen is to see." },
      { ask: "What does “Einen Moment, bitte” ask you to do?", options: ["Wait a moment", "Speak louder", "Call back tomorrow"], why: "You'll hear this in almost every call to an office." },
      { ask: "How do you say who is calling?", options: ["Hier ist Anna.", "Ich bin hier Anna.", "Anna spricht mit."], why: "Hier ist … is “This is …”." },

      { teach: ["At the doctor's, <strong>weh tun</strong> means to hurt, and it takes mir. The emergency number in Germany is <strong>112</strong>."], words: [["Ich bin krank.", "I'm ill."], ["Mein Kopf tut mir weh.", "My head hurts."], ["Ich habe Fieber.", "I have a fever."], ["Ich brauche einen Termin.", "I need an appointment."], ["Gute Besserung!", "Get well soon!"]] },
      { ask: "Your friend is ill. What do you say?", options: ["Gute Besserung!", "Guten Appetit!", "Viel Glück!"], why: "besser is better, so you wish them a good “bettering”." },
      { ask: "What is “ein Termin”?", options: ["an appointment", "the end", "a hospital"], why: "Germans make a Termin for almost everything." },
      { type: "Type the number to call in an emergency in Germany.", answer: "112", why: "112 works for ambulance and fire in the whole EU. The police in Germany also have 110." },
    ],
  },

  tmp: {
    topic: "Time, manner, place",
    steps: [
      { teach: ["When you say a lot at once, the usual order is <strong>when – how – where</strong>. English does it the other way round.", "Ich fahre <strong>morgen</strong> <strong>mit dem Zug</strong> <strong>nach Berlin</strong>."], words: [["Ich fahre morgen mit dem Zug nach Berlin.", "I'm going to Berlin by train tomorrow."], ["Ich gehe heute allein ins Kino.", "I'm going to the cinema alone today."]] },
      { order: "Build it: “I'm going to Berlin by bus today.”", sentence: true, lines: ["Ich", "fahre", "heute", "mit dem Bus", "nach Berlin"], why: "When (heute), how (mit dem Bus), where (nach Berlin)." },
      { ask: "Which order is usual in German?", options: ["when, how, where", "where, how, when", "how, where, when"], why: "Time, manner, place." },
      { ask: "Which sentence sounds right?", options: ["Ich gehe heute ins Kino.", "Ich gehe ins Kino heute.", "Ich heute gehe ins Kino."], why: "Time comes before place, and the verb stays in second place." },
    ],
  },
};
