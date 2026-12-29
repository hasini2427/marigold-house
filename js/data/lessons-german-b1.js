// lessons-german-b1.js
// German, third level: longer sentences, opinions and natural German.
// See lessons-german-a1.js for how these lessons work.

export const GERMAN_B1 = {
  opinions: {
    topic: "Giving your opinion",
    steps: [
      { teach: ["<strong>dass</strong> means that. Like weil, it sends the verb to the end. There is always a comma before it."], words: [["Ich denke, dass du recht hast.", "I think that you're right."], ["Ich finde, dass es zu teuer ist.", "I find that it's too expensive."], ["Meiner Meinung nach …", "In my opinion …"], ["Das stimmt.", "That's true."]] },
      { order: "Finish it: “I think …” (that he is nice)", sentence: true, lines: ["dass", "er", "nett", "ist"], why: "dass sends ist to the end." },
      { ask: "What does “Das stimmt” mean?", options: ["That's true", "That's a voice", "Stop that"], why: "Say “Das stimmt nicht” when you disagree." },
      { ask: "What is the difference between “das” and “dass”?", options: ["dass joins two sentences", "dass is the plural", "There is none"], why: "Test: if you can say “this” or “which” instead, write das. If not, dass." },

      { teach: ["<strong>wenn</strong> means if or whenever. If you start with it, the next part begins with the verb.", "For <strong>one time in the past</strong>, “when” is <strong>als</strong>."], words: [["Wenn es regnet, bleibe ich zu Hause.", "If it rains, I stay at home."], ["Als ich ein Kind war, …", "When I was a child, …"]] },
      { fill: "Fill the gap: “When I was ten, I had a dog.”", line: "___ ich zehn war, hatte ich einen Hund.", options: ["Als", "Wenn", "Wann"], why: "One period in the past: als. wann is only for questions about time." },
      { fill: "Fill the gap: “If I have time, I'll come.”", line: "Wenn ich Zeit habe, ___ ich.", options: ["komme", "ich komme", "kommen"], why: "The wenn part is in first place, so the next word is the verb." },
      { ask: "Which word means “if”?", options: ["wenn", "wann", "wen"], why: "wenn: if. wann: when (in a question). wen: whom." },
    ],
  },

  indirect: {
    topic: "Polite questions",
    steps: [
      { teach: ["A question inside a sentence sounds more polite, and its verb goes to the end. For yes or no questions, use <strong>ob</strong> (whether)."], words: [["Wissen Sie, wo der Bahnhof ist?", "Do you know where the station is?"], ["Ich weiß nicht, ob er kommt.", "I don't know whether he's coming."], ["Können Sie mir sagen, wann der Zug fährt?", "Can you tell me when the train leaves?"]] },
      { order: "Finish it: “Do you know …” (where the hotel is?)", sentence: true, lines: ["wo", "das", "Hotel", "ist"], why: "Inside another sentence, the verb goes to the end." },
      { fill: "Fill the gap: “I don't know whether she has time.”", line: "Ich weiß nicht, ___ sie Zeit hat.", options: ["ob", "wenn", "dass"], why: "Test: if you can say “whether”, it is ob." },
      { ask: "Why do people say “Wissen Sie, wo …” and not just “Wo …”?", options: ["It is more polite", "It is shorter", "It is slang"], why: "Just like “Could you tell me where …” in English." },
    ],
  },

  relative: {
    topic: "The man who …",
    steps: [
      { teach: ["“Who”, “which” and “that” are simply <strong>der, die, das</strong> again. Take the gender from the noun, and send the verb to the end."], words: [["der Mann, der hier wohnt", "the man who lives here"], ["die Frau, die Deutsch lernt", "the woman who is learning German"], ["das Buch, das ich lese", "the book that I'm reading"]] },
      { fill: "Fill the gap: “the cat that is sleeping”", line: "die Katze, ___ schläft", options: ["die", "der", "das"], why: "die Katze, so it is die." },
      { fill: "Fill the gap: “the child that is playing”", line: "das Kind, ___ spielt", options: ["das", "dass", "der"], why: "das Kind, so it is das, with one s." },
      { ask: "Where does the verb go in “das Buch, das ich …”?", options: ["At the end", "In second place", "Before ich"], why: "das Buch, das ich lese." },

      { teach: ["The gender comes from the noun, but the <strong>case</strong> comes from the job inside the small sentence.", "I see the man → <strong>den</strong>. I help the man → <strong>dem</strong>."], words: [["der Mann, den ich sehe", "the man (whom) I see"], ["der Mann, dem ich helfe", "the man (whom) I'm helping"], ["die Freundin, mit der ich wohne", "the friend I live with"]] },
      { fill: "Fill the gap: “the film that I saw” (der Film)", line: "der Film, ___ ich gesehen habe", options: ["den", "der", "dem"], why: "I saw the film: accusative, so den." },
      { fill: "Fill the gap: “the man I live with”", line: "der Mann, mit ___ ich wohne", options: ["dem", "den", "der"], why: "mit takes the dative: dem." },
      { ask: "Can German leave the word out, as in “the film I saw”?", options: ["No, never", "Yes, always", "Only when speaking"], why: "English can drop “that”. German can't." },
    ],
  },

  genitive: {
    topic: "The genitive",
    steps: [
      { teach: ["The fourth case shows <strong>whose</strong> something is. der and das become <strong>des</strong>, and the noun adds <strong>-s</strong> or <strong>-es</strong>. die becomes <strong>der</strong>.", "With names, just add an s, without an apostrophe: <strong>Annas Buch</strong>."], words: [["das Auto des Mannes", "the man's car"], ["das Haus der Frau", "the woman's house"], ["Annas Buch", "Anna's book"], ["das Auto von meinem Bruder", "my brother's car (everyday German)"]] },
      { fill: "Fill the gap: “the child's name” (das Kind)", line: "der Name ___ Kindes", options: ["des", "dem", "das"], why: "das becomes des, and Kind adds -es." },
      { ask: "How do you write “Lena's cat”?", options: ["Lenas Katze", "Lena's Katze", "Katze Lena"], why: "In standard German there is no apostrophe." },
      { ask: "What do people often say instead of the genitive when they talk?", options: ["von + dative", "für + accusative", "nothing at all"], why: "das Auto von meinem Bruder. The genitive is more common in writing." },

      { teach: ["Now you have all four cases. Here they are for one man.", "<strong>Nominative</strong>: who does it. <strong>Accusative</strong>: who or what it is done to. <strong>Dative</strong>: to whom. <strong>Genitive</strong>: whose."], words: [["Der Mann lacht.", "Nominative: the man laughs"], ["Ich sehe den Mann.", "Accusative: I see the man"], ["Ich helfe dem Mann.", "Dative: I help the man"], ["das Haus des Mannes", "Genitive: the man's house"]] },
      { ask: "Which case is “dem Mann”?", options: ["Dative", "Accusative", "Genitive"], why: "dem is always dative." },
      { ask: "“Der Hund sieht den Mann.” Who sees whom?", options: ["The dog sees the man", "The man sees the dog", "They see each other"], why: "der Hund is nominative, so the dog does it." },
      { ask: "And “Den Mann sieht der Hund”?", options: ["The dog sees the man", "The man sees the dog", "It is not correct"], why: "The order changed, but the cases still show who does it. That is what they are for!" },
    ],
  },

  story: {
    topic: "Telling a story",
    steps: [
      { teach: ["In books and news, the past is one word: the <strong>Präteritum</strong>. Regular verbs add <strong>-te</strong>. Irregular verbs change their vowel, like go → went."], words: [["ich machte", "I made / did"], ["er sagte", "he said"], ["sie ging", "she went (gehen)"], ["er kam", "he came (kommen)"], ["es gab", "there was (geben)"]] },
      { ask: "What does “Er kam nach Hause” mean?", options: ["He came home", "He comes home", "He called home"], why: "kommen, kam, gekommen: like come, came, come." },
      { fill: "Fill the gap: “She said nothing.” (sagen)", line: "Sie ___ nichts.", options: ["sagte", "sagt", "gesagt"], why: "A regular verb: sag + te." },
      { ask: "Where will you meet the Präteritum most?", options: ["In stories and news", "In text messages", "In shops"], why: "When talking, people use the Perfekt, except for war, hatte and words like konnte." },

      { teach: ["For something that happened <strong>even earlier</strong>, use <strong>hatte</strong> or <strong>war</strong> + the past form. This is the <strong>Plusquamperfekt</strong>, like “had eaten”."], words: [["Ich hatte schon gegessen.", "I had already eaten."], ["Der Zug war schon abgefahren.", "The train had already left."], ["Nachdem ich gegessen hatte, …", "After I had eaten, …"]] },
      { fill: "Fill the gap: “She had already gone.”", line: "Sie ___ schon gegangen.", options: ["war", "hatte", "ist"], why: "gehen uses sein, so here it is war." },
      { fill: "Fill the gap: “I had forgotten it.”", line: "Ich ___ es vergessen.", options: ["hatte", "war", "wurde"], why: "vergessen uses haben, so here it is hatte." },
      { ask: "“Der Zug war schon abgefahren, als ich kam.” What happened first?", options: ["The train left", "I came", "Both at once"], why: "The Plusquamperfekt marks the earlier event." },
    ],
  },

  future: {
    topic: "Plans and wishes",
    steps: [
      { teach: ["For the future, the present is usually enough: <strong>Ich komme morgen.</strong> For promises and predictions, use <strong>werden</strong> + a verb at the end (Futur I)."], words: [["Ich werde dir helfen.", "I will help you."], ["Es wird regnen.", "It will rain."], ["Wir werden sehen.", "We'll see."]] },
      { fill: "Fill the gap: “I will learn German.”", line: "Ich ___ Deutsch lernen.", options: ["werde", "will", "bin"], why: "Careful: ich will means I want to. The future is ich werde." },
      { ask: "What is the most common way to talk about tomorrow?", options: ["The present, with a time word", "Always werden", "The Präteritum"], why: "Ich komme morgen is perfectly normal." },
      { order: "Build the sentence: “It will be good.”", sentence: true, lines: ["Es", "wird", "gut", "sein"], why: "wird is second, and sein is at the end." },

      { teach: ["For “would”, use <strong>würde</strong> + a verb at the end. Three verbs have their own short form: <strong>wäre</strong>, <strong>hätte</strong> and <strong>könnte</strong>.", "This is the <strong>Konjunktiv II</strong>. It is great for dreams and for being polite."], words: [["Ich würde gern reisen.", "I would like to travel."], ["Ich hätte gern einen Kaffee.", "I'd like a coffee."], ["Könnten Sie mir helfen?", "Could you help me?"], ["Wenn ich reich wäre, …", "If I were rich, …"]] },
      { fill: "Fill the gap: “If I had time, I would come.”", line: "Wenn ich Zeit ___, würde ich kommen.", options: ["hätte", "hatte", "habe"], why: "The two dots make it unreal: hatte is had, hätte is would have." },
      { ask: "Which one is the most polite?", options: ["Könnten Sie mir helfen?", "Helfen Sie mir!", "Du musst mir helfen."], why: "könnten is softer than können, like could and can." },
      { fill: "Fill the gap: “If I were a cat, I would sleep all day.”", line: "Wenn ich eine Katze ___, würde ich den ganzen Tag schlafen.", options: ["wäre", "war", "bin"], why: "war is was, and wäre is were. Biscuit already lives this dream." },
    ],
  },

  linking: {
    topic: "Therefore and although",
    steps: [
      { teach: ["<strong>deshalb</strong> (that's why) and <strong>trotzdem</strong> (anyway) take first place, so the verb comes right after them.", "<strong>obwohl</strong> (although) works like weil: verb at the end."], words: [["Ich bin müde, deshalb gehe ich ins Bett.", "I'm tired, so I'm going to bed."], ["Es regnet. Trotzdem gehe ich raus.", "It's raining. I'm going out anyway."], ["Ich gehe raus, obwohl es regnet.", "I'm going out although it's raining."]] },
      { fill: "Fill the gap: “I'm ill, so I'm staying at home.”", line: "Ich bin krank, ___ bleibe ich zu Hause.", options: ["deshalb", "obwohl", "weil"], why: "The verb comes straight after it, and the meaning is “that's why”." },
      { order: "Finish it: “I'm working …” (although I am tired)", sentence: true, lines: ["obwohl", "ich", "müde", "bin"], why: "obwohl sends bin to the end." },
      { ask: "What does “Trotzdem” mean?", options: ["anyway", "therefore", "because"], why: "Something happens even though you'd expect the opposite." },

      { teach: ["“To do” something is <strong>zu</strong> + verb at the end. “In order to” is <strong>um … zu</strong>. Separable verbs put zu in the middle: auf<strong>zu</strong>stehen."], words: [["Ich habe keine Lust zu lernen.", "I don't feel like studying."], ["Ich lerne, um besser zu werden.", "I study in order to get better."], ["Es ist schwer, früh aufzustehen.", "It's hard to get up early."]] },
      { fill: "Fill the gap: “I save money in order to travel.”", line: "Ich spare Geld, ___ zu reisen.", options: ["um", "für", "ob"], why: "um … zu shows your goal." },
      { ask: "Where does “zu” go with “anrufen”?", options: ["anzurufen", "zu anrufen", "anrufen zu"], why: "Separable verbs keep zu in the middle, in one word." },
      { ask: "After which verb do you NOT use zu?", options: ["können", "versuchen", "vergessen"], why: "Can, must, want and so on take the plain verb: Ich kann schwimmen." },
    ],
  },

  passive: {
    topic: "It is being done",
    steps: [
      { teach: ["When it doesn't matter who does it, use <strong>werden</strong> + past form. This is the <strong>passive</strong>. In the past it is <strong>wurde</strong>.", "You can also use <strong>man</strong> (one, people)."], words: [["Das Haus wird gebaut.", "The house is being built."], ["Das Haus wurde 1900 gebaut.", "The house was built in 1900."], ["Hier spricht man Deutsch.", "German is spoken here."]] },
      { fill: "Fill the gap: “The cake is being baked.”", line: "Der Kuchen ___ gebacken.", options: ["wird", "ist", "hat"], why: "werden + past form: it is happening now." },
      { ask: "“Der Brief wurde geschrieben.” What does it mean?", options: ["The letter was written", "The letter will be written", "He wrote a letter"], why: "wurde is the past of wird." },
      { ask: "What does “man” mean?", options: ["people in general", "a man", "my friend"], why: "der Mann, with nn, is the man. man is everybody and nobody." },
    ],
  },

  withverbs: {
    topic: "Verbs with a partner",
    steps: [
      { teach: ["Many verbs have a fixed partner word, and it is often not the English one. Learn them together."], words: [["warten auf", "to wait for"], ["denken an", "to think of"], ["sich freuen auf", "to look forward to"], ["Angst haben vor", "to be afraid of"], ["träumen von", "to dream of"]] },
      { fill: "Fill the gap: “I'm waiting for the bus.”", line: "Ich warte ___ den Bus.", options: ["auf", "für", "zu"], why: "Not für! warten goes with auf." },
      { fill: "Fill the gap: “I'm thinking of you.”", line: "Ich denke ___ dich.", options: ["an", "von", "auf"], why: "denken an + accusative." },
      { ask: "What does “Ich habe Angst vor Spinnen” mean?", options: ["I'm afraid of spiders", "I hunt spiders", "I'm angry at spiders"], why: "Angst haben vor: to have fear of." },

      { teach: ["For things, the partner word joins with <strong>wo(r)-</strong> in a question and <strong>da(r)-</strong> in an answer."], words: [["Worauf wartest du?", "What are you waiting for?"], ["Ich warte darauf.", "I'm waiting for it."], ["Auf wen wartest du?", "Who are you waiting for? (a person)"]] },
      { ask: "“Worauf wartest du?” What is the question about?", options: ["A thing", "A person", "A time"], why: "For a person you would ask “Auf wen”." },
      { fill: "Fill the gap: “I'm looking forward to it.” (sich freuen auf)", line: "Ich freue mich ___.", options: ["darauf", "damit", "dafür"], why: "da + r + auf. The r only makes it easier to say." },
      { ask: "How do you ask “What are you thinking of?” (denken an)", options: ["Woran denkst du?", "Was denkst du an?", "An was du denkst?"], why: "wo + r + an." },
    ],
  },

  pronouns: {
    topic: "This, someone, nothing",
    steps: [
      { teach: ["<strong>dieser</strong> (this) and <strong>jeder</strong> (every) change just like der, die, das. And here are the “some-” and “no-” words."], words: [["dieser Hund", "this dog"], ["jede Woche", "every week"], ["jemand", "someone"], ["niemand", "nobody"], ["etwas", "something"], ["nichts", "nothing"]] },
      { fill: "Fill the gap: “this house”", line: "___ Haus", options: ["dieses", "dieser", "diese"], why: "das Haus, so it is dieses." },
      { ask: "What is the opposite of “jemand”?", options: ["niemand", "nichts", "nicht"], why: "jemand is someone, and niemand is nobody." },
      { ask: "What is the difference between “nicht” and “nichts”?", options: ["nicht is not, nichts is nothing", "nichts is the plural", "There is none"], why: "Ich weiß nicht: I don't know. Ich weiß nichts: I know nothing." },
    ],
  },

  natural: {
    topic: "Sounding natural",
    steps: [
      { teach: ["These little words fill the gaps while you think. Use them, and you sound less like a textbook.", "Watch out: <strong>also</strong> doesn't mean also! It means “so” or “well”."], words: [["also …", "so … / well …"], ["na ja …", "well … (not so sure)"], ["eigentlich", "actually"], ["genau!", "exactly!"], ["Ach so!", "Oh, I see!"]] },
      { ask: "What does “also” mean in German?", options: ["so / well", "also", "always"], why: "A false friend. “Also, too” is auch." },
      { ask: "You suddenly understand something. What do you say?", options: ["Ach so!", "Na ja.", "Tschüss!"], why: "Ach so! is the sound of the penny dropping." },
      { ask: "A friend says something completely right. What do you say?", options: ["Genau!", "Eigentlich.", "Ach so!"], why: "You will hear genau in every German conversation." },

      { teach: ["Tiny words add a feeling. <strong>doch</strong> says “yes, it is!” to someone who said no. <strong>mal</strong> makes a request softer. <strong>ja</strong> means “as we both know”."], words: [["Doch!", "Yes, I do! / Yes, it is!"], ["Komm mal her.", "Come here a second."], ["Das ist ja toll!", "Wow, that's great!"], ["Mach ich!", "Will do!"]] },
      { ask: "“Du kommst nicht mit?” You ARE coming. What do you answer?", options: ["Doch!", "Ja!", "Nein!"], why: "doch turns a no into a yes. English has no word for it." },
      { ask: "What does “mal” do in “Warte mal”?", options: ["Makes it softer", "Makes it past", "Makes it a question"], why: "Warte! can sound sharp. Warte mal is friendly." },
      { ask: "What does “Mach ich!” mean?", options: ["Will do!", "Make me!", "Stop it!"], why: "Short for “Das mache ich”." },

      { teach: ["In messages, people shorten a lot. These are the ones you will see most."], words: [["z. B. (zum Beispiel)", "for example"], ["LG (Liebe Grüße)", "love / kind regards"], ["usw. (und so weiter)", "and so on"], ["vllt (vielleicht)", "maybe"], ["Hab dich lieb", "Love you (friends and family)"]] },
      { ask: "A message ends with “LG Anna”. What does LG mean?", options: ["Liebe Grüße", "Langes Gespräch", "Lustig, gell?"], why: "A friendly ending, like “best wishes”." },
      { ask: "What is “z. B.” in English?", options: ["e.g.", "etc.", "P.S."], why: "zum Beispiel: for example." },
      { ask: "Your cousin writes “Ich komme vllt später.” Is it certain?", options: ["No, maybe", "Yes, certainly", "They are not coming"], why: "vllt is short for vielleicht: maybe." },

      { teach: ["Start with <strong>Sie</strong> for adults you don't know, at work and in offices. Students say <strong>du</strong> to each other. Wait until the older person offers you the du."], words: [["Wollen wir uns duzen?", "Shall we say du?"], ["Herr Weber, haben Sie Zeit?", "Mr Weber, do you have time?"], ["Hey, hast du Zeit?", "Hey, do you have time?"]] },
      { ask: "You meet a student at your university. What do you say?", options: ["du", "Sie", "Herr or Frau"], why: "Students use du with each other, even when they've never met." },
      { ask: "Who usually offers the du?", options: ["The older person or the boss", "The younger person", "Nobody ever does"], why: "It is a small ceremony, and you can answer: Gern!" },
      { ask: "What does “duzen” mean?", options: ["to say du to someone", "to do something", "a dozen"], why: "And to say Sie is siezen." },
    ],
  },

  work: {
    topic: "Job interviews",
    steps: [
      { teach: ["Some sentences for an interview or an internship. Say them slowly and clearly."], words: [["Ich bewerbe mich um ein Praktikum.", "I'm applying for an internship."], ["Ich habe Erfahrung mit Python.", "I have experience with Python."], ["Meine Stärken sind …", "My strengths are …"], ["der Lebenslauf", "the CV"], ["Vielen Dank für das Gespräch.", "Thank you for the conversation."]] },
      { ask: "What is “ein Praktikum”?", options: ["an internship", "a practice test", "a practical joke"], why: "You will need this word in Germany!" },
      { ask: "The company asks for your “Lebenslauf”. What do you send?", options: ["Your CV", "Your passport", "A life story book"], why: "Leben is life and Lauf is run: the course of your life." },
      { fill: "Fill the gap: “I have experience with JavaScript.”", line: "Ich habe ___ mit JavaScript.", options: ["Erfahrung", "Angst", "Termin"], why: "die Erfahrung is experience. Angst is fear!" },
    ],
  },
};
