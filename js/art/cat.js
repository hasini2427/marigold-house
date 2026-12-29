// cat.js
// Biscuit, the cat who looks after Marigold House.

export const catSVG = (mood = "happy") => `<svg class="cat" viewBox="0 0 200 220" role="img" aria-label="Biscuit the cat">
  <path d="M34 220q-4-74 66-76 70 2 66 76z" fill="#f3a04a"/><path d="M66 220q0-52 34-54 34 2 34 54z" fill="#fff4e0"/>
  <path d="M52 220q2-46 18-62h60q16 16 18 62z" fill="#4d9fd0"/><path d="M70 220v-28h60v28" fill="#3a83b1"/><path d="M70 158q-12-10-14-16M130 158q12-10 14-16" stroke="#4d9fd0" stroke-width="11" stroke-linecap="round"/>
  <path d="M44 66L36 10q34 8 48 30zM156 66l8-56q-34 8-48 30z" fill="#f3a04a" stroke="#c9741f" stroke-width="4" stroke-linejoin="round"/><path d="M50 50l-4-24q16 6 24 16zM150 50l4-24q-16 6-24 16z" fill="#ffc6b5"/>
  <path d="M100 30c44 0 70 28 70 62 0 38-34 58-70 58s-70-20-70-58c0-34 26-62 70-62z" fill="#f7ab56" stroke="#c9741f" stroke-width="4"/>
  <path d="M100 32v26M82 34l4 22M118 34l-4 22M34 84l20 4M33 100l20-1M166 84l-20 4M167 100l-20-1" stroke="#d07c26" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="100" cy="122" rx="38" ry="25" fill="#fff4e0"/>
  ${mood === "happy"
    ? '<g class="cat-eyes"><ellipse cx="72" cy="92" rx="14" ry="17" fill="#fff"/><ellipse cx="128" cy="92" rx="14" ry="17" fill="#fff"/><ellipse cx="74" cy="93" rx="9" ry="13" fill="#3d7a2a"/><ellipse cx="126" cy="93" rx="9" ry="13" fill="#3d7a2a"/><ellipse cx="74" cy="93" rx="5" ry="11" fill="#1f2a14"/><ellipse cx="126" cy="93" rx="5" ry="11" fill="#1f2a14"/><circle cx="78" cy="87" r="4" fill="#fff"/><circle cx="130" cy="87" r="4" fill="#fff"/></g>'
    : '<path d="M58 94q14-18 28 0M114 94q14-18 28 0" stroke="#5b3213" stroke-width="7" fill="none" stroke-linecap="round"/>'}
  <path d="M92 108h16l-8 9z" fill="#e2657a" stroke="#b03f56" stroke-width="2" stroke-linejoin="round"/>
  ${mood === "happy" ? '<path d="M100 117q-2 13-17 11M100 117q2 13 17 11" stroke="#5b3213" stroke-width="4.5" fill="none" stroke-linecap="round"/>' : '<path d="M82 124q18 26 36 0z" fill="#a83246" stroke="#5b3213" stroke-width="4" stroke-linejoin="round"/>'}
  <g fill="#ff8d8d" opacity=".5"><circle cx="50" cy="114" r="11"/><circle cx="150" cy="114" r="11"/></g>
  <path d="M100 158l-30-15q-7 15 0 30zM100 158l30-15q7 15 0 30z" fill="#e2574c" stroke="#a62f27" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="158" r="9" fill="#ff8d80" stroke="#a62f27" stroke-width="3"/>
</svg>`;
