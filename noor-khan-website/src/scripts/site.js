/* Noor Khan: site behaviour. Vanilla JS, no dependencies.
   The page is fully readable without this file; it adds navigation state, filters,
   BibTeX/copy buttons, the figure viewer and small conveniences. */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header: scrolled state + mobile menu ---------- */
  var header = $('.site-header');
  var toggle = $('.nav-toggle');
  var nav = $('#site-nav');

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    var top = $('.to-top');
    if (top) top.hidden = window.scrollY < 900;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- active section in nav ---------- */
  var navLinks = $$('[data-nav]');
  var sections = navLinks.map(function (l) { return document.getElementById(l.getAttribute('data-nav')); }).filter(Boolean);
  function setActive(id) {
    navLinks.forEach(function (l) {
      if (l.getAttribute('data-nav') === id) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window && sections.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) setActive(en.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach(function (s) { io.observe(s); });
    window.addEventListener('scroll', function () {
      if (window.scrollY < 200) setActive('');
    }, { passive: true });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || reduceMotion) {
      reveals.forEach(function (r) { r.classList.add('is-visible'); });
    } else {
      var rio = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add('is-visible');
              rio.unobserve(en.target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
      );
      reveals.forEach(function (r) { rio.observe(r); });
    }
  }

  /* ---------- filters (publications, projects) ---------- */
  var scopes = {};
  $$('[data-filter-scope]').forEach(function (box) {
    var name = box.getAttribute('data-filter-scope');
    var list = $('[data-filter-items="' + name + '"]');
    if (!list) return;
    var items = $$(box.getAttribute('data-item-selector'), list);
    var noun = box.getAttribute('data-noun') || 'item';
    var state = {};
    var search = $('[data-filter-search]', box);
    var countEl = $('[data-filter-count]', box);
    var resetBtn = $('[data-filter-reset]', box);
    var emptyEl = list.parentNode.querySelector('[data-filter-empty]');

    function plural(n) { return n + ' ' + noun + (n === 1 ? '' : 's'); }

    function apply() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var shown = 0;
      items.forEach(function (it) {
        var ok = true;
        Object.keys(state).forEach(function (k) {
          if (!state[k]) return;
          var have = (it.getAttribute('data-' + k) || '').split(/\s+/);
          if (have.indexOf(state[k]) === -1) ok = false;
        });
        if (ok && q) ok = (it.getAttribute('data-search') || '').indexOf(q) !== -1;
        it.hidden = !ok;
        if (ok) { shown++; it.classList.add('is-visible'); }
      });
      var active = q || Object.keys(state).some(function (k) { return state[k]; });
      if (countEl) countEl.textContent = active ? 'Showing ' + shown + ' of ' + plural(items.length).replace(/^\d+ /, '') : plural(items.length);
      if (resetBtn) resetBtn.hidden = !active;
      if (emptyEl) emptyEl.hidden = shown !== 0;
      // sync controls
      $$('[data-filter-group]', box).forEach(function (g) {
        var key = g.getAttribute('data-filter-group');
        $$('.chip', g).forEach(function (c) {
          var on = (c.getAttribute('data-value') || '') === (state[key] || '');
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', String(on));
        });
      });
      $$('[data-filter-select]', box).forEach(function (s) {
        s.value = state[s.getAttribute('data-filter-select')] || '';
      });
    }

    $$('[data-filter-group]', box).forEach(function (g) {
      g.addEventListener('click', function (e) {
        var c = e.target.closest('.chip');
        if (!c) return;
        state[g.getAttribute('data-filter-group')] = c.getAttribute('data-value') || '';
        apply();
      });
    });
    $$('[data-filter-select]', box).forEach(function (s) {
      s.addEventListener('change', function () {
        state[s.getAttribute('data-filter-select')] = s.value;
        apply();
      });
    });
    if (search) search.addEventListener('input', apply);
    if (resetBtn) resetBtn.addEventListener('click', function () {
      state = {};
      if (search) search.value = '';
      apply();
    });

    scopes[name] = {
      set: function (key, value) {
        state = {};
        if (search) search.value = '';
        state[key] = value;
        apply();
      },
      reset: function () { state = {}; if (search) search.value = ''; apply(); },
      items: items,
    };
    apply();
  });

  // Research-area links ("2 publications") apply a topic filter, then the browser scrolls to the section.
  document.addEventListener('click', function (e) {
    var l = e.target.closest('[data-filter-link]');
    if (l) {
      var sc = scopes[l.getAttribute('data-filter-link')];
      if (sc) sc.set(l.getAttribute('data-key'), l.getAttribute('data-value'));
      return;
    }
    // Links that point at an item inside a filtered list must un-hide it first.
    var a = e.target.closest('a[href^="#pub-"], a[href^="#project-"]');
    if (a) {
      var target = document.getElementById(a.getAttribute('href').slice(1));
      if (target && target.hidden) {
        Object.keys(scopes).forEach(function (k) { scopes[k].reset(); });
      }
    }
  });

  /* ---------- BibTeX + copy buttons ---------- */
  function copy(text, btn) {
    var label = btn.querySelector('span');
    var old = label ? label.textContent : '';
    function done(ok) {
      if (label) {
        label.textContent = ok ? 'Copied' : 'Press Ctrl+C to copy';
        setTimeout(function () { label.textContent = old; }, 1800);
      }
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) {}
      document.body.removeChild(ta);
      done(ok);
    }
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy-text]');
    if (c) { copy(c.getAttribute('data-copy-text'), c); return; }
    var b = e.target.closest('[data-bib-toggle]');
    if (b) {
      var box = b.closest('.pub').querySelector('.bib');
      var open = box.hidden;
      box.hidden = !open;
      b.setAttribute('aria-expanded', String(open));
    }
  });

  /* ---------- figure viewer ---------- */
  var dlg = $('#lightbox');
  if (dlg && typeof dlg.showModal === 'function') {
    var img = $('img', dlg);
    var cap = $('figcaption', dlg);
    var group = [];
    var idx = 0;

    function show(i) {
      idx = (i + group.length) % group.length;
      var b = group[idx];
      img.src = b.getAttribute('data-full');
      img.alt = b.getAttribute('data-alt') || '';
      cap.textContent = b.getAttribute('data-caption') || '';
      dlg.classList.toggle('is-single', group.length < 2);
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lightbox]');
      if (!b) return;
      var g = b.getAttribute('data-gallery');
      group = $$('[data-lightbox][data-gallery="' + g + '"]');
      // thumbnails and gallery items can point at the same figure; keep one entry per file
      var seen = {};
      group = group.filter(function (x) {
        var k = x.getAttribute('data-full');
        if (seen[k]) return false;
        seen[k] = true;
        return true;
      });
      var key = b.getAttribute('data-full');
      var start = 0;
      group.forEach(function (x, i) { if (x.getAttribute('data-full') === key) start = i; });
      show(start);
      dlg.showModal();
    });
    $('[data-lb-close]', dlg).addEventListener('click', function () { dlg.close(); });
    $('[data-lb-prev]', dlg).addEventListener('click', function () { show(idx - 1); });
    $('[data-lb-next]', dlg).addEventListener('click', function () { show(idx + 1); });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.classList.contains('lightbox__inner')) dlg.close();
    });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  } else {
    // No <dialog> support: open the image itself in a new tab.
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lightbox]');
      if (b) window.open(b.getAttribute('data-full'), '_blank', 'noopener');
    });
  }

  /* ---------- back to top ---------- */
  var topBtn = $('.to-top');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();
