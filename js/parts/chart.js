// chart.js
// Draws a candlestick chart as SVG.
// candles  a list of [open, highest, lowest, close]
// lines    prices to mark, such as { price: 21, name: "stop" }
// average  draws a moving average of this many closes
// names    writes open, high, low and close beside each candle

const WIDTH = 300;
const HEIGHT = 180;
const RIGHT = 38;    // space for the prices

export function chartSVG(candles, { lines = [], average = 0, names = false } = {}) {
  const prices = [...candles.flatMap(([, high, low]) => [high, low]), ...lines.map((line) => line.price)];
  const top = Math.max(...prices);
  const bottom = Math.min(...prices);
  const y = (price) => 14 + ((top - price) / (top - bottom)) * (HEIGHT - 28);
  const step = (WIDTH - RIGHT) / Math.max(candles.length, names ? 2 : 6);
  const width = Math.min(step * 0.6, 34);
  const x = (index) => (index + (names ? 0.3 : 0.5)) * step;   // leave room for the names

  const grid = [top, (top + bottom) / 2, bottom].map((price) => `
    <path d="M0 ${y(price)}H${WIDTH - RIGHT}" class="chart-grid"/>
    <text x="${WIDTH - RIGHT + 6}" y="${y(price) + 5}">${price.toFixed(1)}</text>`).join("");

  // Rising candles are hollow and falling ones are solid, so colour is not the only clue.
  const bodies = candles.map(([open, high, low, close], i) => `
    <g class="${close >= open ? "chart-up" : "chart-down"}">
      <path d="M${x(i)} ${y(high)}V${y(Math.max(open, close))}M${x(i)} ${y(Math.min(open, close))}V${y(low)}"/>
      <rect x="${x(i) - width / 2}" y="${y(Math.max(open, close))}" width="${width}" height="${Math.max(2, Math.abs(y(open) - y(close)))}"/>
    </g>`).join("");

  const labels = !names ? "" : candles.map(([open, high, low, close], i) =>
    Object.entries({ open, high, low, close }).map(([name, price]) =>
      `<text x="${x(i) + width / 2 + 6}" y="${y(price) + 4}">${name}</text>`).join("")).join("");

  const marks = lines.map(({ price, name }) => `
    <path d="M0 ${y(price)}H${WIDTH - RIGHT}" class="chart-line"/>
    <text x="4" y="${y(price) - 5}" class="chart-name">${name}</text>`).join("");

  const averages = candles.map((_, i) => {
    const last = candles.slice(i - average + 1, i + 1);
    return i >= average - 1 && `${x(i)},${y(last.reduce((sum, candle) => sum + candle[3], 0) / average)}`;
  }).filter(Boolean);

  const first = candles[0][0].toFixed(1);
  const last = candles.at(-1)[3].toFixed(1);
  return `
    <svg class="chart" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img"
      aria-label="Price chart of ${candles.length} candles. It starts at ${first} and ends at ${last}. Highest ${top.toFixed(1)}, lowest ${bottom.toFixed(1)}.">
      ${grid}${bodies}${labels}${marks}
      ${average ? `<polyline points="${averages.join(" ")}" class="chart-average"/>` : ""}
    </svg>`;
}
