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
      if (catKey("Other fixed: x") !== "Other fixed" || !isFix("Insurance") || isFix("Gas") || money(-1234.5) !== "\u2212$1,234.50") bad.push("calculation rules");
      /* every car: independent totals must match the report engine */
      var keep = S;
      try {
        DB.cars.forEach(function (c) {
          S = c.d;
          var op = 0, fx = 0, dp = 0, ids = {};
          S.entries.forEach(function (e) {
            if (!isFinite(e.amount) || !/^\d{4}-\d\d-\d\d$/.test(e.date) || ids[e.id]) bad.push("bad record on " + e.date + " (" + c.name + ")");
            ids[e.id] = 1;
            if (e.amount >= 0) dp += e.amount; else if (isFix(e.cat)) fx -= e.amount; else op -= e.amount;
          });
          var st = stats(null, "total");
          if (cents(st.spOp) !== cents(op) || cents(st.spFx) !== cents(fx) || cents(st.dp) !== cents(dp) || cents(st.sp) !== cents(op + fx)) bad.push("totals mismatch: " + c.name);
          if (c.d === keep && $("rem").textContent !== money(cents(dp - op) / 100 || 0)) bad.push("balance on screen is wrong");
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
