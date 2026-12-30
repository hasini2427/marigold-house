// interview-tech.js
// Theory questions that come up again and again in interviews for students
// and new graduates. Each card is a question and an answer you could give.
// See learning.js for how a lesson works.

export const OOP = {
  pillars: {
    topic: "Classes and the four pillars",
    steps: [
      { teach: ["<strong>“What is the difference between a class and an object?”</strong>", "A class is the plan. An object is one real thing made from that plan. One class can make many objects."], code: 'class Cat:\n    def __init__(self, name):\n        self.name = name\n\nbiscuit = Cat("Biscuit")\nprint(biscuit.name)', output: "Biscuit" },
      { ask: "In the example, what is biscuit?", options: ["An object", "A class", "A method", "A module"], why: "Cat is the class. biscuit is one object made from it." },
      { ask: "When does __init__ run?", options: ["Each time an object is made", "Once, when the file is read", "When the object is deleted"], why: "__init__ sets up every new object. Many languages call this the constructor." },
      { teach: ["<strong>“What are the four pillars of OOP?”</strong>", "<b>Encapsulation</b>: keep data and the code that uses it together, and guard it. <b>Abstraction</b>: show what it does and hide how.", "<b>Inheritance</b>: a class reuses another class. <b>Polymorphism</b>: the same call works differently for different objects."] },
      { ask: "Dog and Cat both have speak(), but each makes its own sound. Which pillar is this?", options: ["Polymorphism", "Encapsulation", "Abstraction", "Inheritance"], why: "Poly means many and morph means form: one call, many forms." },
      { ask: "A bank account changes its balance only through deposit() and withdraw(). Which pillar is this?", options: ["Encapsulation", "Polymorphism", "Inheritance"], why: "The balance is kept inside the object and guarded by its methods." },
      { ask: "You drive a car without knowing how the engine works. Which pillar is that like?", options: ["Abstraction", "Inheritance", "Polymorphism"], why: "You see simple controls. The difficult part is hidden." },
    ],
  },
  methods: {
    topic: "Overloading, overriding and interfaces",
    steps: [
      { teach: ["<strong>“Overloading or overriding: what is the difference?”</strong>", "Overloading: the same method name with different parameters, in one class. Java picks one when it compiles.", "Overriding: a child class writes its own version of a parent's method. The right one is picked while the program runs."] },
      { ask: "A class has add(int, int) and add(double, double). What is this?", options: ["Overloading", "Overriding", "Encapsulation"], why: "Same name, different parameters: overloading." },
      { ask: "Child has the same method as Parent, with the same parameters. What is this?", options: ["Overriding", "Overloading", "An interface"], why: "The child replaces the parent's version, so it is overriding." },
      { teach: ["<strong>“Abstract class or interface: when do you use which?”</strong>", "An abstract class can hold shared fields and finished methods. Use it for close relatives, such as Animal and Dog.", "An interface is a promise: these methods will exist. Use it when different things share a skill, such as Printable. In Java a class extends one class but can implement many interfaces."] },
      { ask: "In Java, how many interfaces can one class implement?", options: ["As many as it needs", "Only one", "None"], why: "One parent class, but any number of interfaces." },
      { ask: "Can you make an object directly from an abstract class?", options: ["No, only from a child that finishes it", "Yes, always", "Yes, if it has a constructor"], why: "An abstract class is unfinished. A normal child class has to complete it first." },
      { teach: ["<strong>“Why doesn't Java let a class extend two classes?”</strong>", "Because of the diamond problem: if both parents have the same method, it is not clear which one the child gets.", "Python does allow it, and searches the parents in a fixed order called the MRO."] },
      { ask: "What is the diamond problem?", options: ["Two parents offer the same method, so the choice is unclear", "A class has too many objects", "A loop that never ends"], why: "The family tree looks like a diamond, and two paths lead to the same method." },
    ],
  },
};

export const STRUCTURES = {
  bigo: {
    topic: "Big O",
    steps: [
      { teach: ["<strong>“What is Big O?”</strong>", "It says how the work grows when the input grows. It is not a time in seconds.", "From fast to slow: O(1), O(log n), O(n), O(n log n), O(n²)."], code: "for a in names:\n    for b in names:\n        print(a, b)" },
      { ask: "What is the Big O of a loop inside a loop, both over n items?", options: ["O(n²)", "O(n)", "O(2n)", "O(log n)"], why: "The inner loop runs n times for each of the n outer steps: n × n." },
      { ask: "Which one is the fastest for a very large n?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n²)"], why: "log n grows very slowly. For a million items it is about 20 steps." },
      { ask: "Two loops run one after the other, each over n items. What is the Big O?", options: ["O(n)", "O(n²)", "O(1)"], why: "n + n is 2n, and Big O drops the 2." },
    ],
  },
  lists: {
    topic: "Arrays, linked lists, stacks and queues",
    steps: [
      { teach: ["<strong>“Array or linked list?”</strong>", "An array keeps items side by side, so reading item number i is O(1). Adding at the front is O(n), because everything has to move.", "A linked list joins nodes with pointers. Adding at the front is O(1), but finding item i is O(n)."] },
      { ask: "You often read items by their number. What do you choose?", options: ["An array", "A linked list", "A queue"], why: "An array jumps straight to any position in O(1)." },
      { ask: "Why is it slow to add an item at the front of an array?", options: ["All the other items have to move", "The array has to be sorted", "It has no first item"], why: "Each item moves one place to make room, which is O(n)." },
      { teach: ["<strong>“Stack or queue?”</strong>", "A stack is last in, first out (LIFO), like a pile of plates. Undo and function calls use one.", "A queue is first in, first out (FIFO), like a line in a shop. Printers and BFS use one."] },
      { ask: "Which one does an undo button need?", options: ["A stack", "A queue", "A tree"], why: "The last thing you did is the first to be undone." },
      { ask: "You push 1, 2 and 3 on a stack, then pop once. What comes out?", options: ["3", "1", "2"], why: "Last in, first out." },
      { teach: ["<strong>“How do you know if a linked list has a loop?”</strong>", "Use two pointers. The slow one moves one step and the fast one moves two. If there is a loop, they meet. If not, the fast one reaches the end.", "This takes O(n) time and O(1) extra space."] },
      { ask: "In a list with a loop, what happens to the slow and fast pointers?", options: ["They meet inside the loop", "The fast one reaches the end", "They never meet"], why: "The fast one gains one step each time, so it catches the slow one." },
    ],
  },
  hashing: {
    topic: "Hash tables",
    steps: [
      { teach: ["<strong>“How does a hash table work?”</strong>", "A hash function turns the key into a place in an array. So finding, adding and removing take O(1) on average.", "Two keys can get the same place. That is a collision. One fix is to keep a small list in each place."], code: "seen = {}\nseen[\"tea\"] = 2\nprint(seen[\"tea\"])", output: "2" },
      { ask: "What is a collision?", options: ["Two keys get the same place", "A key is missing", "Two values are equal"], why: "The hash function gave both keys the same position in the array." },
      { ask: "How fast is a lookup in a hash table on average?", options: ["O(1)", "O(n)", "O(log n)"], why: "It goes straight to the place. Only with very many collisions does it become O(n)." },
      { ask: "You need to know if a list has a number twice. What is a quick way?", options: ["Keep the numbers you have seen in a set", "Compare every pair", "Read the list backwards"], why: "One walk with a set is O(n). Comparing every pair is O(n²)." },
    ],
  },
  searching: {
    topic: "Searching and sorting",
    steps: [
      { teach: ["<strong>“Explain binary search.”</strong>", "Look at the middle of a <b>sorted</b> list. Too small? Keep the right half. Too big? Keep the left half. Repeat.", "Each step halves the list, so it is O(log n)."] },
      { ask: "What must be true before you use binary search?", options: ["The list is sorted", "The list has an even length", "The items are all different"], why: "Without order, you can't know which half to drop." },
      { ask: "About how many steps does binary search need for 1000 items?", options: ["10", "100", "500", "1000"], why: "2 to the power of 10 is 1024, so ten halvings are enough." },
      { order: "Put the steps of binary search in order.", lines: ["Look at the middle item", "Compare it with what you want", "Drop the half that can't have it", "Repeat with the half that is left"], why: "Each round removes half of the items." },
      { teach: ["<strong>“Compare merge sort and quick sort.”</strong>", "Merge sort is always O(n log n) and is stable, but it needs O(n) extra space.", "Quick sort is O(n log n) on average and needs little space, but a bad pivot can make it O(n²)."] },
      { ask: "When does quick sort become O(n²)?", options: ["When the pivot is always the smallest or largest item", "When the list is short", "When all halves are equal"], why: "Then one side is empty every time, and nothing is really divided." },
      { ask: "What does a stable sort promise?", options: ["Equal items keep their order", "It never crashes", "It uses no extra memory"], why: "Two students with the same mark stay in the order they had before." },
    ],
  },
  trees: {
    topic: "Trees, graphs and recursion",
    steps: [
      { teach: ["<strong>“What is a binary search tree?”</strong>", "Each node has at most two children. Everything on its left is smaller and everything on its right is bigger.", "Searching is O(log n) when the tree is balanced, but O(n) when it has become one long line."] },
      { ask: "In a binary search tree, where are the values smaller than a node?", options: ["In its left side", "In its right side", "Always at the top"], why: "Left is smaller, right is bigger." },
      { ask: "Which walk visits a binary search tree in sorted order?", options: ["In-order: left, node, right", "Pre-order: node, left, right", "Post-order: left, right, node"], why: "It takes the small ones, then the node, then the big ones." },
      { teach: ["<strong>“BFS or DFS?”</strong>", "BFS looks at all the near neighbours first and uses a queue. It finds the shortest path when every step costs the same.", "DFS goes as deep as it can, then comes back. It uses a stack or recursion."] },
      { ask: "You want the fewest steps out of a maze. What do you use?", options: ["BFS", "DFS", "Binary search"], why: "BFS visits everything 1 step away, then 2 steps, so the first way out is the shortest." },
      { ask: "What does BFS use to remember where to go next?", options: ["A queue", "A stack", "A sorted list"], why: "First found, first visited." },
      { teach: ["<strong>“What is recursion?”</strong>", "A function that calls itself with a smaller problem. It needs a <b>base case</b> that stops it. Without one the call stack fills up: a stack overflow."], code: "def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(4))", output: "24" },
      { ask: "What is the base case in fact()?", options: ["n <= 1", "n * fact(n - 1)", "print(fact(4))"], why: "There it returns 1 and stops calling itself." },
      { type: "What does fact(3) return?", answer: "6", why: "3 × 2 × 1 = 6." },
    ],
  },
};

export const DATABASES = {
  keys: {
    topic: "Keys and normal forms",
    steps: [
      { teach: ["<strong>“What are primary keys and foreign keys?”</strong>", "A primary key identifies one row. It is unique and never empty (NULL).", "A foreign key points to a row in another table. It keeps the tables connected."] },
      { ask: "orders.customer_id points to customers.id. What is customer_id?", options: ["A foreign key", "A primary key", "An index"], why: "It points to a row in another table." },
      { ask: "Which value can a primary key never have?", options: ["NULL", "0", "Text"], why: "A primary key must exist for every row." },
      { teach: ["<strong>“What is normalisation?”</strong>", "Splitting tables so each fact is stored once. Then you can't update it in one place and forget another.", "<b>1NF</b>: one value in each cell. <b>2NF</b>: every other column depends on the whole key. <b>3NF</b>: columns depend only on the key, not on each other."] },
      { ask: "Why do we normalise tables?", options: ["To store each fact only once", "To make every query faster", "To hide data from users"], why: "It removes repeats. Reading can even need more joins afterwards." },
      { ask: "One cell holds “maths, physics, art”. Which rule does this break?", options: ["1NF", "2NF", "3NF"], why: "1NF wants one value in each cell." },
    ],
  },
  sql: {
    topic: "SQL questions",
    steps: [
      { teach: ["<strong>“Explain the joins.”</strong>", "<b>INNER JOIN</b>: only rows with a match in both tables. <b>LEFT JOIN</b>: all rows from the left table, with NULL where the right one has no match.", "RIGHT JOIN is the mirror image. FULL JOIN keeps everything from both."], code: "SELECT c.name, o.item\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.id;" },
      { ask: "You want all customers, even those with no orders. Which join?", options: ["LEFT JOIN from customers", "INNER JOIN", "No join can do this"], why: "LEFT JOIN keeps every row of the left table." },
      { ask: "What does an INNER JOIN leave out?", options: ["Rows with no match", "Rows with numbers", "The first row"], why: "It keeps only the pairs that match." },
      { teach: ["<strong>“DELETE, TRUNCATE or DROP?”</strong>", "DELETE removes the rows you choose with WHERE. TRUNCATE empties the whole table quickly. DROP removes the table itself.", "And <strong>“WHERE or HAVING?”</strong> WHERE filters rows before grouping. HAVING filters groups after GROUP BY."] },
      { ask: "Which command removes the table and its structure?", options: ["DROP", "DELETE", "TRUNCATE"], why: "After DROP the table no longer exists." },
      { fill: "Show only cities with more than 5 customers.", code: "SELECT city, COUNT(*)\nFROM customers\nGROUP BY city\n___ COUNT(*) > 5;", options: ["HAVING", "WHERE", "ORDER BY"], why: "The count exists only after grouping, so it needs HAVING." },
      { teach: ["<strong>“Find the second highest salary.”</strong> This is a favourite.", "Take the highest salary that is lower than the highest one."], code: "SELECT MAX(salary)\nFROM staff\nWHERE salary <\n  (SELECT MAX(salary) FROM staff);" },
      { ask: "The salaries are 90, 90, 70 and 50. What does that query give?", options: ["70", "90", "50"], why: "Only salaries below 90 are left, and the highest of those is 70." },
    ],
  },
  transactions: {
    topic: "ACID, indexes and NoSQL",
    steps: [
      { teach: ["<strong>“What is ACID?”</strong>", "Four promises of a transaction. <b>Atomic</b>: all of it or nothing. <b>Consistent</b>: the rules are still true afterwards.", "<b>Isolated</b>: transactions don't disturb each other. <b>Durable</b>: once saved, it survives a crash."] },
      { ask: "Money leaves account A, then the power fails before B gets it. Everything is undone. Which promise is this?", options: ["Atomicity", "Durability", "Isolation"], why: "All or nothing: half a transfer can't stay." },
      { ask: "A saved order is still there after a crash. Which promise is this?", options: ["Durability", "Isolation", "Atomicity"], why: "Durable means it lasts." },
      { teach: ["<strong>“What is an index?”</strong>", "Like the index of a book: it finds rows without reading the whole table. It is often a B-tree.", "The price: it takes space, and every insert or update has to change the index as well."] },
      { ask: "What is a downside of many indexes?", options: ["Writing becomes slower", "Reading becomes impossible", "Rows are lost"], why: "Every change to the table also has to change its indexes." },
      { teach: ["<strong>“SQL or NoSQL?”</strong>", "SQL databases have tables with fixed columns and are strong at joins and transactions. MySQL and PostgreSQL are examples.", "NoSQL databases store documents, key-value pairs or graphs. They are flexible and easy to spread over many machines. MongoDB and Redis are examples."] },
      { ask: "A bank needs strict transactions between related tables. What fits best?", options: ["A SQL database", "A key-value store", "A text file"], why: "Relations and strict transactions are what SQL databases are good at." },
    ],
  },
};

export const SYSTEMS = {
  processes: {
    topic: "Processes and threads",
    steps: [
      { teach: ["<strong>“Process or thread?”</strong>", "A process is a running program with its own memory. A thread is one line of work inside a process.", "Threads of one process share its memory. That is fast, but one can spoil the data of another."] },
      { ask: "What do threads of the same process share?", options: ["Memory", "Their stack", "Nothing"], why: "They share memory such as the heap, but each has its own stack." },
      { ask: "Two browser tabs run as separate processes. What is the benefit?", options: ["If one crashes, the other keeps working", "They use less memory", "They share all their data"], why: "Each process has its own memory, so a crash stays inside it." },
      { teach: ["<strong>“What is a race condition?”</strong>", "Two threads change the same data at the same time, and the result depends on who is first.", "A <b>mutex</b> is a lock: only one thread at a time may enter. A <b>semaphore</b> is a counter that lets in up to N."] },
      { ask: "Five threads may use a printer pool at once. What fits?", options: ["A semaphore with 5", "One mutex", "No lock at all"], why: "A semaphore lets in a fixed number of threads." },
      { ask: "Two threads both add 1 to a counter that is 0. It ends as 1. What happened?", options: ["A race condition", "A deadlock", "A stack overflow"], why: "Both read 0 and both wrote 1, so one update was lost." },
    ],
  },
  deadlock: {
    topic: "Deadlock, memory and scheduling",
    steps: [
      { teach: ["<strong>“What is a deadlock?”</strong>", "Two threads each hold something the other needs, and both wait for ever.", "It needs four things together: only one can use it, hold and wait, nobody can take it away, and a circle of waiting. Break one of them, for example by always taking locks in the same order."] },
      { ask: "How does taking locks in the same order help?", options: ["It stops a circle of waiting", "It makes locks faster", "It removes the locks"], why: "If everyone starts with lock A, nobody holds B while waiting for A." },
      { ask: "Which of these is one of the four conditions of a deadlock?", options: ["Hold and wait", "Round robin", "Paging"], why: "A thread keeps what it has while it waits for more." },
      { teach: ["<strong>“What is virtual memory?”</strong>", "Each program gets its own large, private address space. The system maps it to real memory in small blocks called <b>pages</b>.", "If a page is not in memory, there is a <b>page fault</b>, and it is loaded from the disk."] },
      { ask: "What is a page fault?", options: ["The page needed is not in memory", "A web page is missing", "The memory chip is broken"], why: "The system then brings the page in from the disk." },
      { teach: ["<strong>“Name some scheduling methods.”</strong>", "First come, first served is simple. Shortest job first gives the lowest average waiting time, but long jobs may starve.", "Round robin gives everyone a short turn, so it feels fair and quick."] },
      { ask: "Which method gives every process a short turn, again and again?", options: ["Round robin", "First come, first served", "Shortest job first"], why: "Each one gets a time slice, then goes to the back of the line." },
    ],
  },
};

export const NETWORKS = {
  web: {
    topic: "What happens on the web",
    steps: [
      { teach: ["<strong>“What happens when you type an address and press Enter?”</strong>", "The browser asks <b>DNS</b> for the IP address. It opens a <b>TCP</b> connection and sets up <b>TLS</b> for https. It sends an HTTP request.", "The server answers with HTML. The browser reads it, loads the CSS, JavaScript and images, and draws the page."] },
      { order: "Put the steps in order.", lines: ["DNS finds the IP address", "TCP opens a connection", "The browser sends an HTTP request", "The server sends the HTML", "The browser draws the page"], why: "Find the address, connect, ask, get an answer, draw." },
      { ask: "What does DNS do?", options: ["Turns a name into an IP address", "Encrypts the page", "Draws the page"], why: "It is like the phone book of the internet." },
      { teach: ["<strong>“HTTP or HTTPS?”</strong>", "HTTPS is HTTP inside an encrypted TLS connection. Others can't read or change the data, and a certificate shows you reached the right site.", "HTTP uses port 80 and HTTPS uses port 443."] },
      { ask: "What does HTTPS add to HTTP?", options: ["Encryption and proof of who the site is", "Faster pictures", "A database"], why: "TLS encrypts the data and checks the certificate." },
    ],
  },
  transport: {
    topic: "TCP, UDP and HTTP",
    steps: [
      { teach: ["<strong>“TCP or UDP?”</strong>", "TCP connects first, sends lost data again and keeps the order. Web pages, mail and files use it.", "UDP just sends. It is faster, but data can get lost. Live calls, games and DNS often use it."] },
      { ask: "You download a file. What do you need?", options: ["TCP", "UDP", "Either is the same"], why: "A file with missing pieces is useless, so it needs TCP." },
      { ask: "Why does a live call often use UDP?", options: ["A late word is worse than a lost one", "UDP is encrypted", "UDP never loses data"], why: "Sending an old sound again would only cause a delay." },
      { teach: ["<strong>“What are the main HTTP methods and status codes?”</strong>", "GET reads, POST creates, PUT replaces, PATCH changes a part, DELETE removes.", "2xx worked, 3xx moved, 4xx is a mistake in the request, 5xx is a mistake on the server."] },
      { ask: "What does 404 mean?", options: ["Not found", "The server crashed", "Everything is fine"], why: "It starts with 4: the request asked for something that isn't there." },
      { ask: "The code on the server crashes. Which status fits?", options: ["500", "200", "301", "404"], why: "5xx means the server failed." },
      { teach: ["<strong>“Name the OSI layers.”</strong>", "From the bottom: Physical, Data link, Network, Transport, Session, Presentation, Application.", "IP is in the Network layer, TCP and UDP are in Transport, and HTTP is in Application."] },
      { ask: "In which OSI layer is TCP?", options: ["Transport", "Network", "Application"], why: "Transport carries the data between two programs." },
    ],
  },
};

export const LANGUAGES = {
  javascript: {
    topic: "JavaScript favourites",
    steps: [
      { teach: ["<strong>“var, let or const?”</strong>", "let and const live only inside their block { }. const can't be given a new value. var belongs to the whole function, which causes surprises.", "<b>Hoisting</b>: JavaScript knows about declarations before it runs the lines. A var is undefined until its line. A let gives an error if you use it too early."], code: "console.log(a);\nvar a = 5;", output: "undefined" },
      { ask: "What happens here?", code: "console.log(b);\nlet b = 5;", options: ["An error", "undefined", "5"], why: "let can't be used before its line." },
      { ask: "Can you add an item to an array made with const?", options: ["Yes, const only protects the name", "No, never", "Only if it is empty"], why: "const stops you from giving the name a new value. The array itself can change." },
      { teach: ["<strong>“What is a closure?”</strong>", "A function that remembers the variables from the place where it was made, even after that place has finished."], code: "function counter() {\n  let n = 0;\n  return () => { n += 1; return n; };\n}\nconst next = counter();\nnext();\nconsole.log(next());", output: "2" },
      { ask: "Why does next() still know n?", options: ["The inner function keeps it in a closure", "n is global", "n is saved in the browser"], why: "The function took its surroundings with it." },
      { teach: ["<strong>“Explain the event loop.”</strong>", "JavaScript does one thing at a time. First it finishes the normal code. Then it runs waiting promises. Then timers such as setTimeout."], code: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");', output: "A\nD\nC\nB" },
      { ask: "Which runs first after the normal code is finished?", options: ["Promise callbacks", "setTimeout callbacks", "Whichever was written first"], why: "Promises wait in a queue that is emptied before the timers." },
      { teach: ["<strong>“== or ===?”</strong>", "== changes the types first, then compares. === compares the value and the type. Use === to avoid surprises."], code: 'console.log(5 == "5");\nconsole.log(5 === "5");', output: "true\nfalse" },
      { ask: "What is 0 === false?", options: ["false", "true", "An error"], why: "A number and a boolean have different types." },
    ],
  },
  python: {
    topic: "Python favourites",
    steps: [
      { teach: ["<strong>“List or tuple?”</strong>", "A list can change (mutable). A tuple can't (immutable), so it can be a key in a dictionary.", "Strings and numbers are immutable too. Dictionaries and sets are mutable."] },
      { ask: "Which of these can be a key in a dictionary?", options: ["(1, 2)", "[1, 2]", "{1, 2}"], why: "A key must never change, and a tuple of numbers can't." },
      { ask: "What does this print?", code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a)", options: ["[1, 2, 3]", "[1, 2]", "[3]"], why: "b = a does not copy. Both names point to the same list." },
      { teach: ["<strong>“What is the difference between is and ==?”</strong>", "== asks: is the value the same? <code>is</code> asks: is it the very same object in memory?"], code: "a = [1]\nb = [1]\nprint(a == b)\nprint(a is b)", output: "True\nFalse" },
      { ask: "When do you normally use is?", options: ["To check for None", "To compare numbers", "To compare strings"], why: "There is only one None, so “x is None” is the usual way." },
      { teach: ["<strong>“What do *args and **kwargs do?”</strong>", "*args collects extra values in a tuple. **kwargs collects extra named values in a dictionary."], code: "def order(*args, **kwargs):\n    print(args, kwargs)\norder(1, 2, tea=\"mint\")", output: "(1, 2) {'tea': 'mint'}" },
      { ask: "What type is kwargs inside the function?", options: ["A dictionary", "A list", "A tuple"], why: "Named values need names, so they go into a dictionary." },
    ],
  },
  craft: {
    topic: "Web pages, Git and testing",
    steps: [
      { teach: ["<strong>“Explain the CSS box model.”</strong>", "Every element is a box. From inside to outside: content, padding, border, margin.", "With <code>box-sizing: border-box</code>, the width includes the padding and the border."] },
      { ask: "Which part of the box is outside the border?", options: ["Margin", "Padding", "Content"], why: "Margin is the space between this box and the others." },
      { teach: ["<strong>“What does Git do, and what is a merge conflict?”</strong>", "Git saves versions of your code. You work on a branch, commit your changes, and merge them back.", "A conflict happens when two branches changed the same lines. You choose the right version, then commit."] },
      { ask: "What causes a merge conflict?", options: ["Two branches changed the same lines", "The internet is slow", "A commit has no message"], why: "Git can't know which change you want, so it asks you." },
      { teach: ["<strong>“How do you test your code?”</strong>", "A <b>unit test</b> checks one small piece. An <b>integration test</b> checks pieces together. An <b>end-to-end test</b> uses the app like a person.", "Mention edge cases: nothing, one item, very large input, wrong input."] },
      { ask: "A test checks only the function add(). What is it?", options: ["A unit test", "An end-to-end test", "An integration test"], why: "It checks one small unit on its own." },
      { ask: "Which is an edge case for a function that finds the largest number?", options: ["An empty list", "The list 1, 2, 3", "The list 5, 9, 7"], why: "There is no largest number in an empty list, so the function needs a plan for it." },
    ],
  },
};

export const HR = {
  yourself: {
    topic: "Talking about yourself",
    steps: [
      { teach: ["<strong>“Tell me about yourself.”</strong>", "Keep it to about one minute. <b>Present</b>: what you study. <b>Past</b>: a project or two, and what you did. <b>Future</b>: why this job.", "Your life story and your hobbies can wait."] },
      { order: "Build a good answer to “Tell me about yourself”.", lines: ["I am in my second year of computer science.", "I built a puzzle game in JavaScript and put it online.", "I'd like to grow as a web developer, so your team interests me."], why: "Present, past, future." },
      { ask: "How long should this answer be?", options: ["About one minute", "Ten seconds", "Ten minutes"], why: "Long enough to interest them, short enough to leave room for questions." },
      { teach: ["<strong>“What is your weakness?”</strong>", "Name a real but small one, and say what you do about it.", "Example: “I used to be nervous about speaking to groups, so I now present at my club each month.” Don't say “I work too hard”."] },
      { ask: "Which weakness is the best answer?", options: ["I plan badly at times, so I now keep a weekly list", "I am a perfectionist", "I have no weaknesses"], why: "It is honest, and it shows what you are doing about it." },
      { teach: ["<strong>“Why should we hire you?”</strong>", "Match what they need with what you can prove. Read the job advert, choose two needs, and give one example for each."] },
      { ask: "What makes this answer strong?", options: ["Proof from something you made", "Saying you are the best", "Saying you need the money"], why: "An example is easier to believe than a big word." },
    ],
  },
  star: {
    topic: "Stories with STAR",
    steps: [
      { teach: ["<strong>“Tell me about a time when…”</strong>", "Answer with <b>STAR</b>. <b>Situation</b>: where and when. <b>Task</b>: what you had to do. <b>Action</b>: what <em>you</em> did. <b>Result</b>: how it ended.", "Amazon tells its candidates to use this method. Say “I”, not only “we”, and give a number if you can."] },
      { order: "Put this STAR story in order.", lines: ["Our app crashed two days before the deadline.", "I had to find the cause.", "I wrote small tests until one of them failed.", "I fixed it, and we handed it in on time."], why: "Situation, Task, Action, Result." },
      { ask: "Which part of STAR should be the longest?", options: ["Action", "Situation", "Task"], why: "They want to know what you did." },
      { ask: "“We had a problem and we solved it.” What is missing?", options: ["What you did yourself", "The names of the others", "The weather"], why: "They are choosing you, so say which part was yours." },
      { teach: ["<strong>“Tell me about a time you failed.”</strong>", "Choose a real, small failure. Say what you learned and what you do differently now. Don't blame others."] },
      { ask: "What do they want to hear when you talk about a failure?", options: ["What you learned from it", "Whose fault it was", "That you never fail"], why: "It shows that you can grow." },
    ],
  },
  company: {
    topic: "The project and the company",
    steps: [
      { teach: ["<strong>“Walk me through your project.”</strong>", "Say what it does and who it is for. Then the tools and why you chose them. Then one difficult problem and how you solved it. Then what you would improve.", "Only put things on your CV that you can explain."] },
      { ask: "They ask why you used JavaScript. What is the best answer?", options: ["A reason that fits the project", "Everyone uses it", "I don't remember"], why: "They want to see that you think about choices." },
      { teach: ["<strong>“You don't know the answer. What do you do?”</strong>", "Say so, then think aloud: “I haven't used that, but I think it works like…”. In a coding round, ask questions first, explain a simple solution, then make it better."] },
      { order: "A coding question: what do you do first?", lines: ["Ask about the input and the edge cases", "Explain a simple solution", "Say its Big O and make it better", "Write the code", "Test it with an example"], why: "They want to follow your thinking, so talk before you type." },
      { ask: "You don't know a term they use. What is best?", options: ["Say so, and explain what you think it might be", "Invent an answer", "Say nothing"], why: "Honest thinking makes a better impression than a made-up answer." },
      { teach: ["<strong>“Do you have any questions for us?”</strong>", "Always have two. For example: “What would I do in my first month?” or “How does the team review code?”", "Leave salary and holidays for later, unless they bring them up."] },
      { ask: "Which question is good to ask at the end?", options: ["What does a normal day in the team look like?", "What does your company do?", "No, I have no questions"], why: "It shows interest. What the company does is something to look up before." },
      { teach: ["<strong>“Why do you want to work here?”</strong> and <strong>“Can you move to another city?”</strong>", "Look up one product or project of the company, and say why it interests you. About moving or working hours, be honest and polite."] },
      { ask: "How do you prepare for “Why do you want to work here?”", options: ["Look up something the company makes", "Learn its share price", "Say the office is near"], why: "One real detail shows you care about this company, not just any job." },
    ],
  },
};
