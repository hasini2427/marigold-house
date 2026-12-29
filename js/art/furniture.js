// furniture.js
// Everything that can stand in a room. Each function gets a colour set
// (see colours.js) and returns SVG shapes. The point 0,0 is where the object
// touches the floor, in the middle, so rooms.js can place it easily.

const shadow = (width, y = 0) => `<ellipse cx="0" cy="${y}" rx="${width}" ry="${width * 0.11}" fill="#4a2a14" opacity=".22"/>`;
const box = (x, y, w, h, r, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const shine = (d, width = 6, opacity = 0.45) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
// Fire, light and water: hidden while the object is still old (see house.css).
const alive = (shapes) => `<g class="alive">${shapes}</g>`;
const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");

// ---- living room ----

export const sofa = (p) => `${shadow(235)}
  ${[-185, 165].map((x) => box(x, -26, 20, 28, 5, p.m)).join("")}
  <path d="M-190-60V-150q0-48 50-50 70-14 140-14t140 14q50 2 50 50v90z" fill="${p.a}"/>
  <path d="M-190-60V-150q0-48 50-50 70-14 140-14t140 14q50 2 50 50" fill="none" stroke="${p.b}" stroke-width="5"/>
  <path d="M0-212V-92" stroke="${p.b}" stroke-width="4"/>
  ${[[-95, -158], [95, -158], [-140, -128], [-50, -128], [50, -128], [140, -128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${p.b}"/>`).join("")}
  ${box(-172, -106, 170, 50, 18, p.c)}${box(2, -106, 170, 50, 18, p.c)}
  ${box(-176, -66, 352, 48, 12, p.a)}<path d="M-170-24H170" stroke="${p.b}" stroke-width="8" stroke-linecap="round"/>
  ${[-1, 1].map((side) => `<path d="M${side * 160}-20V-112q0-34 ${side * 32}-34t${side * 34} 34V-20q0 6 ${side * -6} 6h${side * -52}z" fill="${p.a}" stroke="${p.b}" stroke-width="5" stroke-linejoin="round"/><circle cx="${side * 193}" cy="-112" r="17" fill="${p.c}"/>`).join("")}
  <g transform="rotate(-14 -112 -126)">${box(-146, -160, 68, 64, 14, "#fff7e6")}<path d="M-146-128h68M-112-160v64" stroke="#f0a04b" stroke-width="6"/></g>
  <g transform="rotate(12 114 -126)">${box(80, -158, 66, 62, 14, "#6cc3b0")}<circle cx="113" cy="-127" r="13" fill="#fff7e6"/></g>
  ${shine("M-150-186q60-12 120-13")}${shine("M-160-94h110", 5)}${shine("M16-94h110", 5)}`;

export const fireplace = (p) => `${shadow(170)}
  ${box(-150, -16, 300, 18, 4, p.b)}
  ${box(-130, -236, 260, 222, 6, p.a)}
  ${repeat(9, (row) => repeat(5, (i) => box(-128 + i * 54 - (row % 2) * 24 + 2, -232 + row * 24, 48, 19, 3, (row * 3 + i) % 4 ? p.a : p.c, `stroke="${p.b}" stroke-width="2" clip-path="inset(0)"`))).replaceAll('clip-path="inset(0)"', "")}
  ${box(-150, -236, 22, 222, 0, p.c)}${box(128, -236, 22, 222, 0, p.c)}
  <path d="M-84-14V-116q0-70 84-70t84 70v102z" fill="#3a2320"/><path d="M-84-14V-116q0-70 84-70t84 70v102" fill="none" stroke="${p.b}" stroke-width="9"/>
  ${alive(`<ellipse cx="0" cy="-60" rx="70" ry="58" fill="#ff9d3b" opacity=".3"/>
  <path d="M0-128q46 44 34 78-10 28-34 28t-34-28q-8-24 10-44 4 16 14 18-2-30 10-52z" fill="#ff8a2b"/><path d="M4-88q22 26 14 44-6 16-18 16t-18-16q-4-14 6-24 6 8 10 6 0-14 6-26z" fill="#ffe07a"/>`)}
  <path d="M-52-22l98-14M-46-36l98 14" stroke="#7a4524" stroke-width="13" stroke-linecap="round"/>
  ${box(-168, -262, 336, 28, 8, p.m)}${shine("M-154-254H120", 5, 0.4)}
  <path d="M-112-262q-22-14-14-38 6-12 0-22h28q-6 10 0 22 8 24-14 38z" fill="#5fb0dc"/>
  ${[[-122, -340, "#ff9d3b"], [-104, -352, "#f7c945"], [-92, -334, "#ee8098"]].map(([x, y, c]) => `<path d="M-111-318L${x} ${y}" stroke="#4f8a2b" stroke-width="4"/><circle cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x}" cy="${y}" r="5" fill="#8a4b14"/>`).join("")}
  <circle cx="0" cy="-298" r="34" fill="#fff8ea" stroke="${p.m}" stroke-width="9"/><path d="M0-316v18l12 8" stroke="#5b3a22" stroke-width="5" fill="none" stroke-linecap="round"/>
  ${[96, 122].map((x, i) => `${box(x - 7, -298 + i * 12, 14, 36 - i * 12, 3, "#fff3d6")}<path d="M${x}-${318 - i * 12}q8 10 0 16-8-6 0-16z" fill="#ffb02e"/>`).join("")}`;

export const lamp = (p) => `${shadow(52)}
  <ellipse cx="0" cy="-6" rx="42" ry="10" fill="${p.m}"/><path d="M0-8V-230" stroke="${p.m}" stroke-width="10"/>
  ${alive('<circle cx="0" cy="-250" r="120" fill="#ffe9a3" opacity=".28"/>')}
  <path d="M-38-318h76l32 96h-140z" fill="${p.a}"/><path d="M-38-318h22l-14 96h-40z" fill="${p.c}"/><path d="M-70-222h140" stroke="${p.b}" stroke-width="8" stroke-linecap="round"/>
  ${repeat(9, (i) => `<circle cx="${-64 + i * 16}" cy="-212" r="4" fill="${p.b}"/>`)}<path d="M20-222v34" stroke="${p.m}" stroke-width="3"/><circle cx="20" cy="-184" r="5" fill="${p.m}"/>`;

export const plant = (p) => {
  const leaf = (angle, length, fill) => `<g transform="translate(0 -92) rotate(${angle})"><path d="M0 0V${-length + 30}" stroke="#4f8a2b" stroke-width="6"/><path d="M0 ${-length}q38 30 30 72-8 26-30 30-22-4-30-30-8-42 30-72z" fill="${fill}"/><path d="M0 ${-length + 8}v88M0 ${-length + 42}l18-14M0 ${-length + 42}l-18-14M0 ${-length + 66}l22-14M0 ${-length + 66}l-22-14" stroke="#fff" stroke-width="3" opacity=".35" fill="none"/></g>`;
  return `${shadow(70)}
  ${leaf(-62, 150, "#5da63a")}${leaf(62, 150, "#5da63a")}${leaf(-34, 196, "#74bd4b")}${leaf(34, 190, "#69b242")}${leaf(0, 230, "#86cc58")}${leaf(-84, 110, "#74bd4b")}${leaf(84, 112, "#86cc58")}
  <path d="M-56-104H56L42-8q-1 8-10 8h-64q-9 0-10-8z" fill="${p.a}"/><path d="M-56-104h22l10 104h-8q-9 0-10-8z" fill="${p.c}" opacity=".7"/>${box(-64, -116, 128, 24, 9, p.b)}
  <path d="M-46-54H46" stroke="#fff" stroke-width="8" stroke-dasharray="2 15" stroke-linecap="round" opacity=".8"/>`;
};

export const rug = (p) => `<ellipse cx="0" cy="4" rx="312" ry="78" fill="#4a2a14" opacity=".16"/>
  <ellipse cx="0" cy="0" rx="306" ry="74" fill="${p.b}"/><ellipse cx="0" cy="-3" rx="294" ry="69" fill="${p.a}"/>
  <ellipse cx="0" cy="-3" rx="250" ry="57" fill="none" stroke="#fff7e6" stroke-width="9" stroke-dasharray="22 14"/>
  <ellipse cx="0" cy="-3" rx="206" ry="46" fill="${p.c}"/>
  ${repeat(10, (i) => { const angle = (i / 10) * Math.PI * 2; return `<ellipse cx="${(Math.cos(angle) * 128).toFixed(1)}" cy="${(Math.sin(angle) * 27 - 3).toFixed(1)}" rx="34" ry="11" fill="${p.a}"/>`; })}
  <ellipse cx="0" cy="-3" rx="54" ry="14" fill="#fff7e6"/>`;

// Hangs on the wall. 0,0 is the middle.
export const window = (p) => `
  ${box(-142, -172, 284, 330, 14, p.m)}${box(-126, -156, 252, 298, 6, "#a8e0fa")}
  <clipPath id="view"><rect x="-126" y="-156" width="252" height="298" rx="6"/></clipPath>
  <g clip-path="url(#view)"><circle cx="66" cy="-104" r="36" fill="#fff1a8"/><circle cx="66" cy="-104" r="25" fill="#ffdc55"/>
    <g fill="#fff" opacity=".95"><ellipse cx="-66" cy="-92" rx="38" ry="13"/><ellipse cx="-50" cy="-104" rx="22" ry="14"/><ellipse cx="20" cy="-40" rx="30" ry="9"/></g>
    <path d="M-130 60q70-70 140-20t120-24v130h-260z" fill="#8fd069"/><path d="M-130 96q80-40 150-6t110-10v70h-260z" fill="#66b445"/>
    <circle cx="-70" cy="44" r="34" fill="#4f9d38"/><path d="M-70 60v44" stroke="#8a5a2b" stroke-width="9"/>
    ${[[-24, 108, "#ff9d3b"], [16, 118, "#ee8098"], [52, 106, "#ffdc55"], [92, 118, "#ff9d3b"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join("")}</g>
  <path d="M0-156V142M-126-20H126" stroke="${p.m}" stroke-width="12"/>${box(-162, 142, 324, 24, 7, p.m)}${shine("M-150 150H110", 5, 0.4)}
  ${[-1, 1].map((side) => `<path d="M${side * 188}-196H${side * 40}q${side * -4} 120 ${side * 84} 196 ${side * 26} 70 ${side * 18} 176h${side * 46}z" fill="${p.a}"/>
    <path d="M${side * 88}-196q${side * 10} 110 ${side * 56} 190M${side * 136}-196q${side * 6} 100 ${side * 24} 180M${side * 156} 14q${side * 14} 70 ${side * 10} 160" stroke="${p.b}" stroke-width="6" fill="none"/>
    ${box(side > 0 ? 118 : -176, -10, 58, 18, 8, "#fff2cf")}`).join("")}
  <path d="M-196-204H196" stroke="${p.m}" stroke-width="16" stroke-linecap="round"/><circle cx="-200" cy="-204" r="14" fill="${p.m}"/><circle cx="200" cy="-204" r="14" fill="${p.m}"/>
  <path d="M-186-196q31 46 62 4 31 46 62 4 31 46 62 4 31 46 62 4 31 46 62 4 31 42 62-4v-6h-372z" fill="${p.c}"/>`;

export const pictures = (p) => {
  const frame = (x, y, w, h, inside) => `<g transform="translate(${x} ${y})">${box(-w / 2 + 4, -h / 2 + 7, w, h, 6, "#4a2a14", 'opacity=".2"')}${box(-w / 2, -h / 2, w, h, 6, p.m)}${box(-w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 2, p.c)}${inside}</g>`;
  return `${frame(-70, -24, 128, 156, `<circle cx="0" cy="-10" r="26" fill="#f2a24b"/><path d="M-20-26l-5-20 18 9zM20-26l5-20-18 9z" fill="#f2a24b"/><circle cx="-9" cy="-12" r="4" fill="#4a2a14"/><circle cx="9" cy="-12" r="4" fill="#4a2a14"/><path d="M-6 0q6 6 12 0" stroke="#4a2a14" stroke-width="3" fill="none"/><path d="M-34 52q34-50 68 0z" fill="${p.a}"/>`)}
  ${frame(64, -58, 112, 92, `<path d="M-42 28q22-36 42-10 18-26 42 10z" fill="#66b445"/><circle cx="20" cy="-14" r="10" fill="#ffc93c"/>`)}
  ${frame(64, 48, 112, 92, `<path d="M0 26V-4" stroke="#4f8a2b" stroke-width="5"/><circle cx="0" cy="-10" r="17" fill="${p.a}"/><circle cx="0" cy="-10" r="6" fill="#fff2cf"/>`)}`;
};

// ---- kitchen ----

export const counter = (p) => `${shadow(250)}
  ${box(-240, -14, 480, 16, 3, p.b)}${box(-246, -146, 492, 134, 6, p.a)}
  ${repeat(4, (i) => `${box(-234 + i * 119, -132, 110, 32, 6, p.c, `stroke="${p.b}" stroke-width="3"`)}${box(-234 + i * 119, -94, 110, 74, 6, p.c, `stroke="${p.b}" stroke-width="3"`)}<circle cx="${-179 + i * 119}" cy="-116" r="6" fill="${p.m}"/><circle cx="${-143 + i * 119}" cy="-62" r="6" fill="${p.m}"/>`)}
  ${box(-258, -168, 516, 26, 8, "#fff4e0")}<path d="M-250-146H250" stroke="#d9bd93" stroke-width="4"/>
  <path d="M-60-168h100l-8 12h-84z" fill="#9db0bf"/><path d="M-10-168v-46q0-24 24-24t24 24v8" fill="none" stroke="#9db0bf" stroke-width="10" stroke-linecap="round"/>
  <path d="M-214-168v-46h60v46z" fill="#6cc3b0"/><ellipse cx="-184" cy="-214" rx="30" ry="8" fill="#8fdccb"/><path d="M-198-216l-10-50M-184-218v-58M-170-216l12-46" stroke="#b9783f" stroke-width="7" stroke-linecap="round"/><ellipse cx="-184" cy="-280" rx="10" ry="15" fill="#d69a5b"/>
  <path d="M120-168q-8-34 40-34t40 34z" fill="#fff"/><circle cx="142" cy="-206" r="15" fill="#ee5a4a"/><circle cx="168" cy="-212" r="16" fill="#8fd069"/><circle cx="186" cy="-202" r="13" fill="#ffc93c"/><path d="M168-228q4-10 12-10" stroke="#4f8a2b" stroke-width="4" fill="none"/>`;

export const cooker = (p) => `${shadow(100)}
  ${box(-92, -168, 184, 168, 8, p.a)}${box(-92, -168, 184, 38, 8, p.b)}
  ${repeat(4, (i) => `<circle cx="${-60 + i * 40}" cy="-148" r="10" fill="#fff4e0"/><path d="M${-60 + i * 40}-148v-8" stroke="#5b3a22" stroke-width="3"/>`)}
  ${box(-74, -118, 148, 82, 10, "#4b3a3a")}${box(-60, -104, 120, 54, 6, "#ff9d3b", 'opacity=".75"')}<ellipse cx="0" cy="-62" rx="32" ry="16" fill="#e0a050"/>${box(-66, -130, 132, 9, 4, p.m)}
  ${box(-98, -180, 196, 16, 5, "#5a5560")}
  <path d="M-72-184h70v-34h-70z" fill="#e2574c"/><ellipse cx="-37" cy="-218" rx="35" ry="8" fill="#f4897f"/><circle cx="-37" cy="-228" r="6" fill="#5a3324"/>
  <path d="M20-184h52q8-40-26-42t-26 42z" fill="${p.c}"/><path d="M72-206l20-14M34-226q12-22 26 0" stroke="${p.b}" stroke-width="7" fill="none" stroke-linecap="round"/>
  ${alive('<g stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"><path d="M-50-244q-10-14 0-26t0-24M-26-246q-10-14 0-26"/></g>')}
  <path d="M-70-392h140l30 62h-200z" fill="${p.a}"/>${box(-100, -334, 200, 22, 6, p.b)}${box(-34, -500, 68, 112, 0, p.a)}${shine("M-62-380l-22 40", 6, 0.4)}`;

export const fridge = (p) => `${shadow(92)}
  ${box(-84, -330, 168, 326, 22, p.a)}${box(-84, -330, 44, 326, 22, p.c, 'opacity=".6"')}<path d="M-84-216H84" stroke="${p.b}" stroke-width="6"/>
  ${box(50, -300, 12, 62, 6, p.m)}${box(50, -196, 12, 84, 6, p.m)}<path d="M-60 0v-6M60 0v-6" stroke="${p.b}" stroke-width="16"/>
  ${box(-46, -186, 56, 50, 3, "#fff8ea")}<path d="M-34-172h32M-34-160h24" stroke="#c9a15c" stroke-width="4"/><circle cx="-18" cy="-188" r="6" fill="#ee5a4a"/><path d="M-26-280q12-20 24 0-12 26-24 0z" fill="#ffb02e"/>
  <path d="M-50-330q-6-30 24-30h34q26 0 22 30z" fill="#d69a5b"/><path d="M-46-346h72" stroke="#a96d35" stroke-width="4"/>`;

export const diningTable = (p) => {
  const chair = (side) => `<g transform="translate(${side * 172} 6) scale(${side} 1)"><path d="M-34 0v-74h64V0" fill="none" stroke="${p.m}" stroke-width="12" stroke-linecap="round"/>${box(18, -190, 14, 120, 7, p.m)}<path d="M-6-186h38M-2-156h34M-2-126h34" stroke="${p.m}" stroke-width="9" stroke-linecap="round"/>${box(-44, -88, 84, 20, 9, p.c)}</g>`;
  return `${shadow(240, 6)}${chair(-1)}${chair(1)}
  <path d="M-16-100h32l8 84q26 4 40 18h-128q14-14 40-18z" fill="${p.m}"/>
  <ellipse cx="0" cy="-108" rx="156" ry="32" fill="${p.b}"/><ellipse cx="0" cy="-118" rx="156" ry="32" fill="${p.a}"/>
  <path d="M-156-118q30 44 60 20 34 34 66 12 34 20 64 0 32 16 66-12 26 22 56-20-20 32-156 32t-156-32z" fill="${p.c}"/>
  <path d="M-32-126q-6-38 32-40t32 40q-32 12-64 0z" fill="#fff"/><path d="M32-152q26-4 18 12-6 8-20 8M-32-146l-24-14" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="0" cy="-170" r="7" fill="#f0a04b"/><path d="M-22-142q22 8 44 0" stroke="#f0a04b" stroke-width="5" fill="none"/>
  <ellipse cx="88" cy="-124" rx="34" ry="9" fill="#fff"/><path d="M66-128q0-26 22-26t22 26q-22 8-44 0z" fill="#f2a9b8"/><path d="M66-140q22 10 44 0" stroke="#fff" stroke-width="7" fill="none"/><circle cx="88" cy="-158" r="7" fill="#e2574c"/>
  <ellipse cx="-90" cy="-122" rx="28" ry="8" fill="#fff"/><path d="M-106-126v-18h32v18q-16 8-32 0z" fill="#5fb0dc"/>`;
};

// Hangs from the ceiling. 0,0 is the top.
export const pendants = (p) => [[-150, 150], [0, 176], [150, 150]].map(([x, y]) => `<g transform="translate(${x} 0)">
  <path d="M0-40V${y - 50}" stroke="#7a6a5c" stroke-width="5"/>${alive(`<circle cx="0" cy="${y + 16}" r="74" fill="#ffe9a3" opacity=".3"/>`)}<circle cx="0" cy="${y + 10}" r="17" fill="#fff3b8"/>
  <path d="M-52 ${y + 8}q4-58 52-60t52 60z" fill="${p.a}"/><path d="M-52 ${y + 8}q4-58 52-60-28 18-30 60z" fill="${p.c}" opacity=".8"/><path d="M-54 ${y + 8}h108" stroke="${p.b}" stroke-width="8" stroke-linecap="round"/>${box(-9, y - 62, 18, 14, 4, p.m)}</g>`).join("");

// ---- bedroom ----

export const bed = (p) => `${shadow(250, 4)}
  <path d="M-206-20V-218q0-24 24-24 90-54 182-54t182 54q24 0 24 24v198z" fill="${p.m}"/><path d="M-184-60v-146q92-60 184-60t184 60v146z" fill="${p.c}"/>
  ${[[-120, -190], [-60, -210], [0, -216], [60, -210], [120, -190], [-90, -160], [-30, -172], [30, -172], [90, -160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${p.b}"/>`).join("")}
  <path d="M-196-104q0-26 26-26h340q26 0 26 26v64h-392z" fill="#fffaf0"/>
  ${[-92, 92].map((x) => `<path d="M${x - 78}-128q-6-54 20-54h116q26 0 20 54-78 22-156 0z" fill="#fff"/><path d="M${x - 60}-130q60 14 120 0" stroke="#e3d8c6" stroke-width="5" fill="none"/>`).join("")}
  <path d="M-206-98q206-34 412 0l12 88q-218 26-436 0z" fill="${p.a}"/><path d="M-206-98q206-34 412 0l3 26q-209-32-418 0z" fill="${p.c}"/>
  ${[-130, -65, 0, 65, 130].map((x, i) => `<g transform="translate(${x} ${-42 - (2 - Math.abs(i - 2)) * 4})"><circle r="13" fill="#fff" opacity=".85"/><circle r="5" fill="${p.b}"/></g>`).join("")}
  <path d="M-218-10q218 26 436 0v14q-218 24-436 0z" fill="${p.b}"/>${box(-216, -6, 22, 26, 6, p.m)}${box(194, -6, 22, 26, 6, p.m)}`;

export const wardrobe = (p) => `${shadow(124)}
  ${box(-104, -14, 24, 16, 4, p.m)}${box(80, -14, 24, 16, 4, p.m)}
  <path d="M-120-352q120-54 240 0v24h-240z" fill="${p.b}"/><circle cx="0" cy="-352" r="14" fill="${p.m}"/>
  ${box(-114, -334, 228, 322, 8, p.a)}
  ${[-106, 4].map((x) => `${box(x, -322, 102, 224, 8, p.c, `stroke="${p.b}" stroke-width="4"`)}${box(x + 14, -306, 74, 192, 30, "none", `stroke="${p.a}" stroke-width="6"`)}`).join("")}
  ${box(-106, -88, 212, 62, 8, p.c, `stroke="${p.b}" stroke-width="4"`)}<circle cx="-14" cy="-206" r="7" fill="${p.m}"/><circle cx="14" cy="-206" r="7" fill="${p.m}"/><circle cx="-50" cy="-57" r="7" fill="${p.m}"/><circle cx="50" cy="-57" r="7" fill="${p.m}"/>
  ${shine("M-92-300v90", 6, 0.6)}<path d="M-66-376h92v-34h-92zM-20-410v34" fill="#f2a9b8" stroke="#c4516e" stroke-width="5"/>`;

export const nightstand = (p) => `${shadow(76)}
  ${box(-62, -14, 14, 16, 4, p.m)}${box(48, -14, 14, 16, 4, p.m)}${box(-66, -110, 132, 98, 8, p.a)}${box(-76, -122, 152, 18, 7, p.b)}
  ${box(-54, -98, 108, 34, 6, p.c)}${box(-54, -58, 108, 34, 6, p.c)}<circle cx="0" cy="-81" r="6" fill="${p.m}"/><circle cx="0" cy="-41" r="6" fill="${p.m}"/>
  ${alive('<circle cx="-22" cy="-194" r="78" fill="#ffe9a3" opacity=".35"/>')}<path d="M-40-122q-8-34 18-36 26 2 18 36z" fill="#6cc3b0"/><path d="M-22-158v-12" stroke="${p.m}" stroke-width="7"/><path d="M-46-232h48l22 64h-92z" fill="#fff0c4"/><path d="M-68-168h92" stroke="#f0a04b" stroke-width="6" stroke-linecap="round"/>
  ${box(18, -134, 48, 12, 2, "#e2574c")}${box(22, -146, 42, 12, 2, "#5fb0dc")}`;

// ---- garden ----

export const path = (p) => {
  const stones = [[640, 520, 46, 11], [700, 545, 52, 13], [622, 572, 60, 16], [716, 600, 68, 18], [612, 636, 78, 21], [736, 676, 90, 25], [596, 728, 104, 29], [762, 782, 116, 32]];
  return stones.map(([x, y, w, h]) => `<ellipse cx="${x}" cy="${y + h * 0.35}" rx="${w}" ry="${h}" fill="#3d6b1f" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${p.b}"/><ellipse cx="${x}" cy="${y - h * 0.2}" rx="${w * 0.95}" ry="${h * 0.85}" fill="${p.a}"/><ellipse cx="${x - w * 0.25}" cy="${y - h * 0.45}" rx="${w * 0.4}" ry="${h * 0.3}" fill="${p.c}"/>`).join("");
};

export const fence = (p) => `<g transform="translate(-650 0)">
  <path d="M0-74H1300M0-34H1300" stroke="${p.b}" stroke-width="14"/>
  ${repeat(29, (i) => (i === 14 || i === 15 ? "" : `<path d="M${8 + i * 45} 0v-98l16-20 16 20V0z" fill="${p.a}" stroke="${p.b}" stroke-width="3"/><path d="M${14 + i * 45}-94v88" stroke="${p.c}" stroke-width="5"/>`))}
  <path d="M640 0v-150M716 0v-150" stroke="${p.b}" stroke-width="18"/><path d="M634-146q44-70 88 0" fill="none" stroke="${p.a}" stroke-width="16"/>
  ${[[644, -160], [660, -182], [678, -190], [696, -182], [712, -160]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="13" fill="#5da63a"/><circle cx="${x}" cy="${y - 4}" r="7" fill="${i % 2 ? "#ff9d3b" : "#ee8098"}"/>`).join("")}</g>`;

export const tree = (p) => `${shadow(110)}
  <path d="M-26 0q10-70 0-160l-46-56 14-10 46 44 4-60h22l2 74 52-50 12 12-52 70q-6 90 16 176z" fill="#a56a3c"/><path d="M-6-10q6-80 0-150" stroke="#c98d5c" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${[[-96, -256, 74], [92, -262, 78], [0, -330, 98], [-48, -230, 58], [52, -224, 58]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.b}"/>`).join("")}
  ${[[-100, -270, 60], [84, -278, 64], [-4, -346, 80], [0, -262, 60]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.a}"/>`).join("")}
  ${[[-112, -292, 26], [66, -304, 28], [-26, -380, 34]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${p.c}"/>`).join("")}
  ${[[-70, -244], [30, -300], [104, -250], [-30, -316], [58, -368], [-122, -250], [0, -236]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${p.m}"/><circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#fff" opacity=".7"/>`).join("")}`;

export const flowers = (p) => {
  const flower = (x, y, size, colour) => `<path d="M${x} ${y}q-4 ${size * 1.4} 0 ${size * 2.4}" stroke="#4f8a2b" stroke-width="5" fill="none"/>${repeat(6, (i) => `<circle cx="${(x + Math.cos(i * 1.047) * size * 0.62).toFixed(1)}" cy="${(y + Math.sin(i * 1.047) * size * 0.62).toFixed(1)}" r="${size * 0.46}" fill="${colour}"/>`)}<circle cx="${x}" cy="${y}" r="${size * 0.38}" fill="#fff2a8"/>`;
  return `<ellipse cx="0" cy="0" rx="200" ry="30" fill="#7a4a28"/><ellipse cx="0" cy="-6" rx="190" ry="24" fill="#94603a"/>
  ${repeat(12, (i) => `<ellipse cx="${-170 + i * 31}" cy="${-14 - (i % 2) * 6}" rx="24" ry="16" fill="${i % 2 ? "#5da63a" : "#74bd4b"}"/>`)}
  ${[[-150, -62, 22, 0], [-108, -84, 26, 1], [-62, -60, 22, 2], [-18, -92, 28, 0], [30, -64, 23, 1], [76, -88, 26, 2], [122, -62, 22, 0], [160, -78, 20, 1]].map(([x, y, s, k]) => flower(x, y, s, [p.a, p.c, p.b][k])).join("")}`;
};

export const fountain = (p) => `${shadow(170, 4)}
  <path d="M-160-52h320q-6 56-60 56h-200q-54 0-60-56z" fill="${p.a}"/><ellipse cx="0" cy="-52" rx="160" ry="32" fill="${p.c}"/><ellipse cx="0" cy="-50" rx="142" ry="25" fill="#69c4ec"/>
  <path d="M-18-50q6-60-4-90h44q-10 30-4 90z" fill="${p.b}"/><path d="M-84-142h168q-10 40-84 40t-84-40z" fill="${p.a}"/><ellipse cx="0" cy="-142" rx="84" ry="17" fill="${p.c}"/><ellipse cx="0" cy="-141" rx="72" ry="12" fill="#69c4ec"/>
  <path d="M-10-142q4-30 0-50h20q-4 20 0 50z" fill="${p.b}"/>
  ${alive(`<g fill="none" stroke="#bdeaff" stroke-width="9" stroke-linecap="round"><path d="M0-196q-4-44-46-8-10 18-12 50M0-196q4-44 46-8 10 18 12 50M0-200v-26"/><path d="M-78-136q-26 26-26 74M78-136q26 26 26 74" stroke-width="7"/></g>
  <g fill="#fff"><circle cx="-60" cy="-48" r="5"/><circle cx="40" cy="-42" r="6"/><circle cx="96" cy="-56" r="4"/><circle cx="-104" cy="-60" r="5"/></g>`)}`;

export const bench = (p) => `${shadow(150)}
  ${[-118, 104].map((x) => `<path d="M${x} 0v-62h16V0z" fill="${p.m}"/>${box(x, -162, 16, 104, 6, p.m)}`).join("")}
  ${[-158, -128, -98].map((y) => `${box(-136, y, 272, 22, 9, p.a)}<path d="M-124 ${y + 7}h230" stroke="${p.c}" stroke-width="5" stroke-linecap="round"/>`).join("")}
  ${box(-144, -72, 288, 24, 10, p.b)}${box(-144, -78, 288, 18, 9, p.a)}
  <path d="M-138-116h-14q-10 0-10 12v44M138-116h14q10 0 10 12v44" stroke="${p.m}" stroke-width="11" fill="none" stroke-linecap="round"/>
  <g transform="rotate(-10 -76 -104)">${box(-108, -132, 60, 56, 13, "#fff2cf")}<circle cx="-78" cy="-104" r="12" fill="#ee8098"/></g>`;

// Hangs across the whole garden. 0,0 is the middle of the string.
export const lights = (p) => `<path d="M-650-30Q-430 70-215-10T215-10 650-30" fill="none" stroke="#6b5a48" stroke-width="5"/>
  ${[-590, -500, -410, -320, -230, -140, -50, 40, 130, 220, 310, 400, 490, 580].map((x, i) => {
    const y = 18 + Math.sin((x + 650) / 137) * 24 - 6;
    return `${alive(`<circle cx="${x}" cy="${y + 26}" r="38" fill="#fff0a8" opacity=".32"/>`)}<path d="M${x} ${y - 14}v22" stroke="#6b5a48" stroke-width="6"/><path d="M${x} ${y + 4}q17 14 11 30-11 10-22 0-6-16 11-30z" fill="${[p.a, p.c, p.b][i % 3]}"/><circle cx="${x - 4}" cy="${y + 20}" r="4" fill="#fff" opacity=".9"/>`;
  }).join("")}`;
