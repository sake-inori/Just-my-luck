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
  { id: "diner", label: "Neighborhood · Preview", x: 79, y: 72, zone: [68, 47, 93, 72], title: "The Diner", detail: "Fries, a crowded booth, and one dinner that doesn't quite go to plan." },
  { id: "town-library", label: "After-school club", x: 29, y: 74, zone: [15, 46, 40, 72], title: "Chapter 02: After School Plans", detail: "One More Thing Before Home. Club activities with classmates. Coming soon." }
];

const campus = [
  { id: "classroom", label: "Classroom", x: 20, y: 35, zone: [8, 10, 32, 34], art: "classroom", title: "The Spirit Week Display", time: "10:00 AM", detail: "A banner, a paper cutter, and a change of plans." },
  { id: "school-library", label: "Library", x: 50, y: 34, zone: [37, 5, 63, 34], art: "library", title: "A Very Quiet Detour", time: "9:35 AM", detail: "Jamie needs supplies from the library." },
  { id: "lab", label: "Science Lab", x: 79, y: 34, zone: [67, 11, 91, 34], art: "lab", title: "The Spilled Sample", time: "11:10 AM", detail: "An unexpected spill interrupts the lab activity." },
  { id: "cafeteria", label: "Cafeteria", x: 19, y: 59, zone: [5, 37, 31, 57], art: "cafeteria", title: "A Lunch-Time Scald", time: "12:00 PM", detail: "Lunch with Jamie before the afternoon game." },
  { id: "stairs", label: "Stairwell", x: 56, y: 58, zone: [51, 47, 62, 58], art: "stairs", title: "Between Bells", time: "12:30 PM", detail: "A dropped box stops traffic on the stairs." },
  { id: "restroom", label: "Restrooms", x: 81, y: 59, zone: [70, 39, 91, 56], art: "restroom", title: "Down the Hall", time: "11:50 AM", detail: "A classmate asks for help after slipping." },
  { id: "gym", label: "Gym", x: 23, y: 89, zone: [7, 61, 42, 87], art: "gym", title: "Game Over?", time: "2:00 PM", detail: "Leo lands awkwardly during basketball." },
  { id: "field", label: "Athletic Field", x: 74, y: 89, zone: [53, 64, 96, 88], art: "field", title: "Out on the Field", time: "2:50 PM", detail: "Track practice gets an unexpected interruption." }
];

const scenes = window.CASES;

const app = document.querySelector("#app");
const announcement = document.querySelector("#announcement");
const storeKey = "just-my-luck-prototype-v4";
const asset = (name) => globalThis.embeddedImages?.[name] ?? "assets/" + name;
const freshProfile = () => ({
  screen: "account",
  account: "",
  avatar: 0,
  names: avatars.map(() => ""),
  visited: [],
  completed: [],
  positions: { town: { x: 49, y: 62 }, campus: { x: 49, y: 91 } },
  story: null
});

let state = freshProfile();
try {
  const stored = JSON.parse(localStorage.getItem(storeKey));
  if (stored) state = { ...state, ...stored };
} catch {
  // The game remains playable when local storage is unavailable.
}

let animation = null;
let modalReturn = null;

const findPlace = (id) => campus.find((place) => place.id === id);
const chosenAvatar = () => avatars[state.avatar];
const playerName = () => state.names[state.avatar] || state.account;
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
  state.screen = screen;
  persist();
  render(true);
}

function header(current) {
  const hasCharacter = state.account && state.names[state.avatar];
  return `<header class="app-header">
    <button class="wordmark" data-action="${hasCharacter ? "town" : state.account ? "edit-avatar" : "account"}"
      aria-label="Just My Luck home">
      <span class="wordmark-icon" aria-hidden="true">ϟ</span>
      <span>JUST MY<br>LUCK<span class="ink-accent">!</span></span>
    </button>
    ${current ? `<div class="header-location">${current}</div>` : ""}
    ${hasCharacter ? `<button class="account-chip" data-action="profile">
        <img src="${asset(`face-${state.avatar}.jpg`)}" alt=""><span>${escapeHtml(playerName())}</span>
        <span class="chevron" aria-hidden="true"></span></button>`
      : '<span class="header-note">Morningside <span aria-hidden="true">✳</span></span>'}
  </header>`;
}

function accountView() {
  const returning = Boolean(state.account);
  return `${header("")}
    <main id="main" tabindex="-1" class="welcome shell">
      <section class="welcome-copy">
        <p class="eyebrow">MORNINGSIDE ADVENTURES</p>
        <h1>Bad luck.<br><em>Good decisions.</em></h1>
        <p class="lede">It's Spirit Week at Morningside High. What could possibly go wrong?</p>
        ${returning ? `<div class="welcome-form">
          <h2>Welcome back, ${escapeHtml(state.account)}.</h2>
          <button class="primary full" data-action="resume">Continue playing</button>
        </div>` : `<form class="welcome-form" id="account-form">
          <h2>Create your account</h2>
          <label for="account-name">Display name</label>
          <div class="form-row">
            <input id="account-name" name="account" maxlength="24" autocomplete="nickname" placeholder="e.g. Sam" required>
            <button class="primary" type="submit">Create account</button>
          </div>
          <p class="fine">Your play profile and progress are saved on this device.</p>
        </form>`}
      </section>
      <section class="welcome-art" aria-label="Illustration of Morningside">
        <img src="${asset(`town.jpg`)}" alt="A miniature lakeside town with a brick school, library, home and diner">
        <div class="art-caption"><span class="caption-symbol" aria-hidden="true">✦</span>
          <div><strong>Morningside</strong><span>One very unpredictable town.</span></div>
        </div>
      </section>
    </main>`;
}

function avatarView() {
  const avatar = chosenAvatar();
  return `${header('<span>Character setup</span>')}
    <main id="main" tabindex="-1" class="shell setup">
      <section class="section-title"><p class="eyebrow">MORNINGSIDE HIGH</p><h1>Who's having the unlucky Monday?</h1>
        <p>Pick a look, then give your character a name.</p></section>
      <div class="setup-layout">
        <section class="roster" aria-label="Character looks">
          ${avatars.map((look, i) => `<button class="roster-card${i === state.avatar ? " selected" : ""}" 
            type="button" data-avatar="${i}" aria-pressed="${i === state.avatar}" style="--tint:${look.tint}">
            <span class="roster-photo"><img src="${asset(`figure-${i}.jpg`)}" alt=""></span>
            <span class="roster-caption">${look.title}${i === state.avatar ? '<span class="pick-mark" aria-hidden="true">✓</span>' : ""}</span>
            ${state.names[i] ? `<span class="saved-name">${escapeHtml(state.names[i])}</span>` : ""}
          </button>`).join("")}
        </section>
        <aside class="avatar-preview" style="--tint:${avatar.tint}">
          <div class="preview-art"><img src="${asset(`figure-${state.avatar}.jpg`)}" alt="${avatar.title} character"></div>
          <form class="avatar-details" id="avatar-form">
            <p class="eyebrow">YOUR CHARACTER</p>
            <h2 id="avatar-name-display">${escapeHtml(playerName() || avatar.title)}</h2>
            <p class="avatar-bio">${avatar.bio}</p>
            <label for="character-name">Character name</label>
            <input id="character-name" name="character" maxlength="20" placeholder="e.g. Charlie"
              value="${escapeHtml(state.names[state.avatar])}" autocomplete="off" required>
            <button class="primary full" type="submit">Enter Morningside</button>
          </form>
        </aside>
      </div>
    </main>`;
}

function miniAvatar() {
  const { skin, hair, color, shape } = chosenAvatar();
  return `<div class="mini" aria-hidden="true" style="--skin:${skin};--hair:${hair};--jacket:${color}">
    <div class="mini-shadow"></div>
    <div class="mini-body ${shape}">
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
  const visited = state.visited.length;
  const crumb = inTown ? '<span>Town map</span>' :
    '<button class="crumb" data-action="town">Town map</button><span class="crumb-divider">/</span><span>Campus map</span>';
  return `${header(crumb)}
    <main id="main" tabindex="-1" class="shell map-screen ${kind}">
      <div class="map-heading">
        <section class="section-title"><p class="eyebrow">${inTown ? "TOWN MAP" : "CHAPTER 01 · MONDAY"}</p>
          <h1>${inTown ? "Morningside" : "Morningside High"}</h1>
          <p>${inTown ? "Walk around town or head to school." : "Play the school day: classroom → cafeteria → gym. Other locations are previews."}</p>
        </section>
        ${!inTown ? '<button class="secondary" data-action="town">Back to town</button>' : ""}
      </div>
      <div class="map-layout">
        <section class="map-main" aria-label="${inTown ? "Morningside" : "Campus"} map">
          <div class="map-stage" id="map-stage" tabindex="0" aria-label="Walkable map. Click or use the arrow keys to walk.">
            <img class="map-art" src="${asset(`${kind}.jpg`)}" alt="" draggable="false">
            <div class="walk-line" aria-hidden="true"></div><div class="walk-target" aria-hidden="true"></div>
            ${places.map((place) => {
              const visit = !inTown && state.visited.includes(place.id);
              const done = !inTown && state.completed.includes(place.id);
              const current = inTown ? place.id === "school" : visit;
              return `<button class="map-pin${current ? " lit" : ""}" style="--x:${place.x}%;--y:${place.y}%"
                type="button" data-place="${place.id}" aria-label="${place.label}${inTown && !current ? ", coming soon" : done ? ", story complete" : visit ? ", explored" : ""}">
                <span class="pin-dot" aria-hidden="true">${done ? "✓" : visit || inTown && current ? "✦" : "·"}</span>
                <span class="pin-label">${place.label}</span>
              </button>`;
            }).join("")}
            <div class="mini-anchor" style="left:${x}%;top:${y}%">${miniAvatar()}</div>
          </div>
          <div class="map-controls"><span><span class="control-icon" aria-hidden="true">⊹</span> Click anywhere to walk</span>
            <span class="key-help"><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> Move</span></div>
        </section>
        <aside class="map-guide">
          ${inTown ? `<div class="guide-top"><p class="eyebrow">PLAYABLE CHAPTER</p><h2>A Day at School</h2>
            <p>Spirit Week is underway. See what happens when Monday goes off script.</p>
            <button type="button" class="primary full" data-place="school">Enter school</button></div>`
          : `<div class="guide-top"><p class="eyebrow">YOUR EXPLORATION</p>
            <h2>${visited}<span class="progress-total"> / ${campus.length}</span></h2>
            <div class="progress-track" role="progressbar" aria-label="Explored campus locations" aria-valuenow="${visited}" aria-valuemax="${campus.length}"><span style="width:${visited / campus.length * 100}%"></span></div>
            <p>Three playable cases. Complete them in order or replay from any case. Feedback uses authored rules, without an AI connection.</p></div>`}
          <ul class="place-list" aria-label="${inTown ? "Town locations" : "Campus locations"}">
            ${(inTown ? places.filter((place) => place.id !== "school") : places).map((place) => {
              const lit = !inTown && state.visited.includes(place.id);
              const complete = !inTown && state.completed.includes(place.id);
              return `<li><button type="button" data-place="${place.id}" class="place-row" aria-label="${place.label}${inTown ? ", coming soon" : complete ? ", story complete" : lit ? ", explored" : ""}">
                <span class="place-dot${lit ? " lit" : ""}" aria-hidden="true">${complete ? "✓" : lit ? "✦" : "·"}</span>
                <span>${place.label}</span>${inTown ? '<span class="row-status">Soon</span>' : ""}
              </button></li>`;
            }).join("")}
          </ul>
        </aside>
      </div>
    </main>`;
}

function reasoningPrompt(scene, reason) {
  // Routing only: no claim that keyword detection establishes understanding.
  const t=reason.toLowerCase();
  if(t.length<25) return "Add a visible clue and explain how your action addresses it. A short answer alone does not show the connection.";
  if(/\b(not|never|avoid|don't|do not|不能|不要)\b|不要|不能/.test(t)) return "You mentioned avoiding an action. Explain what harm it could cause and what you would do instead.";
  if(/because|so that|prevent|reduce|protect|因为|防止|减少/.test(t)) return "You gave a cause-and-effect explanation. Compare it with the care principle below and check whether the scene supports it.";
  if(/help|teacher|coach|nurse|911|老师|护士/.test(t)) return "You identified support. Explain what you would do immediately yourself and which signs you would report.";
  return "Connect one observed clue to your chosen action and the outcome you expect. This preset coach cannot verify the meaning of every answer.";
}
function coachView(scene, reflection) {
 const c=scene.choices[reflection.choice], independent=scene.phase==='Independent check';
 return `<section class="story-dialogue coach-dialogue" aria-label="Reflection coach">
 <div class="speaker">Reflection Coach <span class="coach-mode">Preset · offline</span></div>
 <p class="coach-choice"><strong>Your planned action</strong> ${escapeHtml(c.label)}</p>
 ${reflection.submitted ? `<p><strong>Your reason</strong> ${escapeHtml(reflection.reason)}</p>
 <div class="choice-feedback ${c.proceed?'proceed':'retry'}"><h2>${independent?'Check and compare':c.proceed?'Compare your reasoning':'Pause and revise'}</h2>
 <p>${escapeHtml(c.feedback)}</p><p>${escapeHtml(reasoningPrompt(scene,reflection.reason))}</p>
 <p><strong>Care principle:</strong> ${escapeHtml(scene.principle)}</p>
 <div class="dialogue-actions"><button class="secondary" data-action="revise-reason">Revise explanation</button>
 ${!independent&&!c.proceed?'<button id="coach-next" class="primary" data-action="retry">Choose again</button>':`<button id="coach-next" class="primary" data-action="advance">${independent?'Continue to outcome':'Continue care'}</button>`}</div></div>`:
 `<form id="reflection-form"><p id="coach-question">${escapeHtml(scene.question)}</p>
 <label for="reflection-reason">Explain your choice in your own words</label>
 <textarea id="reflection-reason" rows="3" maxlength="600" required placeholder="I noticed… so I would… because…">${escapeHtml(reflection.reason)}</textarea>
 <p class="fine">The simulation is paused. In a real emergency, act promptly and get help; do not wait to type an explanation.</p>
 <div class="dialogue-actions"><button type="button" class="secondary" data-action="retry">Change action</button><button type="submit" class="primary">${independent?'Submit independent answer':'Compare with coach'}</button></div></form>`}</section>`;
}

function storyView() {
  const { root, step, ended, reflection } = state.story;
  const scene = scenes[root][step];
  const place = findPlace(scene.at);
  const title = findPlace(root).title;
  const isPlayer = scene.speaker === "You";
  return `${header('<button class="crumb" data-action="leave-story">Campus map</button><span class="crumb-divider">/</span><span>Story</span>')}
    <main id="main" tabindex="-1" class="shell story-screen">
      <div class="story-heading">
        <div class="section-title"><p class="eyebrow">${escapeHtml(place.label)} · ${place.time} · ${escapeHtml(scene.phase||"Story & care card")}</p><h1>${ended ? "That's a wrap." : reflection ? "Explain your choice" : title}</h1></div>
        <button type="button" class="secondary" data-action="leave-story">${ended ? "Campus map" : "Exit to campus"}</button>
      </div>
      <article class="story-card${ended ? " ended" : ""}">
        <div class="story-art art-${place.art}">
          <img src="${asset(`scene-${place.art}.jpg`)}" alt="">
          <div class="scene-chip"><span aria-hidden="true">✦</span> ${place.label}</div>
          <div class="story-steps" aria-label="Story step ${step + 1} of ${scenes[root].length}">
            ${scenes[root].map((_, i) => `<i class="${i <= step ? "active" : ""}"></i>`).join("")}
          </div>
        </div>
        ${ended ? `<div class="story-dialogue debrief">
          <p class="eyebrow">STORY COMPLETE</p>
          <h2>${title}</h2>
          <p>${scene.recap || "You have completed this case."}<p>Decision attempts: ${state.story.history?.length||0}. Text is saved for reflection, not automatically graded for understanding.</p></p>
          <div class="dialogue-actions"><button class="secondary" data-action="replay">Replay story</button>
            <button class="primary" data-action="next-case">${root==="gym"?"Finish school day":"Next school case"}</button><button class="secondary" data-action="leave-story">Campus map</button></div>
        </div>` : reflection ? coachView(scene, reflection) : `<div class="story-dialogue">
          <div class="story-line${isPlayer ? " player-line" : ""}">
            ${isPlayer ? `<div class="player-portrait" style="--portrait-tint:${chosenAvatar().tint}">
              <img src="${asset(`figure-${state.avatar}.jpg`)}" alt="">
            </div>` : ""}
            <div class="story-message${isPlayer ? " player-bubble" : ""}">
              <div class="speaker"><span>${escapeHtml(isPlayer ? playerName() : scene.speaker)}</span>
                ${isPlayer ? '<span class="voice-label">Inner voice</span>' : ""}</div>
              <p class="dialogue-copy">${scene.text}</p>
            </div>
          </div>
          ${scene.choices ? `<section class="decision" aria-label="Make a decision">
            <h2>What do you do?</h2>
            <div class="choice-list">${scene.choices.map((choice, index) =>
              `<button class="choice" data-choice="${index}">${choice.label}</button>`).join("")}</div>
          </section>` : `<div class="dialogue-actions"><button class="primary" data-action="advance">${scene.action}</button></div>`}
        </div>`}
      </article>
      <details class="care-sources"><summary>Care sources & demo limits</summary><p>Educational decision practice for U.S. grades 9–12. No diagnosis, certification or physical-skill assessment. Feedback is authored and routed by simple text patterns; it does not prove comprehension. No account server or external AI call. Progress and typed explanations stay in this browser.</p><p><a href="https://www.redcross.org/take-a-class/resources/learn-first-aid/burns" target="_blank" rel="noopener">American Red Cross: burns</a> · <a href="https://www.redcross.org/take-a-class/resources/learn-first-aid/fractures" target="_blank" rel="noopener">American Red Cross: fractures</a> · <a href="https://www.mayoclinic.org/first-aid/first-aid-cuts/basics/art-20056711" target="_blank" rel="noopener">Mayo Clinic: cuts</a> · <a href="https://www.cdc.gov/tetanus/hcp/clinical-guidance/index.html" target="_blank" rel="noopener">CDC: tetanus</a></p></details>
    </main>`;
}

function render(focusMain = false) {
  cancelWalk();
  if (state.screen === "story" && state.story) app.innerHTML = storyView();
  else if (state.screen === "town" || state.screen === "campus") app.innerHTML = mapView(state.screen);
  else if (state.screen === "avatar") app.innerHTML = avatarView();
  else app.innerHTML = accountView();
  if (focusMain) {
    document.querySelector("#main").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function cancelWalk() {
  if (animation !== null) cancelAnimationFrame(animation);
  animation = null;
}

function walkTo(x, y, onArrive) {
  const map = document.querySelector("#map-stage");
  if (!map) return;
  cancelWalk();
  const kind = state.screen;
  const position = state.positions[kind];
  const mark = map.querySelector(".mini-anchor");
  const target = map.querySelector(".walk-target");
  const line = map.querySelector(".walk-line");
  const deltaX = x - position.x;
  const deltaY = y - position.y;
  const dx = deltaX * map.clientWidth / 100;
  const dy = deltaY * map.clientHeight / 100;
  const distance = Math.hypot(dx, dy);
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const duration = reducedMotion ? 0 : Math.min(1320, Math.max(180, distance * 2.7));
  target.style.left = x + "%";
  target.style.top = y + "%";
  target.classList.add("visible");
  line.style.left = position.x + "%";
  line.style.top = position.y + "%";
  line.style.width = distance + "px";
  line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
  line.classList.add("visible");
  mark.classList.toggle("leftward", deltaX < 0);
  mark.classList.add("walking");
  const startX = position.x;
  const startY = position.y;
  const startTime = performance.now();
  function frame(now) {
    const amount = duration ? Math.min((now - startTime) / duration, 1) : 1;
    const eased = amount * amount * (3 - 2 * amount);
    position.x = startX + deltaX * eased;
    position.y = startY + deltaY * eased;
    mark.style.left = position.x + "%";
    mark.style.top = position.y + "%";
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
  walkTo(place.x, place.y, () => {
    if (kind === "campus") { if(scenes[id]) startStory(id); else showPreview(place); }
    else if (id === "school") goTo("campus");
    else showPreview(place);
  });
}

function rememberLocation(id) {
  if (!state.visited.includes(id)) state.visited.push(id);
  const place = findPlace(id);
  state.positions.campus = { x: place.x, y: place.y + 2 };
}

function markComplete(id) {
  if (!state.completed.includes(id)) state.completed.push(id);
}

function startStory(id) {
  state.story = { root: id, step: 0, ended: false, reflection: null, history: [] };
  rememberLocation(id);
  goTo("story");
}

function advanceStory() {
 const st=state.story, seq=scenes[st.root], current=seq[st.step], r=st.reflection;
 if(current.choices&&(!r?.submitted||(!current.choices[r.choice].proceed&&current.phase!=='Independent check'))) return;
 const target=current.choices?current.choices[r.choice].next:current.next;
 st.reflection=null;
 let ni=target?seq.findIndex(x=>x.id===target):st.step+1;
 if(ni<0||ni>=seq.length||current.id==='debrief') {st.ended=true;markComplete(st.root);}
 else {st.step=ni;rememberLocation(seq[ni].at);}
 persist();render(true);
}

function openDialog(content, label) {
  modalReturn = document.activeElement;
  const dialog = document.createElement("dialog");
  dialog.id = "game-dialog";
  dialog.setAttribute("aria-label", label);
  dialog.innerHTML = content;
  app.append(dialog);
  dialog.addEventListener("close", () => {
    dialog.remove();
    if (modalReturn?.isConnected) modalReturn.focus({ preventScroll: true });
    modalReturn = null;
  });
  dialog.showModal();
}

function showPreview(place) {
  const anchor = place.id === "home" ? "77% 21%" : place.id === "diner" ? "86% 69%" : "20% 75%";
  openDialog(`<div class="dialog-art" style="--anchor:${anchor};--art:url('${asset("town.jpg")}')"></div>
    <div class="dialog-inner"><span class="soon-badge">Coming Soon</span>
      <h2>${place.title}</h2><p>${place.detail}</p>
      <button class="primary full" data-action="close-modal">Back to map</button>
    </div>`, place.title + " chapter preview");
}

function showProfile() {
  openDialog(`<div class="dialog-inner profile-dialog">
    <img src="${asset(`face-${state.avatar}.jpg`)}" alt=""><p class="eyebrow">PLAY PROFILE</p>
    <h2>${escapeHtml(playerName())}</h2>
    <p>Account: ${escapeHtml(state.account)}<br>${state.visited.length} of ${campus.length} campus locations explored.</p>
    <button class="primary full" data-action="edit-avatar">Change character</button>
    <button class="secondary full" data-action="close-modal">Close</button>
  </div>`, "Play profile");
}

const actions = {
  account: () => goTo("account"),
  resume: () => goTo(state.names[state.avatar] ? "town" : "avatar"),
  town: () => goTo("town"),
  "edit-avatar": () => goTo("avatar"),
  profile: showProfile,
  "close-modal": () => document.querySelector("#game-dialog")?.close(),
  "leave-story": () => goTo("campus"),
  advance: advanceStory,
  retry: () => {
    state.story.reflection = null;
    persist();
    render(true);
    document.querySelector(".choice")?.focus({ preventScroll: true });
  },
  "revise-reason": () => {state.story.reflection.submitted=false;persist();render(true);},
  "next-case": () => {const next={classroom:'cafeteria',cafeteria:'gym'}[state.story.root];if(next)startStory(next);else goTo('campus');},
  replay: () => startStory(state.story.root)
};

app.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) {
    if (button.dataset.action) actions[button.dataset.action]?.();
    if (button.dataset.place) visitPlace(button.dataset.place);
    if (button.dataset.avatar !== undefined) {
      state.avatar = Number(button.dataset.avatar);
      persist();
      render();
      document.querySelector(`[data-avatar="${state.avatar}"]`).focus();
    }
    if (button.dataset.choice !== undefined) {
      state.story.reflection = { choice: Number(button.dataset.choice), reason: "", submitted: false };
      persist();
      render(true);
      document.querySelector("#reflection-reason")?.focus({ preventScroll: true });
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
  if (event.target.id === "reflection-reason") {
    state.story.reflection.reason = event.target.value;
    persist();
    return;
  }
  if (event.target.id !== "character-name") return;
  state.names[state.avatar] = event.target.value.trim();
  document.querySelector("#avatar-name-display").textContent = playerName() || chosenAvatar().title;
  persist();
});

app.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === "reflection-form") {
    const field = form.querySelector("textarea");
    const reason = field.value.trim();
    if (!reason) {
      field.value = "";
      field.reportValidity();
      return;
    }
    Object.assign(state.story.reflection, { reason, submitted: true });
    const scene=scenes[state.story.root][state.story.step];
    state.story.history.push({node:scene.id,choice:state.story.reflection.choice,reason,independent:scene.phase==='Independent check'});
    persist();
    render(true);
    document.querySelector("#coach-next")?.focus({ preventScroll: true });
    return;
  }
  const input = form.querySelector("input");
  const name = input.value.trim();
  if (!name) {
    input.value = "";
    input.reportValidity();
    return;
  }
  if (form.id === "account-form") {
    state.account = name;
    goTo("avatar");
  } else if (form.id === "avatar-form") {
    state.names[state.avatar] = name;
    goTo("town");
  }
});

render();

