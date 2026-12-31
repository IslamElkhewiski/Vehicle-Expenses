/* v29: odometer warning, reset, safe self-repair. Loaded after app.js. */
(function () {
  function odd(v, date, skip) {
    var lo = null, hi = null;
    (S.odo || []).forEach(function (o) {
      if (o.id === skip) return;
      if (o.date <= date) lo = lo === null ? o.val : Math.max(lo, o.val);
      else hi = hi === null ? o.val : Math.min(hi, o.val);
    });
    return (lo !== null && (v < lo || v - lo > 5000)) || (hi !== null && v > hi);
  }
  function confirmOdo(v) { return ask("Odometer " + num(v) + " mi looks unusual. Save it anyway?"); }
  var add = $("add").onclick, busy = false;
  $("add").onclick = async function () {
    if (busy) return;
    busy = true;
    try {
      var v = parseFloat($("mil").value), car0 = S;
      if (sign < 0 && $("mil").style.display !== "none" && v >= 0 && odd(v, $("date").value || iso(new Date()))) {
        if (!(await confirmOdo(v)) || S !== car0) return;
      }
      add.call(this);
    } finally { busy = false; }
  };
  var edit = applyEdit;
  applyEdit = async function (e, r) {
    var v = parseFloat(r.m), old = odoOf(e);
    if (e.amount < 0 && v >= 0 && (!old || old.val !== v || old.date !== r.d) && odd(v, r.d || e.date, e.oid) && !(await confirmOdo(v))) return;
    return edit(e, r);
  };

  async function twice(what) { return (await ask("Reset " + what + "?")) && (await ask("Are you sure? All records of " + what + " will be removed.")); }
  function done() { syncViewFromS(); save(); render(); tell("Reset done. Use Recover auto-backup to undo.", true); }
  $("rcar").onclick = async function () {
    var c = car();
    if (!(await twice('the car "' + c.name + '"')) || car() !== c) return;
    keepPrev(); setData(cl(null)); done();
  };
  $("rall").onclick = async function () {
    if (!(await twice("ALL cars"))) return;
    keepPrev(); var c = mkCar("My car"); DB = { cars: [c], cur: c.id }; S = c.d; done();
  };

  /* never deletes a money record */
  function repair() {
    if (window.LOCKED) return;
    var fixes = [];
    DB.cars.forEach(function (c) {
      var d = c.d, seen = {}, odo = {}, top = Date.now();
      (d.odo || []).forEach(function (o) { odo[o.id] = 1; });
      d.entries.forEach(function (e) {
        if (seen[e.id]) fixes.push(function () { while (seen[top]) top++; e.id = top; seen[top] = 1; });
        seen[e.id] = 1;
        if (e.oid && !odo[e.oid]) fixes.push(function () { delete e.oid; });
      });
    });
    if (!fixes.length) return;
    keepPrev(); fixes.forEach(function (f) { f(); }); save(); render();
    tell("Self-check fixed " + fixes.length + " data problem(s). A copy was kept.", true);
  }
  repair(); setInterval(function () { if (!document.hidden) repair(); }, 60000);

  /* guard for future updates: version and both guide languages must match */
  var g = window.GUIDE_DATA;
  if (CHANGELOG[0].v !== APP_VERSION || !g || g.sections.some(function (s) { return !s.ar || s.en.items.length !== s.ar.items.length; }))
    console.warn("Release check: update CHANGELOG and GUIDE_DATA (en + ar)");
  translateEntries(S.entries);
})();
