// iso.js
// Tools for drawing in 3D, seen from above at an angle (an "isometric" view).
//
// The house is a grid. x goes down to the right, y goes down to the left and
// z goes up. at() turns a place on the grid into a point on the screen.

const [WIDE, DEEP, HIGH] = [32, 16, 34];   // how many pixels one step is

export const at = (x, y, z = 0) => [(x - y) * WIDE, (x + y) * DEEP - z * HIGH];

const points = (corners) => corners.map((corner) => at(...corner).map((n) => n.toFixed(1)).join(" ")).join("L");
export const face = (corners, fill, more = "") => `<path d="M${points(corners)}z" fill="${fill}" stroke="${fill}" stroke-width="1.5" stroke-linejoin="round" ${more}/>`;

// A block. It shows three sides: the top (light), the left and the right (dark).
// x, y and z are its back corner. w, d and h are its size.
export function block(x, y, z, w, d, h, { top, left, right }) {
  const [X, Y, Z] = [x + w, y + d, z + h];
  return face([[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], left)
    + face([[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]], right)
    + face([[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], top);
}

// Flat drawings, tilted to lie on one side of a block. One unit is one step of
// the grid, and 0,0 is the top left corner of the drawing.
const tilt = (a, b, c, d, place, art) => `<g transform="matrix(${a} ${b} ${c} ${d} ${place.map((n) => n.toFixed(1)).join(" ")})">${art}</g>`;
export const onLeft = (x, y, z, art) => tilt(WIDE, DEEP, 0, HIGH, at(x, y, z), art);
export const onRight = (x, y, z, art) => tilt(WIDE, -DEEP, 0, HIGH, at(x, y, z), art);
export const onFloor = (x, y, z, art) => tilt(WIDE, DEEP, -WIDE, DEEP, at(x, y, z), art);

// A circle that lies flat, and a round block such as a pot or a table top.
export function disc(x, y, z, r, fill, more = "") {
  const [cx, cy] = at(x, y, z);
  return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(r * 45).toFixed(1)}" ry="${(r * 22.6).toFixed(1)}" fill="${fill}" ${more}/>`;
}
export function drum(x, y, z, r, h, { top, left }, R = r) {
  const [[cx, low], [, high]] = [at(x, y, z), at(x, y, z + h)];
  const [a, b] = [r * 45, R * 45];
  return `<path d="M${cx - a} ${low}A${a} ${a / 2} 0 0 0 ${cx + a} ${low}L${cx + b} ${high}H${cx - b}z" fill="${left}"/><path d="M${cx + a * 0.3} ${low + a * 0.475}A${a} ${a / 2} 0 0 0 ${cx + a} ${low}L${cx + b} ${high}H${cx + b * 0.3}z" fill="#3a2010" opacity=".14"/>` + disc(x, y, z + h, R, top);
}

// Mixes two colours: 0 gives the first, 1 gives the second.
export function mix(one, two, amount) {
  const parts = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const other = parts(two);
  return `#${parts(one).map((n, i) => Math.round(n + (other[i] - n) * amount).toString(16).padStart(2, "0")).join("")}`;
}

// The three sides of a block in one colour.
export const shades = (colour) => ({ top: mix(colour, "#ffffff", 0.28), left: colour, right: mix(colour, "#4a2a14", 0.2) });
