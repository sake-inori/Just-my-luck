/* =====================================================================
   Gym · Ankle Injury   (case id "gym")
   Patient: Leo. Coach Miller makes the 911 call with the player's facts.
   Source: American Red Cross fractures page — treat muscle and bone
   injuries as possible fractures; don't move or straighten; call 911 for
   a deformed area, a pop or snap, numbness or tingling, or being unable to
   move it; cold pack wrapped in a thin towel, up to 20 minutes; keep
   checking and reassure; move only if trained.
   ===================================================================== */

const ANKLE_INSPECTION = { swelling:{label:"Swelling",x:60,y:34,text:"The area around Leo’s ankle looks puffy and swollen."}, bruising:{label:"Bruising",x:65,y:63,text:"Purple discoloration is visible near the injured ankle."}, position:{label:"Foot position",x:82,y:46,text:"His foot is resting at an unusual angle. Do not move or try to straighten it."} };
const ANKLE_REPORT = [
  { text: "Leo landed on another player’s foot and twisted his ankle.", essential: true },
  { text: "Leo says he’s rolled this ankle before and thinks it’s another sprain." },
  { text: "We’re in the gym at Morningside High School.", essential: true },
  { text: "Coach Miller has stopped the game and moved the other players back." },
  { text: "His ankle is swollen and bruised, and his foot is at an unusual angle.", essential: true },
  { text: "The fall happened during a pickup game just before the end of lunch." }
];
const ankleFresh = () => ({ flow: 3, step: 1, inspecting: false, inspectClues:[], lastClue:null, clothPlaced:false, pending: 0, toldCoach: false, towels: {left:false,right:false}, usedTowels: [], wrapped:false, packOn:false, monitored:false, pain:8, arrived:false });

registerCase({
  id: "gym",
  title: "Ankle Injury",
  place: "Gym · 12:15 PM",
  bg: "scene-gym.jpg",
  doneScene: "ankle-ems.png",
  npc: "leo",

  intro: [
    { who: "narrator", text: "12:15 PM. Lunch break pickup game. Your team is down by two." },
    { who: "leo", mood: "happy", text: "Next basket wins. Give me the ball." },
    { who: "coach", mood: "neutral", text: "Five minutes, then everyone to class." },
    { who: "you", mood: "happy", text: "Leo, you've missed every shot today." },
    { who: "leo", mood: "happy", text: "I've been warming up." }
  ],
  accident: [
    { who: "narrator", burst: "THUD.", fx: "shake", all: "surprised", scene: "ankle-accident-wide.jpg", text: "Leo comes down from the rebound on someone's foot. His ankle twists under him." },
    { who: "leo", mood: "pain", text: "Ah! I heard something pop." },
    { who: "coach", mood: "alert", text: "Everybody, stop! Give him space." },
    { who: "leo", mood: "stubborn", closeup: "ankle-closeup", text: "I'm fine. It's just rolled. I'll walk it off." }
  ],

  choice: {
    patient: "leo",
    context: "Leo is sitting on the court holding his leg. His ankle is at a strange angle.",
    prompt: "What do you do first?",
    options: [
      { label: "Help Leo up so he can walk it off.", safe: false, icon: CASE_ICON.walk,
        stopTip: "Standing on a possible broken bone can make it worse.",
        reaction: [{ who: "leo", mood: "pain", text: "Okay, pull me up—" },
          { who: "narrator", freeze: true, text: "Leo is halfway up, all his weight about to land on that ankle." }] },
      { label: "Keep him still right where he is.", safe: true, icon: CASE_ICON.stay,
        reaction: [{ who: "you", mood: "focused", text: "Don't move. Stay right there." },
          { who: "leo", mood: "stubborn", text: "Come on, I've rolled it before. Can't I just walk it off?" }] }
    ]
  },

  ask: { who: "leo", mood: "curious", text: "Come on, I've rolled it before. Can't I just walk it off?", placeholder: "Type what you'd say to Leo…" },
  grade(t) {
    const still = /\b(don'?t|do not|no|never|shouldn'?t|can'?t|stop)\b[^.!?]{0,30}\b(walk|stand|move|get up|put weight|weight on)|\b(stay|keep|sit)\b[^.!?]{0,20}\b(still|down|put|there|here|where you are)|\bstay still\b/.test(t);
    const why = /\b(broken|break|fracture|worse|damage|hurt (it )?more|injur|bone|pop|serious|crooked|can'?t tell)/.test(t);
    const help = /\b(911|ambulance|coach|doctor|nurse|help|ems)\b/.test(t);
    const go = /^(yes|yeah|yep|sure|ok|okay)\b|\b(walk it off|try (to )?(walk|stand)|you can walk|get up)\b/.test(t) && !still;
    if (unsureAnswer(t)) return { grade: "wrong", reason: "unsure" };
    if (go) return { grade: "wrong", reason: "walk", locked: true };
    if (still && why) return { grade: "good" };
    if (still || help || why) return { grade: "partial" };
    return { grade: "wrong", reason: "vague" };
  },
  aiRubric: "Classify a teen's reply to a friend who hurt his ankle (heard a pop, it looks crooked) and wants to walk it off: GOOD if it tells him not to stand or walk and why (it might be broken; moving can make it worse); PARTIAL if it only says stay still or get help without a reason; WRONG otherwise.",
  feedback: {
    good: "You can't tell a sprain from a broken bone just by looking, so treat it as broken. Moving or standing on it can make the injury worse.",
    partial: "You picked the safer move. Here's the reason: you can't tell a sprain from a broken bone by looking, so treat it as broken. Standing on it can make it worse.",
    answer: "Here's the answer: it might be broken, and standing or walking on a broken bone can make it worse. Keep it still.",
    doubt: "Why not? It's just a rolled ankle.",
    hints: {
      walk: "He heard a pop. What could be wrong inside the ankle, and what would standing on it do?",
      unsure: "He heard a pop and it looks crooked. What could be wrong inside the ankle?",
      vague: "Tell Leo what he shouldn't do and why. What could be wrong inside the ankle?"
    },
    reply: [{ who: "leo", mood: "scared", text: "Wait. Broken? Like, actually broken?" },
      { who: "you", mood: "calm", text: "Maybe. That's why we're keeping it still." }]
  },

  practice: {
    startLabel: "Take charge",
    steps: ["Inspect the ankle", "Alert Coach Miller", "Support the ankle", "Apply a wrapped cold pack", "Monitor and reassure Leo"],
    fresh: ankleFresh,
    stepIndex(run) { if (run.p.flow !== 3) run.p = ankleFresh(); return run.p.step - 1; },
    meter: (run) => ({ label: "Leo's pain", value: run.p.pain }),
    field: ankleField,
    panel: anklePanel,
    tray: ankleTray,
    action: ankleAction,
    drop: ankleDrop,
    canHold: (run,id) => id === "wrap-cloth" && run.p.step === 4 && run.p.clothPlaced && !run.p.wrapped,
    holdDone(run,id) { if (id !== "wrap-cloth") return; run.p.wrapped = true; caseNote(run,"The clean cloth is wrapped around the cold pack. Place it gently over the injury.","good"); },
    holdShort(run,id) { if (id === "wrap-cloth") caseNote(run,"Keep holding until the wrapping progress ring fills."); },
    ticking: (run) => run.phase === "practice" && run.p.pending > 0,
    tick(run, dt) {
      const p = run.p;
      p.pending = Math.max(0, p.pending - dt);
      if (p.pending > 0) return null;
      if (p.step === 1 && p.inspecting && p.inspectClues.length === Object.keys(ANKLE_INSPECTION).length) { p.step = 2; run.notice = null; }
      else if (p.step === 3 && p.towels.left && p.towels.right) { p.step = 4; run.notice = null; }
      else if (p.step === 4 && p.packOn) { p.step = 5; run.notice = null; }
      else if (p.step === 5 && p.monitored) { p.arrived = true; completeCase(run); }
      return "refresh";
    }
  },

  done: [{ who: "leo", mood: "relieved", text: "Thanks for not letting me walk it off." },
    { who: "coach", mood: "proud", text: "Good work. That's exactly what they needed to hear." }],
  fail: { who: "coach", mood: "alert", text: "Everyone back. I've got him until EMS gets here.", narration: "Coach Miller steps in to keep Leo still." },
  takeaway: [
    "Treat a hurt ankle as if it might be broken. You can't tell by looking.",
    "Keep it still, in the position you found it. Don't straighten it or let them stand.",
    "Call 911 if it looks crooked, you heard a pop, it's numb or tingly, or they can't move it.",
    "Give the dispatcher your exact location and what you saw.",
    "Support it with rolled towels and add a cold pack wrapped in a thin towel, up to 20 minutes.",
    "Stay, reassure them, and keep checking for changes until help takes over."
  ],
  sources: [["American Red Cross: Fractures", "https://www.redcross.org/take-a-class/resources/learn-first-aid/fractures"]]
});


function ankleField(run) {
  const p = run.p;
  const close = (p.step === 1 && p.inspecting) || p.step === 3 || p.step === 4;
  const leo = asset("ankle-leo-sitting.png");
  if (!close) {
    const monitor = p.step === 5;
    return `<div class="ce-ankle-field ankle-wide-scene">
      <div class="ankle-leo-person ${monitor && !p.monitored ? "ankle-active-person" : ""}">
        ${monitor && !p.monitored ? `<button class="ankle-person-button" type="button" data-ce="monitor-leo" aria-label="Check Leo's condition"><img src="${leo}" alt="Leo sitting on the gym floor"></button>` : `<img src="${leo}" alt="Leo sitting on the gym floor">`}
        ${p.step === 1 ? `<button class="ankle-inspect-target" type="button" data-ce="inspect-ankle" aria-label="Inspect Leo's injured ankle without moving it"><span>Inspect</span></button>` : ""}
      </div>
      ${p.step === 2 ? `<button class="ankle-coach-person ${p.toldCoach ? "reported" : "ankle-active-person"}" type="button" data-ce="alert-coach" ${p.toldCoach ? "disabled" : ""} aria-label="Alert Coach Miller"><img src="${portraitSrc("coach","alert")}" alt="Coach Miller"><span>Coach Miller</span></button>` : ""}
      ${monitor && p.monitored ? `<div class="ankle-ems-banner">Emergency help is on the way</div>` : ""}
    </div>`;
  }
  return `<div class="ce-ankle-field ankle-close-scene ${p.step === 1 ? "ankle-zoom-inspect" : ""}">
    <div class="ce-leg ankle-treatment-leg">
      ${p.step >= 4 && p.towels.left && p.towels.right ? `<img class="ce-ph ankle-supported-art" src="${asset("ankle-leo-leg-supported.png")}" alt="Leo’s ankle supported by two towels">` : CASE_ART.leg(p)}
      ${p.step === 1 ? Object.entries(ANKLE_INSPECTION).map(([id,c]) => `<button class="ankle-clue-point${p.inspectClues.includes(id) ? " explored" : ""}" type="button" style="--clue-x:${c.x}%;--clue-y:${c.y}%" data-ce="inspect-${id}" aria-label="Inspect ${c.label}">${p.inspectClues.includes(id) ? "✓" : "+"}<span>${c.label}</span></button>`).join("") : ""}
      ${p.step === 3 && !(p.towels.left && p.towels.right) ? `<span class="ce-drop-slot ce-slot-left${p.towels.left ? " filled" : ""}" data-drop="left" role="button" tabindex="0" aria-label="Support above the ankle"></span><span class="ce-drop-slot ce-slot-right${p.towels.right ? " filled" : ""}" data-drop="right" role="button" tabindex="0" aria-label="Support below the ankle"></span>` : ""}
      ${p.step === 3 && p.towels.left ? `<span class="ce-towel-on left ankle-unfolded-on"><img src="${asset("ankle-item-unfolded-towel.png")}" alt="Unfolded towel alongside the ankle"></span>` : ""}
      ${p.step === 3 && p.towels.right ? `<span class="ce-towel-on right ankle-unfolded-on"><img src="${asset("ankle-item-unfolded-towel.png")}" alt="Unfolded towel alongside the ankle"></span>` : ""}
      ${p.step === 4 && !p.packOn ? `<span class="ce-drop-slot ce-slot-ankle" data-drop="ankle" role="button" tabindex="0" aria-label="Place wrapped cold pack over injured area"></span>` : ""}
      ${p.packOn ? `<span class="ce-pack-on">${CASE_ART["item-wrapped"]()}</span>` : ""}
    </div>
    ${p.step === 1 && p.lastClue ? `<div class="ankle-clue-popup" role="status"><strong>${ANKLE_INSPECTION[p.lastClue].label}</strong><p>${ANKLE_INSPECTION[p.lastClue].text}</p></div>` : ""}
    ${p.step === 4 && !p.wrapped ? (p.clothPlaced ? `<button class="ankle-wrap-target bh-item ankle-hold-wrap" type="button" data-hold="wrap-cloth" data-hold-ms="1400" aria-label="Press and hold to wrap the cold pack"><span class="bh-ring" style="--p:0"></span><div class="ankle-wrap-stack">${CASE_ART["item-icepack"]()}${CASE_ART["item-thin-towel"]()}</div><span>Hold to wrap</span></button>` : `<button class="ankle-wrap-target bh-item" type="button" data-drop="icepack" data-drag="icepack" aria-label="Cold pack, drop cloth here to wrap">${CASE_ART["item-icepack"]()}<span>Wrap here</span></button>`) : ""}
  </div>`;
}

function anklePanel(run) {
  const p = run.p;
  if (p.step === 1) return p.inspecting ? `<h2>Inspect the ankle</h2><p>Click the three highlighted areas to observe the injury without touching or moving it. (${p.inspectClues.length}/3)</p>${p.lastClue ? `<p><strong>${ANKLE_INSPECTION[p.lastClue].label}:</strong> ${ANKLE_INSPECTION[p.lastClue].text}</p>` : ""}` : "<h2>Inspect the ankle</h2><p>Click Leo’s injured ankle to look closely without touching or moving it.</p>";
  if (p.step === 2 && p.toldCoach) return ankleReportPanel(p);
  if (p.step === 2) return `<h2>Alert Coach Miller</h2>${p.lastClue ? `<p><strong>${ANKLE_INSPECTION[p.lastClue].label}:</strong> ${ANKLE_INSPECTION[p.lastClue].text}</p>` : ""}<p>Click the highlighted Coach Miller to report the injury.</p>`;
  if (p.step === 3) return `<h2>Support the ankle</h2><p>Drag the two unfolded towels to the highlighted areas on either side of the injured ankle. Keep the ankle exactly as it is.</p>${p.toldCoach && p.usedTowels.length === 0 ? sideSay("coach", "alert", "911 has been called. Keep Leo still while we wait for help.") : ""}`;
  if (p.step === 4) return p.packOn ? "<h2>Cold pack applied</h2><p>Keep the wrapped pack in place without pressure. In real life, remove it after no more than 20 minutes, or sooner if it causes pain.</p>" : `<h2>Apply a wrapped cold pack</h2><p>${p.wrapped ? "Gently place the wrapped pack over the injured area without pressing or moving the ankle." : p.clothPlaced ? "Press and hold the cloth-covered pack until the ring fills to finish wrapping it." : "Drag the clean cloth onto the cold pack, then press and hold to wrap it. Never put an unwrapped cold pack directly on skin."}</p>`;
  return p.monitored ? `<h2>Monitor and reassure Leo</h2><div class="bh-event"><p class="scenario-speaker">Player</p><p class="scenario-spoken">“Can you feel your toes?”</p></div>${sideSay("leo","worried","They’re tingling, but I can feel them.")}<div class="bh-event"><p class="scenario-speaker">Player</p><p class="scenario-spoken">“Stay still. I’m here with you.”</p></div><p>Stay with Leo and report changes in feeling, skin color, or pain to Coach Miller.</p>` : "<h2>Monitor and reassure Leo</h2><p>Click Leo to check his condition and reassure him while emergency help is on the way.</p>";
}

function ankleReportPanel(p) {
  const selected = p.reportChoices || [];
  return `<h2>Call 911</h2>
    ${sideSay("coach", "alert", "I’m on with 911. Which three details should I share first?")}
    <p id="ankle-report-count" role="status">Choose 3 details. ${selected.length} of 3 selected.</p>
    <div class="bh-panel" id="ankle-report-options" role="group" aria-labelledby="ankle-report-count">
      ${ANKLE_REPORT.map(({text}, index) => {
        const checked = selected.includes(index);
        return ceButton("report-" + index, `<span aria-hidden="true">${checked ? "☑" : "☐"}</span> ${text}`,
          "secondary", `aria-pressed="${checked}"${selected.length === 3 && !checked ? " disabled" : ""}`);
      }).join("")}
    </div>
    ${ceButton("report-submit", "Report to 911", "primary", selected.length === 3 ? "" : "disabled")}
    <div id="ankle-report-feedback" role="status"></div>`;
}

function ankleTray(run) {
  const p = run.p;
  const items = p.step === 3 ? [["towel-a","Unfolded towel 1","unfolded-towel"],["towel-b","Unfolded towel 2","unfolded-towel"]].filter(([id]) => !p.usedTowels.includes(id)) : p.step === 4 && !p.packOn ? (p.wrapped ? [["wrapped","Wrapped cold pack","wrapped"]] : p.clothPlaced ? [] : [["cloth","Clean cloth","thin-towel"]]) : [];
  if (!items.length) return "";
  return `<div class="bh-tray" aria-label="Supplies">${items.map(([id,label,art]) => `<button type="button" class="bh-item${run.picked === id ? " picked" : ""}" data-drag="${id}" aria-pressed="${run.picked === id}">${art === "unfolded-towel" ? `<img class="ce-ph" src="${asset("ankle-item-unfolded-towel.png")}" alt="" draggable="false">` : CASE_ART["item-" + art]()}<span>${label}</span></button>`).join("")}</div>`;
}

function ankleAction(run, action) {
  const p = run.p;
  if (action === "inspect-ankle" && p.step === 1 && !p.inspecting) { p.inspecting = true; p.pending = 0; run.notice = null; return; }
  if (action.startsWith("inspect-") && p.step === 1 && p.inspecting) { const id = action.slice(8); if (!ANKLE_INSPECTION[id]) return false; p.lastClue = id; if (!p.inspectClues.includes(id)) p.inspectClues.push(id); if (p.inspectClues.length === Object.keys(ANKLE_INSPECTION).length && p.pending === 0) { p.pending = 4; run.notice = null; } return; }
  if (action === "alert-coach" && p.step === 2 && !p.toldCoach) { p.toldCoach = true; p.pending = 0; run.notice = null; return; }
  if (p.step === 2 && p.toldCoach && action.startsWith("report-")) {
    const selected = p.reportChoices ??= [];
    if (action === "report-submit") {
      if (selected.length !== 3) return false;
      if (!selected.every(index => ANKLE_REPORT[index].essential)) {
        document.querySelector("#ankle-report-feedback").textContent =
          "Start with the exact location, how Leo got hurt, and the most concerning signs you can see.";
        return false;
      }
      p.step = 3;
      run.notice = null;
      return;
    }
    const index = Number(action.slice("report-".length));
    if (!ANKLE_REPORT[index]) return false;
    const position = selected.indexOf(index);
    if (position >= 0) selected.splice(position, 1);
    else if (selected.length < 3) selected.push(index);
    const filled = selected.length === 3;
    document.querySelectorAll("#ankle-report-options button").forEach((button, index) => {
      const checked = selected.includes(index);
      button.setAttribute("aria-pressed", String(checked));
      button.firstElementChild.textContent = checked ? "☑" : "☐";
      button.disabled = filled && !checked;
    });
    document.querySelector("#ankle-report-count").textContent = `Choose 3 details. ${selected.length} of 3 selected.`;
    document.querySelector('[data-ce="report-submit"]').disabled = !filled;
    persist();
    return false;
  }
  if (action === "monitor-leo" && p.step === 5 && !p.monitored) { p.monitored = true; p.pending = 7; run.notice = null; return; }
  return false;
}

function ankleDrop(run, id, target) {
  const p = run.p;
  if (p.step === 3 && ["towel-a","towel-b"].includes(id) && !p.usedTowels.includes(id)) {
    if (!["left","right"].includes(target) || p.towels[target]) return caseNote(run,"Place a towel beside the ankle, in an empty highlighted area.");
    p.towels[target] = true; p.usedTowels.push(id);
    if (p.towels.left && p.towels.right) { p.pending = 1.05; caseNote(run,"Both towels are in place. The ankle has not moved.","good"); }
    else caseNote(run,"Good. Place the other towel on the opposite side.","good");
    return;
  }
  if (p.step === 4 && !p.packOn) {
    if (id === "cloth" && target === "icepack" && !p.wrapped) { p.clothPlaced = true; caseNote(run,"The cloth is ready. Press and hold to wrap it around the cold pack.","good"); return; }
    if (id === "icepack" && target === "ankle" && !p.wrapped) return caseWarn(run,"iceSkin","Wrap the cold pack in a clean cloth before applying it to skin.");
    if (id === "wrapped" && target === "ankle" && p.wrapped) { p.packOn = true; p.pending = 1.3; p.pain = Math.max(5,p.pain - 1); caseNote(run,"Wrapped cold pack placed gently.","good"); return; }
    return caseNote(run,p.wrapped ? "Place the wrapped pack over the highlighted injury." : "Drag the clean cloth onto the cold pack first.");
  }
}
