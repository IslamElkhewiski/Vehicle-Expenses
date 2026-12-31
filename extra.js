/* Refresh button, How to use guide (Single Source of Truth), EN/AR Printable PDF Guide, health check */
/* RELEASE CHECKLIST:
   1. Bump APP_VERSION, APP_DATE, and prepend entry to CHANGELOG in app.js.
   2. Bump VERSION in sw.js and default badge text in index.html to match.
   3. Update GUIDE_DATA below if a feature/workflow changes.
   Both the in-app "How to use" view and the English/Arabic PDF guides auto-update! */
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
      var files = ["./", "index.html", "style.css", "guard.js", "app.js", "extra.js", "health.js", "fold.js", "plus.js", "sw.js", "manifest.webmanifest"];
      await Promise.all(files.map(function (f) { return fetch(f, { cache: "reload" }).then(function (r) { if (!r.ok) throw 0; }); }));
      var reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
      if (reg) await reg.update();
      location.reload();
    } catch (e) { b.classList.remove("busy"); tell("No connection. Your app and data are unchanged."); }
  };

  /* ---- SINGLE SOURCE OF TRUTH: GUIDE_DATA (EN + AR — simple everyday language) ---- */
  var GUIDE_DATA = {
    meta: {
      en: {
        title: "Vehicle Expenses Guide",
        subtitle: "Simple guide to track your gas, upkeep, tires, DMV renewal, and tax savings",
        printBtn: "Save as PDF / Print",
        closeBtn: "Close",
        changelogTitle: "What's New",
        iconsTitle: "What Each Button Does",
        footer: "Vehicle Expenses · Designed & developed by Black Stone"
      },
      ar: {
        title: "دليل مصروفات العربية",
        subtitle: "شرح بسيط لمتابعة البنزين، الصيانة، الكاوتش، تجديد الـ DMV، ومقارنة الضرايب",
        printBtn: "حفظ كـ PDF / طباعة",
        closeBtn: "إغلاق",
        changelogTitle: "إيه الجديد في التطبيق",
        iconsTitle: "كل زرار بيعمل إيه",
        footer: "مصروفات العربية · تصميم وتطوير Black Stone"
      }
    },
    icons: [
      { sym: "↻", en: ["Refresh", "Gets the newest version of the app. Your saved records stay safe."], ar: ["تحديث", "بيجيب آخر تحديث للتطبيق ومن غير ما يمسح أي بيانات."] },
      { sym: "?", en: ["How to use", "Opens this guide and lets you save a PDF in English or Arabic."], ar: ["إزاي تستخدمه", "بيفتح الدليل ده وتقدر منه تحفظ نسخة PDF عربي أو إنجليزي."] },
      { sym: "− / +", en: ["Withdraw / Deposit", "Tap − to log money you spent, or + to add money to your balance."], ar: ["سحب / إيداع", "دوس − لما تصرف فلوس، أو + لما تزود رصيدك."] },
      { sym: "✎", en: ["Edit", "Change the amount, date, category, miles, or note of any entry."], ar: ["تعديل", "تغيّر بيه المبلغ أو التاريخ أو النوع أو العداد أو الملاحظة."] },
      { sym: "×", en: ["Delete", "Removes a record after you tap Yes to confirm."], ar: ["حذف", "بيمسح القيد بعد ما تدوس تأكيد."] },
      { sym: "◷", en: ["Log & Backup", "Shows your history and lets you copy a backup into Notes."], ar: ["السجل والنسخة الاحتياطية", "بيعرض السجل وبيخليك تاخد نسخة احتياطية تحفظها في Notes."] }
      ,{ sym: "$", en: ["Income & recurring", "The box under Reports: add income, set business use %, and save repeating expenses."], ar: ["الدخل والمتكرر", "المربع اللي تحت Reports: ضيف دخلك وحدد نسبة الشغل واحفظ المصاريف المتكررة."] }
    ],
    sections: [
      {
        en: { h: "Getting Started & Your Cars", items: [
          ["Pick or add a car", "Use the Car box at the top to switch cars, add a new one, rename, or delete. You can keep up to 10 cars, and each car has its own numbers."],
          ["Private & works offline", "Everything is saved right on your phone. You do not need an account or internet to log expenses."]
        ]},
        ar: { h: "البداية وإضافة عربياتك", items: [
          ["اختار أو ضيف عربية", "من خانة Car فوق تقدر تبدّل بين عربياتك أو تضيف عربية جديدة أو تغيّر اسمها. تقدر تحفظ لحد 10 عربيات، وكل عربية لها حساباتها لوحدها."],
          ["آمن ويشتغل من غير نت", "كل بياناتك محفوظة على تليفونك بس. مش محتاج حساب ولا إنترنت علشان تسجّل مصاريفك."]
        ]}
      },
      {
        en: { h: "Balance & Oil Change", items: [
          ["How your balance works", "Your balance is the money you added minus your everyday driving costs (like gas, oil, wash, tires, and tickets). Fixed bills like insurance and registration are counted in reports but do not lower your balance."],
          ["Set your oil change once", "Open Maintenance & DMV and type how often you change your oil (default: 5,000 miles or 6 months). Next time you add an Oil change with your mileage and date, the app reminds you when it gets close or overdue."]
        ]},
        ar: { h: "الرصيد وتغيير الزيت", items: [
          ["رصيدك بيتحسب إزاي", "رصيدك = الفلوس اللي حطيتها ناقص المصاريف اليومية (بنزين، زيت، غسيل، كاوتش، مخالفات). المصاريف الثابتة زي التأمين والترخيص بتظهر في التقارير ومبتتخصمش من رصيدك."],
          ["حدد موعد الزيت مرة واحدة", "افتح Maintenance & DMV واكتب بتغيّر الزيت كل كام ميل أو كام شهر (الافتراضي 5,000 ميل أو 6 شهور). لما تسجّل Oil change بالعداد والتاريخ، التطبيق هينبهك لو قرب الميعاد أو عدّى."]
        ]}
      },
      {
        en: { h: "Tires & DMV Renewal", items: [
          ["Track Front & Rear tires", "When you add a Tires expense, type your mileage and pick All 4, Front, or Rear. Pick your car type (Sedan, Hybrid/EV, SUV, Delivery, or Custom) for a starting estimate. You can change the miles or years anytime to match what your tire shop wrote."],
          ["DMV renewal reminder (90 days)", "When you log Registration, type your real expiration date from your DMV notice. The app shows OK (more than 90 days left), Window open (90 days or less), Due soon (30 days or less), or Overdue. After you pay, tap Renewed (+1 yr) to move it to next year."]
        ]},
        ar: { h: "الكاوتش وتجديد الـ DMV", items: [
          ["متابعة الكاوتش قدام وورا", "لما تسجّل Tires، اكتب قراءة العداد واختار الأربعة (All 4) أو القدّامي (Front) أو الورّاني (Rear). اختار نوع عربيتك علشان يديك رقم تقريبي كبداية، وتقدر دايماً تعدّل الرقم حسب ضمان الكاوتش أو كلام الميكانيكي."],
          ["تذكير تجديد الـ DMV (قبلها بـ 90 يوم)", "لما تسجّل Registration، اكتب تاريخ الانتهاء المكتوب على ورقة الـ DMV. التطبيق هيقولك الوضع بالظبط: لسه بدري، أو فاضل 90 يوم (النافذة اتفتحت)، أو قرب (30 يوم)، أو متأخر. وبعد ما تدفع دوس Renewed (+1 yr) علشان يحسب السنة الجاية لوحده."]
        ]}
      },
      {
        en: { h: "Adding Expenses & Arabic Notes", items: [
          ["Simple 3-step entry", "Tap − Withdraw, type the amount, and pick a category. For Gas or Oil change, add your odometer reading (and gallons for Gas) so the app can figure out your MPG and price per gallon. Tap Add to save."],
          ["Write notes in Arabic or English", "If you type a note in Arabic or Egyptian Arabic, the app turns it into simple US English automatically when you download PDF or Excel reports."]
        ]},
        ar: { h: "تسجيل المصاريف والملاحظات بالعربي", items: [
          ["3 خطوات سهلة", "دوس − Withdraw، اكتب المبلغ، واختار النوع. في البنزين أو الزيت ضيف رقم العداد (والجالونات للبنزين) علشان التطبيق يحسبلك استهلاك البنزين وسعر الجالون لوحده. بعدين دوس Add."],
          ["اكتب ملاحظاتك بالعربي براحتك", "لو كتبت أي وصف أو ملاحظة بالعربي أو المصري، التطبيق بيحوّلها لإنجليزي أمريكي واضح تلقائياً لما تطلّع تقارير PDF أو Excel."]
        ]}
      },
      {
        en: { h: "Reports & Tax Savings Comparison", items: [
          ["Monthly & Yearly reports", "Open Reports & Settings and choose Monthly or Yearly. Tap Operating, Fixed, or Total to see what you spent. The ring chart resizes the number inside so big totals stay easy to read."],
          ["Mileage vs Actual Expenses (Taxes)", "The tax box compares two ways to estimate your deduction: miles driven times the IRS rate (you can edit the rate for any year) vs your actual car expenses. Parking and traffic tickets are left out of this tax number automatically, but still stay in your real spending totals. Always double-check with your tax preparer."]
        ]},
        ar: { h: "التقارير ومقارنة الضرايب", items: [
          ["تقارير شهرية وسنوية", "افتح Reports & Settings واختار Monthly أو Yearly، وبعدين اختار Operating أو Fixed أو Total. الدايرة بتكبّر وتصغّر الرقم جواها لوحدها علشان المبالغ الكبيرة تفضل واضحة ومرتبة."],
          ["أنهي أوفر في الضرايب؟", "مربع الضرايب بيقارنلك بين طريقتين: عدد الأميال × سعر الـ IRS (تقدر تعدّله لأي سنة)، وبين مصاريف عربيتك الفعلية. مخالفات الـ Ticket بتتخصم لوحدها من حسبة الضرايب بس بتفضل ظاهرة في مصروفك الحقيقي. ده رقم تقريبي — راجعه دايماً مع محاسبك."]
        ]}
      },
      {
        en: { h: "Saving Reports & Backups", items: [
          ["Download your reports", "Tap PDF, Excel, or Image to save a report for the month or year you are looking at. Yearly view also has a 3-page PDF with Operating, Fixed, and Total on separate pages."],
          ["Back up your data often", "Open Log and tap Backup all cars, then paste the text into your Notes app. If you ever get a new phone, paste it back under Restore. You can always see your current version at the top and recent changes under What's new."]
        ]},
        ar: { h: "حفظ التقارير والنسخ الاحتياطي", items: [
          ["نزّل تقاريرك", "دوس PDF أو Excel أو Image علشان تحفظ تقرير الشهر أو السنة اللي فاتحها. وفي العرض السنوي تقدر تنزّل PDF من 3 صفحات منفصلة لكل نوع مصروف."],
          ["خد نسخة احتياطية كل فترة", "افتح Log ودوس Backup all cars واحفظ النص في تطبيق Notes عندك. لو غيّرت تليفونك، الصق النص تاني من Restore. رقم النسخة ظاهر فوق في العنوان، وكل التحديثات الجديدة موجودة في What's new."]
        ]}
      }
      ,{
        en: { h: "Full Tank, Income & Recurring", items: [
          ["Filled the tank full", "Untick it when you did not fill up completely. Those gallons are added to your next full fill, so MPG stays right."],
          ["Income and business use", "Open the box under Reports. Income does not change your balance; it shows net profit and net per mile. Business use % shows the work share of your costs."],
          ["Recurring expenses", "Save the amount, how often and the next date. When it is due, tap Record. Nothing is added by itself."]
        ]},
        ar: { h: "التانك الكامل والدخل والمصاريف المتكررة", items: [
          ["فوّلت التانك كامل؟", "شيل العلامة لو مملتش التانك للآخر، والجالونات هتتحسب مع التفويلة الكاملة اللي بعدها."],
          ["الدخل ونسبة الشغل", "افتح المربع اللي تحت Reports. الدخل مبيغيرش رصيدك، وبيوريك صافي الربح وصافي الميل. ونسبة الشغل بتوريك نصيب الشغل من المصاريف."],
          ["المصاريف المتكررة", "سجل المبلغ وكل قد إيه والميعاد الجاي. ولما ييجي ميعاده دوس Record. مفيش حاجة بتتضاف لوحدها."]
        ]}
      }
    ]
  };

  function getVer() { return (typeof APP_VERSION === "string" ? APP_VERSION : "v18"); }
  function getDate() { return (typeof APP_DATE === "string" ? APP_DATE : ""); }
  function getLog() { return (typeof CHANGELOG !== "undefined" && Array.isArray(CHANGELOG)) ? CHANGELOG : []; }

  /* Generates a print-ready, magazine-clean HTML guide (native Arabic RTL shaping, zero font bloat) */
  function buildGuidePdfHtml(lang) {
    var L = lang === "ar" ? "ar" : "en";
    var dir = L === "ar" ? "rtl" : "ltr";
    var m = GUIDE_DATA.meta[L];
    var ver = getVer(), dt = getDate(), cl = getLog();

    var iconsHtml = GUIDE_DATA.icons.map(function (ic) {
      return '<div class="ic-card"><div class="ic-sym">' + esc(ic.sym) + '</div><div><b>' + esc(ic[L][0]) + '</b><p>' + esc(ic[L][1]) + '</p></div></div>';
    }).join("");

    var secHtml = GUIDE_DATA.sections.map(function (s, idx) {
      var d = s[L];
      var items = d.items.map(function (it) {
        return '<div class="item"><h3>' + esc(it[0]) + '</h3><p>' + esc(it[1]) + '</p></div>';
      }).join("");
      return '<section class="sec"><div class="sec-h"><span class="sec-n">' + (idx + 1) + '</span><h2>' + esc(d.h) + '</h2></div><div class="grid">' + items + '</div></section>';
    }).join("");

    var clRows = (L === "ar" ? cl.filter(function (c) { return c.ar; }) : cl).map(function (c) {
      return '<tr><td class="vcell">' + esc(c.v) + '</td><td class="dcell">' + esc(c.d) + '</td><td>' + (L === "ar" ? c.ar : c.items).map(function (x) { return '• ' + esc(x); }).join('<br>') + '</td></tr>';
    }).join("");

    return '<!DOCTYPE html><html lang="' + L + '" dir="' + dir + '"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(m.title) + ' — ' + esc(ver) + '</title>' +
      '<style>' +
      '@page{size:letter;margin:13mm}' +
      '*{box-sizing:border-box}' +
      'body{margin:0;background:#f1f5f9;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Tahoma,Arial,sans-serif;line-height:1.55}' +
      '.bar{position:sticky;top:0;z-index:10;background:#1e1b4b;color:#fff;padding:10px 16px;display:flex;justify-content:center;align-items:center;gap:10px;box-shadow:0 4px 12px rgba(0,0,0,.2)}' +
      '.bar button{border:0;border-radius:999px;padding:8px 18px;font-weight:700;font-size:13.5px;cursor:pointer;font-family:inherit}' +
      '.bar .pr{background:linear-gradient(135deg,#e0708c,#b4234f);color:#fff}' +
      '.bar .cl{background:rgba(255,255,255,.16);color:#fff}' +
      '.page{max-width:800px;margin:18px auto;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 12px 34px rgba(15,23,42,.12)}' +
      '.hero{background:linear-gradient(135deg,#4c0519 0%,#9f1239 70%,#b4234f 100%);color:#fff;padding:28px 30px;position:relative}' +
      '.badge{display:inline-block;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);padding:4px 12px;border-radius:999px;font-size:11.5px;font-weight:700;letter-spacing:.04em;margin-bottom:10px}' +
      '.hero h1{margin:0 0 6px;font-size:26px;line-height:1.2}' +
      '.hero p{margin:0;color:rgba(255,255,255,.88);font-size:14px}' +
      '.content{padding:22px 28px 26px}' +
      '.sec{margin-bottom:20px;break-inside:avoid}' +
      '.sec-h{display:flex;align-items:center;gap:10px;border-bottom:2px solid #f1f5f9;padding-bottom:6px;margin-bottom:10px}' +
      '.sec-n{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:8px;background:#9f1239;color:#fff;font-weight:700;font-size:12.5px;flex-shrink:0}' +
      '.sec-h h2{margin:0;font-size:16.5px;color:#4c0519}' +
      '.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
      '@media(max-width:600px){.grid,.ic-grid{grid-template-columns:1fr!important}}' +
      '.item{background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:11px 13px;break-inside:avoid}' +
      '.item h3{margin:0 0 4px;font-size:13.5px;color:#0f172a}' +
      '.item p{margin:0;font-size:12.5px;color:#334155}' +
      '.ic-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}' +
      '.ic-card{display:flex;gap:8px;align-items:flex-start;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:9px;break-inside:avoid}' +
      '.ic-sym{min-width:30px;padding:0 4px;white-space:nowrap;height:30px;border-radius:8px;background:#4c0519;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex-shrink:0}' +
      '.ic-card b{display:block;font-size:12px;color:#0f172a}' +
      '.ic-card p{margin:2px 0 0;font-size:11px;color:#475569;line-height:1.35}' +
      'table{width:100%;border-collapse:collapse;font-size:12px;margin-top:6px}' +
      'th,td{border:1px solid #e2e8f0;padding:7px 9px;text-align:start;vertical-align:top}' +
      'th{background:#f8fafc;color:#4c0519;font-weight:700}' +
      '.vcell{font-weight:700;color:#9f1239;white-space:nowrap}' +
      '.dcell{color:#64748b;white-space:nowrap}' +
      '.foot{text-align:center;font-size:11px;color:#64748b;padding:12px 20px 18px;border-top:1px solid #e2e8f0;background:#f8fafc}' +
      '@media print{body{background:#fff}.bar{display:none!important}.page{margin:0;box-shadow:none;border-radius:0;max-width:none}}' +
      '</style></head><body>' +
      '<div class="bar"><button type="button" class="pr" onclick="window.print()">' + esc(m.printBtn) + '</button><button type="button" class="cl" onclick="window.close()">' + esc(m.closeBtn) + '</button></div>' +
      '<div class="page">' +
      '<div class="hero"><div class="badge">' + esc(ver) + (dt ? ' · ' + esc(dt) : '') + '</div><h1>' + esc(m.title) + '</h1><p>' + esc(m.subtitle) + '</p></div>' +
      '<div class="content">' +
      '<section class="sec"><div class="sec-h"><span class="sec-n">★</span><h2>' + esc(m.iconsTitle) + '</h2></div><div class="ic-grid">' + iconsHtml + '</div></section>' +
      secHtml +
      '<section class="sec"><div class="sec-h"><span class="sec-n">↺</span><h2>' + esc(m.changelogTitle) + '</h2></div><table><thead><tr>' + (L === "ar" ? '<th>الإصدار</th><th>التاريخ</th><th>الجديد</th>' : '<th>Version</th><th>Date</th><th>Highlights</th>') + '</tr></thead><tbody>' + clRows + '</tbody></table></section>' +
      '</div><div class="foot">' + esc(m.footer) + ' (' + esc(ver) + ')</div></div></body></html>';
  }

  function openGuidePdf(lang) {
    var html = buildGuidePdfHtml(lang);
    var fname = "Vehicle_Expenses_Guide_" + (lang === "ar" ? "AR" : "EN") + "_" + getVer() + ".html";
    try {
      var w = window.open("", "_blank");
      if (w && w.document) {
        w.document.open();
        w.document.write(html);
        w.document.close();
        /* the page's security policy blocks inline onclick in this window, so wire the buttons from here */
        var pr = w.document.querySelector(".bar .pr"), cb = w.document.querySelector(".bar .cl");
        if (pr) pr.onclick = function () { w.print(); };
        if (cb) cb.onclick = function () { w.close(); };
        return true;
      }
    } catch (e) { }
    // Safe fallback if popups are blocked (iPhone / Safari / sandboxed Canvas)
    try {
      var blob = new Blob([html], { type: "text/html;charset=utf-8" });
      var u = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = u; a.download = fname; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 5000);
      tell("Guide downloaded! Open it and tap Print → Save as PDF.", true);
      return true;
    } catch (e2) { tell("Could not open printable guide."); return false; }
  }

  /* ---- in-app How to use modal (rendered from the same GUIDE_DATA) ---- */
  function box(cls, h) { return '<div class="' + cls + '">' + h + '</div>'; }
  var guideLang = "en";

  function renderHowModal() {
    var el = $("how"), L = guideLang, dir = L === "ar" ? "rtl" : "ltr";
    var nav = "", body = "";
    GUIDE_DATA.sections.forEach(function (s, i) {
      var d = s[L];
      nav += '<button type="button" data-s="' + i + '">' + esc(d.h) + '</button>';
      body += '<h3 id="hs' + i + '">' + esc(d.h) + '</h3>' + d.items.map(function (it) {
        return box("hw", '<h4>' + esc(it[0]) + '</h4><p>' + esc(it[1]) + '</p>');
      }).join("");
    });
    var topBar = box("hnav",
      '<div style="display:flex;gap:8px;align-items:center">' +
      '<button type="button" class="go" data-x style="flex:1">✕ ' + (L === "ar" ? "إغلاق الدليل" : "Close guide") + '</button>' +
      '</div>' +
      '<div class="hactions">' +
      '<button type="button" class="lnk' + (L === "en" ? " on" : "") + '" data-lang="en">EN</button>' +
      '<button type="button" class="lnk' + (L === "ar" ? " on" : "") + '" data-lang="ar">عربي</button>' +
      '<button type="button" class="lnk" data-pdf="en">PDF (English)</button>' +
      '<button type="button" class="lnk" data-pdf="ar">PDF (العربية)</button>' +
      '</div>' +
      box("hchips", nav)
    );
    var clHtml = '<h3 id="hs_cl">' + esc(GUIDE_DATA.meta[L].changelogTitle) + ' (' + esc(getVer()) + ')</h3>' +
      getLog().map(function (c) {
        var list = L === "ar" ? c.ar : c.items; if (!list) return "";
        return box("hw", '<h4>' + esc(c.v) + ' · ' + esc(c.d) + '</h4><p>' + list.map(esc).join('<br>• ') + '</p>');
      }).join("");
    el.innerHTML = '<div dir="' + dir + '">' + topBar + body + clHtml + '</div>';
  }

  $("howbtn").onclick = function () {
    renderHowModal();
    var el = $("how");
    el.onclick = function (ev) {
      var n = ev.target.closest("[data-s]");
      if (n) { var t = $("hs" + n.getAttribute("data-s")); if (t) t.scrollIntoView({ behavior: "smooth" }); return; }
      var lg = ev.target.closest("[data-lang]");
      if (lg) { guideLang = lg.getAttribute("data-lang"); renderHowModal(); return; }
      var pf = ev.target.closest("[data-pdf]");
      if (pf) { openGuidePdf(pf.getAttribute("data-pdf")); return; }
      if (ev.target.closest("[data-x]")) { el.style.display = "none"; document.body.style.overflow = ""; }
    };
    el.style.display = "block"; el.scrollTop = 0; document.body.style.overflow = "hidden";
  };

  window.GUIDE_DATA = GUIDE_DATA;
  window.buildGuidePdfHtml = buildGuidePdfHtml;
  window.openGuidePdf = openGuidePdf;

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
