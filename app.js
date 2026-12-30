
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
      var o = { entries: [], log: [], odo: [], tr: {}, oil: { every: 5000, base: null } }; if (!x || typeof x !== "object") return o;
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
          if (nm(e.oid) !== null) n.oid = e.oid;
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
        if (nm(x.oil.base) !== null && x.oil.base >= 0) o.oil.base = x.oil.base;
      }
      if (x.tr && typeof x.tr === "object") {
        Object.keys(x.tr).slice(0, 500).forEach(function (k) {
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
    function slug() { return car().name.replace(/[^A-Za-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "car"; }
    function fname(part) { return "Vehicle_Expenses_" + slug() + "_" + part; }
    function pdfCar() { return car().name.replace(/[^\x20-\x7E]/g, "").trim(); }

    var TR_PENDING = {};
    /* offline car dictionary: used first; other words go to online translation. "Arabic|Arabic=English" */
    var NOUNS = "بنزين|وقود=gas;زيت=oil;فلتر|فلاتر=filter;هوا|هواء=air;مكيف|تكييف=AC;فريون=freon;فرامل|فرمل|فرملة=brake;تيل|فحمات=brake pads;طنابير|هوبات|ديسكات=rotors;كاوتش|كفر|كفرات|اطار|اطارات|عجل|عجلة=tire;جنط|جنوط=rim;بطارية=battery;دينامو=alternator;مارش|سلف=starter;بوجيه|بوجيهات=spark plugs;موتور|محرك|ماتور=engine;فتيس|جير|قير=transmission;دبرياج|كلتش=clutch;ردياتير|رديتر=radiator;مياه|ميه|ماء=water;سير|سيور=belt;طرمبة|طلمبة=pump;مساعدين|مساعد=shocks;عفشة=suspension;دركسيون=steering;شكمان|عادم=exhaust;لمبة|لمبه|لمبات=bulb;نور|انوار|فانوس|فوانيس=light;مساحات|مساحة=wipers;زجاج|ازاز=glass;مراية|مرايا=mirror;باب=door;كرسي|كراسي=seat;فرش=upholstery;دواسات=floor mats;اكصدام|اكسدام=bumper;رفرف=fender;كبوت=hood;شنطة=trunk;دهان|بوية=paint;سمكرة=body work;كهربا|كهرباء=electrical;حساس=sensor;فيوز=fuse;خرطوم=hose;مروحة=fan;عربية|سيارة=car;مخالفة|غرامة=ticket;تأمين=insurance;تسجيل|رخصة|استمارة=registration;فحص=inspection;ركنة|باركينج|موقف=parking;رسوم=fees;طريق=road;ونش|سطحة=towing;ميكانيكي=mechanic;مصنعية=labor;قطع غيار=spare parts;اكسسوارات=accessories;شاحن=charger;موبايل|تليفون=phone;شهر=month;سنة=year;محطة=station;مغسلة=car wash";
    var VERBS = "تغيير|غيار=change;تصليح|اصلاح|صيانة=repair;غسيل=wash;تركيب=installation;ترصيص=balancing;ضبط|وزن=alignment;تعبئة|شحن=refill;تنظيف=cleaning;كشف=check;تجديد=renewal;نفخ=inflation";
    var ADJ = "امامي|امامية|قدام|قدامي|قدامية=front;خلفي|خلفية|ورا|وراني=rear;يمين=right;شمال|يسار=left;جديد|جديدة=new;مستعمل=used;شهري=monthly;سنوي=yearly;كامل=full";
    var WORDS = "و=and;مع=with;في|عند=at;من=from;ل|علي=for;تاني=again;كمان=also";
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
    function dictTranslate(s) {
      var t = String(s || "").trim();
      if (!hasArabic(t)) return t;
      var words = norm(t).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).split(/[\s،,+\/-]+/).filter(Boolean);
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

    async function fetchGoogleTr(text) {
      var u = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q=" + encodeURIComponent(text);
      var r = await fetch(u, { referrerPolicy: "no-referrer" });
      if (!r.ok) throw new Error("gtx");
      var j = await r.json();
      return (Array.isArray(j) && Array.isArray(j[0]) ? j[0].map(function (x) { return x && x[0] ? x[0] : ""; }).join("") : "").trim();
    }
    async function fetchMyMemoryTr(text) {
      var u = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=ar|en";
      var r = await fetch(u, { referrerPolicy: "no-referrer" });
      if (!r.ok) throw new Error("mm");
      var j = await r.json();
      return (j && j.responseData && j.responseData.translatedText || "").trim();
    }
    function queueTranslate(raw) {
      var text = String(raw || "").trim();
      if (!text || !hasArabic(text)) return;
      S.tr = S.tr || {};
      if (S.tr[text]) return;
      var local = dictTranslate(text);
      if (local) { S.tr[text] = local.slice(0, 400); save(true); return; }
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
      (list || []).forEach(function (e) {
        if (e.cat && e.cat.indexOf(": ") > -1) queueTranslate(e.cat.split(": ").slice(1).join(": "));
        if (e.note) queueTranslate(e.note);
      });
    }

    var OPS = ["Gas", "Oil change", "Car wash", "Ticket", "Other"], FIX = ["Registration", "Insurance", "Smog check", "Other fixed"];
    function fillCats() {
      var h = function (l, a) { return '<optgroup label="' + l + '">' + a.map(function (c) { return "<option>" + c + "</option>"; }).join("") + "</optgroup>"; };
      $("cat").innerHTML = $("ec").innerHTML = h("Operating", OPS) + h("Fixed", FIX);
    }
    var CATCOL = { "Gas": "#2563eb", "Oil change": "#7c3aed", "Car wash": "#0891b2", "Ticket": "#dc2626", "Other": "#d97706", "Registration": "#0f766e", "Insurance": "#4f46e5", "Smog check": "#ca8a04", "Other fixed": "#9333ea" };
    var RMODE = "month", RK = "total";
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
    function dayDiff(a, b) {
      var au = Date.UTC(parseInt(a.slice(0, 4), 10), parseInt(a.slice(5, 7), 10) - 1, parseInt(a.slice(8, 10), 10));
      var bu = Date.UTC(parseInt(b.slice(0, 4), 10), parseInt(b.slice(5, 7), 10) - 1, parseInt(b.slice(8, 10), 10));
      return Math.round((bu - au) / 864e5);
    }
    function oilInfo() {
      var every = S.oil.every, od = (S.odo || []).slice().sort(byDate), r = { every: every, cur: null, curDate: "", last: null, fromEntry: false, noOdo: false };
      od.forEach(function (o) { if (r.cur === null || o.val >= r.cur) { r.cur = o.val; r.curDate = o.date; } });
      S.entries.forEach(function (e) {
        if (e.amount >= 0 || catKey(e.cat) !== "Oil change") return;
        var o = odoOf(e);
        if (!o) { r.noOdo = true; return; }
        if (!r.last || o.date > r.last.date || (o.date === r.last.date && o.val > r.last.val)) r.last = { val: o.val, date: o.date };
      });
      r.fromEntry = !!r.last;
      if (!r.last && S.oil.base !== null) r.last = { val: S.oil.base, date: "" };
      if (r.last) {
        r.due = r.last.val + every;
        if (r.cur !== null) {
          r.left = r.due - r.cur;
          r.pct = Math.max(0, Math.min(100, (r.cur - r.last.val) / every * 100));
          r.state = r.left < 0 ? "over" : (r.left <= Math.max(300, every * 0.1) ? "soon" : "ok");
        }
      }
      if (od.length > 1) {
        var latest = od[od.length - 1], first = od.filter(function (o) { return dayDiff(o.date, latest.date) <= 60; })[0];
        var span = dayDiff(first.date, latest.date), mi = latest.val - first.val;
        if (span >= 7 && mi > 0) r.pace = mi / span;
      }
      return r;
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
        if (i.pace && i.left > 0) info += " At your recent pace of " + num(i.pace, 0) + " mi/day, that is about <b>" + num(Math.max(1, Math.round(i.left / i.pace))) + " days</b>.";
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
      var fl = S.entries.filter(function (e) { return e.amount < 0 && catKey(e.cat) === "Gas" && e.gal > 0 && odoOf(e); })
        .map(function (e) { return { d: e.date, gal: e.gal, mi: odoOf(e).val }; })
        .sort(function (a, b) { return a.d < b.d ? -1 : (a.d > b.d ? 1 : a.mi - b.mi); });
      var floorF = pre && pre.length === 4 ? pre + "-01-01" : (pre ? pre + "-01" : null);
      var inF = fl.filter(function (f) { return !pre || f.d.indexOf(pre) === 0; });
      var gal = 0, gdC = 0, mpg = null;
      S.entries.forEach(function (e) {
        if (e.amount < 0 && catKey(e.cat) === "Gas" && e.gal > 0 && (!pre || e.date.indexOf(pre) === 0)) { gal += e.gal; gdC += -toCents(e.amount); }
      });
      if (inF.length) {
        var base = floorF ? fl.filter(function (f) { return f.d < floorF; }).pop() : null;
        var first = base || inF[0], used = base ? inF : inF.slice(1), g = 0;
        used.forEach(function (f) { g += f.gal; });
        var m2 = inF[inF.length - 1].mi - first.mi;
        if (g > 0 && m2 > 0) mpg = m2 / g;
      }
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

      if (isYr) {
        if (k === "op") h += '<div class="pmrow">' + big("Operating", usd(st.spOp), "year total", "") + big("Monthly avg", usd(st.spOp / 12), "per month", "/mo") + '</div>';
        else if (k === "fixed") h += '<div class="pmrow">' + big("Fixed", usd(st.spFx), "year total", "") + big("Monthly avg", usd(st.spFx / 12), "per month", "/mo") + '</div>';
        else h += '<div class="pmrow">' + big("Total spent", usd(st.spOp + st.spFx), "op + fixed", "") + big("Op / Fixed", usd(st.spOp) + " / " + usd(st.spFx), "split", "") + '</div>';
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

      var keys = Object.keys(st.by).sort(function (a, b) { return st.by[b] - st.by[a]; });
      if (!keys.length) h += '<div style="color:var(--mut);font-size:14px;margin-top:10px">No ' + k + ' spending in this period.</div>';
      keys.forEach(function (q) {
        var c = CATCOL[q] || "#64748b", pc = st.sp ? st.by[q] / st.sp * 100 : 0;
        h += '<div class="bar"><div class="bh"><span><i style="background:' + c + '"></i>' + esc(q) + '</span><b>' + usd(st.by[q]) + (mi ? '<em>$' + (st.by[q] / mi).toFixed(3) + '/mi</em>' : '') + '</b></div><div class="bt"><div style="width:' + pc.toFixed(1) + '%;background:' + c + '"></div></div></div>';
      });
      $("repbody").innerHTML = h;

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
        '<text x="36" y="82" font-size="13" fill="' + accent + '">' + esc(car().name) + ' · ' + esc(KL[k]) + ' · Period Total: ' + usd(st.sp) + '</text>' +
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
          await Promise.race([Promise.allSettled(pending), new Promise(function (res) { setTimeout(res, 2500); })]);
        }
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

      var rows = st.es
        .sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.id - b.id); })
        .map(function (e) {
          var o = odoOf(e);
          return [e.date, e.amount >= 0 ? "Deposit" : (isFix(e.cat) ? "Fixed" : "Operating"), lat(T(e.cat)), lat(T(e.note)), e.gal ? String(e.gal) : "", o ? String(o.val) : "", pm(e.amount)];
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
      var rows = [["Car", car().name], ["Report Split", KL[kind]], ["Period", label], []];
      if (kind === "op") {
        rows.push(["Metric", label, "All time"], ["Operating Total", r2(a.spOp, 2), r2(b.spOp, 2)], ["Miles", r2(a.miles, 1), r2(b.miles, 1)], ["Cost / mi", a.miles > 0 ? r2(a.spOp / a.miles, 3) : "", b.miles > 0 ? r2(b.spOp / b.miles, 3) : ""], ["Gallons", r2(a.gal, 2), r2(b.gal, 2)], ["MPG", r2(a.mpg, 1), r2(b.mpg, 1)]);
      } else if (kind === "fixed") {
        rows.push(["Metric", label, "All time"], ["Fixed Total", r2(a.spFx, 2), r2(b.spFx, 2)], ["12-Month Avg", r2(fixed12(), 2), ""], ["Fixed / mi", a.miles > 0 ? r2(a.spFx / a.miles, 3) : "", b.miles > 0 ? r2(b.spFx / b.miles, 3) : ""], ["Items", a.es.length, b.es.length]);
      } else {
        rows.push(["Metric", label, "All time"], ["Operating", r2(a.spOp, 2), r2(b.spOp, 2)], ["Fixed", r2(a.spFx, 2), r2(b.spFx, 2)], ["Total Spent", r2(a.spOp + a.spFx, 2), r2(b.spOp + b.spFx, 2)], ["Deposits", r2(a.dp, 2), r2(b.dp, 2)], ["Miles", r2(a.miles, 1), r2(b.miles, 1)]);
      }
      rows.push([], ["Category (" + kind.toUpperCase() + ")", label + " ($)", "All time ($)"]);
      Object.keys(Object.assign({}, a.by, b.by)).forEach(function (k) { rows.push([k, r2(a.by[k] || 0, 2), r2(b.by[k] || 0, 2)]); });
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
          A.push([e.date, e.amount >= 0 ? "Deposit" : (isFix(e.cat) ? "Fixed" : "Operating"), T(e.cat), fromCents(toCents(e.amount)), T(e.note) || "", e.gal || "", o ? o.val : ""]);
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
        ? [["Month", "Operating", "Fixed", "Total", "Deposits", "Miles"]]
        : [["Month", k === "fixed" ? "Fixed" : "Operating", "Miles"]];
      for (var m = 1; m <= 12; m++) {
        var pre = yr + "-" + String(m).padStart(2, "0"), st = stats(pre, k);
        if (k === "total") ov.push([pre, r2(st.spOp, 2), r2(st.spFx, 2), r2(st.spOp + st.spFx, 2), r2(st.dp, 2), st.miles !== null ? r2(st.miles, 1) : ""]);
        else ov.push([pre, r2(st.sp, 2), st.miles !== null ? r2(st.miles, 1) : ""]);
      }
      XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(ov), "Curve_" + k.toUpperCase());
      XLSX.utils.book_append_sheet(w, XLSX.utils.aoa_to_sheet(buildKindSheetRows(yr, k, "Year " + yr)), "Summary_" + k.toUpperCase());
      var stY = stats(yr, k);
      var E = [["Date", "Type", "Category", "Amount", "Note", "Gallons", "Odometer"]];
      stY.es.sort(function (a, b) { return a.date < b.date ? -1 : (a.date > b.date ? 1 : a.id - b.id); })
        .forEach(function (e) {
          var o = odoOf(e);
          E.push([e.date, e.amount >= 0 ? "Deposit" : (isFix(e.cat) ? "Fixed" : "Operating"), T(e.cat), fromCents(toCents(e.amount)), T(e.note) || "", e.gal || "", o ? o.val : ""]);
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
        var isOdoCat = !dep && (catKey(c) === "Gas" || catKey(c) === "Oil change");
        var isGasCat = !dep && catKey(c) === "Gas";
        var o = odoOf(e);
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

        function syncEditFields() {
          var cv = sel.value;
          $("eo").style.display = (!dep && (cv === "Other" || cv === "Other fixed")) ? "block" : "none";
          $("em").style.display = (!dep && (cv === "Gas" || cv === "Oil change")) ? "block" : "none";
          $("eg").style.display = (!dep && cv === "Gas") ? "block" : "none";
        }
        sel.onchange = syncEditFields;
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
        $("es").onclick = function () { done({ a: $("ea").value, d: $("ed_d").value, n: $("ed_n").value, c: sel.value, o: $("eo").value, m: $("em").value, g: $("eg").value }); };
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
        var mv = parseFloat(r.m);
        S.odo = S.odo || [];
        if ((ck === "Gas" || ck === "Oil change") && !isNaN(mv) && mv >= 0) {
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
        var extra = (e.gal ? " · " + e.gal + " gal" : "") + (o ? " · " + num(o.val) + " mi" : "");
        h += '<div class="it' + (e.amount < 0 && isFix(e.cat) ? ' fx' : '') + (e.amount >= 0 ? ' dp' : '') + '"><div>' + (e.amount >= 0 ? "+" : "") + money(e.amount) + '<small>' + (e.cat ? esc(e.cat) + " · " : "") + esc(e.date) + extra + (e.note ? " · " + esc(e.note) : "") + '</small></div><span><button type="button" aria-label="Edit" data-e="' + e.id + '"><svg class="ico ico-sm"><use href="#i-edit"/></svg></button><button type="button" aria-label="Delete" data-d="' + e.id + '"><svg class="ico ico-sm"><use href="#i-x"/></svg></button></span></div>';
      });
      var sp = fromCents(spC), dp = fromCents(dpC), msp = fromCents(mspC), mdp = fromCents(mdpC), mfx = fromCents(mfxC), fxt = fromCents(fxtC), bal = fromCents(dpC + spC);
      $("mlabel").textContent = view.toLocaleDateString("en-US", { month: "long", year: "numeric" });
      $("list").innerHTML = h || '<div style="color:var(--mut);font-size:14px">No entries this month.</div>';
      $("rem").textContent = money(bal); $("rem").className = "big " + (bal < 0 ? "bad" : "ok");
      $("dep").textContent = "+" + money(dp); $("spent").textContent = money(sp); $("fxs").textContent = money(fxt); $("cnt").textContent = S.entries.length;
      $("mdep").textContent = "+" + money(mdp); $("msp").textContent = money(msp) + (mfx ? " · Fixed " + money(mfx) : "");
      renderCars(); renderOil(); renderReport();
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
    function syncAdd() { var v = $("cat").value; $("cato").style.display = (sign < 0 && (v === "Other" || v === "Other fixed")) ? "block" : "none"; $("mil").style.display = (sign < 0 && (v === "Gas" || v === "Oil change")) ? "block" : "none"; $("gal").style.display = (sign < 0 && v === "Gas") ? "block" : "none"; $("fxhint").style.display = (sign < 0 && isFix(v)) ? "block" : "none"; }
    $("cat").onchange = syncAdd;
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
      var gv = parseFloat($("gal").value); if (sign < 0 && $("cat").value === "Gas" && gv > 0) e.gal = gv;
      var mv = parseFloat($("mil").value); if (sign < 0 && ($("cat").value === "Gas" || $("cat").value === "Oil change") && !isNaN(mv) && mv >= 0) { S.odo = S.odo || []; var o = { id: Math.max(nextId(), e.id + 1), date: e.date, val: mv, why: e.cat, at: stamp() }; S.odo.push(o); e.oid = o.id; }
      S.entries.push(e); log("Added " + fmtc(e.cat) + money(e.amount) + " on " + e.date);
      $("amt").value = ""; $("note").value = ""; $("cato").value = ""; $("mil").value = ""; $("gal").value = "";
      var d = new Date(e.date + "T00:00:00"); view = new Date(d.getFullYear(), d.getMonth(), 1); YR = String(d.getFullYear()); render(); if (OK) tell("Added ✓", true);
    };
    $("list").onclick = async function (ev) {
      var bD = ev.target.closest("[data-d]"), bE = ev.target.closest("[data-e]");
      if (bD) { var id = bD.getAttribute("data-d"), j = S.entries.findIndex(function (e) { return e.id == id; }); if (j > -1 && await ask("Delete entry?")) { keepPrev(); var e = S.entries.splice(j, 1)[0]; if (e.oid) S.odo = (S.odo || []).filter(function (o) { return o.id !== e.oid; }); log("Deleted " + money(e.amount)); render(); } }
      if (bE) { var id2 = bE.getAttribute("data-e"), e2 = S.entries.find(function (e) { return e.id == id2; }); if (!e2) return; var r = await editEntry(e2); if (r) await applyEdit(e2, r); }
    };
    $("rmode").onclick = function (ev) { var b = ev.target.closest("button"); if (!b) return; var m = b.getAttribute("data-m"); if (!m || m === RMODE) return; closeYearMenu(); RMODE = m; Array.prototype.forEach.call($("rmode").querySelectorAll("button"), function (x) { x.classList.toggle("on", x.getAttribute("data-m") === m); }); renderReport(); pulseYearWindow(); };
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
  