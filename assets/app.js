(() => {
  "use strict";

  const LANGS = ["uk", "en", "de"];
  const VIEWS = ["profile", "experience", "skills", "education"]; // "documents" tab hidden for now; code kept
  const UI = {
    uk: {
      htmlTitle: "Тарас Оленчин — Адміністрування · ІТ · Дані",
      metaDesc: "Інтерактивне резюме Тараса Оленчина: понад 12 років досвіду в державному управлінні, ІТ-підтримці та управлінні даними.",
      nav: { profile: "Профіль", experience: "Досвід", skills: "Навички", education: "Освіта", documents: "Документи" },
      openToWork: "Відкритий до нових пропозицій",
      cvTitle: "Резюме (PDF)",
      cvHint: "Оберіть мовну версію",
      langNames: { de: "Deutsch", en: "English", uk: "Українська" },
      contacts: "Контакти",
      profileTitle: "Коротко про мене",
      focusTitle: "Ключові напрями",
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
      skillsTitle: "Компетенції",
      skillsHint: "Натисніть на навичку — побачите, де саме я її застосовував.",
      langsTitle: "Мови",
      licenseTitle: "Посвідчення водія",
      eduTitle: "Освіта та підвищення кваліфікації",
      docsTitle: "Дипломи, сертифікати та рекомендації",
      docsIntro: "Скан-копії документів. Натисніть на документ, щоб переглянути його.",
      docsEmpty: "Документи незабаром з’являться тут.",
      docsAll: "Усі",
      cats: { diplomas: "Дипломи", certificates: "Сертифікати", references: "Рекомендаційні листи", completion: "Документи про закінчення", clearance: "Довідки про несудимість", languages: "Мовні сертифікати", other: "Інше" },
      open: "Відкрити в новій вкладці",
      download: "Завантажити",
      close: "Закрити",
      prev: "Попередній",
      next: "Наступний",
      pdfFallback: "Якщо документ не відображається, відкрийте його в новій вкладці.",
      acc: {
        intro: "Скан-копії моїх документів я надаю на запит — так я дбаю про захист особистих даних.",
        lockedTitle: "Документи доступні на запит",
        lockedText: "Залиште, будь ласка, своє ім’я та електронну адресу. Щойно я підтверджу запит, ви отримаєте лист з особистим посиланням для перегляду (діє 7 днів).",
        requestBtn: "Запросити доступ",
        formTitle: "Запит на доступ до документів",
        formIntro: "Дякую за інтерес до моєї кандидатури! Будь ласка, представтеся — після підтвердження я надішлю вам посилання на документи.",
        name: "Ваше ім’я", company: "Компанія / організація", email: "Електронна пошта", message: "Повідомлення",
        optional: "необов’язково", required: "обов’язкове поле",
        messagePh: "Наприклад: вакансія, на яку ви розглядаєте мою кандидатуру",
        privacy: "Ваші дані використовуються лише для розгляду цього запиту й нікому не передаються.",
        send: "Надіслати запит", sending: "Надсилаю…", cancel: "Скасувати",
        errName: "Будь ласка, вкажіть ваше ім’я.",
        errEmail: "Будь ласка, вкажіть коректну електронну адресу.",
        errDuplicate: "Запит із цієї адреси вже надіслано. Дякую за терпіння — я відповім найближчим часом.",
        errBusy: "Зараз надходить забагато запитів. Будь ласка, спробуйте трохи пізніше.",
        errSend: (m) => `На жаль, не вдалося надіслати запит. Будь ласка, спробуйте ще раз або напишіть мені на ${m}.`,
        sentTitle: "Дякую! Запит надіслано",
        sent: (n, m) => `${n}, дякую за ваш запит. Щойно я його підтверджу, на адресу ${m} надійде лист із посиланням на документи.`,
        done: "Зрозуміло",
        granted: (n, d) => `${n ? n + ", вітаю! " : ""}Доступ до документів надано до ${d}. Дякую за інтерес до моєї кандидатури!`,
        expired: "Термін дії вашого посилання минув. Ви можете надіслати новий запит — я з радістю його розгляну.",
        invalid: "Посилання недійсне або доступ уже закрито. Ви можете надіслати новий запит.",
        loading: "Завантажую документ…",
        loadErr: "Не вдалося завантажити документ. Спробуйте ще раз трохи пізніше.",
        locked: "Доступ на запит"
      },
      email: "Електронна пошта",
      phone: "Телефон",
      address: "Адреса",
      birthdate: "Дата народження",
      nationality: "Громадянство",
      copy: "Копіювати",
      copied: "Скопійовано",
      writeEmail: "Написати лист",
      vcard: "Зберегти контакт (vCard)",
      yr: "р.", mo: "міс."
    },
    en: {
      htmlTitle: "Taras Olenchyn — Administration · IT · Data",
      metaDesc: "Interactive CV of Taras Olenchyn: 12+ years of experience in public administration, IT support and data management.",
      nav: { profile: "Profile", experience: "Experience", skills: "Skills", education: "Education", documents: "Documents" },
      openToWork: "Open to new opportunities",
      cvTitle: "CV (PDF)",
      cvHint: "Choose a language version",
      langNames: { de: "Deutsch", en: "English", uk: "Українська" },
      contacts: "Contact",
      profileTitle: "About me",
      focusTitle: "Key areas",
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
      skillsTitle: "Competencies",
      skillsHint: "Click a skill to see where I applied it.",
      langsTitle: "Languages",
      licenseTitle: "Driving licence",
      eduTitle: "Education & training",
      docsTitle: "Diplomas, certificates & references",
      docsIntro: "Scanned copies. Click a document to view it.",
      docsEmpty: "Documents will be available here soon.",
      docsAll: "All",
      cats: { diplomas: "Diplomas", certificates: "Certificates", references: "Letters of reference", completion: "Completion documents", clearance: "Certificates of good conduct", languages: "Language certificates", other: "Other" },
      open: "Open in new tab",
      download: "Download",
      close: "Close",
      prev: "Previous",
      next: "Next",
      pdfFallback: "If the document does not display, open it in a new tab.",
      acc: {
        intro: "To protect my personal data, I share scanned copies of my documents on request.",
        lockedTitle: "Documents available on request",
        lockedText: "Please leave your name and e-mail address. As soon as I confirm your request, you will receive an e-mail with a personal link to view them (valid for 7 days).",
        requestBtn: "Request access",
        formTitle: "Request access to documents",
        formIntro: "Thank you for your interest in my application! Please introduce yourself — once I confirm, I will send you a link to the documents.",
        name: "Your name", company: "Company / organisation", email: "E-mail", message: "Message",
        optional: "optional", required: "required",
        messagePh: "For example: the position you are considering me for",
        privacy: "Your details are used only to process this request and are never shared.",
        send: "Send request", sending: "Sending…", cancel: "Cancel",
        errName: "Please enter your name.",
        errEmail: "Please enter a valid e-mail address.",
        errDuplicate: "A request from this address has already been sent. Thank you for your patience — I will reply shortly.",
        errBusy: "There are too many requests right now. Please try again a little later.",
        errSend: (m) => `Unfortunately, the request could not be sent. Please try again or write to me at ${m}.`,
        sentTitle: "Thank you! Your request has been sent",
        sent: (n, m) => `Thank you, ${n}. As soon as I confirm your request, you will receive an e-mail at ${m} with a link to the documents.`,
        done: "OK",
        granted: (n, d) => `${n ? "Welcome, " + n + "! " : ""}You have access to my documents until ${d}. Thank you for your interest in my application!`,
        expired: "Your link has expired. You are welcome to send a new request — I will be glad to review it.",
        invalid: "This link is not valid or access has been closed. You are welcome to send a new request.",
        loading: "Loading document…",
        loadErr: "The document could not be loaded. Please try again a little later.",
        locked: "On request"
      },
      email: "Email",
      phone: "Phone",
      address: "Address",
      birthdate: "Date of birth",
      nationality: "Nationality",
      copy: "Copy",
      copied: "Copied",
      writeEmail: "Send an email",
      vcard: "Save contact (vCard)",
      yr: "yr", mo: "mo"
    },
    de: {
      htmlTitle: "Taras Olenchyn — Verwaltung · IT · Daten",
      metaDesc: "Interaktiver Lebenslauf von Taras Olenchyn: über 12 Jahre Erfahrung in öffentlicher Verwaltung, IT-Support und Datenmanagement.",
      nav: { profile: "Profil", experience: "Erfahrung", skills: "Kenntnisse", education: "Bildung", documents: "Dokumente" },
      openToWork: "Offen für neue Herausforderungen",
      cvTitle: "Lebenslauf (PDF)",
      cvHint: "Sprachversion wählen",
      langNames: { de: "Deutsch", en: "English", uk: "Українська" },
      contacts: "Kontakt",
      profileTitle: "Kurzprofil",
      focusTitle: "Schwerpunkte",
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
      skillsTitle: "Kernkompetenzen",
      skillsHint: "Klicken Sie auf eine Kenntnis, um zu sehen, wo ich sie eingesetzt habe.",
      langsTitle: "Sprachen",
      licenseTitle: "Führerschein",
      eduTitle: "Aus- und Weiterbildung",
      docsTitle: "Zeugnisse & Zertifikate",
      docsIntro: "Gescannte Unterlagen. Klicken Sie auf ein Dokument, um es zu öffnen.",
      docsEmpty: "Die Dokumente werden in Kürze hier bereitgestellt.",
      docsAll: "Alle",
      cats: { diplomas: "Diplome", certificates: "Zertifikate", references: "Arbeitszeugnisse", completion: "Abschlussdokumente", clearance: "Führungszeugnisse", languages: "Sprachzertifikate", other: "Sonstiges" },
      open: "In neuem Tab öffnen",
      download: "Herunterladen",
      close: "Schließen",
      prev: "Zurück",
      next: "Weiter",
      pdfFallback: "Falls das Dokument nicht angezeigt wird, öffnen Sie es in einem neuen Tab.",
      acc: {
        intro: "Zum Schutz meiner persönlichen Daten stelle ich Kopien meiner Unterlagen gerne auf Anfrage zur Verfügung.",
        lockedTitle: "Unterlagen auf Anfrage",
        lockedText: "Bitte hinterlassen Sie Ihren Namen und Ihre E-Mail-Adresse. Sobald ich Ihre Anfrage bestätigt habe, erhalten Sie eine E-Mail mit einem persönlichen Link (7 Tage gültig).",
        requestBtn: "Zugang anfragen",
        formTitle: "Zugang zu meinen Unterlagen anfragen",
        formIntro: "Vielen Dank für Ihr Interesse an meiner Bewerbung! Bitte stellen Sie sich kurz vor — nach meiner Bestätigung sende ich Ihnen den Link zu den Unterlagen.",
        name: "Ihr Name", company: "Unternehmen / Organisation", email: "E-Mail-Adresse", message: "Nachricht",
        optional: "optional", required: "Pflichtfeld",
        messagePh: "Zum Beispiel: die Stelle, für die Sie mich in Betracht ziehen",
        privacy: "Ihre Angaben werden ausschließlich zur Bearbeitung dieser Anfrage verwendet und nicht weitergegeben.",
        send: "Anfrage senden", sending: "Wird gesendet…", cancel: "Abbrechen",
        errName: "Bitte geben Sie Ihren Namen an.",
        errEmail: "Bitte geben Sie eine gültige E-Mail-Adresse an.",
        errDuplicate: "Von dieser Adresse wurde bereits eine Anfrage gesendet. Vielen Dank für Ihre Geduld — ich melde mich in Kürze.",
        errBusy: "Derzeit gehen sehr viele Anfragen ein. Bitte versuchen Sie es etwas später erneut.",
        errSend: (m) => `Die Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie mir an ${m}.`,
        sentTitle: "Vielen Dank! Ihre Anfrage wurde gesendet",
        sent: (n, m) => `Vielen Dank, ${n}. Sobald ich Ihre Anfrage bestätigt habe, erhalten Sie an ${m} eine E-Mail mit dem Link zu den Unterlagen.`,
        done: "Schließen",
        granted: (n, d) => `${n ? "Willkommen, " + n + "! " : ""}Sie haben bis zum ${d} Zugang zu meinen Unterlagen. Vielen Dank für Ihr Interesse an meiner Bewerbung!`,
        expired: "Ihr Link ist abgelaufen. Gerne können Sie eine neue Anfrage senden — ich prüfe sie umgehend.",
        invalid: "Dieser Link ist ungültig oder der Zugang wurde beendet. Gerne können Sie eine neue Anfrage senden.",
        loading: "Dokument wird geladen…",
        loadErr: "Das Dokument konnte nicht geladen werden. Bitte versuchen Sie es später erneut.",
        locked: "Auf Anfrage"
      },
      email: "E-Mail",
      phone: "Telefon",
      address: "Adresse",
      birthdate: "Geburtsdatum",
      nationality: "Staatsangehörigkeit",
      copy: "Kopieren",
      copied: "Kopiert",
      writeEmail: "E-Mail schreiben",
      vcard: "Kontakt speichern (vCard)",
      yr: "J.", mo: "Mon."
    }
  };

  const CATS = ["diplomas", "certificates", "references", "completion", "clearance", "languages", "other"];
  let D; // CV content, loaded from data/cv.json (edited via admin.html)
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = {
    lang: detectLang(),
    view: VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "profile",
    filter: { type: "all" }, docCat: "all", docs: [], docsLoaded: false,
    cv: {}, viewer: -1, expanded: new Set(),
    // documents on request: endpoint = Google Apps Script web app (documents/access.json); empty → open documents
    acc: { endpoint: "", token: "", status: "", exp: 0, name: "", form: null }
  };

  /* a personal link from the approval e-mail: ?access=TOKEN → remember it, then tidy the address bar */
  (() => {
    const u = new URL(location.href), tok = u.searchParams.get("access");
    try {
      if (tok) { localStorage.setItem("doc_access", tok); u.searchParams.delete("access"); history.replaceState(null, "", u); }
      state.acc.token = localStorage.getItem("doc_access") || "";
    } catch { state.acc.token = tok || ""; }
  })();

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
  const fmtYM = (ym) => (ym ? (ym.length > 4 ? `${ym.slice(5, 7)}/${ym.slice(0, 4)}` : ym) : T().present);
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
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M8.5 13 7 21l5-3 5 3-1.5-8"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    lang: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
  };
  const icon = (n, cls = "i") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;

  /* ================= SIDEBAR ================= */
  function renderSide() {
    const p = D.person, t = T();
    // CV versions: the current language first
    const order = [state.lang, ...LANGS.filter((l) => l !== state.lang)].filter((l) => state.cv[l]);
    const cvBtns = order.map((l, i) => `
      <a class="cv-btn${i === 0 ? " primary" : ""}" href="${esc(state.cv[l].file)}" download="${esc(state.cv[l].file.split("/").pop())}" lang="${l}">
        ${icon("download")}<span><b>${esc(t.langNames[l])}</b><small>PDF ↓</small></span>
      </a>`).join("");

    const row = (ic, label, value, href, copy) => `
      <li>
        <span class="c-ic">${icon(ic)}</span>
        <span class="c-txt"><small>${esc(label)}</small>${href ? `<a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(value)}</a>` : `<span>${esc(value)}</span>`}</span>
        ${copy ? `<button class="icon-btn sm" data-copy="${esc(value)}" title="${esc(t.copy)}" aria-label="${esc(t.copy)}">${icon("copy")}</button>` : ""}
      </li>`;

    $("#side").innerHTML = `
      <div class="id-card">
        <img class="avatar" src="${p.photo}" alt="${esc(L(p.name))}" width="468" height="494">
        <h1>${esc(L(p.name))}</h1>
      </div>
      <p class="headline">${esc(L(p.headline))}</p>

      <div class="cv-block">
        <p class="side-label">${esc(t.cvTitle)}</p>
        <div class="cv-list">${cvBtns}</div>
      </div>

      <details class="contacts" ${matchMedia("(min-width: 901px)").matches ? "open" : ""}>
        <summary class="side-label">${esc(t.contacts)}${icon("chevron", "i chev")}</summary>
        <ul class="contact-list">
          ${row("mail", t.email, p.email, `mailto:${p.email}`, true)}
          ${row("phone", t.phone, p.phone, `tel:${p.phoneIntl}`, true)}
          ${row("in", "LinkedIn", "linkedin.com/in/tarasolenchyn", p.linkedin)}
          ${row("pin", t.address, p.address, `https://maps.google.com/?q=${encodeURIComponent(p.address)}`)}
          ${row("cake", t.birthdate, p.birthdate)}
          ${row("flag", t.nationality, L(p.nationality))}
        </ul>
        <div class="side-actions">
          <a class="btn sm" href="mailto:${p.email}">${icon("mail")}<span>${esc(t.writeEmail)}</span></a>
          <button class="btn sm ghost" id="vcard">${icon("user")}<span>vCard</span></button>
        </div>
      </details>`;
  }

  /* ================= TABS ================= */
  function renderTabs() {
    const t = T();
    $("#tabs").innerHTML = VIEWS.map((v) => {
      const on = v === state.view;
      const badge = v === "documents" && state.docs.length ? `<em>${state.docs.length}</em>` : "";
      return `<button role="tab" id="tab-${v}" aria-controls="view" aria-selected="${on}" tabindex="${on ? 0 : -1}" data-view="${v}" class="${on ? "on" : ""}">${esc(t.nav[v])}${badge}</button>`;
    }).join("");
  }

  function renderView() {
    const v = $("#view");
    v.setAttribute("aria-labelledby", `tab-${state.view}`);
    v.innerHTML = ({ profile, experience, skills, education, documents })[state.view]();
    v.classList.remove("enter"); void v.offsetWidth; v.classList.add("enter");
  }

  function go(view, { focus = false } = {}) {
    state.view = view;
    history.replaceState(null, "", `${location.pathname}${location.search}#${view}`);
    renderTabs(); renderView();
    $("#view").scrollTop = 0;
    if (matchMedia("(max-width: 900px)").matches) $(".panel-top").scrollIntoView({ block: "start" });
    if (focus) $(`#tab-${view}`).focus();
  }

  const head = (title, hint = "") => `<header class="view-head"><h2>${esc(title)}</h2>${hint ? `<p class="hint">${esc(hint)}</p>` : ""}</header>`;

  /* ---------- views ---------- */
  function profile() {
    const t = T();
    return `
      ${head(t.profileTitle)}
      <p class="lead">${esc(L(D.summary))}</p>
      <ul class="stats">${D.stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(L(s.label))}</span></li>`).join("")}</ul>
      <h3 class="sub">${esc(t.focusTitle)}</h3>
      <div class="cards">
        ${D.highlights.map((h) => `
          <article class="card">
            <div class="card-ic">${icon(h.icon)}</div>
            <div><h4>${esc(L(h.title))}</h4><p>${esc(L(h.text))}</p></div>
          </article>`).join("")}
      </div>`;
  }

  const skillLabel = (id) => {
    for (const g of D.skillGroups) for (const s of g.skills) if (s.id === id) return L(s.label);
    return id;
  };

  function experience() {
    const t = T(), f = state.filter;
    const list = D.experience.filter((e) =>
      f.type === "all" ? true : f.type === "group" ? e.group === f.value : e.skills.includes(f.value));
    const chips = [["all", t.filterAll], ["core", t.filterCore], ["other", t.filterOther]].map(([k, lbl]) => {
      const active = (k === "all" && f.type === "all") || (f.type === "group" && f.value === k);
      return `<button class="chip${active ? " on" : ""}" data-exp-filter="${k}" aria-pressed="${active}">${esc(lbl)}</button>`;
    }).join("");
    const skillChip = f.type === "skill"
      ? `<span class="chip on skill-active">${esc(t.filterSkill)}: ${esc(skillLabel(f.value))}<button class="chip-x" data-exp-filter="all" aria-label="${esc(t.clearFilter)}">${icon("x")}</button></span>`
      : "";
    const block = (items) => `<ol class="timeline">${items.length ? items.map(expItem).join("") : `<li class="empty">${esc(t.noMatch)}</li>`}</ol>`;
    const body = f.type === "all"
      ? [["core", t.filterCore], ["other", t.filterOther]].map(([g, lbl]) =>
          `<h3 class="sub">${esc(lbl)}</h3>${block(list.filter((e) => e.group === g))}`).join("")
      : block(list);
    return `${head(t.expTitle)}<div class="filters" role="toolbar">${chips}${skillChip}</div>${body}`;
  }

  function expItem(e) {
    const t = T();
    const total = e.periods.reduce((s, p) => s + monthsBetween(p[0], p[1]), 0);
    const bullets = L(e.bullets) || [];
    const open = state.expanded.has(e.id);
    const shown = open ? bullets : bullets.slice(0, 2);
    const current = e.periods.some((p) => p[1] === null);
    return `
      <li class="t-item ${e.group}${e.compact ? " compact" : ""}${current ? " current" : ""}">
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

  function skills() {
    const t = T(), p = D.person;
    return `
      ${head(t.skillsTitle, t.skillsHint)}
      <div class="skill-grid">
        ${D.skillGroups.map((g) => `
          <article class="skill-group">
            <h3>${esc(L(g.title))}</h3>
            <div class="tags">${g.skills.map((s) => D.experience.some((e) => e.skills.includes(s.id))
              ? `<button class="tag" data-skill="${s.id}">${esc(L(s.label))}</button>`
              : `<span class="tag static">${esc(L(s.label))}</span>`).join("")}</div>
          </article>`).join("")}
      </div>
      <div class="two-col">
        <article class="panel-box">
          <h3>${icon("lang")}${esc(t.langsTitle)}</h3>
          <ul class="langs">
            ${D.languages.map((l) => `
              <li>
                <div class="l-top"><strong>${esc(L(l.name))}</strong><span>${esc(L(l.level))}</span></div>
                <div class="bar"><span style="--w:${l.value}%"></span></div>
              </li>`).join("")}
          </ul>
        </article>
        <article class="panel-box">
          <h3>${icon("car")}${esc(t.licenseTitle)}</h3>
          <p class="license">${esc(L(p.license))}</p>
        </article>
      </div>`;
  }

  function education() {
    const t = T();
    const ic = { degree: "cap", training: "award", language: "lang", school: "book" };
    return `
      ${head(t.eduTitle)}
      <ol class="edu">
        ${D.education.map((e) => `
          <li class="edu-item ${e.kind}">
            <div class="edu-ic">${icon(ic[e.kind] || "award")}</div>
            <div>
              <p class="edu-when">${esc(fmtPeriod(e.period))}</p>
              <h3>${esc(L(e.title))}</h3>
              <p class="org">${esc(L(e.org))}</p>
              ${L(e.note) ? `<p class="note">${esc(L(e.note))}</p>` : ""}
            </div>
          </li>`).join("")}
      </ol>`;
  }

  /* ---------- documents ---------- */
  const docTitle = (d) => L(d.title) || d.name;
  const docMeta = (d) => [L(d.issuer), d.date ? fmtYM(d.date) : ""].filter(Boolean).join(" · ");

  function documents() {
    const t = T();
    const present = CATS.filter((c) => state.docs.some((d) => d.category === c));
    if (state.docCat !== "all" && !present.includes(state.docCat)) state.docCat = "all";
    const list = state.docs.filter((d) => state.docCat === "all" || d.category === state.docCat);
    const chips = state.docs.length
      ? [["all", t.docsAll, state.docs.length], ...present.map((c) => [c, t.cats[c], state.docs.filter((d) => d.category === c).length])]
          .map(([k, lbl, n]) => `<button class="chip${state.docCat === k ? " on" : ""}" data-doc-cat="${k}" aria-pressed="${state.docCat === k}">${esc(lbl)} <em>${n}</em></button>`).join("")
      : "";
    const grid = list.length ? `<div class="doc-grid">${list.map((d) => {
      const i = state.docs.indexOf(d);
      return `
        <button class="doc${d.locked ? " locked" : ""}" data-doc="${i}">
          <span class="doc-thumb ${d.type}">
            ${d.thumbUrl || (d.type === "image" && d.url)
              ? `<img src="${esc(d.thumbUrl || d.url)}" alt="" loading="lazy">${d.locked ? `<b class="badge lock">${icon("lock")}${esc(t.acc.locked)}</b>` : d.type === "pdf" ? '<b class="badge">PDF</b>' : ""}`
              : `${icon(d.locked ? "lock" : "file", "i big")}<b>${d.locked ? esc(t.acc.locked) : "PDF"}</b>`}
          </span>
          <span class="doc-info">
            <span class="doc-cat">${esc(t.cats[d.category] || d.category)}</span>
            <strong>${esc(docTitle(d))}</strong>
            ${docMeta(d) ? `<small>${esc(docMeta(d))}</small>` : ""}
          </span>
        </button>`;
    }).join("")}</div>`
      : state.docsLoaded ? `<div class="docs-empty">${icon("file", "i big")}<p>${esc(t.docsEmpty)}</p></div>` : `<div class="docs-empty"><span class="spinner"></span></div>`;
    return `${head(t.docsTitle, state.acc.endpoint ? t.acc.intro : t.docsIntro)}${accessBanner()}${chips ? `<div class="filters">${chips}</div>` : ""}${grid}`;
  }

  const fmtDay = (ms) => new Date(ms).toLocaleDateString({ uk: "uk-UA", en: "en-GB", de: "de-DE" }[state.lang], { day: "numeric", month: "long", year: "numeric" });

  function accessBanner() {
    const a = state.acc, t = T().acc;
    if (!a.endpoint || !state.docsLoaded) return "";
    if (a.status === "granted") return `<div class="acc-banner ok">${icon("shield")}<p>${esc(t.granted(a.name, fmtDay(a.exp)))}</p></div>`;
    const note = a.status === "expired" ? t.expired : a.status === "invalid" ? t.invalid : "";
    return `<div class="acc-banner">
        <span class="acc-ic">${icon("lock")}</span>
        <div><h3>${esc(t.lockedTitle)}</h3>${note ? `<p class="acc-note">${esc(note)}</p>` : ""}<p>${esc(t.lockedText)}</p></div>
        <button class="btn primary" data-acc="open">${icon("mail")}<span>${esc(t.requestBtn)}</span></button>
      </div>`;
  }

  /* Documents = files in documents/files/<category>/ of the GitHub repo
     (listed live via the public GitHub API, so files uploaded on github.com appear at once)
     + optional titles/dates from documents/meta.json. If the API is unreachable, meta.json alone is used. */
  const REPO_API = "https://api.github.com/repos/TarasOlenchyn/TarasOlenchyn.github.io/git/trees/main?recursive=1";
  const DOC_EXT = { pdf: "pdf", jpg: "image", jpeg: "image", png: "image", webp: "image", gif: "image" };
  const href = (p) => "documents/" + p.split("/").map(encodeURIComponent).join("/");

  const api = (params) => fetch(`${state.acc.endpoint}?${new URLSearchParams(params)}`).then((r) => r.json());
  const apiPost = (body) => fetch(state.acc.endpoint, {
    method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body)
  }).then((r) => r.json());

  async function loadDocs() {
    const [meta, cfg] = await Promise.all([
      fetch("documents/meta.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).catch(() => ({})),
      fetch("documents/access.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : {})).catch(() => ({}))
    ]);
    const a = state.acc;
    a.endpoint = String(cfg.endpoint || "").trim();
    let keys = null, granted = null;
    if (a.endpoint) {
      // documents live in a private Google Drive folder; the list is public, the files only with an approved link
      const [cat, list] = await Promise.all([
        api({ action: "catalog" }).catch(() => null),
        a.token ? api({ action: "list", token: a.token }).catch(() => null) : null
      ]);
      if (list?.ok) { granted = list; Object.assign(a, { status: "granted", exp: list.exp, name: list.name }); }
      else if (list && (list.error === "expired" || list.error === "invalid")) {
        a.status = list.error; a.token = "";
        try { localStorage.removeItem("doc_access"); } catch {}
      }
      keys = granted ? granted.files.map((f) => f.path) : cat?.ok ? cat.files.map((f) => f.path) : null;
    } else {
      const tree = await fetch(REPO_API).then((r) => (r.ok ? r.json() : null)).catch(() => null);
      if (tree?.tree) keys = tree.tree.filter((n) => n.type === "blob" && n.path.startsWith("documents/files/")).map((n) => n.path.slice(10));
    }
    keys ||= Object.keys(meta).filter((k) => k.startsWith("files/"));
    const byPath = new Map((granted?.files || []).map((f) => [f.path, f]));
    keys = keys.filter((k) => DOC_EXT[k.split(".").pop().toLowerCase()]);
    const items = keys.map((k) => {
      const m = meta[k] || {};
      const parts = k.split("/");
      let stem = parts[parts.length - 1].replace(/\.[^.]+$/, "");
      let date = m.date || "";
      const dm = stem.match(/^(\d{4})-(\d{2})[-_ ]?(.*)$/);
      if (dm) { date ||= `${dm[1]}-${dm[2]}`; stem = dm[3] || stem; }
      const name = stem.replace(/[_-]+/g, " ").trim();
      const g = byPath.get(k);
      return {
        path: k, url: a.endpoint ? "" : href(k), fileId: g?.id || "", locked: !!a.endpoint && !g,
        thumbUrl: g?.thumb || (m.thumb ? href(m.thumb) : ""),
        type: DOC_EXT[k.split(".").pop().toLowerCase()],
        category: CATS.includes(parts[1]) ? parts[1] : "other",
        name: name.charAt(0).toUpperCase() + name.slice(1),
        title: m.title || {}, issuer: m.issuer || "", date, order: m.order || 0
      };
    });
    state.docs = CATS.flatMap((c) => items.filter((d) => d.category === c)
      .sort((a, b) => b.order - a.order || (b.date || "").localeCompare(a.date || "")));
    state.docsLoaded = true;
    renderTabs();
    if (state.view === "documents") renderView();
  }

  /* CV language versions: cv/cv.json → { "de": { "file": "cv/…pdf", "updated": "2026-12" }, … } */
  async function loadCv() {
    try {
      const r = await fetch("cv/cv.json", { cache: "no-cache" });
      if (!r.ok) throw 0;
      const j = await r.json();
      state.cv = Object.fromEntries(Object.entries(j).filter(([l, v]) => LANGS.includes(l) && v?.file));
    } catch { state.cv = {}; }
    renderSide();
  }

  /* ---------- viewer ---------- */
  /* a document from Google Drive, fetched in parts and kept as a local blob: URL */
  async function fetchDoc(d) {
    if (d.url || d.loading) return;
    d.loading = true; d.failed = false;
    try {
      const chunks = [];
      let part = 0, parts = 1, mime = "application/pdf";
      do {
        const r = await api({ action: "file", token: state.acc.token, id: d.fileId, part });
        if (!r.ok) throw new Error(r.error);
        parts = r.parts; mime = r.mime;
        chunks.push(Uint8Array.from(atob(r.data), (c) => c.charCodeAt(0)));
      } while (++part < parts);
      d.url = URL.createObjectURL(new Blob(chunks, { type: mime }));
    } catch (e) {
      console.warn(e); d.failed = true;
    } finally { d.loading = false; }
    const i = state.docs.indexOf(d);
    if (state.viewer === i && $("#viewer").open) openViewer(i);
  }

  function openViewer(i) {
    const d = state.docs[i], t = T(), dlg = $("#viewer");
    if (d.locked) return openRequest();
    state.viewer = i;
    if (!d.url && d.fileId) fetchDoc(d);
    const fname = d.path.split("/").pop();
    const body = !d.url
      ? `<div class="v-wait">${d.failed ? `${icon("file", "i big")}<p>${esc(t.acc.loadErr)}</p>` : `<span class="spinner"></span><p>${esc(t.acc.loading)}</p>`}</div>`
      : d.type === "image"
      ? `<img src="${esc(d.url)}" alt="${esc(docTitle(d))}">`
      : `<iframe src="${esc(d.url)}#view=FitH" title="${esc(docTitle(d))}"></iframe><p class="pdf-hint">${esc(t.pdfFallback)}</p>`;
    dlg.innerHTML = `
      <div class="v-bar">
        <div class="v-title"><span class="doc-cat">${esc(t.cats[d.category] || "")}</span><strong>${esc(docTitle(d))}</strong>${docMeta(d) ? `<small>${esc(docMeta(d))}</small>` : ""}</div>
        <div class="v-actions">
          ${d.url ? `<a class="icon-btn" href="${esc(d.url)}" target="_blank" rel="noopener" title="${esc(t.open)}" aria-label="${esc(t.open)}">${icon("ext")}</a>
          <a class="icon-btn" href="${esc(d.url)}" download="${esc(fname)}" title="${esc(t.download)}" aria-label="${esc(t.download)}">${icon("download")}</a>` : ""}
          <button class="icon-btn" data-v="close" title="${esc(t.close)}" aria-label="${esc(t.close)}">${icon("x")}</button>
        </div>
      </div>
      <div class="v-body ${d.type}">${body}</div>
      ${viewable().length > 1 ? `
        <button class="v-nav prev" data-v="prev" aria-label="${esc(t.prev)}">${icon("left")}</button>
        <button class="v-nav next" data-v="next" aria-label="${esc(t.next)}">${icon("right")}</button>` : ""}`;
    if (!dlg.open) dlg.showModal();
  }
  const viewable = () => state.docs.filter((d) => !d.locked);
  const stepViewer = (s) => {
    const v = viewable(); if (!v.length) return;
    const k = v.indexOf(state.docs[state.viewer]);
    openViewer(state.docs.indexOf(v[(k + s + v.length) % v.length]));
  };

  /* ---------- request access form ---------- */
  function openRequest() {
    const dlg = $("#request");
    state.acc.form ||= { name: "", company: "", email: "", message: "", sent: false, err: "" };
    renderRequest();
    if (!dlg.open) dlg.showModal();
    setTimeout(() => $("#rq-name")?.focus(), 30);
  }

  function readRequest() {
    const f = state.acc.form;
    if (!f || f.sent || !$("#rq-name")) return;
    ["name", "company", "email", "message"].forEach((k) => (f[k] = $(`#rq-${k}`).value));
  }

  function renderRequest() {
    const f = state.acc.form, t = T().acc, dlg = $("#request");
    if (f.sent) {
      dlg.innerHTML = `<div class="rq sent">
          <span class="acc-ic big">${icon("mail")}</span>
          <h2>${esc(t.sentTitle)}</h2>
          <p>${esc(t.sent(f.name.trim(), f.email.trim()))}</p>
          <button class="btn primary" data-acc="close">${esc(t.done)}</button>
        </div>`;
      return;
    }
    const opt = `<small>${esc(t.optional)}</small>`;
    dlg.innerHTML = `<form class="rq" id="rq-form" novalidate>
        <div class="rq-head"><h2>${esc(t.formTitle)}</h2>
          <button type="button" class="icon-btn" data-acc="close" aria-label="${esc(T().close)}">${icon("x")}</button></div>
        <p class="rq-intro">${esc(t.formIntro)}</p>
        <div class="rq-pair">
        <label><span>${esc(t.name)} <b aria-hidden="true">*</b></span><input id="rq-name" name="name" autocomplete="name" maxlength="100" required value="${esc(f.name)}"></label>
        <label><span>${esc(t.email)} <b aria-hidden="true">*</b></span><input id="rq-email" name="email" type="email" autocomplete="email" maxlength="150" required value="${esc(f.email)}"></label></div>
        <label><span>${esc(t.company)} ${opt}</span><input id="rq-company" name="company" autocomplete="organization" maxlength="150" value="${esc(f.company)}"></label>
        <label><span>${esc(t.message)} ${opt}</span><textarea id="rq-message" name="message" rows="2" maxlength="1500" placeholder="${esc(t.messagePh)}">${esc(f.message)}</textarea></label>
        <input class="hp" name="website" id="rq-website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <p class="rq-privacy">${icon("shield")}<span>${esc(t.privacy)}</span></p>
        <p class="rq-err" role="alert">${esc(f.err)}</p>
        <div class="rq-actions">
          <button type="button" class="btn ghost" data-acc="close">${esc(t.cancel)}</button>
          <button type="submit" class="btn primary" id="rq-send">${icon("mail")}<span>${esc(t.send)}</span></button>
        </div>
      </form>`;
  }

  async function submitRequest() {
    readRequest();
    const f = state.acc.form, t = T().acc;
    const showErr = (m, field) => { f.err = m; $(".rq-err").textContent = m; if (field) $(field).focus(); };
    if (f.name.trim().length < 2) return showErr(t.errName, "#rq-name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) return showErr(t.errEmail, "#rq-email");
    const btn = $("#rq-send");
    btn.disabled = true; btn.querySelector("span").textContent = t.sending; showErr("");
    try {
      const r = await apiPost({
        action: "request", lang: state.lang, website: $("#rq-website").value,
        name: f.name.trim(), email: f.email.trim(), company: f.company.trim(), message: f.message.trim()
      });
      if (!r.ok) {
        const m = { name: t.errName, email: t.errEmail, duplicate: t.errDuplicate, busy: t.errBusy }[r.error];
        if (m) { btn.disabled = false; btn.querySelector("span").textContent = t.send; return showErr(m); }
        throw new Error(r.error);
      }
      f.sent = true; renderRequest();
    } catch (e) {
      console.warn(e);
      btn.disabled = false; btn.querySelector("span").textContent = t.send;
      showErr(t.errSend(D.person.email));
    }
  }

  function downloadVCard() {
    const p = D.person;
    const v = [
      "BEGIN:VCARD", "VERSION:3.0",
      "N:Olenchyn;Taras;;;", "FN:Taras Olenchyn",
      `TITLE:${p.headline.de}`,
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

  /* ---------- render all / language ---------- */
  function renderAll() {
    const t = T();
    document.documentElement.lang = state.lang;
    document.title = t.htmlTitle;
    $('meta[name="description"]').setAttribute("content", t.metaDesc);
    $$(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    renderSide(); renderTabs(); renderView();
  }

  function setLang(l) {
    state.lang = l; localStorage.setItem("lang", l);
    const u = new URL(location.href); u.searchParams.set("lang", l); history.replaceState(null, "", u);
    renderAll();
    if ($("#viewer").open && state.viewer >= 0) openViewer(state.viewer);
    if ($("#request").open) { readRequest(); renderRequest(); }
  }

  /* ---------- events ---------- */
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("button, a");
    if (!el) return;
    if (el.dataset.lang) return setLang(el.dataset.lang);
    if (el.dataset.view) return go(el.dataset.view);
    if (el.dataset.expFilter) {
      const k = el.dataset.expFilter;
      state.filter = k === "all" ? { type: "all" } : { type: "group", value: k };
      return renderView();
    }
    if (el.dataset.skill) {
      const s = el.dataset.skill;
      state.filter = state.filter.type === "skill" && state.filter.value === s ? { type: "all" } : { type: "skill", value: s };
      return state.view === "experience" ? renderView() : go("experience");
    }
    if (el.dataset.expand) {
      const id = el.dataset.expand;
      state.expanded.has(id) ? state.expanded.delete(id) : state.expanded.add(id);
      return renderView();
    }
    if (el.dataset.docCat) { state.docCat = el.dataset.docCat; return renderView(); }
    if (el.dataset.doc) return openViewer(+el.dataset.doc);
    if (el.dataset.acc === "open") return openRequest();
    if (el.dataset.acc === "close") { $("#request").close(); if (state.acc.form?.sent) state.acc.form = null; return; }
    if (el.dataset.v === "close") return $("#viewer").close();
    if (el.dataset.v === "prev") return stepViewer(-1);
    if (el.dataset.v === "next") return stepViewer(1);
    if (el.dataset.copy) {
      navigator.clipboard?.writeText(el.dataset.copy).then(() => {
        el.classList.add("ok"); el.title = T().copied; setTimeout(() => el.classList.remove("ok"), 1400);
      });
      return;
    }
    if (el.id === "vcard") return downloadVCard();
  });

  // keyboard navigation between tabs (←/→)
  $("#tabs").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = VIEWS.indexOf(state.view) + (e.key === "ArrowRight" ? 1 : -1);
    go(VIEWS[(i + VIEWS.length) % VIEWS.length], { focus: true });
  });
  addEventListener("hashchange", () => {
    const v = location.hash.slice(1);
    if (VIEWS.includes(v) && v !== state.view) go(v);
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "rq-form") { e.preventDefault(); submitRequest(); }
  });
  const request = $("#request");
  request.addEventListener("click", (e) => { if (e.target === request) request.close(); });
  request.addEventListener("close", () => { readRequest(); if (state.acc.form?.sent) state.acc.form = null; });

  const viewer = $("#viewer");
  viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener("close", () => { state.viewer = -1; viewer.innerHTML = ""; });
  document.addEventListener("keydown", (e) => {
    if (!viewer.open) return;
    if (e.key === "ArrowLeft") stepViewer(-1);
    if (e.key === "ArrowRight") stepViewer(1);
  });

  fetch("data/cv.json", { cache: "no-cache" })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((json) => { D = json; renderAll(); loadCv(); loadDocs(); })
    .catch(() => { $("#view").innerHTML = '<p class="hint">Daten konnten nicht geladen werden. Bitte Seite neu laden. / Could not load data — please reload.</p>'; });
})();
