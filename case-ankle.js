/* =====================================================================
   Gym · Ankle Injury   (case id "gym")
   Patient: Leo. Coach Miller makes the 911 call with the player's facts.
   Source: American Red Cross fractures page — treat muscle and bone
   injuries as possible fractures; don't move or straighten; call 911 for
   a deformed area, a pop or snap, numbness or tingling, or being unable to
   move it; cold pack wrapped in a thin towel, up to 20 minutes; keep
   checking and reassure; move only if trained.
   ===================================================================== */

const ANKLE_CLEAR_SECONDS = 7;
const ANKLE_WAIT_SECONDS = 9;
const ANKLE_BALLS = [{ from: "right", at: 0.3 }, { from: "left", at: 1.6 }, { from: "right", at: 2.9 }];
const ANKLE_BALL_TRAVEL = 3.6;   // seconds from the edge to the ankle
const ANKLE_ASKS = {
  pop: { q: "Did you hear anything?", a: "Yeah. A pop, right when I landed.", clue: "Heard a pop" },
  toes: { q: "Can you feel your toes?", a: "Kind of. They're tingly.", clue: "Toes are tingly" },
  move: { q: "Can you move your foot?", a: "No. It hurts too much to try.", clue: "Can't move his foot" },
  look: { q: "Look at the ankle", a: "", clue: "Ankle looks crooked" }
};
const ANKLE_ASK_OPTIONS = [["pop", ANKLE_ASKS.pop.q], ["walk", "Ask Leo to walk a few steps"], ["toes", ANKLE_ASKS.toes.q], ["look", ANKLE_ASKS.look.q], ["score", "Ask how many points he scored"], ["move", "Ask whether he is unable to move his foot (without trying)"]];
const ANKLE_CHIPS = [
  { id: "where", text: "Main gym, by the east hoop", where: true },
  { id: "what", text: "Landed on someone's foot" },
  { id: "pop", text: "Heard a pop", flag: true },
  { id: "look", text: "Ankle looks crooked", flag: true },
  { id: "toes", text: "Toes are tingly", flag: true },
  { id: "move", text: "Can't move his foot", flag: true },
  { id: "points", text: "He scored 12 points", joke: "I'll leave out his points." },
  { id: "shoes", text: "His shoes are new", joke: "They won't need the shoe review." }
];
const ANKLE_EVENTS = [
  { at: 0.3, who: "teammate", mood: "worried", text: "Let's just carry him to the locker room!",
    options: [
      { label: "No. We wait for EMS and keep him still.", safe: true, reply: { who: "coach", text: "Right. Nobody moves him." } },
      { label: "Okay, grab his arms.", safe: false, hazard: "move", reply: { who: "leo", text: "Ah! Stop, stop!" },
        warning: "Moving him can make a broken bone worse. Only trained responders should move him.",
        failWhat: "Leo was moved again after a warning.",
        failTip: "Keep him where he is. Move or carry someone only if you're trained." }
    ] },
  { at: 0.65, who: "leo", mood: "stubborn", text: "Let me just try standing. I'm fine.",
    options: [
      { label: "Stay still. Help is almost here.", safe: true, reply: { who: "leo", text: "Okay. Okay. I'll stay." } },
      { label: "Go slow and try it.", safe: false, hazard: "move", reply: { who: "leo", text: "AH. Nope. Nope." },
        warning: "Standing on it can make the injury worse. Keep the ankle still until help arrives.",
        failWhat: "Leo put weight on the ankle again after a warning.",
        failTip: "Don't let him stand or test it. Keep it still until EMS takes over." }
    ] }
];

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
    { who: "narrator", burst: "THUD.", fx: "shake", all: "surprised", scene: "ankle-accident.jpg", text: "Leo comes down from the rebound on someone's foot. His ankle twists under him." },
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

  ask: { who: "leo", mood: "stubborn", text: "Come on, I've rolled it before. Can't I just walk it off?", placeholder: "Type what you'd say to Leo…" },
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
    steps: ["Ask and look", "Help Coach call 911", "Support the ankle as it is",
      "Add a wrapped cold pack", "Wait with Leo and keep checking"],
    fresh: () => ({ step: 1, askSelected: [], askSubmitted: false, askCorrect: false, t: 0, balls: ANKLE_BALLS.map(() => "rolling"), crowd: [true, true], asked: [], chips: [], sent: false,
      towels: { left: false, right: false }, wrapped: false, packOn: false, wait: 0, checks: 0, lastCheck: 0, event: null, eventsDone: [],
      pain: 8, arrived: false }),
    stepIndex: (run) => { if (run.p.step === 0) run.p.step = 1; return run.p.step - 1; },
    meter: (run) => ({ label: "Leo's pain", value: run.p.pain }),
    field: ankleField,
    panel: anklePanel,
    tray: ankleTray,
    action: ankleAction,
    drop: ankleDrop,
    ticking: (run) => run.phase === "practice" && (run.p.step === 0 || (run.p.step === 5 && run.p.event === null)),
    tick(run, dt) {
      const p = run.p;
      if (p.step === 0) {
        p.t += dt;
        for (const [i, ball] of ANKLE_BALLS.entries()) {
          if (p.balls[i] !== "rolling") continue;
          if (p.t - ball.at >= ANKLE_BALL_TRAVEL) {
            p.balls[i] = "hit";
            p.pain = Math.min(10, p.pain + 1);
            caseWarn(run, "ball", "A ball bumped his ankle. Clear the area fast so nothing hits the injury.");
            return "refresh";
          }
        }
        if (p.balls.every((b) => b !== "rolling") && p.crowd.every((c) => !c)) return ankleCleared(run);
        if (p.t >= ANKLE_CLEAR_SECONDS && p.balls.every((b) => b !== "rolling")) {
          p.crowd = [false, false];
          caseNote(run, "Coach Miller moves the last classmates back. Next time, ask them to step back yourself.");
          p.step = 1;
          return "refresh";
        }
        return null;
      }
      p.wait += dt;
      const pct = p.wait / ANKLE_WAIT_SECONDS;
      const due = ANKLE_EVENTS.findIndex((e, i) => pct >= e.at && !p.eventsDone.includes(i));
      if (due >= 0) { p.event = due; return "refresh"; }
      if (p.wait >= ANKLE_WAIT_SECONDS) {
        if (p.checks < 2) { p.wait = ANKLE_WAIT_SECONDS - 1.5; caseNote(run, "EMS is pulling up. Check his toes one more time so you can tell them."); return "refresh"; }
        p.arrived = true;
        completeCase(run);
        return "refresh";
      }
      return null;
    },
    live(run) {
      const p = run.p;
      if (p.step === 0) {
        for (const [i, ball] of ANKLE_BALLS.entries()) {
          const el = document.querySelector(`.ce-ball-${i}`);
          if (!el || p.balls[i] !== "rolling") continue;
          const k = Math.max(0, Math.min(1, (p.t - ball.at) / ANKLE_BALL_TRAVEL));
          el.style.setProperty("--k", k.toFixed(3));
          el.hidden = p.t < ball.at;
        }
      }
      const bar = document.querySelector(".ce-ems progress");
      if (bar) bar.value = p.wait;
      const meter = document.querySelector(".bh-meter meter");
      if (meter) { meter.value = p.pain; document.querySelector(".bh-meter strong").textContent = p.pain + "/10"; }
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

function ankleCleared(run) {
  run.p.step = 1;
  caseNote(run, "Space cleared. Now find out what happened.", "good");
  return "refresh";
}

function ankleField(run) {
  const p = run.p;
  const balls = p.step === 0 ? ANKLE_BALLS.map((ball, i) => p.balls[i] === "rolling"
    ? `<button type="button" class="ce-ball ce-ball-${i} from-${ball.from}" style="--k:${Math.max(0, Math.min(1, (p.t - ball.at) / ANKLE_BALL_TRAVEL)).toFixed(3)}" ${p.t < ball.at ? "hidden" : ""}
        data-ce="ball-${i}" aria-label="Stop the rolling ball">${CASE_ART.basketball()}</button>` : "").join("") : "";
  const crowd = p.crowd.map((here, i) => here && p.step === 0
    ? `<button type="button" class="ce-classmate ce-classmate-${i}" data-ce="crowd-${i}" aria-label="Ask this classmate to step back">${CASE_ART.classmate(i)}<span>Step back, please</span></button>` : "").join("");
  return `<div class="ce-ankle-field">
    <div class="ce-leg${p.step === 3 || p.step === 4 ? " droppable" : ""}${p.asked.includes("look") || p.step > 1 ? " looked" : ""}">
      ${CASE_ART.leg(p)}
      ${p.step === 3 || p.step === 4 ? '<span class="ce-drop-slot ce-slot-ankle" data-drop="ankle" role="button" tabindex="0" aria-label="The ankle"></span>' : ""}
      ${p.step === 3 ? `<span class="ce-drop-slot ce-slot-left${p.towels.left ? " filled" : ""}" data-drop="left" role="button" tabindex="0" aria-label="Beside the ankle, left side"></span>
        <span class="ce-drop-slot ce-slot-right${p.towels.right ? " filled" : ""}" data-drop="right" role="button" tabindex="0" aria-label="Beside the ankle, right side"></span>` : ""}
      ${p.towels.left ? `<span class="ce-towel-on left">${CASE_ART["item-towel"]()}</span>` : ""}
      ${p.towels.right ? `<span class="ce-towel-on right">${CASE_ART["item-towel"]()}</span>` : ""}
      ${p.packOn ? `<span class="ce-pack-on">${CASE_ART["item-wrapped"]()}</span>` : ""}
    </div>
    ${p.step === 4 && !p.wrapped ? `<div class="ce-thin-towel" data-drop="thin-towel" role="button" tabindex="0" aria-label="Thin towel">${CASE_ART["item-thin-towel"]()}<span>Thin towel</span></div>` : ""}
    ${balls}${crowd}
    ${p.step === 0 ? `<div class="bh-timer"><span>Clear the court</span><strong>${Math.max(0, Math.ceil(ANKLE_CLEAR_SECONDS - p.t))}s</strong></div>` : ""}
    ${p.step === 5 ? `<div class="bh-timer ce-ems"><span>EMS on the way</span><strong>🚑</strong><progress max="${ANKLE_WAIT_SECONDS}" value="${p.wait}"></progress></div>` : ""}
    ${ART_READY.has("ankle-leo-sitting.png") ? `<img class="ce-field-npc ce-leo-sitting" src="${asset("ankle-leo-sitting.png")}" alt="Leo">` : faceHtml("leo", p.step === 5 ? "scared" : "pain", "ce-leo-face")}
  </div>`;
}

function anklePanel(run) {
  const p = run.p;
  if (p.event !== null) return eventPanel(ANKLE_EVENTS[p.event]);
  if (p.step <= 1) {
    const selected = p.askSelected || [];
    if (p.askSubmitted) return `<h2>Ask and look</h2><div class="ankle-ask-feedback ${p.askCorrect ? "correct" : "review"}" role="status"><strong>${p.askCorrect ? "Well done!" : "Here are the correct checks."}</strong><p>Keep Leo still. These are the important findings:</p><ul class="ce-clues">${Object.entries(ANKLE_ASKS).map(([id,q]) => `<li><strong>${escapeHtml(ANKLE_ASK_OPTIONS.find(([key]) => key === id)[1])}</strong> — ${escapeHtml(q.clue)}</li>`).join("")}</ul></div>${ceButton("to-call", "Next: call 911 →")}`;
    return `<h2>Ask and look</h2><p>Select all the appropriate checks, then submit. Coach has already cleared the court.</p>
      <div class="ankle-ask-options" role="group" aria-label="Select all appropriate checks">${ANKLE_ASK_OPTIONS.map(([id, label]) => `<button type="button" class="secondary ankle-ask-option${selected.includes(id) ? " selected" : ""}" data-ce="ask-select-${id}" aria-pressed="${selected.includes(id)}"><span class="ankle-checkmark" aria-hidden="true">${selected.includes(id) ? "✓" : ""}</span><span>${escapeHtml(label)}</span></button>`).join("")}</div>
      ${ceButton("submit-ask", "Submit", "primary", selected.length ? "" : "disabled")}`;
  }
  if (p.step === 2) {
    return `<div class="ce-event-head">${faceHtml("coach", "alert")}<p class="scenario-speaker">Coach Miller</p></div>
      <p class="scenario-spoken">“I'm calling 911. What do I tell them?”</p>
      <div class="ce-chips">${ANKLE_CHIPS.map((c) => `<button type="button" class="ce-chip${p.chips.includes(c.id) ? " on" : ""}" data-ce="chip-${c.id}" aria-pressed="${p.chips.includes(c.id)}">${c.text}</button>`).join("")}</div>
      ${ceButton("send-call", "Tell Coach")}`;
  }
  if (p.step === 3) return "<h2>Support the ankle as it is</h2><p>Place rolled towels on both sides of the ankle. Don't lift or straighten it.</p>";
  if (p.step === 4) return `<h2>Add a wrapped cold pack</h2><p>${p.wrapped ? "Now place the wrapped pack beside the ankle." : "Wrap the ice pack in the thin towel first: drag it onto the towel."}</p>`;
  return `<h2>Wait with Leo</h2><p>Keep him still and check his toes every so often for changes.</p>
    ${ceButton("check-toes", "Check his toes")}<p class="scenario-hint">Checks so far: ${p.checks}</p>`;
}

function ankleTray(run) {
  const p = run.p;
  const items = p.step === 3 ? [["towel", "Rolled towel"], ["straighten", "Straighten it"], ["lift", "Lift his foot"]]
    : p.step === 4 ? [[p.wrapped ? "wrapped" : "icepack", p.wrapped ? "Wrapped cold pack" : "Ice pack"]] : [];
  if (!items.length) return "";
  return `<div class="bh-tray" aria-label="Supplies">${items.map(([id, label]) =>
    `<button type="button" class="bh-item${run.picked === id ? " picked" : ""}" data-drag="${id}" aria-pressed="${run.picked === id}">${CASE_ART["item-" + id]()}<span>${label}</span></button>`).join("")}</div>`;
}

function ankleAction(run, action) {
  const p = run.p;
  switch (true) {
    case action.startsWith("ball-"): p.balls[Number(action.at(-1))] = "stopped"; if (p.balls.every((b) => b !== "rolling") && p.crowd.every((c) => !c)) ankleCleared(run); return;
    case action.startsWith("crowd-"): p.crowd[Number(action.at(-1))] = false; if (p.balls.every((b) => b !== "rolling") && p.crowd.every((c) => !c)) ankleCleared(run); return;
    case action.startsWith("ask-select-"): {
      if (p.step !== 1 || p.askSubmitted) return false;
      const id = action.slice(11);
      if (!ANKLE_ASK_OPTIONS.some(([key]) => key === id)) return false;
      const selected = p.askSelected || [];
      p.askSelected = selected.includes(id) ? selected.filter(x => x !== id) : [...selected,id];
      return;
    }
    case action === "submit-ask": {
      if (p.step !== 1 || p.askSubmitted || !p.askSelected?.length) return false;
      const correct = Object.keys(ANKLE_ASKS);
      p.askCorrect = p.askSelected.length === correct.length && correct.every(id => p.askSelected.includes(id));
      p.askSubmitted = true; p.asked = correct;
      if (!p.askCorrect) run.mistakes += 1;
      run.notice = null; return;
    }
    case action === "to-call": if (!p.askSubmitted) return false; p.step = 2; run.notice = null; return;
    case action.startsWith("chip-"): {
      const id = action.slice(5);
      p.chips = p.chips.includes(id) ? p.chips.filter((c) => c !== id) : [...p.chips, id];
      return;
    }
    case action === "send-call": {
      const picked = ANKLE_CHIPS.filter((c) => p.chips.includes(c.id));
      const joke = picked.find((c) => c.joke);
      if (!picked.some((c) => c.where)) return caseNote(run, "“Where do I say we are?”", "info", "Coach Miller");
      if (picked.filter((c) => c.flag).length < 2) return caseNote(run, "“What's wrong with the ankle? Give me what you saw.”", "info", "Coach Miller");
      p.step = 3;
      caseNote(run, `“${joke ? joke.joke + " " : ""}They're on the way. They said keep him still.”`, "good", "Coach Miller");
      return;
    }
    case action === "check-toes":
      p.checks += 1;
      caseNote(run, p.checks === 1 ? "Leo: “Still tingly. Same as before.” His toes look a normal color." : "Leo: “Same. Not worse.” You'll tell EMS.", "info", "Toe check");
      p.pain = Math.max(4, p.pain - 1);
      return;
    case action.startsWith("event-"): {
      const i = p.event;
      p.eventsDone.push(i);
      p.event = null;
      resolveEvent(run, ANKLE_EVENTS[i], Number(action.at(-1)), () => { p.pain = Math.min(10, p.pain + 2); });
      return;
    }
    default: return false;
  }
}

function ankleDrop(run, id, target) {
  const p = run.p;
  if (p.step === 3) {
    if (id === "straighten" || id === "lift") {
      if (target !== "ankle" && target !== "left" && target !== "right") return caseNote(run, "Drop it on the ankle.");
      p.pain = Math.min(10, p.pain + 2);
      return caseWarn(run, "move", id === "lift" ? "Leo: “Ah!” Lifting moves the ankle. Support it where it is." : "Leo: “Ah!” Never straighten a possible break. Leave it the way you found it.",
        "The ankle was moved again after a warning.", "Support the ankle in the position you found it. Don't lift or straighten it.");
    }
    if (target === "ankle") return caseNote(run, "Beside the ankle, not under it. Don't lift his foot.");
    if (target === "left" || target === "right") {
      p.towels[target] = true;
      if (p.towels.left && p.towels.right) { p.step = 4; caseNote(run, "Supported on both sides without moving it.", "good"); }
      return;
    }
    return caseNote(run, "Drop the towel right beside the ankle.");
  }
  if (p.step === 4) {
    if (id === "icepack" && target === "thin-towel") { p.wrapped = true; return caseNote(run, "Wrapped. Now place it beside the ankle.", "good"); }
    if (id === "icepack" && target === "ankle") return caseWarn(run, "iceSkin", "Ice straight on the skin can hurt it. Wrap the pack in a thin towel first.");
    if (id === "wrapped" && target === "ankle") { p.packOn = true; p.step = 5; caseNote(run, "Cold pack on. In real life, up to 20 minutes at a time.", "good"); return; }
    return caseNote(run, p.wrapped ? "Place it on the ankle." : "Drop the ice pack on the thin towel first.");
  }
}
