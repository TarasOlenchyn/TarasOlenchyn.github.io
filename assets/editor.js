/* =====================================================================
   Content editor for data/cv.json (all texts of the site, in UA/EN/DE).
   Works after login in admin.html (uses window.ADMIN from admin.js).
   ===================================================================== */
(() => {
  "use strict";
  const PATH = "data/cv.json";
  const LANGS = [["uk", "UA"], ["en", "EN"], ["de", "DE"]];
  const ICONS = [["doc", "Документ"], ["shield", "Щит (безпека)"], ["chart", "Графік (дані)"], ["support", "Монітор (ІТ)"]];

  /* ---- field schema per section ----
     t: text | number | select | check | t3 (3 languages) | t3area | lines3 (bullets per language)
        | periods (list of [from, to|null]) | range ([from, to]) | skills (pick skill ids) | list (nested) */
  const SECTIONS = [
    { key: "person", title: "Особисті дані", kind: "object", fields: [
      { k: "name", label: "Ім’я та прізвище", t: "t3" },
      { k: "headline", label: "Підзаголовок (спеціалізація)", t: "t3" },
      { k: "location", label: "Місто / країна", t: "t3" },
      { k: "email", label: "E-mail", t: "text" },
      { k: "phone", label: "Телефон (як показувати)", t: "text" },
      { k: "phoneIntl", label: "Телефон для дзвінка (+49…)", t: "text" },
      { k: "linkedin", label: "LinkedIn (повне посилання)", t: "text" },
      { k: "address", label: "Адреса", t: "text" },
      { k: "birthdate", label: "Дата народження", t: "text" },
      { k: "nationality", label: "Громадянство", t: "t3" },
      { k: "license", label: "Посвідчення водія", t: "t3" }
    ] },
    { key: "summary", title: "Коротко про мене", kind: "value", field: { label: "Текст профілю", t: "t3area" } },
    { key: "stats", title: "Цифри під профілем", kind: "list", itemTitle: (x) => `${x.value} — ${x.label?.uk || ""}`,
      blank: () => ({ value: "", label: { uk: "", en: "", de: "" } }),
      fields: [{ k: "value", label: "Значення (напр. 12+)", t: "text" }, { k: "label", label: "Підпис", t: "t3" }] },
    { key: "highlights", title: "Ключові напрями", kind: "list", itemTitle: (x) => x.title?.uk || "",
      blank: () => ({ icon: "doc", title: { uk: "", en: "", de: "" }, text: { uk: "", en: "", de: "" } }),
      fields: [{ k: "icon", label: "Значок", t: "select", options: ICONS }, { k: "title", label: "Заголовок", t: "t3" }, { k: "text", label: "Опис", t: "t3area" }] },
    { key: "experience", title: "Досвід роботи", kind: "list",
      itemTitle: (x) => `${(x.periods || []).map((p) => `${p[0] || "?"}–${p[1] || "дотепер"}`).join(", ")} · ${x.role?.uk || ""}`,
      blank: () => ({ id: "job" + Date.now(), group: "core", periods: [["", null]], role: { uk: "", en: "", de: "" }, org: { uk: "", en: "", de: "" }, place: { uk: "", en: "", de: "" }, skills: [], bullets: { uk: [], en: [], de: [] } }),
      fields: [
        { k: "group", label: "Розділ", t: "select", options: [["core", "Адміністрування, ІТ та дані"], ["other", "Інший досвід"]] },
        { k: "periods", label: "Періоди роботи", t: "periods" },
        { k: "role", label: "Посада", t: "t3" },
        { k: "org", label: "Організація", t: "t3" },
        { k: "place", label: "Місто, країна", t: "t3" },
        { k: "bullets", label: "Обов’язки та досягнення (кожен пункт з нового рядка)", t: "lines3" },
        { k: "skills", label: "Навички, пов’язані з цією роботою", t: "skills" },
        { k: "compact", label: "Коротка позиція без опису (напр. перерва)", t: "check" }
      ] },
    { key: "education", title: "Освіта та курси", kind: "list",
      itemTitle: (x) => `${x.period?.[0] || "?"} · ${x.title?.uk || ""}`,
      blank: () => ({ period: ["", ""], kind: "training", title: { uk: "", en: "", de: "" }, org: { uk: "", en: "", de: "" } }),
      fields: [
        { k: "period", label: "Період", t: "range" },
        { k: "kind", label: "Тип", t: "select", options: [["degree", "Вища освіта"], ["training", "Курс / сертифікат"], ["language", "Мовний курс"], ["school", "Школа"]] },
        { k: "title", label: "Назва", t: "t3" },
        { k: "org", label: "Заклад, місто", t: "t3" },
        { k: "note", label: "Примітка (необов’язково)", t: "t3" }
      ] },
    { key: "skillGroups", title: "Навички", kind: "list", itemTitle: (x) => x.title?.uk || "",
      blank: () => ({ title: { uk: "", en: "", de: "" }, skills: [] }),
      fields: [
        { k: "title", label: "Назва групи", t: "t3" },
        { k: "skills", label: "Навички в групі", t: "list", itemTitle: (x) => x.label?.uk || "",
          blank: () => ({ id: "s" + Date.now(), label: { uk: "", en: "", de: "" } }),
          fields: [{ k: "label", label: "Навичка", t: "t3" }] }
      ] },
    { key: "languages", title: "Мови", kind: "list", itemTitle: (x) => `${x.name?.uk || ""} — ${x.level?.uk || ""}`,
      blank: () => ({ name: { uk: "", en: "", de: "" }, level: { uk: "", en: "", de: "" }, value: 50 }),
      fields: [{ k: "name", label: "Мова", t: "t3" }, { k: "level", label: "Рівень (текст)", t: "t3" }, { k: "value", label: "Шкала, % (0–100)", t: "number" }] }
  ];

  let data = null;
  let original = "";
  let current = "person";
  const $ = (s) => document.querySelector(s);

  /* tiny DOM helper */
  function h(tag, attrs = {}, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") el.className = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (v !== undefined && v !== null && v !== false) el.setAttribute(k, v === true ? "" : v);
    }
    for (const kid of kids.flat()) if (kid != null) el.append(kid);
    return el;
  }

  const changed = () => {
    const dirty = JSON.stringify(data) !== original;
    $("#ed-save").disabled = !dirty;
    $("#ed-state").textContent = dirty ? "Є незбережені зміни" : "Усі зміни збережено";
    $("#ed-state").className = dirty ? "ed-state dirty" : "ed-state";
  };
  const t3 = (o) => (o && typeof o === "object" ? o : { uk: o || "", en: o || "", de: o || "" });

  /* ---------- field renderers ---------- */
  function field(obj, f) {
    const wrap = h("div", { class: "ed-field" }, h("div", { class: "ed-label" }, f.label));
    switch (f.t) {
      case "text":
      case "number": {
        const inp = h("input", { type: f.t, value: obj[f.k] ?? "", min: f.t === "number" ? 0 : null, max: f.t === "number" ? 100 : null,
          oninput: (e) => { obj[f.k] = f.t === "number" ? Number(e.target.value) : e.target.value; changed(); } });
        wrap.append(inp); break;
      }
      case "select": {
        const sel = h("select", { onchange: (e) => { obj[f.k] = e.target.value; changed(); } },
          f.options.map(([v, l]) => h("option", { value: v, selected: obj[f.k] === v }, l)));
        wrap.append(sel); break;
      }
      case "check": {
        wrap.className = "ed-field ed-check";
        wrap.prepend(h("input", { type: "checkbox", checked: !!obj[f.k], onchange: (e) => { if (e.target.checked) obj[f.k] = true; else delete obj[f.k]; changed(); } }));
        break;
      }
      case "t3":
      case "t3area": {
        obj[f.k] = t3(obj[f.k]);
        const grid = h("div", { class: "ed-langs" });
        for (const [l, lbl] of LANGS) {
          const ctl = f.t === "t3" ? h("input", { value: obj[f.k][l] || "" }) : h("textarea", { rows: 5 }, obj[f.k][l] || "");
          ctl.addEventListener("input", (e) => { obj[f.k][l] = e.target.value; changed(); });
          grid.append(h("label", { class: "ed-lang" }, h("span", {}, lbl), ctl));
        }
        wrap.append(grid); break;
      }
      case "lines3": {
        obj[f.k] = obj[f.k] && typeof obj[f.k] === "object" ? obj[f.k] : { uk: [], en: [], de: [] };
        const grid = h("div", { class: "ed-langs" });
        for (const [l, lbl] of LANGS) {
          const ta = h("textarea", { rows: 6 }, (obj[f.k][l] || []).join("\n"));
          ta.addEventListener("input", (e) => { obj[f.k][l] = e.target.value.split("\n").map((s) => s.trim()).filter(Boolean); changed(); });
          grid.append(h("label", { class: "ed-lang" }, h("span", {}, lbl), ta));
        }
        wrap.append(grid); break;
      }
      case "range": {
        obj[f.k] = Array.isArray(obj[f.k]) ? obj[f.k] : ["", ""];
        const r = obj[f.k];
        wrap.append(h("div", { class: "ed-row" },
          h("label", {}, "з ", h("input", { type: "month", value: r[0] || "", oninput: (e) => { r[0] = e.target.value; changed(); } })),
          h("label", {}, "по ", h("input", { type: "month", value: r[1] || "", oninput: (e) => { r[1] = e.target.value || r[0]; changed(); } }))));
        break;
      }
      case "periods": {
        obj[f.k] = Array.isArray(obj[f.k]) ? obj[f.k] : [];
        const list = obj[f.k];
        const box = h("div");
        const draw = () => {
          box.replaceChildren(...list.map((p, i) => {
            const to = h("input", { type: "month", value: p[1] || "", disabled: p[1] === null, oninput: (e) => { p[1] = e.target.value; changed(); } });
            return h("div", { class: "ed-row" },
              h("label", {}, "з ", h("input", { type: "month", value: p[0] || "", oninput: (e) => { p[0] = e.target.value; changed(); } })),
              h("label", {}, "по ", to),
              h("label", { class: "ed-inline" }, h("input", { type: "checkbox", checked: p[1] === null,
                onchange: (e) => { p[1] = e.target.checked ? null : ""; to.disabled = e.target.checked; changed(); } }), " дотепер"),
              list.length > 1 ? h("button", { class: "btn sm danger", type: "button", onclick: () => { list.splice(i, 1); draw(); changed(); } }, "✕") : null);
          }), h("button", { class: "btn sm ghost", type: "button", onclick: () => { list.push(["", ""]); draw(); changed(); } }, "+ ще один період"));
        };
        draw(); wrap.append(box); break;
      }
      case "skills": {
        obj[f.k] = Array.isArray(obj[f.k]) ? obj[f.k] : [];
        const sel = obj[f.k];
        const box = h("div", { class: "ed-skills" });
        for (const g of data.skillGroups || []) for (const s of g.skills || []) {
          box.append(h("label", { class: "ed-chip" }, h("input", { type: "checkbox", checked: sel.includes(s.id),
            onchange: (e) => { const i = sel.indexOf(s.id); if (e.target.checked && i < 0) sel.push(s.id); if (!e.target.checked && i >= 0) sel.splice(i, 1); changed(); } }),
            " " + (s.label?.uk || s.id)));
        }
        wrap.append(box); break;
      }
      case "list": {
        obj[f.k] = Array.isArray(obj[f.k]) ? obj[f.k] : [];
        wrap.append(listEditor(obj[f.k], f, true)); break;
      }
    }
    return wrap;
  }

  /* list of items: collapsible cards with move / delete / add */
  function listEditor(arr, def, nested = false) {
    const box = h("div", { class: nested ? "ed-list nested" : "ed-list" });
    const draw = (openIndex = -1) => {
      box.replaceChildren(...arr.map((item, i) => {
        const title = h("span", { class: "ed-item-title" }, def.itemTitle(item) || "(без назви)");
        const body = h("div", { class: "ed-item-body" }, def.fields.map((f) => field(item, f)));
        body.addEventListener("input", () => { title.textContent = def.itemTitle(item) || "(без назви)"; });
        const move = (d) => (e) => { e.preventDefault(); const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; draw(j); changed(); };
        return h("details", { class: "ed-item", open: i === openIndex },
          h("summary", {}, title,
            h("span", { class: "ed-tools" },
              h("button", { class: "btn sm ghost", type: "button", title: "Вище", onclick: move(-1) }, "↑"),
              h("button", { class: "btn sm ghost", type: "button", title: "Нижче", onclick: move(1) }, "↓"),
              h("button", { class: "btn sm danger", type: "button", title: "Видалити",
                onclick: (e) => { e.preventDefault(); if (confirm(`Видалити «${def.itemTitle(item) || "запис"}»?`)) { arr.splice(i, 1); draw(); changed(); } } }, "✕"))),
          body);
      }), h("button", { class: "btn sm" + (nested ? " ghost" : " primary"), type: "button",
        onclick: () => { arr.push(def.blank()); draw(arr.length - 1); changed(); } }, nested ? "+ додати" : "+ Додати запис"));
    };
    draw();
    return box;
  }

  function renderSection() {
    // rendering fills in empty fields (e.g. a missing note); that alone is not a user change
    const wasClean = data && JSON.stringify(data) === original;
    renderSectionInner();
    if (wasClean) { original = JSON.stringify(data); changed(); }
  }

  function renderSectionInner() {
    const s = SECTIONS.find((x) => x.key === current);
    $("#ed-tabs").replaceChildren(...SECTIONS.map((x) =>
      h("button", { type: "button", class: "chip" + (x.key === current ? " on" : ""), onclick: () => { current = x.key; renderSection(); } }, x.title)));
    let body;
    if (s.kind === "object") body = s.fields.map((f) => field(data[s.key], f));
    else if (s.kind === "value") body = field(data, { ...s.field, k: s.key });
    else body = listEditor(data[s.key], s);
    $("#ed-body").replaceChildren(...[body].flat());
  }

  async function load() {
    const { gh, b64ToText, BRANCH } = window.ADMIN;
    const m = await gh(`contents/${PATH}?ref=${BRANCH}`);
    data = JSON.parse(b64ToText(m.content));
    original = JSON.stringify(data);
    renderSection(); changed();
  }

  async function save() {
    const { commit, textToB64 } = window.ADMIN;
    const btn = $("#ed-save");
    btn.disabled = true;
    const m = $("#ed-msg");
    m.className = "msg show ok"; m.textContent = "Зберігаю…";
    try {
      await commit("Update site content", [{ path: PATH, b64: textToB64(JSON.stringify(data, null, 2) + "\n") }]);
      original = JSON.stringify(data);
      m.innerHTML = 'Збережено! Сайт оновиться приблизно за 1–2 хвилини. <a href="./" target="_blank" rel="noopener">Відкрити сайт</a>';
      changed();
    } catch (e) {
      m.className = "msg show err"; m.textContent = `Помилка збереження: ${e.message}`;
      btn.disabled = false;
    }
  }

  document.addEventListener("admin:ready", async () => {
    $("#editbox").classList.remove("hidden");
    $("#ed-save").addEventListener("click", save);
    $("#ed-reset").addEventListener("click", () => {
      if (JSON.stringify(data) === original || confirm("Скасувати всі незбережені зміни?")) { data = JSON.parse(original); renderSection(); changed(); }
    });
    try { await load(); } catch (e) {
      $("#ed-msg").className = "msg show err"; $("#ed-msg").textContent = `Не вдалося завантажити дані: ${e.message}`;
    }
  });
  addEventListener("beforeunload", (e) => { if (data && JSON.stringify(data) !== original) { e.preventDefault(); e.returnValue = ""; } });
})();
