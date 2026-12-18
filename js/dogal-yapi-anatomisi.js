(function() {
  var lang = (document.documentElement.lang || 'tr').toLowerCase().slice(0, 2);
  var labels = {
    tr: { show: 'İşaretleri Göster', hide: 'İşaretleri Gizle' },
    en: { show: 'Show Callouts', hide: 'Hide Callouts' },
    ar: { show: 'إظهار الإشارات', hide: 'إخفاء الإشارات' }
  };
  var txt = labels[lang] || labels.tr;

  document.querySelectorAll('.plate-card').forEach(function(card) {
    var stage = card.querySelector('.plate-stage');
    var groups = card.querySelectorAll('.callout-group');
    var pills = card.querySelectorAll('.callout-pill');
    var notes = card.querySelectorAll('.plate-note');
    var lockedKey = null;

    function setActive(key) {
      if (!key) {
        stage.classList.remove('has-active');
        groups.forEach(function(g) { g.classList.remove('is-active'); });
        pills.forEach(function(p) { p.classList.remove('is-active'); });
        notes.forEach(function(n) { n.classList.remove('is-active'); });
        return;
      }
      stage.classList.add('has-active');
      groups.forEach(function(g) { g.classList.toggle('is-active', g.getAttribute('data-key') === key); });
      pills.forEach(function(p) { p.classList.toggle('is-active', p.getAttribute('data-key') === key); });
      notes.forEach(function(n) { n.classList.toggle('is-active', n.getAttribute('data-key') === key); });
    }

    pills.forEach(function(pill) {
      var key = pill.getAttribute('data-key');
      pill.addEventListener('mouseenter', function() { if (!lockedKey) setActive(key); });
      pill.addEventListener('mouseleave', function() { if (!lockedKey) setActive(null); });
      pill.addEventListener('click', function(e) {
        e.stopPropagation();
        lockedKey = (lockedKey === key) ? null : key;
        setActive(lockedKey);
      });
    });

    notes.forEach(function(note) {
      var key = note.getAttribute('data-key');
      note.addEventListener('mouseenter', function() { if (!lockedKey) setActive(key); });
      note.addEventListener('mouseleave', function() { if (!lockedKey) setActive(null); });
      note.addEventListener('click', function() {
        lockedKey = (lockedKey === key) ? null : key;
        setActive(lockedKey);
      });
    });

    stage.addEventListener('click', function() {
      if (lockedKey) {
        lockedKey = null;
        setActive(null);
      }
    });

    var toggleBtn = card.querySelector('.plate-toggle-btn');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function() {
        var hidden = stage.classList.toggle('annotations-hidden');
        toggleBtn.textContent = hidden ? txt.show : txt.hide;
      });
    }
  });
})();
