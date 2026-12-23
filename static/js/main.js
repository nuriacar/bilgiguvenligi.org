var TEXT = document.documentElement.lang === 'en'
  ? { light: 'Light theme', dark: 'Dark theme', searchError: 'Search could not be loaded.', noResult: 'No results found.', normal: 'Normal View', easy: 'Easy Read', glossary: 'Open in the glossary', close: 'Close', matches: function (n, s) { return n + (n === 1 ? ' result · ' : ' results · ') + s + (s === 1 ? ' section' : ' sections'); } }
  : { light: 'Açık tema', dark: 'Koyu tema', searchError: 'Arama dizini yüklenemedi.', noResult: 'Sonuç bulunamadı.', normal: 'Normal Görünüm', easy: 'Kolay Okuma', glossary: 'Sözlükte aç', close: 'Kapat', matches: function (n, s) { return n + ' sonuç · ' + s + ' bölüm'; } };

// Aramalarda büyük/küçük harf ve Türkçe harf farkını yok sayar
function normalize(s) {
  return s.replace(/[âÂ]/g, 'a').replace(/[îÎ]/g, 'i').replace(/[ûÛ]/g, 'u').replace(/[çÇ]/g, 'c').replace(/[ğĞ]/g, 'g').replace(/[ıİ]/g, 'i').replace(/[öÖ]/g, 'o').replace(/[şŞ]/g, 's').replace(/[üÜ]/g, 'u').toLowerCase();
}

// Tarayıcı depolamayı engellerse tercihler yalnızca kaydedilmez, düğmeler çalışmaya devam eder
var store = {
  get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};

(function () {
  var html = document.documentElement;
  // İlk tema ataması /js/theme.js içinde (sayfa çizilmeden önce) yapılır
  var btn = document.getElementById('mode-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var current = html.getAttribute('data-mode');
      var next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-mode', next);
      store.set('mode', next);
      updateIcon(next);
    });
  }

  updateIcon(html.getAttribute('data-mode'));

  function updateIcon(m) {
    if (!btn) return;
    btn.innerHTML = m === 'dark' ? '&#9788;' : '&#9790;';
    btn.setAttribute('aria-label', m === 'dark' ? TEXT.light : TEXT.dark);
    btn.setAttribute('aria-pressed', m === 'dark' ? 'true' : 'false');
  }
})();

(function () {
  var input = document.getElementById('search-input');
  var results = document.getElementById('search-results');
  var timer = null;
  var index = null;

  async function loadIndex() {
    if (index) return true;
    try {
      var res = await fetch(input.dataset.index);
      var pages = await res.json();
      pages.forEach(function (p) {
        p.nt = normalize(p.title + ' ' + p.keywords);
        p.nc = normalize(p.title + ' ' + p.keywords + ' ' + p.content);
      });
      index = pages;
      return true;
    } catch (e) {
      return false;
    }
  }


  function excerpt(text, q) {
    var n = normalize(text);
    var nq = normalize(q);
    var idx = n.indexOf(nq);
    if (idx === -1) {
      var words = normalize(q).split(/\s+/);
      for (var w = 0; w < words.length; w++) {
        idx = n.indexOf(words[w]);
        if (idx !== -1) break;
      }
    }
    if (idx === -1) return text.slice(0, 120) + '...';
    var start = Math.max(0, idx - 40);
    var end = Math.min(text.length, idx + q.length + 80);
    return (start > 0 ? '...' : '') + text.slice(start, end) + (end < text.length ? '...' : '');
  }

  async function search(q) {
    if (!q || q.length < 2) {
      results.style.display = 'none';
      results.innerHTML = '';
      return;
    }
    var ok = await loadIndex();
    if (!ok) {
      results.innerHTML = '<div class="search-result-empty">' + TEXT.searchError + '</div>';
      results.style.display = 'block';
      return;
    }
    var nq = normalize(q);
    var terms = nq.split(/\s+/).filter(function(t) { return t.length > 0; });
    var scored = [];
    for (var i = 0; i < index.length; i++) {
      var p = index[i];
      var nt = p.nc;
      var score = 0;
      var matchCount = 0;
      for (var t = 0; t < terms.length; t++) {
        var found = false;
        if (p.nt.indexOf(terms[t]) !== -1) { score += 10; found = true; }
        var ci = nt.indexOf(terms[t]);
        if (ci !== -1) {
          score += 3;
          found = true;
          var occurrences = nt.split(terms[t]).length - 1;
          score += Math.min(occurrences, 10);
        }
        if (found) matchCount++;
      }
      if (matchCount < terms.length) score = 0;
      if (score > 0) scored.push({ page: p, score: score });
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    if (scored.length === 0 && terms.length > 1) {
      for (var i = 0; i < index.length; i++) {
        var p = index[i];
        var nt = p.nc;
        var score = 0;
        for (var t = 0; t < terms.length; t++) {
          if (p.nt.indexOf(terms[t]) !== -1) { score += 10; }
          var ci = nt.indexOf(terms[t]);
          if (ci !== -1) {
            score += 3;
            score += Math.min(nt.split(terms[t]).length - 1, 10);
          }
        }
        if (score > 0) scored.push({ page: p, score: score });
      }
      scored.sort(function (a, b) { return b.score - a.score; });
    }
    results.innerHTML = '';
    if (scored.length === 0) {
      results.innerHTML = '<div class="search-result-empty">' + TEXT.noResult + '</div>';
    } else {
      var shown = 0;
      for (var i = 0; i < scored.length && shown < 8; i++) {
        var p = scored[i].page;
        var a = document.createElement('a');
        a.href = p.url;
        a.className = 'search-result-item';
        var titleDiv = document.createElement('div');
        titleDiv.className = 'search-result-title';
        titleDiv.textContent = p.title;
        var excerptDiv = document.createElement('div');
        excerptDiv.className = 'search-result-excerpt';
        excerptDiv.textContent = excerpt(p.content, q);
        a.appendChild(titleDiv);
        a.appendChild(excerptDiv);
        a.addEventListener('click', function () {
          results.style.display = 'none';
          input.value = '';
        });
        results.appendChild(a);
        shown++;
      }
    }
    results.style.display = 'block';
  }

  if (input) {
    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        search(input.value.trim());
      }, 200);
    });

    document.addEventListener('click', function (e) {
      var wrapper = document.getElementById('search-wrapper');
      if (wrapper && !wrapper.contains(e.target)) {
        results.style.display = 'none';
      }
    });

    document.getElementById('search-wrapper').addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      results.style.display = 'none';
      input.focus();
    });

    input.addEventListener('focus', function () {
      if (input.value.trim().length >= 2) {
        search(input.value.trim());
      }
    });
  }
})();

(function () {
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    function close() {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !menu.contains(e.target)) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        close();
        toggle.focus();
      }
    });
  }
})();

(function () {
  var btn = document.getElementById('easy-read-toggle');
  var html = document.documentElement;
  if (btn) {
    var stored = store.get('easy-read');
    if (stored === 'true') {
      html.setAttribute('data-easy-read', '');
      btn.textContent = TEXT.normal;
      btn.setAttribute('aria-pressed', 'true');
    }
    btn.addEventListener('click', function () {
      var on = html.hasAttribute('data-easy-read');
      if (on) {
        html.removeAttribute('data-easy-read');
        btn.textContent = TEXT.easy;
        btn.setAttribute('aria-pressed', 'false');
        store.set('easy-read', 'false');
      } else {
        html.setAttribute('data-easy-read', '');
        btn.textContent = TEXT.normal;
        btn.setAttribute('aria-pressed', 'true');
        store.set('easy-read', 'true');
      }
    });
  }
})();

(function () {
  var html = document.documentElement;
  var btnShrink = document.getElementById('font-shrink');
  var btnReset = document.getElementById('font-reset');
  var btnGrow = document.getElementById('font-grow');
  function setFontSize(size) {
    html.removeAttribute('data-font-size');
    if (size !== 'normal') html.setAttribute('data-font-size', size);
    store.set('font-size', size);
    if (btnShrink && btnReset && btnGrow) {
      [btnShrink, btnReset, btnGrow].forEach(function (b) {
        b.className = 'font-btn';
        b.setAttribute('aria-pressed', 'false');
      });
      var active = size === 'small' ? btnShrink : size === 'large' ? btnGrow : btnReset;
      active.className = 'font-btn font-btn-active';
      active.setAttribute('aria-pressed', 'true');
    }
  }
  if (btnShrink && btnReset && btnGrow) {
    var stored = store.get('font-size') || 'normal';
    setFontSize(stored);
    btnShrink.addEventListener('click', function () { setFontSize('small'); });
    btnReset.addEventListener('click', function () { setFontSize('normal'); });
    btnGrow.addEventListener('click', function () { setFontSize('large'); });
  }
})();

(function () {
  var btn = document.getElementById('contrast-toggle');
  var html = document.documentElement;
  if (btn) {
    var stored = store.get('high-contrast');
    if (stored === 'true') {
      html.setAttribute('data-high-contrast', '');
      btn.className = 'contrast-btn contrast-btn-active';
      btn.setAttribute('aria-pressed', 'true');
    }
    btn.addEventListener('click', function () {
      var on = html.hasAttribute('data-high-contrast');
      if (on) {
        html.removeAttribute('data-high-contrast');
        btn.className = 'contrast-btn';
        btn.setAttribute('aria-pressed', 'false');
        store.set('high-contrast', 'false');
      } else {
        html.setAttribute('data-high-contrast', '');
        btn.className = 'contrast-btn contrast-btn-active';
        btn.setAttribute('aria-pressed', 'true');
        store.set('high-contrast', 'true');
      }
    });
  }

  var searchForm = document.getElementById('search-form');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      return false;
    });
  }

  document.querySelectorAll('[data-action="print"]').forEach(function (el) {
    el.addEventListener('click', function () {
      window.print();
    });
  });
})();

// "Sayfadan hemen çık": geri tuşuyla bu sayfaya dönülmesin diye adresi değiştirir
document.querySelectorAll('[data-action="leave"]').forEach(function (el) {
  el.addEventListener('click', function (e) {
    e.preventDefault();
    window.location.replace(el.href);
  });
});

// Metinde geçen sözlük terimleri: her terimin sayfadaki ilk geçişi, açıklamasını gösteren bağlantıya döner
(function () {
  var body = document.querySelector('[data-glossary]');
  if (!body) return;
  var SKIP = 'a, svg, code, pre, h1, h2, h3, h4, button, summary, th, .fridge, .scenario-label, .checklist-title';
  var box = null;
  var opener = null;

  fetch(body.dataset.glossary).then(function (res) { return res.json(); }).then(function (data) {
    var byName = {};
    data.terms.forEach(function (t) {
      t.term.split(' / ').forEach(function (name) {
        if (name.length > 1) byName[name.toLowerCase()] = { name: name, entry: t };
      });
    });
    var names = Object.keys(byName).sort(function (a, b) { return b.length - a.length; }).map(function (n) {
      return n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    });
    var pattern = new RegExp('(?<![\\p{L}\\p{N}_/.-])(' + names.join('|') + ')(?![\\p{L}\\p{N}_/-])', 'giu');
    var used = {};
    var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT, function (node) {
      return node.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) { mark(node, pattern, byName, used, data.url); });
  }).catch(function () {}); // Sözlük yüklenemezse metin olduğu gibi kalır

  function mark(node, pattern, byName, used, url) {
    var text = node.nodeValue;
    var parts = document.createDocumentFragment();
    var last = 0;
    var match;
    pattern.lastIndex = 0;
    while ((match = pattern.exec(text))) {
      var found = byName[match[1].toLowerCase()];
      if (!found || used[found.entry.id]) continue;
      // Kısaltmalar (SIM, RAT) yalnızca aynı yazımla eşleşir
      if (found.name === found.name.toUpperCase() && match[1] !== found.name) continue;
      used[found.entry.id] = true;
      var link = document.createElement('a');
      link.href = url + '#' + found.entry.id;
      link.className = 'term';
      link.textContent = match[1];
      link.addEventListener('click', show.bind(null, found.entry));
      parts.append(text.slice(last, match.index), link);
      last = match.index + match[1].length;
    }
    if (last) {
      parts.append(text.slice(last));
      node.replaceWith(parts);
    }
  }

  function show(entry, e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (!box) {
      box = document.createElement('div');
      box.className = 'term-box';
      box.setAttribute('role', 'dialog');
      box.innerHTML = '<strong></strong><p></p><div class="term-box-actions"><a></a><button type="button"></button></div>';
      box.querySelector('a').textContent = TEXT.glossary;
      box.querySelector('button').textContent = TEXT.close;
      box.querySelector('button').addEventListener('click', hide);
      document.body.append(box);
      document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !box.hidden) hide(); });
    }
    opener = e.currentTarget;
    box.setAttribute('aria-label', entry.term);
    box.querySelector('strong').textContent = entry.term;
    box.querySelector('p').textContent = entry.text;
    box.querySelector('a').href = opener.href;
    box.hidden = false;
    box.querySelector('button').focus();
  }

  function hide() {
    box.hidden = true;
    if (opener) opener.focus();
  }
})();

// Tablolar: kısa sütunlar hiçbir ekranda alt satıra inmez. Önce yalnızca en uzun sütun iner,
// yetmezse ikincisi, o da yetmezse bütün uzun sütunlar; yine sığmazsa tablo kendi içinde kayar
(function () {
  var SHORT = 15; // rem; bundan dar sütun hep tek satır kalır

  function fit(wrap) {
    var table = wrap.firstElementChild;
    if (!wrap.clientWidth || !table.rows.length) return; // kapalı bölümdeki tablo açılınca ölçülür
    table.querySelectorAll('.wraps').forEach(function (c) { c.classList.remove('wraps'); });
    wrap.classList.add('measured', 'measuring');
    var widths = Array.from(table.rows[0].cells, function (c) { return c.getBoundingClientRect().width; });
    wrap.classList.remove('measuring');

    var short = SHORT * parseFloat(getComputedStyle(document.documentElement).fontSize);
    var long = widths.map(function (w, i) { return i; })
      .filter(function (i) { return widths[i] > short; })
      .sort(function (a, b) { return widths[b] - widths[a]; });
    function wrapColumn(i) {
      Array.from(table.rows).forEach(function (r) { if (r.cells[i]) r.cells[i].classList.add('wraps'); });
    }
    function overflows() { return wrap.scrollWidth > wrap.clientWidth; }
    long.slice(0, 2).forEach(function (i) { if (overflows()) wrapColumn(i); });
    if (overflows()) long.forEach(wrapColumn);
    // Kayan tablo klavyeyle de kaydırılabilsin
    if (overflows()) wrap.tabIndex = 0; else wrap.removeAttribute('tabindex');
  }

  var seen = new ResizeObserver(function (entries) {
    entries.forEach(function (e) { fit(e.target); });
  });
  document.querySelectorAll('.prose table:not(.glossary-table)').forEach(function (table) {
    var wrap = document.createElement('div');
    wrap.className = 'table-wrap';
    table.before(wrap);
    wrap.append(table);
    fit(wrap);
    seen.observe(wrap);
  });
  document.fonts.ready.then(function () { document.querySelectorAll('.table-wrap').forEach(fit); });
})();

// Sözlük: yazdıkça satırları süzer; adresteki terimin kapalı bölümünü açar
(function () {
  var input = document.getElementById('glossary-input');
  if (!input) return;
  var count = document.getElementById('glossary-count');
  var sections = Array.from(document.querySelectorAll('details:has(> .accordion-body > .glossary-table)'), function (d) {
    return {
      details: d,
      badge: d.querySelector('.glossary-badge'),
      rows: Array.from(d.querySelectorAll('tbody tr'), function (tr) { return { tr: tr, text: normalize(tr.textContent) }; })
    };
  });
  input.parentElement.hidden = false;

  function apply() {
    var q = normalize(input.value.trim());
    var total = 0, open = 0;
    sections.forEach(function (s) {
      var n = 0;
      s.rows.forEach(function (r) {
        var ok = r.text.includes(q);
        r.tr.hidden = !ok;
        if (ok) n++;
      });
      s.details.open = !!q && n > 0;
      s.details.hidden = n === 0;
      s.badge.hidden = !q;
      s.badge.textContent = n;
      total += n;
      if (n) open++;
    });
    count.textContent = !q ? '' : total ? TEXT.matches(total, open) : TEXT.noResult;
  }

  var timer;
  input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(apply, 120); });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; apply(); }
  });

  function openTarget() {
    var id = decodeURIComponent(location.hash.slice(1));
    var target = id && document.getElementById(id);
    var details = target && target.closest('details');
    if (!details) return;
    if (input.value) { input.value = ''; apply(); }
    details.open = true;
    target.scrollIntoView({ behavior: 'instant' });
  }
  window.addEventListener('hashchange', openTarget);
  openTarget();
})();

// Kod örnekleri: dar ekranda alta inen satır kendi girintisinden devam eder; uzun ifade
// kelime ortasından değil, parantez, nokta ve eğik çizgiden bölünür
(function () {
  document.querySelectorAll('.prose pre .line').forEach(function (line) {
    var indent = Math.min(line.textContent.match(/^ */)[0].length, 16) + 2;
    line.style.paddingLeft = indent + 'ch';
    line.style.textIndent = -indent + 'ch';
    if (line.textContent.length < 30) return;
    var walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var parts = node.data.split(/(?<=[(\[/,])(?=\S)|(?=\.[A-Za-z])/);
      if (parts.length < 2 && !/^[.]/.test(node.data) && !/[(\[/,]$/.test(node.data)) return;
      var out = document.createDocumentFragment();
      parts.forEach(function (part, i) {
        if (i || /^[.]/.test(part)) out.append(document.createElement('wbr'));
        out.append(part);
      });
      if (/[(\[/,]$/.test(node.data)) out.append(document.createElement('wbr'));
      node.replaceWith(out);
    });
  });
})();

// Hareketli favicon: tarayıcılar hareketli GIF simgeyi oynatmadığı için üç kareyi sırayla gösterir
(function () {
  var link = document.querySelector('link[rel="icon"]');
  if (!link || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var frame = 0;
  setInterval(function () {
    if (document.hidden) return; // arka plandaki sekmede durur
    frame = (frame + 1) % 3;
    link.href = '/img/favicon-' + frame + '.png';
  }, 400);
})();
