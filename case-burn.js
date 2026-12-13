/* =====================================================================
   Classroom · Hot Water Burn   (case id "cafeteria", kept for old saves)
   Patient: Maya. Jamie holds the cup of ice and asks the question.
   Medical wording: American Red Cross burns page.
   ===================================================================== */

const BURN_COOL_SECONDS = 10;          // practice timer; shown as 10 simulated minutes
const BURN_STREAM_X = 53.1;            // % of the field: under the spout
const BURN_ARM_W = 46;                 // arm width, % of the field
const BURN_SPOT = { x: 38.5, y: 42 };  // burn centre inside burn-forearm.png, %
const BURN_SNAP = BURN_STREAM_X - BURN_ARM_W * BURN_SPOT.x / 100;
const BURN_TEMPS = ["Icy", "Cold", "Cool", "Cool", "Lukewarm", "Warm", "Hot"];
const BURN_WATER = ["#d9f6ff", "#8fd0fa", "#a6e1f5", "#a6e1f5", "#f5dc8a", "#f5a964", "#ec6a52"];
const BURN_TEMP_TIPS = {
  0: "Icy water can hurt skin that's already burned too. Aim for cool, not cold.",
  1: "A little too cold. Aim for the marked cool range.",
  4: "Lukewarm is only for when cool water isn't available. Turn it a bit cooler.",
  5: "Too warm. Warm water keeps heating the burn.",
  6: "That's hot! Hot water would make the burn worse."
};
const BURN_EVENTS = [
  { at: 0.4, who: "maya", mood: "worried", text: "It's freezing. Can I make it warmer?",
    options: [
      { label: "Keep it cool. Warm water keeps the heat in.", safe: true,
        reply: { who: "maya", text: "Fine. Cold and sad it is." } },
      { label: "Sure, a little warmer is fine.", safe: false, hazard: "hot",
        reply: { who: "maya", text: "Ow, it's stinging again." },
        warning: "Warm water keeps heating the burn. Keep it cool.",
        failWhat: "The water was turned warm again after a warning.",
        failTip: "Cool, not cold and not warm. Keep the dial in the marked range the whole time." }
    ] },
  { at: 0.62, who: "maya", mood: "relieved", text: "It feels better. Can I stop?",
    options: [
      { label: "Not yet. Feeling better comes before it's fully cooled.", safe: true,
        reply: { who: "maya", text: "The banner can stay crooked a little longer." } },
      { label: "Sure, if it feels better.", safe: false, hazard: "stopEarly",
        reply: { who: "jamie", text: "Already? It still looks really red." },
        warning: "Feeling better comes before the burn has cooled. Keep it under the water.",
        failWhat: "Maya stopped cooling early again after a warning.",
        failTip: "Keep cooling until the burn has cooled, even after it feels better." }
    ] }
];
const BURN_COVERS = [
  { id: "dressing", label: "Non-stick dressing", correct: true },
  { id: "cotton", label: "Cotton balls", tip: "Cotton fibers can stick to a burn. Pick something non-stick." },
  { id: "adhesive", label: "Sticky bandage", tip: "Adhesive bandages can stick to burned skin and damage it. Pick something non-stick." },
  { id: "wrap", label: "Elastic wrap", tip: "A tight wrap presses on the burn. Cover it loosely with something non-stick." }
];
const BURN_REPORTS = [
  { text: "Hot water spilled on Maya's forearm. We cooled it under cool running water, took off her wristband and covered it loosely. No ice.", correct: true },
  { text: "Maya burned her arm, but she's fine now. She can go back to the banner.", tip: "Give the full picture so an adult can decide if Maya needs more care: what happened and what you did." },
  { text: "We put some ice on it and it's better.", tip: "That isn't what happened, and ice is the wrong care. Tell Ms. Bennett exactly what you did." }
];

registerCase({
  id: "cafeteria",
  title: "Hot Water Burn",
  place: "Classroom · 10:05 AM",
  bg: "scene-classroom.jpg",
  npc: "maya",

  intro: [
    { who: "narrator", text: "10:05 AM, Room 204. The Spirit Week display is due at lunch." },
    { who: "jamie", mood: "happy", text: "Banner's up. Mostly straight." },
    { who: "maya", mood: "deadpan", text: "It's crooked. I measured it twice." },
    { who: "you", mood: "happy", text: "It's not crooked. It has school spirit." },
    { who: "maya", mood: "deadpan", text: "Fine. If Mr. Wilson asks, that was your idea." },
    { who: "jamie", mood: "happy", text: "I got way too much ice again. Anyone want some?" },
    { who: "maya", mood: "neutral", text: "Kettle's done. I'm making cocoa." },
    { who: "narrator", text: "Maya pours with one hand and pushes the sagging banner back up with the other." },
    { who: "you", mood: "worried", text: "Maya, maybe put the kettle down fir—" }
  ],
  accident: [
    { who: "narrator", burst: "SPLASH!", fx: "shake", all: "surprised", scene: "burn-accident.jpg", text: "The banner drops. Maya grabs for it, and hot water spills across her forearm." },
    { who: "maya", mood: "pain", fx: "shake", text: "Ah! Ow, ow, ow!" },
    { who: "jamie", mood: "surprised", text: "Whoa! Maya, are you okay?" },
    { who: "maya", mood: "pain", closeup: "burn-forearm.png", text: "It's burning. It really hurts." },
    { who: "you", mood: "focused", text: "Okay. Don't panic." }
  ],

  choice: {
    patient: "maya",
    context: "Her forearm is turning red. Jamie's cup of ice is right there. So is the sink.",
    prompt: "What do you do first?",
    options: [
      { label: "Grab an ice cube from Jamie's cup.", safe: false, art: "burn-choice-art burn-choice-art-0",
        stopTip: "Ice can damage skin that's already burned.",
        reaction: [{ who: "jamie", mood: "worried", text: "Here, ice!" },
          { who: "narrator", freeze: true, text: "The ice cube stops just above Maya's skin." }] },
      { label: "Hold the burn under cool running water.", safe: true, art: "burn-choice-art burn-choice-art-1",
        reaction: [{ who: "you", mood: "focused", text: "Sink. Come on." },
          { who: "narrator", text: "Maya follows you, holding her arm." },
          { who: "jamie", mood: "curious", text: "Wait, I have ice right here. Wouldn't that cool it faster?" }] }
    ]
  },

  ask: { who: "jamie", mood: "curious", text: "Wait, I have ice right here. Wouldn't that cool it faster?", placeholder: "Type what you'd say to Jamie…" },
  grade(t) {
    const negIce = /\b(no|not|don'?t|do not|never|avoid|skip|instead of|rather than|shouldn'?t|wouldn'?t|bad idea)\b[^.!?]{0,30}\bice\b|\bice\b[^.!?]{0,40}\b(bad|hurt|harm|damage|worse|frost|too cold|burns?|injur|dangerous|not good|isn'?t good|not safe)/.test(t);
    const why = /(damage|hurt|harm|frost|injur|worse|too cold|freez|skin|gentl|pain|heat)/.test(t);
    const water = /\b(water|sink|faucet|tap|rinse|running)\b/.test(t);
    const proIce = /^(yes|yeah|yep|sure|ok|okay)\b|\bice (is|would be|works|cools)\b[^.!?]{0,20}\b(better|colder|faster|best)|\b(use|put|hold|grab|apply) (the |some |an? )?ice\b|\bcolder is better\b/.test(t);
    const remedy = /\b(butter|toothpaste|oil|ointment|cream|mustard|lotion)\b/.test(t) &&
      !/\b(no|not|don'?t|never|avoid|skip)\b[^.!?]{0,25}\b(butter|toothpaste|oil|ointment|cream|mustard|lotion)\b/.test(t);
    if (unsureAnswer(t)) return { grade: "wrong", reason: "unsure" };
    if (proIce && !negIce) return { grade: "wrong", reason: "ice", locked: true };
    if (remedy) return { grade: "wrong", reason: "remedy", locked: true };
    if (/\bhot water\b/.test(t) && !/\bnot hot\b/.test(t)) return { grade: "wrong", reason: "ice", locked: true };
    if (negIce && why) return { grade: "good" };
    if (negIce || water) return { grade: "partial" };
    return { grade: "wrong", reason: "vague" };
  },
  aiRubric: "Classify a teen's reply about first aid for a small hot-water burn: GOOD if it says not to use ice and why (ice can damage burned skin) or that cool running water is better and why; PARTIAL if it rejects ice or suggests running water without a reason; WRONG otherwise.",
  feedback: {
    good: "You picked the safer move. Ice is too cold for burned skin and can damage it. Cool running water lowers the heat gently and eases the pain.",
    partial: "You picked the safer move. Here's the reason: ice is too cold for burned skin and can damage it. Cool running water lowers the heat gently.",
    answer: "Here's the answer: ice can damage burned skin. Cool running water is the safer way to bring the heat down.",
    doubt: "Hmm, you sure?",
    hints: {
      ice: "Think about what ice does to skin that's already hurt. What can the sink do instead?",
      remedy: "Butter, toothpaste and creams don't belong on a fresh burn. What can the sink do instead?",
      unsure: "Think about what ice does to skin that's already hurt. What can the sink do instead?",
      vague: "Tell Jamie why. What could ice do to burned skin, and what can the sink do instead?"
    },
    reply: [{ who: "jamie", mood: "surprised", text: "Oh really? Never knew it!" },
      { who: "maya", mood: "pain", text: "Great. Can you learn it while my arm's under the water?" }]
  },

  practice: {
    startLabel: "Head to the sink",
    steps: ["Send Jamie for help", "Set the water to cool", "Move Maya's arm under the stream",
      "Turn on the water and keep cooling", "Cover the burn loosely", "Tell Ms. Bennett what happened"],
    fresh: () => ({ step: 0, temp: 4, dialOpen: false, armX: -6, placed: false, water: false, cooled: 0, heat: 1, warm: 0,
      wrist: "on", bandPrompted: false, event: null, eventsDone: [], coolDone: false, covered: false,
      pain: 8, painBonus: 0, quick: false, reportMiss: 0, dragFrom: 0 }),
    stepIndex: (run) => run.p.step,
    meter: (run) => ({ label: "Maya's pain", value: run.p.pain }),
    extraMisses: (run) => run.p.reportMiss,
    doneNote: (run) => run.p.quick ? "Quick response: the water was running fast." : "",
    field: burnField,
    panel: burnPanel,
    tray: (run) => run.p.step !== 4 ? "" : `<div class="bh-tray" aria-label="Counter">${BURN_COVERS.map((c) =>
      `<button type="button" class="bh-item${run.picked === c.id ? " picked" : ""}" data-drag="${c.id}" aria-pressed="${run.picked === c.id}">${burnItemArt(c.id)}<span>${c.label}</span></button>`).join("")}</div>`,
    action: burnAction,
    drop: burnDrop,
    input(run, el) {
      if (el.id !== "ce-temp") return;
      run.p.temp = Number(el.value);
      document.querySelector("#ce-temp-label").textContent = BURN_TEMPS[run.p.temp];
      el.setAttribute("aria-valuetext", BURN_TEMPS[run.p.temp]);
      document.querySelector(".ce-burn-field")?.style.setProperty("--water", BURN_WATER[run.p.temp]);
      persist();
    },
    canHold: (run, id) => id === "faucet" && run.p.step === 3 && !run.p.water,
    holdDone(run) {
      run.p.water = true;
      run.p.quick = Date.now() - run.practiceStart < 25000;
      caseNote(run, "Water's on and covering the burn. The cooling timer is running.", "good");
    },
    holdShort: (run) => caseNote(run, "Keep holding until the ring fills. The handle is stiff."),
    dragStart(run, id) { if (id === "arm") run.p.dragFrom = run.p.armX; },
    dragMove(run, id, dx) {
      const p = run.p;
      if (id !== "arm" || !(p.step === 2 || (p.step === 3 && p.water && !p.coolDone))) return;
      p.armX = Math.max(-16, Math.min(50, p.dragFrom + dx));
      document.querySelector(".ce-arm")?.style.setProperty("--x", p.armX + "%");
      document.querySelector(".ce-arm")?.classList.toggle("ce-out", p.step === 3 && Math.abs(p.armX - BURN_SNAP) > 5);
    },
    dragEnd(run, id) {
      const p = run.p;
      if (id !== "arm") return;
      if (p.step === 2) return burnPlaceArm(run);
      if (p.step === 3 && p.water && !p.coolDone) {
        const out = Math.abs(p.armX - BURN_SNAP) > 5;
        p.armX = BURN_SNAP;
        if (out) {
          p.warm = Math.min(0.5, p.warm + 0.3);
          caseWarn(run, "armOut", "Keep the burn under the water until it has cooled.",
            "Maya's arm came out of the water again before the burn had cooled.", "Leave the burn under the cool water for the whole cooling time.");
        }
      } else p.armX = p.dragFrom;
    },
    ticking: (run) => run.phase === "practice" && run.p.step === 3 && run.p.water && !run.p.coolDone && run.p.event === null,
    tick(run, dt) {
      const p = run.p;
      const capped = p.wrist !== "off" ? BURN_COOL_SECONDS * 0.9 : BURN_COOL_SECONDS;
      p.cooled = Math.min(capped, p.cooled + dt);
      const pct = p.cooled / BURN_COOL_SECONDS;
      p.warm = Math.max(0, p.warm - dt * 0.08);
      p.heat = Math.min(1, Math.max(0.1, 1 - 0.9 * pct) + p.warm);
      p.pain = Math.min(10, Math.max(2, Math.round(8 - 6 * pct)) + p.painBonus);
      const due = BURN_EVENTS.findIndex((e, i) => pct >= e.at && !p.eventsDone.includes(i));
      if (due >= 0) { p.event = due; return "refresh"; }
      if (p.wrist === "on" && pct >= 0.25 && !p.bandPrompted) { p.bandPrompted = true; return "refresh"; }
      if (p.cooled >= BURN_COOL_SECONDS) { p.coolDone = true; p.heat = 0.1; return "refresh"; }
      return null;
    },
    live(run) {
      const p = run.p;
      const field = document.querySelector(".ce-burn-field");
      field?.style.setProperty("--heat", p.heat.toFixed(2));
      const bar = document.querySelector(".bh-timer progress");
      if (bar) bar.value = p.cooled;
      const min = document.querySelector(".bh-timer strong");
      if (min) min.textContent = Math.min(10, Math.round(p.cooled / BURN_COOL_SECONDS * 10)) + " min";
      const meter = document.querySelector(".bh-meter meter");
      if (meter) { meter.value = p.pain; document.querySelector(".bh-meter strong").textContent = p.pain + "/10"; }
    }
  },

  done: [{ who: "maya", mood: "relieved", text: "Thanks. It barely stings now. I'm never pouring cocoa and fixing a banner at the same time again." }],
  fail: { who: "bennett", mood: "concerned", text: "I've got it from here. Maya, arm back under the water.", narration: "Ms. Bennett heard the noise and takes over." },
  takeaway: [
    "Cool the burn right away under cool, not cold, running water.",
    "Real first aid: keep cooling for 5–20 minutes, until it has cooled and the pain eases.",
    "No ice, butter or creams on a burn.",
    "Remove jewelry near the burn unless it's stuck to the skin.",
    "Cover it loosely with a clean, non-stick dressing.",
    "Tell an adult. Get medical help if it blisters, is large or deep, or is on the face, hands, joints or groin."
  ],
  sources: [["American Red Cross: Burns", "https://www.redcross.org/take-a-class/resources/learn-first-aid/burns"]]
});

function burnField(run) {
  const p = run.p;
  const temp = p.temp;
  const underWater = p.water && p.placed && p.step === 3;
  const steam = p.heat > 0.3 && !underWater && !p.covered;
  const movable = p.step === 2 || (p.step === 3 && p.water && !p.coolDone);
  const pct = p.cooled / BURN_COOL_SECONDS;
  const bandArt = p.wrist !== "off" && ART_READY.has("burn-forearm-wristband.png");
  const armFile = bandArt ? "burn-forearm-wristband.png" : "burn-forearm.png";
  return `<div class="ce-burn-field" style="--water:${BURN_WATER[temp]};--heat:${p.heat.toFixed(2)}">
    <img class="bh-sink" src="${asset("burn-sink-sprite.png")}" alt="Classroom sink">
    <span class="bh-stream${p.water ? " on" : ""}${p.placed ? " short" : ""}${p.step === 2 && run.picked === "arm" ? " target" : ""}"
      ${p.step === 2 ? 'data-drop="stream" role="button" tabindex="0" aria-label="Water stream"' : ""}></span>
    ${p.step === 3 && !p.water
      ? `<button type="button" class="bh-handle hint" data-hold="faucet" data-hold-ms="800" aria-label="Faucet handle: press and hold to turn on the water"><span class="bh-ring" style="--p:0"></span></button>`
      : p.step <= 1 ? `<button type="button" class="bh-handle${p.step === 1 ? " hint" : ""}" data-ce="handle" aria-label="Faucet handle"></button>` : ""}
    <div class="ce-arm${run.picked === "arm" ? " picked" : ""}${movable ? " movable" : ""}" style="--x:${p.armX}%;--bx:${BURN_SPOT.x}%;--by:${BURN_SPOT.y}%"
      ${movable ? `data-drag="arm" data-move="1" ${p.step === 3 ? 'data-select="0"' : ""} role="button" tabindex="0" aria-label="Maya's forearm${p.step === 2 ? ": drag it under the stream" : ""}"` : ""}>
      ${ART_READY.has("burn-forearm-clean.png") ? `<img class="ce-arm-img" src="${asset("burn-forearm-clean.png")}" alt="">
        <img class="ce-arm-img ce-arm-burn" src="${asset(armFile)}" alt="" style="opacity:var(--heat)">`
      : `<img class="ce-arm-img" src="${asset(armFile)}" alt="">`}
      <span class="ce-heat" aria-hidden="true"></span>
      <span class="ce-steam${steam ? " on" : ""}" aria-hidden="true"><i></i><i></i><i></i></span>
      ${underWater ? '<span class="ce-splash" aria-hidden="true"><i></i><i></i><i></i><i></i></span>' : ""}
      ${bandArt ? `<span class="ce-band-hit${p.step === 3 && p.water && p.wrist === "on" && pct >= 0.25 ? " hint" : ""}" data-ce="wristband" role="button" tabindex="0" aria-label="Maya's wristband"></span>` : ""}
      ${p.wrist !== "off" && !bandArt ? `<img class="ce-band${p.step === 3 && p.water && p.wrist === "on" && pct >= 0.25 ? " hint" : ""}" src="${asset("burn-wristband.png")}" alt="" data-placeholder="burn-forearm-wristband.png" data-ce="wristband">` : ""}
      ${p.covered ? `<img class="ce-dressing-on" src="${asset("burn-dressing.png")}" alt="">` : ""}
      ${p.step === 4 ? '<span class="ce-burn-target" data-drop="burn" role="button" tabindex="0" aria-label="The cooled burn"></span>' : ""}
    </div>
    ${p.wrist === "off" ? `<img class="bh-band-off" src="${asset("burn-wristband.png")}" alt="Wristband on the counter">` : ""}
    ${p.step === 3 && p.water ? `<div class="bh-timer"><span>Simulated time</span><strong>${Math.min(10, Math.round(pct * 10))} min</strong><progress max="${BURN_COOL_SECONDS}" value="${p.cooled}"></progress></div>` : ""}
    ${p.step === 5 ? `<img class="ce-field-npc" src="${portraitSrc("bennett", "concerned")}" alt="Ms. Bennett">` : ""}
  </div>`;
}

function burnPanel(run) {
  const p = run.p;
  if (p.event !== null) return eventPanel(BURN_EVENTS[p.event]);
  if (p.step === 0) {
    return `${eventPanel({ who: "jamie", mood: "worried", text: "What do I do?", options: [
      { label: "Go get Ms. Bennett." }, { label: "Get more ice." }, { label: "Film it for the class chat." }] }).replaceAll('data-ce="event-', 'data-ce="send-')}`;
  }
  if (p.step === 1) {
    return `<h2>Set the water temperature</h2><p>Click the faucet handle, then slide to a temperature. Aim for the marked range.</p>
      ${p.dialOpen ? `<div class="bh-dial ce-temp-dial"><label for="ce-temp">Water: <output id="ce-temp-label">${BURN_TEMPS[p.temp]}</output></label>
        <div class="ce-temp-wrap"><span class="ce-temp-aim" aria-hidden="true">Aim here</span>
        <input id="ce-temp" class="ce-temp" type="range" min="0" max="6" step="1" value="${p.temp}" aria-valuetext="${BURN_TEMPS[p.temp]}"></div>
        <div class="ce-temp-scale" aria-hidden="true"><span>Icy</span><span>Hot</span></div>
        ${ceButton("confirm-temp", "Use this temperature")}</div>` : ""}`;
  }
  if (p.step === 2) return `<h2>Move Maya's arm under the stream</h2><p>Drag her arm until the red patch is right under the faucet. Or select the arm, then select the stream.</p>`;
  if (p.step === 3 && !p.water) return `<h2>Turn on the water</h2><p>Press and hold the faucet handle until the ring fills (or hold Space with the handle focused).</p>`;
  if (p.step === 3 && !p.coolDone) {
    const pct = p.cooled / BURN_COOL_SECONDS;
    if (p.wrist === "check") return `<h2>Check the wristband</h2><div class="bh-inspect"><p>You slide a finger under the band. There's a gap and it moves freely. <strong>It isn't stuck to the skin.</strong></p>
      <p>Unclip it and slide it off. Keep the burn under the water.</p>${ceButton("unclip", "Unclip it")}</div>`;
    if (p.wrist === "on" && pct >= 0.25) return `<h2>Check the wristband</h2>${sideSay("maya", "worried", "My wristband's getting tight.")}<p>Burned skin can swell. Click the band to check it's not stuck before you take it off.</p>`;
    return `<h2>Keep cooling</h2><p>Keep the burn under the stream. Watch the steam stop and the redness fade.</p>`;
  }
  if (p.step === 3) return `<h2>Cooling done</h2><p class="bh-protip"><strong>Real-life tip</strong> In real first aid, keep the burn under cool running water for 5–20 minutes, until it has cooled and the pain eases. That's longer than it feels!</p>${ceButton("to-cover", "Next: cover the burn")}`;
  if (p.step === 4) return `<h2>Cover the burn loosely</h2><p>Drag one item onto the burn. Or select it, then select the burn.</p>`;
  return `<div class="bh-event"><div class="ce-event-head">${faceHtml("bennett", "proud")}<p class="scenario-speaker">Ms. Bennett</p></div>
    <p class="scenario-spoken">“Good call on the water. What happened?”</p>
    <div class="scenario-actions ce-stack">${BURN_REPORTS.map((r, i) => ceButton("report-" + i, escapeHtml(r.text), "secondary")).join("")}</div></div>`;
}

function burnAction(run, action) {
  const p = run.p;
  switch (true) {
    case action.startsWith("send-"): {
      const i = Number(action.at(-1));
      if (i === 0) { p.step = 1; caseNote(run, "“On it!” He runs to get Ms. Bennett.", "good", "Jamie"); }
      else if (i === 1) caseNote(run, "“No more ice!” Getting an adult helps more.", "info", "Maya");
      else caseNote(run, "Maya glares at Jamie. Getting an adult helps more than a video.", "info", "Maya");
      return;
    }
    case action === "handle":
      if (p.step !== 1) return false;
      p.dialOpen = true; run.notice = null; return;
    case action === "confirm-temp": {
      const t = p.temp;
      if (t === 2 || t === 3) { p.step = 2; p.dialOpen = false; caseNote(run, "Cool, not cold. Right for a burn.", "good"); }
      else if (t >= 5) caseWarn(run, "hot", BURN_TEMP_TIPS[t], "The water was set to warm or hot again after a warning.", "Cool, not cold and not warm. Use the marked range on the dial.");
      else if (t === 0) caseWarn(run, "icy", BURN_TEMP_TIPS[0]);
      else caseNote(run, BURN_TEMP_TIPS[t]);
      return;
    }
    case action === "wristband":
      if (p.step !== 3 || !p.water || p.wrist !== "on") return false;
      if (p.cooled / BURN_COOL_SECONDS < 0.25) { caseNote(run, "Good instinct. Get the cooling going for a moment first."); return; }
      p.wrist = "check"; return;
    case action === "unclip":
      p.wrist = "off"; caseNote(run, "Wristband off, and the burn never left the water.", "good"); return;
    case action.startsWith("event-"): {
      const i = p.event;
      p.eventsDone.push(i);
      p.event = null;
      resolveEvent(run, BURN_EVENTS[i], Number(action.at(-1)), () => {
        p.painBonus = Math.min(3, p.painBonus + 1);
        if (i === 0) p.warm = Math.min(0.5, p.warm + 0.35);
      });
      return;
    }
    case action === "to-cover": p.step = 4; p.water = false; run.notice = null; return;
    case action.startsWith("report-"): {
      const report = BURN_REPORTS[Number(action.at(-1))];
      if (!report.correct) { p.reportMiss += 1; caseNote(run, report.tip); return; }
      completeCase(run); return;
    }
    default: return false;
  }
}

function burnDrop(run, id, target) {
  const p = run.p;
  if (id === "arm" && target === "stream" && p.step === 2) { p.armX = BURN_SNAP; burnPlaceArm(run); return; }
  const cover = BURN_COVERS.find((c) => c.id === id);
  if (cover && p.step === 4) {
    if (target !== "burn") return caseNote(run, "Drop it right on the burn.");
    if (!cover.correct) return caseWarn(run, "cover-" + id, cover.tip);
    p.covered = true;
    p.step = 5;
    caseNote(run, "Covered loosely. Ms. Bennett just walked in with Jamie.", "good");
    return;
  }
  if (id === "arm") caseNote(run, "Select Maya's forearm, then the stream.");
}

function burnPlaceArm(run) {
  const p = run.p;
  const spotX = p.armX + BURN_ARM_W * BURN_SPOT.x / 100;
  if (Math.abs(spotX - BURN_STREAM_X) < 5) {
    p.armX = BURN_SNAP; p.placed = true; p.step = 3;
    caseNote(run, "The red patch is right under the faucet. Now turn on the water.", "good");
  } else if (spotX > BURN_STREAM_X) caseNote(run, "The stream would miss the burn. Slide the arm back a little.");
  else caseNote(run, "Line the red patch up under the faucet.");
}

/* Stand-ins for the distractor items until the visual team delivers them. */
function burnItemArt(id) {
  if (id === "dressing") return `<img src="${asset("burn-dressing.png")}" alt="">`;
  return CASE_ART["item-" + id]();
}
