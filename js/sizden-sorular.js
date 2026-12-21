/* ==========================================================================
   SDMIM — Sizden Sorular İnteraktif Motoru
   - Sade soru kutuları, tıklayınca açılan farklı renkli cevap kutuları
   - Devam sualleri (bir kademe sağa girintili + ok)
   - Görülme ve Beğeni sayaçları (Cloudflare Worker / Apps Script uyumlu + yerel yedek)
   - Doğrudan soru adresi (#s-01) ve otomatik açılma
   - Sıralama, kategori filtresi, arama ve modal soru formu
   ========================================================================== */

(function () {
  'use strict';

  // Birleşik Google Apps Script Web App adresi (SDMIM_SIZDEN_SORULAR_MOTORU)
  var BACKEND_URL = 'https://script.google.com/macros/s/AKfycbznb6jkzycWOFDw03jWWA3Bd2imhZ8_vifD7kt5EAkWUFLd_U6rNXj5RCpk2vxAZpFcwg/exec';
  var DATA_URL = 'data/sorular.json';
  var FALLBACK_FORM_ENDPOINT = 'https://formsubmit.co/ajax/sdmimmimarlik@gmail.com';
  var STORAGE_KEY = 'sdmim_qa_state_v1';

  var PAGE_SIZE = 10;

  var state = {
    categories: [],
    questions: [],
    activeCategory: 'all',
    sortBy: 'newest',
    searchQuery: '',
    visibleCount: PAGE_SIZE,
    liveStats: {}, // { "s-01": { views: +N, qLikes: +N, aLikes: +N } }
    userState: loadUserState()
  };

  function loadUserState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        return {
          viewed: parsed.viewed || {},
          qLiked: parsed.qLiked || {},
          aLiked: parsed.aLiked || {},
          localDelta: parsed.localDelta || {}
        };
      }
    } catch (e) {}
    return { viewed: {}, qLiked: {}, aLiked: {}, localDelta: {} };
  }

  function saveUserState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.userState));
    } catch (e) {}
  }

  function getDelta(id) {
    var api = state.liveStats[id] || { views: 0, qLikes: 0, aLikes: 0 };
    if (BACKEND_URL) {
      return api;
    }
    var loc = state.userState.localDelta[id] || { views: 0, qLikes: 0, aLikes: 0 };
    return loc;
  }

  function getCount(item, field) {
    var base = Number(item[field] || 0);
    var d = getDelta(item.id);
    if (field === 'views') return base + Number(d.views || 0);
    if (field === 'questionLikes') return base + Number(d.qLikes || 0);
    if (field === 'answerLikes') return base + Number(d.aLikes || 0);
    return base;
  }

  function sendStatEvent(id, metric, delta) {
    if (!BACKEND_URL) {
      if (!state.userState.localDelta[id]) {
        state.userState.localDelta[id] = { views: 0, qLikes: 0, aLikes: 0 };
      }
      state.userState.localDelta[id][metric] = Math.max(0, (state.userState.localDelta[id][metric] || 0) + delta);
      saveUserState();
      return;
    }
    if (!state.liveStats[id]) {
      state.liveStats[id] = { views: 0, qLikes: 0, aLikes: 0 };
    }
    state.liveStats[id][metric] = Math.max(0, (state.liveStats[id][metric] || 0) + delta);

    fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'stat', id: id, metric: metric, delta: delta })
    }).catch(function () {});
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDateTr(iso) {
    if (!iso) return '';
    var parts = iso.split('-');
    if (parts.length !== 3) return iso;
    var months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    var m = parseInt(parts[1], 10) - 1;
    return parseInt(parts[2], 10) + ' ' + (months[m] || parts[1]) + ' ' + parts[0];
  }

  function getCategoryLabel(catId) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === catId) return state.categories[i].label;
    }
    return '';
  }

  function renderAnswerParagraphs(text) {
    return String(text || '')
      .split(/\n\s*\n/)
      .map(function (p) { return '<p>' + escapeHtml(p.trim()).replace(/\n/g, '<br>') + '</p>'; })
      .join('');
  }

  function buildYoutubeEmbed(url) {
    if (!url) return '';
    var embedUrl = url;
    var match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    if (match) {
      var startMatch = url.match(/[?&](?:t|start)=(\d+)/);
      embedUrl = 'https://www.youtube-nocookie.com/embed/' + match[1] + (startMatch ? '?start=' + startMatch[1] : '');
    }
    return '<div class="qa-video-wrap"><iframe src="' + escapeHtml(embedUrl) + '" title="SDMIM Video İzahı" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
  }

  var ICON_EYE = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_HEART = '<svg width="13.5" height="13.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  var ICON_LINK = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';

  function renderItemHtml(item, isFollowup, rootId) {
    var views = getCount(item, 'views');
    var qLikes = getCount(item, 'questionLikes');
    var aLikes = getCount(item, 'answerLikes');
    var qLiked = !!state.userState.qLiked[item.id];
    var aLiked = !!state.userState.aLiked[item.id];
    var catLabel = !isFollowup ? getCategoryLabel(item.category) : '';
    var followCount = (!isFollowup && item.followups) ? item.followups.length : 0;

    var relatedHtml = '';
    if (item.relatedLink && item.relatedLink.href && item.relatedLink.label) {
      relatedHtml = '<a class="qa-related-link" href="' + escapeHtml(item.relatedLink.href) + '">&rarr; ' + escapeHtml(item.relatedLink.label) + '</a>';
    }

    var videoHtml = item.videoUrl ? buildYoutubeEmbed(item.videoUrl) : '';

    var metaLeft = '<span class="qa-author">' + escapeHtml(item.author) + '</span>';
    if (item.city) {
      metaLeft += '<span class="qa-city">&middot; ' + escapeHtml(item.city) + '</span>';
    }
    if (isFollowup) {
      metaLeft += '<span class="qa-followup-tag">Devam Suali</span>';
    } else if (catLabel) {
      metaLeft += '<span class="qa-cat-tag">' + escapeHtml(catLabel) + '</span>';
    }

    var html = ''
      + '<article class="qa-item" id="' + escapeHtml(item.id) + '" data-id="' + escapeHtml(item.id) + '">'
      + '  <div class="qa-q-box">'
      + '    <button type="button" class="qa-q-trigger" data-action="toggle" data-id="' + escapeHtml(item.id) + '" aria-expanded="false">'
      + '      <div class="qa-q-meta">'
      + '        <div class="qa-q-author-group">' + metaLeft + '</div>'
      + '        <span>' + escapeHtml(formatDateTr(item.date)) + '</span>'
      + '      </div>'
      + '      <h3 class="qa-q-text">' + escapeHtml(item.question) + '</h3>'
      + '    </button>'
      + '    <div class="qa-q-bar">'
      + '      <div class="qa-metrics">'
      + '        <span class="qa-stat" title="Görülme sayısı">' + ICON_EYE + ' <span data-views="' + escapeHtml(item.id) + '">' + views + '</span></span>'
      + '        <button type="button" class="qa-action-btn' + (qLiked ? ' is-liked' : '') + '" data-action="like-q" data-id="' + escapeHtml(item.id) + '" title="Soruyu beğen">' + ICON_HEART + ' <span data-qlikes="' + escapeHtml(item.id) + '">' + qLikes + '</span></button>'
      + '        <button type="button" class="qa-action-btn" data-action="copy-link" data-id="' + escapeHtml(item.id) + '" title="Bu sorunun adresini kopyala">' + ICON_LINK + ' <span class="qa-copy-lbl">Adresi Kopyala</span></button>'
      + (followCount > 0 ? '<span class="qa-stat" title="Bu soru üzerine gelen devam sualleri">&#8627; ' + followCount + ' devam suali</span>' : '')
      + '      </div>'
      + '      <button type="button" class="qa-toggle-hint" data-action="toggle" data-id="' + escapeHtml(item.id) + '">'
      + '        <span class="qa-toggle-text">Cevabı Gör</span> <span class="qa-chevron">&#9662;</span>'
      + '      </button>'
      + '    </div>'
      + '  </div>'
      + '  <div class="qa-a-box">'
      + '    <div class="qa-a-head">'
      + '      <span class="qa-a-badge">SDMIM Cevabı &middot; Dr. Mimar Serkan Duman</span>'
      + '    </div>'
      + '    <div class="qa-a-body">' + renderAnswerParagraphs(item.answer) + '</div>'
      +      videoHtml
      +      relatedHtml
      + '    <div class="qa-a-bar">'
      + '      <button type="button" class="qa-action-btn' + (aLiked ? ' is-liked' : '') + '" data-action="like-a" data-id="' + escapeHtml(item.id) + '" title="Cevabı beğen">' + ICON_HEART + ' Cevabı Beğen (<span data-alikes="' + escapeHtml(item.id) + '">' + aLikes + '</span>)</button>'
      + '      <button type="button" class="qa-followup-btn" data-action="ask-followup" data-parent-id="' + escapeHtml(rootId || item.id) + '" data-parent-q="' + escapeHtml(item.question) + '">&#8627; Bu soru üzerine devam suali sor</button>'
      + '    </div>'
      + '  </div>'
      + '</article>';

    return html;
  }

  function renderCategories() {
    var wrap = document.getElementById('qaCategories');
    if (!wrap) return;
    var html = '<button type="button" class="qa-cat-btn' + (state.activeCategory === 'all' ? ' is-active' : '') + '" data-cat="all">Tümü</button>';
    state.categories.forEach(function (c) {
      html += '<button type="button" class="qa-cat-btn' + (state.activeCategory === c.id ? ' is-active' : '') + '" data-cat="' + escapeHtml(c.id) + '">' + escapeHtml(c.label) + '</button>';
    });
    wrap.innerHTML = html;

    var selectEl = document.getElementById('qaFormCategory');
    if (selectEl && selectEl.options.length <= 1) {
      state.categories.forEach(function (c) {
        var opt = document.createElement('option');
        opt.value = c.label;
        opt.textContent = c.label;
        selectEl.appendChild(opt);
      });
    }
  }

  function matchesSearch(item, q) {
    if (!q) return true;
    var hay = (item.question + ' ' + item.answer + ' ' + item.author + ' ' + (item.city || '')).toLocaleLowerCase('tr-TR');
    if (hay.indexOf(q) !== -1) return true;
    if (item.followups && item.followups.length) {
      for (var i = 0; i < item.followups.length; i++) {
        var f = item.followups[i];
        var fHay = (f.question + ' ' + f.answer + ' ' + f.author + ' ' + (f.city || '')).toLocaleLowerCase('tr-TR');
        if (fHay.indexOf(q) !== -1) return true;
      }
    }
    return false;
  }

  function renderList() {
    var listEl = document.getElementById('qaList');
    if (!listEl) return;

    var q = state.searchQuery.trim().toLocaleLowerCase('tr-TR');
    var filtered = state.questions.filter(function (item) {
      if (state.activeCategory !== 'all' && item.category !== state.activeCategory) return false;
      return matchesSearch(item, q);
    });

    filtered.sort(function (a, b) {
      if (state.sortBy === 'views') {
        return getCount(b, 'views') - getCount(a, 'views');
      }
      if (state.sortBy === 'likes') {
        var la = getCount(a, 'questionLikes') + getCount(a, 'answerLikes');
        var lb = getCount(b, 'questionLikes') + getCount(b, 'answerLikes');
        return lb - la;
      }
      return String(b.date || '').localeCompare(String(a.date || ''));
    });

    if (!filtered.length) {
      listEl.innerHTML = '<div class="qa-empty">Aradığınız ölçüte uygun bir sual bulunamadı. Dilerseniz üstteki <strong>Soru Sor</strong> butonundan kendi sualinizi iletebilirsiniz.</div>';
      return;
    }

    var totalCount = filtered.length;
    var sliceEnd = q ? totalCount : Math.min(state.visibleCount, totalCount);
    var visibleItems = filtered.slice(0, sliceEnd);

    var out = visibleItems.map(function (item) {
      var threadHtml = '<div class="qa-thread">' + renderItemHtml(item, false, item.id);
      if (item.followups && item.followups.length) {
        threadHtml += '<div class="qa-followups">';
        item.followups.forEach(function (f) {
          threadHtml += '<div class="qa-followup-row"><span class="qa-followup-arrow" aria-hidden="true">&#8627;</span>' + renderItemHtml(f, true, item.id) + '</div>';
        });
        threadHtml += '</div>';
      }
      threadHtml += '</div>';
      return threadHtml;
    }).join('');

    if (sliceEnd < totalCount) {
      out += '<div class="qa-more-wrap"><button type="button" class="qa-more-btn" data-action="load-more">Daha Fazla Sual Göster (' + sliceEnd + ' / ' + totalCount + ')</button></div>';
    }

    listEl.innerHTML = out;
  }

  function findItemById(id) {
    for (var i = 0; i < state.questions.length; i++) {
      var q = state.questions[i];
      if (q.id === id) return q;
      if (q.followups) {
        for (var j = 0; j < q.followups.length; j++) {
          if (q.followups[j].id === id) return q.followups[j];
        }
      }
    }
    return null;
  }

  function toggleItem(id, forceOpen) {
    var article = document.getElementById(id);
    if (!article) return;
    var isOpen = article.classList.contains('is-open');
    var nextOpen = typeof forceOpen === 'boolean' ? forceOpen : !isOpen;
    article.classList.toggle('is-open', nextOpen);

    var trigger = article.querySelector('.qa-q-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');

    var toggleText = article.querySelector('.qa-toggle-text');
    if (toggleText) toggleText.textContent = nextOpen ? 'Gizle' : 'Cevabı Gör';

    if (nextOpen && !state.userState.viewed[id]) {
      state.userState.viewed[id] = true;
      sendStatEvent(id, 'views', 1);
      saveUserState();
      var item = findItemById(id);
      var viewsEl = article.querySelector('[data-views="' + id + '"]');
      if (item && viewsEl) {
        viewsEl.textContent = String(getCount(item, 'views'));
      }
    }
  }

  function handleLike(id, type, btn) {
    var item = findItemById(id);
    if (!item) return;
    var key = type === 'q' ? 'qLiked' : 'aLiked';
    var metric = type === 'q' ? 'qLikes' : 'aLikes';
    var field = type === 'q' ? 'questionLikes' : 'answerLikes';
    var attr = type === 'q' ? 'data-qlikes' : 'data-alikes';

    var already = !!state.userState[key][id];
    if (already) {
      delete state.userState[key][id];
      sendStatEvent(id, metric, -1);
    } else {
      state.userState[key][id] = true;
      sendStatEvent(id, metric, 1);
    }
    saveUserState();

    btn.classList.toggle('is-liked', !already);
    var countSpan = btn.querySelector('[' + attr + '="' + id + '"]');
    if (countSpan) {
      countSpan.textContent = String(getCount(item, field));
    }
  }

  function handleCopyLink(id, btn) {
    var url = window.location.origin + window.location.pathname + '#' + id;
    var done = function () {
      btn.classList.add('is-copied');
      var lbl = btn.querySelector('.qa-copy-lbl');
      if (lbl) lbl.textContent = 'Kopyalandı';
      setTimeout(function () {
        btn.classList.remove('is-copied');
        if (lbl) lbl.textContent = 'Adresi Kopyala';
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else {
      var ta = document.createElement('textarea');
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  }

  // Modal Kontrolleri
  function openModal(parentId, parentQuestion) {
    var backdrop = document.getElementById('qaModalBackdrop');
    var titleEl = document.getElementById('qaModalTitle');
    var parentBanner = document.getElementById('qaParentBanner');
    var parentInput = document.getElementById('qaFormParentId');
    var parentQInput = document.getElementById('qaFormParentQ');
    var statusEl = document.getElementById('qaFormStatus');

    if (statusEl) {
      statusEl.className = 'qa-form-status';
      statusEl.textContent = '';
    }

    if (parentId) {
      titleEl.textContent = 'Devam Suali Sorun';
      parentInput.value = parentId;
      parentQInput.value = parentQuestion || '';
      var shortQ = (parentQuestion || '').length > 110 ? parentQuestion.slice(0, 110) + '...' : (parentQuestion || '');
      parentBanner.innerHTML = '<strong>&#8627; Bağlı Sual (' + escapeHtml(parentId) + '):</strong> ' + escapeHtml(shortQ);
      parentBanner.classList.add('is-visible');
    } else {
      titleEl.textContent = 'Sualinizi İletin';
      parentInput.value = '';
      parentQInput.value = '';
      parentBanner.classList.remove('is-visible');
      parentBanner.textContent = '';
    }

    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var backdrop = document.getElementById('qaModalBackdrop');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function bindEvents() {
    var catWrap = document.getElementById('qaCategories');
    if (catWrap) {
      catWrap.addEventListener('click', function (e) {
        var btn = e.target.closest('.qa-cat-btn');
        if (!btn) return;
        state.activeCategory = btn.getAttribute('data-cat') || 'all';
        state.visibleCount = PAGE_SIZE;
        renderCategories();
        renderList();
      });
    }

    var searchEl = document.getElementById('qaSearchInput');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.searchQuery = searchEl.value;
        renderList();
      });
    }

    var sortEl = document.getElementById('qaSortSelect');
    if (sortEl) {
      sortEl.addEventListener('change', function () {
        state.sortBy = sortEl.value;
        state.visibleCount = PAGE_SIZE;
        renderList();
      });
    }

    var listEl = document.getElementById('qaList');
    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-action');
        var id = btn.getAttribute('data-id');

        if (action === 'toggle') {
          toggleItem(id);
        } else if (action === 'like-q') {
          handleLike(id, 'q', btn);
        } else if (action === 'like-a') {
          handleLike(id, 'a', btn);
        } else if (action === 'copy-link') {
          handleCopyLink(id, btn);
        } else if (action === 'ask-followup') {
          openModal(btn.getAttribute('data-parent-id'), btn.getAttribute('data-parent-q'));
        } else if (action === 'load-more') {
          state.visibleCount += PAGE_SIZE;
          renderList();
        }
      });
    }

    var askBtn = document.getElementById('qaOpenModalBtn');
    if (askBtn) {
      askBtn.addEventListener('click', function () {
        openModal('', '');
      });
    }

    var closeBtn = document.getElementById('qaModalClose');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    var backdrop = document.getElementById('qaModalBackdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });

    var form = document.getElementById('qaAskForm');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var submitBtn = document.getElementById('qaSubmitBtn');
        var statusEl = document.getElementById('qaFormStatus');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Gönderiliyor...';
        statusEl.className = 'qa-form-status';

        var formData = new FormData(form);
        var payload = {};
        formData.forEach(function (v, k) { payload[k] = v; });

        var reqPromise;
        if (BACKEND_URL) {
          payload.action = 'submit';
          reqPromise = fetch(BACKEND_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          }).then(function (resp) {
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            return resp.json();
          });
        } else {
          reqPromise = fetch(FALLBACK_FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
          }).then(function (resp) {
            if (!resp.ok) throw new Error('HTTP ' + resp.status);
            return resp.json();
          });
        }

        reqPromise
          .then(function (res) {
            if (res && res.ok === false && res.error) {
              throw new Error(res.error);
            }
            statusEl.className = 'qa-form-status is-ok';
            statusEl.textContent = (res && res.message)
              ? res.message
              : 'Sualiniz ofisimize ulaştı. Editoryal değerlendirme ve cevabın hazırlanmasının ardından bu sayfada yayımlanacaktır.';
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sualimi Gönder';
          })
          .catch(function () {
            statusEl.className = 'qa-form-status is-err';
            statusEl.textContent = 'Gönderim esnasında geçici bir aksaklık oldu. Dilerseniz sualinizi doğrudan bilgi@sdmim.com adresine iletebilirsiniz.';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Sualimi Gönder';
          });
      });
    }
  }

  function openHashQuestionIfAny() {
    var hash = (window.location.hash || '').replace(/^#/, '');
    if (!hash) return;
    var el = document.getElementById(hash);
    if (!el && findItemById(hash)) {
      state.visibleCount = state.questions.length;
      renderList();
      el = document.getElementById(hash);
    }
    if (el) {
      toggleItem(hash, true);
      setTimeout(function () {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }

  function init() {
    bindEvents();
    var dataPromise = fetch(DATA_URL + '?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); });
    var statsPromise = BACKEND_URL
      ? fetch(BACKEND_URL + '?action=stats&t=' + Date.now()).then(function (r) { return r.json(); }).catch(function () { return {}; })
      : Promise.resolve({});

    Promise.all([dataPromise, statsPromise])
      .then(function (res) {
        var data = res[0] || {};
        state.categories = data.categories || [];
        state.questions = data.questions || [];
        state.liveStats = res[1] || {};
        renderCategories();
        renderList();
        openHashQuestionIfAny();
      })
      .catch(function () {
        var listEl = document.getElementById('qaList');
        if (listEl) {
          listEl.innerHTML = '<div class="qa-empty">Sualler yüklenirken geçici bir aksaklık oluştu. Lütfen sayfayı yenileyiniz.</div>';
        }
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
