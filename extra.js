/* Refresh button, How to use guide, health check */
(function () {
  /* ---- refresh ---- */
  var F = function (d, o) { return d.toLocaleString("en-US", o); };
  var time = { hour: "numeric", minute: "2-digit" };
  async function stamped() {
    var r = await fetch("app.js", { method: "HEAD", cache: "no-store" });
    if (!r.ok) throw 0;
    return r.headers.get("last-modified") || "";
  }
  function show(raw, status) {
    var d = new Date(raw); $("ust").textContent = status;
    if (!raw || isNaN(d)) return;
    $("um").textContent = F(d, { month: "short" }); $("ud").textContent = d.getDate();
    $("upd").textContent = F(d, { weekday: "long" }) + " · " + F(d, time);
    $("uck").textContent = "Last update · checked " + F(new Date(), time);
  }
  function get(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  stamped().then(function (t) {
    var old = get("ve_updated_raw"); show(t, old && old !== t ? "✨ New version installed" : "Up to date");
    try { localStorage.setItem("ve_updated_raw", t); } catch (e) { }
  }).catch(function () { show(get("ve_updated_raw"), "Offline · saved copy"); });
  $("refresh").onclick = async function () {
    var b = this; b.classList.add("busy");
    try {
      await stamped();
      var files = ["./", "index.html", "style.css", "guard.js", "app.js", "extra.js", "health.js", "fold.js", "sw.js", "manifest.webmanifest"];
      await Promise.all(files.map(function (f) { return fetch(f, { cache: "reload" }).then(function (r) { if (!r.ok) throw 0; }); }));
      var reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (reg) await reg.update();
      location.reload();
    } catch (e) { b.classList.remove("busy"); tell("No connection. Your app and data are unchanged."); }
  };

  /* ---- how to use ---- */
  function box(cls, h) { return '<div class="' + cls + '">' + h + '</div>'; }
  function tile(l, v) { return box("tiles", box("tile", "<span>" + l + "</span><b>" + v + "</b>")); }
  function big(l, v, s) { return box("pmrow", box("pm", "<span>" + l + "</span><b>" + v + "</b><small>" + s + "</small>")); }
  function real(sel, wrap) {
    var el = document.querySelector(sel); if (!el) return "";
    var c = el.cloneNode(true);
    [c].concat(Array.from(c.querySelectorAll("*"))).forEach(function (n) { n.removeAttribute("id"); n.removeAttribute("disabled"); });
    c.style.display = ""; return box(wrap || "", c.outerHTML);
  }
  function icon(n) { return '<button type="button" class="lnk"><svg class="ico"><use href="#i-' + n + '"/></svg></button>'; }
  function chip(c, t) { return '<span class="oil-st s-' + c + '">' + t + "</span>"; }
  function sections() {
    var line = '<svg viewBox="0 0 300 80" width="100%"><path d="M10 65 L65 45 L120 55 L175 20 L230 38 L290 15" fill="none" stroke="#7c3aed" stroke-width="3"/></svg>';
    var bar = box("bar", '<div class="bh"><span><i style="background:#2563eb"></i>Gas</span><b>$130.00<em>$0.130/mi</em></b></div><div class="bt"><div style="width:65%;background:#2563eb"></div></div>');
    return [
      ["Start", [
        ["Refresh app", real("#refresh", "tools"), "Gets the newest code from GitHub and reloads. The calendar shows the day the code was last published, with the time next to it. Your records are not touched."],
        ["Car list", real("#carsel"), "Pick which car you are working on. Every car has its own balance, records, odometer and oil counter. Up to 10 cars."],
        ["Add, rename, delete", real(".car-actions"), "Add creates an empty car. Rename changes its name only. Delete removes the car and all its records after you confirm."]]],
      ["Balance & oil", [
        ["Balance", box("card hero", '<div class="big">$250.00</div>'), "All deposits minus operating withdrawals. Total deposits is the money you added. Operating withdrawals is gas, oil, wash, tickets and other. Fixed expenses are shown but never deducted. Number of records counts all entries."],
        ["Oil status", chip("ok", "On track") + " " + chip("soon", "Due soon") + " " + chip("over", "Overdue"), "Green: you have room. Orange: within 10% of the interval, or 300 miles. Red: you passed the next change mileage."],
        ["Oil bar", box("bt", '<div style="width:60%;background:var(--ok)"></div>'), "Fills as you drive from the last oil change to the next one. Miles left = last change + interval − latest odometer. The day estimate uses your recent daily miles."],
        ["Change every", real("#oilevery", "oil-set"), "Your oil change interval in miles. Choose Custom to type your own number."],
        ["Last oil change", real("#oilbasego"), "Shown until an Oil change record has an odometer reading. Type that mileage and tap Save."]]],
      ["Adding", [
        ["Withdraw / Deposit", real(".seg"), "Withdraw is money spent. Deposit is money you put in."],
        ["Amount & category", real("#amt") + real("#cat"), "Type the dollars, then pick a type. Operating: Gas, Oil change, Car wash, Ticket, Other. Fixed: Registration, Insurance, Smog check, Other fixed. For Other, a box appears to name it."],
        ["Odometer & gallons", real("#mil") + real("#gal"), "Odometer is the total miles on your dashboard. Gallons is from the pump receipt. Fill both on Gas entries to get MPG and price per gallon."],
        ["Date, note, Add", real("#date") + real("#note") + real("#add"), "Set the day, write an optional note, then tap Add to save."]]],
      ["Reports", [
        ["Show / Hide", real("#reptog"), "Opens or closes the reports area."],
        ["Monthly / Yearly", real("#rmode"), "Report one month or one full year. The ‹ › arrows change the month; in Yearly, tap the year to choose it."],
        ["Operating / Fixed / Total", real("#rk"), "Chooses which expenses the numbers, charts and exports include."]]],
      ["Numbers", [
        ["Miles", tile("Miles", "1,000"), "Miles driven in the period, worked out from your odometer readings."],
        ["Odometer", tile("Odometer", "265,168"), "The highest reading you have saved."],
        ["Fill-ups", tile("Fill-ups", "4"), "How many Gas records are in the period."],
        ["Gallons", tile("Gallons", "36.5"), "Total gallons you logged."],
        ["MPG (miles per gallon)", tile("MPG", "28.4"), "How far the car goes on one gallon. Higher is better. Example: 284 miles ÷ 10 gallons = 28.4. Most accurate when you fill the tank completely each time."],
        ["$/gal", tile("$/gal", "$4.750"), "Average price you paid for one gallon: gas dollars ÷ gallons, using records that have gallons."],
        ["Operating cost per mile", big("Operating", "$0.200<i>/mi</i>", "$200 ÷ 1000 mi"), "What each mile costs in operating expenses. Lower is better."],
        ["Gas cost per mile", big("Gas cost", "$0.130<i>/mi</i>", "$130 ÷ 1000 mi"), "Fuel money only, divided by miles."],
        ["Total / mi and Fixed / mi", tile("Total / mi", "$0.320"), "Total / mi includes operating and fixed. Fixed / mi includes fixed only."],
        ["Averages", big("12-month avg", "$45.00<i>/mo</i>", "per month"), "Fixed expenses of the last 12 months ÷ 12. In Yearly view, Monthly avg is the year total ÷ 12."],
        ["Split and deposits", tile("Op / Fixed", "$900 / $300") + tile("Deposits", "$1,500"), "Op / Fixed compares the two groups. Deposits is money added in the period."]]],
      ["Charts", [
        ["Split donut", svgSplitDonut(200, 80), "Total view: blue is operating, green is fixed. A bigger slice means more of your money went there. (Example numbers.)"],
        ["Category donut", svgCatDonut({ sp: 200, by: { "Gas": 130, "Oil change": 50, "Car wash": 20 } }, "op"), "Operating or Fixed view: one color for each category."],
        ["Category bar", bar, "The category, what you spent, and its cost per mile. The bar length is its share."],
        ["12-month curve", line, "Yearly view: one point per month from January to December. High points are expensive months. Peak is the highest month."]]],
      ["Export", [
        ["PDF", real("#xpdf", "exp-grid"), "A printable report of the selected period, with charts and a table."],
        ["Excel", real("#xxl", "exp-grid"), "A spreadsheet with a summary and every record."],
        ["Image", real("#xsvg", "exp-grid"), "A PNG picture of the summary for Photos or messages."],
        ["All-time and 3-page PDF", real("#xall", "exp-grid") + real("#ybundle", "exp-grid"), "All-time covers everything. The 3-page PDF (Yearly view) has Operating, Fixed and Total pages."]]],
      ["Records & safety", [
        ["Records", real("#rtog") + real(".nav", "card"), "Show lists this month's records. The arrows move between months."],
        ["Edit and delete", icon("edit") + " " + icon("x"), "Pencil edits a record. × deletes a record or a history line, after you confirm."],
        ["Log", real("#hbtn"), "Opens the history log and backup tools."],
        ["Backup", real("#bk") + real("#bkall"), "Copies this car, or all cars, as text. Paste it into Notes. Do this often."],
        ["Restore", real("#rs") + real("#bgo"), "Paste your backup text, tap Restore now and confirm. It replaces the current data."],
        ["Recover auto-backup", real("#seedbtn"), "Goes back to the copy saved when you first opened the app that day."],
        ["Clear log", real("#lc"), "Erases history lines only. Your records stay."],
        ["If something breaks", "⚠️", "A red message appears with Copy my data, Reload latest and Close. Copy your data first."]]]
    ];
  }
  $("howbtn").onclick = function () {
    var el = $("how"), S_ = sections(), nav = "", body = "";
    S_.forEach(function (s, i) {
      nav += '<button type="button" data-s="' + i + '">' + s[0] + "</button>";
      body += '<h3 id="hs' + i + '">' + s[0] + "</h3>" + s[1].map(function (c) { return box("hw", "<div inert>" + c[1] + "</div><h4>" + c[0] + "</h4><p>" + c[2] + "</p>"); }).join("");
    });
    el.innerHTML = box("", box("hnav", '<button type="button" class="go" data-x>✕ Close guide</button>' + box("hchips", nav)) + body);
    el.onclick = function (ev) {
      var n = ev.target.closest("[data-s]");
      if (n) $("hs" + n.getAttribute("data-s")).scrollIntoView({ behavior: "smooth" });
      if (ev.target.closest("[data-x]")) { el.style.display = "none"; document.body.style.overflow = ""; }
    };
    el.style.display = "block"; el.scrollTop = 0; document.body.style.overflow = "hidden";
  };

  /* ---- health check: warns only, never deletes ---- */
  var warn = [];
  if (window.DAMAGED) warn.push("Saved data was unreadable. A copy was kept; restore your last backup.");
  if (JSON.stringify(DB).length > 1500000) warn.push("Data is getting large. Back up all cars.");
  var od = (S.odo || []).slice().sort(byDate);
  for (var i = 1; i < od.length; i++) if (od[i].val < od[i - 1].val) { warn.push("Check the odometer on " + od[i].date + ": it is lower than an earlier reading."); break; }
  if (warn.length) tell(warn.join(" "));

  /* another open tab changed the data: reload so it is not overwritten */
  window.addEventListener("storage", function (e) { if (e.key === KEY) location.reload(); });
})();
