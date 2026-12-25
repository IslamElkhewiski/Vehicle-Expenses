/* Open / close sections. Changes the view only, never the data. */
(function () {
  var KEY = "ve_open", open = {};
  try { open = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  function remember(n, v) { open[n] = v; try { localStorage.setItem(KEY, JSON.stringify(open)); } catch (e) { } }
  function label(b, v) { b.textContent = v ? "Hide ▲" : "Show ▼"; b.setAttribute("aria-expanded", v ? "true" : "false"); }
  function fold(name, card, btn) {
    var head = card.querySelector(".sec"), body = document.createElement("div");
    while (head.nextSibling) body.appendChild(head.nextSibling);
    card.appendChild(body); card.classList.add("fold");
    if (!btn) { btn = document.createElement("button"); btn.type = "button"; head.appendChild(btn); }
    btn.classList.add("fold-btn");
    function set(v) { body.hidden = !v; card.classList.toggle("shut", !v); label(btn, v); }
    function flip() { var v = body.hidden; set(v); remember(name, v); }
    btn.onclick = flip;
    head.addEventListener("click", function (ev) { if (!ev.target.closest("button")) flip(); });
    set(!!open[name]);
  }
  var add = $("add").closest(".card"), h = document.createElement("div");
  h.className = "sec"; h.innerHTML = "<h2>Add entry</h2>"; add.insertBefore(h, add.firstChild);
  fold("car", $("carsel").closest(".card"));
  fold("oil", $("oilcard"));
  fold("add", add);
  $("list").style.display = "block";
  fold("records", $("list").closest(".card"), $("rtog"));
  $("reptog").classList.add("fold-btn");
})();
