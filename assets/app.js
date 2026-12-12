(() => {
  "use strict";

  const LANGS = ["uk", "en", "de"];
  const UI = {
    uk: {
      htmlTitle: "Тарас Оленчин — Адміністрування · ІТ · Дані",
      metaDesc: "Інтерактивне резюме Тараса Оленчина: понад 12 років досвіду в державному управлінні, ІТ-підтримці та управлінні даними.",
      nav: { profile: "Профіль", experience: "Досвід", skills: "Навички", education: "Освіта", documents: "Документи", contact: "Контакти" },
      menu: "Меню",
      downloadCv: "Завантажити CV (PDF)",
      contactMe: "Зв’язатися",
      viewDocs: "Документи",
      openToWork: "Відкритий до нових пропозицій",
      profileLabel: "Профіль",
      profileTitle: "Коротко про мене",
      focusTitle: "Ключові напрями",
      expLabel: "Досвід",
      expTitle: "Професійний шлях",
      filterAll: "Усе",
      filterCore: "Адміністрування, ІТ та дані",
      filterOther: "Інший досвід",
      filterSkill: "Навичка",
      clearFilter: "Скинути фільтр",
      present: "дотепер",
      more: "Детальніше",
      less: "Згорнути",
      noMatch: "Немає позицій для цього фільтра.",
      skillsLabel: "Навички",
      skillsTitle: "Компетенції",
      skillsHint: "Натисніть на навичку, щоб побачити, де саме я її застосовував.",
      langsTitle: "Мови",
      licenseTitle: "Посвідчення водія",
      eduLabel: "Освіта",
      eduTitle: "Освіта та підвищення кваліфікації",
      docsLabel: "Документи",
      docsTitle: "Дипломи, сертифікати та подяки",
      docsIntro: "Скан-копії документів для ознайомлення. Натисніть на документ, щоб переглянути його.",
      docsEmpty: "Документи незабаром з’являться тут.",
      docsAll: "Усі",
      cats: { diplomas: "Дипломи", certificates: "Сертифікати", references: "Рекомендації", awards: "Подяки та нагороди", other: "Інше" },
      open: "Відкрити в новій вкладці",
      download: "Завантажити",
      close: "Закрити",
      prev: "Попередній",
      next: "Наступний",
      pdfFallback: "Якщо документ не відображається, відкрийте його в новій вкладці.",
      contactLabel: "Контакти",
      contactTitle: "Буду радий спілкуванню",
      contactText: "Відкритий до пропозицій у сфері адміністрування, ІТ-підтримки, роботи з даними та цифровізації публічних послуг.",
      email: "Електронна пошта",
      phone: "Телефон",
      address: "Адреса",
      birthdate: "Дата народження",
      nationality: "Громадянство",
      copy: "Копіювати",
      copied: "Скопійовано",
      vcard: "Зберегти контакт (vCard)",
      print: "Друкувати",
      updated: "Оновлено",
      yr: "р.", mo: "міс."
    },
    en: {
      htmlTitle: "Taras Olenchyn — Administration · IT · Data",
      metaDesc: "Interactive CV of Taras Olenchyn: 12+ years of experience in public administration, IT support and data management.",
      nav: { profile: "Profile", experience: "Experience", skills: "Skills", education: "Education", documents: "Documents", contact: "Contact" },
      menu: "Menu",
      downloadCv: "Download CV (PDF)",
      contactMe: "Get in touch",
      viewDocs: "Documents",
      openToWork: "Open to new opportunities",
      profileLabel: "Profile",
      profileTitle: "About me",
      focusTitle: "Key areas",
      expLabel: "Experience",
      expTitle: "Career path",
      filterAll: "All",
      filterCore: "Administration, IT & data",
      filterOther: "Other experience",
      filterSkill: "Skill",
      clearFilter: "Clear filter",
      present: "present",
      more: "Show details",
      less: "Show less",
      noMatch: "No positions match this filter.",
      skillsLabel: "Skills",
      skillsTitle: "Competencies",
      skillsHint: "Click a skill to see where I applied it.",
      langsTitle: "Languages",
      licenseTitle: "Driving licence",
      eduLabel: "Education",
      eduTitle: "Education & training",
      docsLabel: "Documents",
      docsTitle: "Diplomas, certificates & references",
      docsIntro: "Scanned copies for review. Click a document to view it.",
      docsEmpty: "Documents will be available here soon.",
      docsAll: "All",
      cats: { diplomas: "Diplomas", certificates: "Certificates", references: "References", awards: "Letters of appreciation & awards", other: "Other" },
      open: "Open in new tab",
      download: "Download",
      close: "Close",
      prev: "Previous",
      next: "Next",
      pdfFallback: "If the document does not display, open it in a new tab.",
      contactLabel: "Contact",
      contactTitle: "Let’s talk",
      contactText: "Open to roles in administration, IT support, data management and the digitalisation of public services.",
      email: "Email",
      phone: "Phone",
      address: "Address",
      birthdate: "Date of birth",
      nationality: "Nationality",
      copy: "Copy",
      copied: "Copied",
      vcard: "Save contact (vCard)",
      print: "Print",
      updated: "Updated",
      yr: "yr", mo: "mo"
    },
    de: {
      htmlTitle: "Taras Olenchyn — Verwaltung · IT · Daten",
      metaDesc: "Interaktiver Lebenslauf von Taras Olenchyn: über 12 Jahre Erfahrung in öffentlicher Verwaltung, IT-Support und Datenmanagement.",
      nav: { profile: "Profil", experience: "Erfahrung", skills: "Kenntnisse", education: "Bildung", documents: "Dokumente", contact: "Kontakt" },
      menu: "Menü",
      downloadCv: "Lebenslauf (PDF)",
      contactMe: "Kontakt aufnehmen",
      viewDocs: "Dokumente",
      openToWork: "Offen für neue Herausforderungen",
      profileLabel: "Profil",
      profileTitle: "Kurzprofil",
      focusTitle: "Schwerpunkte",
      expLabel: "Erfahrung",
      expTitle: "Berufserfahrung",
      filterAll: "Alle",
      filterCore: "Verwaltung, IT & Daten",
      filterOther: "Weitere Erfahrung",
      filterSkill: "Kenntnis",
      clearFilter: "Filter zurücksetzen",
      present: "heute",
      more: "Details anzeigen",
      less: "Weniger anzeigen",
      noMatch: "Keine Stationen für diesen Filter.",
      skillsLabel: "Kenntnisse",
      skillsTitle: "Kernkompetenzen",
      skillsHint: "Klicken Sie auf eine Kenntnis, um zu sehen, wo ich sie eingesetzt habe.",
      langsTitle: "Sprachen",
      licenseTitle: "Führerschein",
      eduLabel: "Bildung",
      eduTitle: "Aus- und Weiterbildung",
      docsLabel: "Dokumente",
      docsTitle: "Zeugnisse, Zertifikate & Danksagungen",
      docsIntro: "Gescannte Unterlagen zur Ansicht. Klicken Sie auf ein Dokument, um es zu öffnen.",
      docsEmpty: "Die Dokumente werden in Kürze hier bereitgestellt.",
      docsAll: "Alle",
      cats: { diplomas: "Diplome & Zeugnisse", certificates: "Zertifikate", references: "Arbeitszeugnisse & Referenzen", awards: "Danksagungen & Auszeichnungen", other: "Sonstiges" },
      open: "In neuem Tab öffnen",
      download: "Herunterladen",
      close: "Schließen",
      prev: "Zurück",
      next: "Weiter",
      pdfFallback: "Falls das Dokument nicht angezeigt wird, öffnen Sie es in einem neuen Tab.",
      contactLabel: "Kontakt",
      contactTitle: "Ich freue mich auf Ihre Nachricht",
      contactText: "Offen für Aufgaben in Verwaltung, IT-Support, Datenmanagement und der Digitalisierung öffentlicher Dienstleistungen.",
      email: "E-Mail",
      phone: "Telefon",
      address: "Adresse",
      birthdate: "Geburtsdatum",
      nationality: "Staatsangehörigkeit",
      copy: "Kopieren",
      copied: "Kopiert",
      vcard: "Kontakt speichern (vCard)",
      print: "Drucken",
      updated: "Stand",
      yr: "J.", mo: "Mon."
    }
  };

  const CATS = ["diplomas", "certificates", "references", "awards", "other"];
  const D = window.CV;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { lang: detectLang(), filter: { type: "all" }, docCat: "all", docs: [], viewer: -1, expanded: new Set() };

  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    const saved = localStorage.getItem("lang");
    if (LANGS.includes(saved)) return saved;
    for (const l of navigator.languages || [navigator.language || ""]) {
      const c = l.slice(0, 2).toLowerCase();
      if (c === "uk" || c === "ru") return "uk";
      if (c === "de") return "de";
      if (c === "en") return "en";
    }
    return "de";
  }

  const T = () => UI[state.lang];
  const L = (obj) => (obj == null ? "" : typeof obj === "string" ? obj : obj[state.lang] ?? obj.de ?? obj.en ?? obj.uk ?? "");

  /* ---------- dates ---------- */
  const NOW = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; })();
  const fmtYM = (ym) => (ym ? `${ym.slice(5, 7)}/${ym.slice(0, 4)}` : T().present);
  const monthsBetween = (a, b) => {
    const [y1, m1] = a.split("-").map(Number);
    const [y2, m2] = (b || NOW).split("-").map(Number);
    return (y2 - y1) * 12 + (m2 - m1) + 1;
  };
  const fmtDur = (m) => {
    const y = Math.floor(m / 12), r = m % 12, t = T();
    return [y ? `${y} ${t.yr}` : "", r ? `${r} ${t.mo}` : ""].filter(Boolean).join(" ");
  };
  const fmtPeriod = ([a, b]) => (a === b ? fmtYM(a) : `${fmtYM(a)} – ${fmtYM(b)}`);

  /* ---------- icons ---------- */
  const ICONS = {
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    support: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    in: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
    cake: '<path d="M4 21h16M5 21v-7h14v7M12 14V9M12 6v.01"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    car: '<path d="M5 17h14v-4l-2-5H7l-2 5z"/><circle cx="8" cy="17" r="1.5"/><circle cx="16" cy="17" r="1.5"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13 7 21l5-3 5 3-1.5-8"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
    print: '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="7"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
  };
  const icon = (n, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;

  /* ---------- render ---------- */
  function renderAll() {
    const t = T();
    document.documentElement.lang = state.lang;
    document.title = t.htmlTitle;
    $('meta[name="description"]').setAttribute("content", t.metaDesc);
    $$(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    $$("[data-nav]").forEach((a) => (a.textContent = t.nav[a.dataset.nav]));
    $("#menu-btn").setAttribute("aria-label", t.menu);
    renderHero(); renderProfile(); renderExperience(); renderSkills(); renderEducation(); renderDocs(); renderContact();
    $("#foot-print").innerHTML = `${icon("print")}<span>${esc(t.print)}</span>`;
    $("#foot-updated").textContent = `${t.updated}: 12/2026`;
  }

  function renderHero() {
    const p = D.person, t = T();
    $("#hero").innerHTML = `
      <div class="hero-text reveal">
        <p class="status"><span class="dot"></span>${esc(t.openToWork)}</p>
        <h1>${esc(L(p.name))}</h1>
        <p class="headline">${esc(L(p.headline))}</p>
        <p class="loc">${icon("pin")}${esc(L(p.location))}</p>
        <div class="actions">
          <a class="btn primary" href="${p.cvPdf}" download>${icon("download")}<span>${esc(t.downloadCv)}</span></a>
          <a class="btn" href="#contact">${icon("mail")}<span>${esc(t.contactMe)}</span></a>
          <a class="btn ghost" href="#documents">${icon("file")}<span>${esc(t.viewDocs)}</span></a>
        </div>
      </div>
      <figure class="portrait reveal"><img src="${p.photo}" alt="${esc(L(p.name))}" width="468" height="494"></figure>
      <ul class="stats reveal">
        ${D.stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(L(s.label))}</span></li>`).join("")}
      </ul>`;
  }

  function sectionHead(label, title, extra = "") {
    return `<header class="sec-head reveal"><p class="eyebrow">${esc(label)}</p><h2>${esc(title)}</h2>${extra}</header>`;
  }

  function renderProfile() {
    const t = T();
    $("#profile").innerHTML = `
      ${sectionHead(t.profileLabel, t.profileTitle)}
      <p class="lead reveal">${esc(L(D.summary))}</p>
      <h3 class="sub reveal">${esc(t.focusTitle)}</h3>
      <div class="cards">
        ${D.highlights.map((h) => `
          <article class="card reveal">
            <div class="card-ic">${icon(h.icon)}</div>
            <h4>${esc(L(h.title))}</h4>
            <p>${esc(L(h.text))}</p>
          </article>`).join("")}
      </div>`;
  }

  const skillLabel = (id) => {
    for (const g of D.skillGroups) for (const s of g.skills) if (s.id === id) return L(s.label);
    return id;
  };

  function renderExperience() {
    const t = T(), f = state.filter;
    const list = D.experience.filter((e) =>
      f.type === "all" ? true : f.type === "group" ? e.group === f.value : e.skills.includes(f.value));
    const chips = [
      ["all", t.filterAll], ["core", t.filterCore], ["other", t.filterOther]
    ].map(([k, lbl]) => {
      const active = (k === "all" && f.type === "all") || (f.type === "group" && f.value === k);
      return `<button class="chip${active ? " on" : ""}" data-exp-filter="${k}" aria-pressed="${active}">${esc(lbl)}</button>`;
    }).join("");
    const skillChip = f.type === "skill"
      ? `<span class="chip on skill-active">${esc(t.filterSkill)}: ${esc(skillLabel(f.value))}<button class="chip-x" data-exp-filter="all" aria-label="${esc(t.clearFilter)}">${icon("x")}</button></span>`
      : "";

    const block = (items) => `<ol class="timeline">${items.length ? items.map(expItem).join("") : `<li class="empty">${esc(t.noMatch)}</li>`}</ol>`;
    // "All": core experience first (as in the CV), then other experience
    const body = f.type === "all"
      ? [["core", t.filterCore], ["other", t.filterOther]].map(([g, lbl]) =>
          `<h3 class="sub group-title reveal">${esc(lbl)}</h3>${block(list.filter((e) => e.group === g))}`).join("")
      : block(list);
    $("#experience").innerHTML = `
      ${sectionHead(t.expLabel, t.expTitle)}
      <div class="filters reveal" role="toolbar">${chips}${skillChip}</div>
      ${body}`;
  }

  function expItem(e) {
    const t = T();
    const total = e.periods.reduce((s, p) => s + monthsBetween(p[0], p[1]), 0);
    const bullets = L(e.bullets) || [];
    const open = state.expanded.has(e.id);
    const shown = open ? bullets : bullets.slice(0, 2);
    const current = e.periods.some((p) => p[1] === null);
    return `
      <li class="t-item reveal ${e.group}${e.compact ? " compact" : ""}${current ? " current" : ""}">
        <div class="t-when">
          ${e.periods.map((p) => `<span>${esc(fmtPeriod(p))}</span>`).join("")}
          ${e.compact ? "" : `<small>${esc(fmtDur(total))}</small>`}
        </div>
        <div class="t-body">
          <h3>${esc(L(e.role))}</h3>
          <p class="org">${esc(L(e.org))}${L(e.place) ? ` <span class="place">· ${esc(L(e.place))}</span>` : ""}</p>
          ${shown.length ? `<ul class="bullets">${shown.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
          ${bullets.length > 2 ? `<button class="more" data-expand="${e.id}" aria-expanded="${open}">${esc(open ? t.less : t.more)}</button>` : ""}
          ${e.skills.length ? `<div class="tags">${e.skills.map((s) => `<button class="tag${state.filter.value === s ? " on" : ""}" data-skill="${s}">${esc(skillLabel(s))}</button>`).join("")}</div>` : ""}
        </div>
      </li>`;
  }

  function renderSkills() {
    const t = T(), p = D.person;
    $("#skills").innerHTML = `
      ${sectionHead(t.skillsLabel, t.skillsTitle, `<p class="hint">${esc(t.skillsHint)}</p>`)}
      <div class="skill-grid">
        ${D.skillGroups.map((g) => `
          <article class="skill-group reveal">
            <h3>${esc(L(g.title))}</h3>
            <div class="tags">${g.skills.map((s) => {
              const used = D.experience.some((e) => e.skills.includes(s.id));
              return used
                ? `<button class="tag" data-skill="${s.id}">${esc(L(s.label))}</button>`
                : `<span class="tag static">${esc(L(s.label))}</span>`;
            }).join("")}</div>
          </article>`).join("")}
      </div>
      <div class="two-col">
        <article class="panel reveal">
          <h3>${icon("lang")}${esc(t.langsTitle)}</h3>
          <ul class="langs">
            ${D.languages.map((l) => `
              <li>
                <div class="l-top"><strong>${esc(L(l.name))}</strong><span>${esc(L(l.level))}</span></div>
                <div class="bar"><span style="--w:${l.value}%"></span></div>
              </li>`).join("")}
          </ul>
        </article>
        <article class="panel reveal">
          <h3>${icon("car")}${esc(t.licenseTitle)}</h3>
          <p class="license">${esc(L(p.license))}</p>
        </article>
      </div>`;
  }

  function renderEducation() {
    const t = T();
    const ic = { degree: "cap", training: "award", language: "lang", school: "book" };
    $("#education").innerHTML = `
      ${sectionHead(t.eduLabel, t.eduTitle)}
      <ol class="edu">
        ${D.education.map((e) => `
          <li class="edu-item reveal ${e.kind}">
            <div class="edu-ic">${icon(ic[e.kind] || "award")}</div>
            <div>
              <p class="edu-when">${esc(fmtPeriod(e.period))}</p>
              <h3>${esc(L(e.title))}</h3>
              <p class="org">${esc(L(e.org))}</p>
              ${e.note ? `<p class="note">${esc(L(e.note))}</p>` : ""}
            </div>
          </li>`).join("")}
      </ol>`;
  }

  /* ---------- documents ---------- */
  const docTitle = (d) => L(d.title) || d.name;
  const docMeta = (d) => [L(d.issuer), d.date ? fmtYM(d.date) : ""].filter(Boolean).join(" · ");

  function renderDocs() {
    const t = T();
    const present = CATS.filter((c) => state.docs.some((d) => d.category === c));
    if (state.docCat !== "all" && !present.includes(state.docCat)) state.docCat = "all";
    const list = state.docs.filter((d) => state.docCat === "all" || d.category === state.docCat);
    const chips = state.docs.length
      ? [["all", t.docsAll, state.docs.length], ...present.map((c) => [c, t.cats[c], state.docs.filter((d) => d.category === c).length])]
          .map(([k, lbl, n]) => `<button class="chip${state.docCat === k ? " on" : ""}" data-doc-cat="${k}" aria-pressed="${state.docCat === k}">${esc(lbl)} <em>${n}</em></button>`).join("")
      : "";
    $("#documents").innerHTML = `
      ${sectionHead(t.docsLabel, t.docsTitle, `<p class="hint">${esc(t.docsIntro)}</p>`)}
      ${chips ? `<div class="filters reveal">${chips}</div>` : ""}
      ${list.length ? `<div class="doc-grid">${list.map((d) => {
        const i = state.docs.indexOf(d);
        return `
          <button class="doc reveal" data-doc="${i}">
            <span class="doc-thumb ${d.type}">
              ${d.thumbUrl || d.type === "image"
                ? `<img src="${esc(d.thumbUrl || d.url)}" alt="" loading="lazy">${d.type === "pdf" ? "<b class=\"badge\">PDF</b>" : ""}`
                : `${icon("file", "i big")}<b>PDF</b>`}
            </span>
            <span class="doc-info">
              <span class="doc-cat">${esc(t.cats[d.category] || d.category)}</span>
              <strong>${esc(docTitle(d))}</strong>
              ${docMeta(d) ? `<small>${esc(docMeta(d))}</small>` : ""}
            </span>
          </button>`;
      }).join("")}</div>` : `<div class="docs-empty reveal">${icon("file", "i big")}<p>${esc(t.docsEmpty)}</p></div>`}`;
  }

  /* Documents = files in documents/files/<category>/ of the GitHub repo
     (listed live via the public GitHub API, so files uploaded on github.com appear at once)
     + optional titles/dates from documents/meta.json. If the API is unreachable, meta.json alone is used. */
  const REPO_API = "https://api.github.com/repos/TarasOlenchyn/TarasOlenchyn.github.io/git/trees/main?recursive=1";
  const DOC_EXT = { pdf: "pdf", jpg: "image", jpeg: "image", png: "image", webp: "image", gif: "image" };

  async function loadDocs() {
    const [meta, tree] = await Promise.all([
      fetch("documents/meta.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
      fetch(REPO_API).then((r) => (r.ok ? r.json() : null)).catch(() => null)
    ]);
    let keys = tree?.tree
      ? tree.tree.filter((n) => n.type === "blob" && n.path.startsWith("documents/files/")).map((n) => n.path.slice(10))
      : Object.keys(meta).filter((k) => k.startsWith("files/"));
    keys = keys.filter((k) => DOC_EXT[k.split(".").pop().toLowerCase()]);
    const href = (p) => "documents/" + p.split("/").map(encodeURIComponent).join("/");
    const items = keys.map((k) => {
      const m = meta[k] || {};
      const parts = k.split("/");
      let stem = parts[parts.length - 1].replace(/\.[^.]+$/, "");
      let date = m.date || "";
      const dm = stem.match(/^(\d{4})-(\d{2})[-_ ]?(.*)$/);
      if (dm) { date ||= `${dm[1]}-${dm[2]}`; stem = dm[3] || stem; }
      const name = stem.replace(/[_-]+/g, " ").trim();
      return {
        path: k, url: href(k), thumbUrl: m.thumb ? href(m.thumb) : "",
        type: DOC_EXT[k.split(".").pop().toLowerCase()],
        category: CATS.includes(parts[1]) ? parts[1] : "other",
        name: name.charAt(0).toUpperCase() + name.slice(1),
        title: m.title || {}, issuer: m.issuer || "", date, order: m.order || 0
      };
    });
    state.docs = CATS.flatMap((c) => items.filter((d) => d.category === c)
      .sort((a, b) => b.order - a.order || (b.date || "").localeCompare(a.date || "")));
    renderDocs(); observeReveal();
  }

  function openViewer(i) {
    state.viewer = i;
    const d = state.docs[i], t = T(), dlg = $("#viewer");
    const body = d.type === "image"
      ? `<img src="${esc(d.url)}" alt="${esc(docTitle(d))}">`
      : `<iframe src="${esc(d.url)}#view=FitH" title="${esc(docTitle(d))}"></iframe><p class="pdf-hint">${esc(t.pdfFallback)}</p>`;
    dlg.innerHTML = `
      <div class="v-bar">
        <div class="v-title"><span class="doc-cat">${esc(t.cats[d.category] || "")}</span><strong>${esc(docTitle(d))}</strong>${docMeta(d) ? `<small>${esc(docMeta(d))}</small>` : ""}</div>
        <div class="v-actions">
          <a class="icon-btn" href="${esc(d.url)}" target="_blank" rel="noopener" title="${esc(t.open)}" aria-label="${esc(t.open)}">${icon("ext")}</a>
          <a class="icon-btn" href="${esc(d.url)}" download title="${esc(t.download)}" aria-label="${esc(t.download)}">${icon("download")}</a>
          <button class="icon-btn" data-v="close" title="${esc(t.close)}" aria-label="${esc(t.close)}">${icon("x")}</button>
        </div>
      </div>
      <div class="v-body ${d.type}">${body}</div>
      ${state.docs.length > 1 ? `
        <button class="v-nav prev" data-v="prev" aria-label="${esc(t.prev)}">${icon("left")}</button>
        <button class="v-nav next" data-v="next" aria-label="${esc(t.next)}">${icon("right")}</button>` : ""}`;
    if (!dlg.open) dlg.showModal();
  }
  const stepViewer = (s) => openViewer((state.viewer + s + state.docs.length) % state.docs.length);

  function renderContact() {
    const t = T(), p = D.person;
    const row = (ic, label, value, href, copy) => `
      <li>
        <span class="c-ic">${icon(ic)}</span>
        <span class="c-txt"><small>${esc(label)}</small>${href ? `<a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(value)}</a>` : `<span>${esc(value)}</span>`}</span>
        ${copy ? `<button class="icon-btn sm" data-copy="${esc(value)}" title="${esc(t.copy)}" aria-label="${esc(t.copy)}">${icon("copy")}</button>` : ""}
      </li>`;
    $("#contact").innerHTML = `
      ${sectionHead(t.contactLabel, t.contactTitle, `<p class="hint">${esc(t.contactText)}</p>`)}
      <div class="contact-wrap reveal">
        <ul class="contact-list">
          ${row("mail", t.email, p.email, `mailto:${p.email}`, true)}
          ${row("phone", t.phone, p.phone, `tel:${p.phoneIntl}`, true)}
          ${row("in", "LinkedIn", "linkedin.com/in/tarasolenchyn", p.linkedin)}
          ${row("pin", t.address, p.address, `https://maps.google.com/?q=${encodeURIComponent(p.address)}`)}
          ${row("cake", t.birthdate, p.birthdate)}
          ${row("flag", t.nationality, L(p.nationality))}
        </ul>
        <div class="contact-actions">
          <a class="btn primary" href="mailto:${p.email}">${icon("mail")}<span>${esc(t.contactMe)}</span></a>
          <a class="btn" href="${p.cvPdf}" download>${icon("download")}<span>${esc(t.downloadCv)}</span></a>
          <button class="btn ghost" id="vcard">${icon("user")}<span>${esc(t.vcard)}</span></button>
        </div>
      </div>`;
  }

  function downloadVCard() {
    const p = D.person;
    const v = [
      "BEGIN:VCARD", "VERSION:3.0",
      "N:Olenchyn;Taras;;;", "FN:Taras Olenchyn",
      `TITLE:${D.person.headline.de}`,
      `EMAIL;TYPE=INTERNET:${p.email}`, `TEL;TYPE=CELL:${p.phoneIntl}`,
      "ADR;TYPE=HOME:;;Katharinenstraße 3;Hürth;;50354;Germany",
      `URL:${location.origin}${location.pathname}`, `X-SOCIALPROFILE;TYPE=linkedin:${p.linkedin}`,
      "END:VCARD"
    ].join("\r\n");
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(new Blob([v], { type: "text/vcard;charset=utf-8" })),
      download: "Taras_Olenchyn.vcf"
    });
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------- reveal & scrollspy ---------- */
  let revealObs;
  function observeReveal() {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $$(".reveal").forEach((el) => el.classList.add("in")); return;
    }
    revealObs ||= new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px" });
    $$(".reveal:not(.in)").forEach((el) => revealObs.observe(el));
  }
  function scrollSpy() {
    const links = $$("[data-nav]");
    const obs = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.dataset.nav === e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main > section[id]").forEach((s) => obs.observe(s));
  }

  /* ---------- events ---------- */
  function setLang(l) {
    state.lang = l; localStorage.setItem("lang", l);
    const u = new URL(location.href); u.searchParams.set("lang", l); history.replaceState(null, "", u);
    renderAll(); observeReveal();
    if ($("#viewer").open && state.viewer >= 0) openViewer(state.viewer);
  }

  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("button, a");
    if (!el) return;
    if (el.dataset.lang) return setLang(el.dataset.lang);
    if (el.dataset.expFilter) {
      const k = el.dataset.expFilter;
      state.filter = k === "all" ? { type: "all" } : { type: "group", value: k };
      renderExperience(); observeReveal(); return;
    }
    if (el.dataset.skill) {
      const s = el.dataset.skill;
      state.filter = state.filter.type === "skill" && state.filter.value === s ? { type: "all" } : { type: "skill", value: s };
      renderExperience(); observeReveal();
      if (!el.closest("#experience")) $("#experience").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (el.dataset.expand) {
      const id = el.dataset.expand;
      state.expanded.has(id) ? state.expanded.delete(id) : state.expanded.add(id);
      renderExperience(); observeReveal(); return;
    }
    if (el.dataset.docCat) { state.docCat = el.dataset.docCat; renderDocs(); observeReveal(); return; }
    if (el.dataset.doc) return openViewer(+el.dataset.doc);
    if (el.dataset.v === "close") return $("#viewer").close();
    if (el.dataset.v === "prev") return stepViewer(-1);
    if (el.dataset.v === "next") return stepViewer(1);
    if (el.dataset.copy) {
      navigator.clipboard?.writeText(el.dataset.copy).then(() => {
        el.classList.add("ok"); el.title = T().copied; setTimeout(() => el.classList.remove("ok"), 1400);
      }); return;
    }
    if (el.id === "vcard") return downloadVCard();
    if (el.id === "foot-print") return window.print();
    if (el.id === "menu-btn") {
      const open = document.body.classList.toggle("menu-open");
      el.setAttribute("aria-expanded", String(open)); return;
    }
    if (el.matches("[data-nav]")) document.body.classList.remove("menu-open");
  });

  const viewer = $("#viewer");
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("close", () => { state.viewer = -1; viewer.innerHTML = ""; });
  document.addEventListener("keydown", (e) => {
    if (!viewer.open) return;
    if (e.key === "ArrowLeft") stepViewer(-1);
    if (e.key === "ArrowRight") stepViewer(1);
  });

  const header = $(".topbar");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 8), { passive: true });

  renderAll(); observeReveal(); scrollSpy(); loadDocs();
})();
