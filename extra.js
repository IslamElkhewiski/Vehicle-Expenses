/* MAINTAINER_GUIDE (Human & AI Handoff Contract)
 * 1) Single source of truth: Whenever you add, change, or remove ANY feature, button,
 *    category, report tab, or PDF/Excel export column, you MUST update GUIDE_DATA in
 *    extra.js in BOTH English (en) and simple Egyptian Arabic (ar) using the same warm,
 *    everyday driver style (no developer jargon; short steps; [icon] -> 1 short sentence).
 *    In-app "How to use" and both EN/AR Guide PDFs auto-render from GUIDE_DATA.
 * 2) Version bump rule: Always bump APP_VERSION, APP_DATE, CHANGELOG (app.js),
 *    #appver/#clver (index.html), and VERSION (sw.js) together.
 * 3) Core guardrails: Preserve vehicle_expenses_v2 compatibility, integer-cent math,
 *    Ticket excluded from Tax Comparison ONLY (kept in spending totals), and
 *    donutCenterText / fitPdfFont overflow guards. See RELEASE_CHECKLIST.md.
 */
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
      var files = ["./", "index.html", "style.css", "guard.js", "app.js", "extra.js", "health.js", "fold.js", "plus.js", "features.js", "irs-rates.json", "sw.js", "manifest.webmanifest"];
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
        subtitle: "Simple guide to track your gas, upkeep, DMV renewal, and tax savings",
        printBtn: "Save as PDF / Print",
        closeBtn: "Close",
        changelogTitle: "What's New",
        iconsTitle: "What Each Button Does",
        footer: "Vehicle Expenses · Designed & developed by Black Stone"
      },
      ar: {
        title: "دليل مصروفات العربية",
        subtitle: "شرح بسيط لمتابعة البنزين، الصيانة، تجديد الـ DMV، ومقارنة الضرايب",
        printBtn: "حفظ كـ PDF / طباعة",
        closeBtn: "إغلاق",
        changelogTitle: "إيه الجديد في التطبيق",
        iconsTitle: "كل زرار بيعمل إيه",
        footer: "مصروفات العربية · تصميم وتطوير Black Stone"
      }
    },
    icons: [{"sym": "refresh", "en": ["Refresh", "Top button. Downloads the newest version and shows when it was last updated. Your records stay."], "ar": ["تحديث", "الزرار اللي فوق. بينزل آخر نسخة ويوريك ميعاد آخر تحديث. قيودك مبتتمسحش."]}, {"sym": "help", "en": ["How to use", "Opens this guide. Choose EN or Arabic, and save either one as PDF."], "ar": ["إزاي تستخدمه", "بيفتح الدليل. اختار عربي أو EN، وتقدر تحفظ أي واحد PDF."]}, {"sym": "show", "en": ["Show / Hide", "Opens or closes a box. The app remembers your choice."], "ar": ["Show / Hide", "بيفتح المربع أو يقفله، والتطبيق بيفتكر اختيارك."]}, {"sym": "car", "en": ["Car", "Pick the car, add a new one, rename or delete it. Each car has its own numbers."], "ar": ["العربية", "اختار العربية أو ضيف واحدة أو غير اسمها أو امسحها. كل عربية بحساباتها."]}, {"sym": "minus", "en": ["Withdraw", "Money you spent: gas, oil, wash, tires, ticket, insurance and so on."], "ar": ["سحب (مصروف)", "الفلوس اللي صرفتها: بنزين، زيت، غسيل، كاوتش، مخالفة، تأمين."]}, {"sym": "plus", "en": ["Deposit", "Money you put into the car balance. It is not income."], "ar": ["إيداع", "فلوس بتحطها في رصيد العربية. ودي مش دخل."]}, {"sym": "money", "en": ["Car income", "What the car earned, for example once a week. Shows income, expenses and profit."], "ar": ["دخل العربية", "اللي العربية كسبته، مثلا كل أسبوع. بيوريك الدخل والمصاريف والربح."]}, {"sym": "oil", "en": ["Oil change", "Miles left until your next oil change. Choose every how many miles, for example 5,000."], "ar": ["تغيير الزيت", "فاضل كام ميل على تغيير الزيت. اختار كل كام ميل، مثلا 5000."]}, {"sym": "card", "en": ["Last service", "Date, cost and miles since your last oil change, tires and car wash. Also your DMV date."], "ar": ["آخر صيانة", "تاريخ وتكلفة وأميال من آخر تغيير زيت وكاوتش وغسيل، ومعاها ميعاد الـ DMV."]}, {"sym": "chart", "en": ["Reports", "Monthly or Yearly. Choose Operating, Fixed or Total. Arrows change the period."], "ar": ["التقارير", "شهري أو سنوي. اختار Operating أو Fixed أو Total، والأسهم بتغير الفترة."]}, {"sym": "file", "en": ["Download PDF", "Report of the chosen period. All-time PDF covers everything."], "ar": ["تنزيل PDF", "تقرير الفترة المختارة. وAll-time PDF فيه كل المدة."]}, {"sym": "grid", "en": ["Excel", "The same report as a spreadsheet file."], "ar": ["Excel", "نفس التقرير في ملف جداول."]}, {"sym": "image", "en": ["Image", "Saves a picture summary of the report."], "ar": ["صورة", "بيحفظ ملخص التقرير كصورة."]}, {"sym": "edit", "en": ["Edit", "The pencil in Records. Change amount, date, category, miles or note."], "ar": ["تعديل", "القلم في Records. غير المبلغ أو التاريخ أو النوع أو العداد أو الملاحظة."]}, {"sym": "x", "en": ["Delete", "Removes one line after you tap Yes."], "ar": ["حذف", "بيمسح سطر واحد بعد ما تدوس Yes."]}, {"sym": "log", "en": ["Log", "History of everything you did, with backup buttons."], "ar": ["السجل", "تاريخ كل اللي عملته، وفيه زراير النسخ الاحتياطي."]}, {"sym": "save", "en": ["Backup", "Backup to Notes saves this car. Backup all cars saves every car. Paste the text into Notes."], "ar": ["نسخة احتياطية", "Backup to Notes للعربية دي، وBackup all cars لكل العربيات. الصق النص في Notes."]}, {"sym": "restore", "en": ["Restore", "Paste a backup and tap Restore now. It replaces the current data."], "ar": ["استرجاع", "الصق النسخة ودوس Restore now. وخلي بالك إنها بتستبدل الحالي."]}],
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
          ["Oil change counter", "Choose every how many miles (default 5,000). Add an Oil change with the odometer. The app counts the miles left from your newest reading."]
        ]},
        ar: { h: "الرصيد وتغيير الزيت", items: [
          ["رصيدك بيتحسب إزاي", "رصيدك = الفلوس اللي حطيتها ناقص المصاريف اليومية (بنزين، زيت، غسيل، كاوتش، مخالفات). المصاريف الثابتة زي التأمين والترخيص بتظهر في التقارير ومبتتخصمش من رصيدك."],
          ["عداد تغيير الزيت", "اختار كل كام ميل (الافتراضي 5000). سجل Oil change بقراءة العداد، والتطبيق هيحسب الباقي من آخر قراءة عندك."]
        ]}
      },
      {
        en: { h: "Last Service & DMV", items: [
          ["Last service", "Nothing to set. It reads your records and shows when you last did oil, tires and car wash, what it cost, and miles since."],
          ["DMV date", "Pick the expiration date once. The app shows the days left."]
        ]},
        ar: { h: "آخر صيانة والـ DMV", items: [
          ["آخر صيانة", "مفيش حاجة تظبطها. بيقرا قيودك ويوريك آخر مرة غيرت زيت أو كاوتش أو غسلت، دفعت كام، ومشيت كام ميل من ساعتها."],
          ["ميعاد الـ DMV", "اختار تاريخ الانتهاء مرة واحدة، والتطبيق يوريك فاضل كام يوم."]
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
        en: { h: "Full Tank & Car Income", items: [
          ["Filled the tank full", "Untick it only when you did not fill up completely. Those gallons count with your next full fill."],
          ["Car income", "Add what the car earned, for example once a week. It does not change your balance."]
        ]},
        ar: { h: "التانك الكامل ودخل العربية", items: [
          ["فوّلت التانك كامل؟", "شيل العلامة بس لو مملتش التانك. الجالونات دي هتتحسب مع التفويلة الكاملة اللي بعدها."],
          ["دخل العربية", "سجل اللي العربية كسبته، مثلا مرة كل أسبوع. ومبيغيرش رصيدك."]
        ]}
      }
    ]
  };

  [[0, "Your cars, step by step", "1. Tap Show on the Car box.\n2. Choose a car from the list, or tap + Add car and type its name.\n3. Rename changes the name only.\n4. Delete car removes that car and its records. Back up first.", "العربيات خطوة بخطوة", "1. دوس Show على مربع Car.\n2. اختار العربية من القايمة، أو دوس + Add car واكتب اسمها.\n3. Rename بيغير الاسم بس.\n4. Delete car بيمسح العربية وكل قيودها، فخد نسخة احتياطية الأول."], [1, "Balance example", "You deposit $500. You buy gas for $60 and pay insurance $150.\nBalance = 500 − 60 = $440.\nThe $150 is fixed, so it shows in reports only.", "مثال على الرصيد", "أودعت $500، وحطيت بنزين بـ $60، ودفعت تأمين $150.\nالرصيد = 500 − 60 = $440.\nالـ $150 مصروف ثابت، فبيظهر في التقارير بس."], [1, "Oil change status", "On track: you still have miles.\nDue soon: 10% of your miles left (at least 300).\nOverdue: you passed the miles.", "حالات تغيير الزيت", "On track: لسه فيه أميال.\nDue soon: فاضل 10% من المسافة (300 ميل على الأقل).\nOverdue: عديت المسافة."], [3, "Add an expense", "1. Open Add entry.\n2. Choose − Withdraw.\n3. Type the amount and pick the category.\n4. For Gas type the odometer and gallons.\n5. Check the date, then tap Add.\nTo fix a mistake, open Records and tap the pencil.", "تسجيل مصروف", "1. افتح Add entry.\n2. اختار − Withdraw.\n3. اكتب المبلغ واختار النوع.\n4. في البنزين اكتب العداد والجالونات.\n5. راجع التاريخ ودوس Add.\nلو غلطت، افتح Records ودوس على القلم."], [4, "Reading the report", "Operating: daily driving costs. Fixed: registration, insurance, smog. Total: both.\nMiles come from your odometer readings, so you need at least two.\nCost per mile = spending ÷ miles.\nMPG = miles ÷ gallons.", "إزاي تقرا التقرير", "Operating: مصاريف السواقة اليومية. Fixed: الترخيص والتأمين والسموج. Total: الاتنين.\nالأميال بتتحسب من قراءات العداد، فلازم قرايتين على الأقل.\nتكلفة الميل = المصاريف ÷ الأميال.\nMPG = الأميال ÷ الجالونات."], [5, "Restore your data", "1. Open Records, then Log.\n2. Tap Restore and Yes.\n3. Paste your backup text.\n4. Tap Restore now. It replaces the current data.\nRecover auto-backup brings back an older copy saved on this device.\nClear log deletes the history lines only, not your records.", "استرجاع البيانات", "1. افتح Records وبعدين Log.\n2. دوس Restore ثم Yes.\n3. الصق نص النسخة الاحتياطية.\n4. دوس Restore now، وخلي بالك إنه بيستبدل البيانات الحالية.\nRecover auto-backup بيرجع نسخة أقدم محفوظة على الجهاز.\nClear log بيمسح سطور السجل بس، مش قيودك."], [6, "Full tank example", "Always type the gallons. Untick Filled the tank full only when you did not fill up.\nFull fill, drive 300 miles, add 4 gallons (not full), drive 150 miles, fill full with 11 gallons.\nMPG = 450 ÷ 15 = 30.", "مثال التانك الكامل", "اكتب الجالونات في كل مرة. شيل علامة Filled the tank full بس لو مملتش التانك.\nفوّلت، ومشيت 300 ميل، وحطيت 4 جالون (مش فل)، ومشيت 150 ميل، وفوّلت بـ 11 جالون.\nMPG = 450 ÷ 15 = 30."], [6, "Income, step by step", "Income is only the money the car earns. Never type fuel or repairs here.\n1. Open Car income.\n2. Type the amount and date, tap Add income.\nProfit = income − all expenses of the month (or year) chosen in Reports.\nExample: income $800, expenses $250, profit $550.", "الدخل خطوة بخطوة", "الدخل هو الفلوس اللي العربية بتجيبها بس. متكتبش هنا بنزين ولا تصليح.\n1. افتح Car income.\n2. اكتب المبلغ والتاريخ ودوس Add income.\nProfit = الدخل − كل مصاريف الشهر (أو السنة) المختار في Reports.\nمثال: دخل $800 ومصاريف $250، يبقى الربح $550."]].forEach(function (m) { var s = GUIDE_DATA.sections[m[0]]; s.en.items.push([m[1], m[2]]); s.ar.items.push([m[3], m[4]]); });


  /* v26 detailed plain-language guide additions (single source for in-app How to use & EN/AR PDF) */
  GUIDE_DATA.sections.push(
    {
      en: {
        h: "IRS Standard Mileage Rate & Taxes (Simple Guide)",
        items: [
          ["What is the IRS Standard Mileage Rate?", "Every year, the IRS publishes one simple dollar amount per business mile you drive (for example, $0.70 per mile in 2025). It covers gas, oil, tires, repairs, insurance, and car wear all in one number so you do not have to add every receipt."],
          ["Standard Mileage vs Actual Expenses", "When you file taxes for work driving, you usually pick ONE of two methods — whichever gives you the bigger deduction:\n• Standard Mileage: miles driven × the IRS rate.\n• Actual Expenses: what you actually spent on gas, oil, repairs, tires, insurance, and registration.\nTickets and traffic fines are never deductible, so the app leaves Ticket entries out of Actual Expenses in the Tax comparison (while still keeping them in your normal spending totals)."],
          ["Mid-year rate changes (like 2026)", "Sometimes the IRS changes the rate in the middle of the year. In 2026, it is $0.725/mi from Jan 1 to Jun 30, and $0.760/mi from Jul 1 to Dec 31. The app automatically uses both rates for 2026 unless you type your own custom number."],
          ["California business-use %", "If you use your car for both work and personal trips, only the work part counts for taxes. For example, if 70% of your miles are for work, multiply the final tax comparison number by 70% (0.70). Ask your tax preparer for the exact share."],
          ["How to check or update the IRS rate", "Inside the Tax comparison box, tap Open IRS.gov to view the latest official rate on IRS.gov in one tap. If you prefer your own number, type it directly into the IRS $/mi box. Tap Check rate if you keep a local irs-rates.json file beside the app."]
        ]
      },
      ar: {
        h: "سعر الميل الرسمي من IRS والضرايب (بأبسط طريقة)",
        items: [
          ["يعني إيه سعر الميل الرسمي (IRS Standard Mileage Rate)؟", "كل سنة، مصلحة الضرايب الأمريكية (IRS) بتعلن رقم واحد بسيط لكل ميل شغل تسوقه (مثلاً 0.70 دولار للميل في 2025). الرقم ده بيغطي البنزين والزيت والكاوتش والتصليح والتأمين واستهلاك العربية كلهم مع بعض بدل ما تحسب كل فاتورة لوحدها."],
          ["الفرق بين Standard Mileage وActual Expenses", "لما تعمل ضرايب الشغل، بتختار طريقة واحدة من اتنين — الأكبر ليك:\n• Standard Mileage: عدد أميال الشغل × سعر الـ IRS.\n• Actual Expenses: اللي صرفته فعليًا على البنزين والزيت والصيانة والكاوتش والتأمين والترخيص.\nمخالفات المرور (Ticket) مبتتخصمش من الضرايب أبدًا، عشان كده التطبيق بيشيلها تلقائي من مقارنة الضرايب بس (لكنها بتفضل ظاهرة في إجمالي مصاريفك العادي)."],
          ["لما السعر يتغير في نص السنة (زي 2026)", "أحيانًا الـ IRS بتغير السعر في نص السنة. في 2026 السعر 0.725$ للميل من يناير لآخر يونيو، و0.760$ للميل من يوليو لآخر ديسمبر. التطبيق بيحسب الاتنين تلقائي لوحده إلا لو كتبت رقمك الخاص بإيدك."],
          ["نسبة شغل العربية (California business-use %)", "لو بتستخدم عربيتك للشغل وللشخصي مع بعض، جزء الشغل بس هو اللي بيتحسب في الضرايب. مثلاً لو 70% من أميالك للشغل، اضرب رقم الضرايب في 70% (0.70). راجع النسبة مع المحاسب بتاعك."],
          ["إزاي تتأكد من السعر أو تعدله بإيدك", "جوه مربع مقارنة الضرايب، دوس Open IRS.gov عشان تفتح الصفحة الرسمية وتشوف آخر سعر منشور في ضغطة واحدة. ولو عايز تحط رقم تاني، اكتبه مباشرة جوه خانة IRS $/mi. وزرار Check rate بيفحص لو عندك ملف irs-rates.json محلي جنب التطبيق."]
        ]
      }
    },
    {
      en: {
        h: "Other Mileage, Maintenance Flag & 3 Yearly Reports",
        items: [
          ["Other category: mileage toggle", "When you pick Other under Withdraw, you can turn on Track mileage (has odometer)? if you want to save your odometer reading for that expense. Leave it off for items that do not need mileage."],
          ["Count as Maintenance? flag", "On Other or Repair entries, tick Count as Maintenance? for upkeep items like a broken headlight bulb or wiper blades. Car washes can stay separate unless you choose to mark them. Flagged entries show a neat orange Maintenance tag in Records."],
          ["The 3 Yearly Report tabs", "Open Reports & Settings, switch to Yearly, and pick one of 3 clear tabs:\n1. Expenses: Operating vs Fixed vs Total, monthly wave chart, and category breakdown.\n2. Tax: Standard Mileage vs Actual Expenses (Tickets excluded), active rate, IRS.gov link, and winning method.\n3. Income vs Expenses: Total Income, Total Expenses, Net Profit (Income − Expenses), and Expense % of Income."],
          ["Collapsible sections", "Only your main Vehicle Balance card stays open all the time so the screen stays clean and easy to scan. Tap Show / Hide on any other card (Car, Oil change, Last service, Add entry, Car income, Reports, Records, What's new) to open or close it anytime."]
        ]
      },
      ar: {
        h: "عداد Other وعلامة الصيانة والـ 3 تقارير السنوية",
        items: [
          ["خيار العداد في خانة Other", "لما تختار Other جوه Withdraw، تقدر تعلم على Track mileage (has odometer)? لو عايز تسجل قراءة العداد مع المصروف ده. سيبها فاضية لو المصروف مش محتاج عداد."],
          ["علامة Count as Maintenance?", "في Other أو Repair، تقدر تعلم على Count as Maintenance? للحاجات زي لمبة فانوس مكسورة أو مسّاحات. غسيل العربية بيفضل لوحده إلا لو أنت عايز تعلم عليه. القيد ده بيظهر جنبه علامة برتقالي خفيفة Maintenance في Records."],
          ["الـ 3 تقارير السنوية الواضحة", "افتح Reports & Settings وبدّل إلى Yearly، هتلاقي 3 تبويبات:\n1. Expenses: المصاريف اليومية والثابتة والإجمالي مع رسم بياني شهري وتفصيل الفئات.\n2. Tax: مقارنة Standard Mileage قصاد Actual Expenses (من غير Ticket) مع السعر ورابط IRS.gov.\n3. Income vs Expenses: إجمالي الدخل، إجمالي المصاريف، صافي الربح (الدخل − المصاريف)، ونسبة المصاريف من الدخل."],
          ["الأقسام اللي بتتقفل وتفتح", "مربع الرصيد الرئيسي (Balance) بس هو اللي بيفضل مفتوح دايمًا عشان الشاشة تفضل نضيفة. أي مربع تاني (Car، Oil change، Last service، Add entry، Car income، Reports، Records، What's new) تقدر تفتحه وتقفله بزرار Show / Hide."]
        ]
      }
    }
  );
  GUIDE_DATA.sections[0].en.items.push(["Quick check: why only one card stays open", "Every section except your main Balance folds away cleanly so you see your balance right away and open only what you need."]);
  GUIDE_DATA.sections[0].ar.items.push(["ليه مربع الرصيد بس هو اللي مفتوح؟", "كل المربعات التانية بتتقفل بهدوء عشان تشوف رصيدك فورًا وتفتح بس القسم اللي محتاجه."]);


  /* v28: Plain-language explanation of all 3 sections inside exported PDF & Excel reports */
  GUIDE_DATA.sections.push({
    en: {
      h: "What Is Inside Your Exported PDF & Excel Reports",
      items: [
        ["All 3 sections included automatically", "When you download a Total report as PDF or Excel, you get all 3 full sections in one file — matching the numbers on your screen:\n1. Expenses Summary: Operating, Fixed, Total, balance/deposits, categories, and [Maint] next to items you flagged as Maintenance.\n2. Tax Deduction Comparison: your active IRS rate (including 2026 split rate: $0.725/mi Jan–Jun & $0.760/mi Jul–Dec), Standard Mileage vs Actual Expenses, the excluded non-deductible Ticket amount, winning method, and exact dollar difference.\n3. Income vs Expenses: Total Income, Total Expenses, Net Profit (Income − Expenses), and Expense % of Income — plus a month-by-month breakdown on Yearly PDF and Excel reports."]
      ]
    },
    ar: {
      h: "إيه اللي جوه ملفات الـ PDF وExcel اللي بتصدّرها؟",
      items: [
        ["الـ 3 أقسام كاملة بتنزل لوحدها", "لما تنزّل تقرير Total كـ PDF أو Excel، الملف بيطلع فيه الـ 3 أقسام كاملة بنفس أرقام الشاشة بالظبط:\n1. ملخص المصاريف: Operating وFixed والإجمالي والرصيد/الإيداعات وتفصيل الفئات، وعلامة [Maint] جنب أي بند علمته كصيانة.\n2. مقارنة الضرايب: سعر الـ IRS النشط (وبيوضح سعر 2026 المقسّم: $0.725/mi يناير–يونيو و$0.760/mi يوليو–ديسمبر)، وStandard Mileage قصاد Actual Expenses، وقيمة المخالفات (Ticket) المستبعدة، والطريقة الأعلى والفرق بالدولار.\n3. الدخل قصاد المصاريف: إجمالي الدخل، إجمالي المصاريف، صافي الربح (الدخل − المصاريف)، ونسبة المصاريف من الدخل — ومعاها جدول شهري كامل في تقارير السنة (Yearly) على الـ PDF وExcel."]
      ]
    }
  });

  /* v29 */
  GUIDE_DATA.sections.push({
    en: { h: "New in this version", items: [
      ["Odometer warning", "If a reading is lower than before, or jumps more than 5,000 miles, the app asks you.\n1. No = go back and fix it.\n2. Yes = save it as typed."],
      ["Business use % (tax)", "Reports > Show > Tax box. Write how much of your driving is work (100 = all work). It applies to both tax methods."],
      ["IRS rate: Check and Auto", "Auto rate removes a rate you typed. Check rate reads the file irs-rates.json that comes with the app, not the IRS website. 2026 uses two rates automatically."],
      ["Debt (old balance)", "To carry an old debt: Withdraw > choose Debt > amount > Add. It lowers the balance, shows in reports, and is left out of the tax comparison."],
      ["Reset", "Log > Reset this car, or Reset everything. The app asks twice. A copy is kept: Log > Recover auto-backup."],
      ["Arabic translation", "Write in Arabic as you like. It is sent to Google Translate (or MyMemory) and needs internet. If some text is not translated, connect and export again."],
      ["Self-check and repair", "The app checks itself every minute. It fixes duplicate record numbers and broken odometer links, without deleting any money record."]
    ] },
    ar: { h: "الجديد في النسخة دي", items: [
      ["تنبيه العداد", "لو القراءة أقل من اللي قبلها أو زادت أكتر من 5000 ميل، التطبيق بيسألك.\n1. No = ارجع صلحها.\n2. Yes = احفظها زي ما هي."],
      ["نسبة استخدام الشغل (الضرايب)", "Reports ثم Show ثم مربع Tax. اكتب نسبة سواقتك للشغل (100 = كله شغل). بتتطبق على الطريقتين."],
      ["سعر IRS: زرار Check وزرار Auto", "Auto rate بيلغي السعر اللي كتبته بإيدك. Check rate بيقرا ملف irs-rates.json اللي مع التطبيق، مش موقع IRS. وسنة 2026 ليها سعرين بيتحسبوا لوحدهم."],
      ["الدين القديم (Debt)", "Withdraw ثم اختار Debt ثم المبلغ ثم Add. بيتخصم من الرصيد وبيظهر في التقارير، ومش بيدخل في مقارنة الضرايب."],
      ["Reset (البدء من جديد)", "من Log: زرار Reset this car للعربية دي، أو Reset everything لكل حاجة. بيسألك مرتين وبيحتفظ بنسخة ترجعها من Recover auto-backup."],
      ["ترجمة العربي", "اكتب عربي براحتك. الكلام بيتبعت لـ Google Translate (أو MyMemory) ومحتاج نت. لو حاجة ما اترجمتش، وصل النت ونزل الملف تاني."],
      ["الفحص والإصلاح الداخلي", "التطبيق بيفحص نفسه كل دقيقة، وبيصلح أرقام القيود المتكررة وربط العداد المكسور من غير ما يمسح أي قيد فلوس."]
    ] }
  });

  /* one icon set for the app, How to use and the PDF guide */
  var ICON = {"refresh": "M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5", "help": "M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h.01", "show": "M6 9l6 6 6-6", "car": "M5 11l2-5h10l2 5M4 11h16v6H4zM7 17v2M17 17v2M7 14h.01M17 14h.01", "plus": "M12 5v14M5 12h14", "minus": "M5 12h14", "edit": "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3", "x": "M6 6l12 12M18 6L6 18", "money": "M3 6h18v12H3zM12 9a3 3 0 1 0 .01 0M6 9h.01M18 15h.01", "chart": "M4 20V10M10 20V4M16 20v-7M3 20h18", "file": "M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h7", "grid": "M4 4h16v16H4zM4 10h16M10 4v16", "image": "M4 4h16v16H4zM4 17l5-5 4 4 3-3 4 4M15 8h.01", "log": "M3 12a9 9 0 1 0 3-7L3 8M3 3v5h5M12 7v5l3 2", "save": "M12 3v12M7 10l5 5 5-5M4 21h16", "restore": "M12 21V9M7 14l5-5 5 5M4 3h16", "oil": "M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z", "tire": "M12 3a9 9 0 1 0 .01 0M12 8a4 4 0 1 0 .01 0M12 3v5M12 16v5M3 12h5M16 12h5", "card": "M3 5h18v14H3zM7 10h5M7 14h9", "gas": "M5 21V4h9v17M3 21h13M7 7h5v4H7zM14 9h3v8a2 2 0 0 0 4 0V8l-3-3"};
  function gi(n) { return '<svg class="gi" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + ICON[n] + '"/></svg>'; }
  function pick(t) {
    var map = [[/debt|business/i, "money"], [/reset/i, "restore"], [/translat/i, "edit"], [/check/i, "log"], [/odometer/i, "gas"], [/tire/i, "tire"], [/oil/i, "oil"], [/DMV/i, "card"], [/tank|MPG/i, "gas"], [/income/i, "money"], [/balance/i, "money"], [/restore/i, "restore"], [/back up|backup/i, "save"], [/report|tax|mileage/i, "chart"], [/download/i, "file"], [/car/i, "car"], [/note|entry|expense/i, "edit"]];
    for (var i = 0; i < map.length; i++) if (map[i][0].test(t)) return map[i][1];
    return "help";
  }
  window.gi = gi;

  function getVer() { return (typeof APP_VERSION === "string" ? APP_VERSION : "v28"); }
  function getDate() { return (typeof APP_DATE === "string" ? APP_DATE : ""); }
  function getLog() { return (typeof CHANGELOG !== "undefined" && Array.isArray(CHANGELOG)) ? CHANGELOG : []; }

  /* Generates a print-ready, magazine-clean HTML guide (native Arabic RTL shaping, zero font bloat) */
  function buildGuidePdfHtml(lang) {
    var L = lang === "ar" ? "ar" : "en";
    var dir = L === "ar" ? "rtl" : "ltr";
    var m = GUIDE_DATA.meta[L];
    var ver = getVer(), dt = getDate(), cl = getLog();

    var iconsHtml = GUIDE_DATA.icons.map(function (ic) {
      return '<div class="ic-card"><div class="ic-sym">' + gi(ic.sym) + '</div><div><b>' + esc(ic[L][0]) + '</b><p>' + esc(ic[L][1]) + '</p></div></div>';
    }).join("");

    var secHtml = GUIDE_DATA.sections.map(function (s, idx) {
      var d = s[L];
      var items = d.items.map(function (it, k) {
        return '<div class="item"><h3>' + gi(pick(s.en.items[k][0])) + '<span>' + esc(it[0]) + '</span></h3><p>' + esc(it[1]) + '</p></div>';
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
      '.item h3{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:13.5px;color:#0f172a}' +
      '.item p{white-space:pre-line;margin:0;font-size:12.5px;color:#334155}' +
      '.ic-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}' +
      '.ic-card{display:flex;gap:8px;align-items:flex-start;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:9px;break-inside:avoid}' +
      '.ic-sym svg{display:block}.item h3 svg{flex-shrink:0;color:#9f1239}.ic-sym{width:36px;height:36px;line-height:1;padding:0;white-space:nowrap;height:30px;border-radius:8px;background:#4c0519;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;flex-shrink:0}' +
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
      body += '<h3 id="hs' + i + '">' + esc(d.h) + '</h3>' + d.items.map(function (it, k) {
        return box("hw", '<h4>' + gi(pick(s.en.items[k][0])) + '<span>' + esc(it[0]) + '</span></h4><p>' + esc(it[1]) + '</p>');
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
    el.innerHTML = '<div dir="' + dir + '">' + topBar + '<h3>' + esc(GUIDE_DATA.meta[L].iconsTitle) + '</h3>' + GUIDE_DATA.icons.map(function (ic) { return box("hw", '<h4>' + gi(ic.sym) + '<span>' + esc(ic[L][0]) + '</span></h4><p>' + esc(ic[L][1]) + '</p>'); }).join("") + body + clHtml + '</div>';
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
