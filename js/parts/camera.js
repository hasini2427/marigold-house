// camera.js
// Decides which part of the house picture is on the screen, and moves there.

import { middleOf, placeOf, WORLD } from "../art/scene.js";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
let turn = 0;
let last;      // where the camera was, so that a new screen can start from there

const WHOLE = { x: 330, y: 262, width: 1840, height: 1090 };
const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

// The view from far away. A phone is too small for the whole house, so there it
// shows a big part of it, on the side of one room.
export function farView(room) {
  if (innerWidth > 700) return WHOLE;
  const [x, y] = middleOf(room);
  return { x: WHOLE.x + (x - WHOLE.x) * 0.75, y: WHOLE.y + (y - WHOLE.y) * 0.4, width: 1000, height: 900 };
}

// The view for one room, or for one task in that room.
export function nearView(room, task) {
  const [x, y] = middleOf(room);
  if (!task) return { x, y: y + 20, width: 700, height: 520, near: true };
  const [a, b] = placeOf(room, task);
  return { x: (x + a) / 2, y: (y + b) / 2 + 10, width: 560, height: 430, near: true };
}

// Moves the picture with a finger or the mouse. onDrag gets the new middle.
export function dragCamera(box, onDrag) {
  let start;
  let dragged = false;
  box.addEventListener("pointerdown", (event) => {
    dragged = false;
    if (last) start = { id: event.pointerId, x: event.clientX, y: event.clientY, view: [...last] };
  });
  box.addEventListener("pointermove", (event) => {
    if (start?.id !== event.pointerId || !event.buttons) return;
    const [dx, dy] = [event.clientX - start.x, event.clientY - start.y];
    if (!dragged && Math.hypot(dx, dy) < 8) return;      // a tap is never quite still
    if (!dragged) box.setPointerCapture(event.pointerId);
    dragged = true;
    const [x, y, w, h] = start.view;
    onDrag({ x: x + w / 2 - (dx * w) / box.clientWidth, y: y + h / 2 - (dy * h) / box.clientHeight, width: w, height: h });
  });
  for (const type of ["pointerup", "pointercancel"]) box.addEventListener(type, () => (start = undefined));
  // The click at the end of a drag is not a tap.
  box.addEventListener("click", (event) => dragged && event.stopImmediatePropagation());
}

export function moveCamera(svg, { x, y, width, height }, { smooth = true, shift = 0 } = {}) {
  // Make the view as wide or as high as the screen needs, but stay in the picture.
  const { clientWidth, clientHeight } = svg.parentElement;
  const ratio = clientWidth / clientHeight;
  const w = Math.min(Math.max(width, height * ratio), WORLD.width, WORLD.height * ratio);
  const h = w / ratio;
  const target = [
    clamp(x - w / 2 + w * shift, WORLD.x, WORLD.x + WORLD.width - w),
    clamp(y - h / 2, WORLD.y, WORLD.y + WORLD.height - h), w, h,
  ];
  // Keep the room names readable on a small screen.
  svg.style.setProperty("--pin", Math.max(1, (0.66 * w) / clientWidth).toFixed(2));
  const from = last ?? target;
  const start = performance.now();
  const look = (view) => { last = view; svg.setAttribute("viewBox", view.map((n) => n.toFixed(1)).join(" ")); };
  // A newer move stops an older one.
  const mine = (turn += 1);
  if (!smooth || calm.matches) return look(target);

  function frame(now) {
    if (!svg.isConnected || mine !== turn) return;
    const time = clamp((now - start) / 500, 0, 1);
    const eased = 1 - (1 - time) ** 3;
    look(target.map((goal, i) => from[i] + (goal - from[i]) * eased));
    if (time < 1) requestAnimationFrame(frame);
  }
  look(from);
  requestAnimationFrame(frame);
}
