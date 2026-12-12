(() => {
  "use strict";
  const OWNER = "TarasOlenchyn";
  const REPO = "TarasOlenchyn.github.io";
  const BRANCH = "main";
  const API = `https://api.github.com/repos/${OWNER}/${REPO}`;
  const META_PATH = "documents/meta.json";
  const CAT_UK = { diplomas: "Дипломи", certificates: "Сертифікати", references: "Рекомендаційні листи", completion: "Документи про закінчення", clearance: "Довідки про несудимість", languages: "Мовні сертифікати", other: "Інше" };
  const MAX = 25 * 1024 * 1024;

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let token = localStorage.getItem("gh_token") || sessionStorage.getItem("gh_token") || "";
  let file = null;
  let editing = null; // meta key being edited
  let meta = {};
  let files = [];
  // Documents on request: when documents/access.json has an endpoint, the files live in a private
  // Google Drive folder (Apps Script, see apps-script/README.md); the repo keeps only titles and blurred previews.
  let endpoint = "";
  let adminKey = localStorage.getItem("doc_admin_key") || "";
  const driveApi = async (body) => {
    const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ ...body, key: adminKey }) });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error === "bad_admin_key" ? "невірний ключ адміністратора документів" : j.error);
    return j;
  };

  function msg(id, text, kind) {
    const el = $(id);
    el.className = `msg show ${kind}`;
    el.innerHTML = text;
  }

  async function gh(path, opts = {}) {
    const url = path.startsWith("http") ? path : path ? `${API}/${path}` : API; // no trailing slash: GitHub redirects it and the browser blocks that
    const r = await fetch(url, {
      method: opts.method || "GET",
      headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      cache: "no-store"
    });
    if (!r.ok) {
      let detail = "";
      try { detail = (await r.json()).message; } catch {}
      const e = new Error(`${r.status} ${detail}`); e.status = r.status; throw e;
    }
    return r.status === 204 ? null : r.json();
  }

  const b64ToText = (b64) => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));
  const bytesToB64 = (bytes) => {
    let s = "";
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  };
  const textToB64 = (t) => bytesToB64(new TextEncoder().encode(t));

  /* ---------- CV language versions (cv/cv.json) ---------- */
  const CV_PATH = "cv/cv.json";
  const CV_LANGS = [
    ["de", "🇩🇪 Deutsch", "Lebenslauf_Taras_Olenchyn_DE.pdf"],
    ["en", "🇬🇧 English", "CV_Taras_Olenchyn_EN.pdf"],
    ["uk", "🇺🇦 Українська", "Resume_Taras_Olenchyn_UA.pdf"]
  ];
  let cv = {};
  let cvLang = null;

  async function loadCv() {
    try {
      const m = await gh(`contents/${CV_PATH}?ref=${BRANCH}`);
      cv = JSON.parse(b64ToText(m.content) || "{}");
    } catch (e) { if (e.status === 404) cv = {}; else throw e; }
    $("#cvlist").innerHTML = CV_LANGS.map(([l, name]) => {
      const c = cv[l];
      return `<li>
        <span class="t"><strong>${name}</strong><small>${c ? `${esc(c.file.split("/").pop())} · оновлено ${esc(c.updated || "")}` : "ще не завантажено"}</small></span>
        ${c ? `<a class="btn sm ghost" href="${esc(c.file)}" target="_blank" rel="noopener">Відкрити</a>` : ""}
        <button class="btn sm${c ? "" : " primary"}" data-cv-upload="${l}">${c ? "Замінити" : "Завантажити"}</button>
        ${c ? `<button class="btn sm danger" data-cv-del="${l}">Прибрати</button>` : ""}
      </li>`;
    }).join("");
  }

  async function uploadCv(f) {
    if (!f || !cvLang) return;
    if (!/\.pdf$/i.test(f.name)) return msg("#cv-msg", "Потрібен файл PDF.", "err");
    if (f.size > MAX) return msg("#cv-msg", "Файл більший за 25 МБ.", "err");
    const [, name, fileName] = CV_LANGS.find((x) => x[0] === cvLang);
    try {
      msg("#cv-msg", `Завантажую ${esc(name)}…`, "ok");
      const d = new Date();
      cv[cvLang] = { file: `cv/${fileName}`, updated: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` };
      await commit(`Update CV (${cvLang})`, [
        { path: `cv/${fileName}`, b64: bytesToB64(new Uint8Array(await f.arrayBuffer())) },
        { path: CV_PATH, b64: textToB64(JSON.stringify(cv, null, 2) + "\n") }
      ]);
      msg("#cv-msg", `Готово! ${esc(name)} оновиться на сайті приблизно за 1–2 хвилини.`, "ok");
      await loadCv();
    } catch (e) { msg("#cv-msg", `Помилка: ${esc(e.message)}`, "err"); }
    finally { $("#cvfile").value = ""; cvLang = null; }
  }

  async function removeCv(l) {
    const [, name] = CV_LANGS.find((x) => x[0] === l);
    if (!confirm(`Прибрати резюме «${name}» із сайту?`)) return;
    try {
      const file = cv[l].file;
      delete cv[l];
      await commit(`Remove CV (${l})`, [{ path: file, b64: null }, { path: CV_PATH, b64: textToB64(JSON.stringify(cv, null, 2) + "\n") }]);
      msg("#cv-msg", "Прибрано. Сайт оновиться за 1–2 хвилини.", "ok");
      await loadCv();
    } catch (e) { msg("#cv-msg", `Помилка: ${esc(e.message)}`, "err"); }
  }

  async function loadState() {
    try {
      const a = await gh(`contents/documents/access.json?ref=${BRANCH}`);
      endpoint = String(JSON.parse(b64ToText(a.content) || "{}").endpoint || "").trim();
    } catch { endpoint = ""; }
    $("#drivebox").classList.toggle("hidden", !endpoint);
    $("#adminkey").value = adminKey;
    if (endpoint) {
      const c = await fetch(`${endpoint}?action=catalog`).then((r) => r.json());
      files = (c.files || []).map((f) => ({ path: `documents/${f.path}` }));
    } else {
      const tree = await gh(`git/trees/${BRANCH}?recursive=1`);
      files = tree.tree.filter((n) => n.type === "blob" && n.path.startsWith("documents/files/") && !n.path.endsWith(".gitkeep"));
    }
    try {
      const m = await gh(`contents/${META_PATH}?ref=${BRANCH}`);
      meta = JSON.parse(b64ToText(m.content) || "{}");
    } catch (e) { if (e.status === 404) meta = {}; else throw e; }
    renderList();
  }

  function renderList() {
    const list = $("#list");
    if (!files.length) { list.innerHTML = `<li><span class="muted">Поки що немає документів.</span></li>`; return; }
    list.innerHTML = files.map((f) => {
      const key = f.path.replace(/^documents\//, "");
      const m = meta[key] || {};
      const cat = key.split("/")[1];
      const title = m.title?.uk || m.title?.de || m.title?.en || key.split("/").pop();
      return `<li>
        <span class="t"><strong>${esc(title)}</strong><small>${esc(CAT_UK[cat] || cat)} · ${esc(m.date || "")} · ${esc(key.split("/").pop())}</small></span>
        ${endpoint ? "" : `<a class="btn sm ghost" href="${esc(f.path)}" target="_blank" rel="noopener">Відкрити</a>`}
        <button class="btn sm" data-edit="${esc(key)}">Редагувати</button>
        <button class="btn sm danger" data-del="${esc(key)}">Видалити</button>
      </li>`;
    }).join("");
  }

  /* One commit with several file changes (Git Data API) */
  async function commit(message, changes) {
    const ref = await gh(`git/ref/heads/${BRANCH}`);
    const base = await gh(`git/commits/${ref.object.sha}`);
    const tree = [];
    for (const c of changes) {
      if (c.b64 === null) { tree.push({ path: c.path, mode: "100644", type: "blob", sha: null }); continue; }
      const blob = await gh("git/blobs", { method: "POST", body: { content: c.b64, encoding: "base64" } });
      tree.push({ path: c.path, mode: "100644", type: "blob", sha: blob.sha });
    }
    const newTree = await gh("git/trees", { method: "POST", body: { base_tree: base.tree.sha, tree } });
    const newCommit = await gh("git/commits", { method: "POST", body: { message, tree: newTree.sha, parents: [ref.object.sha] } });
    await gh(`git/refs/heads/${BRANCH}`, { method: "PATCH", body: { sha: newCommit.sha } });
  }

  /* Small JPG preview: first PDF page (pdf.js) or downscaled image. Returns base64 or "" on failure. */
  async function makeThumb(f) {
    try {
      const W = 480;
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (/\.pdf$/i.test(f.name)) {
        const pdfjs = await import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs";
        const pdf = await pdfjs.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
        const page = await pdf.getPage(1);
        const vp0 = page.getViewport({ scale: 1 });
        const vp = page.getViewport({ scale: W / vp0.width });
        canvas.width = Math.round(vp.width); canvas.height = Math.round(vp.height);
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
      } else {
        const bmp = await createImageBitmap(f);
        const s = Math.min(1, W / bmp.width);
        canvas.width = Math.round(bmp.width * s); canvas.height = Math.round(bmp.height * s);
        ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
      }
      return canvas.toDataURL("image/jpeg", 0.8).split(",")[1];
    } catch (e) {
      console.warn("thumbnail skipped", e);
      return "";
    }
  }
  /* Public preview for documents on request: tiny copy, scaled up and blurred, so nothing can be read from it */
  async function blurThumb(b64) {
    try {
      const img = await createImageBitmap(await (await fetch(`data:image/jpeg;base64,${b64}`)).blob());
      const small = document.createElement("canvas");
      small.width = 24; small.height = Math.max(1, Math.round(24 * img.height / img.width));
      small.getContext("2d").drawImage(img, 0, 0, small.width, small.height);
      const big = document.createElement("canvas");
      big.width = 240; big.height = Math.round(240 * img.height / img.width);
      const ctx = big.getContext("2d");
      ctx.filter = "blur(6px)";
      ctx.drawImage(small, -8, -8, big.width + 16, big.height + 16);
      return big.toDataURL("image/jpeg", 0.7).split(",")[1];
    } catch { return ""; }
  }
  const thumbPath = (key) => `thumbs/${key.replace(/\//g, "__")}.jpg`;

  const metaChange = () => ({ path: META_PATH, b64: textToB64(JSON.stringify(meta, null, 2) + "\n") });

  function slugify(s) {
    const map = { а:"a",б:"b",в:"v",г:"h",ґ:"g",д:"d",е:"e",є:"ie",ж:"zh",з:"z",и:"y",і:"i",ї:"i",й:"i",к:"k",л:"l",м:"m",н:"n",о:"o",п:"p",р:"r",с:"s",т:"t",у:"u",ф:"f",х:"kh",ц:"ts",ч:"ch",ш:"sh",щ:"shch",ь:"",ю:"iu",я:"ia",ä:"ae",ö:"oe",ü:"ue",ß:"ss" };
    return s.toLowerCase().split("").map((c) => map[c] ?? c).join("")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
  }

  function readForm() {
    const title = { uk: $("#t-uk").value.trim(), en: $("#t-en").value.trim(), de: $("#t-de").value.trim() };
    const issuer = $("#issuer").value.trim();
    return { title, issuer, date: $("#date").value, category: $("#category").value };
  }

  function resetForm() {
    editing = null; file = null;
    ["#t-uk", "#t-en", "#t-de", "#issuer", "#date"].forEach((s) => ($(s).value = ""));
    $("#drop").innerHTML = `<strong>Перетягніть файл сюди</strong> або натисніть, щоб вибрати<br><small>PDF, JPG, PNG, WEBP · до 25 МБ</small>`;
    $("#drop").classList.remove("hidden");
    $("#category").disabled = false;
    $("#form-title").textContent = "Додати документ";
    $("#cancel").classList.add("hidden");
  }

  function pickFile(f) {
    if (!f) return;
    if (!/\.(pdf|jpe?g|png|webp)$/i.test(f.name)) return msg("#save-msg", "Підтримуються лише PDF, JPG, PNG, WEBP.", "err");
    if (f.size > MAX) return msg("#save-msg", "Файл більший за 25 МБ. Зменште розмір (наприклад, стисніть PDF).", "err");
    file = f;
    $("#drop").innerHTML = `<strong>${esc(f.name)}</strong><br><small>${(f.size / 1024 / 1024).toFixed(2)} МБ · натисніть, щоб замінити</small>`;
    if (!$("#t-uk").value && !$("#t-en").value && !$("#t-de").value) {
      $("#t-de").placeholder = f.name.replace(/\.[^.]+$/, "");
    }
  }

  async function save() {
    const btn = $("#save");
    const f = readForm();
    if (!f.title.uk && !f.title.en && !f.title.de) return msg("#save-msg", "Вкажіть назву хоча б однією мовою (краще — усіма трьома).", "err");
    btn.disabled = true;
    try {
      if (editing) {
        meta[editing] = { ...(meta[editing] || {}), title: f.title, issuer: f.issuer, date: f.date };
        msg("#save-msg", "Зберігаю…", "ok");
        await commit(`Update document info: ${editing}`, [metaChange()]);
      } else {
        if (!file) { btn.disabled = false; return msg("#save-msg", "Спершу виберіть файл.", "err"); }
        const ext = file.name.split(".").pop().toLowerCase().replace("jpeg", "jpg");
        const base = slugify(f.title.en || f.title.de || f.title.uk || file.name.replace(/\.[^.]+$/, "")) || "document";
        let name = `${f.date ? f.date + "-" : ""}${base}.${ext}`;
        let key = `files/${f.category}/${name}`;
        let n = 2;
        while (files.some((x) => x.path === `documents/${key}`)) { key = `files/${f.category}/${name.replace(/\.(\w+)$/, `-${n++}.$1`)}`; }
        msg("#save-msg", "Завантажую файл…", "ok");
        const b64 = bytesToB64(new Uint8Array(await file.arrayBuffer()));
        const thumb = await makeThumb(file);
        meta[key] = { title: f.title, issuer: f.issuer, date: f.date };
        const changes = [];
        if (endpoint) {
          if (!adminKey) throw new Error("вкажіть ключ адміністратора документів (блок «Приватне сховище»)");
          await driveApi({ action: "admin_upload", path: key, b64, mime: file.type || "application/pdf", thumb });
          const blurred = thumb && (await blurThumb(thumb));
          if (blurred) { meta[key].thumb = thumbPath(key); changes.push({ path: `documents/${thumbPath(key)}`, b64: blurred }); }
        } else {
          changes.push({ path: `documents/${key}`, b64 });
          if (thumb) { meta[key].thumb = thumbPath(key); changes.push({ path: `documents/${thumbPath(key)}`, b64: thumb }); }
        }
        changes.push(metaChange());
        await commit(`Add document: ${key}`, changes);
      }
      msg("#save-msg", `Готово! Документ з’явиться на сайті приблизно за 1–2 хвилини. <a href="https://github.com/${OWNER}/${REPO}/actions" target="_blank" rel="noopener">Стан публікації</a>`, "ok");
      resetForm();
      await loadState();
    } catch (e) {
      msg("#save-msg", `Помилка: ${esc(e.message)}. Перевірте токен і права доступу (Contents: Read and write).`, "err");
    } finally { btn.disabled = false; }
  }

  async function remove(key) {
    const title = meta[key]?.title?.uk || key.split("/").pop();
    if (!confirm(`Видалити «${title}» із сайту?`)) return;
    try {
      const thumb = meta[key]?.thumb;
      if (endpoint) await driveApi({ action: "admin_delete", path: key });
      delete meta[key];
      const changes = endpoint ? [] : [{ path: `documents/${key}`, b64: null }];
      if (thumb) changes.push({ path: `documents/${thumb}`, b64: null });
      changes.push(metaChange());
      await commit(`Remove document: ${key}`, changes);
      msg("#save-msg", "Документ видалено. Сайт оновиться за 1–2 хвилини.", "ok");
      await loadState();
    } catch (e) { msg("#save-msg", `Помилка: ${esc(e.message)}`, "err"); }
  }

  function edit(key) {
    editing = key;
    const m = meta[key] || {};
    $("#t-uk").value = m.title?.uk || ""; $("#t-en").value = m.title?.en || ""; $("#t-de").value = m.title?.de || "";
    $("#issuer").value = typeof m.issuer === "string" ? m.issuer : (m.issuer?.de || m.issuer?.en || m.issuer?.uk || "");
    $("#date").value = m.date || "";
    $("#category").value = key.split("/")[1]; $("#category").disabled = true;
    $("#drop").classList.add("hidden");
    $("#form-title").textContent = `Редагувати: ${key.split("/").pop()}`;
    $("#cancel").classList.remove("hidden");
    $("#editor").scrollIntoView({ behavior: "smooth" });
  }

  async function login() {
    token = $("#token").value.replace(/\s+/g, "") || token;
    if (!token) return msg("#login-msg", "Вставте токен.", "err");
    try {
      await gh("");
      (($("#remember").checked) ? localStorage : sessionStorage).setItem("gh_token", token);
      $("#login").classList.add("hidden");
      window.ADMIN = { gh, commit, b64ToText, textToB64, BRANCH };
      document.dispatchEvent(new Event("admin:ready"));
      $("#cvbox").classList.remove("hidden");
      $("#editor").classList.remove("hidden");
      $("#docs").classList.remove("hidden");
      await Promise.all([loadCv(), loadState()]);
    } catch (e) {
      token = "";
      localStorage.removeItem("gh_token"); sessionStorage.removeItem("gh_token");
      const why = e.status === 401 ? "токен недійсний або скопійований не повністю"
        : e.status === 403 || e.status === 404 ? "у токена немає доступу до репозиторію TarasOlenchyn.github.io (перевірте Repository access і Contents: Read and write)"
        : `немає з’єднання з GitHub (${esc(e.message)})`;
      msg("#login-msg", `Не вдалося увійти: ${why}.`, "err");
    }
  }

  $("#adminkey-save").onclick = async () => {
    adminKey = $("#adminkey").value.trim();
    try {
      await driveApi({ action: "admin_check" });
      localStorage.setItem("doc_admin_key", adminKey);
      msg("#drive-msg", "Ключ прийнято.", "ok");
    } catch (e) { msg("#drive-msg", `Помилка: ${esc(e.message)}`, "err"); }
  };
  $("#login-btn").onclick = login;
  $("#token").addEventListener("keydown", (e) => e.key === "Enter" && login());
  $("#logout").onclick = () => { localStorage.removeItem("gh_token"); sessionStorage.removeItem("gh_token"); location.reload(); };
  $("#save").onclick = save;
  $("#cancel").onclick = resetForm;
  const drop = $("#drop");
  drop.onclick = () => $("#file").click();
  $("#file").onchange = (e) => pickFile(e.target.files[0]);
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("over"); pickFile(e.dataTransfer.files[0]); });
  $("#list").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.edit) edit(b.dataset.edit);
    if (b.dataset.del) remove(b.dataset.del);
  });

  $("#cvlist").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.cvUpload) { cvLang = b.dataset.cvUpload; $("#cvfile").click(); }
    if (b.dataset.cvDel) removeCv(b.dataset.cvDel);
  });
  $("#cvfile").onchange = (e) => uploadCv(e.target.files[0]);

  if (token) login();
})();
