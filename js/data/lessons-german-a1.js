// lessons-german-a1.js
// German for complete beginners. See learning.js for how a lesson works.
//
// Four things are only used here:
//   words      a list of [German, English]. Tap one to hear it.
//   line       a sentence to look at, with ___ for a gap
//   accept     other typed answers that are also right
//   sentence   true when an "order" question is about words, not lines of code

export const GERMAN_A1 = {
  hello: {
    topic: "Saying hello",
    steps: [
      { teach: ["Let's start with hello and goodbye. Tap a word to hear it, then say it out loud."], words: [["Hallo", "Hello"], ["Guten Morgen", "Good morning"], ["Guten Tag", "Good day (polite hello)"], ["Tschüss", "Bye"]] },
      { ask: "How do you say “Good morning”?", options: ["Guten Morgen", "Guten Tag", "Tschüss"], why: "Guten means good, and Morgen means morning." },
      { ask: "You are leaving a friend's house. What do you say?", options: ["Tschüss", "Hallo", "Guten Tag"], why: "Tschüss is the friendly way to say bye." },
      { type: "Type the German word for “Hello”.", answer: "Hallo", why: "Just like English, but with an a: Hallo." },

      { teach: ["These five small words make you polite straight away. <strong>Bitte</strong> is useful: it means both “please” and “you're welcome”."], words: [["ja", "yes"], ["nein", "no"], ["bitte", "please / you're welcome"], ["danke", "thank you"], ["Entschuldigung", "excuse me / sorry"]] },
      { ask: "Someone says “Danke!” to you. What do you answer?", options: ["Bitte!", "Nein!", "Entschuldigung!"], why: "After danke, bitte means “you're welcome”." },
      { ask: "You bump into someone on the bus. What do you say?", options: ["Entschuldigung!", "Guten Morgen!", "Bitte!"], why: "Entschuldigung means both sorry and excuse me." },
      { type: "Type the German word for “thank you”.", answer: "danke", why: "Danke. For “thanks a lot”, say vielen Dank." },
    ],
  },

  sounds: {
    topic: "How German sounds",
    steps: [
      { teach: ["German has four extra letters: <strong>ä</strong>, <strong>ö</strong>, <strong>ü</strong> and <strong>ß</strong>. The ß is simply a sharp “ss”.", "No German keyboard? Write <strong>ae</strong>, <strong>oe</strong>, <strong>ue</strong> and <strong>ss</strong>. This game accepts them too."], words: [["der Käse", "the cheese (ä)"], ["schön", "beautiful (ö)"], ["die Tür", "the door (ü)"], ["die Straße", "the street (ß)"]] },
      { ask: "How does the letter ß sound?", options: ["Like a sharp ss", "Like a b", "Like a z"], why: "It looks like a B, but it is an s sound: Straße." },
      { ask: "You have no ü on your keyboard. How can you write Tür?", options: ["Tuer", "Tur", "Tiur"], why: "ü becomes ue. Without it, the word would sound different." },
      { type: "Type the German word for “beautiful”. (You can write oe for ö.)", answer: "schön", why: "schön, with a long ö." },

      { teach: ["Some letters sound different from English. The good news is that they nearly always follow the rules:", "<strong>w</strong> sounds like v. <strong>ei</strong> sounds like “eye”. <strong>ie</strong> sounds like “ee”. <strong>sch</strong> sounds like “sh”."], words: [["das Wasser", "the water (w)"], ["mein", "my (ei)"], ["die Liebe", "love (ie)"], ["die Schule", "the school (sch)"]] },
      { ask: "How does the W in Wasser sound?", options: ["Like an English v", "Like an English w", "It is silent"], why: "Wasser sounds like “vasser”." },
      { ask: "Which word has the “eye” sound?", options: ["mein", "Liebe", "Schule"], why: "ei says “eye”, and ie says “ee”. Trick: say the English name of the second letter." },
      { ask: "What does “die Schule” mean?", options: ["the school", "the shoe", "the shop"], why: "sch sounds like sh: “shoo-luh”." },

      { teach: ["<strong>ch</strong> has two sounds. After a, o, u it comes from the throat: <strong>Buch</strong>. After e, i it is a soft hiss: <strong>ich</strong>.", "At the start of a word, <strong>sp</strong> sounds like “shp” and <strong>st</strong> like “sht”."], words: [["das Buch", "the book (throat ch)"], ["das Licht", "the light (soft ch)"], ["der Sport", "sport (shp)"], ["die Stadt", "the city (sht)"]] },
      { ask: "How does “Stadt” start?", options: ["Like sht", "Like st", "Like ts"], why: "Stadt sounds like “shtat”." },
      { ask: "Which word has the ch from the throat?", options: ["Buch", "Licht", "ich"], why: "After a, o and u, the ch is made in the throat." },
      { ask: "How does “Sport” sound in German?", options: ["shport", "sport", "zport"], why: "sp at the start of a word sounds like shp." },

      { teach: ["<strong>eu</strong> and <strong>äu</strong> both sound like “oy”.", "A vowel is short before two consonants (<strong>Bett</strong>) and long before an h or when it is doubled (<strong>Tee</strong>). Most words are stressed at the start, but not after be-, ge- or ver-: ver<strong>ste</strong>hen."], words: [["neun", "nine (oy)"], ["die Häuser", "the houses (oy)"], ["das Bett", "the bed (short e)"], ["der Tee", "the tea (long e)"], ["verstehen", "to understand (ver-STEH-en)"]] },
      { ask: "How does “eu” sound in neun?", options: ["Like oy in boy", "Like you", "Like ee"], why: "neun sounds like “noyn”." },
      { ask: "Which word has a long vowel?", options: ["Tee", "Bett", "Wasser"], why: "A doubled vowel is long. Two consonants make the vowel before them short." },
      { ask: "Which part of “verstehen” is the loudest?", options: ["steh", "ver", "en"], why: "ver- is never stressed: ver-STEH-en." },
    ],
  },

  me: {
    topic: "Talking about yourself",
    steps: [
      { teach: ["To say your name, use <strong>Ich heiße …</strong> It means “I am called …”.", "<strong>Ich</strong> means I. It only gets a capital letter at the start of a sentence."], words: [["Ich heiße Anna.", "My name is Anna."], ["Wie heißt du?", "What's your name?"], ["Freut mich!", "Nice to meet you!"]] },
      { fill: "Fill the gap: “My name is Max.”", line: "Ich ___ Max.", options: ["heiße", "heißt", "danke"], why: "With ich the verb ends in e: ich heiße." },
      { ask: "What does “Wie heißt du?” mean?", options: ["What's your name?", "How are you?", "Where do you live?"], why: "Word for word it is “How are you called?”" },
      { order: "Build the sentence: “My name is Lena.”", sentence: true, lines: ["Ich", "heiße", "Lena"], why: "Ich heiße Lena. The order is the same as “I am called Lena”." },

      { teach: ["These are the people in a sentence. German has two words for “you”: <strong>du</strong> for friends and family, and <strong>Sie</strong> for adults you don't know."], words: [["ich", "I"], ["du", "you (a friend)"], ["er / sie / es", "he / she / it"], ["wir", "we"], ["Sie", "you (polite)"]] },
      { ask: "You ask a stranger for help. Which “you” do you use?", options: ["Sie", "du", "wir"], why: "Sie with a capital S is the polite you." },
      { ask: "What does “wir” mean?", options: ["we", "he", "who"], why: "Wir sounds like “veer” and means we." },
      { type: "Type the German word for “I”.", answer: "ich", why: "ich. The ch is a soft hiss, like a cat." },

      { teach: ["<strong>sein</strong> means “to be”. It is the most useful verb, and it is irregular in English too: I am, you are, he is."], words: [["ich bin", "I am"], ["du bist", "you are"], ["er ist", "he is"], ["wir sind", "we are"], ["Sie sind", "you are (polite)"]] },
      { fill: "Fill the gap: “I am tired.”", line: "Ich ___ müde.", options: ["bin", "bist", "ist"], why: "ich bin, du bist, er ist." },
      { fill: "Fill the gap: “We are here.”", line: "Wir ___ hier.", options: ["sind", "bin", "ist"], why: "wir sind means we are." },
      { type: "Type the missing word: “Du ___ nett.” (You are nice.)", answer: "bist", why: "du bist means you are." },
    ],
  },

  feelings: {
    topic: "How are you?",
    steps: [
      { teach: ["Ask a friend <strong>Wie geht's?</strong> Ask a stranger <strong>Wie geht es Ihnen?</strong>", "<strong>Und dir?</strong> sends the question back to a friend."], words: [["Wie geht's?", "How are you?"], ["Gut, danke.", "Good, thanks."], ["Nicht so gut.", "Not so good."], ["Und dir?", "And you?"]] },
      { ask: "What does “Wie geht's?” mean?", options: ["How are you?", "Who is that?", "Where are you going?"], why: "Word for word it is “How goes it?”" },
      { ask: "You feel great. What do you answer?", options: ["Gut, danke.", "Nicht so gut.", "Tschüss."], why: "Gut means good." },
      { type: "Type the German word for “good”.", answer: "gut", why: "gut sounds like “goot”." },
    ],
  },

  numbers: {
    topic: "Numbers",
    steps: [
      { teach: ["Count on your fingers and say them out loud."], words: [["eins", "1"], ["zwei", "2"], ["drei", "3"], ["vier", "4"], ["fünf", "5"], ["sechs", "6"]] },
      { ask: "Which number is “vier”?", options: ["4", "5", "14"], why: "The v sounds like f: “feer”." },
      { ask: "What is zwei + drei?", options: ["fünf", "vier", "sechs"], why: "2 + 3 = 5, and 5 is fünf." },
      { type: "Type the number 3 in German.", answer: "drei", why: "drei rhymes with “dry”." },

      { teach: ["Six more, and you can count to twelve. After that comes a pattern: number + <strong>zehn</strong>. So 13 is <strong>dreizehn</strong> and 14 is <strong>vierzehn</strong>.", "Two get shorter: 16 is <strong>sechzehn</strong> and 17 is <strong>siebzehn</strong>."], words: [["sieben", "7"], ["acht", "8"], ["neun", "9"], ["zehn", "10"], ["elf", "11"], ["zwölf", "12"]] },
      { ask: "Which number is “neunzehn”?", options: ["19", "9", "90"], why: "neun (9) + zehn (10) = 19." },
      { ask: "How do you say 12?", options: ["zwölf", "elf", "zweizehn"], why: "11 and 12 have their own words, just like eleven and twelve." },
      { type: "Type the number 8 in German.", answer: "acht", why: "acht looks a bit like eight." },

      { teach: ["German says big numbers <strong>backwards</strong>. 21 is “one and twenty”, all in one word: <strong>einundzwanzig</strong>.", "It feels odd at first. English did the same in old songs: “four and twenty blackbirds”."], words: [["zwanzig", "20"], ["dreißig", "30"], ["vierzig", "40"], ["fünfundzwanzig", "25 (five and twenty)"], ["hundert", "100"], ["tausend", "1,000"]] },
      { ask: "Which number is “zweiunddreißig”?", options: ["32", "23", "230"], why: "Zwei und dreißig: two and thirty, so 32." },
      { ask: "How do you say 45?", options: ["fünfundvierzig", "vierundfünfzig", "vierzigfünf"], why: "Five first, then forty: fünf-und-vierzig." },
      { type: "Type the number 100 in German.", answer: "hundert", why: "hundert is close to hundred." },
    ],
  },

  articles: {
    topic: "Der, die, das",
    steps: [
      { teach: ["English has one word for “the”. German has three: <strong>der</strong>, <strong>die</strong> and <strong>das</strong>. Every noun belongs to one of them.", "You often can't guess which. So learn the word and its article together, like one long word."], words: [["der Hund", "the dog"], ["die Katze", "the cat"], ["das Haus", "the house"], ["das Sofa", "the sofa"]] },
      { ask: "How do you say “the cat”?", options: ["die Katze", "der Katze", "das Katze"], why: "Katze is a die word. Biscuit agrees." },
      { fill: "Fill the gap: “The house is big.”", line: "___ Haus ist groß.", options: ["Das", "Der", "Die"], why: "It is das Haus." },
      { ask: "What is the best way to learn a new German noun?", options: ["Together with der, die or das", "Without its article", "Only by its first letter"], why: "Learn “der Hund”, not only “Hund”." },

      { teach: ["You can spot a noun easily, because <strong>every noun starts with a capital letter</strong>, even in the middle of a sentence.", "Here are some things from Marigold House."], words: [["der Tisch", "the table"], ["die Lampe", "the lamp"], ["das Bett", "the bed"], ["das Fenster", "the window"]] },
      { ask: "Which sentence is written correctly?", options: ["Der Tisch ist neu.", "Der tisch ist neu.", "Der tisch ist Neu."], why: "Tisch is a noun, so it needs a capital. Neu (new) describes it, so it doesn't." },
      { ask: "What does “das Fenster” mean?", options: ["the window", "the lamp", "the wall"], why: "das Fenster is the window." },
      { type: "Type the missing word: “___ Lampe ist schön.” (The lamp is beautiful.)", answer: "die", why: "die Lampe. Most nouns that end in -e are die words." },

      { teach: ["“A” or “an” is <strong>ein</strong> for der and das words, and <strong>eine</strong> for die words."], words: [["ein Hund", "a dog"], ["eine Katze", "a cat"], ["ein Haus", "a house"], ["eine Tür", "a door"]] },
      { fill: "Fill the gap: “That is a cat.”", line: "Das ist ___ Katze.", options: ["eine", "ein", "der"], why: "die Katze becomes eine Katze." },
      { fill: "Fill the gap: “That is a bed.”", line: "Das ist ___ Bett.", options: ["ein", "eine", "die"], why: "das Bett becomes ein Bett." },
      { order: "Build the sentence: “That is a dog.”", sentence: true, lines: ["Das", "ist", "ein", "Hund"], why: "Das ist … is how you point at something: That is …" },

      { teach: ["For more than one, “the” is always <strong>die</strong>. That's the easy part.", "The ending of the noun changes in different ways, so learn it as you go."], words: [["die Hunde", "the dogs"], ["die Katzen", "the cats"], ["die Häuser", "the houses"], ["die Sofas", "the sofas"]] },
      { ask: "How do you say “the dogs”?", options: ["die Hunde", "der Hunde", "das Hund"], why: "With more than one, it is always die." },
      { ask: "What does “die Häuser” mean?", options: ["the houses", "the house", "the hours"], why: "One Haus, two Häuser." },
      { fill: "Fill the gap: “two cats”", line: "zwei ___", options: ["Katzen", "Katze", "Katzes"], why: "Many words that end in -e just add an n." },
    ],
  },

  verbs: {
    topic: "Doing things",
    steps: [
      { teach: ["Verbs in the dictionary end in <strong>-en</strong>. Take that off and add a new ending for each person:", "ich <strong>-e</strong>, du <strong>-st</strong>, er / sie <strong>-t</strong>, wir <strong>-en</strong>."], words: [["ich lerne", "I learn"], ["du lernst", "you learn"], ["sie lernt", "she learns"], ["wir lernen", "we learn"]] },
      { fill: "Fill the gap: “I'm learning German.”", line: "Ich ___ Deutsch.", options: ["lerne", "lernst", "lernt"], why: "ich ends in -e. German has no “-ing” form: ich lerne means both “I learn” and “I'm learning”." },
      { fill: "Fill the gap: “You play well.”", line: "Du ___ gut.", options: ["spielst", "spiele", "spielen"], why: "spielen means to play, and du ends in -st." },
      { type: "“wohnen” means to live somewhere. Type the missing word: “Ich ___ in Berlin.”", answer: "wohne", why: "wohnen without -en is wohn, plus -e for ich: wohne." },

      { teach: ["Now you can say where you are from and where you live.", "<strong>aus</strong> means from, and <strong>in</strong> means in."], words: [["Ich komme aus Indien.", "I come from India."], ["Ich wohne in Berlin.", "I live in Berlin."], ["Woher kommst du?", "Where are you from?"], ["Ich spreche Englisch.", "I speak English."]] },
      { ask: "What does “Ich komme aus Indien” mean?", options: ["I come from India", "I'm going to India", "I live in India"], why: "aus means from (or out of)." },
      { ask: "Someone asks “Woher kommst du?” What do they want to know?", options: ["Where you are from", "How old you are", "When you are coming"], why: "woher means “where from”." },
      { order: "Build the sentence: “I live in Berlin.”", sentence: true, lines: ["Ich", "wohne", "in", "Berlin"], why: "Ich wohne in Berlin. The order is the same as in English." },

      { teach: ["<strong>haben</strong> means “to have”. Watch out: the b disappears for du and er.", "German also uses it where English says “am”. <strong>Ich habe Hunger</strong> means “I have hunger”."], words: [["ich habe", "I have"], ["du hast", "you have"], ["er hat", "he has"], ["Ich habe Hunger.", "I'm hungry."], ["Ich habe Durst.", "I'm thirsty."]] },
      { fill: "Fill the gap: “He has a cat.”", line: "Er ___ eine Katze.", options: ["hat", "habe", "ist"], why: "er hat means he has." },
      { ask: "How do you say “I'm hungry”?", options: ["Ich habe Hunger.", "Ich bin Hunger.", "Ich hat Hunger."], why: "In German you have hunger." },
      { type: "Type the missing word: “Du ___ ein Haus.” (You have a house.)", answer: "hast", why: "du hast means you have." },
    ],
  },

  questions: {
    topic: "Asking questions",
    steps: [
      { teach: ["Most question words start with <strong>w</strong>. Be careful: <strong>wer</strong> means who, and <strong>wo</strong> means where!"], words: [["was", "what"], ["wer", "who"], ["wo", "where"], ["wann", "when"], ["warum", "why"], ["wie", "how"]] },
      { ask: "What does “wer” mean?", options: ["who", "where", "when"], why: "It looks like where, but it means who." },
      { fill: "Fill the gap: “Where is the cat?”", line: "___ ist die Katze?", options: ["Wo", "Wer", "Was"], why: "wo means where." },
      { type: "Type the German word for “what”.", answer: "was", why: "was sounds like “vass”." },

      { teach: ["For a yes or no question, just put the <strong>verb first</strong>. You don't need a word like “do”.", "Du lernst Deutsch. → <strong>Lernst du</strong> Deutsch?"], words: [["Lernst du Deutsch?", "Are you learning German?"], ["Hast du Zeit?", "Do you have time?"], ["Sprechen Sie Englisch?", "Do you speak English? (polite)"]] },
      { ask: "How do you ask “Do you have a cat?”", options: ["Hast du eine Katze?", "Du hast eine Katze?", "Tust du haben eine Katze?"], why: "The verb goes first: Hast du …?" },
      { order: "Build the question: “Do you live here?”", sentence: true, lines: ["Wohnst", "du", "hier"], why: "Verb first, then the person: Wohnst du hier?" },
      { ask: "What does “Sprechen Sie Englisch?” mean?", options: ["Do you speak English?", "Are you English?", "Can I speak English?"], why: "A very useful question on a trip. Sie is the polite you." },
    ],
  },

  not: {
    topic: "Saying no",
    steps: [
      { teach: ["<strong>nicht</strong> means not. In simple sentences it comes after the verb, or at the end."], words: [["Ich bin nicht müde.", "I'm not tired."], ["Das ist nicht gut.", "That's not good."], ["Ich verstehe nicht.", "I don't understand."], ["Ich weiß nicht.", "I don't know."]] },
      { order: "Build the sentence: “I'm not tired.”", sentence: true, lines: ["Ich", "bin", "nicht", "müde"], why: "nicht goes just before the thing you are not." },
      { ask: "Someone speaks too fast. What do you say?", options: ["Ich verstehe nicht.", "Ich bin nicht müde.", "Das ist gut."], why: "verstehen means to understand." },
      { type: "Type the German word for “not”.", answer: "nicht", why: "nicht has the same soft ch as ich." },

      { teach: ["Before a noun, “no” or “not a” is <strong>kein</strong>. It is simply a k in front of ein, and it changes the same way.", "ein Problem → <strong>kein</strong> Problem. eine Katze → <strong>keine</strong> Katze."], words: [["Kein Problem!", "No problem!"], ["Ich habe keine Zeit.", "I have no time."], ["Das ist keine Katze.", "That is not a cat."]] },
      { fill: "Fill the gap: “I have no time.” (die Zeit)", line: "Ich habe ___ Zeit.", options: ["keine", "nicht", "kein"], why: "Zeit is a die word, so it is keine." },
      { ask: "What does “Kein Problem!” mean?", options: ["No problem!", "A small problem!", "What's the problem?"], why: "kein means no or not a." },
      { ask: "Which word goes before a noun?", options: ["kein", "nicht", "nein"], why: "kein + noun. nein is only the answer “no”." },
    ],
  },

  cafe: {
    topic: "At the café",
    steps: [
      { teach: ["Let's order something! <strong>Ich möchte …</strong> means “I would like …”. Add <strong>bitte</strong> and you're ready."], words: [["der Kaffee", "the coffee"], ["der Tee", "the tea"], ["das Brot", "the bread"], ["der Kuchen", "the cake"], ["Ich möchte Tee, bitte.", "I'd like tea, please."]] },
      { ask: "What does “Ich möchte Kaffee, bitte” mean?", options: ["I'd like coffee, please", "I have coffee, thanks", "I don't like coffee"], why: "möchte is the polite way to ask for something." },
      { order: "Build the sentence: “I would like bread, please.”", sentence: true, lines: ["Ich", "möchte", "Brot", "bitte"], why: "Ich möchte Brot, bitte." },
      { type: "Type the German word for “tea”. (Only the word, without der.)", answer: "Tee", why: "der Tee. A double e is long: “tay”." },

      { teach: ["One thing changes. When you <strong>have</strong>, <strong>want</strong> or <strong>see</strong> a der word, <strong>der becomes den</strong> and <strong>ein becomes einen</strong>.", "Words with die and das stay the same. This is called the <strong>accusative</strong>."], words: [["Ich möchte einen Kaffee.", "I'd like a coffee."], ["Ich sehe den Hund.", "I see the dog."], ["Ich möchte eine Suppe.", "I'd like a soup."], ["Ich möchte ein Eis.", "I'd like an ice cream."]] },
      { fill: "Fill the gap: “I'd like a coffee.” (der Kaffee)", line: "Ich möchte ___ Kaffee.", options: ["einen", "ein", "eine"], why: "Kaffee is a der word, so ein becomes einen." },
      { fill: "Fill the gap: “I see the cat.” (die Katze)", line: "Ich sehe ___ Katze.", options: ["die", "den", "der"], why: "Only der words change. die stays die." },
      { ask: "Which words change in the accusative?", options: ["der words", "die words", "das words"], why: "der becomes den. That's the only change to remember for now." },

      { teach: ["When you have finished, ask to pay. In Germany it is worth carrying some cash, because a few places don't take cards."], words: [["Zahlen, bitte!", "The bill, please!"], ["Was kostet das?", "What does that cost?"], ["Das kostet drei Euro.", "That costs three euros."], ["Lecker!", "Delicious!"]] },
      { ask: "You want to pay. What do you say?", options: ["Zahlen, bitte!", "Lecker!", "Wie geht's?"], why: "zahlen means to pay." },
      { ask: "“Das kostet zwölf Euro.” How much is it?", options: ["12 euros", "2 euros", "20 euros"], why: "zwölf is 12, and zwanzig is 20." },
      { ask: "What does “Was kostet das?” mean?", options: ["What does that cost?", "What is that?", "Where is the shop?"], why: "kosten means to cost." },
    ],
  },

  family: {
    topic: "Family and friends",
    steps: [
      { teach: ["Many family words look like English. The article matches the person: der for men, die for women."], words: [["die Mutter", "the mother"], ["der Vater", "the father"], ["die Schwester", "the sister"], ["der Bruder", "the brother"], ["der Freund / die Freundin", "the friend"]] },
      { ask: "Who is “die Schwester”?", options: ["the sister", "the mother", "the brother"], why: "Schwester sounds a bit like sister." },
      { ask: "Your friend is a girl. Which word do you use?", options: ["die Freundin", "der Freund", "das Freund"], why: "Adding -in makes the female form of many words." },
      { type: "Type the German word for “mother”. (Only the word, without die.)", answer: "Mutter", why: "die Mutter." },

      { teach: ["“My” and “your” work like ein: no ending for der and das words, and an <strong>-e</strong> for die words."], words: [["mein Bruder", "my brother"], ["meine Mutter", "my mother"], ["dein Haus", "your house"], ["deine Katze", "your cat"]] },
      { fill: "Fill the gap: “My sister is nice.”", line: "___ Schwester ist nett.", options: ["Meine", "Mein", "Ich"], why: "die Schwester, so it is meine." },
      { fill: "Fill the gap: “That is my dog.”", line: "Das ist ___ Hund.", options: ["mein", "meine", "bin"], why: "der Hund, so it is mein without an e." },
      { ask: "What does “deine Katze” mean?", options: ["your cat", "my cat", "a cat"], why: "mein is my, and dein is your." },
    ],
  },

  describe: {
    topic: "Describing things",
    steps: [
      { teach: ["After <strong>ist</strong>, a describing word never changes. So this is an easy way to talk about anything."], words: [["groß", "big"], ["klein", "small"], ["neu", "new"], ["alt", "old"], ["Das Haus ist alt.", "The house is old."]] },
      { ask: "What is the opposite of “groß”?", options: ["klein", "alt", "neu"], why: "groß is big, and klein is small." },
      { order: "Build the sentence: “The cat is small.”", sentence: true, lines: ["Die", "Katze", "ist", "klein"], why: "Die Katze ist klein." },
      { type: "Type the German word for “old”.", answer: "alt", why: "alt, like old with a t." },

      { teach: ["Colours work the same way. Look around your room and name some."], words: [["rot", "red"], ["blau", "blue"], ["grün", "green"], ["gelb", "yellow"], ["schwarz", "black"], ["weiß", "white"]] },
      { ask: "What colour is “gelb”?", options: ["yellow", "gold", "green"], why: "A marigold can be gelb." },
      { ask: "What does “Das Sofa ist grün” mean?", options: ["The sofa is green", "The sofa is grey", "The sofa is big"], why: "grün is green. Grey is grau." },
      { type: "Type the German word for “blue”.", answer: "blau", why: "blau rhymes with “now”." },
    ],
  },

  time: {
    topic: "Days and time",
    steps: [
      { teach: ["The week starts on Monday in Germany. Nearly every day ends in <strong>-tag</strong>, which means day.", "Use <strong>am</strong> for “on”: <strong>am Montag</strong> is on Monday."], words: [["Montag", "Monday"], ["Dienstag", "Tuesday"], ["Mittwoch", "Wednesday (mid-week)"], ["Donnerstag", "Thursday"], ["Freitag", "Friday"], ["Samstag", "Saturday"], ["Sonntag", "Sunday"]] },
      { ask: "Which day is “Mittwoch”?", options: ["Wednesday", "Monday", "Thursday"], why: "Mitte is middle and Woche is week: the middle of the week." },
      { ask: "Which day comes after Freitag?", options: ["Samstag", "Donnerstag", "Montag"], why: "Freitag is Friday, and Samstag is Saturday." },
      { fill: "Fill the gap: “on Sunday”", line: "___ Sonntag", options: ["am", "in", "um"], why: "am goes with days, and um goes with clock times." },

      { teach: ["Use <strong>um</strong> for clock times, and <strong>Uhr</strong> for o'clock.", "Careful! <strong>halb acht</strong> is 7:30, not 8:30. It means “halfway to eight”."], words: [["Wie spät ist es?", "What time is it?"], ["um drei Uhr", "at three o'clock"], ["halb acht", "half past seven (7:30)"], ["heute", "today"], ["morgen", "tomorrow"]] },
      { ask: "Your class starts at “halb neun”. What time is that?", options: ["8:30", "9:30", "9:00"], why: "Halfway to nine is 8:30." },
      { ask: "What does “heute” mean?", options: ["today", "tomorrow", "yesterday"], why: "heute is today, and morgen is tomorrow." },
      { fill: "Fill the gap: “I'm coming at five o'clock.”", line: "Ich komme ___ fünf Uhr.", options: ["um", "am", "aus"], why: "um goes with clock times." },
    ],
  },

  order: {
    topic: "Word order",
    steps: [
      { teach: ["Here is the golden rule: in a normal sentence, the <strong>verb is always in second place</strong>.", "If you start with “today”, the person moves behind the verb."], words: [["Ich lerne heute Deutsch.", "I'm learning German today."], ["Heute lerne ich Deutsch.", "Today I'm learning German."]] },
      { ask: "Which sentence is correct?", options: ["Heute lerne ich Deutsch.", "Heute ich lerne Deutsch.", "Heute Deutsch ich lerne."], why: "Heute is first, so the verb lerne must be second." },
      { order: "Build the sentence: “Tomorrow I am coming.” Start with “Morgen”.", sentence: true, lines: ["Morgen", "komme", "ich"], why: "Morgen is first, the verb is second, and then comes ich." },
      { ask: "Where does the verb go in a normal sentence?", options: ["In second place", "In first place", "Always after ich"], why: "Second place. In yes or no questions it comes first." },

      { teach: ["Words like <strong>can</strong> and <strong>must</strong> take second place, and the other verb goes to the <strong>very end</strong>, in its -en form."], words: [["Ich kann schwimmen.", "I can swim."], ["Ich kann gut Deutsch sprechen.", "I can speak German well."], ["Ich muss heute arbeiten.", "I have to work today."]] },
      { fill: "Fill the gap: “I can play today.”", line: "Ich kann heute ___.", options: ["spielen", "spiele", "spielst"], why: "After kann, the second verb is at the end and keeps its -en." },
      { order: "Build the sentence: “I can speak German.”", sentence: true, lines: ["Ich", "kann", "Deutsch", "sprechen"], why: "kann is second, and sprechen waits until the end." },
      { ask: "What does “Ich muss arbeiten” mean?", options: ["I have to work", "I can work", "I like working"], why: "muss sounds like must." },
    ],
  },

  travel: {
    topic: "Finding your way",
    steps: [
      { teach: ["Start with <strong>Entschuldigung</strong>, and then ask <strong>Wo ist …?</strong>"], words: [["der Bahnhof", "the train station"], ["die Toilette", "the toilet"], ["links", "left"], ["rechts", "right"], ["geradeaus", "straight ahead"]] },
      { ask: "How do you ask for the train station?", options: ["Wo ist der Bahnhof?", "Wer ist der Bahnhof?", "Wann ist der Bahnhof?"], why: "wo means where." },
      { ask: "Someone says “links”. Which way do you go?", options: ["Left", "Right", "Straight ahead"], why: "links is left, and rechts is right." },
      { order: "Build the question: “Where is the toilet?”", sentence: true, lines: ["Wo", "ist", "die", "Toilette"], why: "Wo ist die Toilette?" },

      { teach: ["These four sentences will save you when you get stuck. Learn them by heart."], words: [["Können Sie mir helfen?", "Can you help me?"], ["Noch einmal, bitte.", "Once more, please."], ["Langsam, bitte.", "Slowly, please."], ["Ich spreche nur ein bisschen Deutsch.", "I only speak a little German."]] },
      { ask: "You want someone to repeat what they said. What do you say?", options: ["Noch einmal, bitte.", "Zahlen, bitte.", "Kein Problem."], why: "noch einmal means once more." },
      { ask: "What does “Können Sie mir helfen?” mean?", options: ["Can you help me?", "Can I help you?", "Do you know me?"], why: "helfen means to help." },
      { fill: "Fill the gap: “I speak a little German.”", line: "Ich spreche ein ___ Deutsch.", options: ["bisschen", "nicht", "langsam"], why: "ein bisschen means a little bit." },
    ],
  },

  past: {
    topic: "Yesterday",
    steps: [
      { teach: ["For “was” and “had”, you need just two small words: <strong>war</strong> and <strong>hatte</strong>."], words: [["gestern", "yesterday"], ["Ich war müde.", "I was tired."], ["Es war schön.", "It was nice."], ["Ich hatte Hunger.", "I was hungry."]] },
      { fill: "Fill the gap: “Yesterday I was at home.”", line: "Gestern ___ ich zu Hause.", options: ["war", "bin", "hatte"], why: "war means was. It is in second place, as always." },
      { ask: "What does “gestern” mean?", options: ["yesterday", "today", "guest"], why: "gestern, heute, morgen: yesterday, today, tomorrow." },
      { ask: "What does “Es war schön” mean?", options: ["It was nice", "It is nice", "Where is it nice?"], why: "war has nothing to do with war or where. It means was." },

      { teach: ["To say what you did, use <strong>haben</strong> and put the past form at the end. Many verbs make it with <strong>ge- … -t</strong>.", "spielen → <strong>gespielt</strong>. lernen → <strong>gelernt</strong>."], words: [["Ich habe gelernt.", "I learned / I have learned."], ["Wir haben gespielt.", "We played."], ["Ich habe Deutsch gelernt.", "I learned German."]] },
      { fill: "Fill the gap: “We played.”", line: "Wir haben ___.", options: ["gespielt", "spielen", "gespielen"], why: "ge + spiel + t." },
      { order: "Build the sentence: “I learned German.”", sentence: true, lines: ["Ich", "habe", "Deutsch", "gelernt"], why: "habe is second, and gelernt goes to the end." },
      { type: "“kochen” means to cook. Type the missing word: “Ich habe ___.” (I cooked.)", answer: "gekocht", why: "ge + koch + t: gekocht." },
    ],
  },

  months: {
    topic: "Months and weather",
    steps: [
      { teach: ["The months are nearly the same as in English. Use <strong>im</strong> for “in”: <strong>im Mai</strong> is in May."], words: [["Januar", "January"], ["März", "March"], ["Mai", "May"], ["Juli", "July"], ["Oktober", "October"], ["Dezember", "December"]] },
      { ask: "Which month is “März”?", options: ["March", "May", "Mars"], why: "März is March. The ä sounds like the e in “bed”, but longer." },
      { fill: "Fill the gap: “My birthday is in July.”", line: "Mein Geburtstag ist ___ Juli.", options: ["im", "am", "um"], why: "im for months, am for days, um for clock times." },
      { ask: "What does “im Dezember” mean?", options: ["in December", "since December", "until December"], why: "im is short for “in dem”." },

      { teach: ["Germans love to talk about the weather. Most weather sentences start with <strong>es</strong> (it)."], words: [["Es regnet.", "It's raining."], ["Die Sonne scheint.", "The sun is shining."], ["Es ist kalt.", "It's cold."], ["Es ist warm.", "It's warm."], ["Es schneit.", "It's snowing."]] },
      { ask: "You need an umbrella. Which sentence fits?", options: ["Es regnet.", "Die Sonne scheint.", "Es ist warm."], why: "regnen means to rain, and der Regen is the rain." },
      { type: "Type the German word for “cold”.", answer: "kalt", why: "kalt is close to cold." },
      { order: "Build the sentence: “The sun is shining today.”", sentence: true, lines: ["Die", "Sonne", "scheint", "heute"], why: "The verb scheint is in second place. “Die Sonne” counts as one place." },
    ],
  },

  body: {
    topic: "Body and clothes",
    steps: [
      { teach: ["Three of these words look like English. To say something hurts, add <strong>-schmerzen</strong> (pains)."], words: [["der Kopf", "the head"], ["die Hand", "the hand"], ["der Arm", "the arm"], ["das Auge", "the eye"], ["der Bauch", "the belly"], ["Ich habe Kopfschmerzen.", "I have a headache."]] },
      { ask: "What does “der Kopf” mean?", options: ["the head", "the cup", "the body"], why: "Kopf is the head. A cup is die Tasse." },
      { ask: "“Ich habe Bauchschmerzen.” What is wrong?", options: ["My belly hurts", "My back hurts", "My head hurts"], why: "Bauch (belly) + Schmerzen (pains). The back is der Rücken." },
      { type: "Type the German word for “hand”. (Only the word.)", answer: "Hand", why: "die Hand. The d at the end sounds like a t." },

      { teach: ["<strong>tragen</strong> means to wear. Some verbs change their vowel for du and er: ich trage, du <strong>trägst</strong>, er <strong>trägt</strong>."], words: [["die Hose", "the trousers"], ["das Hemd", "the shirt"], ["die Jacke", "the jacket"], ["die Schuhe", "the shoes"], ["Er trägt eine Jacke.", "He is wearing a jacket."]] },
      { fill: "Fill the gap: “She is wearing shoes.”", line: "Sie ___ Schuhe.", options: ["trägt", "trage", "tragen"], why: "With er and sie, the a becomes ä: trägt." },
      { ask: "What does “die Hose” mean?", options: ["the trousers", "the hose", "the house"], why: "A false friend! And it is singular in German: die Hose ist neu." },
      { ask: "Which verb changes its vowel in the same way?", options: ["fahren: du fährst", "wohnen: du wohnst", "lernen: du lernst"], why: "fahren (to go, to drive) also turns a into ä." },
    ],
  },

  freetime: {
    topic: "What you like doing",
    steps: [
      { teach: ["To say you like doing something, put <strong>gern</strong> after the verb. There is no extra word for “like”."], words: [["Ich koche gern.", "I like cooking."], ["Ich lese gern.", "I like reading."], ["Ich höre gern Musik.", "I like listening to music."], ["Was machst du gern?", "What do you like doing?"]] },
      { ask: "How do you say “I like playing”?", options: ["Ich spiele gern.", "Ich gern spiele.", "Ich bin gern spielen."], why: "The verb is in second place, and gern comes after it." },
      { order: "Build the sentence: “I like listening to music.”", sentence: true, lines: ["Ich", "höre", "gern", "Musik"], why: "Ich höre gern Musik." },
      { ask: "A new friend asks “Was machst du gern?” What do they want to know?", options: ["Your hobbies", "Your job", "Your plans for tonight"], why: "Word for word: what do you do gladly?" },

      { teach: ["Some verbs split in two. The small part flies to the <strong>end</strong> of the sentence. These are <strong>separable verbs</strong>.", "<strong>auf</strong>stehen → Ich stehe um sieben <strong>auf</strong>."], words: [["Ich stehe um sieben auf.", "I get up at seven."], ["Ich rufe dich an.", "I'll call you."], ["Ich kaufe heute ein.", "I'm going shopping today."], ["Ich sehe gern fern.", "I like watching TV."]] },
      { fill: "Fill the gap: “I get up at eight.” (aufstehen)", line: "Ich stehe um acht ___.", options: ["auf", "an", "aus"], why: "aufstehen splits, and auf goes to the end." },
      { order: "Build the sentence: “I'm calling Max.” (anrufen)", sentence: true, lines: ["Ich", "rufe", "Max", "an"], why: "anrufen splits: rufe is second and an is last." },
      { ask: "Where does the small part of a separable verb go?", options: ["To the end", "To the start", "Before the verb"], why: "Always listen to the end of a German sentence. It can change the meaning!" },
    ],
  },

  college: {
    topic: "College and phones",
    steps: [
      { teach: ["Useful words for a student. Many technology words are simply English, but a mobile phone is <strong>das Handy</strong>."], words: [["die Universität / die Uni", "the university"], ["die Prüfung", "the exam"], ["das Handy", "the mobile phone"], ["der Computer", "the computer"], ["Ich studiere Informatik.", "I study computer science."]] },
      { ask: "What is “das Handy”?", options: ["a mobile phone", "something useful", "a glove"], why: "It looks English, but English speakers don't use it like that." },
      { ask: "How do you say “I study computer science” (at university)?", options: ["Ich studiere Informatik.", "Ich lerne Computer.", "Ich habe Informatik."], why: "studieren is for a university subject. lernen is for learning and revising." },
      { ask: "Your friend says “Ich habe morgen eine Prüfung.” What happens tomorrow?", options: ["They have an exam", "They have a party", "They have a day off"], why: "die Prüfung is the exam. Wish them luck: Viel Glück!" },

      { teach: ["Say how you feel with <strong>Ich bin …</strong>"], words: [["glücklich", "happy"], ["traurig", "sad"], ["müde", "tired"], ["nervös", "nervous"], ["verliebt", "in love"], ["Viel Glück!", "Good luck!"]] },
      { ask: "What does “traurig” mean?", options: ["sad", "tired", "true"], why: "traurig is sad, and glücklich is happy." },
      { fill: "Fill the gap: “I'm nervous.”", line: "Ich ___ nervös.", options: ["bin", "habe", "ist"], why: "Most feelings use sein. Hunger and thirst use haben." },
      { type: "Type the German word for “happy”. (ue is fine for ü.)", answer: "glücklich", why: "das Glück means both luck and happiness." },

      { teach: ["To tell a friend to do something, take the <strong>du</strong> form and drop <strong>-st</strong> and du. With Sie, just swap the two words.", "This is called the <strong>imperative</strong>."], words: [["Komm!", "Come! (to a friend)"], ["Kommen Sie, bitte!", "Please come! (polite)"], ["Warte!", "Wait!"], ["Hör zu!", "Listen!"]] },
      { ask: "You tell a friend “Come!” What do you say?", options: ["Komm!", "Kommst!", "Kommen du!"], why: "du kommst, without du and -st: Komm!" },
      { ask: "How do you politely ask a stranger to wait?", options: ["Warten Sie, bitte!", "Warte!", "Wartest du?"], why: "The polite form is the verb + Sie." },
      { type: "“lernen” means to learn. Tell a friend: “Learn!” (Type one word.)", answer: "lern", accept: ["lerne"], why: "Lern! You can also say Lerne!" },
    ],
  },
};
