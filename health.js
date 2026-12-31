/* Periodic self-check. It only reads: it never writes or deletes your data. */
(function () {
  var IDS = "refresh howbtn carsel caradd carren cardel oilevery oilbasego bm bp add reptog rmode rk ybtn rprev rnext xpdf xxl xsvg xall ybundle rtog hbtn prev next list logl bk bkall rs bgo seedbtn lc".split(" ");
  var shown = "";
  function cents(n) { return Math.round(n * 100); }
  function check() {
    var bad = [];
    try {
      /* buttons */
      IDS.forEach(function (id) {
        var e = document.getElementById(id);
        if (!e) bad.push("missing " + id);
        else if (!e.onclick && !e.onchange) bad.push("button not working: " + id);
      });
      /* calculation rules with known answers */
      if (catKey("Other fixed: x") !== "Other fixed" || catKey("Tires") !== "Tires" || !isFix("Insurance") || isFix("Gas") || money(-1234.5) !== "\u2212$1,234.50" || money(-0.001) !== "$0.00" || okDate("2026-02-31") || !okDate("2024-02-29") || okDate("2025-02-29") || addYearsSafe("2024-02-29", 1) !== "2025-02-28" || typeof APP_VERSION !== "string") bad.push("calculation rules");
      /* every car: independent totals must match the report engine */
      var keep = S;
      try {
        DB.cars.forEach(function (c) {
          S = c.d;
          var op = 0, fx = 0, dp = 0, ids = {};
          var yrs = {};
          S.entries.forEach(function (e) {
            if (!isFinite(e.amount) || !okDate(e.date) || ids[e.id]) bad.push("bad record on " + e.date + " (" + c.name + ")");
            ids[e.id] = 1;
            if (e.date && e.date.length >= 4) yrs[e.date.slice(0, 4)] = 1;
            if (e.amount >= 0) dp += cents(e.amount); else if (isFix(e.cat)) fx -= cents(e.amount); else op -= cents(e.amount);
          });
          var st = stats(null, "total");
          var catSum = Object.keys(st.by).reduce(function (t, k) { return t + cents(st.by[k]); }, 0);
          if (cents(st.spOp) !== op || cents(st.spFx) !== fx || cents(st.dp) !== dp || cents(st.sp) !== (op + fx) || catSum !== cents(st.sp)) bad.push("totals mismatch: " + c.name);
          Object.keys(yrs).forEach(function (yr) {
            var ySt = stats(yr, "total"), mSum = 0;
            for (var m = 1; m <= 12; m++) mSum += cents(stats(yr + "-" + String(m).padStart(2, "0"), "total").sp);
            if (mSum !== cents(ySt.sp)) bad.push("yearly reconciliation mismatch: " + yr + " (" + c.name + ")");
          });
          if (S.dmv && S.dmv.dueDate && !okDate(S.dmv.dueDate)) bad.push("bad DMV due date (" + c.name + ")");
          var tcH = taxCompare(null);
          if (tcH.actualC !== Math.round(Math.max(0, op + fx - tcH.ticketC) * tcH.biz / 100) || tcH.grossActualC !== (op + fx)) bad.push("tax actual mismatch: " + c.name);
          if (tcH.ok && tcH.diffC !== Math.abs(tcH.stdC - tcH.actualC)) bad.push("tax diff mismatch: " + c.name);
          if (c.d === keep && $("rem").textContent !== money((dp - op) / 100 || 0)) bad.push("balance on screen is wrong");
        });
      } finally { S = keep; }
      /* saved copy must equal what is on screen */
      if (!OK) bad.push("storage is not saving");
      else if (localStorage.getItem(KEY) !== JSON.stringify(DB)) bad.push("saved data differs from the screen");
    } catch (e) { bad.push(e.message); }
    var msg = bad.slice(0, 3).join("; ");
    if (msg && msg !== shown) tell("Self-check: " + msg + ". Back up all cars now (Log).");
    shown = msg;
    window.HEALTH = { ok: !bad.length, problems: bad, at: new Date() };
  }
  setTimeout(check, 1500);
  setInterval(function () { if (!document.hidden) check(); }, 60000);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) setTimeout(check, 500); });
})();


  /* v28: lightweight check that GUIDE_DATA stays bilingual and non-empty */
  if (typeof window !== "undefined" && window.GUIDE_DATA) {
    var gdOk = Array.isArray(window.GUIDE_DATA.sections) && window.GUIDE_DATA.sections.length > 0 &&
      Array.isArray(window.GUIDE_DATA.icons) && window.GUIDE_DATA.icons.length > 0 &&
      window.GUIDE_DATA.sections.every(function (x) { return x && x.en && x.en.h && x.ar && x.ar.h; });
    if (!gdOk && typeof console !== "undefined") console.warn("health: GUIDE_DATA bilingual check failed");
  }
