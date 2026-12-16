/* =====================================================================
   PLACEHOLDER ART (drawn in code). Every SVG here is a stand-in for an
   image the visual team will deliver. data-placeholder names the file
   that will replace it; docs/VISUAL_HANDOFF.md describes each one.
   To swap one in, put the PNG in assets/ and add its name to ART_READY
   in case-engine.js.
   ===================================================================== */

const svgArt = (file, viewBox, body, cls = "") => ART_READY.has(file)
  ? `<img class="ce-ph ce-art ${cls}" src="assets/${file}" alt="" draggable="false">`
  : `<svg class="ce-ph ${cls}" viewBox="${viewBox}" data-placeholder="${file}" aria-hidden="true">${body}</svg>`;

const ART_SANITIZER = '<rect x="18" y="22" width="24" height="32" rx="6" fill="#bfe3f7" stroke="#4d86a8" stroke-width="2.5"/><rect x="25" y="12" width="10" height="10" fill="#4d86a8"/><path d="M30 12V6h12" stroke="#4d86a8" stroke-width="3" fill="none"/><rect x="22" y="32" width="16" height="9" rx="2" fill="#fff"/>';
const ART_GAUZE = '<rect x="12" y="14" width="36" height="32" rx="4" fill="#fffdf7" stroke="#a99d8a" stroke-width="2.5"/><path d="M12 24h36M12 34h36M24 14v32M36 14v32" stroke="#e6dccb" stroke-width="2"/><path d="M8 48c6-4 12-4 18 0" stroke="#4d86a8" stroke-width="3" fill="none"/>';

const CASE_ICON = {
  sanitizer: svgArt("icon-sanitizer.png", "0 0 60 60", ART_SANITIZER),
  gauze: svgArt("icon-gauze.png", "0 0 60 60", ART_GAUZE),
  walk: svgArt("icon-walk-it-off.png", "0 0 60 60", '<circle cx="32" cy="10" r="6" fill="#5a3f9a"/><path d="M32 18l-4 16 8 8 2 12M28 34l-8 12M30 22l-10 6M32 22l10 8" stroke="#5a3f9a" stroke-width="4.5" stroke-linecap="round" fill="none"/>'),
  stay: svgArt("icon-stay-still.png", "0 0 60 60", '<circle cx="20" cy="16" r="6" fill="#2f8a6f"/><path d="M20 24v14h18M20 30l10-2" stroke="#2f8a6f" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M8 50h44" stroke="#2f8a6f" stroke-width="3"/><path d="M44 10v14M40 14v10M48 14v10M44 24c-6 0-6 6-6 8h12c0-2 0-8-6-8z" stroke="#c23d2f" stroke-width="3" fill="none" stroke-linecap="round"/>')
};

Object.assign(CASE_ART, {
  /* ---- Hot Water Burn: distractor items on the counter ---- */
  "item-cotton": () => svgArt("burn-item-cotton.png", "0 0 60 60", '<circle cx="20" cy="30" r="12" fill="#fff" stroke="#c9c1b4" stroke-width="2"/><circle cx="38" cy="26" r="13" fill="#fff" stroke="#c9c1b4" stroke-width="2"/><circle cx="30" cy="40" r="11" fill="#fff" stroke="#c9c1b4" stroke-width="2"/>'),
  "item-adhesive": () => svgArt("burn-item-adhesive-bandage.png", "0 0 60 60", '<rect x="6" y="20" width="48" height="20" rx="10" fill="#e9b98d" stroke="#b6865c" stroke-width="2"/><rect x="22" y="22" width="16" height="16" rx="3" fill="#f6e5d2"/><circle cx="13" cy="30" r="1.5" fill="#b6865c"/><circle cx="47" cy="30" r="1.5" fill="#b6865c"/>'),
  "item-wrap": () => svgArt("burn-item-elastic-wrap.png", "0 0 60 60", '<rect x="12" y="14" width="34" height="32" rx="6" fill="#d8c6a8" stroke="#9e8a6b" stroke-width="2"/><path d="M12 22h34M12 30h34M12 38h34" stroke="#b8a383" stroke-width="2"/><path d="M46 30h10" stroke="#9e8a6b" stroke-width="4" stroke-linecap="round"/>'),

  /* ---- Hand Cut ---- */
  hand: (p) => svgArt(p.rinsed && ART_READY.has("cut-jamie-hand-clean.png") ? "cut-jamie-hand-clean.png" : "cut-jamie-hand.png", "0 0 300 340", `
    <defs><linearGradient id="ce-skin-j" x1="0" x2="1"><stop offset="0" stop-color="#e9b48d"/><stop offset=".5" stop-color="#f6cfab"/><stop offset="1" stop-color="#e5ad86"/></linearGradient>
      <radialGradient id="ce-cut-red"><stop offset="0" stop-color="#b3261e" stop-opacity=".9"/><stop offset="1" stop-color="#e86a5a" stop-opacity="0"/></radialGradient></defs>
    <path d="M92 312 V178 Q90 150 104 140 L212 140 Q228 150 226 180 L224 312 Z" fill="url(#ce-skin-j)" stroke="#b98060" stroke-width="2.5"/>
    <rect x="88" y="72" width="30" height="96" rx="15" fill="url(#ce-skin-j)" stroke="#b98060" stroke-width="2.5"/>
    <rect x="122" y="40" width="32" height="118" rx="16" fill="url(#ce-skin-j)" stroke="#b98060" stroke-width="2.5"/>
    <rect x="158" y="30" width="32" height="126" rx="16" fill="url(#ce-skin-j)" stroke="#b98060" stroke-width="2.5"/>
    <rect x="194" y="48" width="30" height="112" rx="15" fill="url(#ce-skin-j)" stroke="#b98060" stroke-width="2.5"/>
    <rect x="214" y="150" width="34" height="92" rx="17" transform="rotate(32 231 196)" fill="url(#ce-skin-j)" stroke="#b98060" stroke-width="2.5"/>
    <path d="M120 250 q40 16 80 0 M140 200 q30-20 60-6" stroke="#cf9873" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M80 306 H236 V340 H80 Z" fill="#e0674c" stroke="#a9432f" stroke-width="2.5"/><path d="M84 306 h148 v10 h-148z" fill="#efe1c8"/>
    ${p.bandage ? "" : `<ellipse cx="97" cy="214" rx="${p.rinsed ? 8 : 16}" ry="${p.rinsed ? 12 : 22}" fill="url(#ce-cut-red)"/>
    <path d="M90 200 L104 228" stroke="#8c1d17" stroke-width="${p.rinsed ? 2.5 : 4}" stroke-linecap="round"/>`}`),
  gauzePad: () => svgArt("cut-gauze-on-hand.png", "0 0 80 80", `
    <rect x="6" y="6" width="68" height="68" rx="6" fill="#fffdf7" stroke="#b5a98f" stroke-width="2.5"/>
    <path d="M6 22h68M6 40h68M6 58h68M22 6v68M40 6v68M58 6v68" stroke="#ece3d2" stroke-width="2"/>
    <circle class="ce-soak-spot" cx="40" cy="46" r="26" fill="#c0392b"/>`),
  cutZoom: () => svgArt("cut-closeup.png", "0 0 200 200", `
    <defs><radialGradient id="ce-zoom-skin"><stop offset="0" stop-color="#f6cfab"/><stop offset="1" stop-color="#e5ad86"/></radialGradient></defs>
    <circle cx="100" cy="100" r="96" fill="url(#ce-zoom-skin)" stroke="#5a3f9a" stroke-width="6"/>
    <path d="M72 82 L126 122" stroke="#8c1d17" stroke-width="6" stroke-linecap="round"/>
    <path d="M74 84 L124 120" stroke="#e8705f" stroke-width="2" stroke-linecap="round"/>
    <path d="M118 124 q4 10 0 18 q-6 -6 0 -18z" fill="#b3261e"/>`),
  yourHands: (gloved) => svgArt(gloved ? "cut-your-hands-gloved.png" : "cut-your-hands.png", "0 0 120 70", `
    ${[[8, -8], [64, 8]].map(([x, r]) => `<g transform="translate(${x} 6) rotate(${r} 24 30)">
      <rect x="4" y="18" width="40" height="40" rx="12" fill="${gloved ? "#7fb2e5" : "#d9a07a"}" stroke="${gloved ? "#3f74a8" : "#9e6b4c"}" stroke-width="2"/>
      ${[0, 1, 2, 3].map((f) => `<rect x="${6 + f * 9.5}" y="${2 + Math.abs(1.5 - f) * 3}" width="8" height="24" rx="4" fill="${gloved ? "#7fb2e5" : "#d9a07a"}" stroke="${gloved ? "#3f74a8" : "#9e6b4c"}" stroke-width="2"/>`).join("")}</g>`).join("")}`),
  "item-gloves": () => svgArt("cut-item-gloves.png", "0 0 60 60", '<path d="M10 54V30l-4-12c-1-3 3-5 5-2l4 10V8c0-3 5-3 5 0v16V5c0-3 5-3 5 0v19V8c0-3 5-3 5 0v20l3-6c2-3 6-1 5 2l-5 16v14z" fill="#7fb2e5" stroke="#3f74a8" stroke-width="2"/><path d="M28 56V34l-3-9c-1-3 3-4 4-2l3 7V14c0-3 5-3 5 0v13V12c0-3 5-3 5 0v15V15c0-3 5-3 5 0v16l2-4c2-3 5-1 4 2l-4 13v14z" fill="#9cc6ee" stroke="#3f74a8" stroke-width="2"/>'),
  "item-gauze": () => svgArt("cut-item-gauze.png", "0 0 60 60", ART_GAUZE),
  "item-sanitizer": () => svgArt("cut-item-sanitizer.png", "0 0 60 60", ART_SANITIZER),
  "item-tissue": () => svgArt("cut-item-tissue.png", "0 0 60 60", '<rect x="8" y="30" width="44" height="22" rx="3" fill="#c8a8e0" stroke="#7a5a9a" stroke-width="2"/><path d="M22 32c0-12 4-20 8-24 4 4 8 12 8 24" fill="#fff" stroke="#bdb5c9" stroke-width="2"/>'),
  "item-water": () => svgArt("cut-item-running-water.png", "0 0 60 60", '<path d="M8 18h22a6 6 0 0 1 6 6v6" stroke="#8a8f99" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="14" y="8" width="8" height="8" rx="2" fill="#c23d2f"/><path d="M36 34c-3 6-3 10 0 18 3-8 3-12 0-18z" fill="#7fd0ff"/><path d="M32 36v18M40 36v18" stroke="#9fdcff" stroke-width="2"/>'),
  "item-alcohol": () => svgArt("cut-item-alcohol-wipe.png", "0 0 60 60", '<rect x="8" y="14" width="44" height="32" rx="4" fill="#e6e9ee" stroke="#8a8f99" stroke-width="2"/><path d="M8 20h44M8 40h44" stroke="#c23d2f" stroke-width="3"/><text x="30" y="34" font-size="8" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#5d6470">ALCOHOL</text>'),
  "item-bandage-s": () => svgArt("cut-item-bandage-small.png", "0 0 60 60", '<rect x="18" y="24" width="24" height="12" rx="6" fill="#e9b98d" stroke="#b6865c" stroke-width="2"/><rect x="26" y="26" width="8" height="8" rx="2" fill="#f6e5d2"/>'),
  "item-bandage-m": () => svgArt("cut-item-bandage-medium.png", "0 0 60 60", '<rect x="8" y="22" width="44" height="16" rx="8" fill="#e9b98d" stroke="#b6865c" stroke-width="2"/><rect x="22" y="24" width="16" height="12" rx="3" fill="#f6e5d2"/><circle cx="14" cy="30" r="1.4" fill="#b6865c"/><circle cx="46" cy="30" r="1.4" fill="#b6865c"/>'),
  "item-bandage-l": () => svgArt("cut-item-bandage-large.png", "0 0 60 60", '<rect x="4" y="16" width="52" height="28" rx="10" fill="#e9b98d" stroke="#b6865c" stroke-width="2"/><rect x="18" y="20" width="24" height="20" rx="4" fill="#f6e5d2"/>'),
  "hand-cut": () => `<div class="ce-closeup-art" role="img" aria-label="Close-up of Jamie’s injured hand">${CASE_ART.hand({ step: 0 })}<span class="ce-closeup-drip" aria-hidden="true"></span></div>`,

  /* ---- Ankle Injury ---- */
  leg: (p) => svgArt("ankle-leo-leg.png", "0 0 420 180", `
    <defs><linearGradient id="ce-skin-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a6646"/><stop offset="1" stop-color="#7a4c32"/></linearGradient>
      <radialGradient id="ce-swell"><stop offset="0" stop-color="#7c3f6e" stop-opacity=".8"/><stop offset="1" stop-color="#7c3f6e" stop-opacity="0"/></radialGradient></defs>
    <path d="M0 46 H86 L96 128 H0 Z" fill="#2b3550" stroke="#1a2036" stroke-width="2.5"/>
    <path d="M86 62 C150 58 220 70 262 78 L270 112 C220 112 150 118 92 120 Z" fill="url(#ce-skin-l)" stroke="#5c3622" stroke-width="2.5"/>
    <ellipse cx="270" cy="96" rx="${p.step > 1 || p.asked?.includes("look") ? 26 : 20}" ry="${p.step > 1 || p.asked?.includes("look") ? 26 : 22}" fill="url(#ce-skin-l)" stroke="#5c3622" stroke-width="2.5"/>
    ${p.step > 1 || p.asked?.includes("look") ? '<ellipse cx="272" cy="98" rx="36" ry="30" fill="url(#ce-swell)"/>' : ""}
    <g transform="rotate(24 276 104)">
      <path d="M252 84 h36 v40 h-36z" fill="#fff" stroke="#c9c1b4" stroke-width="2"/><path d="M254 92h32M254 98h32" stroke="#f07a2a" stroke-width="3"/>
      <path d="M266 118 C266 96 300 92 322 102 C356 110 392 118 394 134 C396 148 380 152 360 152 H270 C258 152 258 138 266 118 Z" fill="#f07a2a" stroke="#a84d14" stroke-width="2.5"/>
      <path d="M266 144 H392" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M300 104 l8 10 M312 106 l8 10 M324 108 l8 10" stroke="#fff" stroke-width="3"/></g>`),
  "ankle-closeup": () => `<div class="ce-closeup-art ce-closeup-leg">${CASE_ART.leg({ step: 2 })}</div>`,
  basketball: () => svgArt("ankle-basketball.png", "0 0 60 60", '<circle cx="30" cy="30" r="26" fill="#e9772e" stroke="#8a3f10" stroke-width="2.5"/><path d="M4 30h52M30 4v52M11 12c10 10 10 26 0 36M49 12c-10 10-10 26 0 36" stroke="#5a2a0c" stroke-width="2.5" fill="none"/>'),
  classmate: (i) => svgArt(`ankle-classmate-${i + 1}.png`, "0 0 60 110", `<circle cx="30" cy="18" r="13" fill="${i ? "#6b5a8e" : "#3f6f8e"}"/><path d="M10 108V58c0-14 8-24 20-24s20 10 20 24v50" fill="${i ? "#8a77b0" : "#5b8db0"}"/>`),
  "item-towel": () => svgArt("ankle-item-rolled-towel.png", "0 0 60 60", '<rect x="8" y="20" width="44" height="22" rx="11" fill="#bfe0f0" stroke="#5f93ad" stroke-width="2"/><circle cx="14" cy="31" r="9" fill="#dff1fa" stroke="#5f93ad" stroke-width="2"/><path d="M14 31m-5 0a5 5 0 1 0 10 0a3 3 0 1 0 -6 0" fill="none" stroke="#5f93ad" stroke-width="1.6"/>'),
  "item-straighten": () => svgArt("ankle-card-straighten.png", "0 0 60 60", '<path d="M12 44 L30 30 L48 30" stroke="#c23d2f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 22l10 8-10 8" stroke="#c23d2f" stroke-width="4" fill="none" stroke-linecap="round"/>'),
  "item-lift": () => svgArt("ankle-card-lift.png", "0 0 60 60", '<path d="M30 50V14M18 26l12-12 12 12" stroke="#c23d2f" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="30" cy="52" rx="14" ry="4" fill="#f07a2a"/>'),
  "item-icepack": () => svgArt("ankle-item-ice-pack.png", "0 0 60 60", '<rect x="8" y="14" width="44" height="32" rx="8" fill="#8fd0fa" stroke="#3f8ac4" stroke-width="2.5"/><path d="M16 22l4 4M22 34l4 4M36 20l4 4M40 34l4 4" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><text x="30" y="34" font-size="8" text-anchor="middle" font-family="sans-serif" font-weight="700" fill="#1f5f8f">ICE</text>'),
  "item-thin-towel": () => svgArt("ankle-item-thin-towel.png", "0 0 60 60", '<path d="M6 20h48v24H6z" fill="#fbfaf6" stroke="#b9b2a3" stroke-width="2"/><path d="M6 26h48M6 38h48" stroke="#d9d2c3" stroke-width="2"/>'),
  "item-wrapped": () => svgArt("ankle-item-wrapped-cold-pack.png", "0 0 60 60", '<rect x="6" y="14" width="48" height="32" rx="8" fill="#fbfaf6" stroke="#b9b2a3" stroke-width="2.5"/><rect x="14" y="20" width="32" height="20" rx="5" fill="#8fd0fa" opacity=".55"/><path d="M6 24h48M6 36h48" stroke="#d9d2c3" stroke-width="2"/>')
});
