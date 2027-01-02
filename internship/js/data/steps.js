// steps.js
// The coding path: ten steps, from a first loop to dynamic programming.
// Every step teaches one idea that interviewers ask about, then gives problems.
//
// A problem:
//   call      the name of the function, with the names of its inputs
//   tests     [inputs, right answer]. The first one is shown as the example.
//   kinds     how to build the inputs: "list" makes a linked list, "tree" a tree
//   gives     "list" when the answer is a linked list
//   any       true when the order of the answer does not matter
//   like      the famous problem it prepares you for
//   hints     from a small push to nearly the answer
//   solution  one good answer, why it works and how fast it is

export const STEPS = [
  {
    id: "first",
    name: "First steps",
    idea: "Walk through a list once and remember one thing.",
    lesson: `<p>Most problems give you a list and ask for one answer. Start with an empty answer, look at every item, and update the answer.</p>
<pre class="code">def biggest(numbers):
    best = numbers[0]        # the answer so far
    for number in numbers:   # look at each one
        if number > best:
            best = number
    return best              # give it back</pre>
<p><strong>return</strong> gives the answer back. <strong>print</strong> only shows it, and a test can't see that.</p>
<p><strong>How fast?</strong> One walk through n items is called O(n). Twice as many items take twice as long. Interviewers always ask this.</p>`,
    problems: [
      { id: "add-up", name: "Add up the prices", level: "Easy", call: "total(prices)", text: "Give back the sum of all the prices. An empty list gives 0. Use a loop instead of sum().",
        tests: [[[[3, 5, 2]], 10], [[[]], 0], [[[7]], 7], [[[-2, 2, 4]], 4]],
        hints: ["Start with a variable that is 0.", "In the loop, add each price to it with +=.", "Put return after the loop, not inside it."],
        solution: "def total(prices):\n    answer = 0\n    for price in prices:\n        answer += price\n    return answer", why: "Every price is added once.", speed: "O(n)" },
      { id: "count-even", name: "Count the even numbers", level: "Easy", call: "count_even(numbers)", text: "Give back how many of the numbers are even. Zero is even.",
        tests: [[[[1, 2, 4, 7]], 2], [[[]], 0], [[[0, -2, 3]], 2], [[[1, 3]], 0]],
        hints: ["Keep a counter that starts at 0.", "number % 2 is what is left after dividing by 2.", "if number % 2 == 0: count += 1"],
        solution: "def count_even(numbers):\n    count = 0\n    for number in numbers:\n        if number % 2 == 0:\n            count += 1\n    return count", why: "An even number leaves nothing when it is divided by 2.", speed: "O(n)" },
      { id: "second", name: "Second place", level: "Easy", call: "second(scores)", text: "Give back the second highest score. Equal scores share a place, so in [9, 9, 7] second place is 7. If there is no second place, give back None.",
        tests: [[[[4, 9, 7]], 7], [[[9, 9, 7]], 7], [[[5]], null], [[[3, 3]], null], [[[-1, -5, -3]], -3], [[[1, 2, 3, 4]], 3]],
        hints: ["Remember two things: the best and the second best. Both start as None.", "When a score beats the best, the old best becomes the second.", "Otherwise, if the score is lower than best and higher than second, it is the new second."],
        solution: "def second(scores):\n    best = None\n    runner_up = None\n    for score in scores:\n        if best is None or score > best:\n            runner_up = best\n            best = score\n        elif score < best and (runner_up is None or score > runner_up):\n            runner_up = score\n    return runner_up", why: "Sorting works too, but that is slower. One walk with two memories is enough.", speed: "O(n)" },
      { id: "best-day", name: "Buy low, sell later", level: "Easy", like: "Best Time to Buy and Sell Stock", call: "best_profit(prices)", text: "prices[i] is the price on day i. Buy on one day and sell on a later day. Give back the biggest profit, or 0 if you can't make one.",
        tests: [[[[7, 1, 5, 3, 6, 4]], 5], [[[7, 6, 4]], 0], [[[1, 2]], 1], [[[3, 8, 1, 4]], 5], [[[5]], 0]],
        hints: ["Remember the lowest price you have seen so far.", "On each day ask: what if I sold today?", "profit = price - lowest. Keep the biggest profit."],
        solution: "def best_profit(prices):\n    lowest = prices[0]\n    best = 0\n    for price in prices:\n        lowest = min(lowest, price)\n        best = max(best, price - lowest)\n    return best", why: "The best day to buy is always the lowest day so far, so there is no need to compare every pair of days.", speed: "O(n)" },
    ],
  },
  {
    id: "dict",
    name: "Sets and dictionaries",
    idea: "Remember what you have seen, so that you never search twice.",
    lesson: `<p>Looking for something in a list means checking every item. A <strong>set</strong> or a <strong>dictionary</strong> finds it in one step.</p>
<pre class="code">seen = set()
seen.add("tea")
"tea" in seen          # True, in one step

count = {}
for word in words:
    count[word] = count.get(word, 0) + 1</pre>
<p><code>count.get(word, 0)</code> means: the value for this word, or 0 if it isn't there yet.</p>
<p><strong>When to use it:</strong> the question says <em>duplicate</em>, <em>count</em>, <em>pair</em> or <em>have we seen</em>. This is the most useful trick of all. Say it out loud in an interview: "I'll use a dictionary, so each lookup is O(1)."</p>`,
    problems: [
      { id: "twice", name: "Seen before", level: "Easy", like: "Contains Duplicate", call: "has_twice(names)", text: "Give back True if any name is in the list more than once, and False if not.",
        tests: [[[["Ada", "Max", "Ada"]], true], [[["Ada", "Max"]], false], [[[]], false], [[["a", "b", "c", "c"]], true]],
        hints: ["Make an empty set called seen.", "For each name, first check if it is already in seen.", "If it is, return True at once. Return False after the loop."],
        solution: "def has_twice(names):\n    seen = set()\n    for name in names:\n        if name in seen:\n            return True\n        seen.add(name)\n    return False", why: "The set answers \"have I seen this?\" in one step.", speed: "O(n)" },
      { id: "pair", name: "Two gifts, one budget", level: "Easy", like: "Two Sum", call: "two_gifts(prices, budget)", text: "Find two different gifts that cost exactly the budget together. Give back their places in the list, such as [0, 2]. There is always exactly one answer.",
        tests: [[[[2, 7, 11, 15], 9], [0, 1]], [[[3, 2, 4], 6], [1, 2]], [[[3, 3], 6], [0, 1]], [[[5, 1, 8, -2], 3], [0, 3]]], any: true,
        hints: ["For a price of 2 and a budget of 9, you need a 7. Have you seen a 7 before?", "Use a dictionary that goes from a price to its place.", "need = budget - price. If need is in the dictionary, you are done. If not, save this price."],
        solution: "def two_gifts(prices, budget):\n    place = {}\n    for i, price in enumerate(prices):\n        need = budget - price\n        if need in place:\n            return [place[need], i]\n        place[price] = i", why: "Checking every pair is O(n²). The dictionary remembers the partner, so one walk is enough.", speed: "O(n)" },
      { id: "anagram", name: "Same letters", level: "Easy", like: "Valid Anagram", call: "same_letters(a, b)", text: "Give back True if both words use exactly the same letters, the same number of times. \"listen\" and \"silent\" do.",
        tests: [[["listen", "silent"], true], [["rat", "car"], false], [["aab", "abb"], false], [["", ""], true], [["ab", "abc"], false]],
        hints: ["Count the letters of both words.", "Make one dictionary for each word.", "Two dictionaries can be compared with ==."],
        solution: "def count_letters(word):\n    count = {}\n    for letter in word:\n        count[letter] = count.get(letter, 0) + 1\n    return count\n\ndef same_letters(a, b):\n    return count_letters(a) == count_letters(b)", why: "Two words have the same letters when their counts are equal. A small helper function keeps it tidy.", speed: "O(n)" },
      { id: "groups", name: "Sort words into groups", level: "Medium", like: "Group Anagrams", call: "make_groups(words)", text: "Put words with the same letters into one group. Give back a list of groups in the order in which their first word appears. Keep the words in each group in their order too.",
        tests: [[[["eat", "tea", "tan", "ate", "nat", "bat"]], [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]], [[[]], []], [[["a"]], [["a"]]], [[["ab", "c", "ba"]], [["ab", "ba"], ["c"]]]],
        hints: ["What do \"eat\" and \"tea\" have in common? Sort their letters.", "Use the sorted letters as the key of a dictionary: key = \"\".join(sorted(word))", "Each value is a list of words. At the end, return list(groups.values())."],
        solution: "def make_groups(words):\n    groups = {}\n    for word in words:\n        key = \"\".join(sorted(word))\n        if key not in groups:\n            groups[key] = []\n        groups[key].append(word)\n    return list(groups.values())", why: "Words with the same letters get the same key, so they land in the same list.", speed: "O(n × k log k), where k is the length of a word" },
    ],
  },
  {
    id: "pointers",
    name: "Two pointers",
    idea: "Put one finger at each end and move them towards each other.",
    lesson: `<p>A <strong>pointer</strong> here is only a place in the list. Start one on the left and one on the right.</p>
<pre class="code">left = 0
right = len(items) - 1
while left < right:
    # look at items[left] and items[right]
    # then move one of them
    left += 1</pre>
<p><strong>When to use it:</strong> the list is <em>sorted</em>, or you compare the start with the end.</p>
<p>Every step moves a pointer, so there are at most n steps. Be sure that one of them always moves, or the loop never ends.</p>`,
    problems: [
      { id: "mirror", name: "Mirror word", level: "Easy", like: "Valid Palindrome", call: "is_mirror(text)", text: "Give back True if the text reads the same from both sides. Ignore capitals, spaces and signs, so \"Never odd or even\" is True.",
        tests: [[["Never odd or even"], true], [["hello"], false], [[""], true], [["A man, a plan, a canal: Panama"], true], [["0P"], false]],
        hints: ["First keep only the letters and digits, all in lower case. letter.isalnum() helps.", "Compare the first with the last, then move both inwards.", "If one pair is different, return False."],
        solution: "def is_mirror(text):\n    clean = [letter.lower() for letter in text if letter.isalnum()]\n    left = 0\n    right = len(clean) - 1\n    while left < right:\n        if clean[left] != clean[right]:\n            return False\n        left += 1\n        right -= 1\n    return True", why: "Each pair is compared once. You could also write clean == clean[::-1], but interviewers like to see the pointers.", speed: "O(n)" },
      { id: "sorted-pair", name: "A pair in a sorted list", level: "Medium", like: "Two Sum II", call: "find_pair(numbers, target)", text: "The numbers are sorted. Find two different places whose numbers add up to the target, and give them back as [left, right]. There is always exactly one answer. Don't use a dictionary this time.",
        tests: [[[[1, 3, 4, 8, 11], 15], [2, 4]], [[[2, 7, 11, 15], 9], [0, 1]], [[[-3, 0, 2, 5], 2], [0, 3]], [[[1, 2], 3], [0, 1]]],
        hints: ["Add the smallest and the biggest number.", "Too small? Move the left pointer. Too big? Move the right one.", "Stop when the sum is right."],
        solution: "def find_pair(numbers, target):\n    left = 0\n    right = len(numbers) - 1\n    while left < right:\n        together = numbers[left] + numbers[right]\n        if together == target:\n            return [left, right]\n        if together < target:\n            left += 1\n        else:\n            right -= 1", why: "Because the list is sorted, each step rules out one number for good. No extra memory is needed.", speed: "O(n)" },
      { id: "zeros", name: "Move the zeros", level: "Easy", like: "Move Zeroes", call: "zeros_last(numbers)", text: "Give back the numbers with all zeros at the end. The other numbers keep their order.",
        tests: [[[[0, 1, 0, 3, 12]], [1, 3, 12, 0, 0]], [[[0]], [0]], [[[1, 2]], [1, 2]], [[[]], []], [[[0, 0, 5]], [5, 0, 0]]],
        hints: ["Keep a pointer to the next free place at the front.", "When a number is not zero, swap it into that place.", "numbers[a], numbers[b] = numbers[b], numbers[a] swaps two items."],
        solution: "def zeros_last(numbers):\n    free = 0\n    for i in range(len(numbers)):\n        if numbers[i] != 0:\n            numbers[free], numbers[i] = numbers[i], numbers[free]\n            free += 1\n    return numbers", why: "Both pointers only move to the right. Everything before free is already in order.", speed: "O(n)" },
      { id: "water", name: "The biggest water tank", level: "Medium", like: "Container With Most Water", call: "most_water(walls)", text: "walls[i] is the height of a wall at place i. Choose two walls. The water between them is as high as the lower wall, and as wide as the distance between them. Give back the most water possible.",
        tests: [[[[1, 8, 6, 2, 5, 4, 8, 3, 7]], 49], [[[1, 1]], 1], [[[4, 3, 2, 1, 4]], 16], [[[1, 2, 1]], 2]],
        hints: ["Start with the two outer walls, the widest tank.", "Moving inwards makes the tank narrower, so it only helps to replace the lower wall.", "water = (right - left) * min(walls[left], walls[right])"],
        solution: "def most_water(walls):\n    left = 0\n    right = len(walls) - 1\n    best = 0\n    while left < right:\n        water = (right - left) * min(walls[left], walls[right])\n        best = max(best, water)\n        if walls[left] < walls[right]:\n            left += 1\n        else:\n            right -= 1\n    return best", why: "The lower wall can't do better with any other partner, so it is safe to leave it behind.", speed: "O(n)" },
    ],
  },
  {
    id: "window",
    name: "Sliding window",
    idea: "Move a frame over the list and only update what changed.",
    lesson: `<p>A <strong>window</strong> is a part of the list next to each other, such as items 2 to 5. When it slides, one item comes in and one goes out.</p>
<pre class="code">total = sum(numbers[:k])      # the first window
best = total
for i in range(k, len(numbers)):
    total += numbers[i]       # comes in
    total -= numbers[i - k]   # goes out
    best = max(best, total)</pre>
<p><strong>When to use it:</strong> the question says <em>in a row</em>, <em>substring</em> or <em>subarray</em>, and asks for the longest, shortest or biggest.</p>
<p>Some windows change size. Then the right side grows in a for loop, and the left side catches up in a while loop.</p>`,
    problems: [
      { id: "best-week", name: "Best days in a row", level: "Easy", like: "Maximum Average Subarray", call: "best_run(sales, k)", text: "Give back the biggest total of k days in a row. There are always at least k days.",
        tests: [[[[2, 1, 5, 1, 3, 2], 3], 9], [[[4], 1], 4], [[[-1, -2, -3], 2], -3], [[[1, 9, 1, 9], 2], 10], [[[5, 5, 5], 3], 15]],
        hints: ["Work out the first window with sum(sales[:k]).", "Slide: add the new day and take away the oldest one.", "The oldest day is sales[i - k]."],
        solution: "def best_run(sales, k):\n    total = sum(sales[:k])\n    best = total\n    for i in range(k, len(sales)):\n        total += sales[i] - sales[i - k]\n        best = max(best, total)\n    return best", why: "Adding up every window again would be O(n × k). Sliding needs two small steps each time.", speed: "O(n)" },
      { id: "no-repeat", name: "Longest part without repeats", level: "Medium", like: "Longest Substring Without Repeating Characters", call: "longest(text)", text: "Give back the length of the longest part of the text where no letter repeats. In \"abcabcbb\" that is \"abc\", so 3.",
        tests: [[["abcabcbb"], 3], [["bbbb"], 1], [["pwwkew"], 3], [[""], 0], [["abba"], 2], [["dvdf"], 3]],
        hints: ["Keep a set with the letters in the window.", "Before adding a new letter, remove letters from the left until the new one is not in the set.", "The length of the window is right - left + 1."],
        solution: "def longest(text):\n    inside = set()\n    left = 0\n    best = 0\n    for right in range(len(text)):\n        while text[right] in inside:\n            inside.remove(text[left])\n            left += 1\n        inside.add(text[right])\n        best = max(best, right - left + 1)\n    return best", why: "Each letter comes in once and goes out at most once, so the while loop is cheaper than it looks.", speed: "O(n)" },
      { id: "short-run", name: "Shortest run to the goal", level: "Medium", like: "Minimum Size Subarray Sum", call: "shortest(steps, goal)", text: "All numbers are above 0. Give back the smallest number of days in a row whose steps add up to at least the goal. If no run is enough, give back 0.",
        tests: [[[[2, 3, 1, 2, 4, 3], 7], 2], [[[1, 1, 1], 5], 0], [[[1, 4, 4], 4], 1], [[[1, 2, 3], 6], 3], [[[], 1], 0]],
        hints: ["Grow the window on the right until the total is enough.", "While it is enough, note the length and take a day off on the left.", "Start best as len(steps) + 1, which means \"not found\"."],
        solution: "def shortest(steps, goal):\n    left = 0\n    total = 0\n    best = len(steps) + 1\n    for right in range(len(steps)):\n        total += steps[right]\n        while total >= goal:\n            best = min(best, right - left + 1)\n            total -= steps[left]\n            left += 1\n    return best if best <= len(steps) else 0", why: "Both sides of the window only move to the right.", speed: "O(n)" },
    ],
  },
  {
    id: "stack",
    name: "Stack",
    idea: "The last thing in is the first thing out, like a pile of plates.",
    lesson: `<p>In Python a list is already a stack. Use only its end.</p>
<pre class="code">pile = []
pile.append("plate")   # put on top
pile[-1]               # look at the top
pile.pop()             # take the top off
if not pile:           # is it empty?
    ...</pre>
<p><strong>When to use it:</strong> things open and close, you need to undo, or something waits for a later item.</p>
<p>Always check that the pile isn't empty before you use <code>pop()</code> or <code>[-1]</code>.</p>`,
    problems: [
      { id: "brackets", name: "Matching brackets", level: "Easy", like: "Valid Parentheses", call: "is_closed(text)", text: "The text has only the brackets ( ) [ ] { }. Give back True if every bracket is closed by the right kind, in the right order.",
        tests: [[["()[]{}"], true], [["(]"], false], [["([)]"], false], [["{[]}"], true], [[""], true], [["("], false], [[")"], false]],
        hints: ["Put every opening bracket on the pile.", "A closing bracket must match the top of the pile.", "pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}. At the end the pile must be empty."],
        solution: "def is_closed(text):\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    pile = []\n    for sign in text:\n        if sign not in pairs:\n            pile.append(sign)\n        elif not pile or pile.pop() != pairs[sign]:\n            return False\n    return not pile", why: "The bracket that was opened last has to be closed first. That is exactly a stack.", speed: "O(n)" },
      { id: "sums", name: "Calculator", level: "Medium", like: "Evaluate Reverse Polish Notation", call: "work_out(parts)", text: "In this kind of sum the sign comes after the two numbers: [\"2\", \"1\", \"+\", \"3\", \"*\"] means (2 + 1) * 3. The signs are +, - and *. Give back the answer.",
        tests: [[[["2", "1", "+", "3", "*"]], 9], [[["5"]], 5], [[["10", "4", "-"]], 6], [[["2", "3", "4", "*", "+"]], 14], [[["-2", "3", "*"]], -6]],
        hints: ["Put numbers on the pile as int(part).", "A sign takes the top two numbers off and puts the result back.", "The first pop is the second number. That matters for minus."],
        solution: "def work_out(parts):\n    pile = []\n    for part in parts:\n        if part in [\"+\", \"-\", \"*\"]:\n            b = pile.pop()\n            a = pile.pop()\n            if part == \"+\":\n                pile.append(a + b)\n            elif part == \"-\":\n                pile.append(a - b)\n            else:\n                pile.append(a * b)\n        else:\n            pile.append(int(part))\n    return pile[0]", why: "The two numbers a sign needs are always the newest ones.", speed: "O(n)" },
      { id: "warmer", name: "Wait for a warmer day", level: "Medium", like: "Daily Temperatures", call: "days_to_wait(temps)", text: "For each day, give back how many days you have to wait for a warmer one. If there is none, the answer for that day is 0.",
        tests: [[[[73, 74, 75, 71, 69, 72, 76, 73]], [1, 1, 4, 2, 1, 1, 0, 0]], [[[30, 20, 10]], [0, 0, 0]], [[[30, 40, 50]], [1, 1, 0]], [[[20, 20, 21]], [2, 1, 0]]],
        hints: ["Keep a pile of the days that are still waiting.", "A new day answers every waiting day on top that is colder.", "Put the places (i) on the pile, so that you can work out the distance."],
        solution: "def days_to_wait(temps):\n    answer = [0] * len(temps)\n    waiting = []\n    for today in range(len(temps)):\n        while waiting and temps[waiting[-1]] < temps[today]:\n            day = waiting.pop()\n            answer[day] = today - day\n        waiting.append(today)\n    return answer", why: "Each day goes on the pile once and comes off at most once. Comparing all days with each other would be O(n²).", speed: "O(n)" },
    ],
  },
  {
    id: "search",
    name: "Binary search",
    idea: "Look in the middle and throw half away.",
    lesson: `<p>You find a word in a dictionary by opening it in the middle. Is your word before or after? Then half of the pages are gone.</p>
<pre class="code">low = 0
high = len(numbers) - 1
while low <= high:
    middle = (low + high) // 2
    if numbers[middle] == target:
        return middle
    if numbers[middle] < target:
        low = middle + 1     # go right
    else:
        high = middle - 1    # go left
return -1                    # not here</pre>
<p><strong>When to use it:</strong> the data is <em>sorted</em>, or the question asks for the smallest number that is enough.</p>
<p>A million items need only about 20 looks. That is O(log n).</p>`,
    problems: [
      { id: "find", name: "Find the number", level: "Easy", like: "Binary Search", call: "find(numbers, target)", text: "The numbers are sorted, and none repeats. Give back the place of the target, or -1 if it isn't there.",
        tests: [[[[-1, 0, 3, 5, 9, 12], 9], 4], [[[-1, 0, 3, 5], 2], -1], [[[5], 5], 0], [[[], 1], -1], [[[1, 2, 3, 4], 1], 0], [[[1, 2, 3, 4], 4], 3]],
        hints: ["Use low and high for the part that is left.", "The loop goes on while low <= high.", "Always move past the middle: middle + 1 or middle - 1."],
        solution: "def find(numbers, target):\n    low = 0\n    high = len(numbers) - 1\n    while low <= high:\n        middle = (low + high) // 2\n        if numbers[middle] == target:\n            return middle\n        if numbers[middle] < target:\n            low = middle + 1\n        else:\n            high = middle - 1\n    return -1", why: "Half of what is left disappears at every step.", speed: "O(log n)" },
      { id: "first-bad", name: "The first broken version", level: "Easy", like: "First Bad Version", call: "first_broken(works)", text: "works[i] says if version i of an app works: True, True, False, False. Once one is broken, all later ones are too. Give back the place of the first broken one, or -1 if all work.",
        tests: [[[[true, true, false, false]], 2], [[[false, false]], 0], [[[true]], -1], [[[true, false]], 1], [[[true, true, true, true, false]], 4]],
        hints: ["If the middle one is broken, it may be the first. Note it and look to the left.", "If the middle one works, look to the right.", "Start with answer = -1."],
        solution: "def first_broken(works):\n    low = 0\n    high = len(works) - 1\n    answer = -1\n    while low <= high:\n        middle = (low + high) // 2\n        if works[middle]:\n            low = middle + 1\n        else:\n            answer = middle\n            high = middle - 1\n    return answer", why: "This \"note it, then keep looking\" version finds the first or last of many.", speed: "O(log n)" },
      { id: "reading", name: "Pages per day", level: "Medium", like: "Koko Eating Bananas", call: "slowest(books, days)", text: "You read one book at a time, at most p pages a day, and never start a second book on the same day. Give back the smallest p that finishes all books in time. There are at least as many days as books.",
        tests: [[[[3, 6, 7, 11], 8], 4], [[[30, 11, 23, 4, 20], 5], 30], [[[30, 11, 23, 4, 20], 6], 23], [[[5], 5], 1], [[[10], 1], 10]],
        hints: ["If p pages are enough, p + 1 are too. So the answers are sorted: no, no, yes, yes.", "Search between 1 and max(books).", "Days for one book: (pages + p - 1) // p, which rounds up."],
        solution: "def slowest(books, days):\n    low = 1\n    high = max(books)\n    while low < high:\n        p = (low + high) // 2\n        needed = sum((pages + p - 1) // p for pages in books)\n        if needed <= days:\n            high = p\n        else:\n            low = p + 1\n    return low", why: "You search the possible answers instead of a list. Companies love this one.", speed: "O(n log m), where m is the longest book" },
    ],
  },
  {
    id: "linked",
    name: "Linked lists",
    idea: "Every item only knows the next one.",
    lesson: `<p>A linked list is like a treasure hunt: each <strong>node</strong> has a value and a link to the next node. The last link is None.</p>
<pre class="code">node = head
while node:              # until the end
    print(node.value)
    node = node.next     # follow the link</pre>
<p>You get the first node, called the <strong>head</strong>. To make a node, write <code>Node(5)</code>. The tests draw a linked list as [1, 2, 3].</p>
<p><strong>Tip:</strong> draw boxes and arrows on paper. Save a link before you change it, or the rest of the list is lost.</p>`,
    problems: [
      { id: "length", name: "How long is the list?", level: "Easy", call: "length(head)", text: "Give back the number of nodes in the linked list. For an empty list, head is None.",
        tests: [[[[4, 8, 15]], 3], [[[]], 0], [[[1]], 1]], kinds: ["list"],
        hints: ["Start at head with a counter of 0.", "while node: count, then follow the link.", "node = node.next"],
        solution: "def length(head):\n    count = 0\n    node = head\n    while node:\n        count += 1\n        node = node.next\n    return count", why: "There is no len() for a linked list. You have to walk.", speed: "O(n)" },
      { id: "reverse", name: "Turn the list around", level: "Easy", like: "Reverse Linked List", call: "turn(head)", text: "Turn the linked list around and give back the new head. [1, 2, 3] becomes [3, 2, 1].",
        tests: [[[[1, 2, 3]], [3, 2, 1]], [[[]], []], [[[7]], [7]], [[[1, 2]], [2, 1]]], kinds: ["list"], gives: "list",
        hints: ["Each arrow has to point to the node before it.", "Remember the node before. It starts as None.", "Save node.next, change the arrow, then move both on."],
        solution: "def turn(head):\n    before = None\n    node = head\n    while node:\n        after = node.next\n        node.next = before\n        before = node\n        node = after\n    return before", why: "The three steps are always: save, turn, move on. This is asked very often, so practise until you can write it by heart.", speed: "O(n)" },
      { id: "middle", name: "The middle node", level: "Easy", like: "Middle of the Linked List", call: "middle(head)", text: "Give back the value of the middle node. With two middles, take the second one. Walk through the list only once. The list is never empty.",
        tests: [[[[1, 2, 3, 4, 5]], 3], [[[1, 2, 3, 4]], 3], [[[9]], 9], [[[1, 2]], 2]], kinds: ["list"],
        hints: ["Use two pointers: a slow one and a fast one.", "The fast one takes two steps when the slow one takes one.", "while fast and fast.next:"],
        solution: "def middle(head):\n    slow = head\n    fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n    return slow.value", why: "When the fast one is at the end, the slow one is halfway. The same trick finds out if a list goes round in a circle.", speed: "O(n)" },
      { id: "merge", name: "Join two sorted lists", level: "Easy", like: "Merge Two Sorted Lists", call: "join(a, b)", text: "Both linked lists are sorted. Join them into one sorted linked list and give back its head.",
        tests: [[[[1, 2, 4], [1, 3, 4]], [1, 1, 2, 3, 4, 4]], [[[], []], []], [[[], [0]], [0]], [[[5], [1, 2]], [1, 2, 5]]], kinds: ["list", "list"], gives: "list",
        hints: ["Start with a helper node, so that there is always something to link to.", "Link the smaller of the two heads, then move on in that list.", "When one list is empty, link all of the other one."],
        solution: "def join(a, b):\n    start = Node(0)\n    last = start\n    while a and b:\n        if a.value <= b.value:\n            last.next = a\n            a = a.next\n        else:\n            last.next = b\n            b = b.next\n        last = last.next\n    last.next = a or b\n    return start.next", why: "The helper node means that the first link needs no special case.", speed: "O(n + m)" },
    ],
  },
  {
    id: "trees",
    name: "Trees",
    idea: "Solve it for the left side, solve it for the right side, then combine.",
    lesson: `<p>In a <strong>binary tree</strong> every node has a <code>value</code>, a <code>left</code> and a <code>right</code>. A missing side is None.</p>
<p>A function that calls itself is called <strong>recursion</strong>. It needs two parts: when to stop, and how to use the answers of the smaller trees.</p>
<pre class="code">def add_all(tree):
    if tree is None:       # when to stop
        return 0
    return (tree.value
            + add_all(tree.left)
            + add_all(tree.right))</pre>
<p>Trust it: believe that the two smaller calls are right, and only think about this one node.</p>
<p>The tests write a tree row by row: [3, 9, 20] is a 3 with 9 on the left and 20 on the right.</p>`,
    problems: [
      { id: "depth", name: "How high is the tree?", level: "Easy", like: "Maximum Depth of Binary Tree", call: "height(tree)", text: "Give back how many nodes are on the longest way from the top to the bottom. An empty tree gives 0.",
        tests: [[[[3, 9, 20, null, null, 15, 7]], 3], [[[]], 0], [[[1]], 1], [[[1, null, 2]], 2]], kinds: ["tree"],
        hints: ["When does it stop? An empty tree has height 0.", "Ask both sides for their height.", "The answer is 1 more than the bigger one."],
        solution: "def height(tree):\n    if tree is None:\n        return 0\n    return 1 + max(height(tree.left), height(tree.right))", why: "Each node is visited once.", speed: "O(n)" },
      { id: "flip", name: "Flip the tree", level: "Easy", like: "Same Tree and Invert Binary Tree", call: "is_flipped(a, b)", text: "Give back True if tree b is the mirror picture of tree a: left and right are swapped everywhere.",
        tests: [[[[1, 2, 3], [1, 3, 2]], true], [[[1, 2, 3], [1, 2, 3]], false], [[[], []], true], [[[1], []], false], [[[1, 2, 3, 4], [1, 3, 2, null, null, null, 4]], true]], kinds: ["tree", "tree"],
        hints: ["Two empty trees are mirrors. One empty and one full are not.", "The two values have to be equal.", "Compare a.left with b.right, and a.right with b.left."],
        solution: "def is_flipped(a, b):\n    if a is None or b is None:\n        return a is b\n    return (a.value == b.value\n            and is_flipped(a.left, b.right)\n            and is_flipped(a.right, b.left))", why: "Two trees can be walked at the same time with one recursive function.", speed: "O(n)" },
      { id: "levels", name: "Row by row", level: "Medium", like: "Binary Tree Level Order Traversal", call: "rows(tree)", text: "Give back the values of the tree as a list of rows, from top to bottom and left to right.",
        tests: [[[[3, 9, 20, null, null, 15, 7]], [[3], [9, 20], [15, 7]]], [[[]], []], [[[1]], [[1]]], [[[1, 2, null, 3]], [[1], [2], [3]]]], kinds: ["tree"],
        hints: ["Keep a list with all nodes of this row. It starts with the top one.", "Write down their values, then collect all their children.", "The children are the next row. Stop when a row is empty."],
        solution: "def rows(tree):\n    answer = []\n    row = [tree] if tree else []\n    while row:\n        answer.append([node.value for node in row])\n        below = []\n        for node in row:\n            if node.left:\n                below.append(node.left)\n            if node.right:\n                below.append(node.right)\n        row = below\n    return answer", why: "This is called breadth-first search, or BFS. You will need it again for maps and graphs.", speed: "O(n)" },
      { id: "ordered", name: "Is it a search tree?", level: "Medium", like: "Validate Binary Search Tree", call: "is_search_tree(tree)", text: "In a search tree everything on the left of a node is smaller than it, and everything on the right is bigger. Give back True if that is so for the whole tree.",
        tests: [[[[2, 1, 3]], true], [[[5, 1, 4, null, null, 3, 6]], false], [[[]], true], [[[5, 4, 6, null, null, 3, 7]], false], [[[1, 1]], false]], kinds: ["tree"],
        hints: ["Comparing a node with its two children is not enough. Try [5, 4, 6, None, None, 3, 7].", "Give every node a lowest and a highest limit.", "Going left changes the highest limit, going right the lowest. Write a helper with low and high."],
        solution: "def is_search_tree(tree):\n    def check(node, low, high):\n        if node is None:\n            return True\n        if not low < node.value < high:\n            return False\n        return check(node.left, low, node.value) and check(node.right, node.value, high)\n    return check(tree, float(\"-inf\"), float(\"inf\"))", why: "The limits carry what the nodes above have decided.", speed: "O(n)" },
    ],
  },
  {
    id: "graphs",
    name: "Graphs and grids",
    idea: "Spread out from one place and mark where you have been.",
    lesson: `<p>A <strong>graph</strong> is places and the ways between them: a map, a maze, friends. The one rule is to mark each place, so that you never walk in circles.</p>
<pre class="code">from collections import deque

seen = {start}
queue = deque([start])
while queue:
    place = queue.popleft()       # the oldest first
    for friend in friends[place]:
        if friend not in seen:
            seen.add(friend)
            queue.append(friend)</pre>
<p>This is <strong>BFS</strong>. It goes out in rings, so it finds the <em>shortest</em> way.</p>
<p>In a grid the friends of a square are up, down, left and right. Check that they are still inside the grid.</p>`,
    problems: [
      { id: "reach", name: "Can they meet?", level: "Easy", like: "Find if Path Exists in Graph", call: "can_reach(roads, start, goal)", text: "roads is a dictionary: roads[\"A\"] is a list of the towns you can drive to from A. Give back True if you can get from start to goal.",
        tests: [[[{ A: ["B"], B: ["C"], C: [] }, "A", "C"], true], [[{ A: ["B"], B: [], C: ["A"] }, "A", "C"], false], [[{ A: ["A"] }, "A", "A"], true], [[{ A: ["B"], B: ["A"], C: [] }, "A", "C"], false]],
        hints: ["Use the code from the lesson.", "If the place you take out is the goal, return True.", "If the queue is empty and you never saw the goal, return False."],
        solution: "from collections import deque\n\ndef can_reach(roads, start, goal):\n    seen = {start}\n    queue = deque([start])\n    while queue:\n        town = queue.popleft()\n        if town == goal:\n            return True\n        for other in roads[town]:\n            if other not in seen:\n                seen.add(other)\n                queue.append(other)\n    return False", why: "The set seen stops you from driving in circles.", speed: "O(towns + roads)" },
      { id: "islands", name: "Count the islands", level: "Medium", like: "Number of Islands", call: "islands(grid)", text: "In the grid 1 is land and 0 is water. Land that touches on a side (not at a corner) is one island. Give back the number of islands.",
        tests: [[[[[1, 1, 0], [0, 1, 0], [0, 0, 1]]], 2], [[[[0]]], 0], [[[[1, 0, 1], [0, 1, 0], [1, 0, 1]]], 5], [[[[1, 1], [1, 1]]], 1]],
        hints: ["Look at every square. New land means a new island: count it.", "Then sink the whole island, so that you don't count it again.", "Write a helper sink(r, c): stop outside the grid or on water. Set the square to 0, then sink its four friends."],
        solution: "def islands(grid):\n    def sink(r, c):\n        if r < 0 or c < 0 or r >= len(grid) or c >= len(grid[0]) or grid[r][c] == 0:\n            return\n        grid[r][c] = 0\n        sink(r + 1, c)\n        sink(r - 1, c)\n        sink(r, c + 1)\n        sink(r, c - 1)\n\n    count = 0\n    for r in range(len(grid)):\n        for c in range(len(grid[0])):\n            if grid[r][c] == 1:\n                count += 1\n                sink(r, c)\n    return count", why: "Each square is sunk at most once. This is one of the most asked questions of all.", speed: "O(rows × columns)" },
      { id: "maze", name: "Shortest way out", level: "Medium", like: "Shortest Path in Binary Matrix", call: "way_out(maze)", text: "0 is free and 1 is a wall. Walk up, down, left or right from the top left to the bottom right square. Give back the smallest number of steps, or -1 if there is no way.",
        tests: [[[[[0, 0, 0], [1, 1, 0], [0, 0, 0]]], 4], [[[[0, 1], [1, 0]]], -1], [[[[0]]], 0], [[[[0, 0], [0, 0]]], 2], [[[[1, 0], [0, 0]]], -1]],
        hints: ["Shortest way means BFS with a queue.", "Put (row, column, steps) into the queue.", "The first time you take out the last square, its steps are the answer. Is the first square a wall?"],
        solution: "from collections import deque\n\ndef way_out(maze):\n    rows = len(maze)\n    columns = len(maze[0])\n    if maze[0][0] == 1:\n        return -1\n    queue = deque([(0, 0, 0)])\n    seen = {(0, 0)}\n    while queue:\n        r, c, steps = queue.popleft()\n        if r == rows - 1 and c == columns - 1:\n            return steps\n        for nr, nc in [(r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)]:\n            inside = 0 <= nr < rows and 0 <= nc < columns\n            if inside and maze[nr][nc] == 0 and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                queue.append((nr, nc, steps + 1))\n    return -1", why: "BFS visits near squares before far ones, so the first way it finds is the shortest.", speed: "O(rows × columns)" },
    ],
  },
  {
    id: "dp",
    name: "Dynamic programming",
    idea: "Use the answers to smaller questions, and never work one out twice.",
    lesson: `<p>It sounds scary, but it is one idea: if a big question is made of smaller ones, save the small answers.</p>
<pre class="code">ways = [0] * (n + 1)
ways[0] = 1              # the smallest answers
ways[1] = 1
for i in range(2, n + 1):
    ways[i] = ways[i - 1] + ways[i - 2]</pre>
<p>Ask yourself three things:</p>
<p>1. What does <code>ways[i]</code> mean, in words?<br>2. How do I get it from smaller ones?<br>3. Which answers do I know at the start?</p>
<p><strong>When to use it:</strong> the question asks <em>in how many ways</em>, or for the <em>best</em> total where each choice changes the next one.</p>`,
    problems: [
      { id: "stairs", name: "Climb the stairs", level: "Easy", like: "Climbing Stairs", call: "ways(stairs)", text: "You take 1 or 2 stairs at a time. Give back in how many ways you can climb the stairs.",
        tests: [[[3], 3], [[1], 1], [[2], 2], [[5], 8], [[40], 165580141]],
        hints: ["How can you arrive on stair 5? From stair 4 or from stair 3.", "So ways(5) = ways(4) + ways(3).", "Save the answers in a list. Plain recursion is too slow for 40."],
        solution: "def ways(stairs):\n    before, now = 1, 1\n    for i in range(stairs - 1):\n        before, now = now, before + now\n    return now", why: "Only the last two answers are needed, so two variables are enough.", speed: "O(n)" },
      { id: "no-neighbours", name: "Not next to each other", level: "Medium", like: "House Robber", call: "most(points)", text: "Choose numbers from the list, but never two next to each other. Give back the biggest total. No number is below 0.",
        tests: [[[[1, 2, 3, 1]], 4], [[[2, 7, 9, 3, 1]], 12], [[[5]], 5], [[[]], 0], [[[2, 1, 1, 2]], 4]],
        hints: ["At each number there are two choices: take it or leave it.", "Take it: its points plus the best total from two places back. Leave it: the best total so far.", "best = max(best_before, two_back + points)"],
        solution: "def most(points):\n    two_back = 0\n    best = 0\n    for number in points:\n        two_back, best = best, max(best, two_back + number)\n    return best", why: "After each number, best is the right answer for the list up to there.", speed: "O(n)" },
      { id: "best-part", name: "Best part of the list", level: "Medium", like: "Maximum Subarray", call: "best_part(numbers)", text: "Choose one or more numbers that are next to each other. Give back the biggest total. The list is never empty.",
        tests: [[[[-2, 1, -3, 4, -1, 2, 1, -5, 4]], 6], [[[1]], 1], [[[-3, -1, -2]], -1], [[[5, 4, -1, 7, 8]], 23]],
        hints: ["Ask at each number: what is the best part that ends here?", "Either it goes on from the part before, or it starts fresh.", "here = max(number, here + number). Keep the best of all."],
        solution: "def best_part(numbers):\n    here = numbers[0]\n    best = numbers[0]\n    for number in numbers[1:]:\n        here = max(number, here + number)\n        best = max(best, here)\n    return best", why: "A part with a total below 0 only pulls you down, so you drop it. This is called Kadane's algorithm.", speed: "O(n)" },
      { id: "coins", name: "Fewest coins", level: "Medium", like: "Coin Change", call: "fewest(coins, amount)", text: "You have as many of each coin as you like. Give back the smallest number of coins that makes the amount, or -1 if it can't be done.",
        tests: [[[[1, 2, 5], 11], 3], [[[2], 3], -1], [[[1], 0], 0], [[[1, 3, 4], 6], 2], [[[5, 10], 30], 3]],
        hints: ["Taking the biggest coin first doesn't always work. Try coins 1, 3, 4 and amount 6.", "best[a] is the fewest coins for amount a. best[0] is 0.", "For each coin: best[a] = min(best[a], best[a - coin] + 1)"],
        solution: "def fewest(coins, amount):\n    best = [0] + [float(\"inf\")] * amount\n    for a in range(1, amount + 1):\n        for coin in coins:\n            if coin <= a:\n                best[a] = min(best[a], best[a - coin] + 1)\n    return best[amount] if best[amount] != float(\"inf\") else -1", why: "Every amount is built from smaller amounts that are already solved.", speed: "O(amount × coins)" },
    ],
  },
];

export const PROBLEMS = STEPS.flatMap((step) => step.problems.map((problem) => ({ ...problem, step })));

// "total(prices)" becomes "total"
export const functionName = (problem) => problem.call.split("(")[0];

export const starterCode = (problem) => `def ${problem.call}:\n    # Write your code here\n    `;
