// camera.js
// Decides which part of the house picture is on the screen, and moves there.

import { middleOf, placeOf, WORLD } from "../art/scene.js";

const calm = matchMedia("(prefers-reduced-motion: reduce)");
let last;      // where the camera was, so that a new screen can start from there

const WHOLE = { x: 32, y: 236, width: 1240, height: 740 };
const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

// The view for the whole house, for one room, or for one task in that room.
export function viewOf(room, task) {
  if (!room) return WHOLE;
  const [x, y] = middleOf(room);
  if (!task) return { x, y: y + 20, width: 700, height: 520 };
  const [a, b] = placeOf(room, task);
  return { x: (x + a) / 2, y: (y + b) / 2 + 10, width: 560, height: 430 };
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
  if (!smooth || calm.matches) return look(target);

  function frame(now) {
    if (!svg.isConnected) return;
    const time = clamp((now - start) / 500, 0, 1);
    const eased = 1 - (1 - time) ** 3;
    look(target.map((goal, i) => from[i] + (goal - from[i]) * eased));
    if (time < 1) requestAnimationFrame(frame);
  }
  look(from);
  requestAnimationFrame(frame);
}
