const avatars = [
  { title: "Varsity jacket", color: "#8974bb", tint: "#eee8fa", hair: "#30262c", skin: "#dea579", shape: "bob", bio: "You have an eye for details and a comeback for almost everything. Your bag always has one more keychain than it needs." },
  { title: "Track jacket", color: "#a0b370", tint: "#edf0de", hair: "#362321", skin: "#a56a49", shape: "puffs", bio: "Somehow you always end up helping with the school display. You like a big idea, a good playlist, and a very reliable marker." },
  { title: "Coral hoodie", color: "#e28265", tint: "#f9e7e0", hair: "#733e35", skin: "#cd926a", shape: "pony", bio: "Your headphones go everywhere. So does your sticker-covered water bottle. Both make the first bell slightly more bearable." },
  { title: "Skate tee", color: "#7973b5", tint: "#eeebf9", hair: "#302934", skin: "#e3ad86", shape: "tuft", bio: "You know all the shortcuts across campus. You still manage to get caught behind every slow-moving group in the hallway." },
  { title: "Yellow windbreaker", color: "#e6ac42", tint: "#fcf1d6", hair: "#352521", skin: "#995e40", shape: "twists", bio: "Your binder looks immaculate. Your Monday rarely does. You can usually find a way to make the best of both." },
  { title: "Green flannel", color: "#52755c", tint: "#e4ede2", hair: "#734735", skin: "#e0ad85", shape: "glasses", bio: "You notice a lot, even when you look like you're daydreaming. Your messenger bag has a spare pen for absolutely anyone." }
];

const town = [
  { id: "school", label: "High School", x: 32, y: 34, zone: [9, 2, 45, 34], title: "Morningside High", detail: "Chapter 01: A Day at School. Three playable cases." },
  { id: "home", label: "Home", x: 76, y: 32, zone: [69, 6, 89, 32], title: "Chapter 03: Dinner at Home", detail: "More Than We Ordered. Cooking with your family. Coming soon." },
  { id: "diner", label: "Restaurant", x: 79, y: 72, zone: [68, 47, 93, 72], title: "Restaurant", detail: "Fries, a crowded booth, and one dinner that doesn't quite go to plan." },
  { id: "town-library", label: "After-school club", x: 29, y: 74, zone: [15, 46, 40, 72], title: "Chapter 02: After School Plans", detail: "One More Thing Before Home. Club activities with classmates. Coming soon." }
];

// Road centerlines in percentages of the Town illustration.
const townStart = { x: 52.5, y: 51.7 };
const townEntrances = {
  school: { x: 32, y: 32.1 },
  home: { x: 74.3, y: 29.6 },
  diner: { x: 73.8, y: 65.8 },
  "town-library": { x: 39, y: 57.8 }
};
const [plazaNorthwest, plazaSouthwest, plazaSoutheast, plazaNortheast] =
  [[43.7, 40.1], [45, 50.6], [59.8, 50.6], [61.8, 39.7]].map(([x, y]) => ({ x, y }));
const townRoads = [
  [plazaNorthwest, [42, 43.9], [42.1, 46.4], [43.3, 48.7], plazaSouthwest,
    [48.5, 51.7], townStart, [56.3, 51.6], plazaSoutheast, [62, 47.9], [63, 44.4], plazaNortheast],
  [plazaNorthwest, [41.3, 37.8], [38.1, 35.1], [34.9, 33.7], townEntrances.school],
  [plazaNortheast, [64.4, 35.3], [67.9, 33.2], [71.4, 31.6], townEntrances.home],
  [plazaSoutheast, [61.9, 53.2], [64, 57.8], [67, 60.5], [69.2, 62.7], [71.5, 65.7], townEntrances.diner],
  [plazaSouthwest, [42.8, 52.8], [40.8, 55.5], townEntrances["town-library"]]
].flatMap((trail) => {
  const points = trail.map((point) => Array.isArray(point) ? { x: point[0], y: point[1] } : point);
  return points.slice(1).map((point, index) => [points[index], point]);
});

const campusMapVersion = 3;
const campusStart = { x: 3, y: 48.1 };

// Coordinates are percentages of the wide campus illustration.
const campus = [
  { id: "classroom", label: "Classroom", x: 12.1, y: 50.5, zone: [3, 51.2, 29, 92], art: "classroom", title: "The Spirit Week Display", time: "10:00 AM", detail: "Two Spirit Week cases: a hot water burn and a small cut." },
  { id: "cafeteria", label: "Restaurant", x: 25.3, y: 45.9, zone: [10.3, 10.6, 34.4, 43.6], art: "cafeteria", title: "A Lunch-Time Scald", time: "12:00 PM", detail: "Lunch with Jamie before the afternoon game." },
  { id: "gym", label: "Gym", x: 38.5, y: 47.8, zone: [32.8, 48.2, 62.6, 92.5], art: "gym", title: "Game Over?", time: "2:00 PM", detail: "Leo lands awkwardly during basketball." },
  { id: "field", label: "Athletic Field", x: 52.3, y: 43.1, zone: [33.5, 3.5, 64.8, 40.5], art: "field", title: "Out on the Field", time: "2:50 PM", detail: "Track practice gets an unexpected interruption." },
  { id: "lab", label: "Science Lab", x: 71.3, y: 46.8, zone: [65.7, 47.5, 93.8, 92.5], art: "lab", title: "The Spilled Sample", time: "11:10 AM", detail: "An unexpected spill interrupts the lab activity." },
  { id: "courtyard", label: "Courtyard", x: 85, y: 42.1, zone: [78.2, 14, 99.5, 47.6], title: "Courtyard", detail: "A garden with a fountain and space to take a breath." }
];

const campusTrail = [
  campusStart,
  { x: 7.5, y: 50.2 },
  ...campus,
  { x: 18.7, y: 46.7 },
  { x: 31.5, y: 46.7 },
  { x: 45.5, y: 44.7 },
  { x: 58, y: 43.4 },
  { x: 65, y: 46 },
  { x: 77, y: 45.7 },
  { x: 81, y: 44 },
].sort((a, b) => a.x - b.x);


const app = document.querySelector("#app");
const announcement = document.querySelector("#announcement");
const storeKey = "just-my-luck-v5";
let pendingStamps = [];
const characterOptions = [
  { id: 3, image: "skate-tee.png" },
  { id: 0, image: "varsity-jacket.png" }
];
const schoolCases = GAME.schoolCases;
for (const { id } of schoolCases) {
  const scene = schoolScenario[id];
  Object.assign(GAME.segments[id], { title: scene.title, label: scene.place, art: scene.art, mapPlace: scene.art });
}
Object.assign(schoolCases.find(({ id }) => id === "cafeteria"), { topic: "Hot water burn", requires: [] });
Object.assign(schoolCases.find(({ id }) => id === "contact-burn"), { topic: "Small cut", requires: ["cafeteria"] });
schoolCases.sort((a, b) => ["cafeteria", "contact-burn", "gym"].indexOf(a.id) - ["cafeteria", "contact-burn", "gym"].indexOf(b.id));
const caseSegments = schoolCases.map(({ id }) => id);
const badges = [
  ...schoolCases.map(({ id, badge }) => ({
    ...badge, requires: [id], condition: `Complete ${GAME.segments[id].title}.`
  })),
  { ...GAME.schoolMilestone, requires: caseSegments,
    condition: `Complete all ${schoolCases.length} available School cases.` }
];
const asset = (name) => "assets/" + name;
const freshProfile = () => ({
  screen: "title",
  account: "",
  characterReady: false,
  earnedBadges: [],
  avatar: 0,
  names: avatars.map(() => ""),
  visited: [],
  completed: [],
  campusMapVersion,
  positions: { town: { ...townStart }, campus: { ...campusStart } },
  story: null,
  day: 0,          // index into GAME.schedule of the next segment
  memory: [],      // memory flags kept across the day
  endings: {},     // last ending per case
  scrapbook: {},   // notebook pages per case
  checkAnswers: null
});

let state = freshProfile();
try {
  const stored = JSON.parse(localStorage.getItem(storeKey));
  if (stored) {
    state = { ...state, ...stored };
    if (stored.campusMapVersion !== campusMapVersion) {
      state.campusMapVersion = campusMapVersion;
      state.positions = { ...freshProfile().positions, ...stored.positions, campus: { ...campusStart } };
    }
    state.positions.town = nearestTownRoad(state.positions.town ?? townStart).point;
    state.characterReady = stored.characterReady ?? Boolean(stored.names?.[stored.avatar]);
    state.completed = [...new Set(state.completed)].filter((id) => caseSegments.includes(id));
    state.earnedBadges = badges.filter((badge) =>
      badge.requires.every((id) => state.completed.includes(id))).map(({ id }) => id);
    const savedCase = CASES[state.story?.seg] && state.story.scenario;
    if (savedCase && savedCase.version !== CASE_VERSION) state.story.scenario = freshCaseRun(state.story.seg);   // older case saves restart the case
    if (state.story?.seg === "classroom" || (schoolScenario[state.story?.seg] && !state.story.scenario)) {
      state.story = null;
      if (state.screen === "story") state.screen = "campus";
    }
  }
} catch {
  // The game remains playable when local storage is unavailable.
}

let animation = null;
let pendingAvatar = null;

const findPlace = (id) => campus.find((place) => place.id === id);
const chosenAvatar = () => avatars[state.avatar];
const playerName = () => state.names[state.avatar] || state.account.split("@")[0];
const characterImage = (id) => characterOptions.find((option) => option.id === id)?.image;
const profileImage = () => asset(`face-${state.avatar}.jpg`);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function persist() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(state));
  } catch {
    // Current-session progress stays available in memory.
  }
}

function announce(message) {
  announcement.textContent = message;
}

function goTo(screen) {
  const openingActions = screen === "account" && state.screen === "title"
    ? app.querySelector(".opening-actions") : null;
  const pageTransition = ["title", "account", "avatar", "town", "campus"].includes(screen);
  state.screen = screen;
  persist();
  if (openingActions) {
    openingActions.innerHTML = openingControls(true);
    openingActions.querySelector("#account-email").focus({ preventScroll: true });
    return;
  }
  if (pageTransition && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(() => render(true));
  } else {
    render(true);
  }
}

function awardBadges() {
  const earned = badges.filter((badge) => !state.earnedBadges.includes(badge.id) &&
    badge.requires.every(caseComplete));
  const ids = earned.map(({ id }) => id);
  state.earnedBadges.push(...ids);
  return ids;
}

function accountButton() {
  return `<button type="button" class="account-chip" data-action="profile" aria-haspopup="dialog">
    <img src="${profileImage()}" alt=""><span>Account</span><span class="chevron" aria-hidden="true"></span>
  </button>`;
}

function header(current, showAccount = true) {
  const hasCharacter = state.account && state.characterReady;
  return `<header class="app-header">
    <button class="wordmark" data-action="${hasCharacter ? "town" : "title"}"
      aria-label="Just My Luck home">
      <span class="wordmark-icon" aria-hidden="true">ϟ</span>
      <span>JUST MY<br>LUCK<span class="ink-accent">!</span></span>
    </button>
    ${current ? `<div class="header-location">${current}</div>` : ""}
    ${hasCharacter ? (showAccount ? accountButton() : "") :
      '<span class="header-note">Morningside <span aria-hidden="true">✳</span></span>'}
  </header>`;
}

function openingControls(creatingAccount) {
  return creatingAccount ? `<section class="welcome-form opening-panel" aria-label="Create your account">
        <form id="account-form" novalidate>
          <label for="account-email">Email address</label>
          <div class="form-row">
            <input id="account-email" name="account" type="email" value="player@example.com" maxlength="254" autocomplete="email"
              aria-describedby="account-email-error" required>
            <button class="primary" type="submit">Create Account</button>
          </div>
          <p id="account-email-error" class="email-error" role="alert" hidden>Enter a valid email address.</p>
          <p class="fine">Your profile and progress are saved in this browser.</p>
        </form>
      </section>` : `<div class="opening-begin">
        <button type="button" class="primary" data-action="begin">Begin</button>
      </div>`;
}

function openingView() {
  const creatingAccount = state.screen === "account";
  return `<main id="main" tabindex="-1" class="opening">
    <div class="opening-content">
      <h1>JUST MY LUCK<span class="ink-accent">!</span></h1>
      <p class="opening-subheading">A quiet town. An unexpected emergency.</p>
      <div class="opening-actions">${openingControls(creatingAccount)}</div>
    </div>
  </main>`;
}

function avatarView() {
  return `${header("")}
    <main id="main" tabindex="-1" class="character-scene">
      <div class="shell character-setup">
      <section class="section-title"><h1>Choose Your Character</h1></section>
      <section class="character-options" aria-label="Character looks">
        ${characterOptions.map(({ id, image }) => `<button type="button" class="roster-card character-option"
          data-avatar="${id}" aria-label="Character ${characterOptions.findIndex((option) => option.id === id) + 1}" aria-pressed="${id === pendingAvatar}">
          <span class="character-art"><img src="${asset(image)}" alt=""></span>
          <span class="pick-mark" aria-hidden="true">✓</span>
        </button>`).join("")}
      </section>
      <form id="character-form" class="character-form" ${pendingAvatar === null ? "hidden" : ""}>
        <label for="character-name">Enter Character Name</label>
        <input id="character-name" name="characterName" maxlength="40" autocomplete="off"
          value="${escapeHtml(state.characterReady ? state.names[state.avatar] || "" : "")}" required>
        <button type="submit" class="primary">Enter Town <span aria-hidden="true">→</span></button>
      </form>
      </div>
    </main>`;
}

const badgeMotifs = {
  water: '<path d="M48 27c-6 12-16 20-16 31a16 16 0 0 0 32 0c0-11-10-19-16-31Z"/><path fill="none" d="M38 31c-5-5 4-7 0-12m20 12c-5-5 4-7 0-12M39 58c0 4 2 7 6 9"/>',
  flame: '<path d="m48 20 22 9v19c0 15-8 24-22 30-14-6-22-15-22-30V29z"/><path fill="#ef8543" d="M48 64c-8 0-13-5-13-11 0-5 3-9 7-13-1 7 4 8 4 8 3-3 6-9 5-15 7 6 10 13 10 19 0 7-5 12-13 12Z"/>',
  splint: '<g transform="rotate(33 48 48)"><rect x="35" y="22" width="26" height="52" rx="6" fill="#dcb381"/><path fill="#e9fff6" d="M32 33h32v11H32zm0 18h32v11H32z"/><path fill="none" d="m38 41 19-6m-19 24 19-6"/></g>',
  school: '<path d="M28 67V47h40v20H28zm-5-20 25-15 25 15zm20 20V54h10v13z"/><path fill="#ffc869" stroke-width="1.5" d="m29 25 2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1zm19-8 2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1zm19 8 2 4 5 1-4 3 1 5-4-2-4 2 1-5-4-3 5-1z"/>',
  shield: '<path d="m48 22 22 9v17c0 15-8 24-22 30-14-6-22-15-22-30V31z"/><path fill="none" d="m38 49 7 7 14-15"/>'
};

function badgeArt(badge) {
  const [light, dark] = badge.colors ?? ["#a78de1", "#3f2767"];
  const motif = badgeMotifs[badge.motif] ?? badgeMotifs.shield;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
    <defs><linearGradient id="face" x2="0%" y2="100%"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
    <circle cx="48" cy="48" r="45" fill="#3c284b"/>
    <circle cx="48" cy="46" r="41" fill="url(#face)" stroke="#f4d79b" stroke-width="3"/>
    <circle cx="48" cy="46" r="36" fill="none" stroke="#fff1cc" stroke-opacity=".55"/>
    <g fill="#fff1cc" stroke="#392846" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${motif}</g>
  </svg>`;
}

function badgeCard(badge, stamped = false) {
  const earned = state.earnedBadges.includes(badge.id);
  const src = badge.image ? asset(badge.image) : "data:image/svg+xml," + encodeURIComponent(badgeArt(badge));
  return `<li class="reward-card${earned ? " earned" : ""}${stamped ? " reward-stamp" : ""}">
    <img class="reward-art" src="${src}" alt="" width="64" height="64">
    <div><h4>${badge.name}</h4><p>${badge.condition}</p>
      <span class="reward-state">${earned ? "Earned" : '<span class="reward-lock" aria-hidden="true"></span> Locked'}</span>
    </div>
  </li>`;
}

function badgesView() {
  return `<section class="badge-section" aria-labelledby="badges-heading">
    <h3 id="badges-heading">Badges</h3>
    <ul class="badge-grid">${badges.map((badge) => badgeCard(badge)).join("")}</ul>
  </section>`;
}

function miniAvatar() {
  const { skin, hair, color, shape } = chosenAvatar();
  return `<div class="mini" aria-hidden="true" style="--skin:${skin};--hair:${hair};--jacket:${color}">
    <div class="mini-shadow"></div>
    <div class="mini-body ${shape}">
      ${shape === "tuft" ? '<div class="mini-backpack"></div>' : ""}
      <div class="mini-leg left"></div><div class="mini-leg right"></div>
      <div class="mini-coat"><i></i></div>
      <div class="mini-face"><i></i><i></i></div><div class="mini-hair"><b></b><b></b></div>
    </div>
  </div>`;
}

function mapView(kind) {
  const inTown = kind === "town";
  const places = inTown ? town : campus;
  const { x, y } = state.positions[kind];
  const crumb = inTown ? '<span>Town map</span>' :
    '<button class="crumb" data-action="town">Town map</button><span class="crumb-divider">/</span><span>Campus map</span>';
  return `${header(crumb)}
    <main id="main" tabindex="-1" class="shell map-screen ${kind}">
      <div class="map-heading">
        <section class="section-title">${inTown ? "" : '<p class="eyebrow">SCHOOL · MONDAY</p>'}
          <h1>${inTown ? `${escapeHtml(playerName())}, Welcome to Morningside` : "Morningside High"}</h1>
          ${inTown ? "" : "<p>Follow the trail from the Starting Point. Click a location to visit it.</p>"}
        </section>
        ${inTown ? "" : '<button class="secondary" data-action="town">Back to town</button>'}
      </div>
      <section class="map-main" aria-label="${inTown ? "Morningside" : "Campus"} map">
        <div class="${inTown ? "map-viewport" : "map-viewport campus-scroll"}">
          <div class="map-stage" id="map-stage" tabindex="0" aria-label="${inTown ? "Walkable map" : "Campus map with six stops"}. Click or use the arrow keys to walk.">
            <img class="map-art" src="${asset(inTown ? "town-hd.jpg" : `${kind}.jpg`)}" alt="" draggable="false">
            ${inTown ? "" : '<span class="campus-restaurant-label" aria-hidden="true">Restaurant</span>'}
            <div class="walk-line" aria-hidden="true"></div><div class="walk-target" aria-hidden="true"></div>
            ${places.map((place) => {
              const visit = !inTown && state.visited.includes(place.id);
              const caseId = inTown ? null : segmentForPlace(place.id);
              const done = caseId && caseComplete(caseId);
              const current = inTown ? place.id === "school" : caseId && (caseUnlocked(caseId) || done);
              const locked = inTown && !current;
              const marker = locked ? '<span class="pin-lock"></span>' : done ? "✓" : visit || current ? "✦" : "·";
              return `<button class="map-pin${inTown ? "" : " campus-pin"}${current ? " lit" : ""}${locked ? " locked" : ""}"
                 style="--x:${place.x}%;--y:${place.y}%"
                type="button" data-place="${place.id}" aria-label="${place.label}${locked ? ", locked, coming soon" : caseId ? ", " + caseStatus(caseId) : visit ? ", explored" : ""}">
                ${inTown || marker !== "·" ? `<span class="pin-dot" aria-hidden="true">${marker}</span>` : ""}
                ${inTown ? `<span class="pin-label">${place.label}</span>` : ""}
              </button>`;
            }).join("")}
            <div class="mini-anchor" style="left:${x}%;top:${y}%">${miniAvatar()}</div>
          </div>
        </div>
        <div class="map-controls"><span><span class="control-icon" aria-hidden="true">⊹</span> ${inTown ? "Click anywhere to explore the town" : "Click anywhere to walk"}</span>
          <span class="key-help"><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> Move</span></div>
      </section>
    </main>`;
}

/* =====================================================================
   v5 story engine (owner: interaction team). Content lives in cases.js.
   Order of one action (docs/GAME_DESIGN_v5.md, “状态模型”):
   confirm → advance delegations → apply effects / safety rules →
   beat +1 and timed events → choose next node → show → save.
   ===================================================================== */

const verbs = GAME.verbs;
const segmentOf = (id) => GAME.segments[id];
const runSeg = () => segmentOf(state.story.seg);
const runNode = () => runSeg().nodes?.[state.story.node];
const nextScheduled = () => GAME.schedule[state.day];
const casesForPlace = (placeId) => caseSegments.filter((id) => segmentOf(id).mapPlace === placeId);
const segmentForPlace = (placeId) => casesForPlace(placeId).find((id) => !caseComplete(id)) ?? casesForPlace(placeId)[0];
const caseComplete = (id) => state.completed.includes(id);
const caseUnlocked = (id) => schoolCases.find((entry) => entry.id === id)?.requires.every(caseComplete) ?? false;
const canResume = (id) => state.story?.seg === id && !state.story.ended &&
  Boolean(state.story.scenario || segmentOf(id)?.nodes?.[state.story.node]);

function caseStatus(id) {
  if (caseComplete(id)) return "Completed";
  if (!caseUnlocked(id)) return "Locked";
  return canResume(id) ? "In Progress" : "Available";
}

function prerequisiteText(id) {
  const remaining = schoolCases.find((entry) => entry.id === id).requires
    .filter((required) => !caseComplete(required)).map((required) => segmentOf(required).title);
  return "Complete " + remaining.join(" and ") + " first.";
}

function currentObjective() {
  return caseSegments.find((id) => !caseComplete(id) && caseUnlocked(id));
}

function openCase(id) {
  if (!caseUnlocked(id) && !caseComplete(id)) return showLater(id);
  if (canResume(id)) return goTo("story");
  if (!caseComplete(id)) state.day = GAME.schedule.indexOf(id);
  startSegment(id);
}

function objectiveButton() {
  const id = currentObjective();
  if (!id) return '<button type="button" class="primary full" data-action="notebook">Review Notebook</button>';
  return `<button type="button" class="primary full" data-action="current-objective">${canResume(id) ? "Resume Case" : "Start Case"}</button>`;
}
const ENDING_NAMES = { good: "You Made a Difference", recovered: "Back on Track", bad: "Someone Had to Step In" };

/* ---------- conditions and lines ---------- */

function holds(test) {
  if (!test) return true;
  if (Array.isArray(test)) return test.every(holds);
  const negate = test.startsWith("!");
  const body = negate ? test.slice(1) : test;
  const [kind, value] = body.split(/:(.*)/s);
  const run = state.story || {};
  let result = false;
  if (kind === "flag") result = Boolean(run.flags?.[value]);
  else if (kind === "clue") result = Boolean(run.clues?.includes(value));
  else if (kind === "memory") result = state.memory.includes(value) || Boolean(run.memory?.includes(value));
  else if (kind === "ending") {
    const [segId, ending] = value.split("=");
    result = state.endings[segId] === ending;
  }
  return negate ? !result : result;
}

function resolveLines(lines = []) {
  return lines.filter((line) => holds(line.if)).map((line) => line.habit === undefined ? { ...line }
    : { who: "you", text: HABITS[state.avatar]?.[line.habit] || "Okay. Think." });
}

function speakerName(who) {
  if (who === "you") return playerName();
  return CAST[who]?.name ?? who;
}

function lineHtml(line) {
  if (line.who === "narrator") return `<p class="feed-line narrator${line.tone ? " " + line.tone : ""}">${escapeHtml(line.text)}</p>`;
  const isYou = line.who === "you";
  const portrait = npcPortraits[line.who];
  return `<div class="feed-line${isYou ? " you" : ""}${line.tone ? " " + line.tone : ""}">
    <span class="feed-speaker">${portrait ? `<img class="feed-portrait" src="${asset(portrait)}" alt="">` : ""}${escapeHtml(speakerName(line.who))}${isYou ? ' <span class="voice-label">Inner voice</span>' : ""}</span>
    <span class="feed-text">${escapeHtml(line.text)}</span></div>`;
}

/* Image or placeholder. Visual team fills CLUE_IMAGES[id].file. */
function clueImageHtml(id, extraClass = "") {
  const entry = CLUE_IMAGES[id];
  if (!entry) return "";
  if (entry.file) return `<figure class="clue-image ${extraClass}"><img src="${asset(entry.file)}" alt="${escapeHtml(entry.alt)}"></figure>`;
  return `<figure class="clue-image placeholder ${extraClass}" data-image-id="${id}">
    <div class="placeholder-box" aria-hidden="true"><span>${id}</span><small>${entry.kind} image · design pending</small></div>
    <figcaption>${escapeHtml(entry.alt)}</figcaption></figure>`;
}

/* ---------- starting, moving, saving a checkpoint ---------- */

function startSegment(id) {
  if (schoolScenario[id]) return beginSchoolScenario(id);
  const seg = segmentOf(id);
  state.story = {
    seg: id, node: null, beat: 0, flags: {}, clues: [], memory: [], stickers: [],
    status: seg.status?.value || "", image: null, feed: [], used: [],
    unresolved: [], warned: [], unsafeStreak: 0, hadWarning: false,
    delegations: [], fired: [], history: [], checkpoint: null,
    verb: null, pending: null, explain: null, ended: null, quiz: null
  };
  if (seg.mapPlace) rememberLocation(seg.mapPlace, seg.kind === "case");
  if (seg.kind === "check") state.story.quiz = { index: 0, picked: null, answers: [] };
  else goToNode(seg.start);
  goTo("story");
}

function snapshot(run) {
  const { checkpoint, history, ...rest } = run;
  return JSON.stringify(rest);
}

function goToNode(id, carry = []) {
  const run = state.story;
  if (id === "END") return finishInterlude();
  const node = runSeg().nodes[id];
  run.node = id;
  run.verb = null;
  run.pending = null;
  run.explain = node.type === "explain" ? { action: null, clue: null, text: "", stage: "pick", revised: false } : null;
  run.feed = [...carry, ...resolveLines(node.lines)];
  if (node.image) run.image = node.image;
  if (node.fire) run.feed.push(...fireTrigger(node.fire));
  if (node.checkpoint) run.checkpoint = snapshot(run);
  if (node.type === "end") finishCase();
}

/* ---------- options ---------- */

const optionKey = (index) => `${state.story.node}#${index}`;

function visibleOptions() {
  const node = runNode();
  return (node?.options || []).map((option, index) => ({ option, index }))
    .filter(({ option, index }) => holds(option.if) && !(option.once && state.story.used.includes(optionKey(index))));
}

function choose(index) {
  const option = runNode().options[index];
  const seg = runSeg();
  if (seg.kind === "case" && verbs[option.verb]?.beat) {
    state.story.pending = index;
    persist();
    render(true);
    document.querySelector("#confirm-action")?.focus({ preventScroll: true });
    return;
  }
  perform(index);
}

function perform(index) {
  const run = state.story;
  const option = runNode().options[index];
  const costsBeat = runSeg().kind === "case" && Boolean(verbs[option.verb]?.beat);
  run.pending = null;
  run.verb = null;
  run.history.push({ node: run.node, verb: option.verb, label: option.label, safety: option.safety || "safe", beat: run.beat });
  if (option.once) run.used.push(optionKey(index));

  // Friends finish what they were doing before anything new is added.
  const out = tickDelegations();

  if (option.safety === "unsafe") {
    const hazard = option.hazard;
    if (run.warned.includes(hazard) && run.unresolved.includes(hazard)) return badEnding(option);
    if (!run.warned.includes(hazard)) run.warned.push(hazard);
    if (!run.unresolved.includes(hazard)) run.unresolved.push(hazard);
    run.unsafeStreak = 1;
    run.hadWarning = true;
    out.unshift(...resolveLines(option.warning).map((line) => ({ ...line, tone: "warn" })));
    out.push(...afterBeat(costsBeat));
    return settle(out);
  }

  if (option.safety === "unsuitable") {
    out.unshift(...resolveLines(option.reply).map((line) => ({ ...line, tone: "note" })));
    out.push(...afterBeat(costsBeat));
    return settle(out);
  }

  applyEffects(option.effects);
  (option.resolves || []).forEach((hazard) => {
    if (run.unresolved.includes(hazard)) run.unresolved = run.unresolved.filter((h) => h !== hazard);
  });
  if (!run.unresolved.length) run.unsafeStreak = 0;
  out.unshift(...resolveLines(option.reply));
  out.push(...afterBeat(costsBeat));
  return settle(out, option.next);
}

/* Show the results, then move on if a node is finished. */
function settle(out, next) {
  const run = state.story;
  const advance = runNode()?.advance;
  const target = next || (advance && advance.when.every((flag) => run.flags[flag]) ? advance.next : null);
  if (target) goToNode(target, out);
  else run.feed.push(...out);
  persist();
  render(true);
  const last = [...document.querySelectorAll(".feed-line")].pop();
  if (last) announce(last.textContent.replace(/\s+/g, " ").trim());
}

function applyEffects(effects = {}) {
  const run = state.story;
  (effects.flags || []).forEach((flag) => { run.flags[flag] = true; });
  (effects.clues || []).forEach((clue) => { if (!run.clues.includes(clue)) run.clues.push(clue); });
  (effects.memory || []).forEach((item) => { if (!run.memory.includes(item)) run.memory.push(item); });
  if (effects.sticker && !run.stickers.includes(effects.sticker)) run.stickers.push(effects.sticker);
  if (effects.status) run.status = effects.status;
  if (effects.image) run.image = effects.image;
  if (effects.delegate) {
    const { who, task, beats = 1, done = {} } = effects.delegate;
    run.delegations.push({ who, task, left: beats, done, finished: false });
    if (run.delegations.length >= 2 && runSeg().kind === "case") {
      applyEffects({ sticker: "teamCaptain", memory: ["c3_teamSplit"] });
    }
  }
}

function tickDelegations() {
  const out = [];
  state.story.delegations.filter((d) => !d.finished).forEach((d) => {
    d.left -= 1;
    if (d.left > 0) return;
    d.finished = true;
    applyEffects({ flags: d.done.flags });
    out.push(...resolveLines(d.done.lines));
  });
  return out;
}

function afterBeat(costsBeat) {
  if (!costsBeat) return [];
  const run = state.story;
  run.beat += 1;
  const out = [];
  (runSeg().triggers || []).forEach((trigger) => {
    if (run.beat >= trigger.atBeat) out.push(...fireTrigger(trigger.id));
  });
  return out;
}

function fireTrigger(id) {
  const run = state.story;
  if (run.fired.includes(id)) return [];
  const trigger = (runSeg().triggers || []).find((t) => t.id === id);
  if (!trigger) return [];
  run.fired.push(id);
  applyEffects(trigger.effects);
  return resolveLines(trigger.lines).map((line) => ({ ...line, tone: "event" }));
}

/* “Wait a moment” while friends are busy: costs a beat, nothing else. */
function waitBeat() {
  const out = tickDelegations();
  out.unshift({ who: "narrator", text: "You wait a moment." });
  out.push(...afterBeat(true));
  state.story.history.push({ node: state.story.node, verb: "WAIT", label: "Wait", safety: "safe", beat: state.story.beat });
  settle(out);
}

/* ---------- endings ---------- */

function badEnding(option) {
  const run = state.story;
  const seg = runSeg();
  run.history.push({ node: run.node, event: "bad-ending", hazard: option.hazard });
  run.ended = { type: "bad", what: option.badText, hint: option.hint, text: seg.endings.bad.text, showHint: false };
  persist();
  render(true);
}

function finishCase() {
  const run = state.story;
  const id = run.seg;
  const seg = runSeg();
  const type = run.hadWarning ? "recovered" : "good";
  if (type === "recovered" && !run.stickers.includes("courseCorrect")) run.stickers.push("courseCorrect");
  run.memory.forEach((item) => { if (!state.memory.includes(item)) state.memory.push(item); });
  state.endings[id] = type;
  state.scrapbook[id] = { ending: type, stickers: [...run.stickers], history: run.history.length };
  const firstTime = !caseComplete(id);
  const lockedBefore = caseSegments.filter((caseId) => !caseUnlocked(caseId));
  if (firstTime) state.completed.push(id);
  const newBadges = awardBadges();
  pendingStamps = newBadges;
  const newLocations = lockedBefore.filter((caseId) => caseUnlocked(caseId) && !caseComplete(caseId));
  if (nextScheduled() === id) state.day += 1;
  run.ended = { type, firstTime, newBadges, newLocations };
  run.feed = [...run.feed, ...resolveLines(seg.endings[type].lines)];
}

function finishInterlude() {
  const run = state.story;
  run.memory.forEach((item) => { if (!state.memory.includes(item)) state.memory.push(item); });
  if (nextScheduled() === run.seg) state.day += 1;
  continueDay();
}

function retryCheckpoint() {
  const run = state.story;
  const saved = JSON.parse(run.checkpoint);
  state.story = { ...saved, history: [...run.history, { event: "retry-from-checkpoint", node: saved.node }], checkpoint: run.checkpoint, ended: null };
  persist();
  render(true);
}

/* After a segment: interludes and the final check play straight on;
   cases are reached by walking there on the campus map. */
function continueDay() {
  const next = nextScheduled();
  if (!next) { state.story = null; goTo("chapter-end"); return; }
  const seg = segmentOf(next);
  if (seg.kind === "case") { state.story = null; goTo("campus"); announce(`Up next: ${seg.label}, ${seg.time}`); return; }
  startSegment(next);
}

/* ---------- views ---------- */

function storyHeading(seg, run) {
  const caseInfo = seg.kind === "case" ? ` · Case ${caseSegments.indexOf(run.seg) + 1} of ${caseSegments.length}` : "";
  return `<div class="story-heading">
    <div class="section-title"><p class="eyebrow">${escapeHtml(seg.label)} · ${seg.time}${caseInfo}</p>
      <h1>${escapeHtml(run.ended ? ENDING_NAMES[run.ended.type] : seg.title)}</h1></div>
    <button type="button" class="secondary" data-action="leave-story">Campus map</button>
  </div>`;
}

function sidePanel(seg, run) {
  if (seg.kind !== "case") return "";
  const busy = Object.fromEntries(run.delegations.filter((d) => !d.finished).map((d) => [d.who, d.task]));
  return `<aside class="play-side" aria-label="Situation">
    <section class="status-box" aria-live="polite">
      <p class="eyebrow">${escapeHtml(seg.status.label)}</p>
      <p class="status-value">${escapeHtml(run.status)}</p>
      <p class="beat-count">Beat ${run.beat}</p>
    </section>
    <section class="cast-box"><p class="eyebrow">People here</p>
      <ul>${seg.cast.map((who) => `<li><span class="cast-name">${escapeHtml(CAST[who].name)}</span>
        <span class="cast-task">${escapeHtml(busy[who] ? busy[who] + "…" : CAST[who].role)}</span></li>`).join("")}</ul>
    </section>
  </aside>`;
}

function actionArea(seg, run) {
  const node = runNode();
  if (node.continueTo) {
    return `<div class="dialogue-actions"><button class="primary" id="continue-btn" data-action="continue-node">Continue</button></div>`;
  }
  const options = visibleOptions();
  if (run.pending !== null) {
    const option = node.options[run.pending];
    return `<div class="confirm-box" role="group" aria-label="Confirm action">
      <p><strong>${escapeHtml(verbs[option.verb].label)}:</strong> ${escapeHtml(option.label)}</p>
      <div class="dialogue-actions"><button class="secondary" data-action="cancel-pending">Back</button>
        <button class="primary" id="confirm-action" data-action="confirm-pending">Do it</button></div></div>`;
  }
  const groups = {};
  options.forEach((item) => { (groups[item.option.verb] ||= []).push(item); });
  const verbOrder = [...(seg.verbs || []), ...Object.keys(groups).filter((v) => !(seg.verbs || []).includes(v))]
    .filter((v) => groups[v]);
  const waiting = seg.kind === "case" && run.delegations.some((d) => !d.finished);
  const optionButtons = (items) => `<div class="choice-list">${items.map(({ option, index }) =>
    `<button class="choice" data-choice="${index}">${escapeHtml(option.label)}</button>`).join("")}</div>`;

  // Interludes, phone calls and single-verb moments show their choices directly.
  if (seg.kind !== "case" || node.mode === "call" || verbOrder.length === 1) {
    return `<section class="decision" aria-label="Your move">${optionButtons(options)}</section>`;
  }
  const open = run.verb && groups[run.verb] ? run.verb : null;
  return `<section class="decision" aria-label="Your move">
    <div class="verb-bar" role="toolbar" aria-label="Actions">
      ${verbOrder.map((v) => `<button class="verb${open === v ? " active" : ""}" data-verb="${v}" aria-pressed="${open === v}">
        ${escapeHtml(verbs[v].label)} <span class="verb-count">${groups[v].length}</span></button>`).join("")}
      ${waiting ? '<button class="verb wait" data-action="wait">Wait a moment</button>' : ""}
    </div>
    ${open ? `<h2 class="verb-heading">${escapeHtml(verbs[open].label)}${verbs[open].beat ? ' <span class="beat-note">takes a beat</span>' : ""}</h2>${optionButtons(groups[open])}`
      : '<p class="fine verb-hint">Pick an action type to see what you can do.</p>'}
  </section>`;
}

function explainArea(node, run) {
  const ex = run.explain;
  const pickedAction = node.actions.find((a) => a.id === ex.action);
  const pickedClue = node.clues.find((c) => c.id === ex.clue);
  const chips = (items, kind, current) => items.map((item) => {
    const noticed = kind === "clue" && (item.always || run.clues.includes(item.id));
    return `<button type="button" class="chip${current === item.id ? " picked" : ""}" data-explain-${kind}="${item.id}"
      aria-pressed="${current === item.id}">${escapeHtml(item.label)}${noticed && !item.always ? ' <span class="noticed">noticed</span>' : ""}</button>`;
  }).join("");
  const asked = `<div class="explain-ask">${lineHtml({ who: node.asker, text: node.question })}
    <p class="fine">Story paused. In a real emergency, act first — don't stop to explain.</p></div>`;
  if (ex.stage === "pick") {
    return `${asked}<form id="explain-form" class="explain-form">
      <p class="sentence">I would <strong>${pickedAction ? escapeHtml(pickedAction.label) : "___"}</strong>
        because I noticed <strong>${pickedClue ? escapeHtml(pickedClue.label) : "___"}</strong>.</p>
      <fieldset><legend>I would…</legend><div class="chip-row">${chips(node.actions, "action", ex.action)}</div></fieldset>
      <fieldset><legend>because I noticed…</legend><div class="chip-row">${chips(node.clues, "clue", ex.clue)}</div></fieldset>
      <label for="explain-text">In your own words (optional)</label>
      <textarea id="explain-text" rows="2" maxlength="400">${escapeHtml(ex.text)}</textarea>
      <div class="dialogue-actions"><button type="submit" class="primary"${ex.action && ex.clue ? "" : " disabled"}>Answer</button></div>
    </form>`;
  }
  const response = ex.response;
  const replyLine = response.who ? lineHtml({ who: response.who, text: response.text })
    : lineHtml({ who: "reflect", text: response.coach });
  if (ex.stage === "feedback") {
    return `${asked}<div class="explain-result">${replyLine}
      <div class="dialogue-actions">
        <button class="secondary" data-action="explain-keep">Keep my answer</button>
        <button class="primary" data-action="explain-revise">Change my answer</button></div></div>`;
  }
  return `${asked}<div class="explain-result">${replyLine}
    <div class="choice-feedback proceed"><p><strong>Care principle:</strong> ${escapeHtml(node.principle)}</p></div>
    <div class="dialogue-actions"><button class="primary" id="continue-btn" data-action="explain-continue">Continue</button></div></div>`;
}

function submitExplain() {
  const run = state.story;
  const node = runNode();
  const ex = run.explain;
  const response = node.responses.find((r) => r.action === ex.action && r.clue === ex.clue)
    || node.responses.find((r) => r.action === ex.action && !r.clue)
    || node.responses.find((r) => r.action === ex.action)
    || { coach: "Name one detail you noticed and connect it to what you'd do next." };
  run.history.push({ node: run.node, explain: true, action: ex.action, clue: ex.clue, text: ex.text, revised: ex.revised });
  ex.response = response;
  ex.stage = response.who || ex.revised ? "done" : "feedback";
  persist();
  render(true);
  document.querySelector(".explain-result button.primary")?.focus({ preventScroll: true });
}

function endingArea(seg, run) {
  const end = run.ended;
  if (end.type === "bad") {
    return `<section class="ending bad">
      <p class="eyebrow">THIS RUN OF THE SIMULATION DIDN'T REACH SAFE CARE</p>
      <p class="ending-what"><strong>What happened:</strong> ${escapeHtml(end.what)}</p>
      <p>${escapeHtml(end.text)}</p>
      ${end.showHint ? `<div class="choice-feedback"><p><strong>Hint:</strong> ${escapeHtml(end.hint)}</p></div>` : ""}
      <div class="dialogue-actions">
        ${end.showHint ? "" : '<button class="secondary" data-action="show-hint">Show one hint</button>'}
        <button class="secondary" data-action="leave-story">Campus map</button>
        <button class="primary" data-action="retry-checkpoint">Retry from checkpoint</button>
      </div></section>`;
  }
  const page = state.scrapbook[run.seg];
  const endingData = seg.endings[end.type];
  const rewards = badges.filter(({ id }) => end.newBadges?.includes(id));
  const stamps = pendingStamps;
  pendingStamps = [];
  const next = currentObjective();
  return `<section class="ending ${end.type}">
    <div class="feed">${run.feed.map(lineHtml).join("")}</div>
    <div class="notebook-page">
      <p class="eyebrow">${end.firstTime ? "CASE COMPLETED · NOTEBOOK ENTRY UNLOCKED" : "CASE REVIEWED · NOTEBOOK UPDATED"}</p>
      <h2>${escapeHtml(seg.title)}</h2>
      <p class="ending-tag ${end.type}">${ENDING_NAMES[end.type]}</p>
      ${clueImageHtml(endingData.image, "photo")}
      ${stickerRow(page.stickers)}
      <h2>Care card</h2>
      <ol class="care-card">${seg.careCard.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
      <p class="fine">Simulated decision practice. It doesn't certify physical first-aid skills.</p>
    </div>
    ${rewards.length ? `<section class="result-rewards"><h3>Badges earned</h3>
      <ul class="badge-grid">${rewards.map((badge) => badgeCard(badge, stamps.includes(badge.id))).join("")}</ul></section>` : ""}
    ${end.newLocations?.length ? `<p class="result-unlock">Now open: ${end.newLocations.map((id) => escapeHtml(segmentOf(id).label)).join(", ")}</p>` : ""}
    <p>${next ? `Up next: ${escapeHtml(segmentOf(next).title)}` : "All available cases completed"}</p>
    <div class="dialogue-actions">
      <button class="secondary" data-action="replay">Replay case</button>
      <button class="secondary" data-action="leave-story">Campus map</button>
      ${objectiveButton()}
    </div></section>`;
}

function stickerRow(ids = []) {
  if (!ids.length) return "";
  return `<ul class="sticker-row" aria-label="Stickers">${ids.map((id) => `<li class="sticker">
    <strong>${escapeHtml(STICKERS[id].label)}</strong><span>${escapeHtml(STICKERS[id].text)}</span></li>`).join("")}</ul>`;
}

function quizArea(seg, run) {
  const quiz = run.quiz;
  if (quiz.index >= seg.questions.length) {
    const correct = quiz.answers.filter((a) => a.correct).length;
    return `<section class="quiz-done"><p>You chose the safest response in ${correct} of ${seg.questions.length} new situations.</p>
      <p class="fine">These are quick transfer checks with options. They don't measure long-term memory or real-world performance.</p>
      <div class="dialogue-actions"><button class="primary" id="continue-btn" data-action="quiz-finish">Finish the day</button></div></section>`;
  }
  const q = seg.questions[quiz.index];
  const picked = quiz.picked;
  return `<section class="quiz">
    ${quiz.index === 0 ? `<p class="feed-line narrator">${escapeHtml(seg.intro)}</p>` : ""}
    <p class="eyebrow">Situation ${quiz.index + 1} of ${seg.questions.length}</p>
    <h2>${escapeHtml(q.text)}</h2>
    <div class="choice-list">${q.options.map((o, i) => `<button class="choice${picked === i ? (o.correct ? " right" : " wrong") : ""}"
      data-quiz="${i}" ${picked !== null ? "disabled" : ""}>${escapeHtml(o.label)}</button>`).join("")}</div>
    ${picked !== null ? `<div class="choice-feedback ${q.options[picked].correct ? "proceed" : ""}">
      <p><strong>${q.options[picked].correct ? "Safest choice." : "Not the safest choice."}</strong> ${escapeHtml(q.feedback)}</p></div>
      <div class="dialogue-actions"><button class="primary" id="continue-btn" data-action="quiz-next">Next</button></div>` : ""}
  </section>`;
}

function storyView() {
  const run = state.story;
  const seg = runSeg();
  const node = runNode();
  let body;
  if (seg.kind === "check") body = quizArea(seg, run);
  else if (run.ended) body = endingArea(seg, run);
  else body = `${run.image ? clueImageHtml(run.image) : ""}
    <div class="feed${node.mode === "call" ? " phone" : ""}">${node.mode === "call" ? '<p class="eyebrow">ON THE PHONE · 911</p>' : ""}${run.feed.map(lineHtml).join("")}</div>
    ${node.type === "explain" ? explainArea(node, run) : actionArea(seg, run)}`;
  return `${header('<button class="crumb" data-action="leave-story">Campus map</button><span class="crumb-divider">/</span><span>Story</span>')}
    <main id="main" tabindex="-1" class="shell story-screen v5">
      ${storyHeading(seg, run)}
      <article class="story-card${run.ended ? " ended" : ""}">
        <div class="story-art art-${seg.art}">
          <img src="${asset(`scene-${seg.art}.jpg`)}" alt="">
          <div class="scene-chip"><span aria-hidden="true">✦</span> ${escapeHtml(seg.label)}</div>
        </div>
        <div class="play-grid${seg.kind === "case" && !run.ended ? "" : " single"}">
          ${run.ended ? "" : sidePanel(seg, run)}
          <section class="play-main">${body}</section>
        </div>
      </article>
      <details class="care-sources"><summary>Care sources & demo limits</summary><p>Educational decision practice for U.S. grades 9–12. No diagnosis, certification or physical-skill assessment. Feedback is authored; no AI connection. Progress stays in this browser.</p><p><a href="https://www.redcross.org/take-a-class/resources/learn-first-aid/burns" target="_blank" rel="noopener">American Red Cross: burns</a> · <a href="https://www.redcross.org/take-a-class/resources/learn-first-aid/fractures" target="_blank" rel="noopener">American Red Cross: fractures</a> · <a href="https://www.mayoclinic.org/first-aid/first-aid-cuts/basics/art-20056711" target="_blank" rel="noopener">Mayo Clinic: cuts and scrapes</a> · <a href="https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html" target="_blank" rel="noopener">CDC: wound management and tetanus</a></p></details>
    </main>`;
}

function chapterEndView() {
  return `${header("<span>Chapter 01 complete</span>")}
    <main id="main" tabindex="-1" class="shell story-screen v5">
      <div class="story-heading"><div class="section-title"><p class="eyebrow">CHAPTER 01 COMPLETE</p><h1>Monday Survived!</h1></div></div>
      <article class="story-card"><div class="play-main chapter-end">
        <p class="dialogue-copy">Three activities. Three unexpected emergencies. Definitely not the Monday you planned.</p>
        ${notebookHtml()}
        <p class="feed-line narrator">Next time: somewhere quiet. Somewhere nothing could possibly go wrong. Right?</p>
        <div class="dialogue-actions"><button class="secondary" data-action="town">Town map</button>
          <button class="primary" data-action="campus">Campus map</button></div>
      </div></article>
    </main>`;
}

function notebookHtml() {
  const pages = [...caseSegments, "classroom"].filter((id) => state.scrapbook[id]);
  if (!pages.length) return '<p>Your Spirit Week notebook is empty. Finish a case to add a page.</p>';
  return `<div class="notebook">${pages.map((id) => {
    const seg = segmentOf(id);
    const page = state.scrapbook[id];
    return `<section class="notebook-page" data-case-id="${id}">
      <p class="eyebrow">${escapeHtml(seg.time)} · ${escapeHtml(seg.label)}</p>
      <h2>${escapeHtml(seg.title)}${id === "classroom" ? " · Archived cut case" : ""}</h2>
      <p class="ending-tag ${page.ending}">${ENDING_NAMES[page.ending]}</p>
      ${clueImageHtml(seg.endings[page.ending].image, "photo")}
      ${stickerRow(page.stickers)}
      <details><summary>Care card</summary><ol class="care-card">${seg.careCard.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol></details>
    </section>`;
  }).join("")}</div>`;
}

function showNotebook() {
  openDialog(`<div class="dialog-inner notebook-dialog"><p class="eyebrow">SPIRIT WEEK NOTEBOOK</p>
    <h2>${escapeHtml(playerName())}'s Monday</h2>${notebookHtml()}
    <button class="primary full" data-action="close-modal">Close</button></div>`, "Spirit Week notebook");
}

function render(focusMain = false) {
  cancelWalk();
  stopScenarioTimer();
  scenarioPicked = false;
  scenarioPointer?.ghost?.remove();
  scenarioPointer = null;
  if (state.screen === "story" && state.story?.scenario) {
    app.innerHTML = scenarioView();
    if (CASES[state.story.seg]) caseAfterRender();
  }
  else if (state.screen === "story" && state.story) app.innerHTML = storyView();
  else if (state.screen === "chapter-end") app.innerHTML = chapterEndView();
  else if (state.screen === "town" || state.screen === "campus") app.innerHTML = mapView(state.screen);
  else if (state.screen === "avatar") app.innerHTML = avatarView();
  else app.innerHTML = openingView();
  if (state.screen === "campus" || (state.screen === "town" && matchMedia("(max-aspect-ratio: 1/1)").matches)) {
    revealCampusPosition(app.querySelector("#map-stage"), state.positions[state.screen].x);
  }
  if (focusMain) {
    document.querySelector(state.screen === "account" ? "#account-email" : state.screen === "town" ? "#map-stage" : "#main").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function cancelWalk() {
  if (animation !== null) cancelAnimationFrame(animation);
  animation = null;
}

function revealCampusPosition(map, x) {
  const viewport = map.parentElement;
  const avatarX = map.clientWidth * x / 100;
  const margin = 52;
  if (avatarX < viewport.scrollLeft + margin) {
    viewport.scrollLeft = avatarX - margin;
  } else if (avatarX > viewport.scrollLeft + viewport.clientWidth - margin) {
    viewport.scrollLeft = avatarX - viewport.clientWidth + margin;
  }
}

function campusTrailY(x) {
  const next = campusTrail.findIndex((point) => point.x >= x);
  if (next === -1) return campusTrail[campusTrail.length - 1].y;
  if (next === 0) return campusTrail[0].y;
  const from = campusTrail[next - 1];
  const to = campusTrail[next];
  return from.y + (to.y - from.y) * (x - from.x) / (to.x - from.x);
}

function nearestTownRoad({ x, y }) {
  let nearest = { distance: Infinity };
  for (const edge of townRoads) {
    const [from, to] = edge;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    // Weight x to match the 3:2 artwork instead of treating the map as a square.
    const t = Math.max(0, Math.min(1, (2.25 * (x - from.x) * dx + (y - from.y) * dy) / (2.25 * dx * dx + dy * dy)));
    const point = { x: from.x + t * dx, y: from.y + t * dy };
    const distance = Math.hypot(1.5 * (x - point.x), y - point.y);
    if (distance < nearest.distance) nearest = { edge, t, point, distance };
  }
  return nearest;
}

function townWalkRoute(from, to) {
  const start = nearestTownRoad(from);
  const finish = nearestTownRoad(to);
  const neighbors = new Map();
  for (const edge of townRoads) {
    const stops = [start, finish].filter((stop) => stop.edge === edge).sort((a, b) => a.t - b.t);
    const points = [edge[0], ...stops.map((stop) => stop.point), edge[1]];
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      neighbors.set(a, [...(neighbors.get(a) ?? []), b]);
      neighbors.set(b, [...(neighbors.get(b) ?? []), a]);
    }
  }
  // The roads connect around the fountain without loops, so every stop has one route.
  const queue = [start.point];
  const previous = new Map([[start.point, null]]);
  for (const point of queue) {
    if (point === finish.point) break;
    for (const next of neighbors.get(point)) {
      if (previous.has(next)) continue;
      previous.set(next, point);
      queue.push(next);
    }
  }
  const route = [];
  for (let point = finish.point; point; point = previous.get(point)) route.push(point);
  return route.reverse();
}

function townWalkPosition(legs, progress) {
  for (const { from, to, distance } of legs) {
    if (distance > 0 && progress < distance) {
      const t = progress / distance;
      return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t };
    }
    progress -= distance;
  }
  return legs.at(-1).to;
}

function walkTo(x, y, onArrive) {
  const map = document.querySelector("#map-stage");
  if (!map) return;
  cancelWalk();
  const kind = state.screen;
  const position = state.positions[kind];
  const followTrail = kind === "campus" && Boolean(onArrive);
  const mark = map.querySelector(".mini-anchor");
  const target = map.querySelector(".walk-target");
  const line = map.querySelector(".walk-line");
  const roadRoute = kind === "town" ? townWalkRoute(position, { x, y }) : null;
  const legs = roadRoute?.slice(1).map((to, i) => {
    const from = roadRoute[i];
    return { from, to, distance: Math.hypot((to.x - from.x) * map.clientWidth / 100, (to.y - from.y) * map.clientHeight / 100) };
  });
  if (roadRoute) ({ x, y } = roadRoute.at(-1));
  const deltaX = x - position.x;
  const deltaY = y - position.y;
  const dx = deltaX * map.clientWidth / 100;
  const dy = deltaY * map.clientHeight / 100;
  const distance = legs ? legs.reduce((total, leg) => total + leg.distance, 0) : Math.hypot(dx, dy);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reducedMotion ? 0 : Math.min(1320, Math.max(180, distance * 2.7));
  target.style.left = x + "%";
  target.style.top = y + "%";
  target.classList.add("visible");
  line.style.left = position.x + "%";
  line.style.top = position.y + "%";
  line.style.width = distance + "px";
  line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
  line.classList.toggle("visible", !roadRoute && !followTrail);
  mark.classList.toggle("leftward", deltaX < 0);
  mark.classList.add("walking");
  const startX = position.x;
  const startY = position.y;
  const trailOffset = followTrail ? startY - campusTrailY(startX) : 0;
  const startTime = performance.now();
  function frame(now) {
    const amount = duration ? Math.min((now - startTime) / duration, 1) : 1;
    const eased = amount * amount * (3 - 2 * amount);
    if (legs) {
      const next = townWalkPosition(legs, distance * eased);
      if (next.x !== position.x) mark.classList.toggle("leftward", next.x < position.x);
      Object.assign(position, next);
    } else {
      position.x = startX + deltaX * eased;
      position.y = followTrail
        ? campusTrailY(position.x) + trailOffset * (1 - eased)
        : startY + deltaY * eased;
    }
    mark.style.left = position.x + "%";
    mark.style.top = position.y + "%";
    if (kind === "campus" || (kind === "town" && matchMedia("(max-aspect-ratio: 1/1)").matches)) revealCampusPosition(map, position.x);
    if (amount < 1) {
      animation = requestAnimationFrame(frame);
      return;
    }
    animation = null;
    mark.classList.remove("walking");
    line.classList.remove("visible");
    target.classList.remove("visible");
    persist();
    if (onArrive) onArrive();
  }
  animation = requestAnimationFrame(frame);
}

function visitPlace(id) {
  const kind = state.screen;
  const places = kind === "town" ? town : campus;
  const place = places.find((item) => item.id === id);
  if (!place) return;
  announce("Walking to " + place.label);
  const entrance = kind === "town" ? townEntrances[id] : place;
  walkTo(entrance.x, entrance.y, () => {
    if (kind === "town") {
      if (id !== "school") return showPreview(place);
      goTo("campus");
      return;
    }
    const ids = casesForPlace(id).sort((a, b) => Number(b === "cafeteria") - Number(a === "cafeteria"));
    if (!ids.length) return showPreview(place);
    openDialog(`<div class="dialog-inner"><h2>${escapeHtml(place.label)}</h2>
      <ul class="scenario-case-list">${ids.map((caseId) => {
        const status = caseStatus(caseId);
        return `<li><strong>${escapeHtml(segmentOf(caseId).title)}</strong><span>${status}</span>
          ${status === "Locked" ? `<p>${escapeHtml(prerequisiteText(caseId))}</p>`
            : `<button type="button" class="primary" data-case-entry="${caseId}">${canResume(caseId) ? "Resume case" : "Enter case"}</button>`}</li>`;
      }).join("")}</ul></div>`, place.label + " cases");

  });
}

function rememberLocation(id, moveAvatar) {
  if (!state.visited.includes(id)) state.visited.push(id);
  const place = findPlace(id);
  if (place && moveAvatar) state.positions.campus = { x: place.x, y: place.y };
}

function openDialog(content, label, { drawer = false, trigger = document.activeElement } = {}) {
  const dialog = document.createElement("dialog");
  dialog.id = "game-dialog";
  if (drawer) dialog.classList.add("account-drawer");
  dialog.setAttribute("aria-label", label);
  dialog.innerHTML = content;
  app.append(dialog);
  dialog.addEventListener("close", () => {
    dialog.remove();
    if (trigger?.isConnected && !document.querySelector("#game-dialog")) trigger.focus({ preventScroll: true });
  });
  dialog.showModal();
}

function showPreview(place) {
  if (state.screen === "campus") {
    openDialog(`<div class="dialog-inner"><span class="soon-badge">Preview</span>
      <h2>${escapeHtml(place.label)}</h2><p>This location is coming soon.</p>
      <button class="primary full" data-action="close-modal">Back to map</button></div>`, place.label + " preview");
    return;
  }
  const anchor = place.id === "home" ? "77% 21%" : place.id === "diner" ? "86% 69%" : "20% 75%";
  openDialog(`<div class="dialog-art" style="--anchor:${anchor};--art:url('${asset("town.jpg")}')"></div>
    <div class="dialog-inner"><span class="soon-badge">Coming Soon</span>
      <h2>${place.title}</h2><p>${place.detail}</p>
      <button class="primary full" data-action="close-modal">Back to map</button>
    </div>`, place.title + " chapter preview");
}

function showLater(id) {
  const seg = segmentOf(id);
  openDialog(`<div class="dialog-inner"><span class="soon-badge">Locked</span>
    <h2>${escapeHtml(seg.title)}</h2><p>${escapeHtml(prerequisiteText(id))}</p>
    <button class="primary full" data-action="close-modal">Back to map</button></div>`, seg.title);
}

function showProfile(trigger) {
  if (animation !== null) {
    cancelWalk();
    document.querySelector(".mini-anchor")?.classList.remove("walking");
    document.querySelector(".walk-line")?.classList.remove("visible");
    document.querySelector(".walk-target")?.classList.remove("visible");
    persist();
  }
  const completed = caseSegments.filter(caseComplete).length;
  const next = currentObjective();
  openDialog(`<div class="dialog-inner account-content">
    <div class="account-drawer-heading">
      <h2>Player Profile</h2>
      <button type="button" class="secondary" data-action="close-modal" autofocus>Close</button>
    </div>
    <div class="account-identity">
      <img src="${profileImage()}" alt="">
      <div><h3>${escapeHtml(playerName())}</h3><p>${escapeHtml(state.account)}</p></div>
    </div>
    <section class="profile-objective" aria-labelledby="objective-heading">
      <h3 id="objective-heading">Current Objective</h3>
      <p><strong>${next ? escapeHtml(segmentOf(next).title) : "All available cases completed"}</strong></p>
      ${next ? `<p>${escapeHtml(segmentOf(next).label)}</p>` : ""}
      ${objectiveButton()}
    </section>
    <section class="account-progress" aria-labelledby="progress-heading">
      <h3 id="progress-heading">School · Case Progress</h3>
      <p id="progress-count">${completed} of ${caseSegments.length} cases completed</p>
      <div class="case-progress-track" style="--case-count:${caseSegments.length}" role="progressbar"
        aria-labelledby="progress-heading" aria-valuemin="0" aria-valuemax="${caseSegments.length}"
        aria-valuenow="${completed}" aria-valuetext="${completed} of ${caseSegments.length} cases completed">
        ${caseSegments.map((_, index) => `<span class="${index < completed ? "filled" : ""}"></span>`).join("")}
      </div>
      <ul class="profile-cases">${schoolCases.map(({ id, topic }) => {
        const seg = segmentOf(id);
        const status = caseStatus(id);
        return `<li class="profile-case">
          <h4>${escapeHtml(seg.title)}</h4>
          <p>${escapeHtml(seg.label)} · ${escapeHtml(topic)}</p>
          <span class="case-status" data-status="${status}">${status}</span>
          ${status === "Locked" ? `<p class="case-prerequisite">${escapeHtml(prerequisiteText(id))}</p>` : ""}
        </li>`;
      }).join("")}</ul>
    </section>
    ${badgesView()}
    <section class="profile-notebook">
      <h3>Notebook</h3>
      <button type="button" class="secondary" data-action="notebook">Review Notebook</button>
    </section>
    <section class="profile-settings">
      <h3>Settings</h3>
      <div class="account-tools">
        <button class="secondary" data-action="edit-avatar">Change Character</button>
        <button class="secondary" data-action="reset-day-ask">Restart the Day</button>
        <button class="secondary" data-action="sign-out-ask">Sign Out</button>
      </div>
    </section>
  </div>`, "Player Profile", { drawer: true, trigger });
}

const actions = {
  title: () => goTo("title"),
  begin: () => state.account ? actions["edit-avatar"]() : goTo("account"),
  town: () => goTo("town"),
  campus: () => goTo("campus"),
  "edit-avatar": () => {
    document.querySelector("#game-dialog")?.close();
    pendingAvatar = state.characterReady && characterImage(state.avatar) ? state.avatar : null;
    goTo("avatar");
  },
  profile: showProfile,
  notebook: () => { document.querySelector("#game-dialog")?.close(); showNotebook(); },
  "close-modal": () => document.querySelector("#game-dialog")?.close(),
  "leave-story": () => goTo("campus"),
  "current-objective": () => {
    const id = currentObjective();
    if (!id) return;
    document.querySelector("#game-dialog")?.close();
    openCase(id);
  },
  replay: () => startSegment(state.story.seg),
  "retry-checkpoint": retryCheckpoint,
  "show-hint": () => { state.story.ended.showHint = true; persist(); render(true); },
  "confirm-pending": () => perform(state.story.pending),
  "cancel-pending": () => { state.story.pending = null; persist(); render(true); },
  wait: waitBeat,
  "continue-node": () => { goToNode(runNode().continueTo); persist(); render(true); },
  "explain-keep": () => { state.story.explain.stage = "done"; persist(); render(true); },
  "explain-revise": () => {
    Object.assign(state.story.explain, { stage: "pick", revised: true, action: null, clue: null });
    persist(); render(true);
  },
  "explain-continue": () => { goToNode(runNode().next); persist(); render(true); },
  "quiz-next": () => { const q = state.story.quiz; q.index += 1; q.picked = null; persist(); render(true); },
  "quiz-finish": () => {
    state.checkAnswers = state.story.quiz.answers;
    if (nextScheduled() === state.story.seg) state.day += 1;
    state.story = null;
    goTo("chapter-end");
  },
  "reset-day-ask": () => askConfirm("Restart Monday?",
    "You'll return to the town map. Your School case progress, notebook and badges will be cleared.", "Restart the day", "reset-day"),
  "reset-day": () => {
    document.querySelector("#game-dialog")?.close();
    Object.assign(state, { day: 0, memory: [], endings: {}, scrapbook: {}, completed: [], earnedBadges: [], visited: [], story: null, checkAnswers: null });
    goTo("town");
  },
  "sign-out-ask": () => askConfirm("Start as a new player?",
    "This signs out and clears this device's profile, character and notebook, then returns to the title screen.", "Sign out", "sign-out"),
  "sign-out": () => {
    document.querySelector("#game-dialog")?.close();
    state = freshProfile();
    pendingAvatar = null;
    pendingStamps = [];
    persist();
    goTo("title");
    announce("Signed out.");
  }
};

/* In-page confirmation. Browser pop-ups (window.confirm) are blocked inside
   some hosts, such as embedded previews, so the game never relies on them. */
function askConfirm(title, text, confirmLabel, confirmAction) {
  const content = `<div class="dialog-inner"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(text)}</p>
    <button class="primary full" data-action="${confirmAction}">${escapeHtml(confirmLabel)}</button>
    <button class="secondary full" data-action="close-modal">Cancel</button></div>`;
  const open = document.querySelector("#game-dialog");
  if (open) {
    open.innerHTML = content;
    open.setAttribute("aria-label", title);
    open.querySelector("button.secondary")?.focus();
  } else {
    openDialog(content, title);
  }
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) {
    const d = button.dataset;
    if (d.scenario) return scenarioAction(d.scenario);
    if (d.caseEntry) {
      document.querySelector("#game-dialog")?.close();
      return openCase(d.caseEntry);
    }
    if (d.action) actions[d.action]?.(button);
    if (d.place) visitPlace(d.place);
    if (d.avatar !== undefined) {
      pendingAvatar = Number(d.avatar);
      app.querySelectorAll("[data-avatar]").forEach((option) => {
        option.setAttribute("aria-pressed", String(option === button));
      });
      app.querySelector("#character-form").hidden = false;
      announce(button.getAttribute("aria-label") + " selected. Enter your character name.");
    }
    if (d.choice !== undefined) choose(Number(d.choice));
    if (d.verb) {
      state.story.verb = state.story.verb === d.verb ? null : d.verb;
      persist();
      render();
      document.querySelector(`[data-verb="${d.verb}"]`)?.focus({ preventScroll: true });
    }
    if (d.explainAction || d.explainClue) {
      const ex = state.story.explain;
      if (d.explainAction) ex.action = d.explainAction;
      if (d.explainClue) ex.clue = d.explainClue;
      persist();
      render();
      document.querySelector(`[data-explain-${d.explainAction ? "action" : "clue"}="${d.explainAction || d.explainClue}"]`)?.focus({ preventScroll: true });
    }
    if (d.quiz !== undefined) {
      const quiz = state.story.quiz;
      const q = runSeg().questions[quiz.index];
      quiz.picked = Number(d.quiz);
      quiz.answers.push({ id: q.id, picked: quiz.picked, correct: Boolean(q.options[quiz.picked].correct) });
      persist();
      render();
      document.querySelector("#continue-btn")?.focus({ preventScroll: true });
    }
    return;
  }
  const map = event.target.closest("#map-stage");
  if (!map) return;
  const rect = map.getBoundingClientRect();
  const x = Math.max(1, Math.min(99, 100 * (event.clientX - rect.left) / rect.width));
  const y = Math.max(1, Math.min(99, 100 * (event.clientY - rect.top) / rect.height));
  const places = state.screen === "town" ? town : campus;
  const hit = places.find(({ zone: [left, top, right, bottom] }) =>
    x >= left && x <= right && y >= top && y <= bottom);
  if (hit) visitPlace(hit.id);
  else walkTo(x, y);
});

app.addEventListener("keydown", (event) => {
  if (event.target.id !== "map-stage") return;
  const directions = { ArrowLeft: [-7, 0], ArrowRight: [7, 0], ArrowUp: [0, -7], ArrowDown: [0, 7] };
  const direction = directions[event.key];
  if (!direction) return;
  event.preventDefault();
  const { x, y } = state.positions[state.screen];
  walkTo(Math.max(2, Math.min(98, x + direction[0])), Math.max(4, Math.min(97, y + direction[1])));
});

app.addEventListener("input", (event) => {
  if (event.target.id === "account-email" && event.target.validity.valid) {
    event.target.removeAttribute("aria-invalid");
    document.querySelector("#account-email-error").hidden = true;
  }
  if (event.target.id === "character-name") event.target.setCustomValidity("");
  if (event.target.id === "burn-temperature") {
    state.story.scenario.temperature = Number(event.target.value);
    showBurnTemperature(event.target.value);
    persist();
  }
  if (event.target.id === "scenario-answer") {
    state.story.scenario.draft = event.target.value;
    persist();
  }
  if (event.target.id === "explain-text") {
    state.story.explain.text = event.target.value;
    persist();
    return;
  }
});

app.addEventListener("submit", (event) => {
  const form = event.target;
  if (form.id === "scenario-reply") {
    event.preventDefault();
    submitScenarioReply(form);
  } else if (form.id === "explain-form") {
    event.preventDefault();
    if (state.story.explain.action && state.story.explain.clue) submitExplain();
  } else if (form.id === "account-form") {
    event.preventDefault();
    const email = form.elements.account;
    if (!email.validity.valid) {
      email.setAttribute("aria-invalid", "true");
      document.querySelector("#account-email-error").hidden = false;
      email.focus();
      return;
    }
    state.account = email.value.trim();
    actions["edit-avatar"]();
  } else if (form.id === "character-form") {
    event.preventDefault();
    if (pendingAvatar === null) return;
    const name = form.elements.characterName;
    if (!name.value.trim()) {
      name.setCustomValidity("Enter a character name.");
      name.reportValidity();
      return;
    }
    state.avatar = pendingAvatar;
    state.names[state.avatar] = name.value.trim();
    state.characterReady = true;
    goTo("town");
  }
});

wireScenarioControls();

if (state.account) {
  if (!state.characterReady) state.screen = "avatar";
  else if (!(state.screen === "story" && state.story) && state.screen !== "campus") state.screen = "town";
}
else state.screen = "title";
persist();
render();

