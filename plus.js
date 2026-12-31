/* Car income, full tank checkbox, section icons, and collapsible Last service card. Income never changes your balance. */
(function () {
  var OPEN_KEY = "ve_open";
  function readOpen() { try { return JSON.parse(localStorage.getItem(OPEN_KEY)) || {}; } catch (e) { return {}; } }
  function saveOpen(k, v) { var o = readOpen(); o[k] = !!v; try { localStorage.setItem(OPEN_KEY, JSON.stringify(o)); } catch (e) { } }
  function uid() { return typeof nextId === "function" ? nextId() : Date.now(); }

  /* 1. Car income card (collapsible, closed by default or remembered) */
  var card = document.createElement("div"); card.className = "card fold shut"; card.id = "plus";
  card.innerHTML = '<div class="sec" style="flex-wrap:nowrap"><h2>Car income</h2><button type="button" class="fold-btn" id="itog" aria-expanded="false">Show ▼</button></div>' +
    '<div id="ibody" hidden><input id="iamt" type="number" inputmode="decimal" step="0.01" placeholder="Money the car earned"><input id="idate" type="date" aria-label="Income date"><button type="button" class="go" id="iadd">Add income</button><div id="isum" style="margin-top:14px"></div><div id="ilist"></div></div>';
  $("add").closest(".card").insertAdjacentElement("afterend", card);
  $("idate").value = iso(new Date());
  function setIncOpen(v) {
    var b = $("ibody"); b.hidden = !v; card.classList.toggle("shut", !v);
    $("itog").textContent = v ? "Hide ▲" : "Show ▼";
    $("itog").setAttribute("aria-expanded", v ? "true" : "false");
  }
  setIncOpen(!!readOpen()["income"]);
  card.querySelector(".sec").onclick = function () {
    var v = $("ibody").hidden; setIncOpen(v); saveOpen("income", v);
  };
  function line(name, v, cls) { return '<div class="row"><span>' + name + '</span><b class="' + (cls || "") + '">' + money(v / 100) + '</b></div>'; }
  function drawIncome() {
    var pre = activePre(), out = toCents(stats(pre, "total").sp);
    var inc = (S.inc || []).filter(function (x) { return x.date.indexOf(pre) === 0; });
    var got = inc.reduce(function (t, x) { return t + toCents(x.amt); }, 0);
    $("isum").innerHTML = '<div class="row"><span>Period</span><b>' + esc(pre) + '</b></div>' + line("Income", got) + line("All expenses", out) + line("Profit", got - out, got < out ? "bad" : "ok");
    $("ilist").innerHTML = inc.map(function (x) { return '<div class="it"><div>' + money(x.amt) + '<small>' + esc(x.date) + '</small></div><span><button type="button" aria-label="Delete income" data-idel="' + x.id + '"><svg class="ico ico-sm"><use href="#i-x"/></svg></button></span></div>'; }).join("");
  }
  $("iadd").onclick = function () {
    var a = Math.round(parseFloat($("iamt").value) * 100) / 100, d = $("idate").value;
    if (!(a > 0 && a <= 1e7) || !okDate(d)) { tell("Enter income amount and date."); return; }
    S.inc = S.inc || [];
    S.inc.push({ id: uid(), date: d, amt: a }); $("iamt").value = "";
    view = new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, 1); YR = d.slice(0, 4);
    log("Income " + money(a) + " on " + d); render(); tell("Added ✓", true);
  };
  $("ilist").onclick = async function (ev) {
    var b = ev.target.closest("[data-idel]"); if (!b) return;
    var was = S, id = Number(b.dataset.idel);
    if (!(await ask("Delete this income?")) || S !== was) return;
    keepPrev(); S.inc = (S.inc || []).filter(function (x) { return x.id !== id; }); log("Deleted income"); render();
  };

  /* 2. Full tank checkbox: ticked unless you say otherwise */
  var full = document.createElement("label"); full.id = "fullwrap";
  full.innerHTML = '<input type="checkbox" id="fulltank" checked><span>Filled the tank full</span>';
  $("gal").insertAdjacentElement("afterend", full);
  function showFull() { full.style.display = $("gal").style.display === "none" ? "none" : "flex"; }
  new MutationObserver(showFull).observe($("gal"), { attributes: true, attributeFilter: ["style"] });
  showFull();

  /* 3. Last service card (collapsible, closed by default or remembered) */
  var lcard = document.createElement("div"); lcard.className = "card fold shut"; lcard.id = "lastcard";
  lcard.innerHTML = '<div class="sec" style="flex-wrap:nowrap"><h2>Last service</h2><button type="button" class="fold-btn" id="ltog" aria-expanded="false">Show ▼</button></div>' +
    '<div id="lbody" hidden><div id="lastlist"></div><div class="oil-set"><label for="dmvdate">DMV expires</label><input id="dmvdate" type="date"></div><div id="dmvleft" style="margin-top:6px;font-size:13px;color:var(--mut);text-align:center"></div></div>';
  $("oilcard").insertAdjacentElement("afterend", lcard);
  function setLastOpen(v) {
    var b = $("lbody"); b.hidden = !v; lcard.classList.toggle("shut", !v);
    $("ltog").textContent = v ? "Hide ▲" : "Show ▼";
    $("ltog").setAttribute("aria-expanded", v ? "true" : "false");
  }
  setLastOpen(!!readOpen()["last"]);
  lcard.querySelector(".sec").onclick = function () {
    var v = $("lbody").hidden; setLastOpen(v); saveOpen("last", v);
  };
  function drawLast() {
    var cur = latestOdo().cur;
    $("lastlist").innerHTML = ["Oil change", "Tires", "Car wash"].map(function (k) {
      var e = S.entries.filter(function (x) { return x.amount < 0 && catKey(x.cat) === k; }).sort(byDate).pop(), o = e && odoOf(e);
      var sub = e ? e.date + " · " + money(-e.amount) + (o && cur !== null ? " · " + num(Math.max(0, cur - o.val)) + " mi ago" : "") : "Not recorded yet";
      return '<div class="it"><div>' + k + '<small>' + esc(sub) + '</small></div></div>';
    }).join("");
    var d = dmvInfo();
    $("dmvdate").value = d.dueDate;
    $("dmvleft").textContent = !d.dueDate ? "" : d.daysLeft < 0 ? num(-d.daysLeft) + " days overdue" : num(d.daysLeft) + " days left";
  }
  $("dmvdate").onchange = function () {
    if (this.value && !okDate(this.value)) { tell("Check the date."); return; }
    S.dmv = S.dmv || { dueDate: "" };
    S.dmv.dueDate = this.value; log(this.value ? "DMV date set to " + this.value : "DMV date cleared"); render();
  };

  /* 4. Icons beside section titles and maintenance items */
  var iconMap = [[/income/i, "money"], [/oil/i, "oil"], [/tires/i, "tire"], [/DMV registration/i, "card"], [/maintenance/i, "tire"], [/add entry/i, "plus"], [/records/i, "file"], [/service/i, "log"], [/history/i, "log"], [/report/i, "chart"], [/new/i, "help"], [/car/i, "car"]];
  function decorate() {
    if (typeof gi !== "function") return;
    document.querySelectorAll(".sec h2, .rep-title h2, .maint-hd b").forEach(function (h) {
      if (h.querySelector("svg")) return;
      var m = iconMap.filter(function (x) { return x[0].test(h.textContent); })[0];
      if (m) { h.classList.add("has-ic"); h.insertAdjacentHTML("afterbegin", '<i class="chip-ic">' + gi(m[1]) + "</i>"); }
    });
  }

  /* 5. Single consolidated renderReport wrapper */
  var base = renderReport;
  renderReport = function () {
    base();
    drawIncome();
    drawLast();
    decorate();
  };
  drawIncome();
  drawLast();
  decorate();
  setTimeout(decorate, 0);
})();
