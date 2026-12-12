/**
 * Доступ до документів на запит — сервер для https://tarasolenchyn.github.io
 *
 * Як це працює:
 *  1. Відвідувач сайту заповнює форму (ім’я, e-mail, компанія, повідомлення).
 *  2. Скрипт надсилає вам лист із кнопкою «Розглянути запит».
 *  3. Ви натискаєте «Надати доступ» або «Відхилити».
 *  4. Після схвалення людина отримує лист з особистим посиланням (діє ACCESS_DAYS днів).
 *
 * Документи лежать у приватній папці на вашому Google Drive; сайт показує їх
 * лише тому, хто має чинне посилання.
 *
 * Налаштування — див. apps-script/README.md (один раз запустити setup(), потім Deploy → Web app).
 * Секретні ключі зберігаються у Script Properties, а не в цьому файлі.
 */

const SITE_URL = "https://tarasolenchyn.github.io/";
const GH_REPO = "TarasOlenchyn/TarasOlenchyn.github.io";
const ACCESS_DAYS = 7;
const CATS = ["diplomas", "certificates", "references", "completion", "clearance", "languages", "other"];
const THUMBS = "_thumbs";
const CHUNK = 4 * 1024 * 1024; // bytes per file part sent to the browser
const OWNER_NAME = "Taras Olenchyn";

/* ======================= setup (run once from the editor) ======================= */

function setup() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty("SECRET")) p.setProperty("SECRET", Utilities.getUuid() + Utilities.getUuid());
  if (!p.getProperty("ADMIN_KEY")) p.setProperty("ADMIN_KEY", Utilities.getUuid().replace(/-/g, ""));
  p.setProperty("OWNER_EMAIL", Session.getEffectiveUser().getEmail());
  let root;
  try { root = DriveApp.getFolderById(p.getProperty("ROOT_ID")); } catch (e) { root = null; }
  if (!root) {
    root = DriveApp.createFolder("CV — документи для сайту (приватно)");
    p.setProperty("ROOT_ID", root.getId());
  }
  CATS.concat([THUMBS]).forEach((c) => subfolder_(root, c));
  importFromGitHub();
  Logger.log("Папка з документами: " + root.getUrl());
  Logger.log("Ключ адміністратора (вставте його на сторінці admin.html): " + p.getProperty("ADMIN_KEY"));
}

/** Copies documents/files/** and documents/thumbs/** from the public repo into the Drive folder (skips existing files). */
function importFromGitHub() {
  const root = root_();
  const tree = JSON.parse(UrlFetchApp.fetch("https://api.github.com/repos/" + GH_REPO + "/git/trees/main?recursive=1").getContentText());
  let n = 0;
  tree.tree.forEach((node) => {
    if (node.type !== "blob" || /\.gitkeep$/.test(node.path)) return;
    let folder, name;
    const f = node.path.match(/^documents\/files\/([^/]+)\/(.+)$/);
    const t = node.path.match(/^documents\/thumbs\/(.+)$/);
    if (f && CATS.indexOf(f[1]) >= 0) { folder = subfolder_(root, f[1]); name = f[2]; }
    else if (t) { folder = subfolder_(root, THUMBS); name = t[1]; }
    else return;
    if (folder.getFilesByName(name).hasNext()) return;
    const url = "https://raw.githubusercontent.com/" + GH_REPO + "/main/" + node.path.split("/").map(encodeURIComponent).join("/");
    folder.createFile(UrlFetchApp.fetch(url).getBlob().setName(name));
    n++;
  });
  Logger.log("Імпортовано файлів: " + n);
}

/* ======================= HTTP entry points ======================= */

function doGet(e) {
  const q = e.parameter || {};
  try {
    switch (q.action) {
      case "catalog": return json_({ ok: true, files: catalog_() });
      case "list": return json_(listForToken_(q.token));
      case "file": return json_(filePart_(q.token, q.id, +q.part || 0));
      case "review": return reviewPage_(q.id, q.sig);
      default: return json_({ ok: true, service: "cv-documents" });
    }
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  }
}

function doPost(e) {
  let b = {};
  try { b = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: "bad_request" }); }
  try {
    switch (b.action) {
      case "request": return json_(newRequest_(b));
      case "admin_upload": admin_(b.key); return json_(adminUpload_(b));
      case "admin_delete": admin_(b.key); return json_(adminDelete_(b.path));
      case "admin_check": admin_(b.key); return json_({ ok: true });
      default: return json_({ ok: false, error: "unknown_action" });
    }
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  }
}

/* ======================= access requests ======================= */

function newRequest_(b) {
  if (b.website) return { ok: true }; // honeypot: bots fill hidden fields
  const name = clean_(b.name, 100), email = clean_(b.email, 150).toLowerCase();
  const company = clean_(b.company, 150), message = clean_(b.message, 1500);
  const lang = ["uk", "en", "de"].indexOf(b.lang) >= 0 ? b.lang : "de";
  if (name.length < 2) return { ok: false, error: "name" };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return { ok: false, error: "email" };

  const cache = CacheService.getScriptCache();
  if (cache.get("rl_" + email)) return { ok: false, error: "duplicate" };
  const hourly = +(cache.get("rl_all") || 0);
  if (hourly >= 20) return { ok: false, error: "busy" };
  cache.put("rl_" + email, "1", 6 * 3600);
  cache.put("rl_all", String(hourly + 1), 3600);

  const id = Utilities.getUuid().replace(/-/g, "").slice(0, 16);
  const r = { id: id, name: name, email: email, company: company, message: message, lang: lang, status: "pending", created: Date.now() };
  save_(r);

  const link = ScriptApp.getService().getUrl() + "?action=review&id=" + id + "&sig=" + sign_("rev:" + id);
  const rows = [["Ім’я", name], ["E-mail", email], ["Компанія", company || "—"], ["Мова", lang.toUpperCase()], ["Повідомлення", message || "—"]]
    .map((x) => '<tr><td style="padding:6px 14px 6px 0;color:#6c7079;vertical-align:top">' + x[0] + '</td><td style="padding:6px 0">' + esc_(x[1]).replace(/\n/g, "<br>") + "</td></tr>").join("");
  MailApp.sendEmail({
    to: owner_(),
    replyTo: email,
    subject: "Запит на доступ до документів: " + name + (company ? " (" + company + ")" : ""),
    htmlBody: mailFrame_(
      "<h2 style=\"margin:0 0 12px;font:500 22px Georgia,serif\">Новий запит на доступ до документів</h2>" +
      '<table style="border-collapse:collapse;font-size:15px">' + rows + "</table>" +
      button_(link, "Розглянути запит") +
      '<p style="color:#6c7079;font-size:13px">Після схвалення ' + esc_(name) + " отримає лист з особистим посиланням (діє " + ACCESS_DAYS + " днів). " +
      "Щоб відповісти людині напряму, просто натисніть «Відповісти».</p>")
  });
  return { ok: true };
}

/** Page opened from the owner's e-mail: shows the request and the Approve / Decline buttons. */
function reviewPage_(id, sig) {
  const r = load_(id);
  if (!r || !verify_("rev:" + id, sig)) return HtmlService.createHtmlOutput("<p>Посилання недійсне.</p>");
  const t = HtmlService.createTemplate(REVIEW_HTML);
  t.r = r; t.sig = sig; t.days = ACCESS_DAYS;
  return t.evaluate().setTitle("Запит на доступ — " + r.name).addMetaTag("viewport", "width=device-width, initial-scale=1");
}

/** Called from the review page (google.script.run). */
function decide(id, sig, decision) {
  if (!verify_("rev:" + id, sig)) throw new Error("Посилання недійсне.");
  const r = load_(id);
  if (!r) throw new Error("Запит не знайдено.");
  const L = MAIL[r.lang] || MAIL.de;

  if (decision === "approve") {
    r.status = "approved";
    r.exp = Date.now() + ACCESS_DAYS * 86400000;
    r.decided = Date.now();
    save_(r);
    const token = r.id + "." + r.exp + "." + sign_("tok:" + r.id + "." + r.exp);
    const url = SITE_URL + "?lang=" + r.lang + "&access=" + encodeURIComponent(token) + "#documents";
    const until = fmtDate_(r.exp, r.lang);
    MailApp.sendEmail({
      to: r.email, name: OWNER_NAME, replyTo: owner_(),
      subject: L.okSubject,
      htmlBody: mailFrame_(
        "<p>" + L.hello(esc_(r.name)) + "</p>" +
        "<p>" + L.okBody + "</p>" + button_(url, L.okButton) +
        '<p style="color:#6c7079;font-size:13px">' + L.okNote(until) + "</p>" +
        "<p>" + L.questions + "</p><p>" + L.regards + "<br>" + OWNER_NAME + "</p>")
    });
    return "Доступ надано до " + fmtDate_(r.exp, "uk") + ". Лист із посиланням надіслано на " + r.email + ".";
  }
  if (decision === "decline") {
    r.status = "declined"; r.decided = Date.now(); save_(r);
    MailApp.sendEmail({
      to: r.email, name: OWNER_NAME, replyTo: owner_(),
      subject: L.noSubject,
      htmlBody: mailFrame_("<p>" + L.hello(esc_(r.name)) + "</p><p>" + L.noBody + "</p><p>" + L.regards + "<br>" + OWNER_NAME + "</p>")
    });
    return "Запит відхилено. " + r.name + " отримав(-ла) ввічливий лист.";
  }
  if (decision === "decline_silent") {
    r.status = "declined"; r.decided = Date.now(); save_(r);
    return "Запит відхилено без листа.";
  }
  if (decision === "revoke") {
    r.status = "revoked"; r.decided = Date.now(); save_(r);
    return "Доступ відкликано — посилання більше не працює.";
  }
  throw new Error("Невідома дія.");
}

/* ======================= documents ======================= */

/** Public list of documents (paths only, no content). */
function catalog_() {
  const root = root_(), out = [];
  CATS.forEach((c) => {
    const it = subfolder_(root, c).getFiles();
    while (it.hasNext()) out.push({ path: "files/" + c + "/" + it.next().getName() });
  });
  return out;
}

function checkToken_(token) {
  const m = String(token || "").match(/^([0-9a-f]{16})\.(\d+)\.(.+)$/);
  if (!m || !verify_("tok:" + m[1] + "." + m[2], m[3])) return { ok: false, error: "invalid" };
  const r = load_(m[1]);
  if (!r || r.status !== "approved" || String(r.exp) !== m[2]) return { ok: false, error: "invalid" };
  if (Date.now() > r.exp) return { ok: false, error: "expired" };
  return { ok: true, r: r };
}

function listForToken_(token) {
  const c = checkToken_(token);
  if (!c.ok) return c;
  const root = root_(), thumbs = subfolder_(root, THUMBS), files = [];
  CATS.forEach((cat) => {
    const it = subfolder_(root, cat).getFiles();
    while (it.hasNext()) {
      const f = it.next(), path = "files/" + cat + "/" + f.getName();
      let thumb = "";
      const ti = thumbs.getFilesByName(path.replace(/\//g, "__") + ".jpg");
      if (ti.hasNext()) thumb = "data:image/jpeg;base64," + Utilities.base64Encode(ti.next().getBlob().getBytes());
      files.push({ path: path, id: f.getId(), mime: f.getMimeType(), size: f.getSize(), thumb: thumb });
    }
  });
  if (!c.r.opened) { // let the owner know once that the documents were opened
    c.r.opened = Date.now(); save_(c.r);
    MailApp.sendEmail(owner_(), "Документи переглянуто: " + c.r.name,
      c.r.name + (c.r.company ? " (" + c.r.company + ")" : "") + " відкрив(-ла) ваші документи на сайті.");
  }
  return { ok: true, exp: c.r.exp, name: c.r.name, files: files };
}

/** One part of a file (base64). Uses an HTTP Range request so big PDFs are never held in memory whole. */
function filePart_(token, id, part) {
  const c = checkToken_(token);
  if (!c.ok) return c;
  const f = DriveApp.getFileById(id);
  if (!insideRoot_(f)) return { ok: false, error: "not_found" };
  const size = f.getSize(), parts = Math.max(1, Math.ceil(size / CHUNK));
  if (part < 0 || part >= parts) return { ok: false, error: "bad_part" };
  const from = part * CHUNK, to = Math.min(size, from + CHUNK) - 1;
  const res = UrlFetchApp.fetch("https://www.googleapis.com/drive/v3/files/" + id + "?alt=media", {
    headers: { Authorization: "Bearer " + ScriptApp.getOAuthToken(), Range: "bytes=" + from + "-" + to },
    muteHttpExceptions: true
  });
  if (res.getResponseCode() >= 300) return { ok: false, error: "drive_" + res.getResponseCode() };
  return { ok: true, mime: f.getMimeType(), size: size, parts: parts, data: Utilities.base64Encode(res.getContent()) };
}

/* ======================= admin (admin.html) ======================= */

function adminUpload_(b) {
  const m = String(b.path || "").match(/^files\/([a-z]+)\/([A-Za-z0-9._-]+)$/);
  if (!m || CATS.indexOf(m[1]) < 0) return { ok: false, error: "bad_path" };
  const root = root_(), folder = subfolder_(root, m[1]);
  trashByName_(folder, m[2]);
  folder.createFile(Utilities.newBlob(Utilities.base64Decode(b.b64), b.mime || "application/octet-stream", m[2]));
  if (b.thumb) {
    const tn = b.path.replace(/\//g, "__") + ".jpg", tf = subfolder_(root, THUMBS);
    trashByName_(tf, tn);
    tf.createFile(Utilities.newBlob(Utilities.base64Decode(b.thumb), "image/jpeg", tn));
  }
  return { ok: true };
}

function adminDelete_(path) {
  const m = String(path || "").match(/^files\/([a-z]+)\/(.+)$/);
  if (!m || CATS.indexOf(m[1]) < 0) return { ok: false, error: "bad_path" };
  const root = root_();
  trashByName_(subfolder_(root, m[1]), m[2]);
  trashByName_(subfolder_(root, THUMBS), path.replace(/\//g, "__") + ".jpg");
  return { ok: true };
}

/* ======================= helpers ======================= */

function props_() { return PropertiesService.getScriptProperties(); }
function owner_() { return props_().getProperty("OWNER_EMAIL"); }
function root_() {
  const id = props_().getProperty("ROOT_ID");
  if (!id) throw new Error("not_configured");
  return DriveApp.getFolderById(id);
}
function subfolder_(root, name) {
  const it = root.getFoldersByName(name);
  return it.hasNext() ? it.next() : root.createFolder(name);
}
function insideRoot_(file) {
  const rootId = props_().getProperty("ROOT_ID"), ps = file.getParents();
  while (ps.hasNext()) {
    const p = ps.next();
    if (p.getName() === THUMBS) continue;
    const gp = p.getParents();
    while (gp.hasNext()) if (gp.next().getId() === rootId) return true;
  }
  return false;
}
function trashByName_(folder, name) {
  const it = folder.getFilesByName(name);
  while (it.hasNext()) it.next().setTrashed(true);
}
function admin_(key) {
  const k = props_().getProperty("ADMIN_KEY");
  if (!k || key !== k) throw new Error("bad_admin_key");
}
function save_(r) { props_().setProperty("req_" + r.id, JSON.stringify(r)); }
function load_(id) {
  if (!/^[0-9a-f]{16}$/.test(String(id || ""))) return null;
  const s = props_().getProperty("req_" + id);
  return s ? JSON.parse(s) : null;
}
function sign_(s) {
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(s, props_().getProperty("SECRET"))).replace(/=+$/, "");
}
function verify_(s, sig) {
  const a = sign_(s), b = String(sig || "");
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function clean_(s, max) { return String(s == null ? "" : s).replace(/[\u0000-\u0009\u000b-\u001f]/g, "").trim().slice(0, max); }
function esc_(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function fmtDate_(ms, lang) {
  return Utilities.formatDate(new Date(ms), "Europe/Berlin", lang === "en" ? "d MMMM yyyy" : "dd.MM.yyyy");
}
function button_(href, label) {
  return '<p style="margin:22px 0"><a href="' + esc_(href) + '" style="display:inline-block;background:#1b1c1f;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:600">' + esc_(label) + "</a></p>";
}
function mailFrame_(inner) {
  return '<div style="font-family:Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.6;color:#1b1c1f;max-width:560px">' + inner + "</div>";
}

/* ======================= e-mail texts for the requester ======================= */

const MAIL = {
  uk: {
    hello: (n) => "Добрий день, " + n + "!",
    okSubject: "Доступ до документів — Тарас Оленчин",
    okBody: "Щиро дякую за інтерес до моєї кандидатури. Із радістю надаю вам доступ до моїх документів — дипломів, сертифікатів і рекомендаційних листів.",
    okButton: "Переглянути документи",
    okNote: (d) => "Посилання особисте, просимо не пересилати його третім особам. Воно діє до " + d + ".",
    questions: "Якщо у вас виникнуть запитання, просто дайте відповідь на цей лист — я із задоволенням відповім.",
    noSubject: "Ваш запит на доступ до документів",
    noBody: "Дякую за ваш запит і за інтерес до моєї кандидатури. На жаль, наразі я не можу надати доступ до документів онлайн. Якщо вони потрібні вам для розгляду кандидатури, будь ласка, дайте відповідь на цей лист — і ми разом знайдемо зручний спосіб.",
    regards: "З повагою,"
  },
  en: {
    hello: (n) => "Dear " + n + ",",
    okSubject: "Access to my documents — Taras Olenchyn",
    okBody: "Thank you very much for your interest in my application. I am happy to give you access to my documents — diplomas, certificates and letters of reference.",
    okButton: "View documents",
    okNote: (d) => "This link is personal — please do not forward it to third parties. It is valid until " + d + ".",
    questions: "If you have any questions, simply reply to this e-mail — I will be glad to help.",
    noSubject: "Your request for access to my documents",
    noBody: "Thank you for your request and for your interest in my application. Unfortunately, I am not able to share my documents online at the moment. If you need them to assess my application, please reply to this e-mail and we will find a convenient way.",
    regards: "Kind regards,"
  },
  de: {
    hello: (n) => "Guten Tag " + n + ",",
    okSubject: "Zugang zu meinen Unterlagen — Taras Olenchyn",
    okBody: "vielen Dank für Ihr Interesse an meiner Bewerbung. Gerne gewähre ich Ihnen Zugang zu meinen Unterlagen — Zeugnissen, Zertifikaten und Empfehlungsschreiben.",
    okButton: "Unterlagen ansehen",
    okNote: (d) => "Dieser Link ist persönlich — bitte geben Sie ihn nicht an Dritte weiter. Er ist gültig bis zum " + d + ".",
    questions: "Bei Fragen antworten Sie einfach auf diese E-Mail — ich helfe Ihnen gerne weiter.",
    noSubject: "Ihre Anfrage zum Zugang zu meinen Unterlagen",
    noBody: "vielen Dank für Ihre Anfrage und Ihr Interesse an meiner Bewerbung. Leider kann ich meine Unterlagen derzeit nicht online bereitstellen. Falls Sie diese für die Prüfung meiner Bewerbung benötigen, antworten Sie bitte auf diese E-Mail — gemeinsam finden wir gerne einen passenden Weg.",
    regards: "Mit freundlichen Grüßen"
  }
};

/* ======================= review page (owner) ======================= */

const REVIEW_HTML = `<!DOCTYPE html>
<html><head><base target="_top"><style>
  body{font:15px/1.6 "Segoe UI",Arial,sans-serif;color:#1b1c1f;background:#f6f5f2;margin:0;padding:24px}
  .box{max-width:560px;margin:0 auto;background:#fff;border:1px solid #e3e1dc;border-radius:14px;padding:24px}
  h1{font:500 24px Georgia,serif;margin:0 0 16px} td{padding:5px 14px 5px 0;vertical-align:top} td:first-child{color:#6c7079}
  .st{display:inline-block;padding:2px 10px;border-radius:99px;background:#e9eef4;color:#2f4a6d;font-size:13px}
  button{font:inherit;font-weight:600;padding:11px 18px;border-radius:10px;border:1px solid #e3e1dc;background:#fff;cursor:pointer;margin:6px 6px 0 0}
  button.ok{background:#1b1c1f;color:#fff;border-color:#1b1c1f} button:disabled{opacity:.5;cursor:default}
  #msg{margin-top:16px;padding:12px 14px;border-radius:10px;display:none} #msg.show{display:block;background:#eaf3ec;color:#2d5a3a} #msg.err{background:#fbeaea;color:#8a2c2c}
</style></head><body><div class="box">
  <h1>Запит на доступ до документів</h1>
  <table>
    <tr><td>Ім’я</td><td><?= r.name ?></td></tr>
    <tr><td>E-mail</td><td><?= r.email ?></td></tr>
    <tr><td>Компанія</td><td><?= r.company || "—" ?></td></tr>
    <tr><td>Повідомлення</td><td style="white-space:pre-wrap"><?= r.message || "—" ?></td></tr>
    <tr><td>Мова</td><td><?= r.lang.toUpperCase() ?></td></tr>
    <tr><td>Статус</td><td><span class="st"><?= ({pending:"очікує рішення",approved:"доступ надано",declined:"відхилено",revoked:"доступ відкликано"})[r.status] ?></span>
      <? if (r.status === "approved") { ?> до <?= new Date(r.exp).toLocaleDateString("uk-UA") ?><? } ?></td></tr>
  </table>
  <div id="btns">
    <? if (r.status !== "approved") { ?>
      <button class="ok" data-d="approve">Надати доступ на <?= days ?> днів</button>
      <? if (r.status === "pending") { ?>
        <button data-d="decline">Відхилити (ввічливий лист)</button>
        <button data-d="decline_silent">Відхилити без листа</button>
      <? } ?>
    <? } else { ?>
      <button data-d="revoke">Відкликати доступ</button>
    <? } ?>
  </div>
  <div id="msg"></div>
</div>
<script>
  const ID = <?!= JSON.stringify(r.id) ?>, SIG = <?!= JSON.stringify(sig) ?>;
  document.getElementById("btns").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("button").forEach((x) => (x.disabled = true));
    const m = document.getElementById("msg");
    google.script.run
      .withSuccessHandler((t) => { m.className = "show"; m.textContent = t; })
      .withFailureHandler((err) => { m.className = "show err"; m.textContent = err.message; document.querySelectorAll("button").forEach((x) => (x.disabled = false)); })
      .decide(ID, SIG, b.dataset.d);
  });
</script></body></html>`;
