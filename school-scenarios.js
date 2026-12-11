const schoolScenario = {
  cafeteria: {
    title: "Hot Water Burn", place: "Classroom", art: "classroom", speaker: "Jamie Chen", portrait: "jamie",
    intro: "Jamie spills hot water on his forearm while setting up the Spirit Week display. Maya is holding a cup of ice. There's a sink beside the table.",
    choices: ["Put an ice cube on the burn.", "Hold the burn under cool running water."],
    reactions: ["Maya lifts an ice cube. Her hand stops just before it touches Jamie's skin.", "Jamie follows you to the sink. Maya sets the ice aside."],
    prompt: "Wouldn’t ice cool it faster?",
    cues: [/\b(cool|lukewarm|cold)\b.*\bwater\b|\brunning water\b/, /(?:avoid|skip|don.t|do not|no|instead of|rather than|never|not use|not put)\b[^.!?]{0,24}\bice\b|ice\b[^.!?]{0,32}\b(damage|hurt|worse|harm|too cold)\b/],
    unsafe: /(?:^|[.!?]\s*|\bi would\s+)(?:use|apply|put|rub)\s+(?:an?\s+)?ice\b|\bhot water\b/,
    hint: "Think about what the sink can do and what direct contact with ice could do to injured skin.",
    model: "Let’s use clean, cool running water. Ice directly on the burn can damage the skin.",
    reply: "Oh, really? I never knew that. Let’s use the sink.",
    steps: [
      ["tap", "Turn on the faucet", "Cool water", "Choose cool running water."],
      ["drag", "Position Jamie’s forearm", "Forearm", "Water stream"],
      ["tap", "Check the wet wristband while the burn cools", "Inspect wristband", "Check whether it’s stuck to the skin."],
      ["drag", "The wristband is loose. Keep the burn under the water.", "Wristband clasp", "Open clasp"],
      ["timer", "Keep the burn under cool running water", "", "Real first aid: cool for 5–20 minutes. The demo compresses time."],
      ["drag", "Loosely cover the cooled burn", "Nonstick dressing", "Cooled burn"]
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
  const waterOptions = seg === "cafeteria" && run.step === 0
    ? button("warm", "Warm water", "secondary") + " " : "";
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
      const meter = kind === "timer" || kind === "hold"
        ? `<progress id="scenario-meter" max="${kind === "timer" ? 8 : 3}" value="${kind === "timer" ? Math.min(8, coolingSeconds(run)) : run.elapsed}" aria-label="${kind === "timer" ? "Cooling" : "Pressure"} progress"></progress>` : "";
      const controls = kind === "drag"
        ? `<div class="scenario-workbench">${button("pick", tool, "secondary scenario-tool")} ${button("drop", target, "secondary scenario-target")}</div><p class="scenario-hint">Drag to the target, or select the item and then the target.</p>`
        : kind === "timer" ? `<p class="scenario-hint">${target}</p>`
        : kind === "hold" ? `${button("hold", tool)}<p class="scenario-hint">Hold the button, or ${button("toggle-hold", "maintain pressure by tapping", "scenario-text")}. ${target}</p>`
        : `<p class="scenario-hint">${target}</p>${waterOptions}${button("step", tool)}`;
      content = `<p class="scenario-step">Step ${run.step + 1} of ${scene.steps.length}${seg === "cafeteria" && run.step >= 2 && run.step <= 4 ? " · Water running" : ""}</p><h2>${task}</h2>${controls}${meter}<p id="scenario-status" role="status"></p>`;
      break;
    }
    case "done":
      content = `<h2>Case complete</h2><p>${scene.takeaway}</p>
        ${state.story.ended.newBadges.length ? `<div class="scenario-badges">${state.story.ended.newBadges.map((badge) => badgeCard(badge)).join("")}</div>` : ""}
        <div class="scenario-actions">${button("exit", "Return to campus map")}${button("replay", "Replay case", "secondary")}</div>
        <p class="scenario-hint"><a href="${scene.source}" target="_blank" rel="noopener">American Red Cross first-aid guidance</a></p>`;
      break;
  }
  const speaking = run.phase === "answer" || run.phase === "response";
  const portrait = run.phase === "intro" ? (seg === "gym" ? "coach" : "maya") : scene.portrait;
  return `${header('<button class="crumb" data-action="leave-story">Campus map</button>')}
    <main id="main" class="scenario-main" tabindex="-1">
      <article class="scenario-stage" aria-label="${scene.title}" style="--scenario-bg:url('assets/scene-${scene.art}.jpg')">
        <div class="scenario-heading"><p>${scene.place}</p><h1>${scene.title}</h1></div>
        ${["intro","answer","feedback","response"].includes(run.phase) ? `<div class="scenario-portrait portrait-${portrait}" aria-hidden="true"></div>` : ""}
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
  if (seg === "cafeteria" && run.step === 2) run.coolingStarted = Date.now();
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

function coolingSeconds(run) {
  return run.coolingStarted ? Math.floor((Date.now() - run.coolingStarted) / 1000) : 0;
}

function startScenarioTimer(limit) {
  if (scenarioTimer !== null && scenarioTimer !== undefined) return;
  const run = state.story.scenario;
  scenarioTimer = setInterval(() => {
    if (state.screen !== "story" || state.story?.scenario !== run) return stopScenarioTimer();
    run.elapsed = runScenarioStep() === "timer" ? coolingSeconds(run) : run.elapsed + 1;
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
    case "practice": run.phase = "practice"; break;
    case "exit": return goTo("campus");
    case "replay": return beginSchoolScenario(seg);
    case "warm":
      document.querySelector("#scenario-status").textContent = "Use the cool setting to cool the burn."; 
      return;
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
      ghost.textContent = document.querySelector('[data-scenario="pick"]').textContent;
      ghost.setAttribute("aria-hidden", "true");
      document.body.append(ghost);
      scenarioPointer.ghost = ghost;
    }
    if (scenarioPointer.ghost) {
      scenarioPointer.ghost.style.left = event.clientX + "px";
      scenarioPointer.ghost.style.top = event.clientY + "px";
    }
  });
  window.addEventListener("pointerup", (event) => {
    if (scenarioPointer?.id !== event.pointerId) return;
    const { action, ghost } = scenarioPointer;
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
    scenarioPointer = null;
  };
  window.addEventListener("pointercancel", cancelGesture);
  window.addEventListener("blur", cancelGesture);
}

function runScenarioStep() {
  const run = state.story?.scenario;
  if (state.screen === "story" && run?.phase === "practice") return schoolScenario[state.story.seg].steps[run.step]?.[0];
}
