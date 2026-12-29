// lessons-trading.js
// The trading section: theory lessons.
// See learning.js for how a lesson works. Prices are in made-up "coins".
//
// A chart is a list of candles: [open, highest, lowest, close].

// Makes simple candles from a list of closing prices.
const candles = (closes) => closes.slice(1).map((close, i) => {
  const open = closes[i];
  return [open, Math.max(open, close) + 0.6, Math.min(open, close) - 0.6, close];
});

const UP = candles([20, 22, 21, 24, 23, 26, 25, 28, 27, 30]);
const DOWN = candles([30, 28, 29, 26, 27, 24, 25, 22, 23, 20]);
const SIDEWAYS = candles([24, 26, 24, 22, 24, 26, 24, 22, 24, 25]);

export const TRADING_LESSONS = {
  shares: {
    title: "A slice", topic: "What a share is",
    learned: "A share is a small piece of a company. Its price can rise or fall, and nobody knows which for sure.",
    steps: [
      { teach: ["A <strong>share</strong>, or <strong>stock</strong>, is a small piece of a company. If a company is a cake, a share is one thin slice.", "Companies sell shares to raise money. People buy them hoping the slice will be worth more later."] },
      { ask: "If you own one share, what do you own?", options: ["A small piece of the company", "A loan to the company", "A product it sells"], why: "Shareholders are part-owners, even with just one share." },
      { teach: ["You can gain in two ways. The price can rise, so you sell for more than you paid. Some companies also share their profit with owners, which is called a <strong>dividend</strong>.", "You can also <strong>lose</strong>. The price can fall, even to zero."], code: "Bought 1 share for 20 coins\nSold it for         26 coins\nGain                 6 coins" },
      { ask: "What is a dividend?", options: ["A part of the profit paid to shareholders", "A fee for selling", "A fall in the price"], why: "Not every company pays one, and it can be stopped at any time." },
      { type: "You buy 1 share for 50 coins and sell it for 42. How many coins did you lose?", answer: "8", why: "50 minus 42 is 8." },
      { ask: "Can anyone be certain that a share will go up?", options: ["No, nobody can be certain", "Yes, experts can", "Yes, if it went up yesterday"], why: "If someone promises you a sure profit, be suspicious." },
    ],
  },

  market: {
    title: "The market", topic: "Exchanges, brokers, bid and ask",
    learned: "Buyers and sellers meet on an exchange, and you reach it through a broker. The gap between bid and ask is the spread.",
    steps: [
      { teach: ["Shares are bought and sold on a <strong>stock exchange</strong>. It is a marketplace that is only open at certain hours.", "You can't walk in yourself. A <strong>broker</strong> is the company or app that sends your orders to the exchange."] },
      { ask: "What does a broker do?", options: ["Sends your orders to the exchange", "Decides the price of a share", "Guarantees a profit"], why: "Use one that is officially licensed in your country. You can check this on the regulator's website." },
      { teach: ["There are always two prices. The <strong>bid</strong> is the most a buyer will pay. The <strong>ask</strong> is the least a seller will accept.", "The gap between them is the <strong>spread</strong>. It is a hidden cost: you usually buy at the ask and sell at the bid."], code: "Bid     19.90   (buyers)\nAsk     20.10   (sellers)\nSpread   0.20" },
      { type: "The bid is 30 and the ask is 32. What is the spread?", answer: "2", why: "32 minus 30 is 2. If you bought and sold at once, you would lose that." },
      { ask: "You want to buy right now. Which price do you usually pay?", options: ["The ask", "The bid", "The average of the last year"], why: "To buy at once, you accept what the sellers are asking." },
    ],
  },

  prices: {
    title: "Why it moves", topic: "Supply, demand and news",
    learned: "Prices move when buyers and sellers disagree. What people expect matters as much as what happens.",
    steps: [
      { teach: ["A price moves because of <strong>supply and demand</strong>. If more people want to buy than sell, the price goes up. If more want to sell, it goes down."] },
      { ask: "Many people rush to sell a share. What usually happens to its price?", options: ["It falls", "It rises", "It stays the same"], why: "Sellers have to accept less to find a buyer." },
      { teach: ["Today's price already includes what people <strong>expect</strong>. So good news can still make a price fall, if people hoped for even better news.", "Profits, interest rates, world events and simple fear can all move a price."] },
      { ask: "A company reports good profits, but its share price falls. Why could that be?", options: ["People expected even better", "Profits always lower the price", "The exchange made a mistake"], why: "The price moves on the surprise, not only on the news." },
      { teach: ["How much a price jumps around is called <strong>volatility</strong>. High volatility means bigger possible gains <strong>and</strong> bigger possible losses."], chart: candles([24, 29, 21, 30, 20, 28, 19, 27]) },
      { ask: "What does high volatility mean?", options: ["The price makes big moves", "The price only goes up", "The company is large"], why: "Volatility measures the size of the moves, not their direction." },
    ],
  },

  orders: {
    title: "Your order", topic: "Orders, fees and real profit",
    learned: "A market order is fast, and a limit order controls the price. Real profit is what is left after the fees.",
    steps: [
      { teach: ["A <strong>market order</strong> means “buy now, at whatever the price is”. It is fast, but the price can slip.", "A <strong>limit order</strong> means “buy only at this price or better”. You control the price, but the order might never happen."] },
      { ask: "You want to pay 20 coins at most. Which order do you use?", options: ["A limit order", "A market order", "Any order"], why: "A limit order never pays more than your limit." },
      { teach: ["Every trade can cost money: the broker's fee, the spread and tax. Fees are small, but they add up if you trade often."], code: "Buy  10 shares at 20 = 200\nSell 10 shares at 22 = 220\nGain before fees     =  20\nTwo fees of 2        =   4\nReal gain            =  16" },
      { type: "You buy 10 shares at 5 coins and sell them at 7. There are two fees of 1 coin. What is your real gain?", answer: "18", why: "The gain is 10 × 2 = 20. Take away two fees of 1, and 18 is left." },
      { ask: "Who pays the most in fees?", options: ["Someone who trades many times a day", "Someone who trades once a year", "Someone who only watches"], why: "Every order costs something, whether it wins or loses." },
      { order: "Put the steps of a trade in order.", lines: ["Decide how much you can afford to lose", "Place the order to buy", "Sell the shares", "Work out the gain after fees"], why: "The risk comes first, before any money moves." },
    ],
  },

  candlesticks: {
    title: "Candles", topic: "Reading a candlestick",
    learned: "One candle shows four prices: open, high, low and close.",
    steps: [
      { teach: ["Traders read prices with <strong>candlesticks</strong>. Each candle is one stretch of time, such as a day.", "The thick part is the <strong>body</strong>. It runs from the first price, the <strong>open</strong>, to the last price, the <strong>close</strong>."], chart: [[20, 27, 18, 25]], names: true },
      { teach: ["The thin lines are called <strong>wicks</strong>. They reach to the <strong>highest</strong> and <strong>lowest</strong> price of the day.", "Here, a gold candle closed higher than it opened, and a purple one closed lower. Most apps use green and red."], chart: [[20, 28, 18, 25], [25, 28, 18, 21]], names: true },
      { ask: "This candle opened at 20 and closed at 26. What happened that day?", chart: [[20, 28, 18, 26]], options: ["The price rose", "The price fell", "Nothing changed"], why: "The close is above the open, so the price rose." },
      { ask: "What does the top of the upper wick show?", chart: [[22, 30, 20, 24]], options: ["The highest price", "The closing price", "The number of buyers"], why: "The price touched that point, but did not stay there." },
      { ask: "A candle has a long upper wick and a small body. What does it tell you?", chart: [[21, 30, 20, 22]], options: ["The price went high, then came back down", "The price stayed high all day", "The price will rise tomorrow"], why: "It tells you what happened. It can't promise what comes next." },
    ],
  },

  trends: {
    title: "Direction", topic: "Trends and time",
    learned: "A trend is the general direction. It can be up, down or sideways, and it can end at any moment.",
    steps: [
      { teach: ["A <strong>trend</strong> is the general direction of a price. In an <strong>uptrend</strong>, the highs and the lows both keep getting higher."], chart: UP },
      { ask: "What kind of trend is this?", chart: DOWN, options: ["A downtrend", "An uptrend", "Sideways"], why: "The highs and the lows keep getting lower." },
      { ask: "And this one?", chart: SIDEWAYS, options: ["Sideways", "An uptrend", "A downtrend"], why: "The price goes up and down between the same two levels." },
      { teach: ["The same share can rise today and still be falling this year. That is why traders choose a <strong>timeframe</strong> first: a minute, a day, a week.", "A trend can end without warning. “It has gone up all week” is not a reason that it must go up tomorrow."] },
      { ask: "A share has risen for five days. What do you know about tomorrow?", options: ["Nothing for certain", "It will rise again", "It must fall"], why: "Past prices describe the past. Believing that it must turn, or must go on, is a common trap." },
    ],
  },

  levels: {
    title: "Floor, ceiling", topic: "Support, resistance and volume",
    learned: "Support is a floor and resistance is a ceiling. Both can break. Volume shows how many shares were traded.",
    steps: [
      { teach: ["Sometimes a price keeps bouncing up from the same low level. That floor is called <strong>support</strong>.", "A ceiling that it keeps failing to pass is called <strong>resistance</strong>."], chart: SIDEWAYS, lines: [{ price: 26.6, name: "resistance" }, { price: 21.4, name: "support" }] },
      { ask: "The price keeps bouncing up from 21. What is 21 called?", options: ["Support", "Resistance", "Spread"], why: "Support holds a price up, like a floor." },
      { teach: ["Floors and ceilings are not walls. They are places where many people decided to buy or sell before.", "When the price goes through one, it is called a <strong>breakout</strong>. Some breakouts go on, and many turn back."] },
      { ask: "Will support always hold?", options: ["No, it can break at any time", "Yes, that is why it is called support", "Yes, if it held three times"], why: "This is why traders plan what to do if they are wrong." },
      { teach: ["<strong>Volume</strong> is how many shares were traded. A big move with high volume means many people took part. With low volume, a few people moved the price."] },
      { ask: "What does volume count?", options: ["Shares traded", "Coins earned", "How loud the traders are"], why: "It shows how much activity is behind a move." },
    ],
  },

  averages: {
    title: "Smooth line", topic: "Moving averages and their limits",
    learned: "A moving average smooths the price. Every indicator is made from past prices, so none can see the future.",
    steps: [
      { teach: ["Prices are jumpy. A <strong>moving average</strong> is the average of the last few closes, drawn as a smooth line."], code: "Last 3 closes: 20, 22, 24\nAverage: (20 + 22 + 24) / 3 = 22" },
      { type: "The last 3 closes are 10, 11 and 15. What is the average?", answer: "12", why: "10 + 11 + 15 = 36, and 36 / 3 = 12." },
      { teach: ["When the price is above a rising average, people often say the trend is up. But look closely: the line always turns <strong>after</strong> the price does."], chart: candles([20, 22, 24, 26, 28, 30, 27, 24, 21, 19]), average: 3 },
      { ask: "Why does the average turn late?", options: ["It is made from past prices", "It is broken", "It is drawn by hand"], why: "Old prices are still inside the average, so they slow it down." },
      { teach: ["Tools like this are called <strong>indicators</strong>. They help you describe a chart. If any of them could predict the future, everyone would use it, and it would stop working."] },
      { ask: "Someone sells a “secret indicator that always wins”. What is it?", options: ["Almost certainly a scam", "A good investment", "A new law"], why: "A person with a machine that always wins would have no need to sell it." },
    ],
  },

  losses: {
    title: "The hole", topic: "Percentages and why losses hurt",
    learned: "After a loss you need a bigger gain to get back, so protecting your money comes first.",
    steps: [
      { teach: ["Traders measure gains and losses in <strong>per cent</strong>, because 5 coins means a lot on 10 and very little on 1000."], code: "Bought at 50, now 55\nGain: 5 / 50 = 10%" },
      { type: "You bought at 100 and the price is now 80. What per cent did you lose? Type only the number.", answer: "20", why: "You lost 20 out of 100, which is 20%." },
      { teach: ["Losses are harder to climb out of than they look. If you lose half, you have to <strong>double</strong> what is left just to get back."], code: "Lose 10%  ->  need  11% to recover\nLose 25%  ->  need  33% to recover\nLose 50%  ->  need 100% to recover" },
      { ask: "You have 100 coins and lose 50%. Then you gain 50%. How many do you have?", options: ["75", "100", "125"], why: "100 becomes 50. Half of 50 is 25, so you end with 75." },
      { ask: "What is a trader's first job?", options: ["Not losing too much", "Being right every time", "Trading as often as possible"], why: "Even skilled traders are wrong a lot. Small losses let you keep playing." },
    ],
  },

  risk: {
    title: "The exit", topic: "Stop losses and position size",
    learned: "Choose your exit before you buy. Shares to buy = coins you can risk ÷ loss per share.",
    steps: [
      { teach: ["A <strong>stop loss</strong> is an order that sells for you if the price falls to a level you chose. You decide it <strong>before</strong> you buy, while you are calm.", "It is not perfect. If the price jumps past it, you may sell for less."], chart: candles([22, 24, 23, 25, 24, 26]), lines: [{ price: 21, name: "stop" }] },
      { ask: "When should you choose your stop loss?", options: ["Before you buy", "When you start to panic", "After you sell"], why: "Fear and hope are bad advisers once your money is in." },
      { teach: ["Many traders risk only a small part of their money on one trade, often 1% or 2%. With 1000 coins, 2% is 20 coins.", "That tells you how many shares to buy."], code: "Buy at 20, stop at 18: lose 2 per share\nMost I can lose: 20 coins\nShares: 20 / 2 = 10" },
      { type: "You can risk 30 coins. You buy at 50 and your stop is at 47. How many shares?", answer: "10", why: "You would lose 3 on each share, and 30 / 3 = 10." },
      { ask: "Your stop is far from the price. How does that change the number of shares?", options: ["You buy fewer", "You buy more", "It makes no difference"], why: "A bigger loss per share means fewer shares for the same risk." },
      { order: "Put a careful trade in order.", lines: ["Choose where to get out if you are wrong", "Work out how many shares fit your risk", "Buy the shares", "Follow the plan"], why: "The exit comes first, and the number of shares comes from it." },
    ],
  },

  spread: {
    title: "Many baskets", topic: "Diversification and investing",
    learned: "Spreading your money lowers the damage from one bad choice. Investing is slow, and trading is fast.",
    steps: [
      { teach: ["Putting all your money in one share is dangerous. Spreading it over many is called <strong>diversification</strong>: if one basket falls, not every egg breaks."] },
      { ask: "Which is the most diversified?", options: ["Shares in 100 different companies", "One very famous company", "Two companies that make the same thing"], why: "Different companies are less likely to fall for the same reason." },
      { teach: ["An <strong>index</strong> follows a whole group of companies. An <strong>index fund</strong> lets you buy a little of all of them at once, usually for a low fee.", "It can still fall when the whole market falls."] },
      { teach: ["<strong>Trading</strong> means buying and selling often, to gain from short moves. <strong>Investing</strong> means holding for years while companies grow.", "Trading takes more time, more fees and more stress. Many professionals fail to beat a simple index fund over many years."] },
      { ask: "Who holds for years?", options: ["An investor", "A day trader", "A broker"], why: "A day trader buys and sells within one day." },
      { ask: "Can a diversified fund lose value?", options: ["Yes, if the whole market falls", "No, never", "Only at weekends"], why: "Diversification lowers risk. It does not remove it." },
    ],
  },

  traps: {
    title: "The traps", topic: "Leverage, feelings and scams",
    learned: "Borrowed money makes losses bigger, feelings make bad plans, and “guaranteed profit” means a scam.",
    steps: [
      { teach: ["<strong>Leverage</strong> is trading with borrowed money. With 10 times leverage, a 10% fall wipes out everything you put in. Sometimes you can even owe more.", "Futures and options can work like this too. They are not for beginners."], code: "Your money: 100   Borrowed: 900\nPrice falls 10%  ->  you lose 100" },
      { ask: "What does leverage do?", options: ["Makes gains and losses bigger", "Makes trading safe", "Removes the fees"], why: "It works in both directions, and one bad day can end everything." },
      { teach: ["Your own feelings are a trap too. <strong>FOMO</strong>, the fear of missing out, makes people buy when the price is already high. <strong>Revenge trading</strong> means trying to win a loss back at once.", "Studies in several countries have found that most day traders lose money."] },
      { ask: "You just lost a trade and feel angry. What is the best next step?", options: ["Stop, and look at it again tomorrow", "Trade twice as much", "Borrow money"], why: "Angry trades are rarely planned trades." },
      { teach: ["Scammers love beginners. Warning signs: guaranteed profit, pressure to hurry, a “tips” group from strangers, or someone asking for your password.", "Never trade with money you need, and never with money you borrowed."] },
      { ask: "A stranger online promises 5% profit every day. What do you do?", options: ["Block them. It is a scam", "Send a little to test it", "Invite your friends"], why: "Real profits are never guaranteed. Letting you take out a small sum first is part of the trick." },
    ],
  },
};
