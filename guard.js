/* Loaded before everything else, and depends on nothing: works even if app.js is broken. Never writes or deletes data. */
(function () {
  function panel(msg) {
    if (!document.body) { document.addEventListener("DOMContentLoaded", function () { panel(msg); }); return; }
    if (document.getElementById("guard")) return;
    var d = document.createElement("div"); d.id = "guard";
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99;background:#2a0a14;color:#fff;border:1px solid #e0708c;border-radius:16px;padding:14px;font:14px system-ui";
    var p = document.createElement("p"); p.style.margin = "0 0 10px"; p.textContent = "Something went wrong. Your saved data was not deleted. (" + msg + ")"; d.appendChild(p);
    var box = document.createElement("textarea"); box.style.cssText = "display:none;width:100%;height:80px;margin-bottom:8px";
    function btn(label, fn) { var b = document.createElement("button"); b.type = "button"; b.textContent = label; b.style.cssText = "margin:0 8px 0 0;padding:8px 12px;border-radius:10px;border:0;font-weight:700"; b.onclick = fn; d.appendChild(b); }
    d.appendChild(box);
    btn("Copy my data", function () {
      try { box.value = localStorage.getItem("vehicle_expenses_v2") || "No data found"; } catch (e) { box.value = "Storage is not available"; }
      box.style.display = "block"; box.select(); if (navigator.clipboard) navigator.clipboard.writeText(box.value).catch(function () { });
    });
    btn("Reload latest", function () {
      Promise.all(["./", "index.html", "guard.js", "app.js", "extra.js", "health.js", "fold.js", "plus.js", "features.js", "style.css"].map(function (f) { return fetch(f, { cache: "reload" }); }))
        .catch(function () { }).then(function () { location.reload(); });
    });
    btn("Close", function () { d.remove(); });
    document.body.appendChild(d);
  }
  window.addEventListener("error", function (e) {
    if (e.target && e.target.tagName === "SCRIPT") panel("A file did not load");
    else if (e.message) panel(e.message);
  }, true);
  window.addEventListener("unhandledrejection", function (e) { panel(String(e.reason && e.reason.message || e.reason)); });
})();
