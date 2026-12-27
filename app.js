(function () {
  'use strict';

  /* ---------------- data ---------------- */
  var CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'question', label: 'ጥያቄ (መነሻ)' },
    { id: 'day', label: 'ቀን (ተግባርና አሰባብ)' },
    { id: 'evening', label: 'ምሽት (ምስጋናና ንጽጽር)' }
  ];

  var HABITS = [
    { id: 'q1', cat: 'question', title: 'የ«ችግር» ቃልን ከውስጥ ማጽዳት', desc: 'ዛሬ የሚገጥመኝ ነገር የማይቀለበስ ችግር ሳይሆን የአላህ መገለጫ መድረክ መሆኑን ማስታወስ' },
    { id: 'q2', cat: 'question', title: 'የትኛው ከማል እንደሚገለጽ ማሰብ', desc: 'ድክመት ካለ አል-ቀዊይን፣ እጥረት ካለ አል-ገኒይን፣ ህመም ካለ አሽ-ሻፊን ማስታወስ' },
    { id: 'd1', cat: 'day', title: 'ድንጋጤን ሳይሆን አስባብን መከተል', desc: 'በፍርሃት ሳይሆን በተረጋጋ ልብ መስራት፣ መማር፣ መታከምና ቤተሰብን መደገፍ' },
    { id: 'd2', cat: 'day', title: 'የትንሹን አእምሮ (ነፍስ) ድምጽ መለየት', desc: 'የስግብግብነት ወይም የመለያየት ስሜት ሲመጣ መገታትና ወደ እውነታው መመለስ' },
    { id: 'e1', cat: 'evening', title: 'የቀኑን «መካነ ዙሁር» መመዝገብ', desc: 'ዛሬ የታየውን ጉድለት ወይም ፈተና በመመሪያው መሠረት በአጭሩ ማስታወስ' },
    { id: 'e2', cat: 'evening', title: 'ምስጋናና ፍጹም እርጋታ', desc: 'ሁሉም በመለኮታዊ ጥበብ ውስጥ እንዳለ አምኖ በሰላም ማረፍ' }
  ];

  var READING = [
    {
      h: 'ችግር የሚባል ነገር የለም',
      p: [
        'በቀላል አማርኛ «ችግር የሚባል ነገር የለም» ሲባል ምን ማለት ነው?',
        'ሕፃን ልጅ በሚረዳው መንገድ ለማየት የጨለማን ምሳሌ እንውሰድ። ጨለማ በራሱ የሚጨበጥ «ዕቃ» ወይም የተፈጠረ ነገር አይደለም፤ ጨለማ ማለት ብርሃን የሌለበት ባዶ ቦታ ነው። መብራት ስታበራ ጨለማው ወዴትም ሳይሄድ ይጠፋል።',
        'ልክ እንደዚሁ ችግር ብለን የምንጠራው ነገር በራሱ ራሱን የቻለ ኃይል ወይም ጠላት አይደለም፤ ይልቁንም የኛ የራሳችን ውስጣዊ ባዶነት (ነቅስ) ወይም ከሙሉው እውነት መለየታችንን የምናይበት ሁኔታ ነው።'
      ]
    },
    {
      h: '«መካነ ዙሁር» (የመገለጫ ቦታ) ማለት ምንድነው?',
      p: [
        '«መካነ ዙሁር» ማለት አንድ የተደበቀ ውበት፣ ኃይል ወይም ባህሪ በግልጽ የሚታይበት መድረክ ማለት ነው።',
        'አንድ ሰዓሊ ድንቅ ሥራውን ለማሳየት ነጭ ሸራ (ካንቫስ) ያስፈልገዋል። ነጭው ሸራ ባዶ ባይሆን ኖሮ ቀለሙ አይታይም ነበር። የሰው ልጅ ድክመት፣ ጉድለትና ባዶነትም የአላህ ፍጹምነት (ከማል) እና ባህሪያት የሚታዩባቸው ንጹሕ መድረኮች ናቸው።'
      ]
    },
    {
      h: 'የህይወት ፈተናዎችን በአዲስ ዓይን ማየት',
      list: [
        '<strong>ህመም፡</strong> የጤንነትን ዋጋ እና ፈውስ የማን እንደሆነ (አሽ-ሻፊ) በግልጽ የሚያሳይ መድረክ ነው። ሁልጊዜ ጤነኛ ብቻ የሆነ ሰው የጤንነትን ፍጹምነትና የፈዋሹን ታላቅነት በጥልቀት አያውቀውም።',
        '<strong>ድህነት፡</strong> የሰው ልጅ ምን ያህል ፍላጎተኛ እንደሆነ እና እውነተኛው ባለጸጋ (አል-ገኒይ) አላህ ብቻ መሆኑን የሚያረጋግጥ ቦታ ነው።',
        '<strong>ጃህልና (ድንቁርና)፡</strong> የእውቀትን ብርሃን ከፍ የሚያደርግና ፍጹም እውቀት (አል-አሊም) ከየት እንደሚመነጭ የሚያስታውስ ሁኔታ ነው።',
        '<strong>ድክመት፡</strong> የሰው ልጅ የራሱ ኃይል ውስን መሆኑን የሚያሳይና የጥንካሬ ሁሉ ምንጭ (አል-ቀዊይ) አላህ መሆኑን የሚገልጽ መስታወት ነው።'
      ]
    },
    {
      h: '«ችግር» የሚለው ቃል ለምን ከአእምሮ፣ ከልብና ከመንፈስ መውጣት አለበት?',
      list: [
        'አንድን ነገር «ችግር» ብለህ ስትሰይመው አእምሮህ ወዲያውኑ ወደ ፍርሃት፣ ጭንቀት እና የሽንፈት ስሜት ይገባል። ያንን ሁኔታ እንደ የማይቀለበስ ጠላት ትቆጥረዋለህ።',
        'ነገር ግን «ይህ ችግር አይደለም፤ የአላህ ፍጹምነት የሚገለጽበት መካነ ዙሁር ነው» ስትል ልብህ ይረጋጋል፣ ፍርሃትህ ይጠፋል፣ መንፈስህም ወደ ትክክለኛው መፍትሄና መነሳሳት ይከፈታል።',
        'የነፍስን ባዶነትና የፍጡርን ድክመት እንደ ዘላቂ ችግር ሳትቆጥር፣ ከጀርባው ያለውን ፍጹም ህልውና (የአላህን ሙሉነት) ስትረዳ፣ መጋረጃው (ሂጃቡ) ይነሳል። ያኔ ድህነትና ፍርሃት ቦታቸውን ለመረጋጋትና ለእውነተኛው እውቀት ይለቃሉ።'
      ]
    },
    {
      h: 'በህይወቴ ውስጥ አስቸጋሪ ሁኔታ ሲገጥመኝ በየቀኑ ምን ማድረግ አለብኝ?',
      steps: [
        '<strong>ቆም ብለህ ስያሜውን ቀይር፡</strong> «ይህ ትልቅ ችግር ነው» ከማለት ይልቅ «ይህ ጉድለት የአላህ ፍጹምነት የሚታይበት መካነ ዙሁር ነው» ብለህ ለራስህ ንገር።',
        '<strong>የትኛው ባህሪ እንደሚገለጽ ለይ፡</strong> ያለህበት ሁኔታ ድክመት ከሆነ ጥንካሬው (አል-ቀዊይ)፣ ጭንቀት ከሆነ ሰላሙ (አስ-ሰላም)፣ እጥረት ከሆነ ባለጸግነቱ (አል-ገኒይ) የሚገለጽበት ቦታ መሆኑን አስታውስ።',
        '<strong>በተረጋጋ ልብ እርምጃ ውሰድ፡</strong> ፍርሃትና ድንጋጤን ካስወጣህ በኋላ፣ በንጹሕ አእምሮ የሚጠበቅብህን ተግባራዊ ስራ አከናውን።'
      ]
    }
  ];

  var TOTAL = HABITS.length;
  var KEYS = { theme: 'makan-zuhur-theme', data: 'makan-zuhur-data' };

  /* ---------------- storage ---------------- */
  function loadData() {
    try {
      var raw = localStorage.getItem(KEYS.data);
      var d = raw ? JSON.parse(raw) : {};
      return d && typeof d === 'object' ? d : {};
    } catch (e) { return {}; }
  }
  function saveData(d) {
    try { localStorage.setItem(KEYS.data, JSON.stringify(d)); } catch (e) {}
  }
  function dayKey(date) {
    var e = toEthiopian(date);
    var m = String(e.month).padStart(2, '0');
    var d = String(e.day).padStart(2, '0');
    return 'et-' + e.year + '-' + m + '-' + d;
  }
  function todayKey() { return dayKey(new Date()); }
  function getDay(data, key) {
    if (!data[key] || typeof data[key] !== 'object') data[key] = { done: [], note: '' };
    if (!Array.isArray(data[key].done)) data[key].done = [];
    return data[key];
  }

  /* ---------------- state ---------------- */
  var data = loadData();
  var activeTab = 'all';

  /* ---------------- elements ---------------- */
  var $ = function (id) { return document.getElementById(id); };
  var tabsEl = $('tabs');
  var listEl = $('habitList');
  var ringEl = $('progressRing');
  var RING_LEN = 2 * Math.PI * 26;

  /* ---------------- date (Ethiopian calendar / ዓመተ ምሕረት) ---------------- */
  var ETH_MONTHS = ['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜን'];
  var ETH_DAYS = ['እሑድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'አርብ', 'ቅዳሜ'];
  var ETH_DAY_LETTERS = ['እ', 'ሰ', 'ማ', 'ረ', 'ሐ', 'አ', 'ቅ'];

  function toEthiopian(date) {
    var y = date.getFullYear();
    var m = date.getMonth() + 1;
    var d = date.getDate();
    var a = Math.floor((14 - m) / 12);
    var y2 = y + 4800 - a;
    var m2 = m + 12 * a - 3;
    // Julian day number
    var jdn = d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
    var r = (jdn - 1723856) % 1461;
    var n = (r % 365) + 365 * Math.floor(r / 1460);
    var year = 4 * Math.floor((jdn - 1723856) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
    var month = Math.floor(n / 30) + 1;
    var day = (n % 30) + 1;
    return { year: year, month: month, day: day, weekday: date.getDay() };
  }

  function amharicDate(d) {
    var e = toEthiopian(d);
    return ETH_DAYS[d.getDay()] + '፣ ' + ETH_MONTHS[e.month - 1] + ' ' + e.day + ' ቀን ' + e.year + ' ዓ.ም.';
  }
  $('todayDate').textContent = amharicDate(new Date());

  /* ---------------- theme ---------------- */
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(KEYS.theme, t); } catch (e) {}
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'light' ? '#f4f7fd' : '#0b1020');
  }
  (function () {
    var saved = null;
    try { saved = localStorage.getItem(KEYS.theme); } catch (e) {}
    setTheme(saved === 'light' ? 'light' : 'dark');
  })();
  $('themeToggle').addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme');
    setTheme(cur === 'dark' ? 'light' : 'dark');
  });

  /* ---------------- tabs ---------------- */
  function renderTabs() {
    tabsEl.innerHTML = '';
    CATEGORIES.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tab' + (c.id === activeTab ? ' active' : '');
      b.textContent = c.label;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', c.id === activeTab ? 'true' : 'false');
      b.addEventListener('click', function () {
        activeTab = c.id;
        renderTabs();
        renderList();
      });
      tabsEl.appendChild(b);
    });
  }

  /* ---------------- habits ---------------- */
  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  function habitButton(h, done) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'habit' + (done ? ' done' : '');
    btn.setAttribute('role', 'checkbox');
    btn.setAttribute('aria-checked', done ? 'true' : 'false');
    btn.dataset.id = h.id;

    var chk = document.createElement('span');
    chk.className = 'check';
    chk.innerHTML = CHECK_SVG;
    chk.setAttribute('aria-hidden', 'true');

    var txt = document.createElement('span');
    var t = document.createElement('span');
    t.className = 'habit-title';
    t.textContent = h.title;
    var d = document.createElement('span');
    d.className = 'habit-desc';
    d.textContent = h.desc;
    txt.appendChild(t);
    txt.appendChild(d);

    btn.appendChild(chk);
    btn.appendChild(txt);
    btn.addEventListener('click', function () { toggleHabit(h.id); });
    return btn;
  }

  function renderList() {
    var today = getDay(data, todayKey());
    var cats = CATEGORIES.filter(function (c) { return c.id !== 'all' && (activeTab === 'all' || activeTab === c.id); });
    listEl.innerHTML = '';
    cats.forEach(function (c) {
      var items = HABITS.filter(function (h) { return h.cat === c.id; });
      if (!items.length) return;
      var block = document.createElement('div');
      block.className = 'cat-block';
      var title = document.createElement('h3');
      title.className = 'cat-title';
      title.textContent = c.label;
      var wrap = document.createElement('div');
      wrap.className = 'cat-items';
      items.forEach(function (h) {
        wrap.appendChild(habitButton(h, today.done.includes(h.id)));
      });
      block.appendChild(title);
      block.appendChild(wrap);
      listEl.appendChild(block);
    });
  }

  function toggleHabit(id) {
    var key = todayKey();
    var day = getDay(data, key);
    var i = day.done.indexOf(id);
    var added = i === -1;
    if (added) day.done.push(id); else day.done.splice(i, 1);
    saveData(data);
    renderList();
    renderProgress();
    renderWeek();
    renderSummary();
    if (added) {
      var h = HABITS.find(function (x) { return x.id === id; });
      if (day.done.length === TOTAL) toast('ምስጋና ይሁን! የዛሬ ሁሉም 6 ልምምዶች ተጠናቀዋል ✨');
      else if (h) toast('«' + h.title + '» ተመዝግቧል');
    }
  }

  /* ---------------- progress ---------------- */
  function renderProgress() {
    var done = getDay(data, todayKey()).done.length;
    var pct = TOTAL ? done / TOTAL : 0;
    ringEl.style.strokeDasharray = String(RING_LEN);
    ringEl.style.strokeDashoffset = String(RING_LEN * (1 - pct));
    $('progressCount').textContent = done + '/' + TOTAL;
    $('progressBar').style.width = (pct * 100) + '%';
    $('progressLabel').textContent = done === TOTAL
      ? 'ሁሉም ልምምዶች ዛሬ ተጠናቀዋል — አልሐምዱሊላህ'
      : 'ዛሬ ' + done + ' ከ ' + TOTAL + ' ልምምዶች ተጠናቀዋል';
    $('streakCount').textContent = String(streak());
  }

  function streak() {
    var n = 0;
    var d = new Date();
    // Today counts only when complete; otherwise start from yesterday.
    var firstDay = data[dayKey(d)];
    if (!firstDay || !Array.isArray(firstDay.done) || firstDay.done.length < TOTAL) d.setDate(d.getDate() - 1);
    while (true) {
      var rec = data[dayKey(d)];
      if (rec && Array.isArray(rec.done) && rec.done.length >= TOTAL) {
        n++;
        d.setDate(d.getDate() - 1);
      } else break;
    }
    return n;
  }

  /* ---------------- week ---------------- */
  function renderWeek() {
    var grid = $('weekGrid');
    grid.innerHTML = '';
    var now = new Date();
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var rec = data[dayKey(d)];
      var count = rec && Array.isArray(rec.done) ? rec.done.length : 0;
      var lvl = count === 0 ? '' : count >= TOTAL ? 'full' : count >= 4 ? 'l3' : count >= 2 ? 'l2' : 'l1';
      var eth = toEthiopian(d);
      var cell = document.createElement('div');
      cell.className = 'day' + (i === 0 ? ' today' : '');
      var dot = document.createElement('div');
      dot.className = 'dot ' + lvl;
      dot.textContent = count ? String(count) : '·';
      dot.title = ETH_MONTHS[eth.month - 1] + ' ' + eth.day + ' — ' + count + '/' + TOTAL;
      var lbl = document.createElement('span');
      lbl.className = 'lbl';
      lbl.textContent = i === 0 ? 'ዛሬ' : ETH_DAY_LETTERS[d.getDay()];
      cell.appendChild(dot);
      cell.appendChild(lbl);
      grid.appendChild(cell);
    }
  }

  /* ---------------- weekly summary ---------------- */
  function weekDays() {
    var now = new Date();
    var list = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      list.push({ date: d, key: dayKey(d), isToday: i === 0 });
    }
    return list;
  }

  function renderSummary() {
    var days = weekDays();
    var first = toEthiopian(days[0].date);
    var last = toEthiopian(days[days.length - 1].date);
    $('summaryRange').textContent = ETH_MONTHS[first.month - 1] + ' ' + first.day + ' – ' + ETH_MONTHS[last.month - 1] + ' ' + last.day + ' ' + last.year + ' ዓ.ም.';

    var totalDone = 0;
    var fullDays = 0;
    var notes = 0;
    days.forEach(function (d) {
      var rec = data[d.key];
      var c = rec && Array.isArray(rec.done) ? rec.done.length : 0;
      totalDone += c;
      if (c >= TOTAL) fullDays++;
      if (rec && typeof rec.note === 'string' && rec.note.trim()) notes++;
    });

    var stats = [
      { n: totalDone + '/' + days.length * TOTAL, l: 'የተጠናቀቁ ልምምዶች' },
      { n: fullDays + '/' + days.length, l: 'ሙሉ ቀናት' },
      { n: String(notes), l: 'ማስታወሻዎች' }
    ];
    var statsEl = $('summaryStats');
    statsEl.innerHTML = '';
    stats.forEach(function (s) {
      var el = document.createElement('div');
      el.className = 'stat';
      var b = document.createElement('b');
      b.textContent = s.n;
      var sp = document.createElement('span');
      sp.textContent = s.l;
      el.appendChild(b);
      el.appendChild(sp);
      statsEl.appendChild(el);
    });

    var box = $('summaryDays');
    box.innerHTML = '';
    days.forEach(function (d) {
      var rec = data[d.key];
      var doneIds = rec && Array.isArray(rec.done) ? rec.done : [];
      var doneHabits = HABITS.filter(function (h) { return doneIds.includes(h.id); });
      var note = rec && typeof rec.note === 'string' ? rec.note.trim() : '';
      var eth = toEthiopian(d.date);

      var row = document.createElement('div');
      row.className = 'summary-day' + (d.isToday ? ' today' : '');

      var head = document.createElement('div');
      head.className = 'summary-day-head';
      var name = document.createElement('span');
      name.className = 'summary-day-name';
      name.textContent = ETH_DAYS[d.date.getDay()] + ' · ' + ETH_MONTHS[eth.month - 1] + ' ' + eth.day;
      var cnt = document.createElement('span');
      cnt.className = 'summary-count' + (doneHabits.length >= TOTAL ? ' full' : '');
      cnt.textContent = doneHabits.length + '/' + TOTAL;
      head.appendChild(name);
      head.appendChild(cnt);
      row.appendChild(head);

      if (doneHabits.length) {
        var chips = document.createElement('div');
        chips.className = 'summary-chips';
        doneHabits.forEach(function (h) {
          var chip = document.createElement('span');
          chip.className = 'chip';
          chip.textContent = h.title;
          chips.appendChild(chip);
        });
        row.appendChild(chips);
      } else {
        var none = document.createElement('p');
        none.className = 'summary-none';
        none.textContent = 'በዚህ ቀን የተመዘገበ ልምምድ የለም።';
        row.appendChild(none);
      }

      if (note) {
        var n = document.createElement('div');
        n.className = 'summary-note';
        var lbl = document.createElement('span');
        lbl.className = 'summary-note-label';
        lbl.textContent = 'ማስታወሻ';
        n.appendChild(lbl);
        n.appendChild(document.createTextNode(note));
        row.appendChild(n);
      }

      box.appendChild(row);
    });
  }

  /* ---------------- note ---------------- */
  var noteTimer = null;
  var noteInput = $('noteInput');
  var noteStatus = $('noteStatus');
  function loadNote() {
    noteInput.value = getDay(data, todayKey()).note || '';
    noteStatus.textContent = '';
  }
  noteInput.addEventListener('input', function () {
    var day = getDay(data, todayKey());
    day.note = noteInput.value;
    saveData(data);
    noteStatus.textContent = 'ተመዝግቧል ✓';
    renderSummary();
    clearTimeout(noteTimer);
    noteTimer = setTimeout(function () { noteStatus.textContent = ''; }, 1600);
  });

  /* ---------------- reading ---------------- */
  function renderReading() {
    var body = $('readingBody');
    body.innerHTML = '';
    READING.forEach(function (sec) {
      var h = document.createElement('h4');
      h.textContent = sec.h;
      body.appendChild(h);
      if (sec.p) sec.p.forEach(function (para) {
        var p = document.createElement('p');
        p.textContent = para;
        body.appendChild(p);
      });
      if (sec.list) {
        var ul = document.createElement('ul');
        sec.list.forEach(function (li) {
          var el = document.createElement('li');
          el.innerHTML = li;
          ul.appendChild(el);
        });
        body.appendChild(ul);
      }
      if (sec.steps) {
        var ol = document.createElement('ul');
        ol.className = 'steps';
        sec.steps.forEach(function (li) {
          var el = document.createElement('li');
          el.innerHTML = li;
          ol.appendChild(el);
        });
        body.appendChild(ol);
      }
    });
  }
  /* ---------------- backup ---------------- */
  var backupStatus = $('backupStatus');
  var backupTimer = null;
  function setBackupStatus(msg) {
    backupStatus.textContent = msg;
    clearTimeout(backupTimer);
    if (msg) backupTimer = setTimeout(function () { backupStatus.textContent = ''; }, 2600);
  }
  function exportData() {
    var d = new Date();
    var pad = function (n) { return String(n).padStart(2, '0'); };
    var name = 'makan-zuhur-' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '.json';
    var payload = { app: 'makan-zuhur', version: 1, exportedAt: d.toISOString(), data: data };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    setBackupStatus('ፋይሉ ወርዷል ✓');
    toast('ሂደቱ ወደ ፋይል ወጥቷል');
  }
  function importText(text) {
    var parsed = null;
    try { parsed = JSON.parse(text); } catch (e) { parsed = null; }
    var incoming = parsed && typeof parsed === 'object' && parsed.app === 'makan-zuhur' && parsed.data && typeof parsed.data === 'object' ? parsed.data : null;
    if (!incoming) {
      setBackupStatus('ፋይሉ ትክክል አይደለም።');
      toast('ፋይሉ ትክክል አይደለም');
      return;
    }
    var clean = {};
    var count = 0;
    Object.keys(incoming).forEach(function (k) {
      if (!/^et-\d{4}-\d{2}-\d{2}$/.test(k)) return;
      var rec = incoming[k];
      if (!rec || typeof rec !== 'object') return;
      var done = Array.isArray(rec.done) ? rec.done.filter(function (id) {
        return HABITS.some(function (h) { return h.id === id; });
      }) : [];
      var note = typeof rec.note === 'string' ? rec.note : '';
      clean[k] = { done: done, note: note };
      count++;
    });
    if (!count) {
      setBackupStatus('በፋይሉ ውስጥ የተመዘገበ ሂደት አልተገኘም።');
      toast('ፋይሉ ትክክል አይደለም');
      return;
    }
    data = clean;
    saveData(data);
    renderList();
    renderProgress();
    renderWeek();
    renderSummary();
    loadNote();
    setBackupStatus('ሂደቱ ተመልሷል ✓');
    toast('ሂደቱ ከፋይሉ ተመልሷል ✓');
  }
  $('exportBtn').addEventListener('click', exportData);
  $('importBtn').addEventListener('click', function () { $('importFile').click(); });
  $('importFile').addEventListener('change', function (ev) {
    var file = ev.target.files && ev.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () { importText(String(reader.result || '')); };
    reader.onerror = function () { setBackupStatus('ፋይሉ አልተነበበም።'); };
    reader.readAsText(file);
    ev.target.value = '';
  });

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1900);
  }

  /* ---------------- boot ---------------- */
  function init() {
    renderTabs();
    renderList();
    renderProgress();
    renderWeek();
    renderSummary();
    renderReading();
    loadNote();

    // Reset view when a new day starts while the app stays open.
    var key = todayKey();
    setInterval(function () {
      var k = todayKey();
      if (k !== key) {
        key = k;
        $('todayDate').textContent = amharicDate(new Date());
        getDay(data, k);
        renderList();
        renderProgress();
        renderWeek();
        renderSummary();
        loadNote();
      }
    }, 60000);

    // Keep multiple tabs in sync.
    window.addEventListener('storage', function (ev) {
      if (ev.key === KEYS.data) {
        data = loadData();
        renderList();
        renderProgress();
        renderWeek();
        renderSummary();
        loadNote();
      }
    });
  }
  init();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
