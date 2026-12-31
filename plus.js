/* Income, business share and recurring expenses. Income never changes your balance. */
(function () {
  var box = document.createElement("details"); box.className = "card"; box.id = "plus";
  var st = 'style="margin:14px 0 8px;font-weight:700"';
  box.innerHTML = '<summary style="cursor:pointer;font-weight:700">Income, business use &amp; recurring</summary>' +
    '<p ' + st + '>Income</p><input id="iamt" type="number" inputmode="decimal" step="0.01" placeholder="Income amount"><input id="idate" type="date" aria-label="Income date"><button type="button" class="go" id="iadd">Add income</button><div id="isum" class="oilnote"></div><div id="ilist"></div>' +
    '<p ' + st + '>Business use %</p><input id="biz" type="number" inputmode="numeric" min="0" max="100"><div id="bizout" class="oilnote"></div>' +
    '<p ' + st + '>Recurring expense</p><select id="rcat" aria-label="Category"></select><input id="ramt" type="number" inputmode="decimal" step="0.01" placeholder="Amount"><select id="revery" aria-label="Repeats"><option value="1">Every month</option><option value="6" selected>Every 6 months</option><option value="12">Every year</option></select><input id="rnextd" type="date" aria-label="Next due date"><button type="button" class="go" id="radd">Save recurring</button><div id="rlist"></div>';
  $("repcard").insertAdjacentElement("afterend", box);
  $("rcat").innerHTML = FIX.concat(OPS).map(function (c) { return "<option>" + c + "</option>"; }).join("");
  $("idate").value = $("rnextd").value = iso(new Date());

  function row(text, btns) { return '<div class="it"><div><small>' + text + '</small></div><span>' + btns + '</span></div>'; }
  function btn(a, id, label) { return '<button type="button" class="lnk" style="width:auto;padding:0 10px" data-' + a + '="' + id + '">' + label + '</button>'; }
  function draw() {
    var pre = activePre(), s = stats(pre, "total"), today = iso(new Date());
    var inc = S.inc.filter(function (x) { return x.date.indexOf(pre) === 0; });
    var total = inc.reduce(function (t, x) { return t + toCents(x.amt); }, 0), net = total - toCents(s.sp);
    $("isum").innerHTML = esc(pre) + ": income <b>" + money(total / 100) + "</b> · net <b>" + money(net / 100) + "</b>" + (s.miles > 0 ? " · <b>" + money(net / 100 / s.miles) + "</b>/mi" : "");
    $("ilist").innerHTML = inc.map(function (x) { return row(money(x.amt) + " · " + x.date, btn("idel", x.id, "×")); }).join("");
    $("biz").value = S.biz;
    var t = taxCompare(pre), p = S.biz / 100;
    $("bizout").innerHTML = "Business share for " + esc(pre) + ": actual <b>" + money(t.actualC * p / 100) + "</b>" + (t.ok ? " · mileage <b>" + money(t.stdC * p / 100) + "</b>" : "") + "<br>The comparison in Reports shows 100%.";
    $("rlist").innerHTML = S.rec.map(function (r) {
      var due = r.next <= today;
      return row(esc(r.cat) + " · " + money(r.amt) + " · " + (due ? '<b class="bad">Due ' : "<b>Next ") + r.next + "</b>", (due ? btn("rpay", r.id, "Record") : "") + btn("rdel", r.id, "×"));
    }).join("");
    if (S.rec.some(function (r) { return r.next <= today; })) box.open = true;
  }
  var base = renderReport;
  renderReport = function () { base(); draw(); };

  $("iadd").onclick = function () {
    var a = Math.round(parseFloat($("iamt").value) * 100) / 100, d = $("idate").value;
    if (!(a > 0 && a <= 1e7) || !okDate(d)) { tell("Enter income amount and date."); return; }
    S.inc.push({ id: Date.now(), date: d, amt: a }); $("iamt").value = ""; log("Income " + money(a) + " on " + d); render();
  };
  $("biz").onchange = function () {
    var v = Math.round(Number(this.value));
    if (this.value !== "" && v >= 0 && v <= 100) { S.biz = v; save(); } else tell("Enter 0 to 100.");
    draw();
  };
  $("radd").onclick = function () {
    var a = Math.round(parseFloat($("ramt").value) * 100) / 100, d = $("rnextd").value;
    if (!(a > 0 && a <= 1e7) || !okDate(d)) { tell("Enter amount and next due date."); return; }
    S.rec.push({ id: Date.now(), cat: $("rcat").value, amt: a, every: Number($("revery").value), next: d }); $("ramt").value = ""; log("Recurring " + $("rcat").value + " saved"); render();
  };
  box.onclick = async function (ev) {
    var b = ev.target.closest("[data-idel],[data-rdel],[data-rpay]"); if (!b) return;
    var car0 = S, d = b.dataset, id = Number(d.idel || d.rdel || d.rpay);
    var r = S.rec.filter(function (x) { return x.id === id; })[0];
    if (!(await ask(d.rpay ? "Record " + r.cat + " " + money(r.amt) + " dated " + r.next + "?" : "Delete this item?")) || S !== car0) return;
    if (d.rpay) {
      var due = r.next; r.next = addMonthsSafe(due, r.every);
      if (!r.next) return;
      S.entries.push({ id: nextId(), date: due, amount: -r.amt, cat: r.cat, note: "Recurring", at: stamp() }); log("Recorded " + r.cat + " " + money(-r.amt));
    } else {
      keepPrev(); var k = d.idel ? "inc" : "rec";
      S[k] = S[k].filter(function (x) { return x.id !== id; }); log("Deleted " + (d.idel ? "income" : "recurring item"));
    }
    render();
  };

  /* full tank box: ticked unless you say otherwise */
  var full = document.createElement("label"); full.id = "fullwrap"; full.style.cssText = "display:none;margin:0 0 10px;font-size:14px";
  full.innerHTML = '<input type="checkbox" id="fulltank" checked style="display:inline;width:20px;height:20px;margin:0 8px 0 0;vertical-align:middle;-webkit-appearance:auto;appearance:auto">Filled the tank full';
  $("gal").insertAdjacentElement("afterend", full);
  function showFull() { full.style.display = $("gal").style.display === "none" ? "none" : "block"; }
  new MutationObserver(showFull).observe($("gal"), { attributes: true, attributeFilter: ["style"] });
  showFull(); draw();
})();
