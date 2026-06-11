const modules = [
  ["dashboard", "Oversikt"],
  ["exercises", "Øvelser"],
  ["planner", "Øktbygger"],
  ["templates", "Maler"],
  ["ai", "AI-økt"],
  ["players", "Spillere"],
  ["matches", "Kamp"],
  ["notes", "Notater"],
  ["parents", "Foreldre"],
  ["culture", "Kultur"],
  ["season", "Sesong"],
  ["development", "Stige"],
  ["coach", "Trenerhjelp"]
];

const focusOptions = [
  "Oppvarming",
  "Kast",
  "Mottak",
  "Skudd",
  "Snappe ball",
  "Forsvar",
  "Kontring",
  "Målvakt",
  "Samarbeid",
  "Lek",
  "Avslutning",
  "Teknikk",
  "Ferdigheter",
  "Miljø"
];

const skillNames = ["Kast", "Mottak", "Finter", "Forsvar", "Hurtighet", "Spilleforståelse"];

const defaultExercises = [
  {
    id: "kastchallenge",
    name: "Kastchallenge",
    description: "Par teller kontrollerte pasninger på ett minutt og prøver å slå egen rekord.",
    ageGroups: ["9-10", "11-12", "13-14"],
    players: "2 og 2",
    equipment: ["Baller"],
    durationMinutes: 8,
    focusAreas: ["Kast", "Mottak", "Samarbeid"],
    difficulty: "lett",
    mediaUrl: "",
    ownNotes: "Fin som fast måleøvelse gjennom sesongen.",
    tags: ["Kast", "Mottak", "Lek"],
    variations: "Øk avstand, bruk svak hånd, legg inn bevegelse etter pasning.",
    commonMistakes: "Spillere kaster for hardt før mottaket sitter.",
    coachTips: "Tell gode løsninger, ikke bare feil. Bytt makker etter korte runder."
  },
  {
    id: "avstandskast",
    name: "Avstandskast",
    description: "To og to starter nær hverandre. Etter fem gode kast og mottak tar begge ett steg bak.",
    ageGroups: ["9-10", "11-12", "13-14"],
    players: "2 og 2",
    equipment: ["Baller"],
    durationMinutes: 10,
    focusAreas: ["Kast", "Mottak", "Teknikk"],
    difficulty: "lett",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Kast", "Mottak", "Teknikk"],
    variations: "Kast etter sidesteg, kast med svak hånd eller legg inn konkurranse mot egen rekke.",
    commonMistakes: "Avstanden blir for stor og teknikken faller sammen.",
    coachTips: "Flytt nærmere igjen når presisjonen faller. Myke hender først, kraft senere."
  },
  {
    id: "snap-og-skyt",
    name: "Snap og skyt",
    description: "Forsvarer snapper en pasning eller returball og går direkte mot avslutning.",
    ageGroups: ["9-10", "11-12", "13-14"],
    players: "4-12",
    equipment: ["Baller", "Mål", "Kjegler"],
    durationMinutes: 10,
    focusAreas: ["Snappe ball", "Skudd", "Kontring"],
    difficulty: "middels",
    mediaUrl: "",
    ownNotes: "Brukes ofte i snapperøkter.",
    tags: ["Snappe ball", "Skudd", "Kontring"],
    variations: "Start med passiv pasning, deretter friere pasningsvalg og én forsvarer på vei hjem.",
    commonMistakes: "Spilleren snapper stående og mister fart mot mål.",
    coachTips: "Ros tidlig lesing, første steg framover og rask avslutning."
  },
  {
    id: "stuss-snap-duell",
    name: "Stuss-snap duell",
    description: "Angriper stusser gjennom en smal korridor mens forsvarer prøver å snappe uten kroppskontakt.",
    ageGroups: ["9-10", "11-12"],
    players: "2 og 2",
    equipment: ["Baller", "Kjegler"],
    durationMinutes: 9,
    focusAreas: ["Snappe ball", "Forsvar", "Fotarbeid"],
    difficulty: "lett",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Snappe ball", "Forsvar", "Lek"],
    variations: "Gjør korridoren smalere eller legg inn krav om svak hånd.",
    commonMistakes: "Forsvarer slår etter ballen uten å flytte føtter.",
    coachTips: "Forsvarer må komme på riktig side med føttene før hånden kommer."
  },
  {
    id: "underarm-etter-finte",
    name: "Underarm etter finte",
    description: "Spiller finter forbi kjegle eller passiv forsvarer og avslutter med underarmsskudd.",
    ageGroups: ["11-12", "13-14"],
    players: "5-12",
    equipment: ["Baller", "Mål", "Kjegler"],
    durationMinutes: 12,
    focusAreas: ["Skudd", "Teknikk", "Finter"],
    difficulty: "krevende",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Skudd", "Teknikk"],
    variations: "Bytt side, legg inn passiv blokk eller avslutt etter pasning fra bakspiller.",
    commonMistakes: "Skuddet blir synlig for tidlig eller kommer uten balanse.",
    coachTips: "Lav arm, rolig start og tydelig tyngdeoverføring."
  },
  {
    id: "speilforsvar",
    name: "Speilforsvar",
    description: "Angriper beveger seg sideveis i en port. Forsvarer speiler med korte steg og lav posisjon.",
    ageGroups: ["9-10", "11-12", "13-14"],
    players: "2 og 2",
    equipment: ["Kjegler"],
    durationMinutes: 8,
    focusAreas: ["Forsvar", "Fotarbeid", "Ferdigheter"],
    difficulty: "lett",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Forsvar", "Oppvarming"],
    variations: "Legg inn ball hos angriper eller signal for retningsskifte.",
    commonMistakes: "Forsvarer krysser beina og mister balanse.",
    coachTips: "Bytt roller ofte. Se etter lav posisjon og korte steg."
  },
  {
    id: "kontring-forste-bolge",
    name: "Kontring første bølge",
    description: "Keeper eller trener starter med pasning til spiller i fart som tar imot og avslutter raskt.",
    ageGroups: ["11-12", "13-14"],
    players: "6-14",
    equipment: ["Baller", "Mål"],
    durationMinutes: 12,
    focusAreas: ["Kontring", "Mottak", "Skudd"],
    difficulty: "middels",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Kontring", "Skudd", "Mottak"],
    variations: "Legg inn en hjemløpende forsvarer eller krav om pasning før skudd.",
    commonMistakes: "Mottaker stopper for å ta imot ballen.",
    coachTips: "Pasningen skal foran spilleren. Fart før fin teknikk."
  },
  {
    id: "keeper-reaksjon",
    name: "Keeperreaksjon nærskudd",
    description: "Målvakter jobber med korte reaksjoner på kontrollerte skudd fra ulike vinkler.",
    ageGroups: ["11-12", "13-14"],
    players: "2-8",
    equipment: ["Baller", "Mål"],
    durationMinutes: 10,
    focusAreas: ["Målvakt", "Skudd", "Ferdigheter"],
    difficulty: "middels",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Målvakt", "Skudd"],
    variations: "Varier høyde, vinkel og om skytter må plassere eller skyte på signal.",
    commonMistakes: "Skytterne skyter for hardt og målvakt mister trygghet.",
    coachTips: "Kontroller intensiteten. Målvakten skal rekke å lykkes mange ganger."
  },
  {
    id: "halejakt-med-ball",
    name: "Halejakt med ball",
    description: "Alle har vest som hale og stusser ball mens de prøver å ta haler.",
    ageGroups: ["9-10", "11-12"],
    players: "8-20",
    equipment: ["Baller", "Vester"],
    durationMinutes: 9,
    focusAreas: ["Balllek", "Oppvarming", "Koordinasjon"],
    difficulty: "lett",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Oppvarming", "Lek", "Samarbeid"],
    variations: "Spill lagvis, bruk svak hånd eller gi frisoner.",
    commonMistakes: "Området blir for stort og intensiteten faller.",
    coachTips: "Kjør korte runder og små områder. Trygghet først."
  },
  {
    id: "kanonball",
    name: "Kanonball med frisoner",
    description: "To lag spiller kanonball med myke baller og små frisoner der alle raskt kommer inn igjen.",
    ageGroups: ["9-10", "11-12"],
    players: "8-20",
    equipment: ["Myke baller", "Kjegler"],
    durationMinutes: 10,
    focusAreas: ["Lek", "Avslutning", "Samarbeid"],
    difficulty: "lett",
    mediaUrl: "",
    ownNotes: "God fredagsavslutning.",
    tags: ["Lek", "Avslutning"],
    variations: "Spill med flere baller, frisoner eller oppdrag for å komme inn igjen.",
    commonMistakes: "Noen blir stående lenge ute.",
    coachTips: "Korte runder. Alle skal raskt inn igjen."
  },
  {
    id: "minihaandball-4v4",
    name: "Minihåndball 4 mot 4",
    description: "Kortbanespill med få spillere, mange involveringer og én regel som styrer dagens fokus.",
    ageGroups: ["9-10", "11-12"],
    players: "8-16",
    equipment: ["Baller", "Mål", "Vester"],
    durationMinutes: 12,
    focusAreas: ["Spill", "Samarbeid", "Avslutning"],
    difficulty: "lett",
    mediaUrl: "",
    ownNotes: "",
    tags: ["Avslutning", "Lek", "Samarbeid"],
    variations: "Alle må ha ball før skudd, kun scoring etter gjenvinning eller bonus for assist.",
    commonMistakes: "Sterke spillere tar alle valgene.",
    coachTips: "Bruk regler som får flere involvert, ikke regler som stopper spillet."
  }
];

const defaultTemplates = [
  {
    id: "j2011-standard",
    name: "J2011 standardøkt",
    durationMinutes: 90,
    parts: [
      { id: "p1", title: "Oppvarming", durationMinutes: 15, exerciseId: "halejakt-med-ball" },
      { id: "p2", title: "Kast", durationMinutes: 15, exerciseId: "kastchallenge" },
      { id: "p3", title: "Tema: snappe ball", durationMinutes: 25, exerciseId: "snap-og-skyt" },
      { id: "p4", title: "Spill", durationMinutes: 25, exerciseId: "minihaandball-4v4" },
      { id: "p5", title: "Avslutning", durationMinutes: 10, exerciseId: "kanonball" }
    ]
  },
  {
    id: "snappeball",
    name: "Snappeball-økt",
    durationMinutes: 75,
    parts: [
      { id: "p6", title: "Oppvarming", durationMinutes: 12, exerciseId: "speilforsvar" },
      { id: "p7", title: "Snappe grunnspill", durationMinutes: 18, exerciseId: "stuss-snap-duell" },
      { id: "p8", title: "Snap og skyt", durationMinutes: 25, exerciseId: "snap-og-skyt" },
      { id: "p9", title: "Spill", durationMinutes: 20, exerciseId: "minihaandball-4v4" }
    ]
  }
];

const parentDocs = [
  { title: "Sesongstart", text: "Velkommen, treningsrutiner, kamphelger, dugnad, kommunikasjon og forventninger." },
  { title: "Turneringsinfo", text: "Oppmøte, pakkeliste, transport, måltider, regler for mobil og foreldreroller." },
  { title: "Foreldremøte agenda", text: "Status laget, sportslig plan, sosialt miljø, cuper, økonomi og spørsmål." }
];

const cultureItems = [
  "Vi heier etter feil.",
  "Alle hilser på ny makker.",
  "Dagens lagkaptein gir én positiv beskjed etter økta.",
  "Heiarop: Sammen fram, sammen hjem."
];

const development = [
  { age: "9-10 år", items: ["Grunnkast", "Mottak", "Balllek", "Trygghet med ball", "Enkle regler"] },
  { age: "11-12 år", items: ["Snappe ball", "Forsvarsføtter", "Kontring", "Finter", "Samarbeid to og to"] },
  { age: "13-14 år", items: ["Samspill", "Taktikk", "Duellspill", "Underarmsskudd", "Valg i overtall"] }
];

const helpAnswers = [
  ["Hvordan lære underarmsskudd?", "Start nær mål med lav arm og rolig fart. Bruk passiv blokk, fokuser på plassering lavt ved stolpen og legg først inn finte når balansen sitter."],
  ["Hvordan lære snapping?", "Begynn med å lese faste pasningslinjer. Lær spillerne å lokke fram pasningen, ta første steg framover og gå rett i kontring etter snapp."],
  ["Øvelse for 20 spillere?", "Bruk stasjoner eller smålag. Fire stasjoner med fem spillere gir lite kø: kast, mottak, forsvarsføtter og skudd."],
  ["Oppvarming 10 minutter?", "Kjør 4 minutter balllek, 3 minutter fotarbeid og 3 minutter kast i bevegelse. Hold beskjedene korte og ballene i gang."]
];

const keys = {
  exercises: "hb-static-exercises",
  templates: "hb-static-templates",
  session: "hb-static-session",
  players: "hb-static-players",
  matches: "hb-static-matches",
  notes: "hb-static-notes",
  season: "hb-static-season"
};

const $ = (selector) => document.querySelector(selector);
const app = $("#app");
const modal = $("#modal");

let state = {
  module: "dashboard",
  filter: "Alle",
  dragIndex: null,
  exercises: load(keys.exercises, defaultExercises).map(normalizeExercise),
  templates: load(keys.templates, defaultTemplates),
  session: load(keys.session, defaultTemplates[0].parts),
  players: load(keys.players, [
    {
      id: "ida",
      name: "Ida",
      birthYear: "2011",
      position: "Bakspiller",
      shootingArm: "høyre",
      notes: "Bør testes mer på linje.",
      skills: { Kast: 3, Mottak: 3, Finter: 2, Forsvar: 3, Hurtighet: 4, Spilleforståelse: 3 }
    }
  ]),
  matches: load(keys.matches, []),
  notes: load(keys.notes, [{ id: "n1", text: "Husk å jobbe mer med returløp.", tag: "Forsvar", date: today() }]),
  season: load(keys.season, [])
};

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function id(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function csv(value) {
  return String(value || "").split(",").map((item) => item.trim()).filter(Boolean);
}

function normalizeExercise(item) {
  const fallbackTag = item.skill === "snapping" ? "Snappe ball" : item.skill === "pasning" ? "Kast" : "Teknikk";
  return {
    id: item.id || id("ovelse"),
    name: item.name || "Uten navn",
    description: item.description || "",
    ageGroups: item.ageGroups?.length ? item.ageGroups : ["11-12"],
    players: item.players || "Alle",
    equipment: item.equipment || [],
    durationMinutes: Number(item.durationMinutes || 10),
    focusAreas: item.focusAreas?.length ? item.focusAreas : [fallbackTag],
    difficulty: item.difficulty || "lett",
    mediaUrl: item.mediaUrl || "",
    ownNotes: item.ownNotes || "",
    tags: item.tags?.length ? item.tags : [fallbackTag],
    variations: item.variations || "",
    commonMistakes: item.commonMistakes || "",
    coachTips: item.coachTips || "Hold aktiviteten i gang og gi korte beskjeder."
  };
}

function setModule(module) {
  state.module = module;
  render();
}

function renderTabs() {
  $("#module-tabs").innerHTML = modules.map(([idValue, label]) => `
    <button class="${state.module === idValue ? "active" : ""}" data-module="${idValue}">${label}</button>
  `).join("");
}

function render() {
  renderTabs();
  const view = {
    dashboard: renderDashboard,
    exercises: renderExercises,
    planner: renderPlanner,
    templates: renderTemplates,
    ai: renderAi,
    players: renderPlayers,
    matches: renderMatches,
    notes: renderNotes,
    parents: () => renderStaticBank("Foreldremøtebank", parentDocs),
    culture: () => renderStaticBank("Chants og lagkultur", cultureItems.map((item) => ({ title: item, text: "Kan brukes som fast kulturpunkt i økt, kamp eller foreldreaktivitet." }))),
    season: renderSeason,
    development: renderDevelopment,
    coach: renderCoach
  }[state.module];
  app.innerHTML = view();
}

function renderDashboard() {
  const total = state.session.reduce((sum, part) => sum + Number(part.durationMinutes), 0);
  return `
    <section class="dashboard-grid">
      ${summary("Øvelsesbank", `${state.exercises.length} øvelser`, "Med tagger, fokus, egne notater og trenerdetaljer.")}
      ${summary("Aktiv økt", `${total} min`, `${state.session.length} deler i øktbyggeren.`)}
      ${summary("Spillere", `${state.players.length}`, "Enkel ferdighetsregistrering.")}
      ${summary("Kamp og sesong", `${state.matches.length + state.season.length}`, "Historikk, planer og neste fokus.")}
      <div class="panel wide">
        <h2>Prioritert arbeidsflyt</h2>
        <div class="workflow">
          <button data-module="exercises">Finn øvelse</button>
          <button data-module="planner">Bygg økt</button>
          <button data-module="ai">Generer forslag</button>
          <button data-module="notes">Skriv trenernotat</button>
        </div>
      </div>
    </section>
  `;
}

function summary(title, value, text) {
  return `<article class="panel stat"><p class="eyebrow">${title}</p><strong>${value}</strong><span>${text}</span></article>`;
}

function renderExercises() {
  const shown = state.exercises.filter((exercise) => state.filter === "Alle" || exercise.tags.includes(state.filter) || exercise.focusAreas.includes(state.filter));
  return `
    <section class="panel wide">
      <div class="section-head">
        <div><h2>Øvelsesbank</h2><p class="muted">Egne øvelser, detaljer, tagger og notater.</p></div>
        <button data-new-exercise>Ny øvelse</button>
      </div>
      <div class="chips">${["Alle", ...focusOptions].map((tag) => `<button class="${state.filter === tag ? "active" : ""}" data-filter="${tag}">${tag}</button>`).join("")}</div>
      <div class="cards">${shown.map(exerciseCard).join("")}</div>
    </section>
  `;
}

function exerciseCard(exercise) {
  return `
    <article class="card">
      <div class="section-head">
        <div><h3>${escapeHtml(exercise.name)}</h3><p class="muted">${exercise.durationMinutes} min | ${escapeHtml(exercise.players)} | ${exercise.difficulty}</p></div>
      </div>
      <p>${escapeHtml(exercise.description)}</p>
      <div class="meta">${exercise.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      <p class="tip">${escapeHtml(exercise.coachTips)}</p>
      ${exercise.mediaUrl ? `<a href="${escapeHtml(exercise.mediaUrl)}">Bilde/video</a>` : ""}
      <details>
        <summary>Detaljer</summary>
        <p><strong>Alder:</strong> ${exercise.ageGroups.join(", ")} år</p>
        <p><strong>Utstyr:</strong> ${escapeHtml(exercise.equipment.join(", ") || "Lite utstyr")}</p>
        <p><strong>Fokus:</strong> ${escapeHtml(exercise.focusAreas.join(", "))}</p>
        <p><strong>Variasjoner:</strong> ${escapeHtml(exercise.variations)}</p>
        <p><strong>Vanlige feil:</strong> ${escapeHtml(exercise.commonMistakes)}</p>
        <p><strong>Egne notater:</strong> ${escapeHtml(exercise.ownNotes || "Ingen egne notater.")}</p>
      </details>
      <div class="row-actions"><button data-add-exercise="${exercise.id}">Legg i økt</button><button data-edit-exercise="${exercise.id}">Rediger</button></div>
    </article>
  `;
}

function renderPlanner() {
  const total = state.session.reduce((sum, part) => sum + Number(part.durationMinutes), 0);
  return `
    <section class="layout">
      <div class="panel">
        <h2>Øktbygger</h2>
        <p class="muted">${total} minutter. Dra delene opp og ned.</p>
        <button class="primary" data-save-template>Lagre som favorittøkt</button>
        <button data-copy-session>Kopier økt</button>
        <div class="mini-list">${state.exercises.slice(0, 8).map((exercise) => `<button data-add-exercise="${exercise.id}">+ ${escapeHtml(exercise.name)}</button>`).join("")}</div>
      </div>
      <div class="panel">
        <div class="section-head"><h2>Aktiv økt</h2><button data-clear-session>Tøm</button></div>
        <ol class="timeline">${state.session.map(sessionPart).join("")}</ol>
      </div>
    </section>
  `;
}

function sessionPart(part, index) {
  const exercise = state.exercises.find((item) => item.id === part.exerciseId);
  return `
    <li draggable="true" data-drag-index="${index}" data-drop-index="${index}">
      <div class="part-top">
        <input data-part-title="${part.id}" value="${escapeHtml(part.title)}" />
        <input data-part-duration="${part.id}" type="number" min="5" value="${part.durationMinutes}" />
      </div>
      <h3>${escapeHtml(exercise?.name || "Velg øvelse")}</h3>
      <p>${escapeHtml(exercise?.description || "")}</p>
      <p class="tip">${escapeHtml(exercise?.coachTips || "")}</p>
      <button data-remove-part="${part.id}">Fjern</button>
    </li>
  `;
}

function renderTemplates() {
  return `
    <section class="panel wide">
      <h2>Favorittøkter</h2>
      <div class="cards">${state.templates.map((template) => `
        <article class="card">
          <h3>${escapeHtml(template.name)}</h3>
          <p class="muted">${template.durationMinutes} min | ${template.parts.length} deler</p>
          <button data-use-template="${template.id}">Bruk mal</button>
        </article>`).join("")}</div>
    </section>
  `;
}

function renderAi() {
  return `
    <section class="layout">
      <div class="panel">
        <h2>AI-øktgenerator</h2>
        <label>Prompt<textarea id="ai-prompt">Lag 75 minutters trening for J13. Fokus på snapping. 18 spillere. 2 målvakter. Halv hall.</textarea></label>
        <button class="primary" data-build-ai>Lag øktforslag</button>
      </div>
      <div class="panel">
        <h2>Hva den bruker</h2>
        <p>Forslaget bygges lokalt fra øvelsene i banken. Skriv varighet, alder, fokus, spillere og hallstørrelse i prompten.</p>
      </div>
    </section>
  `;
}

function renderPlayers() {
  return `
    <section class="panel wide">
      <div class="section-head"><h2>Spilleroversikt</h2><button data-add-player>Ny spiller</button></div>
      <div class="cards">${state.players.map(playerCard).join("")}</div>
    </section>
  `;
}

function playerCard(player) {
  return `
    <article class="card">
      <input data-player-field="${player.id}:name" value="${escapeHtml(player.name)}" />
      <div class="field-grid">
        <input data-player-field="${player.id}:birthYear" value="${escapeHtml(player.birthYear)}" />
        <input data-player-field="${player.id}:position" value="${escapeHtml(player.position)}" />
      </div>
      <select data-player-field="${player.id}:shootingArm"><option ${player.shootingArm === "høyre" ? "selected" : ""}>høyre</option><option ${player.shootingArm === "venstre" ? "selected" : ""}>venstre</option></select>
      <textarea data-player-field="${player.id}:notes">${escapeHtml(player.notes)}</textarea>
      <div class="skill-grid">${skillNames.map((skill) => `
        <label>${skill}<input type="range" min="1" max="5" value="${player.skills?.[skill] || 3}" data-player-skill="${player.id}:${skill}" /></label>
      `).join("")}</div>
    </article>
  `;
}

function renderMatches() {
  return editableList("Kampmodul", "Ny kamp", "add-match", state.matches.map((match) => `
    <article class="card">
      <div class="field-grid">
        <input type="date" value="${match.date}" data-match-field="${match.id}:date" />
        <input placeholder="Motstander" value="${escapeHtml(match.opponent)}" data-match-field="${match.id}:opponent" />
        <input placeholder="Resultat" value="${escapeHtml(match.result)}" data-match-field="${match.id}:result" />
      </div>
      <textarea placeholder="Hva fungerte?" data-match-field="${match.id}:worked">${escapeHtml(match.worked)}</textarea>
      <textarea placeholder="Hva fungerte ikke?" data-match-field="${match.id}:improve">${escapeHtml(match.improve)}</textarea>
      <textarea placeholder="Neste fokus" data-match-field="${match.id}:nextFocus">${escapeHtml(match.nextFocus)}</textarea>
    </article>
  `).join(""));
}

function renderNotes() {
  return editableList("Trenernotatbok", "Nytt notat", "add-note", state.notes.map((note) => `
    <article class="card">
      <div class="field-grid">
        <input value="${escapeHtml(note.tag)}" data-note-field="${note.id}:tag" />
        <input type="date" value="${note.date}" data-note-field="${note.id}:date" />
      </div>
      <textarea data-note-field="${note.id}:text">${escapeHtml(note.text)}</textarea>
    </article>
  `).join(""));
}

function renderSeason() {
  return editableList("Sesongplan", "Ny aktivitet", "add-season", state.season.map((item) => `
    <article class="card">
      <div class="field-grid">
        <input type="date" value="${item.date}" data-season-field="${item.id}:date" />
        <select data-season-field="${item.id}:type">${["Trening", "Kamp", "Cup", "Ferie", "Foreldremøte"].map((type) => `<option ${item.type === type ? "selected" : ""}>${type}</option>`).join("")}</select>
      </div>
      <input value="${escapeHtml(item.title)}" data-season-field="${item.id}:title" />
      <textarea data-season-field="${item.id}:notes">${escapeHtml(item.notes)}</textarea>
    </article>
  `).join(""));
}

function editableList(title, button, action, content) {
  return `
    <section class="panel wide">
      <div class="section-head"><h2>${title}</h2><button data-action="${action}">${button}</button></div>
      <div class="cards">${content || `<p class="muted">Ingen registreringer enda.</p>`}</div>
    </section>
  `;
}

function renderStaticBank(title, items) {
  return `
    <section class="panel wide">
      <h2>${title}</h2>
      <div class="cards">${items.map((item) => `<article class="card"><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p></article>`).join("")}</div>
    </section>
  `;
}

function renderDevelopment() {
  return `
    <section class="panel wide">
      <h2>Utviklingsstige</h2>
      <div class="cards">${development.map((step) => `
        <article class="card"><h3>${step.age}</h3><div class="meta">${step.items.map((item) => `<span>${item}</span>`).join("")}</div></article>
      `).join("")}</div>
    </section>
  `;
}

function renderCoach() {
  return `
    <section class="layout">
      <div class="panel">
        <h2>Trenerhjelp</h2>
        <select id="coach-question">${helpAnswers.map(([q]) => `<option>${q}</option>`).join("")}</select>
        <p class="tip" id="coach-answer">${helpAnswers[0][1]}</p>
      </div>
      <div class="panel">
        <h2>Håndballbank</h2>
        <p>Øvelseskortene samler beskrivelse, fokus, variasjoner, vanlige feil, trenertips og egne notater.</p>
        <button data-module="exercises">Åpne håndballbanken</button>
      </div>
    </section>
  `;
}

function openExerciseEditor(exercise = {}) {
  const draft = normalizeExercise(exercise);
  modal.innerHTML = `
    <div class="editor">
      <div class="section-head"><h2>${exercise.id ? "Rediger øvelse" : "Ny øvelse"}</h2><button data-close-modal>Lukk</button></div>
      <label>Navn<input id="edit-name" value="${escapeHtml(draft.name === "Uten navn" ? "" : draft.name)}" /></label>
      <label>Beskrivelse<textarea id="edit-description">${escapeHtml(draft.description)}</textarea></label>
      <div class="field-grid">
        <label>Alder<input id="edit-age" value="${draft.ageGroups.join(", ")}" /></label>
        <label>Antall spillere<input id="edit-players" value="${escapeHtml(draft.players)}" /></label>
        <label>Utstyr<input id="edit-equipment" value="${escapeHtml(draft.equipment.join(", "))}" /></label>
        <label>Varighet<input id="edit-duration" type="number" value="${draft.durationMinutes}" /></label>
        <label>Fokusområder<input id="edit-focus" value="${escapeHtml(draft.focusAreas.join(", "))}" /></label>
        <label>Vanskelighetsgrad<select id="edit-difficulty"><option ${draft.difficulty === "lett" ? "selected" : ""}>lett</option><option ${draft.difficulty === "middels" ? "selected" : ""}>middels</option><option ${draft.difficulty === "krevende" ? "selected" : ""}>krevende</option></select></label>
        <label>Bilde/video<input id="edit-media" value="${escapeHtml(draft.mediaUrl)}" /></label>
        <label>Tagger<input id="edit-tags" value="${escapeHtml(draft.tags.join(", "))}" /></label>
      </div>
      <label>Egne notater<textarea id="edit-notes">${escapeHtml(draft.ownNotes)}</textarea></label>
      <label>Variasjoner<textarea id="edit-variations">${escapeHtml(draft.variations)}</textarea></label>
      <label>Vanlige feil<textarea id="edit-mistakes">${escapeHtml(draft.commonMistakes)}</textarea></label>
      <label>Trenertips<textarea id="edit-tips">${escapeHtml(draft.coachTips)}</textarea></label>
      <button class="primary" data-save-exercise="${exercise.id || ""}">Lagre øvelse</button>
    </div>
  `;
  modal.classList.remove("hidden");
}

function collectExercise(existingId) {
  return {
    id: existingId || id("ovelse"),
    name: $("#edit-name").value,
    description: $("#edit-description").value,
    ageGroups: csv($("#edit-age").value).filter((age) => ["9-10", "11-12", "13-14"].includes(age)),
    players: $("#edit-players").value,
    equipment: csv($("#edit-equipment").value),
    durationMinutes: Number($("#edit-duration").value || 10),
    focusAreas: csv($("#edit-focus").value),
    difficulty: $("#edit-difficulty").value,
    mediaUrl: $("#edit-media").value,
    ownNotes: $("#edit-notes").value,
    tags: csv($("#edit-tags").value),
    variations: $("#edit-variations").value,
    commonMistakes: $("#edit-mistakes").value,
    coachTips: $("#edit-tips").value
  };
}

function addExerciseToSession(exerciseId) {
  const exercise = state.exercises.find((item) => item.id === exerciseId);
  if (!exercise) return;
  state.session.push({ id: id("del"), title: exercise.tags[0] || "Øvelse", durationMinutes: exercise.durationMinutes, exerciseId });
  save(keys.session, state.session);
  setModule("planner");
}

function sessionText() {
  return state.session.map((part) => {
    const exercise = state.exercises.find((item) => item.id === part.exerciseId);
    return `${part.title} (${part.durationMinutes} min): ${exercise?.name || "Velg øvelse"}\n${exercise?.description || ""}`;
  }).join("\n\n");
}

function buildAiSession(prompt) {
  const lower = prompt.toLowerCase();
  const duration = Number(lower.match(/(\d+)\s*min/)?.[1] || 75);
  const focus = lower.includes("snapp") ? "Snappe ball" : lower.includes("forsvar") ? "Forsvar" : lower.includes("skudd") ? "Skudd" : "Kast";
  const parts = duration >= 90 ? [15, 15, 25, 25, 10] : duration >= 75 ? [12, 15, 23, 15, 10] : [10, 15, 20, 15];
  const titles = duration >= 90 ? ["Oppvarming", "Kast", `Tema: ${focus}`, "Spill", "Avslutning"] : ["Oppvarming", `Teknikk: ${focus}`, "Tema", "Spill", "Avslutning"];
  const tags = ["Oppvarming", "Kast", focus, "Samarbeid", "Avslutning"];
  state.session = parts.map((minutes, index) => {
    const match = state.exercises.find((exercise) => exercise.tags.includes(tags[index]) || exercise.focusAreas.includes(tags[index])) || state.exercises[index % state.exercises.length];
    return { id: id("ai"), title: titles[index], durationMinutes: minutes, exerciseId: match.id };
  });
  save(keys.session, state.session);
  setModule("planner");
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.module) setModule(target.dataset.module);
  if (target.dataset.filter) {
    state.filter = target.dataset.filter;
    render();
  }
  if (target.dataset.newExercise !== undefined) openExerciseEditor();
  if (target.dataset.editExercise) openExerciseEditor(state.exercises.find((item) => item.id === target.dataset.editExercise));
  if (target.dataset.addExercise) addExerciseToSession(target.dataset.addExercise);
  if (target.dataset.closeModal !== undefined) modal.classList.add("hidden");
  if (target.dataset.saveExercise !== undefined) {
    const next = normalizeExercise(collectExercise(target.dataset.saveExercise));
    state.exercises = state.exercises.some((item) => item.id === next.id) ? state.exercises.map((item) => item.id === next.id ? next : item) : [next, ...state.exercises];
    save(keys.exercises, state.exercises);
    modal.classList.add("hidden");
    render();
  }
  if (target.dataset.saveTemplate !== undefined) {
    const name = prompt("Navn på øktmal", "Ny favorittøkt");
    if (name) {
      const durationMinutes = state.session.reduce((sum, part) => sum + Number(part.durationMinutes), 0);
      state.templates.unshift({ id: id("mal"), name, durationMinutes, parts: [...state.session] });
      save(keys.templates, state.templates);
      setModule("templates");
    }
  }
  if (target.dataset.useTemplate) {
    const template = state.templates.find((item) => item.id === target.dataset.useTemplate);
    if (template) {
      state.session = template.parts.map((part) => ({ ...part, id: id("del") }));
      save(keys.session, state.session);
      setModule("planner");
    }
  }
  if (target.dataset.copySession !== undefined) navigator.clipboard?.writeText(sessionText());
  if (target.dataset.clearSession !== undefined) {
    state.session = [];
    save(keys.session, state.session);
    render();
  }
  if (target.dataset.removePart) {
    state.session = state.session.filter((part) => part.id !== target.dataset.removePart);
    save(keys.session, state.session);
    render();
  }
  if (target.dataset.buildAi !== undefined) buildAiSession($("#ai-prompt").value);
  if (target.dataset.addPlayer !== undefined) {
    state.players.unshift({ id: id("spiller"), name: "Ny spiller", birthYear: "2011", position: "Uavklart", shootingArm: "høyre", notes: "", skills: Object.fromEntries(skillNames.map((skill) => [skill, 3])) });
    save(keys.players, state.players);
    render();
  }
  if (target.dataset.action === "add-match") {
    state.matches.unshift({ id: id("kamp"), date: today(), opponent: "Motstander", result: "", worked: "", improve: "", nextFocus: "" });
    save(keys.matches, state.matches);
    render();
  }
  if (target.dataset.action === "add-note") {
    state.notes.unshift({ id: id("notat"), text: "", tag: "Generelt", date: today() });
    save(keys.notes, state.notes);
    render();
  }
  if (target.dataset.action === "add-season") {
    state.season.unshift({ id: id("sesong"), date: today(), type: "Trening", title: "Ny aktivitet", notes: "" });
    save(keys.season, state.season);
    render();
  }
});

function handleFieldUpdate(event) {
  const target = event.target;
  if (target.dataset.partTitle) state.session = state.session.map((part) => part.id === target.dataset.partTitle ? { ...part, title: target.value } : part);
  if (target.dataset.partDuration) state.session = state.session.map((part) => part.id === target.dataset.partDuration ? { ...part, durationMinutes: Number(target.value) } : part);
  if (target.dataset.playerField) updateRecord("players", keys.players, target.dataset.playerField, target.value);
  if (target.dataset.playerSkill) {
    const [idValue, skill] = target.dataset.playerSkill.split(":");
    state.players = state.players.map((player) => player.id === idValue ? { ...player, skills: { ...player.skills, [skill]: Number(target.value) } } : player);
    save(keys.players, state.players);
  }
  if (target.dataset.matchField) updateRecord("matches", keys.matches, target.dataset.matchField, target.value);
  if (target.dataset.noteField) updateRecord("notes", keys.notes, target.dataset.noteField, target.value);
  if (target.dataset.seasonField) updateRecord("season", keys.season, target.dataset.seasonField, target.value);
  if (target.id === "coach-question") {
    const answer = helpAnswers.find(([question]) => question === target.value)?.[1] || "";
    $("#coach-answer").textContent = answer;
  }
  if (target.dataset.partTitle || target.dataset.partDuration) save(keys.session, state.session);
}

document.addEventListener("input", handleFieldUpdate);
document.addEventListener("change", handleFieldUpdate);

function updateRecord(collection, key, descriptor, value) {
  const [idValue, field] = descriptor.split(":");
  state[collection] = state[collection].map((item) => item.id === idValue ? { ...item, [field]: value } : item);
  save(key, state[collection]);
}

document.addEventListener("dragstart", (event) => {
  const item = event.target.closest("[data-drag-index]");
  if (item) state.dragIndex = Number(item.dataset.dragIndex);
});

document.addEventListener("dragover", (event) => {
  if (event.target.closest("[data-drop-index]")) event.preventDefault();
});

document.addEventListener("drop", (event) => {
  const item = event.target.closest("[data-drop-index]");
  if (!item || state.dragIndex === null) return;
  const targetIndex = Number(item.dataset.dropIndex);
  if (targetIndex !== state.dragIndex) {
    const next = [...state.session];
    const [moved] = next.splice(state.dragIndex, 1);
    next.splice(targetIndex, 0, moved);
    state.session = next;
    save(keys.session, state.session);
    render();
  }
  state.dragIndex = null;
});

render();
