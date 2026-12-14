/* =====================================================================
   Classroom · Hand Cut   (case id "contact-burn", kept for old saves)
   A small cut with light bleeding. Patient: Jamie. Helper: Maya.
   No 911 in this case: the lesson is pressure first, then clean and cover.
   Sources: American Red Cross wounds page (pressure; add gauze on top),
   Mayo Clinic cuts and scrapes (rinse with water; no peroxide or iodine),
   UC San Diego Health cuts and scrapes.
   ===================================================================== */

const CUT_PRESS_SECONDS = 6;     // practice timer for firm pressure
const CUT_RINSE_SECONDS = 2.5;
const CUT_FINISH_MS = 1100;
const CUT_EVENTS = [
  { at: 0.35, who: "jamie", mood: "curious", text: "Is it stopped? Let me see.",
    options: [
      { label: "Not yet. Peeking can restart the bleeding.", safe: true, reply: { who: "jamie", text: "Okay, okay. Hands off." } },
      { label: "Okay, quick look.", safe: false, hazard: "peek", reply: { who: "jamie", text: "Oh. It's bleeding again." },
        warning: "Lifting the gauze can restart the bleeding. Keep steady pressure.",
        failWhat: "The gauze was lifted to peek again after a warning.",
        failTip: "Keep firm, steady pressure and don't lift the gauze to check." }
    ] },
  { at: 0.7, who: "maya", mood: "worried", text: "It's soaking through! Should I swap it?",
    options: [
      { label: "Add another pad on top.", safe: true, reply: { who: "maya", text: "Got it. New pad on top." } },
      { label: "Pull it off and use a new one.", safe: false, hazard: "pullOff", reply: { who: "jamie", text: "Ow! It's bleeding more." },
        warning: "Taking off soaked gauze can restart the bleeding. Put a new pad on top instead.",
        failWhat: "Soaked gauze was pulled off again after a warning.",
        failTip: "If blood soaks through, add another pad on top and keep pressing." }
    ] }
];
const CUT_CLUES = {
  size: { label: "Size", x:36, y:27, text: "Short and shallow, about as long as a fingernail." },
  flow: { label: "Bleeding", x:53, y:73, text: "Oozing slowly. Not spurting." },
  edge: { label: "Edges", x:46, y:50, text: "The edges stay together." }
};


registerCase({
  id: "contact-burn",
  title: "Hand Cut",
  place: "Classroom · 2:40 PM",
  bg: "scene-classroom.jpg",
  npc: "jamie",

  intro: [
    { who: "narrator", text: "Next day, 2:40 PM. Room 204. The banner is finally straight." },
    { who: "maya", mood: "deadpan", text: "Rule one of Spirit Week: nobody touches the kettle." },
    { who: "jamie", mood: "happy", text: "Rule two: I'm the letter guy now. Watch this." },
    { who: "you", mood: "worried", text: "Maybe cut away from your hand?" },
    { who: "jamie", mood: "sheepish", text: "I've cut like fifty letters. I'm basically a pro." }
  ],
  accident: [
    { who: "jamie", burst: "SNIP!", fx: "shake", all: "surprised", mood: "pain", scene: "cut-accident.jpg", text: "Ah! Ow. Okay, that was not pro." },
    { who: "maya", mood: "surprised", text: "Is that blood? Jamie, you're bleeding." },
    { who: "jamie", mood: "pain", closeup: "hand-cut", text: "It's fine. It's fine. It's just a little… it's dripping." },
    { who: "narrator", text: "Blood is running down the side of his hand. The first-aid kit is on the shelf. Maya is already holding a bottle of hand sanitizer." }
  ],

  choice: {
    patient: "jamie",
    context: "A small cut on the side of Jamie's hand, bleeding steadily. The kit is on the shelf. Maya has the sanitizer.",
    prompt: "What do you do first?",
    options: [
      { label: "Squirt sanitizer on the cut to kill germs.", safe: false, icon: CASE_ICON.sanitizer,
        stopTip: "Sanitizer stings and can irritate an open cut. Stop the bleeding first.",
        reaction: [{ who: "maya", mood: "worried", text: "Here!" },
          { who: "narrator", freeze: true, text: "The sanitizer stops just above the cut." }] },
      { label: "Put on gloves and press clean gauze on it.", safe: true, icon: CASE_ICON.gauze,
        reaction: [{ who: "you", mood: "focused", text: "Kit. Gloves. Hold your hand still." },
          { who: "maya", mood: "curious", text: "Shouldn't we kill the germs first? This stuff kills 99.9% of them." }] }
    ]
  },

  ask: { who: "maya", mood: "curious", text: "Shouldn't we kill the germs first? This stuff kills 99.9% of them.", placeholder: "Type what you'd say to Maya…" },
  grade(t) {
    const harsh = "(sanitizer|alcohol|peroxide|iodine|purell)";
    const neg = new RegExp(`\\b(no|not|don'?t|do not|never|avoid|skip|instead of|rather than|shouldn'?t|wouldn'?t|later|after)\\b[^.!?]{0,30}\\b${harsh}|\\b${harsh}\\b[^.!?]{0,40}\\b(sting|burn|hurt|irritat|damage|bad|worse|harsh|not for|later|after)`).test(t);
    const pro = new RegExp(`^(yes|yeah|yep|sure|ok|okay)\\b|\\b(use|put|squirt|pour|spray|rub|apply) (the |some |a little )?${harsh}`).test(t) && !neg;
    const stop = /\b(press|pressure|push|stop (the )?bleed|gauze|bleeding first|blood first|stop the blood)/.test(t);
    const order = /\bfirst\b/.test(t) && /\b(clean|rinse|wash|water)\b/.test(t);
    const water = /\b(water|rinse|wash|soap)\b/.test(t);
    if (unsureAnswer(t)) return { grade: "wrong", reason: "unsure" };
    if (pro) return { grade: "wrong", reason: "germs", locked: true };
    if ((neg && stop) || (stop && order)) return { grade: "good" };
    if (neg || stop || water) return { grade: "partial" };
    return { grade: "wrong", reason: "vague" };
  },
  aiRubric: "Classify a teen's reply about first aid for a small bleeding cut when a friend wants to put hand sanitizer on it: GOOD if it says to stop the bleeding first with pressure and that sanitizer or alcohol stings or irritates the cut (or that cleaning comes after); PARTIAL if it only rejects sanitizer or only mentions pressure or water; WRONG otherwise.",
  feedback: {
    good: "Stopping the bleeding comes first, with firm pressure on clean gauze. Sanitizer and alcohol sting and can irritate a cut. You'll clean it with running water once the bleeding stops.",
    partial: "You picked the safer move. Here's the reason: stop the bleeding first with firm pressure on clean gauze. Sanitizer and alcohol sting and irritate a cut, so you'll rinse it with clean water after.",
    answer: "Here's the answer: stop the bleeding first with firm pressure on clean gauze. Then rinse the cut with clean running water. Sanitizer and alcohol irritate an open cut.",
    doubt: "Wait, really?",
    hints: {
      germs: "What's the bigger problem right now: germs, or the blood? And what would sanitizer feel like in an open cut?",
      unsure: "What's the bigger problem right now: germs, or the blood?",
      vague: "Tell Maya what comes first, and what sanitizer would do to an open cut."
    },
    reply: [{ who: "maya", mood: "surprised", text: "Huh. I always thought you just dump sanitizer on it." },
      { who: "jamie", mood: "pain", text: "Please don't dump anything on it." }]
  },

  practice: {
    startLabel: "Open the first-aid kit",
    steps: ["Put on gloves", "Look at the cut", "Press clean gauze on it", "Rinse it with clean water",
      "Choose a wound-care product", "Cover it with the right size"],
    fresh: () => ({ step: 0, gloved: false, zoom: false, clues: [], judgeMiss: 0, gauze: 0, pressed: 0, pressing: false, bleed: 1,
      event: null, eventsDone: [], soak: 0, rinse: 0, rinsing: false, rinsed: false, bandage: null,
      ointment: false, ointmentMiss: 0, pain: 6 }),
    stepIndex: (run) => run.p.step,
    meter: (run) => ({ label: "Jamie's pain", value: run.p.pain }),
    extraMisses: (run) => (run.p.ointmentMiss || 0) + run.p.judgeMiss,
    doneNote: (run) => run.p.ointment ? "Cleaned, protected, and covered." : "",
    field: cutField,
    panel: cutPanel,
    tray: cutTray,
    action: cutAction,
    drop: cutDrop,
    setPress(run, on) {
      const p = run.p;
      p.pressing = on && p.step === 2 && p.gauze > 0 && p.event === null;
      document.querySelector(".ce-gauze")?.classList.toggle("pressing", p.pressing);
      document.querySelector(".ce-pressure-glove")?.classList.toggle("is-pressing", p.pressing);
    },
    ticking: (run) => run.phase === "practice" && ((run.p.step === 2 && run.p.gauze > 0 && run.p.event === null) ||
      (run.p.step === 3 && run.p.rinsing) || (run.p.step >= 5 && Boolean(run.p.bandage))),
    tick(run, dt) {
      const p = run.p;
      if (p.step === 2) {
        if (p.pressing) {
          p.pressed = Math.min(CUT_PRESS_SECONDS, p.pressed + dt);
          p.bleed = Math.max(0, 1 - p.pressed / CUT_PRESS_SECONDS);
          p.pain = Math.max(3, Math.round(6 - 2 * p.pressed / CUT_PRESS_SECONDS));
        } else p.bleed = Math.min(1, p.bleed + dt * 0.06);
        const pct = p.pressed / CUT_PRESS_SECONDS;
        p.soak = pct >= 0.55 && !p.eventsDone.includes(1) ? Math.min(1, (pct - 0.55) / 0.15) : p.gauze > 1 ? 0.15 : p.soak;
        const due = CUT_EVENTS.findIndex((e, i) => pct >= e.at && !p.eventsDone.includes(i));
        if (due >= 0) { p.event = due; p.pressing = false; return "refresh"; }
        if (p.pressed >= CUT_PRESS_SECONDS) {
          p.pressing = false; p.step = 3; p.bleed = 0;
          caseNote(run, "The bleeding has stopped. Now clean it.", "good");
          return "refresh";
        }
        return null;
      }
      if (p.step === 3) {
        p.rinse += dt;
        if (p.rinse >= CUT_RINSE_SECONDS) { p.rinsing = false; p.rinsed = true; p.step = 4; caseNote(run, "Clean. Pat the skin around it dry.", "good"); return "refresh"; }
        return null;
      }
      if (p.bandage && (!p.bandageAppliedAt || Date.now() - p.bandageAppliedAt >= CUT_FINISH_MS)) { completeCase(run); return "refresh"; }
      return null;
    },
    live(run) {
      const p = run.p;
      const field = document.querySelector(".ce-cut-field");
      field?.style.setProperty("--bleed", p.bleed.toFixed(2));
      field?.style.setProperty("--soak", p.soak.toFixed(2));
      document.querySelector(".ce-press-ring")?.style.setProperty("--p", (p.pressed / CUT_PRESS_SECONDS).toFixed(3));
      const label = document.querySelector(".ce-press-time");
      if (label) label.textContent = `${Math.min(5, Math.floor(p.pressed / CUT_PRESS_SECONDS * 5))} min`;
      document.querySelector(".ce-rinse-bar")?.setAttribute("value", p.rinse.toFixed(2));
      const meter = document.querySelector(".bh-meter meter");
      if (meter) { meter.value = p.pain; document.querySelector(".bh-meter strong").textContent = p.pain + "/10"; }
    }
  },

  done: [{ who: "maya", mood: "happy", text: "Rule three: Jamie doesn't touch the box cutter." },
    { who: "jamie", mood: "sheepish", text: "Fair." }],
  fail: { who: "bennett", mood: "concerned", text: "Let me take over. Jamie, keep your hand still.", narration: "Ms. Bennett saw the bleeding start again and steps in." },
  takeaway: [
    "Put on gloves (or wash your hands) before you touch someone's cut.",
    "Stop the bleeding first: firm, direct pressure with clean gauze or cloth.",
    "Don't lift the gauze to check. If blood soaks through, add another pad on top.",
    "Once it stops, rinse the cut with clean running water. No alcohol, peroxide or sanitizer in the cut.",
    "For a clean minor cut, a thin layer of plain petroleum jelly is optional; cover it with a clean bandage.",
    "Tell an adult. Get medical help if it won't stop bleeding with pressure, is deep or gaping, is on the face or a joint, or came from something dirty or rusty."
  ],
  sources: [
    ["American Red Cross: Wounds", "https://www.redcross.org/take-a-class/resources/learn-first-aid/wounds"]
  ]
});

function cutField(run) {
  const p = run.p;
  const pct = p.pressed / CUT_PRESS_SECONDS;
  return `<div class="ce-cut-field" style="--bleed:${p.bleed.toFixed(2)};--soak:${p.soak.toFixed(2)}">
    ${p.step > 0 && !(p.step === 1 && p.zoom) ? `<div class="ce-hand${p.glovesAppliedAt && Date.now() - p.glovesAppliedAt < 1250 ? " ce-injury-reveal" : ""}${p.step === 2 || p.step === 3 || p.step === 4 || p.step === 5 ? " droppable" : ""}" ${p.step !== 1 && !p.bandage ? 'data-drop="cut" role="button" tabindex="0" aria-label="Jamie\'s cut"' : ""}>
      ${CASE_ART.hand(p)}
      ${p.step <= 2 && p.bleed > 0.05 ? '<span class="ce-drips" aria-hidden="true"><i></i><i></i><i></i></span>' : ""}
      ${p.gauze > 0 && p.step === 2 ? `<span class="ce-gauze${p.pressing ? " pressing" : ""}${p.gauze > 1 ? " doubled" : ""}${p.gauzeAppliedAt && Date.now() - p.gauzeAppliedAt < 900 ? " ce-gauze-reveal" : ""}" data-press role="button" tabindex="0"
          aria-label="Gauze on the cut: press and hold to apply pressure">${CASE_ART.gauzePad()}<span class="ce-press-ring bh-ring" style="--p:${pct.toFixed(3)}"></span></span>` : ""}
      ${p.step === 3 && p.rinsing ? '<span class="ce-rinse-stream" aria-hidden="true"></span>' : ""}
      ${p.bandage ? `<span class="ce-bandage-on${p.bandageAppliedAt && Date.now() - p.bandageAppliedAt < 900 ? " ce-bandage-reveal" : ""}">${CASE_ART["item-bandage-m"]()}</span>` : ""}
      ${p.step === 1 && !p.zoom ? '<button type="button" class="ankle-inspect-target cut-inspect-target" data-ce="inspect" aria-label="Look closely at the cut"><span>Inspect</span></button>' : ""}
    </div>` : ""}
    ${p.step === 1 && p.zoom ? `<div class="cut-inspect-closeup" role="group" aria-label="Close-up of the cut">${CASE_ART.cutZoom()}
      ${Object.entries(CUT_CLUES).map(([id,c]) => `<button class="ankle-clue-point${p.clues.includes(id) ? " explored" : ""}" type="button" style="--clue-x:${c.x}%;--clue-y:${c.y}%" data-ce="clue-${id}" aria-label="Inspect ${c.label}">${p.clues.includes(id) ? "✓" : "+"}<span>${c.label}</span></button>`).join("")}</div>
      ${p.lastClue && CUT_CLUES[p.lastClue] ? `<div class="ankle-clue-popup cut-clue-popup" role="status"><strong>${CUT_CLUES[p.lastClue].label}</strong><p>${CUT_CLUES[p.lastClue].text}</p></div>` : ""}` : ""}
    ${p.step === 0 || (p.glovesAppliedAt && Date.now() - p.glovesAppliedAt < 850) ? `<div class="ce-hands-slot${run.picked === "gloves" ? " target" : ""}${p.gloved ? " ce-gloves-fade" : ""}" ${p.gloved ? 'aria-hidden="true"' : 'data-drop="hands" role="button" tabindex="0" aria-label="Your hands"'}>${CASE_ART.yourHands(p.gloved)}<span>${p.gloved ? "Gloves on" : "Your hands"}</span></div>` : ""}
    ${p.step === 2 && p.gauze > 0 ? `<div class="ce-pressure-glove${p.pressing ? " is-pressing" : ""}" aria-hidden="true"><div class="ce-single-glove">${CASE_ART.yourHands(true)}</div></div>` : ""}
    ${p.gauzeAppliedAt && p.step === 2 && Date.now() - p.gauzeAppliedAt < 900 ? `<div class="ce-bandage-reach" aria-hidden="true"><div class="ce-single-glove">${CASE_ART.yourHands(true)}</div></div>` : ""}
    ${p.ointmentAppliedAt && Date.now() - p.ointmentAppliedAt < 950 ? `<span class="ce-ointment-on-cut" aria-hidden="true"><img src="${asset("cut-item-petroleum-jelly.png")}" alt=""></span>` : ""}
    ${p.bandageAppliedAt && Date.now() - p.bandageAppliedAt < 900 ? `<div class="ce-bandage-reach" aria-hidden="true"><div class="ce-single-glove">${CASE_ART.yourHands(true)}</div></div>` : ""}
    ${p.step === 2 && p.gauze > 0 ? `<div class="bh-timer"><span>Simulated pressure</span><strong class="ce-press-time">${Math.min(5, Math.floor(pct * 5))} min</strong></div>` : ""}
  </div>`;
}

function cutPanel(run) {
  const p = run.p;
  if (p.event !== null) return eventPanel(CUT_EVENTS[p.event]);
  if (p.step === 0) return "<h2>Put on gloves</h2><p>Drag the gloves from the kit onto your hands. Or select them, then select your hands.</p>";
  if (p.step === 1) {
    const found = p.clues.map((id) => `<li><strong>${CUT_CLUES[id].label}:</strong> ${CUT_CLUES[id].text}</li>`).join("");
    return `<h2>Look at the cut</h2><p>${p.zoom ? `Click the three highlighted areas to observe the cut. (${p.clues.length}/3)` : "Click the highlighted cut on Jamie’s hand to inspect it."}</p>
      ${found ? `<ul class="ce-clues">${found}</ul>` : ""}
      ${p.clues.length === 3 ? `<p><strong>How serious is it?</strong></p><div class="scenario-actions ce-stack">${ceButton("judge-small", "Small cut. I can handle it with first aid.")}${ceButton("judge-serious", "Serious bleeding. Get an adult right away.", "secondary")}</div>` : ""}`;
  }
  if (p.step === 2 && !p.gauze) return "<h2>Press clean gauze on it</h2><p>Drag a gauze pad onto the cut.</p>";
  if (p.step === 2) return `<h2>Keep firm pressure</h2><p>Press and hold on the gauze. Let go and the bleeding creeps back.</p>
    ${ceButton("press-toggle", p.pressing ? "Stop pressing" : "Can't hold? Tap to keep pressing", "secondary")}
    <p class="bh-protip"><strong>Real-life tip</strong> Press steadily for at least 5 minutes without lifting to check.</p>`;
  if (p.step === 3) return p.rinsing ? `<h2>Rinsing…</h2><progress class="ce-rinse-bar" max="${CUT_RINSE_SECONDS}" value="${p.rinse}"></progress>`
    : "<h2>Rinse it with clean water</h2><p>The bleeding stopped. Pick what to clean the cut with and drop it on the cut.</p>";
  if (p.step === 4) return "<h2>Choose a wound-care product</h2><p>The small cut is clean. Drag plain petroleum jelly with the clean cotton swab onto the cut to apply a thin layer, or skip the ointment.</p>" + ceButton("skip-ointment", "Skip ointment", "secondary");
  if (!p.bandage) return "<h2>Cover it with the right size</h2><p>Pick a bandage that covers the whole cut.</p>";
  return "<h2>Bandage applied</h2><p>Nice work! The cut is clean and covered.</p>";
}

function cutTray(run) {
  const p = run.p;
  const items = p.step === 0 ? [["gloves", "Gloves"], ["gauze", "Gauze pad"], ["sanitizer", "Hand sanitizer"], ["tissue", "Tissue"]]
    : p.step === 2 && !p.gauze ? [["gauze", "Gauze pad"]]
    : p.step === 3 && !p.rinsing ? [["water", "Clean running water"], ["alcohol", "Alcohol wipe"], ["sanitizer", "Hand sanitizer"]]
    : p.step === 4 ? [["lotion", "Hand lotion"], ["petroleum", "Petroleum jelly + cotton swab"], ["sunscreen", "Sunscreen"]]
    : p.step === 5 && !p.bandage ? [["bandage-s", "Small"], ["bandage-m", "Medium"], ["bandage-l", "Large"]] : [];
  if (!items.length) return "";
  return `<div class="bh-tray" aria-label="First-aid kit">${items.map(([id, label]) =>
    `<button type="button" class="bh-item${run.picked === id ? " picked" : ""}" data-drag="${id}" aria-pressed="${run.picked === id}">${id === "petroleum" ? `<img class="ce-ph cut-jelly-art" src="${asset("cut-item-petroleum-jelly.png")}" alt="" draggable="false">` : ["lotion", "sunscreen"].includes(id) ? `<img class="ce-ph cut-ointment-art" src="${asset("cut-item-" + id + ".png")}" alt="" draggable="false">` : CASE_ART["item-" + id]()}<span>${label}</span></button>`).join("")}</div>`;
}

function cutAction(run, action) {
  const p = run.p;
  switch (true) {
    case action === "inspect": if (p.step !== 1) return false; p.zoom = true; p.lastClue = null; return;
    case action.startsWith("clue-"): {
      const id = action.slice(5);
      if (p.step !== 1 || !p.zoom || !CUT_CLUES[id]) return false;
      p.lastClue = id;
      if (!p.clues.includes(id)) p.clues.push(id);
      return;
    }
    case action === "judge-small": p.step = 2; p.zoom = false; caseNote(run, "Right. Small, slow and closed. First aid can handle this.", "good"); return;
    case action === "judge-serious":
      p.judgeMiss += 1;
      caseNote(run, "Look again: it's small, oozing slowly and the edges stay together. If it were spurting, or kept bleeding after firm pressure, you'd get an adult right away.");
      return;
    case action === "press-toggle":
      cutPractice().setPress(run, !p.pressing);
      return;
    case action.startsWith("event-"): {
      const i = p.event;
      p.eventsDone.push(i);
      p.event = null;
      const safe = resolveEvent(run, CUT_EVENTS[i], Number(action.at(-1)), () => {
        p.pressed = Math.max(0, p.pressed - 1.5);
        p.bleed = Math.max(p.bleed, 0.8);
        p.pain = Math.min(10, p.pain + 2);
      });
      if (i === 1) { p.gauze = 2; if (safe) p.gauzeAppliedAt = Date.now(); p.soak = safe ? 0.15 : 0; }
      return;
    }
    case action === "skip-ointment": if (p.step !== 4) return false; p.step = 5; caseNote(run, "Ointment is optional. Cover the clean cut now."); return;
    default: return false;
  }
}

const cutPractice = () => CASES["contact-burn"].practice;

function cutDrop(run, id, target) {
  const p = run.p;
  if (p.step === 0) {
    if (target === "hands" && id === "gloves") { p.gloved = true; p.glovesAppliedAt = Date.now(); p.step = 1; caseNote(run, "Gloves on. They protect you both.", "good"); return; }
    if (target === "hands") return caseNote(run, "Gloves go on your hands first.");
    if (target === "cut") return caseNote(run, "Gloves first. They protect you both.");
    return caseNote(run, "Drop the gloves on your hands.");
  }
  if (target !== "cut") return caseNote(run, "Drop it right on the cut.");
  if (p.step === 2 && id === "gauze") { p.gauze = 1; p.gauzeAppliedAt = Date.now(); caseNote(run, "Gauze is on. Now press and hold on it.", "good"); return; }
  if (p.step === 3) {
    if (id === "water") { p.rinsing = true; p.rinse = 0; run.notice = null; return; }
    p.pain = Math.min(10, p.pain + 2);
    return caseWarn(run, "sting", "Jamie: “That stings!” Alcohol and sanitizer irritate an open cut. Use clean running water.");
  }
  if (p.step === 4) {
    if (id === "petroleum") { p.ointment = true; p.ointmentAppliedAt = Date.now(); p.step = 5; caseNote(run, "A thin layer applied with a clean cotton swab. Now cover the cut.", "good"); return; }
    p.ointmentMiss = (p.ointmentMiss || 0) + 1; return caseNote(run, "That product is not intended for an open cut. Choose plain petroleum jelly or skip ointment.", "warn");
  }
  if (p.step === 5 && !p.bandage) {
    if (id === "bandage-s") return caseNote(run, "Too small. The ends of the cut stick out. Try a bigger one.");
    if (id === "bandage-l") return caseNote(run, "It covers the cut but folds over the side of his hand. Medium fits better.");
    p.bandage = "m"; p.bandageAppliedAt = Date.now(); p.step = 6;
    caseNote(run, "Covered. Nice work!", "good");
  }
}
