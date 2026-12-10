/* =====================================================================
   JUST MY LUCK! v5 — content file (owner: content / story team)
   Spec: docs/GAME_DESIGN_v5.md

   Everything a player reads lives here. game.js only runs it.

   ---- How a segment works ----
   GAME.schedule lists the school day in order. Each segment is either
   kind:"case" (a first-aid event) or kind:"interlude" (story / free time).

   A segment has nodes. A node has:
     lines    : what people say when the node opens
     image    : id from CLUE_IMAGES shown beside the dialogue
     options  : actions the player can take (see below)
     advance  : { when:[flags], next:"nodeId" } moves on once all flags are set
     checkpoint:true  → "Retry from checkpoint" after a bad ending returns here
     type:"explain"   → the one sentence-builder question of the case
     type:"end"       → case ends; game.js picks good / recovered ending

   An option has:
     verb     : LOOK | ASK | USE | ACCEPT | DELEGATE | CALL | SAY | CHOOSE
                (LOOK, ASK, SAY, CHOOSE cost no beat; others cost one beat)
     label    : button text
     if       : only show when a condition holds (see "Conditions")
     once     : hide after it has been used
     reply    : lines shown after the action
     effects  : { flags, clues, memory, status, sticker, image, delegate }
     resolves : hazards this safe action fixes
     safety   : "unsafe"     → first time: warning; after a warning,
                               while the hazard is unresolved: bad ending
                "unsuitable" → reply only, never ends the case
     hazard, warning, badText, hint : used with safety:"unsafe"
     next     : node to go to after the action

   ---- Lines ----
   { who:"maya", text:"..." }   who = key in GAME.cast, "you" or "narrator"
   { who:"you", habit:1 }       avatar habit line for case 1/2/3 (index 0/1/2)
   Any line can carry if:"..." to appear only when the condition holds.

   ---- Conditions ----
   "flag:x" "!flag:x"            this run of the case
   "memory:x" "!memory:x"        remembered across the day
   "clue:x"                      seen in this run
   "ending:classroom=good"       last ending of another case
   Several conditions: if:["memory:a","!flag:b"]  (all must hold)
   ===================================================================== */

window.CAST = {
  you:        { name: null, role: "Inner voice" },          // name = player's character name
  narrator:   { name: "" },
  jamie:      { name: "Jamie", role: "Best friend" },
  maya:       { name: "Maya", role: "Classmate" },
  leo:        { name: "Leo", role: "Classmate" },
  wilson:     { name: "Mr. Wilson", role: "Teacher" },
  coach:      { name: "Coach Miller", role: "PE teacher" },
  bennett:    { name: "Ms. Bennett", role: "School nurse" },
  ortiz:      { name: "Ms. Ortiz", role: "Cafeteria staff" },
  tyler:      { name: "Tyler", role: "Senior at the next table" },
  marcus:     { name: "Marcus", role: "Teammate" },
  dispatcher: { name: "911 Dispatcher", role: "On the phone" },
  paramedic:  { name: "Paramedic", role: "EMS" },
  reflect:    { name: "Reflection Coach", role: "Preset · offline" }
};

/* Clue images. Visual team: set file to an image name in assets-0.js
   (or assets/ folder) and the placeholder is replaced automatically.
   alt must keep describing the same clue — it is what screen-reader
   users get instead of the picture. */
window.CLUE_IMAGES = {
  "IMG-C1-01": { kind: "scene", file: null, alt: "Classroom work table: craft knife beside the paper stars and banner, first-aid kit on the wall, sink in the corner, Mr. Wilson nearby." },
  "IMG-C1-02": { kind: "closeup", file: null, alt: "Back of Maya's hand: a short, shallow cut, slowly oozing a little blood, nothing stuck in it." },
  "IMG-C1-02b": { kind: "closeup", file: null, alt: "Same view after pressure: the cut has stopped bleeding." },
  "IMG-C1-02c": { kind: "closeup", file: null, alt: "Same view after rinsing and covering: a clean dressing over the cut." },
  "IMG-C1-03": { kind: "closeup", file: null, alt: "Open first-aid kit: gloves, gauze pads, dressings and a bottle of hydrogen peroxide." },
  "IMG-C1-04": { kind: "closeup", file: null, alt: "A paper towel on the craft table, covered in glitter and glue." },
  "IMG-C2-01": { kind: "scene", file: null, alt: "Cafeteria table: tipped cup, tray, a cup of ice, condiment packets at the next table, a sink by the counter." },
  "IMG-C2-02": { kind: "closeup", file: null, alt: "Your forearm: a small red patch, not on the hand, face or a joint. No blisters." },
  "IMG-C2-02b": { kind: "closeup", file: null, alt: "Same forearm after cooling: still a little pink." },
  "IMG-C2-02c": { kind: "closeup", file: null, alt: "Same forearm loosely covered with a clean non-stick dressing." },
  "IMG-C2-03": { kind: "closeup", file: null, alt: "Your sleeve and watch: the sleeve is wet but not stuck to the skin; the watch sits close to the red patch." },
  "IMG-C3-01": { kind: "scene", file: null, alt: "Half court: Leo sitting on the floor, Coach Miller across the court, Jamie, Marcus, Maya on the bleachers, the gym entrance, a first-aid bag." },
  "IMG-C3-02": { kind: "closeup", file: null, alt: "Leo's ankle: visibly crooked. Shown with restraint, no blood." },
  "IMG-C3-03": { kind: "ui", file: null, alt: "Phone screen: a call to 911 in progress, with clue cards to choose what to report." },
  "IMG-C3-04": { kind: "ui", file: null, alt: "Task board: four task cards (Get Coach Miller, Meet EMS at the entrance, Bring the kit, Give Leo space) and teammate portraits." },
  "IMG-END-C1": { kind: "photo", file: null, alt: "Notebook photo: Maya and you sticking the last paper star on the banner." },
  "IMG-END-C2": { kind: "photo", file: null, alt: "Notebook photo: lunch table, your covered forearm, Jamie offering fries." },
  "IMG-END-C3": { kind: "photo", file: null, alt: "Notebook photo: the team gathered at the gym entrance as the ambulance leaves." }
};

/* Stickers for the Spirit Week notebook (replaces badges). */
window.STICKERS = {
  askedFirst:    { label: "Asked First", text: "You asked before helping." },
  mythBuster:    { label: "Myth Buster", text: "You turned down a well-meant myth, kindly." },
  teamCaptain:   { label: "Team Captain", text: "You split the jobs so help came faster." },
  courseCorrect: { label: "Course Correct", text: "You changed course after a warning. That counts." }
};

/* One habit line per avatar per case (case 1, 2, 3), matching each bio.
   They grow from nervous to steady across the day. */
window.HABITS = [
  ["Okay. Details. I'm good at details… right?", "Of course. At least this'll be a great story later.", "Eyes on Leo. Details matter. I've got this."],
  ["I always end up helping. Fine. Let's do it right.", "Help first. Lunch can wait.", "Make a plan, like the banner. Just faster."],
  ["Headphones off. Focus. Focus.", "Breathe. Music later.", "Headphones off. I'm listening to Leo."],
  ["I know exactly where the first-aid kit is. Probably.", "Sink's by the counter. Shortcut.", "Fastest way to the entrance? I know it."],
  ["Make a list. Step one: don't panic.", "New list. Step one: get away from the cocoa.", "List's in my head. Step one: nobody moves him."],
  ["Okay. Look first.", "Look first. Even when it stings.", "Look first. Then get everyone moving."]
];

window.GAME = {
  verbs: {
    LOOK: { label: "Look", beat: false },
    ASK: { label: "Talk", beat: false },
    USE: { label: "Use / Do", beat: true },
    ACCEPT: { label: "Accept help", beat: true },
    DELEGATE: { label: "Ask a friend to…", beat: true },
    CALL: { label: "Call", beat: true },
    SAY: { label: "Say", beat: false },
    CHOOSE: { label: "Choose", beat: false }
  },

  schedule: ["homeroom", "contact-burn", "freeB", "cafeteria", "freeC", "gym", "wrap", "check"],

  schoolCases: [
    { id: "contact-burn", topic: "Contact burn", requires: [], badge: { id: "first-responder", name: "First Responder", image: "badge-first-responder.svg", motif: "flame", colors: ["#f9b95f", "#a34326"] } },
    { id: "cafeteria", topic: "Scald", requires: ["contact-burn"], badge: { id: "cool-under-pressure", name: "Cool Under Pressure", image: "badge-cool-under-pressure.svg", motif: "water", colors: ["#90e8ff", "#22648f"] } },
    { id: "gym", topic: "Suspected fracture", requires: ["contact-burn", "cafeteria"], badge: { id: "game-day-ready", name: "Game Day Ready", image: "badge-game-day-ready.svg", motif: "splint", colors: ["#8ae8d0", "#236d65"] } }
  ],
  schoolMilestone: { id: "school-day-complete", name: "School Day Complete", image: "badge-school-day-complete.svg", motif: "school", colors: ["#a78de1", "#3f2767"] },

  segments: {
    "contact-burn": {
      kind: "case", title: "The Last Paper Star", label: "Classroom", time: "10:00 AM",
      art: "classroom", mapPlace: "classroom", caseNo: 0,
      status: { label: "Maya's forearm", value: "Small red patch, stinging" },
      cast: ["maya", "wilson"], verbs: ["USE", "ASK"], start: "contact",
      nodes: {
        contact: {
          checkpoint: true,
          lines: [
            { who: "narrator", text: "While setting up the Spirit Week banner, Maya brushes her forearm against the metal stand of a hot craft tool. She pulls away. The tool is still on the table." },
            { who: "maya", text: "It stings. Can you get Mr. Wilson?" }
          ],
          options: [
            { verb: "ASK", label: "Ask Mr. Wilson to secure the hot tool and help Maya", next: "cool" },
            { verb: "USE", label: "Pick up the hot stand with bare hands", safety: "unsafe", hazard: "hot-tool",
              warning: [{ who: "wilson", text: "Leave it there and keep everyone clear. I'll make it safe." }],
              badText: "Mr. Wilson steps in to keep anyone else from getting hurt.",
              hint: "Keep clear of the heat source and get an adult." }
          ]
        },
        cool: {
          checkpoint: true,
          lines: [{ who: "wilson", text: "The tool is secured. Maya, the sink is right here." }],
          options: [
            { verb: "USE", label: "Cool the burn under clean, cool running water", resolves: ["ice"], next: "protect" },
            { verb: "USE", label: "Put ice directly on the burn", safety: "unsafe", hazard: "ice",
              warning: [{ who: "wilson", text: "Use cool running water. Direct ice can damage the skin." }],
              badText: "Mr. Wilson takes over and helps Maya cool the burn safely.",
              hint: "Use clean, cool running water instead of ice." }
          ]
        },
        protect: {
          checkpoint: true,
          lines: [{ who: "narrator", text: "Maya keeps her forearm under cool running water while Mr. Wilson gets the first-aid kit. After cooling, the small patch is still red." }],
          options: [
            { verb: "USE", label: "Cover it loosely with a clean non-stick dressing and let Mr. Wilson take her to the nurse", next: "done" },
            { verb: "USE", label: "Wrap a bandage tightly around the forearm", safety: "unsafe", hazard: "tight",
              warning: [{ who: "wilson", text: "Keep the dressing loose. The skin can swell." }],
              badText: "Mr. Wilson takes over to protect the burn and get it checked.",
              hint: "Use a loose, clean non-stick dressing after cooling." }
          ]
        },
        done: { type: "end" }
      },
      endings: {
        good: { lines: [{ who: "maya", text: "Thanks for getting help. The banner can wait." }] },
        recovered: { lines: [{ who: "wilson", text: "You changed course and got Maya the right help." }] },
        bad: { text: "Mr. Wilson helps Maya and takes her to the nurse." }
      },
      careCard: [
        "Stay clear of the hot object and ask an adult to make the area safe.",
        "Cool the burn under clean, cool running water for 5–20 minutes. Avoid using ice directly.",
        "After cooling, use a clean non-stick dressing loosely and get an adult or school nurse to assess the injury."
      ]
    },



    /* ------------------------------------------------------------ */
    homeroom: {
      kind: "interlude", title: "Another Ordinary Monday", label: "Homeroom", time: "8:40 AM", art: "classroom",
      start: "h1",
      nodes: {
        h1: {
          lines: [
            { who: "narrator", text: "Monday. Spirit Week. Homeroom smells like poster paint." },
            { who: "you", text: "Today is going to be completely normal." },
            { who: "jamie", text: "Big day! Banner this morning, lunch, then I watch Leo lose at basketball." },
            { who: "maya", text: "Banner at ten. Sharp. I made a schedule. It's color-coded." },
            { who: "leo", text: "Spirit Week champion. Calling it now." },
            { who: "you", text: "What could possibly go wrong?" }
          ],
          options: [{ verb: "CHOOSE", label: "Head to the classroom", next: "END" }]
        }
      }
    },

    /* ------------------------------------------------------------ */
    classroom: {
      kind: "case", title: "The Last Paper Star", label: "Classroom", time: "10:00 AM", art: "classroom", mapPlace: "classroom",
      caseNo: 0,
      status: { label: "Maya's hand", value: "Slowly oozing" },
      cast: ["jamie", "maya", "wilson"],
      verbs: ["LOOK", "ASK", "USE", "DELEGATE"],
      badBy: "Mr. Wilson",
      start: "c1_intro",
      nodes: {
        c1_intro: {
          checkpoint: true, image: "IMG-C1-01",
          lines: [
            { who: "you", habit: 0 },
            { who: "jamie", text: "If this banner falls again, we're calling it modern art." },
            { who: "maya", text: "Wait. I caught my hand. Could you help me for a second?" },
            { who: "narrator", text: "The craft knife is still lying open next to the paper stars." }
          ],
          options: [
            { verb: "LOOK", label: "Maya's hand", once: true, effects: { clues: ["cutMinor"], image: "IMG-C1-02" },
              reply: [{ who: "you", text: "A short, shallow cut on the back of her hand. It's slowly oozing. Nothing is stuck in it." }] },
            { verb: "LOOK", label: "The craft table", once: true, effects: { clues: ["craftMess"], image: "IMG-C1-04" },
              reply: [{ who: "you", text: "Glue, glitter, paper scraps — and the open knife. Her hand was resting right in it." }] },
            { verb: "LOOK", label: "Around the room", once: true, effects: { clues: ["kitOnWall"], image: "IMG-C1-01" },
              reply: [{ who: "you", text: "First-aid kit on the wall by the door. Sink in the corner. Mr. Wilson is at his desk." }] },
            { verb: "ASK", label: "Maya: “Is it okay if I help?”", once: true,
              effects: { flags: ["consent"], memory: ["c1_askedConsent"], sticker: "askedFirst" },
              reply: [{ who: "maya", text: "Yes, please. It's not deep, I think. It just keeps oozing." }] },
            { verb: "ASK", label: "Mr. Wilson: “Can you put the knife away? Let's pause.”", once: true,
              effects: { flags: ["hazardOff"], memory: ["c1_stoppedActivityFirst"] }, resolves: ["ignoreMaya"],
              reply: [{ who: "wilson", text: "Good call. Knife's away. Everyone, the stars can wait a minute." }] },
            { verb: "DELEGATE", label: "Jamie → get the first-aid kit from the wall", once: true, if: "!flag:kitHere",
              effects: { flags: ["kitRequested"], delegate: { who: "jamie", task: "Getting the first-aid kit", beats: 1,
                done: { flags: ["kitHere"], lines: [{ who: "jamie", text: "Got it. Gloves, gauze, bandages — the works." }] } } } },
            { verb: "USE", label: "Walk over and grab the first-aid kit yourself", once: true, if: ["!flag:kitHere", "!flag:kitRequested"],
              effects: { flags: ["kitHere"] },
              reply: [{ who: "narrator", text: "You grab the kit off the wall and bring it to the table." }] },
            { verb: "USE", label: "Keep sticking stars on the banner", safety: "unsafe", hazard: "ignoreMaya",
              warning: [{ who: "maya", text: "Um… I'm still bleeding here." }, { who: "wilson", text: "Let's pause the decorations and help Maya first." }],
              badText: "You kept decorating after Maya asked for help and Mr. Wilson asked everyone to pause.",
              hint: "When someone asks for help, stop the activity and the hazard first. The banner can wait." }
          ],
          advance: { when: ["consent", "hazardOff", "kitHere"], next: "c1_pressure" }
        },

        c1_pressure: {
          checkpoint: true, image: "IMG-C1-03",
          lines: [
            { who: "jamie", text: "Kit's open. What do you need?" },
            { who: "you", text: "Her cut is still oozing." }
          ],
          options: [
            { verb: "LOOK", label: "Inside the kit", once: true, effects: { image: "IMG-C1-03" },
              reply: [{ who: "you", text: "Gloves. Gauze pads. Dressings. A brown bottle of hydrogen peroxide." }] },
            { verb: "USE", label: "Hand wipe and gloves → clean up and put them on", once: true, effects: { flags: ["gloves"] },
              reply: [{ who: "narrator", text: "You wipe the glue off your hands and pull on gloves." }] },
            { verb: "USE", label: "Clean gauze → press on the cut", if: "!flag:gloves", safety: "unsuitable",
              reply: [{ who: "wilson", text: "Hands first — you've been handling glue and glitter all morning. Gloves are in the kit." }] },
            { verb: "USE", label: "Clean gauze → press on the cut", if: "flag:gloves", once: true, resolves: ["dirtyCover"],
              effects: { flags: ["bleedingControlled"], status: "Bleeding stopped", image: "IMG-C1-02b" },
              reply: [{ who: "narrator", text: "You press the gauze firmly on the cut. After a minute, the oozing stops." }] },
            { verb: "USE", label: "Glittery paper towel → press on the cut", if: "!flag:bleedingControlled", safety: "unsafe", hazard: "dirtyCover",
              warning: [{ who: "wilson", text: "That towel is covered in glitter and glue. Use something clean from the kit." }],
              badText: "After Mr. Wilson's warning, you still pressed a dirty, glittery towel onto the cut.",
              hint: "Use something clean on a wound — clean gauze from the kit, not whatever is closest." },
            { verb: "USE", label: "Hydrogen peroxide → pour it on now", safety: "unsuitable", once: true,
              reply: [{ who: "maya", text: "Ow! That stings." }, { who: "wilson", text: "It's still oozing — let's stop that first. And plain water works for cleaning later." }] }
          ],
          advance: { when: ["bleedingControlled"], next: "c1_explain" }
        },

        c1_explain: {
          type: "explain", image: "IMG-C1-02b",
          asker: "maya", question: "It's stopped. Do I still need to clean it?",
          actions: [
            { id: "rinse", label: "rinse it with clean running water" },
            { id: "cover", label: "cover it right away" },
            { id: "peroxide", label: "pour peroxide on it" },
            { id: "leave", label: "leave it alone" }
          ],
          clues: [
            { id: "noBlood", label: "the bleeding has stopped", always: true },
            { id: "craftMess", label: "her hand was on a gluey, glittery table" },
            { id: "cutMinor", label: "it's a short, shallow cut" }
          ],
          responses: [
            { action: "rinse", clue: "craftMess", who: "maya", text: "Okay. Clean first, then cover. Jamie, could you pass the dressing?" },
            { action: "rinse", clue: "cutMinor", who: "maya", text: "Right — small cut, but still dirty. Clean, then cover." },
            { action: "rinse", clue: "noBlood", coach: "Stopping bleeding and removing dirt do different jobs. What could still be on the skin or in the cut?" },
            { action: "cover", coach: "Covering keeps new dirt out. What might already be in the cut?" },
            { action: "peroxide", coach: "Stinging doesn't mean it's cleaner. What could rinse the cut without irritating it?" },
            { action: "leave", coach: "Stopping bleeding and removing dirt do different jobs. What could still be on the skin or in the cut?" }
          ],
          principle: "Stopping the bleeding and cleaning the cut are different jobs. Once the bleeding is controlled, rinse with clean running water, then cover it.",
          next: "c1_clean"
        },

        c1_clean: {
          image: "IMG-C1-01",
          lines: [{ who: "jamie", text: "My mom uses peroxide. It bubbles, so it's working!" }],
          options: [
            { verb: "ASK", label: "Jamie: “Plain water works better — peroxide can irritate it.”", once: true,
              effects: { memory: ["c1_declinedPeroxide"], sticker: "mythBuster" },
              reply: [{ who: "jamie", text: "Huh. The bubbles have been lying to me this whole time." }] },
            { verb: "USE", label: "Sink → rinse the cut under clean running water", once: true,
              effects: { flags: ["rinsed"], status: "Stopped · rinsed" },
              reply: [{ who: "narrator", text: "Cool water runs over the cut. Maya washes around it with soap." }] },
            { verb: "USE", label: "Peroxide → pour it into the cut", safety: "unsuitable", once: true,
              reply: [{ who: "maya", text: "Ow, ow. That really stings." }, { who: "wilson", text: "Stinging doesn't mean it's working. Let's just use the sink." }] },
            { verb: "USE", label: "Bandage → cover it right away", if: "!flag:rinsed", safety: "unsuitable",
              reply: [{ who: "maya", text: "Shouldn't we wash the glitter off first?" }] }
          ],
          advance: { when: ["rinsed"], next: "c1_cover" }
        },

        c1_cover: {
          checkpoint: true, image: "IMG-C1-02b",
          lines: [{ who: "maya", text: "Clean. Now what?" }],
          options: [
            { verb: "ASK", label: "Maya: “Change it if it gets wet or dirty, and see the nurse if it gets red or sore.”", once: true,
              effects: { flags: ["followUp"] },
              reply: [{ who: "maya", text: "Got it. Ms. Bennett will love that I have a plan." }] },
            { verb: "USE", label: "Clean dressing → cover the cut", resolves: ["dirtyCover"],
              effects: { flags: ["covered"], status: "Cleaned and covered", image: "IMG-C1-02c" },
              reply: [{ who: "maya", text: "Perfect. Thank you." }], next: "c1_end" },
            { verb: "USE", label: "Glittery paper towel → wrap it around her hand", safety: "unsafe", hazard: "dirtyCover",
              warning: [{ who: "wilson", text: "Not the glitter towel. Use a clean dressing from the kit." }],
              badText: "After Mr. Wilson's warning, you still covered the clean cut with a dirty towel.",
              hint: "A clean wound needs a clean dressing — the kit has one." }
          ]
        },

        c1_end: { type: "end" }
      },
      endings: {
        good: { image: "IMG-END-C1", lines: [
          { who: "maya", text: "Last star. Want to do the honors?" },
          { who: "narrator", text: "You stick the last paper star on the banner. Jamie calls it “museum quality.”" }] },
        recovered: { image: "IMG-END-C1", lines: [
          { who: "wilson", text: "Nice save. You switched to the right supplies as soon as you saw the problem." },
          { who: "maya", text: "Last star's yours." }] },
        bad: { text: "Mr. Wilson takes over Maya's care and ends the decorating for now." }
      },
      careCard: [
        "Stop the hazard and ask before helping.",
        "Clean your hands; use gloves when helping another person.",
        "Press clean gauze on a cut that is still bleeding.",
        "Once it stops, rinse with clean running water and wash around it with soap.",
        "Cover with a clean dressing. Change it if it gets wet or dirty and watch for infection.",
        "A deep, gaping cut, bleeding that won't stop or something stuck in it needs medical help. Ask a clinician about tetanus based on the wound and vaccination history."
      ]
    },

    /* ------------------------------------------------------------ */
    freeB: {
      kind: "interlude", title: "Between Bells", label: "Hallway", time: "11:30 AM", art: "stairs",
      start: "b1",
      nodes: {
        b1: {
          lines: [
            { who: "narrator", text: "11:30. A few minutes before lunch." },
            { who: "you", if: "ending:classroom=good", text: "That went… actually okay?" },
            { who: "you", if: "!ending:classroom=good", text: "Well. That was not the morning I planned." }
          ],
          options: [
            { verb: "CHOOSE", label: "Visit Maya at the nurse's office", effects: { memory: ["free_maya"] }, next: "b_maya" },
            { verb: "CHOOSE", label: "Help Mr. Wilson tidy the classroom", effects: { memory: ["free_wilson"] }, next: "b_wilson" },
            { verb: "CHOOSE", label: "Hit the vending machine with Jamie", effects: { memory: ["free_jamie"] }, next: "b_jamie" }
          ]
        },
        b_maya: { continueTo: "END", lines: [
          { who: "maya", if: "memory:c1_askedConsent", text: "Ms. Bennett said whoever helped did a neat job. Also that you asked first. She liked that." },
          { who: "maya", if: "!memory:c1_askedConsent", text: "Ms. Bennett checked it. It's fine. Thanks for not leaving." },
          { who: "maya", text: "I'm still finishing the banner, though. Obviously." }] },
        b_wilson: { continueTo: "END", lines: [
          { who: "wilson", if: "memory:c1_stoppedActivityFirst", text: "You stopped everything before anyone touched that knife. That's the right instinct." },
          { who: "wilson", text: "The knife lives in this drawer now. Permanently." }] },
        b_jamie: { continueTo: "END", lines: [
          { who: "jamie", if: "memory:c1_declinedPeroxide", text: "Still thinking about the peroxide bubbles. My whole childhood was a lie." },
          { who: "jamie", text: "If this machine eats my dollar again, that's emergency number two today." }] }
      }
    },

    /* ------------------------------------------------------------ */
    cafeteria: {
      kind: "case", title: "Not on the Lunch Menu", label: "Cafeteria", time: "12:00 PM", art: "cafeteria", mapPlace: "cafeteria",
      caseNo: 1,
      status: { label: "Your forearm", value: "Hot, red and stinging" },
      cast: ["jamie", "tyler", "ortiz", "bennett"],
      verbs: ["LOOK", "ASK", "USE", "ACCEPT", "DELEGATE"],
      badBy: "Ms. Ortiz from the cafeteria staff",
      start: "c2_intro",
      nodes: {
        c2_intro: {
          checkpoint: true, image: "IMG-C2-01",
          lines: [
            { who: "jamie", text: "Let’s get through lunch without getting sent to the nurse." },
            { who: "you", habit: 1 },
            { who: "narrator", text: "Your hot cocoa tips over. It splashes across your forearm." },
            { who: "you", text: "Of course this would happen to me." }
          ],
          options: [
            { verb: "LOOK", label: "Your forearm", once: true, effects: { clues: ["smallBurn"], image: "IMG-C2-02" },
              reply: [{ who: "you", text: "A small red patch. Not on my hand, face or a joint. No blisters." }] },
            { verb: "LOOK", label: "The cup", once: true,
              reply: [{ who: "you", text: "It's still rolling toward me, dripping hot cocoa." }] },
            { verb: "USE", label: "Set the cup down and step away from the spill", once: true, resolves: ["noHeatStop"],
              effects: { flags: ["awayFromHeat"] },
              reply: [{ who: "jamie", text: "Good. Okay. What now?" }] },
            { verb: "USE", label: "Stay put and keep eating — it'll be fine", safety: "unsafe", hazard: "noHeatStop",
              warning: [{ who: "jamie", text: "Hey, the cocoa's still dripping on you. Move away from it first." }],
              badText: "You stayed in the spill and kept eating after Jamie asked you to move.",
              hint: "Stop contact with the heat first: move away from the hot liquid." }
          ],
          advance: { when: ["awayFromHeat"], next: "c2_choose" }
        },

        c2_choose: {
          checkpoint: true, image: "IMG-C2-01",
          lines: [
            { who: "jamie", text: "There's a sink by the counter. Want me to get someone?" },
            { who: "tyler", text: "Ice! Or mustard. Trust me, my grandma swears by it." }
          ],
          options: [
            { verb: "ACCEPT", label: "Jamie: “Yes — please get a staff member.”", once: true, if: "!flag:helpAnswered",
              effects: { flags: ["helpAnswered"], memory: ["c2_acceptedHelp"],
                delegate: { who: "jamie", task: "Getting cafeteria staff", beats: 2,
                  done: { flags: ["staffHere"], lines: [{ who: "ortiz", text: "I'm here. Keep it under the water — I'm grabbing the kit." }] } } },
              reply: [{ who: "jamie", text: "On it." }] },
            { verb: "ACCEPT", label: "Jamie: “I'm fine, I've got it.”", once: true, if: "!flag:helpAnswered",
              effects: { flags: ["helpAnswered"] },
              reply: [{ who: "jamie", text: "Okay… I'm staying right here, though." }] },
            { verb: "ASK", label: "Tyler: “Thanks, but I'll use cool water.”", once: true,
              effects: { memory: ["c2_declinedMustard"], sticker: "mythBuster" },
              reply: [{ who: "tyler", text: "Huh. Fair. Grandma's been wrong before." }] },
            { verb: "USE", label: "Ice cup → hold ice on the burn", safety: "unsuitable",
              reply: [{ who: "narrator", text: "Jamie slides the ice cup back onto the tray." }, { who: "jamie", text: "We have running water right here. Let's use the sink." }] },
            { verb: "USE", label: "Mustard packet → spread it on", safety: "unsuitable",
              reply: [{ who: "jamie", text: "Mustard is a hot dog thing, not a burn thing. The sink's right there." }] },
            { verb: "USE", label: "Sink → hold it under cool running water", once: true,
              effects: { flags: ["cooling"], status: "Cooling under running water" },
              reply: [{ who: "narrator", text: "Cool water runs over your arm. It helps right away." }], next: "c2_cooling" }
          ]
        },

        c2_cooling: {
          image: "IMG-C2-02",
          lines: [{ who: "you", text: "Okay. That's better already." }],
          options: [
            { verb: "LOOK", label: "Your forearm", once: true, effects: { clues: ["stillRed"] },
              reply: [{ who: "you", text: "Still red. Still warm when I lift it out." }] },
            { verb: "USE", label: "Keep it under the water", once: true, resolves: ["shortCool"],
              effects: { flags: ["cooledFully"], memory: ["c2_cooledFully"], status: "Cooled · still a little pink", image: "IMG-C2-02b", clues: ["stillRed"] },
              reply: [{ who: "narrator", text: "A few minutes later…" }], next: "c2_explain" },
            { verb: "USE", label: "Pull it out after a few seconds — it feels better", safety: "unsafe", hazard: "shortCool",
              warning: [{ who: "jamie", text: "It's been like five seconds. Keep it under — the heat's still in there." }],
              badText: "After Jamie's warning, you still stopped cooling after a few seconds.",
              hint: "Feeling better comes fast. Keep cooling under running water for several minutes." }
          ]
        },

        c2_explain: {
          type: "explain", image: "IMG-C2-02b",
          asker: "jamie", question: "Why keep cooling if it already feels a little better?",
          actions: [
            { id: "keep", label: "keep it under cool running water" },
            { id: "stop", label: "stop once it feels better" },
            { id: "ice", label: "switch to ice" },
            { id: "cream", label: "put cream on it" }
          ],
          clues: [
            { id: "feelsBetter", label: "it already feels better", always: true },
            { id: "stillRed", label: "the skin is still red and warm" },
            { id: "smallBurn", label: "it's a small patch away from joints" }
          ],
          responses: [
            { action: "keep", clue: "stillRed", who: "jamie", text: "So feeling better isn't the same as cooled down. Got it." },
            { action: "keep", clue: "feelsBetter", coach: "Feeling a little better comes quickly. What does the skin itself still show?" },
            { action: "keep", clue: "smallBurn", coach: "Size and location tell you how serious it is. What tells you whether it has finished cooling?" },
            { action: "stop", coach: "What would still be happening in the skin if you stopped now?" },
            { action: "ice", coach: "Ice is colder, but could it hurt the skin? Which option cools without that risk?" },
            { action: "cream", coach: "What needs to happen to the heat before you think about any product?" }
          ],
          principle: "Cool a burn under clean, cool running water for 5–20 minutes. It feels better before the skin has finished cooling. Don't put ice directly on it.",
          next: "c2_sleeve"
        },

        c2_sleeve: {
          image: "IMG-C2-03",
          lines: [{ who: "you", text: "My sleeve is soaked." }],
          options: [
            { verb: "LOOK", label: "Sleeve and watch", once: true, effects: { clues: ["sleeveLoose"], image: "IMG-C2-03" },
              reply: [{ who: "you", text: "Wet, but not stuck to the skin. My watch is right next to the red patch." }] },
            { verb: "USE", label: "Gently roll up the sleeve and take off your watch", once: true,
              effects: { flags: ["clothingOff"] },
              reply: [{ who: "narrator", text: "Easy. Nothing was stuck." }], next: "c2_protect" }
          ]
        },

        c2_protect: {
          checkpoint: true, image: "IMG-C1-03",
          lines: [
            { who: "ortiz", if: "!flag:staffHere", text: "Hi — I saw the spill. I'm Ms. Ortiz. I brought the kit." },
            { who: "ortiz", text: "I called Ms. Bennett, too. She's on her way." }
          ],
          options: [
            { verb: "USE", label: "Clean non-stick dressing → cover it loosely", once: true, resolves: ["tightWrap"],
              effects: { flags: ["covered"], status: "Cooled and loosely covered", image: "IMG-C2-02c" },
              reply: [{ who: "ortiz", text: "Nice and loose. Perfect." }] },
            { verb: "USE", label: "Elastic bandage → wrap it tight", if: "!flag:covered", safety: "unsafe", hazard: "tightWrap",
              warning: [{ who: "ortiz", text: "Not tight — the skin may swell. Something loose and non-stick." }],
              badText: "After Ms. Ortiz's warning, you still wrapped the burn tightly.",
              hint: "Protect a burn loosely with a clean non-stick dressing." },
            { verb: "USE", label: "Burn cream from your bag → rub it on", safety: "unsuitable", once: true,
              reply: [{ who: "ortiz", text: "Let's hold off on creams and let the nurse take a look first." }] },
            { verb: "ACCEPT", label: "Ms. Bennett: “Yes, please take a look.”", if: "flag:covered", once: true,
              effects: { flags: ["nurseCheck"] },
              reply: [{ who: "bennett", text: "Nicely cooled. Small, no blisters, not on a joint. Come see me after lunch and I'll check again." }],
              next: "c2_end" }
          ]
        },

        c2_end: { type: "end" }
      },
      endings: {
        good: { image: "IMG-END-C2", lines: [
          { who: "jamie", text: "You still have half a sandwich. Want my fries as a get-well present?" }] },
        recovered: { image: "IMG-END-C2", lines: [
          { who: "jamie", text: "Glad you switched. That was a lot of cocoa." },
          { who: "jamie", text: "Fries? Fries." }] },
        bad: { text: "Ms. Ortiz takes over your burn care and walks you to the nurse." }
      },
      careCard: [
        "Stop contact with the heat and move away from the spill.",
        "Cool the area under clean, cool running water for 5–20 minutes. Keep the rest of your body warm.",
        "Gently remove loose clothing and jewelry near the burn. Leave anything stuck to the skin.",
        "After cooling, cover loosely with a clean non-stick dressing.",
        "Don't put ice directly on a burn or pop blisters on purpose.",
        "Get medical help for a large, deep or uncertain burn, or one on the face or another sensitive area. Call 911 for a serious emergency."
      ]
    },

    /* ------------------------------------------------------------ */
    freeC: {
      kind: "interlude", title: "Before the Game", label: "Nurse's office hallway", time: "1:30 PM", art: "field",
      start: "c1",
      nodes: {
        c1: {
          lines: [{ who: "narrator", text: "1:30. Gym is next." }],
          options: [
            { verb: "CHOOSE", label: "Stop by Ms. Bennett so she can check your arm", effects: { memory: ["free_bennett"] }, next: "c_bennett" },
            { verb: "CHOOSE", label: "Warm up with Leo", effects: { memory: ["free_leo"] }, next: "c_leo" },
            { verb: "CHOOSE", label: "Finish the banner with Jamie and Maya", effects: { memory: ["free_banner"] }, next: "c_banner" }
          ]
        },
        c_bennett: { continueTo: "END", lines: [
          { who: "bennett", text: "Still pink, no blisters. You cooled it well." },
          { who: "bennett", text: "Two of my students today, and both times someone stopped and helped. Ordinary people make the biggest difference." }] },
        c_leo: { continueTo: "END", lines: [
          { who: "leo", text: "Watch this form. Flawless." },
          { who: "leo", text: "If I win, you have to call me “Champ” all week." }] },
        c_banner: { continueTo: "END", lines: [
          { who: "maya", text: "It's going up in the gym. You're officially on the decoration committee." },
          { who: "jamie", text: "Modern art, finally recognized." }] }
      }
    },

    /* ------------------------------------------------------------ */
    gym: {
      kind: "case", title: "One More Point", label: "Gym", time: "2:00 PM", art: "gym", mapPlace: "gym",
      caseNo: 2,
      status: { label: "Leo's ankle", value: "Painful · not moved" },
      cast: ["leo", "jamie", "maya", "marcus", "coach"],
      verbs: ["LOOK", "ASK", "USE", "DELEGATE", "CALL"],
      badBy: "Coach Miller",
      start: "c3_intro",
      triggers: [
        { atBeat: 3, id: "numbToes",
          lines: [{ who: "leo", text: "My toes… they feel numb." }, { who: "narrator", text: "His ankle looks crooked." }],
          effects: { flags: ["redFlags"], clues: ["numbToes", "deformity"], status: "Crooked · toes numb", image: "IMG-C3-02" } }
      ],
      start_note: "numbToes also fires on entering c3_check, so no one can miss it.",
      nodes: {
        c3_intro: {
          checkpoint: true, image: "IMG-C3-01",
          lines: [
            { who: "narrator", if: "memory:free_banner", text: "The Spirit Week banner hangs over the bleachers. Maya waves from under it." },
            { who: "leo", text: "One more point. Then you can all pretend you were close." },
            { who: "narrator", text: "Leo goes up for the rebound, lands on someone's foot and goes down hard." },
            { who: "leo", text: "Wait. Don't pull me up." },
            { who: "marcus", text: "Walk it off, man! Just stand up." },
            { who: "you", habit: 2 }
          ],
          options: [
            { verb: "ASK", label: "Everyone: “Stop the game!”", once: true, effects: { flags: ["gameStopped"] },
              reply: [{ who: "narrator", text: "The squeaking stops. Everyone turns." }] },
            { verb: "ASK", label: "Leo: “Where does it hurt? I'll stay with you.”", once: true,
              effects: { flags: ["askedLeo"], clues: ["pain"] },
              reply: [{ who: "leo", text: "My ankle. It really hurts. Yeah… stay." }] },
            { verb: "LOOK", label: "Leo's ankle", once: true, effects: { clues: ["swelling"] },
              reply: [{ who: "you", text: "Swollen already. I'm not touching it." }] },
            { verb: "ASK", label: "Marcus: “Let's not move him — he said not to.”", once: true,
              effects: { memory: ["c3_declinedWalkItOff"], sticker: "mythBuster" },
              reply: [{ who: "marcus", text: "Okay, okay. My bad." }] },
            { verb: "USE", label: "Pull Leo up by the arm", safety: "unsafe", hazard: "moveLeo",
              warning: [{ who: "leo", text: "No — don't! Please don't pull me up." }],
              badText: "After Leo asked you not to, you still tried to move him.",
              hint: "Help can come to Leo. Keep the ankle still and bring adults and 911 to him." }
          ],
          advance: { when: ["gameStopped", "askedLeo"], next: "c3_board" }
        },

        c3_board: {
          checkpoint: true, image: "IMG-C3-04",
          lines: [
            { who: "narrator", text: "Coach Miller is across the gym with the other class. Everyone is looking at you." },
            { who: "jamie", text: "Tell us what to do." }
          ],
          options: [
            { verb: "DELEGATE", label: "Jamie → get Coach Miller", once: true,
              effects: { delegate: { who: "jamie", task: "Getting Coach Miller", beats: 1,
                done: { flags: ["coachHere"], lines: [{ who: "coach", text: "I'm here. Nobody move him." }] } } } },
            { verb: "DELEGATE", label: "Maya → wait at the gym entrance for EMS", once: true,
              effects: { flags: ["entranceCovered"], delegate: { who: "maya", task: "Waiting at the entrance", beats: 1,
                done: { lines: [{ who: "maya", text: "I'm at the doors. I'll wave them in." }] } } } },
            { verb: "DELEGATE", label: "Marcus → bring the first-aid bag", once: true,
              effects: { delegate: { who: "marcus", task: "Bringing the first-aid bag", beats: 1,
                done: { flags: ["bagHere"], lines: [{ who: "marcus", text: "Got the bag." }] } } } },
            { verb: "DELEGATE", label: "Marcus → move everyone back to give Leo space", once: true,
              effects: { delegate: { who: "marcus", task: "Clearing space", beats: 1,
                done: { lines: [{ who: "marcus", text: "Okay, everybody back up. Give him room." }] } } } },
            { verb: "USE", label: "Stay with Leo", once: true, resolves: ["leftAlone"],
              effects: { flags: ["stayed"], memory: ["c3_stayedWithLeo"] },
              reply: [{ who: "narrator", text: "You kneel next to Leo, careful not to touch the ankle." }] },
            { verb: "ASK", label: "Leo: “Help's coming. Try to keep still.”", once: true, effects: { flags: ["reassured"] },
              reply: [{ who: "leo", text: "Okay. Okay. Still. I can do still." }] },
            { verb: "USE", label: "Everyone go find help — including me", if: "!flag:stayed", safety: "unsafe", hazard: "leftAlone",
              warning: [{ who: "leo", text: "Wait — you're all leaving me here?" }],
              badText: "After Leo asked, everyone still left him alone on the floor.",
              hint: "Send others for help, and keep someone with the injured person." },
            { verb: "USE", label: "Rotate his ankle to see if it's broken", safety: "unsafe", hazard: "moveLeo",
              warning: [{ who: "leo", text: "Ow — no, no. Please don't move it." }],
              badText: "After Leo asked you not to, you kept moving his injured ankle.",
              hint: "You don't need to test movement. Keep it still where it is." },
            { verb: "USE", label: "Have Leo try to walk it off", safety: "unsafe", hazard: "moveLeo",
              warning: [{ who: "leo", text: "I can't put weight on it. Please don't make me." }],
              badText: "After Leo said he couldn't, you still tried to make him walk.",
              hint: "Help can come to Leo. Don't test walking." }
          ],
          advance: { when: ["coachHere", "stayed"], next: "c3_check" }
        },

        c3_check: {
          checkpoint: true, image: "IMG-C3-02", fire: "numbToes",
          lines: [{ who: "coach", text: "Leo, talk to me. What do you feel?" }],
          options: [
            { verb: "LOOK", label: "Leo's ankle", once: true, effects: { clues: ["deformity"], image: "IMG-C3-02" },
              reply: [{ who: "you", text: "It's bent the wrong way. And he said his toes are numb." }] },
            { verb: "ASK", label: "Coach: “His toes are numb and it looks crooked. We need 911.”", once: true,
              effects: { flags: ["coachAgreed"] },
              reply: [{ who: "coach", text: "Agreed. You call. I'll stay on his other side." }] },
            { verb: "CALL", label: "Phone → call 911", next: "c3_call1" },
            { verb: "USE", label: "Help Leo walk to the nurse's office", safety: "unsafe", hazard: "moveLeo",
              warning: [{ who: "coach", text: "No walking. Help comes to him." }],
              badText: "After Coach Miller said no walking, you still tried to walk Leo to the nurse.",
              hint: "With numbness and a crooked ankle, call 911 and keep him still." },
            { verb: "USE", label: "Straighten the ankle", safety: "unsafe", hazard: "moveLeo",
              warning: [{ who: "coach", text: "Don't straighten it. Leave it exactly where it is." }],
              badText: "After Coach Miller's warning, you still tried to straighten Leo's ankle.",
              hint: "Never straighten a possible fracture. Keep it in the position you found it." },
            { verb: "USE", label: "Get ice before calling anyone", safety: "unsuitable",
              reply: [{ who: "coach", text: "Ice can wait. Those toes can't. Let's get 911 on the way." }] }
          ]
        },

        c3_call1: {
          mode: "call", image: "IMG-C3-03",
          lines: [{ who: "dispatcher", text: "911, what's the address of your emergency?" }],
          options: [
            { verb: "SAY", label: "“Morningside High School, in the gym.”", next: "c3_call2" },
            { verb: "SAY", label: "“My friend's hurt!”", reply: [{ who: "dispatcher", text: "I'll help you. First, where are you?" }] }
          ]
        },
        c3_call2: {
          mode: "call", image: "IMG-C3-03",
          lines: [{ who: "dispatcher", text: "Okay. Tell me what happened." }],
          options: [
            { verb: "SAY", label: "“He landed on someone's foot. His ankle looks crooked and his toes feel numb.”",
              effects: { memory: ["c3_factsNotDiagnosis"] }, next: "c3_call3" },
            { verb: "SAY", label: "“His ankle is definitely broken.”",
              reply: [{ who: "dispatcher", text: "Just tell me what you see." }] },
            { verb: "SAY", label: "“It's probably just a sprain.”",
              reply: [{ who: "dispatcher", text: "Let's not guess. What do you see and what is he telling you?" }] }
          ]
        },
        c3_call3: {
          mode: "call", image: "IMG-C3-03",
          lines: [{ who: "dispatcher", text: "Is he awake and breathing normally?" }],
          options: [
            { verb: "SAY", label: "“Yes. He's awake, talking and breathing normally.”",
              effects: { flags: ["called911"], status: "Crooked · toes numb · 911 on the way" },
              reply: [{ who: "dispatcher", text: "Help is on the way. Keep him still and stay with him. Have someone meet the ambulance at the entrance." }],
              next: "c3_explain" }
          ]
        },

        c3_explain: {
          type: "explain", image: "IMG-C3-02",
          asker: "coach", question: "What changed when he mentioned numb toes?",
          actions: [
            { id: "call", label: "get 911 on the way and keep him still" },
            { id: "walk", label: "walk him to the nurse" },
            { id: "ice", label: "get ice first" },
            { id: "diagnose", label: "tell everyone it's broken" }
          ],
          clues: [
            { id: "pain", label: "he's in pain", always: true },
            { id: "numbToes", label: "his toes went numb" },
            { id: "deformity", label: "his ankle looks crooked" }
          ],
          responses: [
            { action: "call", clue: "numbToes", who: "coach", text: "Exactly. Numbness is a red flag. You noticed it and got help coming without moving him." },
            { action: "call", clue: "deformity", who: "coach", text: "Right. A crooked ankle is a red flag. You got help coming without moving him." },
            { action: "call", clue: "pain", coach: "The pain was there from the start. What new detail made this more urgent?" },
            { action: "walk", coach: "How could help come to Leo instead of Leo going to help?" },
            { action: "ice", coach: "What needs to happen right away because of the numbness and the shape of the ankle?" },
            { action: "diagnose", coach: "What would you tell responders that you actually saw, without guessing the diagnosis?" }
          ],
          principle: "A crooked limb, numbness or other serious signs need urgent help — call 911. Keep the injured area still where it is. Don't straighten it or test walking.",
          next: "c3_wait"
        },

        c3_wait: {
          checkpoint: true, image: "IMG-C3-01",
          lines: [
            { who: "narrator", text: "Sirens, faint at first." },
            { who: "leo", text: "What if they have to… do something to it?" }
          ],
          options: [
            { verb: "ASK", label: "Leo: “Help is almost here. Tell me if anything feels different.”", once: true,
              effects: { flags: ["comforted"] },
              reply: [{ who: "leo", text: "Okay. Nothing's different. Just… stay." }] },
            { verb: "LOOK", label: "Leo's foot", once: true,
              reply: [{ who: "you", text: "Still crooked. His toes look the same color as before." }] },
            { verb: "USE", label: "Wrap a cold pack in a towel and rest it beside the ankle — no moving it", once: true,
              reply: [{ who: "coach", text: "Okay. Just rest it there, don't press. Help comes first." }] },
            { verb: "USE", label: "Straighten the ankle so it's ready for the paramedics", safety: "unsafe", hazard: "moveLeo",
              warning: [{ who: "coach", text: "Leave it exactly where it is. The paramedics will handle it." }],
              badText: "After Coach Miller's warning, you still tried to straighten Leo's ankle.",
              hint: "Keep the injury in the position you found it until professionals take over." }
          ],
          advance: { when: ["comforted"], next: "c3_handoff" }
        },

        c3_handoff: {
          image: "IMG-C3-01",
          lines: [
            { who: "narrator", if: "flag:entranceCovered", text: "Two paramedics follow Maya in from the entrance." },
            { who: "narrator", if: "!flag:entranceCovered", text: "Two paramedics come in, looking around for the right court." },
            { who: "paramedic", text: "Hi, Leo. Who can tell me what happened?" }
          ],
          options: [
            { verb: "SAY", label: "“He landed on a foot about ten minutes ago. His ankle looks crooked and his toes went numb. We kept it still and called 911.”",
              effects: { flags: ["handoff"] }, next: "c3_end" },
            { verb: "SAY", label: "“It's definitely broken.”",
              reply: [{ who: "paramedic", text: "We'll check. What did you see?" }] },
            { verb: "USE", label: "Help Leo stand so they can take him", safety: "unsafe", hazard: "moveLeo",
              warning: [{ who: "paramedic", text: "We've got him. Please don't move him." }],
              badText: "After the paramedic's warning, you still tried to stand Leo up.",
              hint: "Let the professionals move him. Your job now is to tell them what you saw." }
          ]
        },

        c3_end: { type: "end" }
      },
      endings: {
        good: { image: "IMG-END-C3", lines: [
          { who: "coach", text: "Great teamwork. Every job covered, and nobody moved him." },
          { who: "leo", text: "…Fine. You can pretend you were close." }] },
        recovered: { image: "IMG-END-C3", lines: [
          { who: "coach", text: "You listened and changed course. That's what counts." },
          { who: "leo", text: "Thanks for staying." }] },
        bad: { text: "Coach Miller takes over and keeps everyone back until the paramedics arrive." }
      },
      careCard: [
        "Make the scene safe and stop the activity.",
        "Ask permission and get an adult.",
        "Keep the injured area still in the position you found it. Don't straighten it or test walking.",
        "Watch breathing, comfort and sensation.",
        "A crooked limb, numbness, cold or pale toes, or other serious signs need urgent help. Call 911 as appropriate.",
        "A wrapped cold pack may be used for up to 20 minutes if tolerated, without moving the injury or delaying help. Follow the dispatcher and professionals."
      ]
    },

    /* ------------------------------------------------------------ */
    wrap: {
      kind: "interlude", title: "Monday Survived", label: "Front steps", time: "3:30 PM", art: "field",
      start: "w1",
      nodes: {
        w1: {
          continueTo: "END",
          lines: [
            { who: "narrator", text: "3:30. The final bell. The front steps are warm in the sun." },
            { who: "maya", if: "memory:free_maya", text: "Thanks for checking on me earlier. You didn't have to." },
            { who: "maya", if: "!memory:free_maya", text: "The banner survived. So did we, mostly." },
            { who: "jamie", if: "memory:c2_acceptedHelp", text: "Also, you let me help you at lunch. Growth." },
            { who: "jamie", if: "!memory:c2_acceptedHelp", text: "Next time you spill cocoa on yourself, let me help, okay?" },
            { who: "leo", if: "memory:free_leo", text: "(text) Ankle's in a splint. Still calling myself Champ." },
            { who: "leo", if: "!memory:free_leo", text: "(text) In a splint. Thanks for staying with me." },
            { who: "you", text: "This morning I almost froze. This afternoon I didn't." },
            { who: "narrator", text: "You don't have to be a hero to make a difference. You just have to know how to respond." }
          ]
        }
      }
    },

    /* ------------------------------------------------------------ */
    /* Independent check: new situations, no hints, no coach.          */
    check: {
      kind: "check", title: "Three New Situations", label: "Ms. Bennett's office", time: "3:45 PM", art: "library",
      intro: "Ms. Bennett has three quick “what if” situations. No hints this time — they're different from what happened today.",
      questions: [
        { id: "q1", text: "Another student has a deep, gaping cut that keeps bleeding even with pressure. What changes?",
          options: [
            { label: "Keep pressing and get urgent medical help; call 911 for severe bleeding that won't stop", correct: true },
            { label: "Use the same small-cut plan: rinse and cover" },
            { label: "Pull out anything you can see inside the cut" }
          ],
          feedback: "This is beyond small-cut care. Keep pressure on and escalate. Don't remove anything stuck in a wound." },
        { id: "q2", text: "A spill burns someone's face, or the burned skin looks white and feels numb. What changes?",
          options: [
            { label: "Get urgent medical help — call 911 for a serious burn — and keep cooling without delaying help", correct: true },
            { label: "Use the same small-burn plan and go back to lunch" },
            { label: "Wait to see whether a blister appears" }
          ],
          feedback: "Location and depth can make a small burn serious. Don't wait for a blister." },
        { id: "q3", text: "A player is in pain after a fall. No crooked shape, no numbness. What is still right?",
          options: [
            { label: "Stop the activity, keep it still and get an adult or medical assessment", correct: true },
            { label: "Call it a sprain and send them back in" },
            { label: "Have them walk to test it" }
          ],
          feedback: "No red flags doesn't prove it's minor. Still stop, keep it still and get it checked." }
      ]
    }
  }
};
