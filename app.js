/* MAINTAINER_GUIDE (Human & AI Handoff Contract)
 * 1) Single source of truth: Whenever you add, change, or remove ANY feature, button,
 *    category, report tab, or PDF/Excel export column, you MUST update GUIDE_DATA in
 *    extra.js in BOTH English (en) and simple Egyptian Arabic (ar) using the same warm,
 *    everyday driver style (no developer jargon; short steps; [icon] -> 1 short sentence).
 *    In-app "How to use" and both EN/AR Guide PDFs auto-render from GUIDE_DATA.
 * 2) Version bump rule: Always bump APP_VERSION, APP_DATE, CHANGELOG (app.js),
 *    #appver/#clver (index.html), and VERSION (sw.js) together.
 * 3) Core guardrails: Preserve vehicle_expenses_v2 compatibility, integer-cent math,
 *    Ticket excluded from Tax Comparison ONLY (kept in spending totals), and
 *    donutCenterText / fitPdfFont overflow guards. See RELEASE_CHECKLIST.md.
 */
var APP_VERSION = "v29", APP_DATE = "31 Dec 2026";
var CHANGELOG = [
  { v: "v29", d: "31 Dec 2026", ar: ["تنبيه لقراءة العداد الغريبة.", "نسبة استخدام الشغل وزرار Auto rate.", "تصنيف Debt للدين القديم وأزرار Reset.", "ترجمة أحسن، وإصلاح الأرقام المقصوصة وحجم أزرار الدليل.", "فحص داخلي بيصلح المشاكل البسيطة."], items: ["Warning for unusual odometer readings.", "Business use % and Auto rate.", "Debt category and Reset buttons.", "Better translation, no clipped numbers, even guide buttons.", "Self-check repairs small data problems."] },
  { v: "v28", d: "30 Dec 2026", ar: ["تحديث دليل الاستخدام وملفات الـ PDF عشان يشرحوا الـ 3 أقسام الكاملة في تقارير PDF وExcel.", "إضافة قواعد الصيانة والتسليم (RELEASE_CHECKLIST.md) عشان أي تحديث جاي يحافظ على الدليل وتوافق الإصدارات.", "إضافة فحص سريع في health.js لتطابق الإصدارات واكتمال الدليل بالعربي والإنجليزي."], items: ["Updated How to use & EN/AR Guide PDF to explain all 3 full sections inside exported PDF & Excel reports.", "Added MAINTAINER_GUIDE handoff contract (app.js, extra.js, RELEASE_CHECKLIST.md).", "Added lightweight version & bilingual GUIDE_DATA check in health.js."] },
  { v: "v27", d: "30 Dec 2026", ar: ["ملفات الـ PDF وExcel بقت تشمل الـ 3 أقسام كاملة: المصاريف، مقارنة الضرايب، والدخل قصاد المصاريف.", "تظبيط حجم الخطوط تلقائيًا وحماية الصفحات في الـ PDF من أي تداخل أو قص.", "إضافة أعمدة Income وNet Profit في ملف Excel السنوي."], items: ["PDF & Excel exports now include all 3 sections: Expenses, Tax Deduction Comparison (with 2026 split rate & excluded Ticket), and Income vs Expenses.", "Added auto-fit font sizing and page-break guards in PDF boxes.", "Added Income and Net Profit columns to the Yearly Excel Curve sheet."] },
  { v: "v26", d: "30 Dec 2026", ar: ["تصليح تعديل قيود البنزين وحفظ علامة التانك الجزئي.", "كل المربعات بتتقفل وتفتح، والرصيد الرئيسي بس ثابت.", "خيار عداد لـ Other وعلامة صيانة لـ Other وRepair.", "3 تقارير سنوية واضحة: مصاريف، ضرايب، ودخل قصاد مصاريف.", "زرار مباشر للتحقق من سعر الـ IRS الرسمي.", "دليل استخدام موسّع وبسيط بالعربي والإنجليزي."], items: ["Fixed editing entries and saving partial full-tank flag.", "Every secondary panel is collapsible; only the main balance stays open.", "Added Track mileage toggle for Other and Count as Maintenance flag.", "Added 3 Yearly report tabs: Expenses, Tax, and Income vs Expenses.", "Added honest IRS.gov rate link and optional irs-rates.json check.", "Expanded simple step-by-step How to use & EN/AR Guide PDF."] },
  { v: "v25", d: "30 Dec 2026", ar: ["عداد الزيت بالأميال بس.", "شلنا تنبيهات الكاوتش وحطينا مربع آخر صيانة."], items: ["Oil counter uses miles only.", "Tire alerts replaced by a simple Last service card."] },
  { v: "v24", d: "30 Dec 2026", ar: ["زرار Show بقى في نفس سطر العنوان."], items: ["Show button stays on the same line as its title."] },
  { v: "v23", d: "30 Dec 2026", ar: ["أيقونة لكل قسم.", "شرح لكل زرار بأيقونته في الدليل والـ PDF."], items: ["An icon for every section.", "Every button explained with its icon in the guide and PDF."] },
  { v: "v22", d: "30 Dec 2026", ar: ["الدخل بقى في مربع بسيط لوحده.", "شلنا المصاريف المتكررة ونسبة الشغل."], items: ["Simpler Car income card.", "Removed recurring expenses and business use %."] },
  { v: "v21", d: "30 Dec 2026", ar: ["تظبيط تمركز الأيقونات وترتيب خانات الصيانة.", "شرح تفصيلي أكتر بأمثلة وخطوات."], items: ["Centred icons and tidier maintenance fields.", "More detailed guide with steps and examples."] },
  { v: "v20", d: "30 Dec 2026", ar: ["خانة التانك الكامل علشان حساب استهلاك البنزين يبقى أدق.", "تسجيل الدخل وصافي الربح لكل ميل.", "نسبة استخدام الشغل.", "مصاريف متكررة تسجلها بضغطة واحدة."], items: ["Full tank checkbox for accurate MPG.", "Income with net profit per mile.", "Business use %.", "Recurring expenses you record with one tap."] },
  { v: "v19", d: "30 Dec 2026", ar: ["الأرقام الكبيرة بتصغر علشان تفضل جوه المربعات.", "حساب الاستهلاك بيتخطى الفترة اللي ناقص فيها جالونات أو عداد.", "ضرايب 2026: ‏72.5 سنت من يناير لآخر يونيو و76 سنت من يوليو.", "المتوسط الشهري بيتحسب من أول تسجيل في السنة."], items: ["Big numbers now shrink to fit their boxes.", "MPG skips stretches with a missing gallons or odometer entry.", "2026 tax estimate uses 72.5c (Jan-Jun) and 76c (Jul-Dec).", "Yearly monthly average counts only months since your first record."] },
  { v: "v18", d: "30 Dec 2026", items: ["Added styled printable How to use PDF guide in English & Arabic (native RTL shaping) driven by a single GUIDE_DATA source.", "Added EN / عربي language toggle inside How to use.", "Live APP_VERSION, APP_DATE, and CHANGELOG auto-sync into both PDF guides."] },
  { v: "v17", d: "30 Dec 2026", items: ["Updated How to use guide with all new features: custom Oil Change interval, Front/Rear Tires & presets, California 90-day DMV window, Tax Deduction Comparison (Ticket exclusion), Arabic → US English translation, SVG donut scaling, and What's new changelog."] },
  { v: "v16", d: "30 Dec 2026", items: ["Added visible version badge and collapsible What's new changelog.", "Expanded Arabic → US English car dictionary (wheel alignment, windshield, license plate, toll, smog check, tire rotation, flat tire).", "Added timeout guard for online translation fallback APIs."] },
  { v: "v15", d: "30 Dec 2026", items: ["Excluded non-deductible Ticket fines from Tax Deduction Comparison only (kept in spending totals and charts).", "Updated PDF/Excel tax summaries and health reconciliation checks."] },
  { v: "v14", d: "30 Dec 2026", items: ["Added Maintenance & DMV alerts card (custom Oil Change interval, Front/Rear/All 4 Tires with offline vehicle-type presets, California 90-day DMV renewal window).", "Added Tax Deduction Comparison (Standard Mileage vs Actual Expenses) with editable IRS rate per year."] },
  { v: "v13", d: "30 Dec 2026", items: ["Fixed SVG donut chart overflow with larger ring and dynamic text scaling.", "Upgraded financial math to integer cents, strict leap-year/calendar date validation, and DST-safe day diffs.", "Removed unused voice-words.json and duplicate _nojekyll files."] }
];
var LIBS = {};
function loadScript(src) {
  if (!LIBS[src]) LIBS[src] = new Promise(function (res) {
    var el = document.createElement("script"); el.src = src;
    el.onload = res; el.onerror = function () { delete LIBS[src]; res(); };
    document.head.appendChild(el);
  });
  return LIBS[src];
}
function needPdf() { return loadScript("vendor/jspdf.umd.min.js").then(function () { return loadScript("vendor/jspdf.plugin.autotable.min.js"); }); }
function needXlsx() { return loadScript("vendor/xlsx.full.min.js"); }

    if (window.top !== window.self) { document.documentElement.style.display = "none"; }
    function cl(x) {
      var o = { entries: [], log: [], odo: [], tr: {}, oil: { every: 5000, months: 6, base: null, baseDate: "" }, tires: { vtype: "sedan", every: 50000, years: 5, rotate: 7500, base: null, baseDate: "", front: { val: null, date: "" }, rear: { val: null, date: "" } }, dmv: { dueDate: "" }, tax: { rates: {} }, inc: [], rec: [], biz: 100 }; if (!x || typeof x !== "object") return o;
      var str = function (v, n) { return typeof v === "string" ? v.slice(0, n) : ""; };
      var nm = function (v) { return typeof v === "number" && isFinite(v) ? v : null; };
      var dt = function (v) { return okDate(v); };
      (Array.isArray(x.odo) ? x.odo : []).forEach(function (q) {
        if (q && dt(q.date) && nm(q.val) !== null && q.val >= 0 && nm(q.id) !== null) {
          o.odo.push({ id: q.id, date: q.date, val: q.val, why: str(q.why, 40), at: str(q.at, 40) });
        }
      });
      (Array.isArray(x.entries) ? x.entries : []).forEach(function (e) {
        if (e && dt(e.date) && nm(e.amount) !== null && nm(e.id) !== null) {
          var n = { id: e.id, date: e.date, amount: e.amount, note: str(e.note, 200), cat: str(e.cat, 80), at: str(e.at, 40) };
          if (nm(e.gal) !== null && e.gal > 0) n.gal = e.gal;
          if (e.part === true) n.part = true;
          if (e.maint === true) n.maint = true;
          if (nm(e.oid) !== null) n.oid = e.oid;
          if (dt(e.dmvDue)) n.dmvDue = e.dmvDue;
          if (e.tirePos === "all" || e.tirePos === "front" || e.tirePos === "rear") n.tirePos = e.tirePos;
          o.entries.push(n);
        }
      });
      (Array.isArray(x.log) ? x.log : []).forEach(function (l) {
        if (l && typeof l.m === "string") o.log.push({ t: str(l.t, 40), m: l.m.slice(0, 400) });
      });
      if (typeof x.view === "string" && /^\d{4}-\d\d$/.test(x.view)) o.view = x.view;
      o.ver = nm(x.ver) || 0; o.last = str(x.last, 60); if (nm(x.lastBackup)) o.lastBackup = x.lastBackup;
      if (x.oil && typeof x.oil === "object") {
        if (nm(x.oil.every) !== null && x.oil.every >= 100 && x.oil.every <= 50000) o.oil.every = Math.round(x.oil.every);
        if (nm(x.oil.months) !== null && x.oil.months >= 1 && x.oil.months <= 36) o.oil.months = Math.round(x.oil.months);
        if (nm(x.oil.base) !== null && x.oil.base >= 0) o.oil.base = x.oil.base;
        if (dt(x.oil.baseDate)) o.oil.baseDate = x.oil.baseDate;
      }
      if (x.tires && typeof x.tires === "object") {
        if (typeof x.tires.vtype === "string" && /^(sedan|ev|suv|delivery|custom)$/.test(x.tires.vtype)) o.tires.vtype = x.tires.vtype;
        if (nm(x.tires.every) !== null && x.tires.every >= 5000 && x.tires.every <= 150000) o.tires.every = Math.round(x.tires.every);
        if (nm(x.tires.years) !== null && x.tires.years >= 1 && x.tires.years <= 15) o.tires.years = Math.round(x.tires.years);
        if (nm(x.tires.rotate) !== null && x.tires.rotate >= 1000 && x.tires.rotate <= 30000) o.tires.rotate = Math.round(x.tires.rotate);
        if (nm(x.tires.base) !== null && x.tires.base >= 0) o.tires.base = x.tires.base;
        if (dt(x.tires.baseDate)) o.tires.baseDate = x.tires.baseDate;
        ["front", "rear"].forEach(function (ax) {
          var q = x.tires[ax];
          if (q && typeof q === "object") {
            if (nm(q.val) !== null && q.val >= 0) o.tires[ax].val = q.val;
            if (dt(q.date)) o.tires[ax].date = q.date;
          }
        });
      }
      if (x.dmv && typeof x.dmv === "object" && dt(x.dmv.dueDate)) o.dmv.dueDate = x.dmv.dueDate;
      if (x.tax && typeof x.tax === "object" && x.tax.rates && typeof x.tax.rates === "object") {
        Object.keys(x.tax.rates).forEach(function (yr) {
          var rv = x.tax.rates[yr];
          if (/^(19|20)\d\d$/.test(yr) && nm(rv) !== null && rv > 0 && rv <= 5) o.tax.rates[yr] = Math.round(rv * 1000) / 1000;
        });
      }
      (Array.isArray(x.inc) ? x.inc : []).forEach(function (q) { if (q && nm(q.id) !== null && dt(q.date) && nm(q.amt) > 0) o.inc.push({ id: q.id, date: q.date, amt: q.amt }); });
      (Array.isArray(x.rec) ? x.rec : []).forEach(function (q) { if (q && nm(q.id) !== null && dt(q.next) && nm(q.amt) > 0 && [1, 6, 12].indexOf(q.every) > -1) o.rec.push({ id: q.id, cat: str(q.cat, 80), amt: q.amt, every: q.every, next: q.next }); });
      if (nm(x.biz) !== null && x.biz >= 0 && x.biz <= 100) o.biz = x.biz;
      if (x.tr && typeof x.tr === "object") {
        Object.keys(x.tr).slice(-5000).forEach(function (k) {
          if (typeof x.tr[k] === "string") o.tr[k.slice(0, 400)] = x.tr[k].slice(0, 400);
        });
      }
      return o;
    }

    var KEY = "vehicle_expenses_v2", OLD_KEY = "vehicle_expenses_v1", MAX_CARS = 10;
    /* ---- cars: every car owns a full, separate data set (entries, odometer, log, oil settings) ---- */
    function carName(v) { var t = typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, 30) : ""; return t || "My car"; }
    function mkCar(name, d) { return { id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name: carName(name), d: d || cl(null) }; }
    function cdb(x) {
      var db = { cars: [], cur: "" };
      if (x && Array.isArray(x.cars)) {
        x.cars.slice(0, MAX_CARS).forEach(function (c) {
          if (c && typeof c.id === "string" && /^[\w-]{1,40}$/.test(c.id) && !db.cars.some(function (k) { return k.id === c.id; })) {
            db.cars.push({ id: c.id, name: carName(c.name), d: cl(c.d) });
          }
        });
        if (typeof x.cur === "string" && db.cars.some(function (k) { return k.id === x.cur; })) db.cur = x.cur;
        if (!db.cur && db.cars.length) db.cur = db.cars[0].id;
      }
      return db;
    }
    function countRec(x) { return (x && Array.isArray(x.cars) ? x.cars : []).reduce(function (n, c) { var d = c && c.d || {}; return n + (d.entries || []).length + (d.odo || []).length; }, 0); }
    function snapshot(raw, db) {
      try {
        var day = new Date().toDateString();
        if (!countRec(db) || localStorage.getItem(KEY + "_snapday") === day) return;
        for (var i = 6; i > 0; i--) {
          var from = KEY + "_snap" + (i > 1 ? i - 1 : ""), v = localStorage.getItem(from);
          if (v) { localStorage.setItem(KEY + "_snap" + i, v); localStorage.setItem(KEY + "_snap" + i + "_day", localStorage.getItem(i > 1 ? from + "_day" : KEY + "_snapday") || ""); }
        }
        localStorage.setItem(KEY + "_snap", raw); localStorage.setItem(KEY + "_snapday", day);
      } catch (q) { }
    }
    /* copy of the data as it was right before a delete or restore */
    function put(k, v) {
      for (var i = 6; ; i--) {
        try { localStorage.setItem(k, v); return true; } catch (q) {
          if (i < 1) return false;
          try { localStorage.removeItem(KEY + "_snap" + i); localStorage.removeItem(KEY + "_snap" + i + "_day"); } catch (r) { return false; }
        }
      }
    }
    function keepPrev() { put(KEY + "_prev", JSON.stringify(DB)); }
    function loadDB() {
      var raw = null;
      try {
        raw = localStorage.getItem(KEY);
        if (raw) {
          var db = cdb(JSON.parse(raw));
          if (db.cars.length) {
            if (countRec(db) < countRec(JSON.parse(raw))) { try { localStorage.setItem(KEY + "_damaged_" + Date.now(), raw); } catch (q) { window.LOCKED = true; } window.DAMAGED = true; }
            else snapshot(raw, db);
            return db;
          }
          throw new Error("empty");
        }
        var old = localStorage.getItem(OLD_KEY);
        if (old) {
          var p = JSON.parse(old);
          if (p && Array.isArray(p.entries)) { var c = mkCar("My car", cl(p)); return { cars: [c], cur: c.id }; }
        }
      } catch (e) {
        /* never overwrite unreadable data without keeping a copy */
        if (raw) { try { localStorage.setItem(KEY + "_damaged_" + Date.now(), raw); } catch (q) { } window.LOCKED = true; window.DAMAGED = true; }
      }
      var first = mkCar("My car", cl(null));
      return { cars: [first], cur: first.id };
    }
    var DB = loadDB(), S, sign = -1, view = new Date();
    function car() { return DB.cars.filter(function (c) { return c.id === DB.cur; })[0] || DB.cars[0]; }
    S = car().d;
    function setData(d) { car().d = d; S = d; }
    function syncViewFromS() {
      var m = S.view && /^\d{4}-\d\d$/.test(S.view) ? S.view : null;
      view = m ? new Date(parseInt(m.slice(0, 4), 10), parseInt(m.slice(5), 10) - 1, 1) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      YR = String(view.getFullYear());
    }
    var YR;
    syncViewFromS();
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }

    var OK = true;
    function $(i) { return document.getElementById(i); }
    function bn() {
      var d = S.lastBackup ? Math.floor((Date.now() - S.lastBackup) / 864e5) : null, m = $("bnote");
      if (!m) return;
      if (d === null) m.textContent = "No backup yet. Open Log and tap Backup to Notes.";
      else if (d >= 14) m.textContent = "Last backup was " + d + " days ago.";
      else m.textContent = "Last backup: " + (d === 0 ? "today" : d + " days ago");
    }
    function sv() { bn(); $("sv").textContent = !OK ? "⚠ Browser storage disabled. Use Backup." : "✓ Saved locally"; }
    function save(q) { if (!q) S.ver = Date.now(); try { if (window.LOCKED || !put(KEY, JSON.stringify(DB))) throw 0; OK = true; } catch (e) { OK = false; } sv(); if (!OK) setTimeout(function () { tell("⚠ NOT saved on this device. Open Log and back up now."); }, 0); }
    function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
    function num(n, d) { return Number(n).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d === undefined ? 1 : d }); }
    function toCents(n) { var v = Number(n); return isFinite(v) ? Math.round(v * 100) : 0; }
    function fromCents(c) { return c === 0 ? 0 : c / 100; }
    function splitPct(op, fx) {
      var opC = Math.max(0, toCents(op)), fxC = Math.max(0, toCents(fx)), totC = opC + fxC;
      if (totC <= 0) return { op: 0, fx: 0 };
      var opP = Math.round((opC * 100) / totC);
      return { op: opP, fx: 100 - opP };
    }
    function okDate(s) {
      if (typeof s !== "string" || !/^(19|20)\d\d-\d\d-\d\d$/.test(s)) return false;
      var y = parseInt(s.slice(0, 4), 10), m = parseInt(s.slice(5, 7), 10), d = parseInt(s.slice(8, 10), 10);
      if (m < 1 || m > 12 || d < 1) return false;
      var leap = (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);
      var dim = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
      return d <= dim;
    }
    function nextId() {
      var id = Date.now(), used = {};
      (S && Array.isArray(S.entries) ? S.entries : []).forEach(function (e) { used[e.id] = 1; });
      (S && Array.isArray(S.odo) ? S.odo : []).forEach(function (o) { used[o.id] = 1; });
      while (used[id]) id++;
      return id;
    }
    function money(n) { var c = toCents(n); return (c < 0 ? "−" : "") + "$" + num(Math.abs(c) / 100, 2); }
    function stamp() { var d = new Date(); return d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
    function log(m) { S.log.unshift({ t: stamp(), m: m }); S.log.length = Math.min(S.log.length, 500); S.last = stamp(); save(); }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
    function tell(m, good) {
      var e = $("msg");
      e.style.color = good ? "var(--ok)" : "var(--bad)";
      e.textContent = m;
      clearTimeout(tell.t);
      tell.t = setTimeout(function () { e.textContent = ""; }, good ? 2500 : 9000);
    }
    function fmtc(c) { return c ? c + " " : ""; }
    function slug() { return T(car().name).replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "car"; }
    function fname(part) { return "Vehicle_Expenses_" + slug() + "_" + part; }
    function pdfCar() { return T(car().name).replace(/[^\x20-\x7E]/g, "").trim(); }

    var TR_PENDING = {};
    /* offline car dictionary: used first; other words go to online translation. "Arabic|Arabic=English" */
    var NOUNS = "بنزين|وقود=gas;زيت=oil;كارتة|كارته|بوابة=toll;مرور=DMV;سموج=smog check;زوايا=alignment;لوحة|لوحات|نمرة|نمر=license plate;مسمار=nail;بنشر=flat tire;رقعة|لحام=patch;برابريز=windshield;ملاكي=sedan;فلتر|فلاتر=filter;هوا|هواء=air;مكيف|تكييف=AC;فريون=freon;فرامل|فرمل|فرملة=brake;تيل|فحمات=brake pads;طنابير|هوبات|ديسكات=rotors;كاوتش|كفر|كفرات|اطار|اطارات|عجل|عجلة=tire;جنط|جنوط=rim;بطارية=battery;دينامو=alternator;مارش|سلف=starter;بوجيه|بوجيهات=spark plugs;موتور|محرك|ماتور=engine;فتيس|جير|قير=transmission;دبرياج|كلتش=clutch;ردياتير|رديتر=radiator;مياه|ميه|ماء=water;سير|سيور=belt;طرمبة|طلمبة=pump;مساعدين|مساعد=shocks;عفشة=suspension;دركسيون=steering;شكمان|عادم=exhaust;لمبة|لمبه|لمبات=bulb;نور|انوار|فانوس|فوانيس=light;مساحات|مساحة=wipers;زجاج|ازاز=glass;مراية|مرايا=mirror;باب=door;كرسي|كراسي=seat;فرش=upholstery;دواسات=floor mats;اكصدام|اكسدام=bumper;رفرف=fender;كبوت=hood;شنطة=trunk;دهان|بوية=paint;سمكرة=body work;كهربا|كهرباء=electrical;حساس=sensor;فيوز=fuse;خرطوم=hose;مروحة=fan;عربية|سيارة=car;مخالفة|غرامة=ticket;تأمين=insurance;تسجيل|رخصة|استمارة=registration;فحص=inspection;ركنة|باركينج|موقف=parking;رسوم=fees;طريق=road;ونش|سطحة=towing;ميكانيكي=mechanic;مصنعية=labor;قطع غيار=spare parts;اكسسوارات=accessories;شاحن=charger;موبايل|تليفون=phone;شهر=month;شهور|اشهر=months;سنة=year;محطة=station;مغسلة=car wash";
    var VERBS = "تغيير|غيار|غيرت=change;تدوير|تبديل=rotation;تلميع=detailing;تصليح|اصلاح|صيانة=repair;غسيل=wash;تركيب=installation;ترصيص=balancing;ضبط|وزن=alignment;تعبئة|شحن=refill;تنظيف=cleaning;كشف=check;تجديد=renewal;نفخ=inflation";
    var ADJ = "امامي|امامية|قدام|قدامي|قدامية=front;خلفي|خلفية|ورا|وراني=rear;يمين=right;شمال|يسار=left;جديد|جديدة=new;مستعمل=used;شهري=monthly;سنوي=yearly;كامل=full";
    var WORDS = "و=and;مع=with;في|عند=at;من=from;ل=for;تاني=again;كمان=also";
    function norm(s) { return s.replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي"); }
    var DICT = new Map();
    [[NOUNS, "n"], [VERBS, "v"], [ADJ, "a"], [WORDS, "w"]].forEach(function (g) {
      g[0].split(";").forEach(function (p) {
        var q = p.split("=");
        q[0].split("|").forEach(function (k) { DICT.set(norm(k), { en: q[1], t: g[1] }); });
      });
    });
    function lookup(w) {
      var tries = [w, w.replace(/^(وال|بال|ال|لل)/, ""), w.replace(/^[وبل]/, "")];
      for (var i = 0; i < tries.length; i++) if (DICT.has(tries[i])) return DICT.get(tries[i]);
      return null;
    }
    function hasArabic(s) { return /[\u0600-\u06FF]/.test(String(s || "")); }
    /* returns "" if any Arabic word is unknown, so the original text is kept (no half translation) */
    var PHRASE_EN = [
      ["ترصيص وضبط زوايا", "balancing and wheel alignment"],
      ["ضبط زوايا", "wheel alignment"],
      ["زجاج امامي", "windshield"],
      ["رسوم طريق", "toll"],
      ["لوحه عربيه", "license plate"],
      ["لوحه سياره", "license plate"],
      ["نمره عربيه", "license plate"],
      ["فحص سموج", "smog check"],
      ["تدوير كاوتش", "tire rotation"],
      ["تبديل كاوتش", "tire rotation"],
      ["مسمار في الكاوتش", "nail in tire"],
      ["مسمار كاوتش", "nail in tire"],
      ["غيار زيت", "oil change"],
      ["تغيير زيت", "oil change"],
      ["غيار كاوتش", "tire change"],
      ["تغيير كاوتش", "tire change"]
    ];
    function dictTranslate(s) {
      var t = String(s || "").trim();
      if (!hasArabic(t)) return t;
      var nt = norm(t).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/\s+/g, " ").trim();
      for (var pi = 0; pi < PHRASE_EN.length; pi++) {
        if (nt === PHRASE_EN[pi][0]) return PHRASE_EN[pi][1].charAt(0).toUpperCase() + PHRASE_EN[pi][1].slice(1);
      }
      var words = nt.split(/[\s،,+\/-]+/).filter(Boolean);
      var out = [], nouns = [], verb = "";
      function flush() { var p = nouns.join(" "); if (verb) p = (p ? p + " " : "") + verb; if (p) out.push(p); nouns = []; verb = ""; }
      for (var i = 0; i < words.length; i++) {
        if (words[i] === "قطع" && words[i + 1] === "غيار") { nouns.push("spare parts"); i++; continue; }
        var x = lookup(words[i]);
        if (!x) { if (hasArabic(words[i])) return ""; nouns.push(words[i]); continue; }
        if (x.t === "v") { flush(); verb = x.en; }
        else if (x.t === "a") nouns.unshift(x.en);
        else if (x.t === "w") { flush(); out.push(x.en); }
        else { if (/^و/.test(words[i]) && (nouns.length || verb)) { flush(); out.push("and"); } if (x.en === "brake" && nouns.indexOf("brake pads") > -1) continue;
          if (nouns[nouns.length - 1] === "ticket") nouns.splice(nouns.length - 1, 0, x.en); else nouns.push(x.en); }
      }
      flush();
      var r = out.join(" ");
      return r.charAt(0).toUpperCase() + r.slice(1);
    }

    async function fetchWithTimeout(url, ms) {
      var ctrl = typeof AbortController === "function" ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ms || 3500) : null;
      try { return await fetch(url, { referrerPolicy: "no-referrer", signal: ctrl ? ctrl.signal : undefined }); }
      finally { if (timer) clearTimeout(timer); }
    }
    async function fetchGoogleTr(text) {
      var u = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q=" + encodeURIComponent(text);
      var r = await fetchWithTimeout(u, 3500);
      if (!r.ok) throw new Error("gtx");
      var j = await r.json();
      return (Array.isArray(j) && Array.isArray(j[0]) ? j[0].map(function (x) { return x && x[0] ? x[0] : ""; }).join("") : "").trim();
    }
    async function fetchMyMemoryTr(text) {
      var u = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=ar|en";
      var r = await fetchWithTimeout(u, 3500);
      if (!r.ok) throw new Error("mm");
      var j = await r.json();
      return (j && j.responseData && j.responseData.translatedText || "").trim();
    }
    function queueTranslate(raw) {
      var text = String(raw || "").trim();
      if (!text || !hasArabic(text)) return;
      S.tr = S.tr || {};
      if (S.tr[text]) return;
      if (TR_PENDING[text]) return;
      var tr = S.tr;
      TR_PENDING[text] = (async function () {
        try {
          var out = "";
          try { out = await fetchGoogleTr(text); } catch (e1) { }
          if (!out || hasArabic(out)) {
            try { out = await fetchMyMemoryTr(text); } catch (e2) { }
          }
          if (out && !hasArabic(out)) {
            tr[text] = out.slice(0, 400);
            save(true);
          }
        } finally {
          delete TR_PENDING[text];
        }
      })();
    }
    function translateEntries(list) {
      queueTranslate(car().name);
      (list || []).forEach(function (e) {
        if (e.cat && e.cat.indexOf(": ") > -1) queueTranslate(e.cat.split(": ").slice(1).join(": "));
        if (e.note) queueTranslate(e.note);
      });
    }

    var OPS = ["Gas", "Oil change", "Car wash", "Tires", "Ticket", "Debt", "Other"], FIX = ["Registration", "Insurance", "Smog check", "Other fixed"];
    function fillCats() {
      var h = function (l, a) { return '<optgroup label="' + l + '">' + a.map(function (c) { return "<option>" + c + "</option>"; }).join("") + "</optgroup>"; };
      $("cat").innerHTML = $("ec").innerHTML = h("Operating", OPS) + h("Fixed", FIX);
    }
    var CATCOL = { "Gas": "#2563eb", "Oil change": "#7c3aed", "Car wash": "#0891b2", "Tires": "#ea580c", "Ticket": "#dc2626", "Debt": "#be185d", "Other": "#d97706", "Registration": "#0f766e", "Insurance": "#4f46e5", "Smog check": "#ca8a04", "Other fixed": "#9333ea" };
    var RMODE = "month", RK = "total", YVIEW = "expenses";
    var KL = { op: "Operating expenses only", fixed: "Fixed expenses only", total: "Total (operating + fixed)" };
    function catKey(c) {
      if (!c) return "Other";
      if (c.indexOf("Other fixed") === 0) return "Other fixed";
      if (c.indexOf("Other") === 0) return "Other";
      return OPS.concat(FIX).indexOf(c) > -1 ? c : "Other";
    }
    function isFix(c) { return FIX.indexOf(catKey(c)) > -1; }
    function usd(n) { return "$" + num(Math.abs(toCents(n)) / 100, 2); }
    function pm(n) { var c = toCents(n); return (c < 0 ? "-" : "") + "$" + num(Math.abs(c) / 100, 2); }
    function lat(x) { var t = String(x || "").replace(/[^\x20-\x7E]/g, "").trim(); return t || (x ? "(see app)" : ""); }
    function T(x) {
      var s = String(x || "");
      if (!s) return "";
      if (S.tr && S.tr[s]) return S.tr[s];
      if (s.indexOf(": ") > -1) {
        var idx = s.indexOf(": "), pfx = s.slice(0, idx + 2), sub = s.slice(idx + 2);
        if (S.tr && S.tr[sub]) return pfx + S.tr[sub];
      }
      var d = dictTranslate(s);
      return d || s;
    }
    var OM = { a: null, n: -1, m: null };
    function odoOf(e) {
      if (!e.oid) return null;
      var a = S.odo || [];
      if (OM.a !== a || OM.n !== a.length) { OM = { a: a, n: a.length, m: new Map(a.map(function (o) { return [o.id, o]; })) }; }
      return OM.m.get(e.oid) || null;
    }


    /* ---- oil change counter ---- */
    var OIL_STEPS = [1000, 3000, 5000, 7000, 7500, 10000];
    function byDate(a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.id - b.id); }
    function addMonthsSafe(isoDate, months) {
      if (!okDate(isoDate)) return "";
      var y = parseInt(isoDate.slice(0, 4), 10), m = parseInt(isoDate.slice(5, 7), 10) - 1, d = parseInt(isoDate.slice(8, 10), 10);
      var total = m + months, ny = y + Math.floor(total / 12), nm = ((total % 12) + 12) % 12;
      var leap = (ny % 4 === 0 && ny % 100 !== 0) || (ny % 400 === 0);
      var dim = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][nm];
      var nd = Math.min(d, dim);
      return ny + "-" + String(nm + 1).padStart(2, "0") + "-" + String(nd).padStart(2, "0");
    }
    function addYearsSafe(isoDate, years) { return addMonthsSafe(isoDate, years * 12); }
    function dayDiff(a, b) {
      var au = Date.UTC(parseInt(a.slice(0, 4), 10), parseInt(a.slice(5, 7), 10) - 1, parseInt(a.slice(8, 10), 10));
      var bu = Date.UTC(parseInt(b.slice(0, 4), 10), parseInt(b.slice(5, 7), 10) - 1, parseInt(b.slice(8, 10), 10));
      return Math.round((bu - au) / 864e5);
    }
    function latestOdo() {
      var cur = null, curDate = "";
      (S.odo || []).slice().sort(byDate).forEach(function (o) { if (cur === null || o.val >= cur) { cur = o.val; curDate = o.date; } });
      return { cur: cur, curDate: curDate };
    }
    function oilInfo(refDate) {
      var td = okDate(refDate) ? refDate : iso(new Date());
      S.oil = S.oil || { every: 5000, months: 6, base: null, baseDate: "" };
      var every = S.oil.every || 5000, months = S.oil.months || 6;
      var od = (S.odo || []).slice().sort(byDate), lo = latestOdo();
      var r = { every: every, months: months, cur: lo.cur, curDate: lo.curDate, last: null, fromEntry: false, noOdo: false, driven: null, left: null, dueDate: "", daysLeft: null, state: null };
      S.entries.forEach(function (e) {
        if (e.amount >= 0 || catKey(e.cat) !== "Oil change") return;
        var o = odoOf(e);
        if (!o) {
          r.noOdo = true;
          if (!r.last || e.date > r.last.date) r.last = { val: null, date: e.date };
          return;
        }
        if (!r.last || r.last.val === null || o.date > r.last.date || (o.date === r.last.date && o.val > r.last.val)) r.last = { val: o.val, date: o.date };
      });
      r.fromEntry = !!(r.last && r.last.val !== null);
      if (!r.last && S.oil.base !== null) r.last = { val: S.oil.base, date: S.oil.baseDate || "" };
      else if (r.last && r.last.val === null && S.oil.base !== null) r.last.val = S.oil.base;
      if (r.last) {
        if (r.last.date && okDate(r.last.date)) {
          r.dueDate = addMonthsSafe(r.last.date, months);
          r.daysLeft = dayDiff(td, r.dueDate);
        }
        if (r.last.val !== null) {
          r.due = r.last.val + every;
          if (r.cur !== null) {
            r.driven = r.cur - r.last.val;
            r.left = r.due - r.cur;
            r.pct = Math.max(0, Math.min(100, r.driven / every * 100));
          }
        }
        var mState = r.left === null ? null : (r.left < 0 ? "over" : (r.left <= Math.max(300, every * 0.1) ? "soon" : "ok"));
        var dState = null; /* miles only */
        if (mState === "over" || dState === "over") r.state = "over";
        else if (mState === "soon" || dState === "soon") r.state = "soon";
        else if (mState === "ok" || dState === "ok") r.state = "ok";
      }
      if (od.length > 1) {
        var latest = od[od.length - 1], first = od.filter(function (o) { return dayDiff(o.date, latest.date) <= 60; })[0];
        var span = dayDiff(first.date, latest.date), mi = latest.val - first.val;
        if (span >= 7 && mi > 0) r.pace = mi / span;
      }
      return r;
    }
    var TIRE_PRESETS = {
      sedan:    { label: "Sedan / Compact", every: 50000, years: 5, rotate: 7500 },
      ev:       { label: "Hybrid / EV", every: 37500, years: 5, rotate: 6000 },
      suv:      { label: "SUV / Crossover", every: 50000, years: 5, rotate: 7500 },
      delivery: { label: "Delivery / High-mileage", every: 40000, years: 4, rotate: 5000 },
      custom:   { label: "Custom (warranty/shop)", every: null, years: null, rotate: null }
    };
    function calcTireAxle(last, lo, every, years, rotate, td) {
      if (!last || (last.val === null && !last.date)) return { last: null, driven: null, milesLeft: null, dueDate: "", daysLeft: null, rotLeft: null, rotDue: false, rotSoon: false, state: null };
      var r = { last: last, driven: null, milesLeft: null, dueDate: "", daysLeft: null, rotLeft: null, rotDue: false, rotSoon: false, state: null };
      if (last.date && okDate(last.date)) { r.dueDate = addYearsSafe(last.date, years); r.daysLeft = dayDiff(td, r.dueDate); }
      if (last.val !== null && lo.cur !== null) {
        r.driven = Math.max(0, lo.cur - last.val);
        r.milesLeft = (last.val + every) - lo.cur;
        var mod = r.driven % rotate;
        if (r.driven >= rotate) { r.rotDue = true; r.rotLeft = rotate - mod; }
        else { r.rotLeft = rotate - r.driven; r.rotSoon = r.rotLeft <= 500; }
      }
      var mSt = r.milesLeft === null ? null : (r.milesLeft < 0 ? "over" : (r.milesLeft <= Math.max(2000, every * 0.1) ? "soon" : "ok"));
      var dSt = r.daysLeft === null ? null : (r.daysLeft < 0 ? "over" : (r.daysLeft <= 90 ? "soon" : "ok"));
      if (mSt === "over" || dSt === "over") r.state = "over";
      else if (mSt === "soon" || dSt === "soon") r.state = "soon";
      else if (mSt === "ok" || dSt === "ok") r.state = "ok";
      return r;
    }
    function tiresInfo(refDate) {
      var td = okDate(refDate) ? refDate : iso(new Date());
      S.tires = S.tires || { vtype: "sedan", every: 50000, years: 5, rotate: 7500, base: null, baseDate: "", front: { val: null, date: "" }, rear: { val: null, date: "" } };
      var vtype = TIRE_PRESETS[S.tires.vtype] ? S.tires.vtype : "sedan";
      var every = S.tires.every || 50000, years = S.tires.years || 5, rotate = S.tires.rotate || 7500;
      var lo = latestOdo();
      var fLast = null, rLast = null;
      function pick(cur, cand) {
        if (!cur) return cand;
        if (cur.val === null && cand.val !== null) return cand;
        if (cand.val !== null && (cand.date > cur.date || (cand.date === cur.date && cand.val > cur.val))) return cand;
        if (cand.val === null && cur.val === null && cand.date > cur.date) return cand;
        return cur;
      }
      S.entries.forEach(function (e) {
        if (e.amount >= 0 || catKey(e.cat) !== "Tires") return;
        var o = odoOf(e), pos = (e.tirePos === "front" || e.tirePos === "rear") ? e.tirePos : "all";
        var cand = { val: o ? o.val : null, date: o ? o.date : e.date };
        if (pos === "all" || pos === "front") fLast = pick(fLast, cand);
        if (pos === "all" || pos === "rear") rLast = pick(rLast, cand);
      });
      if (!fLast && S.tires.front && (S.tires.front.val !== null || S.tires.front.date)) fLast = { val: S.tires.front.val, date: S.tires.front.date || "" };
      if (!rLast && S.tires.rear && (S.tires.rear.val !== null || S.tires.rear.date)) rLast = { val: S.tires.rear.val, date: S.tires.rear.date || "" };
      if (!fLast && (S.tires.base !== null || S.tires.baseDate)) fLast = { val: S.tires.base, date: S.tires.baseDate || "" };
      if (!rLast && (S.tires.base !== null || S.tires.baseDate)) rLast = { val: S.tires.base, date: S.tires.baseDate || "" };
      var front = calcTireAxle(fLast, lo, every, years, rotate, td);
      var rear = calcTireAxle(rLast, lo, every, years, rotate, td);
      var rank = { ok: 1, soon: 2, over: 3 }, state = null;
      [front.state, rear.state].forEach(function (st) { if (st && (!state || rank[st] > rank[state])) state = st; });
      return { vtype: vtype, every: every, years: years, rotate: rotate, cur: lo.cur, front: front, rear: rear, state: state, last: front.last || rear.last, driven: front.driven !== null ? front.driven : rear.driven, milesLeft: front.milesLeft !== null ? front.milesLeft : rear.milesLeft, daysLeft: front.daysLeft !== null ? front.daysLeft : rear.daysLeft, dueDate: front.dueDate || rear.dueDate, rotDue: front.rotDue || rear.rotDue, rotSoon: front.rotSoon || rear.rotSoon, rotLeft: front.rotLeft !== null ? front.rotLeft : rear.rotLeft };
    }
    function dmvInfo(refDate) {
      var td = okDate(refDate) ? refDate : iso(new Date());
      S.dmv = S.dmv || { dueDate: "" };
      var due = okDate(S.dmv.dueDate) ? S.dmv.dueDate : "";
      if (!due) return { dueDate: "", daysLeft: null, state: "none", label: "Not set" };
      var daysLeft = dayDiff(td, due);
      var state = "ok", label = "OK";
      if (daysLeft < 0) { state = "over"; label = "Overdue"; }
      else if (daysLeft <= 30) { state = "soon"; label = "Due soon"; }
      else if (daysLeft <= 90) { state = "soon"; label = "Window open"; }
      return { dueDate: due, daysLeft: daysLeft, state: state, label: label, windowOpen: daysLeft >= 0 && daysLeft <= 90 };
    }
    var DEFAULT_IRS_RATES = { "2023": 0.655, "2024": 0.67, "2025": 0.70, "2026": 0.76, "2027": 0.765 };
    function getIrsRate(yr) {
      var y = String(yr || "");
      if (S && S.tax && S.tax.rates && typeof S.tax.rates[y] === "number" && isFinite(S.tax.rates[y]) && S.tax.rates[y] > 0) return S.tax.rates[y];
      return DEFAULT_IRS_RATES[y] || (y > "2027" ? DEFAULT_IRS_RATES["2027"] : 0.70);
    }
    function bizPct() { return typeof S.biz === "number" ? S.biz : 100; }
    function taxCompare(pre, rateOverride) {
      if (!pre) return taxAllYears();
      var biz = bizPct();
      var st = stats(pre, "total");
      var yrKey = pre ? pre.slice(0, 4) : String(new Date().getFullYear());
      var auto = !(S.tax && S.tax.rates && S.tax.rates[yrKey]);
      var rate = (typeof rateOverride === "number" && isFinite(rateOverride) && rateOverride > 0) ? rateOverride : getIrsRate(yrKey);
      var actualOpC = toCents(st.spOp), actualFxC = toCents(st.spFx), grossActualC = actualOpC + actualFxC;
      var ticketC = Math.max(0, toCents(st.by["Ticket"] || 0) + toCents(st.by["Debt"] || 0));
      var actualC = Math.round(Math.max(0, grossActualC - ticketC) * biz / 100);
      var miles = (st.miles !== null && st.miles > 0) ? st.miles : null;
      if (miles === null) {
        return { biz: biz, ok: false, reason: "insufficient_miles", yrKey: yrKey, rate: rate, miles: st.miles, stdC: null, actualOpC: actualOpC, actualFxC: actualFxC, grossActualC: grossActualC, ticketC: ticketC, actualC: actualC, winner: null, diffC: null };
      }
      /* IRS 2026: 72.5c Jan-Jun, 76c Jul-Dec */
      if (yrKey === "2026" && auto && !rateOverride) {
        var h1 = 0;
        if (pre && pre.length === 7) h1 = pre.slice(5) <= "06" ? miles : 0;
        else {
          var od = (S.odo || []).slice().sort(byDate);
          var upto = function (d) { return od.filter(function (o) { return o.date < d; }).pop(); };
          var a = upto("2026-01-01") || od.filter(function (o) { return o.date >= "2026-01-01"; })[0], b = upto("2026-07-01");
          if (a && b) h1 = Math.max(0, Math.min(miles, b.val - a.val));
        }
        rate = (h1 * 0.725 + (miles - h1) * 0.76) / miles;
      }
      var stdC = Math.round(miles * rate * biz);
      var diffC = Math.abs(stdC - actualC);
      var winner = stdC > actualC ? "mileage" : (actualC > stdC ? "actual" : "tie");
      return { biz: biz, ok: true, yrKey: yrKey, rate: rate, miles: miles, stdC: stdC, actualOpC: actualOpC, actualFxC: actualFxC, grossActualC: grossActualC, ticketC: ticketC, actualC: actualC, winner: winner, diffC: diffC };
    }
    /* all time: every year is priced with its own rate */
    function taxAllYears() {
      var st = stats(null, "total"), biz = bizPct(), std = 0, miles = 0;
      yearsList().forEach(function (y) { var t = taxCompare(y); if (t.ok) { std += t.stdC; miles += t.miles; } });
      var gross = toCents(st.spOp) + toCents(st.spFx), ex = toCents(st.by["Ticket"] || 0) + toCents(st.by["Debt"] || 0);
      var act = Math.round(Math.max(0, gross - ex) * biz / 100);
      return { ok: miles > 0, biz: biz, yrKey: "All years", rate: miles && biz ? std / miles / biz : 0, miles: miles, stdC: std, actualOpC: toCents(st.spOp), actualFxC: toCents(st.spFx), grossActualC: gross, ticketC: ex, actualC: act, winner: std > act ? "mileage" : (act > std ? "actual" : "tie"), diffC: Math.abs(std - act) };
    }
    function renderChangelog() {
      var vb = $("appver"), cv = $("clver"), cb = $("changelogbody");
      if (vb) vb.textContent = APP_VERSION;
      if (cv) cv.textContent = APP_VERSION + " · " + APP_DATE;
      if (!cb) return;
      cb.innerHTML = CHANGELOG.map(function (c) {
        return '<div class="cl-ver"><div class="cl-hd"><b>' + esc(c.v) + '</b><small>' + esc(c.d) + '</small></div><ul>' +
          c.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join("") + '</ul></div>';
      }).join("");
    }
    function renderMaint() {
      var box = $("maintbody"), badge = $("maintst");
      if (!box || !badge) return;
      var o = oilInfo(), t = tiresInfo(), d = dmvInfo();
      var rank = { ok: 1, none: 0, soon: 2, over: 3 }, worst = "none";
      [o.state || "none", t.state || "none", d.state || "none"].forEach(function (s) { if ((rank[s] || 0) > (rank[worst] || 0)) worst = s; });
      if (worst === "none") { badge.textContent = ""; badge.className = "oil-st"; }
      else { badge.className = "oil-st s-" + worst; badge.textContent = worst === "over" ? "Action due" : (worst === "soon" ? "Upcoming" : "All good"); }

      function chip(st, lbl) { return st ? '<span class="oil-st s-' + st + '">' + esc(lbl) + '</span>' : '<span class="oil-st" style="opacity:.6">Not set</span>'; }
      var oilLbl = o.state === "over" ? "Overdue" : (o.state === "soon" ? "Due soon" : (o.state === "ok" ? "OK" : ""));
      var oilTxt = !o.last ? "Log an <strong>Oil change</strong> entry with odometer &amp; date to start tracking."
        : (o.driven !== null ? "Driven <strong>" + num(o.driven) + " mi</strong> · " + (o.left >= 0 ? "<strong>" + num(o.left) + " mi</strong> left" : "<strong>" + num(-o.left) + " mi overdue</strong>") : "Odometer baseline needed") +
          (o.daysLeft !== null ? "<br>Time due <strong>" + esc(o.dueDate) + "</strong> · " + (o.daysLeft >= 0 ? "<strong>" + num(o.daysLeft) + " days</strong> left" : "<strong>" + num(-o.daysLeft) + " days overdue</strong>") : "");

      function axleLine(name, ax) {
        if (!ax.last) return name + ': <span style="opacity:.7">Not logged yet</span>';
        var parts = [];
        if (ax.driven !== null) parts.push("<strong>" + num(ax.driven) + " mi</strong> driven · " + (ax.milesLeft >= 0 ? "<strong>" + num(ax.milesLeft) + " mi</strong> left" : "<strong style='color:var(--bad)'>" + num(-ax.milesLeft) + " mi overdue</strong>"));
        else parts.push("Odometer needed");
        if (ax.daysLeft !== null) parts.push("age due <strong>" + esc(ax.dueDate) + "</strong> (" + (ax.daysLeft >= 0 ? num(ax.daysLeft) + "d left" : num(-ax.daysLeft) + "d overdue") + ")");
        if (ax.rotLeft !== null) parts.push(ax.rotDue ? "<strong style='color:#fb923c'>Rotate now</strong>" : (ax.rotSoon ? "<strong style='color:#fb923c'>Rotate soon (" + num(ax.rotLeft) + " mi)</strong>" : "rotate in " + num(ax.rotLeft) + " mi"));
        return "<strong>" + name + ":</strong> " + parts.join(" · ");
      }
      var tireLbl = t.state === "over" ? "Replace now" : (t.state === "soon" ? "Due soon" : (t.state === "ok" ? "OK" : ""));
      var tireTxt = (!t.front.last && !t.rear.last)
        ? "Log a <strong>Tires</strong> entry (All 4, Front, or Rear) with odometer &amp; date to start tracking."
        : axleLine("Front", t.front) + "<br>" + axleLine("Rear", t.rear);
      var presetOpts = Object.keys(TIRE_PRESETS).map(function (k) { return '<option value="' + k + '"' + (t.vtype === k ? " selected" : "") + '>' + esc(TIRE_PRESETS[k].label) + '</option>'; }).join("");

      var dmvTxt = !d.dueDate ? "Enter your actual California DMV expiration date below (alerts open 90 days before)."
        : "Expires <strong>" + esc(d.dueDate) + "</strong> · " + (d.daysLeft < 0 ? "<strong>" + num(-d.daysLeft) + " days overdue</strong>" : (d.daysLeft <= 30 ? "<strong>" + num(d.daysLeft) + " days left</strong> (due soon)" : (d.daysLeft <= 90 ? "<strong>" + num(d.daysLeft) + " days left</strong> (90-day renewal window open)" : "<strong>" + num(d.daysLeft) + " days</strong> remaining")));

      box.innerHTML =
        '<div class="maint-item"><div class="maint-hd"><b>Oil change</b>' + chip(o.state, oilLbl) + '</div><div class="maint-meta">' + oilTxt + '<br><span style="opacity:.78">Set your own interval once — calculates from your first/latest Oil change entry.</span></div>' +
        '<div class="maint-ctrl"><label for="oilmiin">Every mi:</label><input id="oilmiin" type="number" min="100" max="50000" value="' + o.every + '"><label for="oilmoin">Every months:</label><input id="oilmoin" type="number" min="1" max="36" value="' + o.months + '"><button type="button" class="lnk" id="oilmosave">Save</button></div></div>' +
        '<div class="maint-item"><div class="maint-hd"><b>Tires (Front / Rear)</b>' + chip(t.state, tireLbl) + '</div><div class="maint-meta">' + tireTxt + '</div>' +
        '<div class="maint-ctrl"><label for="tirevt">Vehicle type:</label><select id="tirevt" style="flex:1;min-width:140px;height:38px;margin:0;padding:0 8px;font-size:13px;border-radius:10px">' + presetOpts + '</select></div>' +
        '<div class="maint-ctrl"><label for="tireev">Replace mi:</label><input id="tireev" type="number" min="5000" max="150000" value="' + t.every + '"><label for="tireyr">Max age (years):</label><input id="tireyr" type="number" min="1" max="15" value="' + t.years + '" style="max-width:58px"><label for="tirerot">Rotate every mi:</label><input id="tirerot" type="number" min="1000" max="30000" value="' + t.rotate + '"><button type="button" class="lnk" id="tiresave">Save</button></div>' +
        '<div class="maint-meta" style="margin-top:6px;font-size:11px;opacity:.75">Offline presets only — actual tire life depends on brand, treadwear warranty &amp; driving conditions. Override anytime with your shop or tire warranty rating.</div></div>' +
        '<div class="maint-item"><div class="maint-hd"><b>DMV Registration</b>' + chip(d.state === "none" ? null : d.state, d.label) + '</div><div class="maint-meta">' + dmvTxt + '</div>' +
        '<div class="maint-ctrl"><input id="dmvdatein" type="date" value="' + esc(d.dueDate) + '" aria-label="DMV expiration date"><button type="button" class="lnk" id="dmvsave">Save</button>' + (d.dueDate ? '<button type="button" class="lnk" id="dmvrenew">Renewed (+1 yr)</button>' : '') + '</div></div>';

      $("oilmosave").onclick = function () {
        var mi = Math.round(parseFloat($("oilmiin").value)), m = Math.round(parseFloat($("oilmoin").value));
        if (!(mi >= 100 && mi <= 50000)) { tell("Enter miles between 100 and 50,000."); return; }
        if (!(m >= 1 && m <= 36)) { tell("Enter months between 1 and 36."); return; }
        S.oil.every = mi; S.oil.months = m; log("Oil change interval set to " + num(mi) + " mi / " + m + " mo"); render(); tell("Saved ✓", true);
      };
      $("tirevt").onchange = function () {
        var vt = this.value, p = TIRE_PRESETS[vt];
        S.tires.vtype = vt;
        if (p && p.every) { S.tires.every = p.every; S.tires.years = p.years; S.tires.rotate = p.rotate; }
        log("Tire preset set to " + (p ? p.label : vt)); render(); tell("Preset applied ✓", true);
      };
      $("tiresave").onclick = function () {
        var ev = Math.round(parseFloat($("tireev").value)), yr = Math.round(parseFloat($("tireyr").value)), rt = Math.round(parseFloat($("tirerot").value));
        if (!(ev >= 5000 && ev <= 150000) || !(yr >= 1 && yr <= 15) || !(rt >= 1000 && rt <= 30000)) { tell("Check tire mileage/year intervals."); return; }
        S.tires.vtype = "custom"; S.tires.every = ev; S.tires.years = yr; S.tires.rotate = rt; log("Tires custom interval set to " + num(ev) + " mi / " + yr + " yr / rotate " + num(rt) + " mi"); render(); tell("Saved ✓", true);
      };
      $("dmvsave").onclick = function () {
        var dv = $("dmvdatein").value;
        if (dv && !okDate(dv)) { tell("Enter a valid DMV due date."); return; }
        S.dmv.dueDate = dv || ""; log(dv ? "DMV due date set to " + dv : "DMV due date cleared"); render(); tell("Saved ✓", true);
      };
      var rbtn = $("dmvrenew");
      if (rbtn) rbtn.onclick = async function () {
        var nxt = addYearsSafe(d.dueDate, 1);
        if (!nxt) return;
        if (await ask("Update DMV renewal due date to " + nxt + " (+1 year)?")) {
          S.dmv.dueDate = nxt; log("DMV renewed; next due " + nxt); render(); tell("Updated to " + nxt + " ✓", true);
        }
      };
    }
    function renderOil() {
      var i = oilInfo(), sel = $("oilevery"), st = $("oilst"), bar = $("oilbar");
      var opts = OIL_STEPS.slice(); if (opts.indexOf(i.every) < 0) opts.push(i.every); opts.sort(function (a, b) { return a - b; });
      sel.innerHTML = opts.map(function (v) { return '<option value="' + v + '"' + (v === i.every ? " selected" : "") + ">" + num(v) + " mi" + (OIL_STEPS.indexOf(v) < 0 ? " (custom)" : "") + "</option>"; }).join("") + '<option value="custom">Custom…</option>';
      $("oilbase").style.display = i.fromEntry ? "none" : "flex";
      $("oilbasein").value = S.oil.base !== null ? S.oil.base : "";
      var label = "", cls = "oil-st", left = "—", sub = "", info = "", pct = 0, col = "var(--ok)";
      if (!i.last) {
        sub = "No oil change recorded yet";
        info = i.noOdo ? "Your Oil change entry has no odometer reading. Edit it and add the mileage, or enter it below." : "Add an Oil change entry with its odometer reading, or enter the mileage of your last oil change below.";
      } else if (i.cur === null) {
        sub = "Next change at " + num(i.due) + " mi · last at " + num(i.last.val) + " mi";
        info = "Add a Gas or Oil change entry with an odometer reading to start counting.";
      } else {
        label = { ok: "On track", soon: "Due soon", over: "Overdue" }[i.state]; cls += " s-" + i.state;
        left = i.left >= 0 ? num(i.left) + " mi left" : num(-i.left) + " mi overdue";
        sub = "Next change at " + num(i.due) + " mi · last at " + num(i.last.val) + " mi" + (i.last.date ? " (" + i.last.date + ")" : "");
        pct = i.pct; col = i.state === "over" ? "var(--bad)" : (i.state === "soon" ? "#d97706" : "var(--ok)");
        info = "Odometer: <b>" + num(i.cur) + " mi</b> as of " + esc(i.curDate) + " (latest reading you saved).";
      }
      st.textContent = label; st.className = cls;
      $("oilleft").textContent = left; $("oilsub").textContent = sub; $("oilinfo").innerHTML = info;
      bar.style.width = pct.toFixed(1) + "%"; bar.style.background = col;
      $("oilinfo").style.display = info ? "block" : "none";
    }

    function matchKindEntry(e, kind) {
      if (e.amount >= 0) return kind === "total";
      var fx = isFix(e.cat);
      if (kind === "op") return !fx;
      if (kind === "fixed") return fx;
      return true;
    }

    function stats(pre, kind) {
      kind = kind || "total";
      var per = S.entries.filter(function (e) { return !pre || e.date.indexOf(pre) === 0; });
      var byC = {}, spC = 0, dpC = 0, gasC = 0, fills = 0, spOpC = 0, spFxC = 0;
      per.forEach(function (e) {
        var amtC = toCents(e.amount);
        if (amtC >= 0) { if (kind === "total") dpC += amtC; return; }
        var absC = -amtC;
        var f = isFix(e.cat);
        if (f) spFxC += absC; else spOpC += absC;
        if (matchKindEntry(e, kind)) {
          var k = catKey(e.cat);
          byC[k] = (byC[k] || 0) + absC;
          spC += absC;
          if (k === "Gas") { gasC += absC; fills++; }
        }
      });
      var by = {};
      Object.keys(byC).forEach(function (k) { by[k] = fromCents(byC[k]); });
      var es = per.filter(function (e) { return matchKindEntry(e, kind); });
      var od = (S.odo || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.id - b.id); });
      var inM = od.filter(function (o) { return !pre || o.date.indexOf(pre) === 0; });
      var vals = inM.map(function (o) { return o.val; });
      if (pre) {
        var floor = pre.length === 4 ? pre + "-01-01" : pre + "-01";
        var bf = od.filter(function (o) { return o.date < floor; }).pop();
        if (bf) vals.push(bf.val);
      }
      var miles = vals.length >= 2 ? Math.round((Math.max.apply(null, vals) - Math.min.apply(null, vals)) * 100) / 100 : null;
      var gal = 0, gdC = 0, mpg = null, mm = 0, mg = 0, prev = null, pend = 0;
      S.entries.forEach(function (e) {
        if (e.amount < 0 && catKey(e.cat) === "Gas" && e.gal > 0 && (!pre || e.date.indexOf(pre) === 0)) { gal += e.gal; gdC += -toCents(e.amount); }
      });
      /* MPG: only unbroken stretches. A fill-up missing gallons or odometer restarts the count. */
      S.entries.filter(function (e) { return e.amount < 0 && catKey(e.cat) === "Gas"; })
        .map(function (e) { var o = odoOf(e); return { d: e.date, g: e.gal || 0, mi: o ? o.val : null, id: e.id, part: e.part }; })
        .sort(function (a, b) { return a.d < b.d ? -1 : (a.d > b.d ? 1 : (a.mi !== null && b.mi !== null ? a.mi - b.mi : a.id - b.id)); })
        .forEach(function (f) {
          if (!(f.g > 0) || (!f.part && f.mi === null)) { prev = null; pend = 0; return; }
          if (f.part) { pend += f.g; return; }
          if (prev !== null && f.mi > prev && (!pre || f.d.indexOf(pre) === 0)) { mm += f.mi - prev; mg += pend + f.g; }
          prev = f.mi; pend = 0;
        });
      if (mg > 0) mpg = mm / mg;
      return { es: es, by: by, sp: fromCents(spC), dp: fromCents(dpC), gas: fromCents(gasC), fills: fills, miles: miles, spOp: fromCents(spOpC), spFx: fromCents(spFxC), gal: gal, ppg: gal > 0 ? (gdC / 100) / gal : null, mpg: mpg };
    }

    function fixed12() {
      var end = (RMODE === "year" ? YR + "-12" : (S.view || iso(new Date()).slice(0, 7)));
      var d = new Date(parseInt(end.slice(0, 4), 10), parseInt(end.slice(5), 10) - 12, 1);
      var a = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"), tC = 0;
      S.entries.forEach(function (e) { var m = e.date.slice(0, 7); if (e.amount < 0 && isFix(e.cat) && m >= a && m <= end) tC += -toCents(e.amount); });
      return (tC / 100) / 12;
    }

    function yearsList() {
      var s = {}; s[String(view.getFullYear())] = 1;
      S.entries.forEach(function (e) { if (e.date && e.date.length >= 4) s[e.date.slice(0, 4)] = 1; });
      return Object.keys(s).sort().reverse();
    }
    /* months to average over: from the first record of the year up to today */
    function monthsIn(yr) {
      var m = S.entries.filter(function (e) { return e.date.indexOf(yr) === 0; }).map(function (e) { return +e.date.slice(5, 7); });
      if (!m.length) return 1;
      var now = new Date(), last = String(now.getFullYear()) === yr ? now.getMonth() + 1 : 12;
      return Math.max(1, Math.max(last, Math.max.apply(null, m)) - Math.min.apply(null, m) + 1);
    }
    function activePre() { return RMODE === "year" ? YR : S.view; }
    function pulseYearWindow() {
      if (RMODE !== "year") return;
      var st = $("yearstage"); if (!st) return;
      st.classList.remove("curve-enter"); void st.offsetWidth; st.classList.add("curve-enter");
    }

    function donutCenterText(txt) {
      var n = txt.length;
      var fs = n <= 6 ? 13 : (n <= 8 ? 11.5 : (n <= 9 ? 10.6 : (n <= 10 ? 9.5 : (n <= 11 ? 8.6 : (n <= 13 ? 7.4 : 6.6)))));
      var fit = n >= 10 ? ' textLength="64" lengthAdjust="spacingAndGlyphs"' : '';
      return '<text text-anchor="middle" dominant-baseline="central" fill="currentColor" font-size="' + fs + '" font-weight="700" style="font-variant-numeric:tabular-nums"' + fit + '>' + esc(txt) + '</text>';
    }

    function svgSplitDonut(op, fx) {
      var opC = Math.max(0, toCents(op)), fxC = Math.max(0, toCents(fx)), totC = opC + fxC;
      if (totC <= 0) return "";
      var opV = fromCents(opC), fxV = fromCents(fxC), tot = fromCents(totC);
      var pct = splitPct(opV, fxV);
      var r = 44, sw = 12, c = 2 * Math.PI * r, opLen = (opC / totC) * c, fxLen = (fxC / totC) * c;
      return '<div class="chart-wrap"><div class="chart-title"><span>Split ratio (SVG)</span><span>' + pct.op + '% op · ' + pct.fx + '% fixed</span></div>' +
        '<svg class="svg-chart" viewBox="0 0 350 116" style="max-height:124px">' +
        '<g transform="translate(58,58)">' +
        '<circle r="' + r + '" fill="none" stroke="#38bdf8" stroke-width="' + sw + '" stroke-dasharray="' + opLen.toFixed(2) + ' ' + c.toFixed(2) + '" transform="rotate(-90)"/>' +
        '<circle r="' + r + '" fill="none" stroke="#10b981" stroke-width="' + sw + '" stroke-dasharray="' + fxLen.toFixed(2) + ' ' + c.toFixed(2) + '" stroke-dashoffset="' + (-opLen).toFixed(2) + '" transform="rotate(-90)"/>' +
        donutCenterText(usd(tot)) +
        '</g>' +
        '<g transform="translate(124,33)" font-size="12" fill="currentColor">' +
        '<rect width="10" height="10" rx="3" fill="#38bdf8"/><text x="16" y="9" style="font-variant-numeric:tabular-nums">Operating: ' + usd(opV) + '</text>' +
        '<rect y="22" width="10" height="10" rx="3" fill="#10b981"/><text x="16" y="31" style="font-variant-numeric:tabular-nums">Fixed: ' + usd(fxV) + '</text>' +
        '<text y="53" fill="#94a3b8" font-size="11">Total combined outflow</text>' +
        '</g></svg></div>';
    }

    function svgCatDonut(st, kind) {
      var spC = toCents(st.sp);
      if (spC <= 0) return "";
      var keys = Object.keys(st.by).sort(function (a, b) { return st.by[b] - st.by[a]; });
      var r = 44, sw = 12, c = 2 * Math.PI * r, off = 0, H = Math.max(116, 24 + keys.length * 21), arcs = "", leg = "";
      keys.forEach(function (q, i) {
        var len = (toCents(st.by[q]) / spC) * c, col = CATCOL[q] || "#64748b";
        arcs += '<circle r="' + r + '" fill="none" stroke="' + col + '" stroke-width="' + sw + '" stroke-dasharray="' + len.toFixed(2) + ' ' + c.toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90)"/>';
        leg += '<rect y="' + (i * 21) + '" width="10" height="10" rx="3" fill="' + col + '"/><text x="16" y="' + (i * 21 + 9) + '" style="font-variant-numeric:tabular-nums">' + esc(q) + ': ' + usd(st.by[q]) + '</text>';
        off += len;
      });
      return '<div class="chart-wrap"><div class="chart-title"><span>' + esc(kind) + ' by category (SVG)</span><span>' + usd(st.sp) + '</span></div>' +
        '<svg class="svg-chart" viewBox="0 0 350 ' + H + '">' +
        '<g transform="translate(58,' + (H / 2) + ')">' + arcs + donutCenterText(usd(st.sp)) + '</g>' +
        '<g transform="translate(124,' + ((H - (keys.length * 21 - 11)) / 2) + ')" font-size="12" fill="currentColor">' + leg + '</g></svg></div>';
    }

    function yearSeries(yr, kind) {
      var vals = [];
      for (var m = 1; m <= 12; m++) {
        var pre = yr + "-" + String(m).padStart(2, "0"), st = stats(pre, kind);
        vals.push(st.sp);
      }
      return vals;
    }

    function svgYearWave(yr, kind) {
      var vals = yearSeries(yr, kind), maxV = Math.max.apply(null, vals.concat([0]));
      var strokeCol = kind === "fixed" ? "#059669" : (kind === "op" ? "#0284c7" : "#7c3aed");
      var W = 360, H = 108, padX = 14, padY = 18, plotH = H - padY - 20;
      var pts = vals.map(function (v, i) {
        var x = padX + (i / 11) * (W - padX * 2);
        var y = padY + plotH - (maxV ? (v / maxV) * plotH : 0);
        return [x, y];
      });
      var line = "M " + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" L ");
      var area = line + " L " + pts[pts.length - 1][0].toFixed(1) + "," + (padY + plotH) + " L " + pts[0][0].toFixed(1) + "," + (padY + plotH) + " Z";
      var dots = pts.map(function (p, i) {
        var lbl = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i];
        return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.2" fill="' + strokeCol + '"/>' +
          '<text x="' + p[0].toFixed(1) + '" y="' + (H - 4) + '" text-anchor="middle" fill="#64748b" font-size="9.5">' + lbl + '</text>';
      }).join("");
      return '<div class="chart-wrap"><div class="chart-title"><span>12-month ' + esc(kind) + ' curve (SVG)</span><span>Peak ' + usd(maxV) + '</span></div>' +
        '<svg class="svg-chart" viewBox="0 0 ' + W + ' ' + H + '">' +
        '<defs><linearGradient id="ywg_' + kind + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + strokeCol + '" stop-opacity=".35"/><stop offset="100%" stop-color="' + strokeCol + '" stop-opacity="0"/></linearGradient></defs>' +
        '<path d="' + area + '" fill="url(#ywg_' + kind + ')"/><path d="' + line + '" fill="none" stroke="' + strokeCol + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' + dots +
        '</svg></div>';
    }

    function checkOfficialIrsRate(yrKey) {
      if (yrKey === "2026") { tell("2026 has two rates. The app applies both automatically.", true); return; }
      var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
      var tm = ctrl ? setTimeout(function () { ctrl.abort(); }, 3000) : null;
      return fetch("./irs-rates.json", { cache: "no-store", signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { if (tm) clearTimeout(tm); if (!r.ok) throw new Error("missing"); return r.json(); })
        .then(function (data) {
          var v = data && data[yrKey];
          if (typeof v === "number" && isFinite(v) && v > 0 && v <= 5) {
            S.tax = S.tax || { rates: {} }; S.tax.rates = S.tax.rates || {};
            S.tax.rates[yrKey] = Math.round(v * 1000) / 1000;
            log("Updated IRS rate for " + yrKey + " to $" + v.toFixed(3) + "/mi");
            render(); tell("Updated IRS rate: $" + v.toFixed(3) + "/mi", true);
          } else {
            tell("Check IRS.gov and type the latest rate manually.");
          }
        })
        .catch(function () {
          if (tm) clearTimeout(tm);
          tell("Static offline app cannot read IRS.gov directly. Tap Open IRS.gov to check, then type the rate.");
        });
    }
    function taxCardHtml(tc, pre) {
      var isSplit26 = tc.yrKey === "2026" && !(S.tax && S.tax.rates && S.tax.rates["2026"]);
      var tWin = tc.winner === "mileage"
        ? "Standard Mileage is " + usd(fromCents(tc.diffC)) + " higher"
        : (tc.winner === "actual"
          ? "Actual Expenses is " + usd(fromCents(tc.diffC)) + " higher"
          : (tc.winner === "tie" ? "Both methods equal " + usd(fromCents(tc.actualC)) : ""));
      return '<div class="tax-card"><div class="tax-hd"><span>Tax Deduction Comparison (' + esc(tc.yrKey) + ')</span>' +
        '<label class="tax-rate" for="taxratein">IRS $/mi <input id="taxratein" type="number" step="0.005" min="0.01" max="5" value="' + Math.round(tc.rate * 1000) / 1000 + '"></label></div>' +
        (isSplit26 ? '<div class="irs-split">2026 IRS split rate active: <b>$0.725/mi</b> (Jan–Jun) &amp; <b>$0.760/mi</b> (Jul–Dec). Type a number above to override.</div>' : '') +
        '<div class="irs-links"><a href="https://www.irs.gov/tax-professionals/standard-mileage-rates" target="_blank" rel="noopener noreferrer">Open IRS.gov ↗</a><button type="button" id="irscheckbtn">Check rate</button><button type="button" id="irsauto">Auto rate</button></div>' +
        '<div class="irs-links"><label class="tax-rate">Business use % <input id="bizin" type="number" min="0" max="100" value="' + tc.biz + '"></label></div>' +
        (DEFAULT_IRS_RATES[tc.yrKey] ? "" : '<div class="irs-split">No built-in rate for ' + esc(tc.yrKey) + '. Check IRS.gov.</div>') +
        '<div class="tax-grid">' +
        '<div class="tax-box' + (tc.winner === "mileage" ? " win" : "") + '"><i>Standard Mileage</i><b>' + (tc.ok ? usd(fromCents(tc.stdC)) : "—") + '</b><small>' + (tc.ok ? num(tc.miles) + " mi × " + tc.biz + "% × $" + tc.rate.toFixed(3) : "Need 2+ odometer readings") + '</small></div>' +
        '<div class="tax-box' + (tc.winner === "actual" ? " win" : "") + '"><i>Actual Expenses</i><b>' + usd(fromCents(tc.actualC)) + '</b><small>Op ' + usd(fromCents(tc.actualOpC)) + " + Fixed " + usd(fromCents(tc.actualFxC)) + (tc.ticketC > 0 ? '<br><span style="color:#fb923c">Excluded ' + usd(fromCents(tc.ticketC)) + ' non-deductible (Ticket / Debt)</span>' : '') + '</small></div>' +
        '</div>' +
        (tc.ok ? '<div class="tax-win">' + esc(tWin) + '</div>' : '<div class="tax-note" style="color:#fb923c">Save odometer readings on at least two entries in this period to compare Standard Mileage vs Actual Expenses.</div>') +
        '<div class="tax-note">Estimate only — confirm current IRS rate and business-use % with your tax preparer.</div></div>';
    }
    function incomeStats(pre) {
      var st = stats(pre, "total");
      var opC = toCents(st.spOp), fxC = toCents(st.spFx), totC = opC + fxC;
      var list = (S.inc || []).filter(function (x) { return x && x.date && (!pre || x.date.indexOf(pre) === 0); });
      var incC = list.reduce(function (t, x) { return t + toCents(x.amt); }, 0);
      var netC = incC - totC;
      var pct = incC > 0 ? Math.round((totC / incC) * 1000) / 10 : null;
      return { opC: opC, fxC: fxC, totC: totC, incC: incC, netC: netC, pct: pct, list: list };
    }
    function yearlyIncomeHtml(yr) {
      var iv = incomeStats(yr);
      var opC = iv.opC, fxC = iv.fxC, totC = iv.totC, incList = iv.list, incC = iv.incC, netC = iv.netC, pct = iv.pct;
      var html = '<div class="inc-grid">' +
        '<div class="inc-box"><i>Total Income</i><b>' + usd(fromCents(incC)) + '</b></div>' +
        '<div class="inc-box"><i>Total Expenses</i><b>' + usd(fromCents(totC)) + '</b></div>' +
        '<div class="inc-box ' + (netC < 0 ? "bad" : "ok") + '"><i>Net Profit</i><b>' + usd(fromCents(netC)) + '</b></div>' +
        '<div class="inc-box"><i>Expense % of Income</i><b>' + (pct !== null ? pct.toFixed(1) + "%" : "—") + '</b></div>' +
        '</div>' +
        '<div class="tax-note" style="margin:-2px 0 8px">Operating: ' + usd(fromCents(opC)) + ' + Fixed: ' + usd(fromCents(fxC)) + ' = ' + usd(fromCents(totC)) + '</div>';
      var rows = "";
      for (var m = 1; m <= 12; m++) {
        var mp = yr + "-" + String(m).padStart(2, "0");
        var mst = stats(mp, "total");
        var moutC = toCents(mst.spOp) + toCents(mst.spFx);
        var mincC = incList.filter(function (x) { return x.date.indexOf(mp) === 0; }).reduce(function (t, x) { return t + toCents(x.amt); }, 0);
        if (!moutC && !mincC) continue;
        var mnetC = mincC - moutC;
        var mname = new Date(+yr, m - 1, 1).toLocaleDateString("en-US", { month: "short" });
        rows += '<div class="inc-row"><span>' + mname + '</span><span>In ' + usd(fromCents(mincC)) + ' · Out ' + usd(fromCents(moutC)) + '</span><b class="' + (mnetC < 0 ? "bad" : "ok") + '">' + usd(fromCents(mnetC)) + '</b></div>';
      }
      if (rows) html += '<div class="tax-card" style="padding:4px 0">' + rows + '</div>';
      else html += '<div class="oilnote" style="margin:6px 0 0">No income or expenses logged in ' + esc(yr) + ' yet.</div>';
      return html;
    }
    function renderReport() {
      var isYr = RMODE === "year", pre = activePre(), k = RK, st = stats(pre, k), al = stats(null, k);
      var ml = view.toLocaleDateString("en-US", { month: "long", year: "numeric" });
      var ys = yearsList();
      if (ys.indexOf(YR) < 0) YR = ys[0];
      $("yval").textContent = YR;
      $("ypicker").style.display = isYr ? "inline-flex" : "none";
      $("rprev").style.display = isYr ? "none" : "inline-flex";
      $("rnext").style.display = isYr ? "none" : "inline-flex";
      $("repcard").className = "card rep-card kind-" + k + (isYr ? " year-mode" : "");
      $("rmode").setAttribute("data-mode", RMODE);
      $("rmodebadge").textContent = (isYr ? "Yearly · " : "Monthly · ") + k.toUpperCase();
      $("rlabel").textContent = isYr ? "Year " + YR : ml;
      $("rsub").textContent = isYr ? "12-month " + KL[k].toLowerCase() : KL[k];
      $("ybundle").style.display = isYr ? "flex" : "none";
      if ($("yviews")) {
        $("yviews").style.display = isYr ? "flex" : "none";
        Array.prototype.forEach.call($("yviews").children, function (b) { b.classList.toggle("on", b.getAttribute("data-yv") === YVIEW); });
      }
      if ($("rk")) $("rk").style.display = (!isYr || YVIEW === "expenses") ? "" : "none";

      var baseSplit = stats(pre, "total");
      var kpTot = fromCents(toCents(baseSplit.spOp) + toCents(baseSplit.spFx));
      [["kp_op", usd(baseSplit.spOp)], ["kp_fx", usd(baseSplit.spFx)], ["kp_tot", usd(kpTot)]].forEach(function (pair) {
        var el = $(pair[0]); el.textContent = pair[1];
        el.style.fontSize = pair[1].length >= 13 ? "9.5px" : (pair[1].length >= 11 ? "10.5px" : (pair[1].length >= 10 ? "11.5px" : ""));
      });
      Array.prototype.forEach.call($("rk").children, function (b) { b.classList.toggle("on", b.getAttribute("data-k") === k); });

      var D = "—", mi = st.miles > 0 ? st.miles : null;
      var cur = (S.odo || []).reduce(function (m, o) { return Math.max(m, o.val); }, 0), h = "";
      function big(l, v, sub, u) { return '<div class="pm"><span>' + l + '</span><b>' + v + (u === "" ? "" : '<i>' + (u || "/mi") + '</i>') + '</b><small>' + sub + '</small></div>'; }
      function pv(x) { return "$" + x.toFixed(3); }

      var tc = taxCompare(pre);
      if (isYr && YVIEW === "tax") {
        h += taxCardHtml(tc, pre);
      } else if (isYr && YVIEW === "income") {
        h += yearlyIncomeHtml(YR);
      } else {
        if (isYr) {
          if (k === "op") h += '<div class="pmrow">' + big("Operating", usd(st.spOp), "year total", "") + big("Monthly avg", usd(st.spOp / monthsIn(YR)), "per month", "/mo") + '</div>';
          else if (k === "fixed") h += '<div class="pmrow">' + big("Fixed", usd(st.spFx), "year total", "") + big("Monthly avg", usd(st.spFx / monthsIn(YR)), "per month", "/mo") + '</div>';
          else h += '<div class="pmrow">' + big("Total spent", usd(st.spOp + st.spFx), "op + fixed", "") + big("Op / Fixed", usd(st.spOp) + "<br>" + usd(st.spFx), "op, then fixed", "") + '</div>';
          h += svgYearWave(YR, k);
          var ty = k === "fixed" ? [["Fixed / mi", mi ? pv(st.spFx / mi) : D], ["Miles", st.miles !== null ? num(st.miles) : D], ["Fixed items", String(st.es.length)]] :
            (k === "op" ? [["Miles", st.miles !== null ? num(st.miles) : D], ["Op / mi", mi ? pv(st.spOp / mi) : D], ["Fill-ups", String(st.fills)], ["MPG", st.mpg !== null ? st.mpg.toFixed(1) : D], ["$/gal", st.ppg !== null ? "$" + st.ppg.toFixed(3) : D], ["Gallons", st.gal > 0 ? st.gal.toFixed(1) : D]] :
              [["Miles", st.miles !== null ? num(st.miles) : D], ["Total / mi", mi ? pv((st.spOp + st.spFx) / mi) : D], ["Deposits", usd(st.dp)], ["MPG", st.mpg !== null ? st.mpg.toFixed(1) : D], ["$/gal", st.ppg !== null ? "$" + st.ppg.toFixed(3) : D], ["Gallons", st.gal > 0 ? st.gal.toFixed(1) : D]]);
          h += '<div class="tiles">' + ty.map(function (x) { var fs = x[1].length >= 12 ? ' style="font-size:10.5px"' : (x[1].length >= 9 ? ' style="font-size:12px"' : ''); return '<div class="tile"><span>' + x[0] + '</span><b' + fs + '>' + x[1] + '</b></div>'; }).join("") + '</div>';
        } else {
          if (k === "fixed") { h += '<div class="pmrow">' + big("Fixed paid", usd(st.spFx), "this month", "") + big("12-month avg", usd(fixed12()), "per month", "/mo") + '</div>'; }
          else if (mi) {
            if (k === "total") h += '<div class="pmrow">' + big("Operating", pv(st.spOp / mi), usd(st.spOp) + " ÷ " + num(mi) + " mi") + big("Total / mi", pv((st.spOp + st.spFx) / mi), usd(st.spOp + st.spFx) + " ÷ " + num(mi) + " mi") + '</div>';
            else h += '<div class="pmrow">' + big("Operating", pv(st.spOp / mi), usd(st.spOp) + " ÷ " + num(mi) + " mi") + big("Gas cost", pv(st.gas / mi), usd(st.gas) + " ÷ " + num(mi) + " mi") + '</div>';
          }
          else { h += '<div class="oilnote" style="margin:0 0 12px">Save odometer readings on at least two Gas or Oil change entries for cost per mile.</div>'; }
          h += k === "total" ? svgSplitDonut(baseSplit.spOp, baseSplit.spFx) : svgCatDonut(st, k);
          var tm = k === "fixed" ? [["Fixed / mi", mi ? pv(st.spFx / mi) : D], ["Miles", st.miles !== null ? num(st.miles) : D], ["Odometer", cur ? num(cur) : D]] :
            [["Miles", st.miles !== null ? num(st.miles) : D], ["Odometer", cur ? num(cur) : D], ["Fill-ups", String(st.fills)], ["MPG", st.mpg !== null ? st.mpg.toFixed(1) : D], ["$/gal", st.ppg !== null ? "$" + st.ppg.toFixed(3) : D], ["Gallons", st.gal > 0 ? st.gal.toFixed(1) : D]];
          h += '<div class="tiles">' + tm.map(function (x) { var fs = x[1].length >= 12 ? ' style="font-size:10.5px"' : (x[1].length >= 9 ? ' style="font-size:12px"' : ''); return '<div class="tile"><span>' + x[0] + '</span><b' + fs + '>' + x[1] + '</b></div>'; }).join("") + '</div>';
          if (k !== "fixed" && al.miles > 0) { h += '<div class="oilnote" style="margin:10px 0 0">All time: <b>' + pv(al.spOp / al.miles) + '</b>/mi operating · <b>' + num(al.miles) + '</b> mi</div>'; }
        }
        if (!isYr) h += taxCardHtml(tc, pre);
        var keys = Object.keys(st.by).sort(function (a, b) { return st.by[b] - st.by[a]; });
        if (!keys.length) h += '<div style="color:var(--mut);font-size:14px;margin-top:10px">No ' + k + ' spending in this period.</div>';
        keys.forEach(function (q) {
          var c = CATCOL[q] || "#64748b", pc = st.sp ? st.by[q] / st.sp * 100 : 0;
          h += '<div class="bar"><div class="bh"><span><i style="background:' + c + '"></i>' + esc(q) + '</span><b>' + usd(st.by[q]) + (mi ? '<em>$' + (st.by[q] / mi).toFixed(3) + '/mi</em>' : '') + '</b></div><div class="bt"><div style="width:' + pc.toFixed(1) + '%;background:' + c + '"></div></div></div>';
        });
      }
      $("repbody").innerHTML = h;
      var icb = $("irscheckbtn");
      if (icb) icb.onclick = function () { checkOfficialIrsRate(tc.yrKey); };
      var au = $("irsauto"), bz = $("bizin");
      if (au) au.onclick = function () { if (S.tax && S.tax.rates) delete S.tax.rates[tc.yrKey]; save(); renderReport(); tell("Automatic rate restored ✓", true); };
      if (bz) bz.onchange = function () { var v = parseFloat(this.value); if (!(v >= 0 && v <= 100)) { tell("Enter 0 to 100."); return; } S.biz = v; save(); renderReport(); };
      var tri = $("taxratein");
      if (tri) tri.onchange = function () {
        var v = parseFloat(this.value);
        if (!(v > 0 && v <= 5)) { tell("Enter a valid IRS rate (e.g. 0.70)."); this.value = getIrsRate(tc.yrKey); return; }
        S.tax = S.tax || { rates: {} };
        S.tax.rates[tc.yrKey] = Math.round(v * 1000) / 1000;
        save(); renderReport(); tell("IRS rate saved ✓", true);
      };

      var pTag = isYr ? "Year " + YR : ml;
      $("xtag").textContent = pTag + " · " + k.toUpperCase();
      $("xpdf").lastElementChild.textContent = "PDF · " + pTag + " (" + k.toUpperCase() + ")";
      $("xxl").lastElementChild.textContent = "Excel · " + k.toUpperCase();
    }

    function setReportDrawer(open) {
      var d = $("repdrawer"), b = $("reptog");
      d.style.display = open ? "block" : "none";
      b.setAttribute("aria-expanded", open ? "true" : "false");
      b.textContent = open ? "Hide ▲" : "Show ▼";
      if (!open) closeYearMenu();
    }

    function closeYearMenu() { $("ymenu").style.display = "none"; $("ybtn").setAttribute("aria-expanded", "false"); }
    $("ybtn").onclick = function (ev) {
      ev.stopPropagation();
      var menu = $("ymenu");
      if (menu.style.display === "block") { closeYearMenu(); return; }
      var ys = yearsList();
      menu.innerHTML = ys.map(function (y) { return '<button type="button" class="y-opt' + (y === YR ? ' on' : '') + '" data-y="' + y + '">' + y + '</button>'; }).join("");
      var rect = $("ybtn").getBoundingClientRect();
      menu.style.top = (rect.bottom + 6) + "px";
      menu.style.left = Math.max(12, Math.min(window.innerWidth - 144, rect.right - 132)) + "px";
      menu.style.display = "block";
      $("ybtn").setAttribute("aria-expanded", "true");
    };
    $("ymenu").onclick = function (ev) {
      var b = ev.target.closest("[data-y]"); if (!b) return;
      YR = b.getAttribute("data-y"); closeYearMenu(); renderReport(); pulseYearWindow();
    };
    document.addEventListener("click", function (ev) { if (!ev.target.closest("#ymenu") && !ev.target.closest("#ybtn")) closeYearMenu(); });
    window.addEventListener("resize", closeYearMenu);
    window.addEventListener("scroll", closeYearMenu, { passive: true });

    function downloadSvgSnapshot() {
      var isYr = RMODE === "year", pre = activePre(), k = RK, st = stats(pre, k);
      var title = isYr ? "Year " + YR : view.toLocaleDateString("en-US", { month: "long", year: "numeric" });
      var keys = Object.keys(st.by).sort(function (a, b) { return st.by[b] - st.by[a]; }).slice(0, 9);
      var hdrColor = k === "fixed" ? "#064e3b" : (k === "op" ? "#0f172a" : "#1e1b4b");
      var accent = k === "fixed" ? "#34d399" : (k === "op" ? "#38bdf8" : "#c4b5fd");
      var h = 180 + keys.length * 30;
      var bars = keys.map(function (q, i) {
        var y = 142 + i * 28, pc = st.sp ? st.by[q] / st.sp : 0, col = CATCOL[q] || "#2563eb";
        return '<text x="28" y="' + (y + 12) + '" font-size="12" fill="#0f172a">' + esc(q) + '</text>' +
          '<rect x="145" y="' + y + '" width="280" height="14" rx="7" fill="#e2e8f0"/>' +
          '<rect x="145" y="' + y + '" width="' + Math.max(6, 280 * pc).toFixed(1) + '" height="14" rx="7" fill="' + col + '"/>' +
          '<text x="572" y="' + (y + 12) + '" text-anchor="end" font-size="12" font-weight="700" fill="#0f172a">' + usd(st.by[q]) + '</text>';
      }).join("");
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 ' + h + '" width="600" height="' + h + '" style="font-family:system-ui,-apple-system,sans-serif">' +
        '<rect width="600" height="' + h + '" rx="28" fill="#f8fafc"/>' +
        '<rect x="16" y="16" width="568" height="98" rx="22" fill="' + hdrColor + '"/>' +
        '<text x="36" y="54" font-size="22" font-weight="700" fill="#fff">Vehicle Expenses — ' + esc(title) + '</text>' +
        '<text x="36" y="82" font-size="13" fill="' + accent + '"' + ((car().name + KL[k] + usd(st.sp)).length > 62 ? ' textLength="528" lengthAdjust="spacingAndGlyphs"' : '') + '>' + esc(car().name) + ' · ' + esc(KL[k]) + ' · Period Total: ' + usd(st.sp) + '</text>' +
        (bars || '<text x="28" y="154" font-size="13" fill="#64748b">No spending in this period.</text>') + '</svg>';
      /* strip control characters: they make an SVG file unreadable */
      var img = new Image(), u = URL.createObjectURL(new Blob([svg.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")], { type: "image/svg+xml" }));
      img.onload = function () {
        var c = document.createElement("canvas"); c.width = 1200; c.height = h * 2;
        c.getContext("2d").drawImage(img, 0, 0, 1200, h * 2); URL.revokeObjectURL(u);
        c.toBlob(function (b) { if (b) saveFile(fname(pre + "_" + k) + ".png", b); else tell("Could not create image."); }, "image/png");
      };
      img.onerror = function () { tell("Could not create image."); };
      img.src = u;
    }

    async function ex(f, a, b) {
      setReportDrawer(true);
      var ids = ["xpdf", "xxl", "xall", "ybundle"]; ids.forEach(function (i) { $(i).disabled = true; });
      try {
        translateEntries(S.entries);
        var pending = Object.keys(TR_PENDING).map(function (k) { return TR_PENDING[k]; });
        if (pending.length) {
          await Promise.race([Promise.allSettled(pending), new Promise(function (res) { setTimeout(res, 8000); })]);
        }
        if (S.entries.some(function (e) { return hasArabic(T(e.note)) || hasArabic(T(e.cat)); })) tell("Some Arabic text is not translated yet. Connect to the internet and export again.");
        await f(a, b);
      } finally { ids.forEach(function (i) { $(i).disabled = false; }); renderReport(); }
    }
    async function saveFile(name, data) {
      try {
        var mime = /\.png$/.test(name) ? "image/png" : /\.pdf$/.test(name) ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
        var blob = new Blob([data], { type: mime }), f = new File([blob], name, { type: mime });
        if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (err) {
          if (err && err.name === "AbortError") return;
          if (err && err.name === "NotAllowedError") {
            var p = ask("Your file is ready. Save / share it now?");
            var go = function () { navigator.share({ files: [f] }).catch(function () { }); };
            $("my").addEventListener("click", go);
            await p; $("my").removeEventListener("click", go); return;
          }
        } }
        var u = URL.createObjectURL(blob), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
      } catch (e) { tell("Could not save file."); }
    }

    function drawPdfCharts(d, pre, kind, startY) {
      var W = d.internal.pageSize.getWidth(), M = 40, cw = W - 2 * M, y = startY;
      var st = stats(pre, kind);

      // 1. Yearly 12-month curve chart inside PDF
      if (pre && pre.length === 4) {
        var vals = yearSeries(pre, kind);
        var maxV = Math.max.apply(null, vals.concat([1]));
        var ch = 104;
        d.setFillColor(248, 250, 252);
        d.setDrawColor(203, 213, 225);
        d.roundedRect(M, y, cw, ch + 22, 8, 8, "FD");
        d.setFont("helvetica", "bold"); d.setFontSize(9); d.setTextColor(15, 23, 42);
        d.text("12-MONTH CURVE (" + kind.toUpperCase() + ") - PEAK " + usd(Math.max.apply(null, vals)), M + 12, y + 15);
        var px = M + 16, py = y + 26, pw = cw - 32, ph = ch - 28;
        var strokeRgb = kind === "fixed" ? [5, 150, 105] : (kind === "op" ? [2, 132, 199] : [124, 58, 237]);
        d.setDrawColor(strokeRgb[0], strokeRgb[1], strokeRgb[2]);
        d.setLineWidth(2);
        var prevX = null, prevY = null;
        var months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
        for (var i = 0; i < 12; i++) {
          var x = px + (i / 11) * pw;
          var vy = py + ph - (vals[i] / maxV) * ph;
          if (prevX !== null) d.line(prevX, prevY, x, vy);
          d.setFillColor(strokeRgb[0], strokeRgb[1], strokeRgb[2]);
          d.circle(x, vy, 2.6, "F");
          d.setFont("helvetica", "normal"); d.setFontSize(7.5); d.setTextColor(100, 116, 139);
          d.text(months[i], x - 2, py + ph + 11);
          prevX = x; prevY = vy;
        }
        d.setLineWidth(1);
        y += ch + 34;
      }

      // 2. Category horizontal bars chart inside PDF
      var keys = Object.keys(st.by).sort(function (a, b) { return st.by[b] - st.by[a]; }).slice(0, 9);
      if (keys.length) {
        var bh = 22 + keys.length * 18;
        d.setFillColor(248, 250, 252);
        d.setDrawColor(226, 232, 240);
        d.roundedRect(M, y, cw, bh, 8, 8, "FD");
        d.setFont("helvetica", "bold"); d.setFontSize(9); d.setTextColor(15, 23, 42);
        d.text("CATEGORY BREAKDOWN CHART (" + kind.toUpperCase() + ")", M + 12, y + 14);
        keys.forEach(function (q, idx) {
          var by = y + 23 + idx * 18;
          var ratio = st.sp ? st.by[q] / st.sp : 0;
          d.setFont("helvetica", "normal"); d.setFontSize(8.5); d.setTextColor(30, 41, 59);
          d.text(lat(q), M + 12, by + 9);
          var barX = M + 115, barW = cw - 205;
          d.setFillColor(226, 232, 240);
          d.roundedRect(barX, by + 1, barW, 10, 4, 4, "F");
          var hex = (CATCOL[q] || "#2563eb").replace("#", "");
          var r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
          d.setFillColor(r, g, b);
          d.roundedRect(barX, by + 1, Math.max(4, barW * ratio), 10, 4, 4, "F");
          d.setFont("helvetica", "bold"); d.setFontSize(8.5); d.setTextColor(15, 23, 42);
          d.text(usd(st.by[q]), W - M - 10, by + 9, { align: "right" });
        });
        y += bh + 14;
      }

      // 3. Split ratio bar for Total mode
      if (kind === "total" && (st.spOp + st.spFx) > 0) {
        var tot = fromCents(toCents(st.spOp) + toCents(st.spFx)), opP = st.spOp / tot, fxP = st.spFx / tot, pct = splitPct(st.spOp, st.spFx);
        d.setFont("helvetica", "bold"); d.setFontSize(8.5); d.setTextColor(71, 85, 105);
        d.text("SPLIT RATIO: Operating " + pct.op + "% (" + usd(st.spOp) + ")  |  Fixed " + pct.fx + "% (" + usd(st.spFx) + ")", M, y + 8);
        d.setFillColor(2, 132, 199); d.rect(M, y + 13, cw * opP, 8, "F");
        d.setFillColor(16, 185, 129); d.rect(M + cw * opP, y + 13, cw * fxP, 8, "F");
        y += 32;
      }
      return y;
    }

    function fitPdfFont(d, txt, maxW, maxFs, minFs) {
      var fs = maxFs; d.setFontSize(fs);
      while (fs > minFs && d.getTextWidth(txt) > maxW) { fs -= 0.5; d.setFontSize(fs); }
      return fs;
    }

    function drawPdfSection(d, pre, kind, isFirst) {
      var st = stats(pre, kind), allC = 0;
      S.entries.forEach(function (e) { if (e.amount >= 0 || !isFix(e.cat)) allC += toCents(e.amount); });
      var all = fromCents(allC);
      var label = !pre ? "All time" : (pre.length === 4 ? "Year " + pre : new Date(parseInt(pre.slice(0, 4), 10), parseInt(pre.slice(5), 10) - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" }));
      var W = d.internal.pageSize.getWidth(), M = 40;
      if (!isFirst) d.addPage();

      var hdrRgb = kind === "fixed" ? [6, 78, 59] : (kind === "op" ? [15, 23, 42] : [30, 27, 75]);
      var accRgb = kind === "fixed" ? [52, 211, 153] : (kind === "op" ? [56, 189, 248] : [196, 181, 253]);
      d.setFillColor(hdrRgb[0], hdrRgb[1], hdrRgb[2]); d.rect(0, 0, W, 84, "F");
      d.setFillColor(accRgb[0], accRgb[1], accRgb[2]); d.rect(0, 80, W, 4, "F");
      d.setTextColor(255, 255, 255); d.setFont("helvetica", "bold"); d.setFontSize(20); d.text("Vehicle Expenses Report", M, 40);
      d.setFont("helvetica", "normal"); d.setFontSize(10.5); d.setTextColor(accRgb[0], accRgb[1], accRgb[2]); d.text((pdfCar() ? pdfCar() + "  •  " : "") + label + "  •  " + KL[kind], M, 64);

      var bx = kind === "op"
        ? [["Operating Total", usd(st.spOp)], ["Miles", st.miles !== null ? num(st.miles) : "—"], ["Cost / mi", st.miles > 0 ? "$" + (st.spOp / st.miles).toFixed(3) : "—"], ["Fill-ups", String(st.fills)]]
        : (kind === "fixed"
          ? [["Fixed Total", usd(st.spFx)], ["12-Mo Avg", usd(fixed12())], ["Fixed / mi", st.miles > 0 ? "$" + (st.spFx / st.miles).toFixed(3) : "—"], ["Items", String(st.es.length)]]
          : [["Operating", usd(st.spOp)], ["Fixed", usd(st.spFx)], ["Combined Total", usd(st.spOp + st.spFx)], ["Balance", pm(Math.round(all * 100) / 100 || 0)]]);

      var bw = (W - 2 * M - 30) / 4;
      bx.forEach(function (b, i) {
        var x = M + i * (bw + 10);
        d.setFillColor(241, 245, 249); d.roundedRect(x, 100, bw, 50, 7, 7, "F");
        d.setTextColor(100, 116, 139); d.setFont("helvetica", "bold"); d.setFontSize(8); d.text(b[0].toUpperCase(), x + 9, 117);
        d.setTextColor(15, 23, 42); d.setFont("helvetica", "bold"); fitPdfFont(d, b[1], bw - 18, 13, 7.5); d.text(b[1], x + 9, 138);
      });

      var chartEndY = drawPdfCharts(d, pre, kind, 164);
      if (kind === "total") {
        var pageH = d.internal.pageSize.getHeight();
        var cwFull = W - 2 * M;
        var tcPdf = taxCompare(pre);
        var isSplit26Pdf = tcPdf.yrKey === "2026" && !(S.tax && S.tax.rates && S.tax.rates["2026"]);
        var taxBoxH = isSplit26Pdf ? 90 : 78;
        if (chartEndY + taxBoxH > pageH - 42) { d.addPage(); chartEndY = 44; }
        d.setFillColor(248, 250, 252); d.setDrawColor(203, 213, 225);
        d.roundedRect(M, chartEndY, cwFull, taxBoxH, 7, 7, "FD");
        d.setFont("helvetica", "bold"); d.setFontSize(8.5); d.setTextColor(15, 23, 42);
        d.text("TAX DEDUCTION COMPARISON (" + tcPdf.yrKey + ")", M + 10, chartEndY + 14);
        d.setFont("helvetica", "normal"); d.setFontSize(7.5); d.setTextColor(71, 85, 105);
        var rateTxt = "IRS Rate: $" + tcPdf.rate.toFixed(3) + "/mi";
        if (isSplit26Pdf) {
          d.text("2026 IRS split rate: $0.725/mi (Jan-Jun) & $0.760/mi (Jul-Dec) | Active blended: $" + tcPdf.rate.toFixed(3) + "/mi", M + 10, chartEndY + 25);
          rateTxt = "";
        }
        var ty0 = isSplit26Pdf ? chartEndY + 34 : chartEndY + 23;
        var tw2 = (cwFull - 30) / 2;
        var stdVal = tcPdf.ok ? usd(fromCents(tcPdf.stdC)) : "Need 2+ odo";
        var actVal = usd(fromCents(tcPdf.actualC));
        d.setFillColor(tcPdf.winner === "mileage" ? 220 : 255, tcPdf.winner === "mileage" ? 252 : 255, tcPdf.winner === "mileage" ? 231 : 255);
        d.setDrawColor(203, 213, 225); d.roundedRect(M + 10, ty0, tw2, 32, 5, 5, "FD");
        d.setFont("helvetica", "bold"); d.setFontSize(7); d.setTextColor(100, 116, 139); d.text("STANDARD MILEAGE", M + 16, ty0 + 10);
        d.setTextColor(15, 23, 42); fitPdfFont(d, stdVal, tw2 - 12, 11, 7.5); d.text(stdVal, M + 16, ty0 + 23);

        d.setFillColor(tcPdf.winner === "actual" ? 220 : 255, tcPdf.winner === "actual" ? 252 : 255, tcPdf.winner === "actual" ? 231 : 255);
        d.setDrawColor(203, 213, 225); d.roundedRect(M + 20 + tw2, ty0, tw2, 32, 5, 5, "FD");
        d.setFont("helvetica", "bold"); d.setFontSize(7); d.setTextColor(100, 116, 139);
        d.text(tcPdf.ticketC > 0 ? "ACTUAL (EXCL. " + usd(fromCents(tcPdf.ticketC)) + " TICKET)" : "ACTUAL EXPENSES", M + 26 + tw2, ty0 + 10);
        d.setTextColor(15, 23, 42); fitPdfFont(d, actVal, tw2 - 12, 11, 7.5); d.text(actVal, M + 26 + tw2, ty0 + 23);

        var tWinLine = tcPdf.ok
          ? (tcPdf.winner === "mileage" ? "Higher: Standard Mileage by " + usd(fromCents(tcPdf.diffC)) : (tcPdf.winner === "actual" ? "Higher: Actual Expenses by " + usd(fromCents(tcPdf.diffC)) : "Tie: " + usd(fromCents(tcPdf.actualC)))) + (rateTxt ? " (" + rateTxt + ")" : "")
          : "Need 2+ odometer readings in period to compare Standard Mileage vs Actual Expenses.";
        d.setFont("helvetica", "normal"); d.setFontSize(7.5); d.setTextColor(71, 85, 105);
        fitPdfFont(d, tWinLine + " - Estimate only, confirm with CPA.", cwFull - 20, 7.5, 6);
        d.text(tWinLine + " - Estimate only, confirm with CPA.", M + 10, ty0 + 44);
        chartEndY += taxBoxH + 10;

        // Income vs Expenses box
        var ivPdf = incomeStats(pre);
        var incBoxH = 68;
        if (chartEndY + incBoxH > pageH - 42) { d.addPage(); chartEndY = 44; }
        d.setFillColor(248, 250, 252); d.setDrawColor(203, 213, 225);
        d.roundedRect(M, chartEndY, cwFull, incBoxH, 7, 7, "FD");
        d.setFont("helvetica", "bold"); d.setFontSize(8.5); d.setTextColor(15, 23, 42);
        d.text("INCOME VS EXPENSES (" + label.toUpperCase() + ")", M + 10, chartEndY + 14);
        var ibx = [
          ["TOTAL INCOME", usd(fromCents(ivPdf.incC)), [15, 23, 42]],
          ["TOTAL EXPENSES", usd(fromCents(ivPdf.totC)), [15, 23, 42]],
          ["NET PROFIT", usd(fromCents(ivPdf.netC)), ivPdf.netC < 0 ? [185, 28, 28] : [21, 128, 61]],
          ["EXPENSE % OF INC", ivPdf.pct !== null ? ivPdf.pct.toFixed(1) + "%" : "—", [15, 23, 42]]
        ];
        var ibw = (cwFull - 35) / 4;
        ibx.forEach(function (b, idx) {
          var ix = M + 10 + idx * (ibw + 5);
          d.setFillColor(255, 255, 255); d.setDrawColor(226, 232, 240);
          d.roundedRect(ix, chartEndY + 21, ibw, 32, 4, 4, "FD");
          d.setFont("helvetica", "bold"); d.setFontSize(6.5); d.setTextColor(100, 116, 139);
          fitPdfFont(d, b[0], ibw - 8, 6.5, 5.5); d.text(b[0], ix + 5, chartEndY + 31);
          d.setTextColor(b[2][0], b[2][1], b[2][2]); fitPdfFont(d, b[1], ibw - 8, 10.5, 6.5);
          d.text(b[1], ix + 5, chartEndY + 46);
        });
        d.setFont("helvetica", "normal"); d.setFontSize(7); d.setTextColor(100, 116, 139);
        d.text("Operating " + usd(fromCents(ivPdf.opC)) + " + Fixed " + usd(fromCents(ivPdf.fxC)) + " = Total Expenses " + usd(fromCents(ivPdf.totC)), M + 10, chartEndY + 62);
        chartEndY += incBoxH + 10;

        // Compact Monthly Income vs Expenses table on Yearly Total PDF
        if (pre && pre.length === 4) {
          var mRows = [];
          for (var mm = 1; mm <= 12; mm++) {
            var mp = pre + "-" + String(mm).padStart(2, "0");
            var miv = incomeStats(mp);
            if (!miv.incC && !miv.totC) continue;
            mRows.push([mp, usd(fromCents(miv.incC)), usd(fromCents(miv.opC)), usd(fromCents(miv.fxC)), usd(fromCents(miv.totC)), usd(fromCents(miv.netC))]);
          }
          if (mRows.length) {
            if (chartEndY > pageH - 110) { d.addPage(); chartEndY = 44; }
            d.autoTable({
              startY: chartEndY,
              head: [["Month", "Income", "Operating", "Fixed", "Total Exp.", "Net Profit"]],
              body: mRows,
              styles: { fontSize: 8, cellPadding: 4 },
              headStyles: { fillColor: [71, 85, 105] },
              margin: { left: M, right: M }
            });
            chartEndY = d.lastAutoTable.finalY + 12;
          }
        }
      }

      var rows = st.es
        .sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.id - b.id); })
        .map(function (e) {
          var o = odoOf(e);
          return [e.date, e.amount >= 0 ? "Deposit" : (isFix(e.cat) ? "Fixed" : "Operating"), lat(T(e.cat)), lat((T(e.note) || "") + (e.maint ? (e.note ? " [Maint]" : "[Maint]") : "")), e.gal ? String(e.gal) : "", o ? String(o.val) : "", pm(e.amount)];
        });
      if (!rows.length) rows = [["", "No " + kind + " entries", "", "", "", "", ""]];
      d.autoTable({
        startY: chartEndY,
        head: [["Date", "Type", "Category", "Note", "Gallons", "Odometer", "Amount"]],
        body: rows,
        styles: { fontSize: 9, cellPadding: 5 },
        headStyles: { fillColor: hdrRgb },
        margin: { left: M, right: M }
      });
    }

    function brandPdf(d) {
      var s = d.internal.pageSize;
      for (var i = 1; i <= d.getNumberOfPages(); i++) { d.setPage(i); d.setFont("helvetica", "normal"); d.setFontSize(8); d.setTextColor(120, 120, 120); d.text("Designed & developed by Black Stone", s.getWidth() / 2, s.getHeight() - 16, { align: "center" }); }
    }
    async function makePdf(pre, kind) {
      await needPdf();
      var J = window.jspdf && window.jspdf.jsPDF; if (!J) { tell("PDF library not loaded."); return; }
      var k = kind || "total";
      var d = new J({ unit: "pt", format: "letter" }); drawPdfSection(d, pre, k, true); brandPdf(d);
      await saveFile(fname((pre || "all-time") + "_" + k) + ".pdf", d.output("blob"));
    }
    async function makeYearBundlePdf(yr) {
      await needPdf();
      var J = window.jspdf && window.jspdf.jsPDF; if (!J) { tell("PDF library not loaded."); return; }
      var d = new J({ unit: "pt", format: "letter" });
      ["op", "fixed", "total"].forEach(function (k, i) { drawPdfSection(d, yr, k, i === 0); });
      brandPdf(d);
      await saveFile(fname("Year_" + yr + "_3-separate-reports") + ".pdf", d.output("blob"));
    }

    function buildKindSheetRows(pre, kind, label) {
      var a = stats(pre, kind), b = stats(null, kind), r2 = function (v, n) { return v === null || v === undefined ? "" : Math.round(v * Math.pow(10, n)) / Math.pow(10, n); };
      var rows = [["Car", T(car().name)], ["Report Split", KL[kind]], ["Period", label], []];
      if (kind === "op") {
        rows.push(["Metric", label, "All time"], ["Operating Total", r2(a.spOp, 2), r2(b.spOp, 2)], ["Miles", r2(a.miles, 1), r2(b.miles, 1)], ["Cost / mi", a.miles > 0 ? r2(a.spOp / a.miles, 3) : "", b.miles > 0 ? r2(b.spOp / b.miles, 3) : ""], ["Gallons", r2(a.gal, 2), r2(b.gal, 2)], ["MPG", r2(a.mpg, 1), r2(b.mpg, 1)]);
      } else if (kind === "fixed") {
        rows.push(["Metric", label, "All time"], ["Fixed Total", r2(a.spFx, 2), r2(b.spFx, 2)], ["12-Month Avg", r2(fixed12(), 2), ""], ["Fixed / mi", a.miles > 0 ? r2(a.spFx / a.miles, 3) : "", b.miles > 0 ? r2(b.spFx / b.miles, 3) : ""], ["Items", a.es.length, b.es.length]);
      } else {
        rows.push(["Metric", label, "All time"], ["Operating", r2(a.spOp, 2), r2(b.spOp, 2)], ["Fixed", r2(a.spFx, 2), r2(b.spFx, 2)], ["Total Spent", r2(a.spOp + a.spFx, 2), r2(b.spOp + b.spFx, 2)], ["Deposits", r2(a.dp, 2), r2(b.dp, 2)], ["Miles", r2(a.miles, 1), r2(b.miles, 1)]);
      }
      rows.push([], ["Category (" + kind.toUpperCase() + ")", label + " ($)", "All time ($)"]);
      Object.keys(Object.assign({}, a.by, b.by)).forEach(function (k) { rows.push([k, r2(a.by[k] || 0, 2), r2(b.by[k] || 0, 2)]); });
      if (kind === "total") {
        var tcX = taxCompare(pre);
        var isSplit26X = tcX.yrKey === "2026" && !(S.tax && S.tax.rates && S.tax.rates["2026"]);
        rows.push([], ["Tax Deduction Estimate (" + tcX.yrKey + ")", "Value", "Note"]);
        rows.push(["IRS Rate ($/mi)", Math.round(tcX.rate * 1000) / 1000, isSplit26X ? "2026 split: $0.725/mi Jan-Jun & $0.760/mi Jul-Dec" : "Estimate only - confirm with CPA"]);
        rows.push(["Deductible Actual Expenses ($)", fromCents(tcX.actualC), tcX.ticketC > 0 ? "Op + Fixed minus $" + fromCents(tcX.ticketC).toFixed(2) + " non-deductible Ticket(s)" : "Op + Fixed (excludes deposits)"]);
        if (tcX.ticketC > 0) rows.push(["Excluded Non-Deductible Tickets ($)", fromCents(tcX.ticketC), "Included in spending totals, excluded from tax deduction"]);
        if (tcX.ok) {
          rows.push(["Standard Mileage ($)", fromCents(tcX.stdC), tcX.miles + " mi x $" + tcX.rate.toFixed(3)]);
          rows.push(["Higher Method", tcX.winner === "mileage" ? "Standard Mileage" : (tcX.winner === "actual" ? "Actual Expenses" : "Tie"), "Diff: $" + fromCents(tcX.diffC).toFixed(2)]);
        } else {
          rows.push(["Standard Mileage ($)", "", "Need 2+ odometer readings in period"]);
        }
        var ivX = incomeStats(pre), ivAll = incomeStats(null);
        rows.push([], ["Income vs Expenses (" + label + ")", label, "All time"]);
        rows.push(["Total Income ($)", fromCents(ivX.incC), fromCents(ivAll.incC)]);
        rows.push(["Total Expenses - Op + Fixed ($)", fromCents(ivX.totC), fromCents(ivAll.totC)]);
        rows.push(["Net Profit ($)", fromCents(ivX.netC), fromCents(ivAll.netC)]);
        rows.push(["Expense % of Income", ivX.pct !== null ? ivX.pct + "%" : "", ivAll.pct !== null ? ivAll.pct + "%" : ""]);
      }
      return rows;
    }

    async function exportXlsx(pre, kind) {
      await needXlsx();
      if (!window.XLSX) { tell("Excel library not loaded."); return; }
      var k = kind || "total";
      var label = !pre ? "All time" : (pre.length === 4 ? "Year " + pre : new Date(parseInt(pre.slice(0, 4), 10), parseInt(pre.slice(5), 10) - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" }));
      var w = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(buildKindSheetRows(pre, k, label)), "Summary_" + k.toUpperCase());
      var st = stats(pre, k);
      var A = [["Date", "Type", "Category", "Amount", "Note", "Gallons", "Odometer"]];
      st.es.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.id - b.id); })
        .forEach(function (e) {
          var o = odoOf(e);
          A.push([e.date, e.amount >= 0 ? "Deposit" : (isFix(e.cat) ? "Fixed" : "Operating"), T(e.cat), fromCents(toCents(e.amount)), (T(e.note) || "") + (e.maint ? (e.note ? " [Maint]" : "[Maint]") : ""), e.gal || "", o ? o.val : ""]);
        });
      XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(A), "Entries_" + k.toUpperCase());
      await saveFile(fname((pre || "all-time") + "_" + k) + ".xlsx", XLSX.write(w, { bookType: "xlsx", type: "array" }));
    }

    async function exportYearXlsx(yr, kind) {
      await needXlsx();
      if (!window.XLSX) { tell("Excel library not loaded."); return; }
      var k = kind || "total";
      var w = XLSX.utils.book_new(), r2 = function (v, n) { return Math.round(v * Math.pow(10, n)) / Math.pow(10, n); };
      var ov = k === "total"
        ? [["Month", "Operating", "Fixed", "Total", "Income", "Net Profit", "Deposits", "Miles"]]
        : [["Month", k === "fixed" ? "Fixed" : "Operating", "Miles"]];
      for (var m = 1; m <= 12; m++) {
        var pre = yr + "-" + String(m).padStart(2, "0"), st = stats(pre, k);
        if (k === "total") {
          var ivM = incomeStats(pre);
          ov.push([pre, fromCents(ivM.opC), fromCents(ivM.fxC), fromCents(ivM.totC), fromCents(ivM.incC), fromCents(ivM.netC), fromCents(toCents(st.dp)), st.miles !== null ? r2(st.miles, 1) : ""]);
        } else ov.push([pre, fromCents(toCents(st.sp)), st.miles !== null ? r2(st.miles, 1) : ""]);
      }
      XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(ov), "Curve_" + k.toUpperCase());
      XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(buildKindSheetRows(yr, k, "Year " + yr)), "Summary_" + k.toUpperCase());
      var stY = stats(yr, k);
      var E = [["Date", "Type", "Category", "Amount", "Note", "Gallons", "Odometer"]];
      stY.es.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.id - b.id); })
        .forEach(function (e) {
          var o = odoOf(e);
          E.push([e.date, e.amount >= 0 ? "Deposit" : (isFix(e.cat) ? "Fixed" : "Operating"), T(e.cat), fromCents(toCents(e.amount)), (T(e.note) || "") + (e.maint ? (e.note ? " [Maint]" : "[Maint]") : ""), e.gal || "", o ? o.val : ""]);
        });
      XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(E), "Entries_" + k.toUpperCase());
      await saveFile(fname("Year_" + yr + "_" + k) + ".xlsx", XLSX.write(w, { bookType: "xlsx", type: "array" }));
    }

    function ask(text, inp, val) {
      return new Promise(function (res) {
        var mi = $("mi"), md = $("md");
        $("mt").textContent = text;
        mi.style.display = inp ? "block" : "none";
        if (inp) mi.value = val;
        $("my").textContent = inp ? "Save" : "Yes";
        $("mn").textContent = inp ? "Cancel" : "No";
        md.style.display = "flex";
        function done(v) {
          md.style.display = "none";
          md.onclick = null;
          $("my").onclick = null;
          $("mn").onclick = null;
          document.removeEventListener("keydown", onKey);
          res(v);
        }
        function onKey(ev) { if (ev.key === "Escape") done(inp ? null : false); }
        md.onclick = function (ev) { if (ev.target === md) done(inp ? null : false); };
        document.addEventListener("keydown", onKey);
        $("my").onclick = function () { done(inp ? mi.value : true); };
        $("mn").onclick = function () { done(inp ? null : false); };
      });
    }

    function editEntry(e) {
      return new Promise(function (res) {
        var dep = e.amount >= 0, c = e.cat || "", sel = $("ec"), ed = $("ed");
        var ck0 = catKey(c);
        var isGasCat = !dep && ck0 === "Gas";
        var o = odoOf(e);
        var isOdoCat = !dep && (ck0 === "Gas" || ck0 === "Oil change" || ck0 === "Tires" || (ck0 === "Other" && !!o));
        $("ea").value = Math.abs(e.amount);
        $("ed_d").value = e.date;
        $("ed_n").value = e.note || "";
        if (!dep) {
          var isO = c.indexOf("Other") === 0;
          var cv = c.indexOf("Other fixed") === 0 ? "Other fixed" : (isO ? "Other" : (c || "Other"));
          sel.value = cv;
          $("eo").value = isO ? c.replace(/^Other( fixed)?:?\s*/, "") : "";
          if (!sel.value) { sel.value = cv = "Other"; $("eo").value = c; }
          $("eo").style.display = (cv === "Other" || cv === "Other fixed") ? "block" : "none";
        } else {
          $("eo").style.display = "none";
        }
        sel.style.display = dep ? "none" : "block";
        $("em").style.display = isOdoCat ? "block" : "none";
        $("em").value = o ? o.val : "";
        $("eg").style.display = isGasCat ? "block" : "none";
        $("eg").value = e.gal || "";
        if ($("efullwrap")) $("efullwrap").style.display = isGasCat ? "flex" : "none";
        if ($("efull")) $("efull").checked = !e.part;
        if ($("eothmilwrap")) $("eothmilwrap").style.display = (!dep && ck0 === "Other") ? "flex" : "none";
        if ($("eothmil")) $("eothmil").checked = (ck0 === "Other" && !!o);
        if ($("emaintwrap")) $("emaintwrap").style.display = (!dep && (ck0 === "Other" || ck0 === "Repair")) ? "flex" : "none";
        if ($("emaint")) $("emaint").checked = !!e.maint;
        if ($("etpos")) { $("etpos").style.display = (!dep && ck0 === "Tires") ? "block" : "none"; $("etpos").value = e.tirePos || "all"; }
        if ($("edmvwrap")) { $("edmvwrap").style.display = (!dep && catKey(c) === "Registration") ? "block" : "none"; $("edmv").value = e.dmvDue || (S.dmv && S.dmv.dueDate) || ""; }

        function syncEditFields() {
          var cv = sel.value;
          var showOth = !dep && cv === "Other";
          var showOthMil = showOth && $("eothmil") && $("eothmil").checked;
          $("eo").style.display = (!dep && (cv === "Other" || cv === "Other fixed")) ? "block" : "none";
          if ($("eothmilwrap")) $("eothmilwrap").style.display = showOth ? "flex" : "none";
          if ($("emaintwrap")) $("emaintwrap").style.display = (!dep && (cv === "Other" || cv === "Repair")) ? "flex" : "none";
          $("em").style.display = (!dep && (cv === "Gas" || cv === "Oil change" || cv === "Tires" || showOthMil)) ? "block" : "none";
          if ($("etpos")) $("etpos").style.display = (!dep && cv === "Tires") ? "block" : "none";
          if ($("edmvwrap")) $("edmvwrap").style.display = (!dep && cv === "Registration") ? "block" : "none";
          $("eg").style.display = (!dep && cv === "Gas") ? "block" : "none";
          if ($("efullwrap")) $("efullwrap").style.display = (!dep && cv === "Gas") ? "flex" : "none";
        }
        sel.onchange = syncEditFields;
        if ($("eothmil")) $("eothmil").onchange = syncEditFields;
        ed.style.display = "flex";

        function done(v) {
          ed.style.display = "none";
          ed.onclick = null;
          sel.onchange = null;
          $("es").onclick = null;
          $("en").onclick = null;
          document.removeEventListener("keydown", onKey);
          res(v);
        }
        function onKey(ev) { if (ev.key === "Escape") done(null); }
        ed.onclick = function (ev) { if (ev.target === ed) done(null); };
        document.addEventListener("keydown", onKey);
        $("es").onclick = function () { done({ a: $("ea").value, d: $("ed_d").value, n: $("ed_n").value, c: sel.value, o: $("eo").value, m: $("em").value, g: $("eg").value, full: $("efull") ? $("efull").checked : true, othmil: $("eothmil") ? $("eothmil").checked : false, maint: $("emaint") ? $("emaint").checked : false, dmv: $("edmv") ? $("edmv").value : "", tp: $("etpos") ? $("etpos").value : "all" }); };
        $("en").onclick = function () { done(null); };
      });
    }

    async function applyEdit(e, r) {
      var n = Math.round(parseFloat(r.a) * 100) / 100;
      if (!(n > 0 && n <= 1e7)) { tell("Enter a valid amount."); return; }
      if (r.d && !okDate(r.d)) { tell("Check the date (year)."); return; }
      var dep = e.amount >= 0;
      e.amount = dep ? n : -n;
      e.date = r.d || e.date;
      e.note = (r.n || "").trim();
      if (e.note) queueTranslate(e.note);
      if (!dep) {
        var extraDesc = (r.o || "").trim();
        e.cat = (r.c === "Other" || r.c === "Other fixed") && extraDesc ? r.c + ": " + extraDesc : r.c;
        if (extraDesc) queueTranslate(extraDesc);
        var ck = catKey(e.cat);
        var gv = parseFloat(r.g);
        if (ck === "Gas" && gv > 0) e.gal = gv; else delete e.gal;
        if (ck === "Gas" && r.full === false) e.part = true; else delete e.part;
        if ((ck === "Other" || ck === "Repair") && r.maint) e.maint = true; else delete e.maint;
        var mv = parseFloat(r.m);
        S.odo = S.odo || [];
        if (ck === "Tires" && (r.tp === "all" || r.tp === "front" || r.tp === "rear")) e.tirePos = r.tp;
        if (ck === "Registration" && r.dmv && okDate(r.dmv)) { e.dmvDue = r.dmv; S.dmv = S.dmv || { dueDate: "" }; S.dmv.dueDate = r.dmv; }
        var wantsOdo = ck === "Gas" || ck === "Oil change" || ck === "Tires" || (ck === "Other" && r.othmil);
        if (wantsOdo && !isNaN(mv) && mv >= 0) {
          var existing = odoOf(e);
          if (existing) { existing.val = mv; existing.date = e.date; existing.why = e.cat; }
          else { var o = { id: nextId(), date: e.date, val: mv, why: e.cat, at: stamp() }; S.odo.push(o); e.oid = o.id; }
        } else if (e.oid) {
          S.odo = S.odo.filter(function (o) { return o.id !== e.oid; });
          delete e.oid;
        }
      }
      log("Edited entry on " + e.date); render(); tell("Saved ✓", true);
    }

    function render() {
      S.view = view.getFullYear() + "-" + String(view.getMonth() + 1).padStart(2, "0"); save(true); sv();
      S.odo = S.odo || [];
      var pre = S.view, spC = 0, dpC = 0, mspC = 0, mdpC = 0, mfxC = 0, fxtC = 0, h = "";
      S.entries.forEach(function (e) { var c = toCents(e.amount); if (c >= 0) dpC += c; else if (isFix(e.cat)) fxtC += c; else spC += c; });
      var es = S.entries.filter(function (e) { return e.date.indexOf(pre) === 0; }).sort(function (a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : b.id - a.id); });
      es.forEach(function (e) {
        var c = toCents(e.amount);
        if (c >= 0) mdpC += c; else if (isFix(e.cat)) mfxC += c; else mspC += c;
        var o = odoOf(e);
        var extra = (e.gal ? " · " + e.gal + " gal" : "") + (e.part ? " (partial)" : "") + (o ? " · " + num(o.val) + " mi" : "") + (e.maint ? ' <span class="maint-tag">Maintenance</span>' : "");
        h += '<div class="it' + (e.amount < 0 && isFix(e.cat) ? ' fx' : '') + (e.amount >= 0 ? ' dp' : '') + '"><div>' + (e.amount >= 0 ? "+" : "") + money(e.amount) + '<small>' + (e.cat ? esc(e.cat) + " · " : "") + esc(e.date) + extra + (e.note ? " · " + esc(e.note) : "") + '</small></div><span><button type="button" aria-label="Edit" data-e="' + e.id + '"><svg class="ico ico-sm"><use href="#i-edit"/></svg></button><button type="button" aria-label="Delete" data-d="' + e.id + '"><svg class="ico ico-sm"><use href="#i-x"/></svg></button></span></div>';
      });
      var sp = fromCents(spC), dp = fromCents(dpC), msp = fromCents(mspC), mdp = fromCents(mdpC), mfx = fromCents(mfxC), fxt = fromCents(fxtC), bal = fromCents(dpC + spC);
      $("mlabel").textContent = view.toLocaleDateString("en-US", { month: "long", year: "numeric" });
      $("list").innerHTML = h || '<div style="color:var(--mut);font-size:14px">No entries this month.</div>';
      $("rem").textContent = money(bal); $("rem").className = "big " + (bal < 0 ? "bad" : "ok");
      $("dep").textContent = "+" + money(dp); $("spent").textContent = money(sp); $("fxs").textContent = money(fxt); $("cnt").textContent = S.entries.length;
      $("mdep").textContent = "+" + money(mdp); $("msp").textContent = money(msp) + (mfx ? " · Fixed " + money(mfx) : "");
      renderCars(); renderOil(); renderMaint(); renderChangelog(); renderReport();
      $("logl").innerHTML = S.log.map(function (x, i) { return '<div class="lg" style="display:flex;justify-content:space-between;align-items:center"><div>' + esc(x.m) + '<small>' + esc(x.t) + '</small></div><button type="button" class="lnk" data-l="' + i + '" style="padding:6px 10px"><svg class="ico ico-sm"><use href="#i-x"/></svg></button></div>'; }).join("") || '<div style="color:var(--mut);font-size:14px">Nothing yet.</div>';
    }

    function stepMonth(delta) { view = new Date(view.getFullYear(), view.getMonth() + delta, 1); YR = String(view.getFullYear()); render(); }
    $("reptog").onclick = function () { setReportDrawer($("repdrawer").style.display === "none"); };
    $("logl").onclick = async function (ev) { var b = ev.target.closest("[data-l]"); if (!b) return; if (await ask("Delete log line?")) { S.log.splice(parseInt(b.getAttribute("data-l"), 10), 1); save(); render(); } };
    $("lc").onclick = async function () { if (S.log.length && await ask("Clear log?")) { S.log = []; save(); render(); } };
    $("seedbtn").onclick = async function () {
      var list = [["_prev", "before the last delete/restore"], ["_snap", ""]], found = 0;
      for (var n = 1; n <= 6; n++) list.push(["_snap" + n, ""]);
      for (var i = 0; i < list.length; i++) {
        var k = list[i][0], db, when;
        try {
          var raw = localStorage.getItem(KEY + k); if (!raw) continue;
          db = cdb(JSON.parse(raw)); if (!db.cars.length) continue;
          when = list[i][1] || "from " + localStorage.getItem(KEY + (k === "_snap" ? "_snapday" : k + "_day"));
        } catch (e) { continue; }
        found++;
        var recs = db.cars.reduce(function (t, c) { return t + c.d.entries.length; }, 0);
        if (await ask("Restore the copy " + when + "?\n" + db.cars.length + " car(s), " + recs + " record(s). It REPLACES all cars.\nNo = show an older copy.")) {
          keepPrev(); DB = db; S = car().d; syncViewFromS(); window.LOCKED = false; save(); render(); tell("Recovered ✓", true); return;
        }
      }
      var lost = [];
      try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(KEY + "_damaged_") === 0) lost.push(localStorage.getItem(k)); }); } catch (e) { }
      if (lost.length && await ask("Show the damaged copies as text, to save them in Notes?")) { $("bt").style.display = "block"; $("bt").value = lost.join("\n\n"); $("bt").select(); }
      else if (!found) tell("No auto-backup yet.");
    };
    $("prev").onclick = function () { stepMonth(-1); };
    $("next").onclick = function () { stepMonth(1); };
    $("rprev").onclick = function () { stepMonth(-1); };
    $("rnext").onclick = function () { stepMonth(1); };
    $("bm").onclick = function () { sign = -1; $("cat").style.display = "block"; syncAdd(); $("bm").className = "on m"; $("bp").className = "p"; };
    $("bp").onclick = function () { sign = 1; $("cat").style.display = "none"; syncAdd(); $("bp").className = "on p"; $("bm").className = ""; };
    function syncAdd() {
      var v = $("cat").value, isTire = sign < 0 && v === "Tires", isReg = sign < 0 && v === "Registration";
      var isOth = sign < 0 && v === "Other";
      var othMil = isOth && $("othmil") && $("othmil").checked;
      $("cato").style.display = (sign < 0 && (v === "Other" || v === "Other fixed")) ? "block" : "none";
      if ($("otheropts")) $("otheropts").style.display = isOth ? "flex" : "none";
      if ($("maintwrap")) $("maintwrap").style.display = (sign < 0 && (v === "Other" || v === "Repair")) ? "flex" : "none";
      $("mil").style.display = (sign < 0 && (v === "Gas" || v === "Oil change" || v === "Tires" || othMil)) ? "block" : "none";
      $("mil").classList.toggle("mil-focus", isTire);
      if ($("tirewrap")) $("tirewrap").style.display = isTire ? "block" : "none";
      $("gal").style.display = (sign < 0 && v === "Gas") ? "block" : "none";
      if ($("dmvwrap")) $("dmvwrap").style.display = isReg ? "block" : "none";
      if ($("dmvdue") && isReg && !$("dmvdue").value && S.dmv && S.dmv.dueDate) $("dmvdue").value = S.dmv.dueDate;
      $("fxhint").style.display = (sign < 0 && isFix(v)) ? "block" : "none";
    }
    $("cat").onchange = syncAdd;
    if ($("othmil")) $("othmil").onchange = syncAdd;
    fillCats();
    syncAdd();
    $("date").value = iso(new Date());
    var today = $("date").value;
    document.addEventListener("visibilitychange", function () { var t = iso(new Date()); if (!document.hidden && t !== today) { if ($("date").value === today) $("date").value = t; today = t; } });
    $("add").onclick = function () {
      var a = Math.round(parseFloat($("amt").value) * 100) / 100; if (!(a > 0 && a <= 1e7)) { tell("Enter an amount."); return; }
      if ($("date").value && !okDate($("date").value)) { tell("Check the date (year)."); return; }
      if (Date.now() - (this.lastAdd || 0) < 700) return; this.lastAdd = Date.now();
      var extraDesc = $("cato").value.trim();
      var noteVal = $("note").value.trim();
      var e = { id: nextId(), date: $("date").value || iso(new Date()), amount: sign * a, note: noteVal, at: stamp(), cat: sign < 0 ? (($("cat").value === "Other" || $("cat").value === "Other fixed") && extraDesc ? $("cat").value + ": " + extraDesc : $("cat").value) : "" };
      if (noteVal) queueTranslate(noteVal);
      if (sign < 0 && ($("cat").value === "Other" || $("cat").value === "Other fixed") && extraDesc) queueTranslate(extraDesc);
      var cvAdd = $("cat").value;
      var gv = parseFloat($("gal").value); if (sign < 0 && cvAdd === "Gas" && gv > 0) e.gal = gv;
      if (sign < 0 && cvAdd === "Gas" && $("fulltank") && !$("fulltank").checked) e.part = true;
      if (sign < 0 && (cvAdd === "Other" || cvAdd === "Repair") && $("ismaint") && $("ismaint").checked) e.maint = true;
      var mv = parseFloat($("mil").value);
      if (sign < 0 && cvAdd === "Tires" && $("tirepos")) e.tirePos = $("tirepos").value || "all";
      var addOdo = cvAdd === "Gas" || cvAdd === "Oil change" || cvAdd === "Tires" || (cvAdd === "Other" && $("othmil") && $("othmil").checked);
      if (sign < 0 && addOdo && !isNaN(mv) && mv >= 0) { S.odo = S.odo || []; var o = { id: Math.max(nextId(), e.id + 1), date: e.date, val: mv, why: e.cat, at: stamp() }; S.odo.push(o); e.oid = o.id; }
      if (sign < 0 && cvAdd === "Registration" && $("dmvdue") && okDate($("dmvdue").value)) {
        var enteredDue = $("dmvdue").value;
        e.dmvDue = enteredDue;
        S.dmv = S.dmv || { dueDate: "" };
        S.dmv.dueDate = enteredDue;
        var daysToDue = dayDiff(e.date, enteredDue);
        if (daysToDue <= 90) {
          var nextYrDue = addYearsSafe(enteredDue, 1);
          setTimeout(async function () {
            if (await ask("Registration logged! Advance DMV due date to " + nextYrDue + " (+1 year)?")) {
              S.dmv.dueDate = nextYrDue; log("DMV rolled forward to " + nextYrDue); render(); tell("Next DMV due: " + nextYrDue, true);
            }
          }, 150);
        }
      }
      S.entries.push(e); log("Added " + fmtc(e.cat) + money(e.amount) + " on " + e.date);
      $("amt").value = ""; $("note").value = ""; $("cato").value = ""; $("mil").value = ""; $("gal").value = ""; if ($("fulltank")) $("fulltank").checked = true; if ($("othmil")) $("othmil").checked = false; if ($("ismaint")) $("ismaint").checked = false; if ($("dmvdue")) $("dmvdue").value = ""; syncAdd();
      var d = new Date(e.date + "T00:00:00"); view = new Date(d.getFullYear(), d.getMonth(), 1); YR = String(d.getFullYear()); render(); if (OK) tell("Added ✓", true);
    };
    $("list").onclick = async function (ev) {
      var bD = ev.target.closest("[data-d]"), bE = ev.target.closest("[data-e]");
      if (bD) { var id = bD.getAttribute("data-d"), j = S.entries.findIndex(function (e) { return e.id == id; }); if (j > -1 && await ask("Delete entry?")) { keepPrev(); var e = S.entries.splice(j, 1)[0]; if (e.oid) S.odo = (S.odo || []).filter(function (o) { return o.id !== e.oid; }); log("Deleted " + money(e.amount)); render(); } }
      if (bE) { var id2 = bE.getAttribute("data-e"), e2 = S.entries.find(function (e) { return e.id == id2; }); if (!e2) return; var r = await editEntry(e2); if (r) await applyEdit(e2, r); }
    };
    $("rmode").onclick = function (ev) { var b = ev.target.closest("button"); if (!b) return; var m = b.getAttribute("data-m"); if (!m || m === RMODE) return; closeYearMenu(); RMODE = m; Array.prototype.forEach.call($("rmode").querySelectorAll("button"), function (x) { x.classList.toggle("on", x.getAttribute("data-m") === m); }); renderReport(); pulseYearWindow(); };
    if ($("yviews")) $("yviews").onclick = function (ev) { var b = ev.target.closest("button"); if (!b) return; var yv = b.getAttribute("data-yv"); if (!yv || yv === YVIEW) return; YVIEW = yv; renderReport(); };
    $("rk").onclick = function (ev) { var b = ev.target.closest("button"); if (!b) return; var k = b.getAttribute("data-k"); if (!k) return; RK = k; renderReport(); };
    $("xpdf").onclick = function () { ex(makePdf, activePre(), RK); };
    $("xall").onclick = function () { ex(makePdf, null, RK); };
    $("xxl").onclick = function () { if (RMODE === "year") ex(exportYearXlsx, YR, RK); else ex(exportXlsx, S.view, RK); };
    $("xsvg").onclick = function () { setReportDrawer(true); downloadSvgSnapshot(); };
    $("ybundle").onclick = function () { ex(makeYearBundlePdf, YR); };
    $("rtog").onclick = function () { var l = $("list"), s = l.style.display === "none"; l.style.display = s ? "block" : "none"; $("rtog").textContent = s ? "Hide ▲" : "Show ▼"; };
    $("hbtn").onclick = function () { var h = $("hist"); h.style.display = h.style.display === "none" ? "block" : "none"; if (h.style.display === "block") h.scrollIntoView({ behavior: "smooth" }); };
    $("bk").onclick = async function () { if (!(await ask("Back up this car now?"))) return; S.lastBackup = Date.now(); save(true); showBackup(Object.assign({ car: car().name }, S)); };
    $("bkall").onclick = async function () { if (!(await ask("Back up ALL cars now?"))) return; DB.cars.forEach(function (c) { c.d.lastBackup = Date.now(); }); save(true); showBackup({ app: "vehicle-expenses", v: 2, cur: DB.cur, cars: DB.cars }); };
    function showBackup(o) { var bt = $("bt"); bt.style.display = "block"; bt.value = JSON.stringify(o); bt.select(); if (navigator.clipboard) navigator.clipboard.writeText(bt.value).then(function () { tell("Backup copied ✓ Paste it in Notes.", true); }, function () { }); }
    $("rs").onclick = async function () { if (!(await ask("Open restore box?"))) return; var bt = $("bt"); bt.style.display = "block"; bt.value = ""; $("bgo").style.display = "inline-block"; };
    $("bgo").onclick = async function () {
      var p;
      try { p = JSON.parse($("bt").value); } catch (e) { tell("Invalid backup JSON."); return; }
      if (p && Array.isArray(p.cars)) {
        var db = cdb(p);
        if (!db.cars.length) { tell("Invalid backup JSON."); return; }
        if (await ask("Replace ALL cars with this backup (" + db.cars.length + " car" + (db.cars.length > 1 ? "s" : "") + ", " + db.cars.reduce(function (t, c) { return t + c.d.entries.length; }, 0) + " records)?" + (countRec(db) < countRec(p) ? "\nWARNING: some records in this backup are invalid and will be skipped." : ""))) {
          keepPrev(); DB = db; S = car().d; syncViewFromS(); hideBackupBox(); translateEntries(S.entries); save(); render(); tell("Restored ✓", true);
        }
      } else if (p && Array.isArray(p.entries)) {
        if (await ask('Replace the data of "' + car().name + '" with this backup?')) {
          keepPrev(); setData(cl(p)); syncViewFromS(); hideBackupBox(); translateEntries(S.entries); save(); render(); tell("Restored ✓", true);
        }
      } else { tell("Invalid backup JSON."); }
    };
    function hideBackupBox() { $("bt").style.display = "none"; $("bt").value = ""; $("bgo").style.display = "none"; }

    /* ---- car picker ---- */
    function renderCars() {
      $("carsel").innerHTML = DB.cars.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === DB.cur ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("");
      $("carname").textContent = car().name;
      $("cardel").disabled = DB.cars.length < 2;
      $("caradd").disabled = DB.cars.length >= MAX_CARS;
    }
    function useCar(id) {
      if (!DB.cars.some(function (c) { return c.id === id; })) return;
      DB.cur = id; S = car().d; syncViewFromS(); hideBackupBox();
      translateEntries(S.entries); save(true); render();
    }
    function askName(title, val) {
      return new Promise(function (res) {
        var m = $("cm"), i = $("cmi");
        $("cmt").textContent = title; i.value = val; m.style.display = "flex";
        setTimeout(function () { i.focus(); }, 50);
        function done(v) {
          m.style.display = "none"; m.onclick = null; i.onkeydown = null;
          $("cmy").onclick = null; $("cmn").onclick = null;
          res(v);
        }
        function ok() { if (!i.value.trim()) { i.focus(); return; } done(carName(i.value)); }
        m.onclick = function (ev) { if (ev.target === m) done(null); };
        i.onkeydown = function (ev) { if (ev.key === "Enter") ok(); else if (ev.key === "Escape") done(null); };
        $("cmy").onclick = ok;
        $("cmn").onclick = function () { done(null); };
      });
    }
    $("carsel").onchange = function () { useCar(this.value); };
    $("caradd").onclick = async function () {
      if (DB.cars.length >= MAX_CARS) { tell("You can keep up to " + MAX_CARS + " cars."); return; }
      var n = await askName("New car name", ""); if (n === null) return;
      var c = mkCar(n); DB.cars.push(c); save(); useCar(c.id); tell("Car added ✓", true);
    };
    $("carren").onclick = async function () {
      var n = await askName("Rename car", car().name); if (n === null) return;
      car().name = n; save(); render(); tell("Saved ✓", true);
    };
    $("cardel").onclick = async function () {
      if (DB.cars.length < 2) { tell("Keep at least one car. Add another car first."); return; }
      var c = car(), cnt = c.d.entries.length;
      if (!(await ask('Delete "' + c.name + '" and its ' + cnt + " record" + (cnt === 1 ? "" : "s") + "?\nThis cannot be undone. Use Backup first if you are not sure."))) return;
      keepPrev(); DB.cars = DB.cars.filter(function (x) { return x !== c; });
      DB.cur = DB.cars[0].id; save(); useCar(DB.cur); tell("Car deleted ✓", true);
    };

    /* ---- oil settings ---- */
    $("oilevery").onchange = async function () {
      var v = this.value, n;
      if (v === "custom") {
        var r = await ask("Change oil every how many miles?", true, S.oil.every);
        n = r === null ? NaN : Math.round(parseFloat(r));
        if (r !== null && !(n >= 100 && n <= 50000)) { tell("Enter miles between 100 and 50,000."); n = NaN; }
      } else { n = parseInt(v, 10); }
      if (n >= 100 && n !== S.oil.every) { S.oil.every = n; log("Oil change interval set to " + num(n) + " mi"); }
      render();
    };
    $("oilbasego").onclick = function () {
      var v = parseFloat($("oilbasein").value);
      if (!(v >= 0)) { tell("Enter the odometer reading of your last oil change."); return; }
      S.oil.base = v; log("Last oil change set at " + num(v) + " mi"); render(); tell("Saved ✓", true);
    };

    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () { }); });
    }
    translateEntries(S.entries);
    render();
  