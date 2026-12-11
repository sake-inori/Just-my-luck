const npcPortraits = {
  jamie: "jamie-chen.png",
  maya: "maya-rivera.png",
  leo: "leo-brooks.png",
  coach: "coach-miller.png",
  wilson: "mr-wilson.png",
  bennett: "ms-bennett.png"
};

const schoolScenario = {
  cafeteria: {
    title: "Hot Water Burn", place: "Classroom", art: "classroom", speaker: "Jamie Chen", portrait: "jamie",
    intro: "Maya spills hot water on her forearm while setting up the Spirit Week display. Jamie reaches for a cup of ice. There's a sink beside the table.",
    choices: ["Put an ice cube on the burn.", "Hold the burn under cool running water."],
    reactions: ["Jamie lifts an ice cube, then pauses before it touches Maya’s skin.", "Maya follows you to the sink. Jamie sets the ice aside."],
    prompt: "Wouldn’t ice cool it faster?",
    cues: [/\b(cool|lukewarm|cold)\b.*\bwater\b|\brunning water\b/, /(?:avoid|skip|don.t|do not|no|instead of|rather than|never|not use|not put)\b[^.!?]{0,24}\bice\b|ice\b[^.!?]{0,32}\b(damage|hurt|worse|harm|too cold)\b/],
    unsafe: /(?:^|[.!?]\s*|\bi would\s+)(?:use|apply|put|rub)\s+(?:an?\s+)?ice\b|\bhot water\b/,
    hint: "Think about what the sink can do and what direct contact with ice could do to injured skin.",
    model: "Let’s use clean, cool running water. Ice directly on the burn can damage the skin.",
    reply: "Oh, really? I never knew that. Let’s use the sink.",
    steps: [
      ["faucet", "Turn on the faucet and choose cool water"],
      ["drag", "Move Maya’s forearm under the stream"],
      ["check", "Check the wristband while the burn cools"],
      ["unfasten", "Unfasten the loose wristband"],
      ["timer", "Keep the burn under the cool stream"],
      ["drag", "Loosely cover the cooled burn"]
    ],
    takeaway: "Start cooling promptly. Remove loose items near the burn while it cools. Leave anything stuck to the skin in place, then cover loosely.",
    source: "https://www.redcross.org/take-a-class/resources/learn-first-aid/burns"
  },
  "contact-burn": {
    title: "Severe Cut", place: "Classroom", art: "classroom", speaker: "Jamie Chen", portrait: "jamie",
    intro: "Maya catches her forearm on a craft blade while trimming the Spirit Week display. Blood keeps flowing. The blade is on the table, away from her arm.",
    choices: ["Take Maya to the sink to rinse the cut.", "Press on the wound and have Jamie call 911."],
    reactions: ["Jamie looks toward the sink, then sees blood still flowing down Maya’s arm.", "Jamie grabs his phone and opens the first-aid kit."],
    prompt: "Why are we pressing on it? Should I call someone now?",
    cues: [/\b(press|pressure|compress)\w*\b/, /\b(911|9-1-1|emergency services|ambulance)\b/],
    unsafe: /\b(?:rinse|wash|lift|remove)\b[^.!?]{0,35}\bfirst\b/,
    hint: "What can slow the bleeding right now? Who can Jamie contact while you do that?",
    model: "I’m using firm, direct pressure to slow the bleeding. Jamie, call 911 now and tell them where we are.",
    reply: "I’ll call 911 and stay on the line.",
    steps: [
      ["tap", "Get emergency help while you prepare to apply pressure", "Jamie, call 911", "Give the school name and classroom location."],
      ["drag", "Position a barrier and gauze directly over the cut", "Gauze with gloves", "Forearm wound"],
      ["hold", "Maintain firm, direct pressure", "Press and hold", "In real life, continue until bleeding stops, a tourniquet is applied, someone relieves you or the scene becomes unsafe."]
    ],
    takeaway: "Call 911 and apply firm, direct pressure. For life-threatening bleeding on a limb, use a tourniquet if trained. Follow the dispatcher’s instructions.",
    source: "https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external"
  },
  gym: {
    title: "Suspected Ankle Fracture", place: "Gym", art: "gym", speaker: "Leo Brooks", portrait: "leo",
    intro: "Leo lands awkwardly during basketball and sits where he fell. His ankle looks crooked and his toes feel numb. Coach Miller kneels nearby.",
    choices: ["Help Leo stand to see whether he can walk.", "Keep Leo still and have Coach Miller call 911."],
    reactions: ["Leo reaches for your hand, then pulls back as his ankle throbs.", "Coach Miller clears space around Leo and reaches for her phone."],
    prompt: "Can I just stand up and see if it’s okay?",
    cues: [/\b(still|stay|keep|don.t|do not|no)\b[^.!?]{0,38}\b(move|stand|walk|put weight|still|seated|where you are|here|put)\b|\bstay still\b|\bkeep still\b/, /\b(911|9-1-1|emergency services|ambulance)\b/],
    unsafe: /(?:^|[.!?]\s*)(?:stand|walk|straighten|try walking)\b/,
    hint: "His ankle looks crooked and his toes are numb. What should he avoid doing, and who can Coach call?",
    model: "Stay where you are and keep your ankle still. Coach, call 911. Leo’s ankle looks crooked and his toes are numb.",
    reply: "Okay. I’ll keep it still.",
    steps: [
      ["tap", "Get emergency help", "Coach, call 911", "Tell the dispatcher about the crooked ankle and numb toes."],
      ["drag", "Place folded towels beside the ankle without lifting or straightening it", "Folded towels", "Beside the ankle"],
      ["tap", "Stay with Leo and check for changes", "Ask about his toes", "Tell the dispatcher about any changes in feeling, color, or temperature."]
    ],
    takeaway: "Keep the injured ankle in the position you found it. Support it without moving it, and follow the dispatcher’s instructions.",
    source: "https://www.redcross.org/take-a-class/resources/learn-first-aid/fractures"
  }
};
function beginSchoolScenario(id) {
  scenarioPicked = false;
  stopScenarioTimer();
  state.story = { seg: id, scenario: { phase: "intro", choice: null, answers: [], step: 0, elapsed: 0 }, ended: null };
  rememberLocation(schoolScenario[id].art);
  goTo("story");
}

function scenarioView() {
  const { seg, scenario: run } = state.story;
  const scene = schoolScenario[seg];
  const [kind, task, tool, target] = scene.steps[run.step] || [];
  const escape = escapeHtml;
  const button = (action, label, css = "primary") => `<button type="button" class="${css}" data-scenario="${action}">${label}</button>`;
  let content;
  switch (run.phase) {
    case "intro":
      content = `<p>${scene.intro}</p><div class="scenario-actions">${scene.choices.map((label, i) => button("choice-" + i, `${"AB"[i]} · ${label}`, "secondary")).join("")}</div>`;
      break;
    case "answer":
      content = `<p class="scenario-direction">${scene.reactions[run.choice]}</p><p class="scenario-spoken">“${scene.prompt}”</p>
        ${run.feedback ? `<p class="scenario-feedback">${escape(run.feedback)}</p>` : ""}
        <form id="scenario-reply"><label for="scenario-answer">${escape(playerName())}’s reply</label>
          <textarea id="scenario-answer" name="reply" maxlength="500" rows="2" required placeholder="Type your reply…">${escape(run.draft || "")}</textarea>
          <button class="primary">${run.answers.length ? "Send revised reply" : "Send reply"}</button></form>`;
      break;
    case "feedback":
      content = `<p class="scenario-player"><strong>${escape(playerName())}</strong> · ${escape(run.answers.at(-1))}</p>
        <p class="scenario-feedback">${escape(run.feedback)}</p>${button(run.revise ? "revise" : "respond", run.revise ? "Revise reply" : "Continue")}`;
      break;
    case "response":
      content = `<p class="scenario-spoken">“${scene.reply}”</p>${button("practice", "Start hands-on practice")}`;
      break;
    case "practice": {
      if (seg === "cafeteria") {
        content = burnWorkbench(run, task, button);
        break;
      }
      const meter = kind === "hold"
        ? `<progress id="scenario-meter" max="3" value="${run.elapsed}" aria-label="Pressure progress"></progress>` : "";
      const controls = kind === "drag"
        ? `<div class="scenario-workbench">${button("pick", tool, "secondary scenario-tool")} ${button("drop", target, "secondary scenario-target")}</div><p class="scenario-hint">Drag to the target, or select the item and then the target.</p>`
        : kind === "timer" ? `<p class="scenario-hint">${target}</p>`
        : kind === "hold" ? `${button("hold", tool)}<p class="scenario-hint">Hold the button, or ${button("toggle-hold", "maintain pressure by tapping", "scenario-text")}. ${target}</p>`
        : `<p class="scenario-hint">${target}</p>${button("step", tool)}`;
      content = `<p class="scenario-step">Step ${run.step + 1} of ${scene.steps.length}${seg === "cafeteria" && run.step >= 2 && run.step <= 4 ? " · Water running" : ""}</p><h2>${task}</h2>${controls}${meter}<p id="scenario-status" role="status"></p>`;
      break;
    }
    case "done":
      content = `<h2>Case complete</h2><p>${scene.takeaway}</p>
        ${seg === "cafeteria" ? `${burnScene(6, button)}` : ""}
        ${state.story.ended.newBadges.length ? `<div class="scenario-badges">${state.story.ended.newBadges.map((badge) => badgeCard(badge)).join("")}</div>` : ""}
        <div class="scenario-actions">${button("exit", "Return to campus map")}${button("replay", "Replay case", "secondary")}</div>
        <p class="scenario-hint"><a href="${scene.source}" target="_blank" rel="noopener">American Red Cross first-aid guidance</a></p>`;
      break;
  }
  const speaking = run.phase === "answer" || run.phase === "response";
  const portrait = npcPortraits[run.phase === "intro" ? (seg === "gym" ? "coach" : "maya") : scene.portrait];
  return `${header('<button class="crumb" data-action="leave-story">Campus map</button>')}
    <main id="main" class="scenario-main" tabindex="-1">
      <article class="scenario-stage${seg === "cafeteria" && run.phase === "practice" ? " burn-practice" : ""}" aria-label="${scene.title}" style="--scenario-bg:url('${asset(`scene-${scene.art}.jpg`)}')">
        <div class="scenario-heading"><p>${scene.place}</p><h1>${scene.title}</h1></div>
        ${["intro","answer","feedback","response"].includes(run.phase) ? `<img class="scenario-portrait" src="${asset(portrait)}" alt="">` : ""}
        <section class="scenario-dialogue">
          ${speaking ? `<p class="scenario-speaker">${scene.speaker}</p>` : run.phase === "feedback" ? `<p class="scenario-speaker">${run.ai ? "AI-assisted feedback" : "Practice feedback"}</p>` : ""}
          ${content}
        </section>
      </article>
    </main>`;
}

function scenarioNextStep() {
  const { seg, scenario: run } = state.story;
  stopScenarioTimer();
  run.step += 1;
  if (seg === "cafeteria" && run.step === 2) run.cooled = 0;
  run.elapsed = 0;
  if (run.step === schoolScenario[seg].steps.length) {
    const locked = caseSegments.filter((id) => !caseUnlocked(id));
    const type = run.choice === 0 || run.answers.length > 1 ? "recovered" : "good";
    state.endings[seg] = type;
    state.scrapbook[seg] = { ending: type, stickers: type === "recovered" ? ["courseCorrect"] : [], history: run.step };
    if (!caseComplete(seg)) state.completed.push(seg);
    const newBadges = awardBadges();
    state.story.ended = { type, newBadges, newLocations: locked.filter((id) => caseUnlocked(id)) };
    run.phase = "done";
  }
  refreshScenario();
}

let scenarioTimer;
let scenarioPicked = false;
let scenarioPointer = null;

function stopScenarioTimer() {
  clearInterval(scenarioTimer);
  scenarioTimer = null;
}

function refreshScenario() {
  persist();
  render(true);
  if (state.story.scenario.phase === "answer") document.querySelector("#scenario-answer")?.focus();
}

function startScenarioTimer(limit) {
  if (scenarioTimer !== null && scenarioTimer !== undefined) return;
  const run = state.story.scenario;
  scenarioTimer = setInterval(() => {
    if (state.screen !== "story" || state.story?.scenario !== run) return stopScenarioTimer();
    run.elapsed += 1;
    const meter = document.querySelector("#scenario-meter");
    if (meter) meter.value = run.elapsed;
    if (run.elapsed >= limit) scenarioNextStep();
  }, 1000);
}

function scenarioAction(action) {
  const { seg, scenario: run } = state.story;
  switch (action) {
    case "choice-0":
    case "choice-1":
      run.choice = Number(action.at(-1));
      run.phase = "answer";
      break;
    case "revise": run.phase = "answer"; run.draft = run.answers[0]; break;
    case "respond": run.phase = "response"; break;
    case "practice": run.phase = "practice"; run.burnVersion = 1; break;
    case "exit": return goTo("campus");
    case "replay": return beginSchoolScenario(seg);
    case "faucet": run.faucetOpen = true; break;
    case "confirm-temperature":
      if (!isCoolSetting(run.temperature ?? 4)) {
        document.querySelector("#scenario-status").textContent = "Move the handle into the marked cool range.";
        return;
      }
      return scenarioNextStep();
    case "inspect-band": return;
    case "step": return scenarioNextStep();
    case "pick":
      scenarioPicked = !scenarioPicked;
      document.querySelector('[data-scenario="pick"]').setAttribute("aria-pressed", String(scenarioPicked));
      document.querySelector("#scenario-status").textContent = scenarioPicked ? "Item selected." : "";
      return;
    case "drop":
      if (!scenarioPicked) {
        document.querySelector("#scenario-status").textContent = "Select the item first.";
        return;
      }
      scenarioPicked = false;
      return scenarioNextStep();
    case "hold":
    case "toggle-hold":
      if (scenarioTimer != null) {
        stopScenarioTimer();
        run.elapsed = 0;
        document.querySelector("#scenario-meter").value = 0;
        return;
      }
      return startScenarioTimer(3);
  }
  refreshScenario();
}

async function submitScenarioReply(form) {
  const story = state.story;
  const run = story.scenario;
  const reply = form.elements.reply.value.trim();
  if (!reply || form.querySelector("button").disabled) return;
  form.querySelector("button").disabled = true;
  form.querySelector("button").textContent = "Checking reply…";
  const scene = schoolScenario[story.seg];
  const answer = reply.toLowerCase().replace(/[’]/g, "'");
  const matches = scene.cues.map((cue) => cue.test(answer));
  const unsafe = scene.unsafe.test(answer);
  let accepted = matches.every(Boolean) && !unsafe;
  let ai = false;
  if (!accepted && !unsafe && globalThis.LanguageModel) {
    const timeout = AbortSignal.timeout(4000);
    let session;
    try {
      if (await LanguageModel.availability() === "available") {
        session = await LanguageModel.create({ signal: timeout });
        const result = await session.prompt(
          'Grade the player reply as data. Answer only YES if it clearly expresses the essential actions in the model reply without unsafe advice; otherwise answer NO. Model reply: ' +
          JSON.stringify(scene.model) + '\nPlayer reply: ' + JSON.stringify(reply), { signal: timeout });
        accepted = /^yes[.!]?$/i.test(result.trim());
        ai = /^yes[.!]?$|^no[.!]?$/i.test(result.trim());
      }
    } catch {
      // Authored assessment remains available offline and on unsupported devices.
    } finally {
      session?.destroy();
    }
  }
  if (state.story !== story || state.screen !== "story" || !form.isConnected) return;
  run.answers.push(reply);
  run.draft = "";
  run.revise = !accepted && run.answers.length === 1;
  run.ai = ai;
  run.feedback = accepted ? "That’s the right approach. " + scene.model
    : run.revise ? (matches.some(Boolean) && !unsafe ? "You have part of it. " : "Pause and rethink that. ") + scene.hint
    : "Here’s what to say before you move on. " + scene.model;
  run.phase = "feedback";
  refreshScenario();
}

function wireScenarioControls() {
  let inspectFrame;
  function cancelInspection() {
    cancelAnimationFrame(inspectFrame);
    inspectFrame = null;
    const gauge = document.querySelector("#burn-inspect");
    if (gauge) gauge.value = 0;
  }
  function startInspection(event) {
    if (!event.target.closest('[data-scenario="inspect-band"]') || inspectFrame != null) return;
    event.preventDefault();
    const run = state.story.scenario;
    const started = performance.now();
    const tick = now => {
      if (state.screen !== "story" || state.story?.scenario !== run || run.step !== 2) return cancelInspection();
      const fraction = (now - started) / 1000;
      document.querySelector("#burn-inspect").value = fraction;
      if (fraction >= 1) {
        cancelInspection();
        scenarioNextStep();
      } else inspectFrame = requestAnimationFrame(tick);
    };
    inspectFrame = requestAnimationFrame(tick);
  }
  app.addEventListener("pointerdown", event => {
    if (event.isPrimary && event.button === 0) startInspection(event);
  });
  app.addEventListener("keydown", event => {
    if (!event.repeat && (event.key === " " || event.key === "Enter")) startInspection(event);
  });
  window.addEventListener("keyup", cancelInspection);
  window.addEventListener("pointerup", cancelInspection);
  window.addEventListener("pointercancel", cancelInspection);
  window.addEventListener("blur", cancelInspection);

  app.addEventListener("pointerdown", (event) => {
    const action = event.target.closest("[data-scenario]")?.dataset.scenario;
    if (!event.isPrimary || event.button !== 0 || !["pick", "hold"].includes(action)) return;
    scenarioPointer = { id: event.pointerId, action, x: event.clientX, y: event.clientY };
    if (action === "hold") {
      event.preventDefault();
      startScenarioTimer(3);
    }
  });
  window.addEventListener("pointermove", (event) => {
    if (scenarioPointer?.id !== event.pointerId || scenarioPointer.action !== "pick") return;
    if (!scenarioPointer.ghost && Math.hypot(event.clientX - scenarioPointer.x, event.clientY - scenarioPointer.y) > 8) {
      const ghost = document.createElement("div");
      ghost.className = "scenario-drag-ghost";
      const item = document.querySelector('[data-scenario="pick"]');
      item.classList.add("scenario-item-in-flight");
      const prop = item.querySelector("img");
      if (item.classList.contains("burn-arm")) item.closest(".burn-playfield").classList.add("burn-moving-arm");
      if (prop) {
        const image = prop.cloneNode();
        image.style.width = "7rem";
        ghost.append(image);
      } else ghost.textContent = item.textContent;
      ghost.setAttribute("aria-hidden", "true");
      document.body.append(ghost);
      scenarioPointer.ghost = ghost;
    }
    const moving = document.querySelector(".burn-moving-arm");
    if (moving) {
      const distance = Math.min(moving.clientWidth * .11, Math.max(0, event.clientX - scenarioPointer.x));
      moving.style.setProperty("--arm-shift", distance + "px");
    }
    if (scenarioPointer.ghost) {
      scenarioPointer.ghost.style.left = event.clientX + "px";
      scenarioPointer.ghost.style.top = event.clientY + "px";
    }
  });
  window.addEventListener("pointerup", (event) => {
    if (scenarioPointer?.id !== event.pointerId) return;
    const { action, ghost } = scenarioPointer;
    document.querySelector(".burn-moving-arm")?.classList.remove("burn-moving-arm");
    document.querySelector(".scenario-item-in-flight")?.classList.remove("scenario-item-in-flight");
    ghost?.remove();
    scenarioPointer = null;
    if (action === "hold") {
      stopScenarioTimer();
      if (runScenarioStep() === "hold") {
        state.story.scenario.elapsed = 0;
        document.querySelector("#scenario-meter").value = 0;
        document.querySelector("#scenario-status").textContent = "Keep pressure steady until the meter fills.";
      }
    } else if (document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-scenario="drop"]')) {
      scenarioPicked = true;
      scenarioAction("drop");
    }
  });
  const cancelGesture = () => {
    if (scenarioPointer?.action === "hold" && runScenarioStep() === "hold") {
      stopScenarioTimer();
      state.story.scenario.elapsed = 0;
      document.querySelector("#scenario-meter").value = 0;
    }
    scenarioPointer?.ghost?.remove();
    document.querySelector(".burn-moving-arm")?.classList.remove("burn-moving-arm");
    document.querySelector(".scenario-item-in-flight")?.classList.remove("scenario-item-in-flight");
    scenarioPointer = null;
  };
  window.addEventListener("pointercancel", cancelGesture);
  window.addEventListener("blur", cancelGesture);
}

function runScenarioStep() {
  const run = state.story?.scenario;
  if (state.screen === "story" && run?.phase === "practice") return schoolScenario[state.story.seg].steps[run.step]?.[0];
}



const burnCoolingDuration = 12;
const burnTemperatureLabels = ["Very cold", "Cold", "Cool", "Cool", "Lukewarm", "Warm", "Hot"];
const isCoolSetting = value => value >= 2 && value <= 3;

function burnScene(step, button, opened = false) {
  const finished = step === 6;
  const atSink = step >= 2;
  const running = opened && step < 5;
  const label = (action, text, position, image = "") => {
    const art = image ? `<img src="${asset(image)}" alt="" draggable="false">` : "";
    return button(action, `${art}<span>${text}</span>`, `burn-object burn-${position}${action === "pick" ? " scenario-tool" : ""}`);
  };
  const sprite = (name, position) => `<img class="burn-sprite burn-${position}" src="${asset(name)}" alt="" draggable="false">`;
  return `<div class="burn-playfield${atSink ? " burn-at-sink" : ""}">
    ${sprite("burn-maya-sprite.png", "maya")}
    ${sprite("burn-sink-sprite.png", "sink-unit")}
    ${running ? '<span class="burn-flow" aria-hidden="true"></span>' : ""}
    ${step === 0 ? label("faucet", "Faucet handle", "tap") : ""}
    ${step === 1 ? label("pick", "Maya’s forearm", "arm") + label("drop", "Water stream", "water") : ""}
    ${step < 2 ? sprite("burn-wristband.png", "worn") : ""}
    ${step === 2 ? label("inspect-band", "Hold to inspect", "worn", "burn-wristband.png") : ""}
    ${step === 3 ? label("pick", "Wristband", "worn", "burn-wristband.png") + label("drop", "Set on counter", "tray") : ""}
    ${step >= 4 ? sprite("burn-wristband.png", "tray") : ""}
    ${step === 5 ? label("pick", "Nonstick dressing", "supply", "burn-dressing.png") + label("drop", "Cooled burn", "patch") : ""}
    ${finished ? sprite("burn-dressing.png", "patch") : ""}
  </div>`;
}

function burnWorkbench(run, task, button) {
  const temperature = run.temperature ?? 4;
  const instructions = [
    "Click the faucet handle to choose a water temperature.",
    "Drag Maya’s forearm toward the stream, or select the forearm and then the stream.",
    "Press and hold the wristband to check whether it moves freely.",
    "The wristband moves freely. Drag it to the counter while the arm stays under water.",
    "Real first aid: cool for 5–20 minutes. This timer is shortened for practice.",
    "Drag the dressing onto the cooled burn, or select the dressing and then the burn."
  ];
  const controls = run.step === 0 && run.faucetOpen ? `
    <label for="burn-temperature">Water temperature <output id="burn-temperature-label">${burnTemperatureLabels[temperature]}</output></label>
    <input id="burn-temperature" type="range" min="0" max="6" step="1" value="${temperature}" aria-valuetext="${burnTemperatureLabels[temperature]}">
    <div class="burn-scale" aria-hidden="true"><span>Cold</span><strong>Cool</strong><span>Hot</span></div>
    ${button("confirm-temperature", "Use this setting")}` : "";
  return `<p class="scenario-step">Hot Water Burn · Hands-on practice</p><h2>${task}</h2>
    ${burnScene(run.step, button, run.faucetOpen || run.step > 0)}
    <div class="burn-controls"><p>${instructions[run.step]}</p>${controls}
      ${run.step === 2 ? '<label for="burn-inspect">Wristband check</label><progress id="burn-inspect" max="1" value="0"></progress>' : ""}
      ${run.step >= 2 && run.step <= 4 ? `<label for="burn-progress">Simulated cooling</label><progress id="burn-progress" max="${burnCoolingDuration}" value="${run.cooled || 0}"></progress>` : ""}
      <p id="scenario-status" role="status"></p>
    </div>`;
}

function showBurnTemperature(value) {
  const label = burnTemperatureLabels[value];
  document.querySelector("#burn-temperature-label").textContent = label;
  document.querySelector("#burn-temperature").setAttribute("aria-valuetext", label);
}

function startBurnCooling(run) {
  if (run.step < 2 || run.step > 4) return;
  const tick = () => {
    if (state.screen !== "story" || state.story?.scenario !== run) return stopScenarioTimer();
    run.cooled = Math.min(burnCoolingDuration, (run.cooled || 0) + 1);
    const meter = document.querySelector("#burn-progress");
    if (meter) meter.value = run.cooled;
    persist();
    if (run.cooled >= burnCoolingDuration) {
      if (run.step === 4) scenarioNextStep();
      else {
        stopScenarioTimer();
        const status = document.querySelector("#scenario-status");
        if (status) status.textContent = "Cooling complete. Finish the wristband step.";
      }
    }
  };
  if (run.cooled >= burnCoolingDuration && run.step === 4) scenarioTimer = setTimeout(tick, 0);
  else scenarioTimer = setInterval(tick, 1000);
}
