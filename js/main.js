// SDMIM Main Client Script
document.addEventListener('DOMContentLoaded', () => {
  // Image Protection Shield (Sağ tık, sürükleme ve kaydetme engeli)
  document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG' || e.target.closest('.gallery-item') || e.target.closest('.lightbox-modal') || e.target.closest('.home-circles')) {
      e.preventDefault();
      return false;
    }
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
      return false;
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      return false;
    }
  });

  document.querySelectorAll('img').forEach(img => {
    img.setAttribute('draggable', 'false');
    img.style.webkitTouchCallout = 'none';
    img.style.userSelect = 'none';
  });

  // Mobile touch support for hover circles
  const touchCircles = document.querySelectorAll('.about-circle-wrapper, .home-circle-card');
  touchCircles.forEach(card => {
    card.addEventListener('touchstart', (e) => {
      // allow touch to toggle overlay
      card.classList.toggle('touch-active');
    }, { passive: true });
  });

  // Project Gallery Lightbox (Sağa-Sola İntikal Eden Tam Ekran Galeri)
  const galleryImgs = document.querySelectorAll('.gallery-item img, .project-gallery-grid img, .material-dual-images img');
  if (galleryImgs.length > 0) {
    let currentGallery = [];
    let currentIndex = 0;

    const lbLang = ((document.documentElement.lang || '').toLowerCase().startsWith('ar') || (window.location.pathname || '').includes('/projeler-ar/'))
      ? 'ar'
      : (((document.documentElement.lang || '').toLowerCase().startsWith('en') || (window.location.pathname || '').includes('/projeler-en/')) ? 'en' : 'tr');
    const lbLegalText = {
      tr: '© Dr. Mimar Serkan Duman · SDMIM — 5846 s. FSEK kapsamında koruma altındadır. İzinsiz indirme, ölçülendirme ve yapay zekâ ile çoğaltma yasaktır.',
      en: '© Dr. Serkan Duman · SDMIM — Protected by copyright (Law No. 5846). Unauthorized downloading, scaling, or AI reproduction is strictly prohibited.',
      ar: '© د. سركان دومان · SDMIM — محمي بحقوق التأليف. يُحظر التنزيل أو استخراج القياسات أو النسخ بالذكاء الاصطناعي دون إذن.'
    }[lbLang];

    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Proje Galerisi');
    modal.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Kapat">&times;</button>
      <button type="button" class="lightbox-nav-btn lightbox-prev" aria-label="Önceki">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <div class="lightbox-content-wrap">
        <img src="" alt="" draggable="false">
        <div class="lightbox-meta-bar">
          <div class="lightbox-caption"></div>
          <div class="lightbox-counter">1 / 1</div>
        </div>
        <div class="lightbox-copyright-bar" ${lbLang === 'ar' ? 'dir="rtl"' : ''} style="margin-top:8px; font-size:11.5px; color:rgba(255,255,255,0.72); text-align:center; line-height:1.45; max-width:760px;">${lbLegalText}</div>
      </div>
      <button type="button" class="lightbox-nav-btn lightbox-next" aria-label="Sonraki">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
      </button>
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('.lightbox-content-wrap img');
    const closeBtn = modal.querySelector('.lightbox-close');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');
    const captionEl = modal.querySelector('.lightbox-caption');
    const counterEl = modal.querySelector('.lightbox-counter');

    function updateView(idx) {
      if (!currentGallery.length) return;
      if (idx < 0) idx = currentGallery.length - 1;
      if (idx >= currentGallery.length) idx = 0;
      currentIndex = idx;

      const item = currentGallery[currentIndex];
      modalImg.style.opacity = '0.4';
      modalImg.src = item.src;
      modalImg.alt = item.alt || 'SDMIM Görsel';
      captionEl.innerText = item.alt || '';
      counterEl.innerText = (currentIndex + 1) + ' / ' + currentGallery.length;

      if (currentGallery.length <= 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
      } else {
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';
      }

      modalImg.onload = () => {
        modalImg.style.opacity = '1';
      };

      if (currentGallery.length > 1) {
        const nextIdx = (currentIndex + 1) % currentGallery.length;
        const prevIdx = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
        const p1 = new Image(); p1.src = currentGallery[nextIdx].src;
        const p2 = new Image(); p2.src = currentGallery[prevIdx].src;
      }
    }

    function openLightbox(clickedImg) {
      const container = clickedImg.closest('.project-gallery-grid') || clickedImg.closest('.material-dual-images') || document;
      const imgsInGroup = Array.from(container.querySelectorAll('.gallery-item img, .project-gallery-grid img, .material-dual-images img'));

      currentGallery = imgsInGroup.map(img => ({
        src: img.src,
        alt: img.alt || ''
      }));

      const foundIdx = currentGallery.findIndex(i => i.src === clickedImg.src);
      currentIndex = foundIdx >= 0 ? foundIdx : 0;

      updateView(currentIndex);
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    galleryImgs.forEach(img => {
      img.style.cursor = 'pointer';
      img.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(img);
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateView(currentIndex - 1);
    });
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      updateView(currentIndex + 1);
    });

    modalImg.addEventListener('click', (e) => {
      e.stopPropagation();
      updateView(currentIndex + 1);
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('lightbox-content-wrap')) {
        closeLightbox();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('active')) return;
      if (e.key === 'ArrowRight' || e.key === 'Right') {
        updateView(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'Left') {
        updateView(currentIndex - 1);
      } else if (e.key === 'Escape' || e.key === 'Esc') {
        closeLightbox();
      }
    });

    let touchStartX = 0;
    let touchStartY = 0;
    modal.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    modal.addEventListener('touchend', (e) => {
      const diffX = e.changedTouches[0].screenX - touchStartX;
      const diffY = e.changedTouches[0].screenY - touchStartY;

      if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0) {
          updateView(currentIndex + 1);
        } else {
          updateView(currentIndex - 1);
        }
      }
    }, { passive: true });
  }

  // Blog Search Filter
  const searchInput = document.getElementById('blogSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      const cards = document.querySelectorAll('.blog-card');
      cards.forEach(card => {
        const title = card.querySelector('.blog-card-title').innerText.toLowerCase();
        if (!q || title.includes(q)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  }

  // Contact Form AJAX Handler (FormSubmit.co -> sdmimmimarlik@gmail.com, TR/EN/AR)
  const contactForms = document.querySelectorAll('form.contact-form');
  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const htmlLang = (document.documentElement.lang || '').toLowerCase();
      const path = (window.location.pathname || '').toLowerCase();
      const lang = htmlLang.startsWith('ar') || path.includes('ar-') || path.endsWith('/ar.html') ? 'ar'
                 : (htmlLang.startsWith('en') || path.includes('/en.html') || path.endsWith('/contact.html') ? 'en' : 'tr');

      const i18n = {
        tr: {
          sending: 'Gönderiliyor...',
          ok: 'Mesajınız başarıyla iletildi. En kısa sürede sizinle irtibat kurulacaktır.',
          saved: 'Mesajınız kaydedildi. Teşekkür ederiz.'
        },
        en: {
          sending: 'Sending...',
          ok: 'Your message has been sent successfully. Our studio will contact you shortly.',
          saved: 'Your message has been received. Thank you.'
        },
        ar: {
          sending: 'جارٍ الإرسال...',
          ok: 'تم إرسال رسالتكم بنجاح. سيتواصل معكم مكتبنا في أقرب وقت.',
          saved: 'تم استلام رسالتكم. شكراً لتواصلكم.'
        }
      }[lang];

      const submitBtn = form.querySelector('button[type="submit"]');
      const origText = submitBtn ? submitBtn.innerText : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = i18n.sending;
      }

      const formData = new FormData(form);
      fetch('https://formsubmit.co/ajax/sdmimmimarlik@gmail.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      })
      .then(res => res.json())
      .then(data => {
        if (data.success === 'true' || data.success === true) {
          alert(i18n.ok);
          form.reset();
        } else {
          alert(i18n.saved);
          form.reset();
        }
      })
      .catch(err => {
        // Fallback: If network or fetch is blocked, submit form normally
        form.submit();
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = origText;
        }
      });
    });
  });

  // FAQ Accordion Toggle
  document.querySelectorAll('.faq-question').forEach(function(btn) {
    var initItem = btn.closest('.faq-item');
    btn.setAttribute('aria-expanded', initItem && initItem.classList.contains('active') ? 'true' : 'false');
    btn.addEventListener('click', function() {
      var item = this.closest('.faq-item');
      if (item) {
        var isOpen = item.classList.toggle('active');
        this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }
    });
  });

  // Blog Post Social Share Bar (Otomatik TR / EN / AR)
  const postContent = document.querySelector('.post-container .post-content');
  if (postContent && !document.querySelector('.post-share-bar')) {
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    const pathname = window.location.pathname || '';
    const lang = (htmlLang.startsWith('ar') || pathname.includes('/post-ar/'))
      ? 'ar'
      : ((htmlLang.startsWith('en') || pathname.includes('/post-en/')) ? 'en' : 'tr');

    const labels = {
      tr: { title: 'Bu Yazıyı Paylaş', copy: 'Bağlantıyı Kopyala', copied: 'Kopyalandı ✓' },
      en: { title: 'Share This Article', copy: 'Copy Link', copied: 'Copied ✓' },
      ar: { title: 'مشاركة هذا المقال', copy: 'نسخ الرابط', copied: 'تم النسخ ✓' }
    }[lang];

    const h1El = document.querySelector('.post-header h1');
    const pageTitle = h1El ? h1El.textContent.trim() : document.title;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const shareUrl = (canonicalEl && canonicalEl.href) ? canonicalEl.href : window.location.href;
    const encUrl = encodeURIComponent(shareUrl);
    const encTitle = encodeURIComponent(pageTitle);
    const encWa = encodeURIComponent(pageTitle + '\n' + shareUrl);

    const shareBar = document.createElement('div');
    shareBar.className = 'post-share-bar';
    shareBar.setAttribute('aria-label', labels.title);
    shareBar.innerHTML = `
      <span class="post-share-label">${labels.title}</span>
      <div class="post-share-buttons">
        <a class="post-share-btn" href="https://twitter.com/intent/tweet?text=${encTitle}&url=${encUrl}&via=sdmim" target="_blank" rel="noopener noreferrer" aria-label="X">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          <span>X</span>
        </a>
        <a class="post-share-btn" href="https://wa.me/?text=${encWa}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zm-8.46 18.32h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.87 9.87 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.87-9.89 9.87zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>
          <span>WhatsApp</span>
        </a>
        <a class="post-share-btn" href="https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
          <span>LinkedIn</span>
        </a>
        <a class="post-share-btn" href="https://www.facebook.com/sharer/sharer.php?u=${encUrl}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z"/></svg>
          <span>Facebook</span>
        </a>
        <button type="button" class="post-share-btn post-share-copy" aria-label="${labels.copy}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
          <span>${labels.copy}</span>
        </button>
      </div>
    `;

    postContent.insertAdjacentElement('afterend', shareBar);

    const copyBtn = shareBar.querySelector('.post-share-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const span = copyBtn.querySelector('span');
        const done = () => {
          copyBtn.classList.add('copied');
          if (span) span.textContent = labels.copied;
          setTimeout(() => {
            copyBtn.classList.remove('copied');
            if (span) span.textContent = labels.copy;
          }, 2400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(done).catch(() => {
            window.prompt(labels.copy, shareUrl);
          });
        } else {
          window.prompt(labels.copy, shareUrl);
        }
      });
    }
  }

  // Web -> SDMIM WhatsApp Asistani Baglam Koprusu (TR / EN / AR)
  (function initWhatsappAssistantBridge() {
    const pathname = window.location.pathname || '';
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    const lang = (htmlLang.startsWith('ar') || pathname.includes('/projeler-ar/') || pathname.includes('/ar-'))
      ? 'ar'
      : ((htmlLang.startsWith('en') || pathname.includes('/projeler-en/')) ? 'en' : 'tr');

    const isProjectPage = /\/projeler(-en|-ar)?\/[^/]+\.html$/i.test(pathname);
    const h1El = document.querySelector('h1');
    const cleanTitle = (h1El ? h1El.textContent : document.title || '').replace(/\s+/g, ' ').trim();
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const pageUrl = (canonicalEl && canonicalEl.href) ? canonicalEl.href : window.location.href;

    const buildMsg = () => {
      if (isProjectPage && cleanTitle) {
        if (lang === 'en') return `Hello SDMIM, I would like to inquire about the "${cleanTitle}" project.\n${pageUrl}`;
        if (lang === 'ar') return `السلام عليكم SDMIM، أود الاستفسار عن مشروع "${cleanTitle}".\n${pageUrl}`;
        return `Merhaba SDMIM, "${cleanTitle}" projesi hakkında bilgi ve ön istişare almak istiyorum.\n${pageUrl}`;
      }
      if (lang === 'en') return `Hello SDMIM, I am reaching out from sdmim.com regarding an architectural inquiry.\n${pageUrl}`;
      if (lang === 'ar') return `السلام عليكم SDMIM، أتواصل معكم من موقع sdmim.com بخصوص استشارة معمارية.\n${pageUrl}`;
      return `Merhaba SDMIM, sdmim.com üzerinden mimarî proje istişaresi için ulaşıyorum.\n${pageUrl}`;
    };

    const encodedMsg = encodeURIComponent(buildMsg());
    const waHref = `https://wa.me/905530648444?text=${encodedMsg}`;

    // 1) Mevcut bos WhatsApp baglarini sayfa baglamiyla zenginlestir
    document.querySelectorAll('a[href*="wa.me/905530648444"], a[href*="whatsapp.com/send"]').forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (!/[?&]text=/i.test(href) && href.includes('905530648444')) {
        a.setAttribute('href', waHref);
      }
    });

    // 2) Proje sayfalarindaki CTA bandina baglamli WhatsApp Asistani butonu ekle (yoksa)
    if (isProjectPage) {
      const ctaBand = document.querySelector('.project-cta-band');
      if (ctaBand && !ctaBand.querySelector('a[href*="wa.me"], a[href*="whatsapp.com"]')) {
        const btnWrap = ctaBand.querySelector('div:last-child');
        if (btnWrap) {
          const waLabel = lang === 'en' ? 'Ask via WhatsApp' : (lang === 'ar' ? 'استشارة عبر واتساب' : 'WhatsApp ile Sor');
          const waBtn = document.createElement('a');
          waBtn.href = waHref;
          waBtn.target = '_blank';
          waBtn.rel = 'noopener noreferrer';
          waBtn.className = 'sdmim-wa-context-btn';
          waBtn.textContent = waLabel;
          waBtn.style.cssText = 'display:inline-block;padding:11px 18px;background:#1f3d2b;color:#fff;border:1px solid #1f3d2b;text-decoration:none;font-size:13.5px;font-weight:600;border-radius:4px;';
          btnWrap.appendChild(waBtn);
        }
      }
    }
  })();

  // Dokunmatik (Tablet & Telefon) Açılır Menü (Doğal Yapı Rehberi ▾) Kontrolü
  (() => {
    const dropdowns = Array.from(document.querySelectorAll('.nav-links li.nav-dropdown'));
    if (!dropdowns.length) return;

    const isTouchLike = () => window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth <= 1024;
    const closeAll = (except) => {
      dropdowns.forEach((dd) => {
        if (dd !== except) {
          dd.classList.remove('is-open');
          const trig = dd.querySelector(':scope > a');
          if (trig) trig.setAttribute('aria-expanded', 'false');
        }
      });
    };

    dropdowns.forEach((dd) => {
      if (dd.dataset.sdmimDdBound === '1') return;
      dd.dataset.sdmimDdBound = '1';
      const trigger = dd.querySelector(':scope > a');
      const menu = dd.querySelector(':scope > .nav-dropdown-menu');
      if (!trigger || !menu) return;
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');

      trigger.addEventListener('click', (e) => {
        if (!isTouchLike()) return;
        e.preventDefault();
        const willOpen = !dd.classList.contains('is-open');
        closeAll(dd);
        dd.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
          menu.style.left = '0';
          menu.style.right = 'auto';
          const rect = menu.getBoundingClientRect();
          if (rect.right > window.innerWidth - 12) {
            menu.style.left = 'auto';
            menu.style.right = '0';
          }
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-links li.nav-dropdown')) closeAll(null);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll(null);
    });
  })();

  // Site Geneli Mobil Üst Şerit + Kaydırınca Gizlenen Bar + Açılır Çekmece Menü (TR / EN / AR)
  (() => {
    const header = document.querySelector('header.site-header');
    if (!header || header.classList.contains('sdmim-mob-ready')) return;
    const headerMeta = header.querySelector('.header-meta');
    const navLinksEl = header.querySelector('.header-nav .nav-links');
    if (!headerMeta || !navLinksEl) return;

    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    const pathname = (window.location.pathname || '').toLowerCase();
    const isAr = htmlLang.startsWith('ar') || document.documentElement.dir === 'rtl' || pathname.includes('/ar-') || pathname.endsWith('/ar.html') || pathname.includes('/projeler-ar/');
    const isEn = !isAr && (htmlLang.startsWith('en') || pathname.endsWith('/en.html') || pathname.includes('/projeler-en/'));
    const ui = isAr
      ? { menu: 'القائمة ☰', close: 'إغلاق', navAria: 'القائمة الرئيسية', zisofa: 'ZISOFA ↗' }
      : (isEn
        ? { menu: 'Menu ☰', close: 'Close', navAria: 'Main Navigation', zisofa: 'ZISOFA ↗' }
        : { menu: 'Menü ☰', close: 'Kapat', navAria: 'Ana Menü', zisofa: 'ZISOFA ↗' });

    // 1) Üst şeride yalnız 3 çizgili menü simgesini ekle (metinsiz)
    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'sdmim-mob-menu-btn';
    menuBtn.setAttribute('aria-label', ui.navAria);
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-controls', 'sdmimMobDrawer');
    menuBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    headerMeta.appendChild(menuBtn);

    // 2) Karartma perdesi ve yan çekmeceyi oluştur
    const backdrop = document.createElement('div');
    backdrop.className = 'sdmim-mob-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    const drawer = document.createElement('aside');
    drawer.id = 'sdmimMobDrawer';
    drawer.className = 'sdmim-mob-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-modal', 'true');
    drawer.setAttribute('aria-label', ui.navAria);
    drawer.setAttribute('aria-hidden', 'true');

    const head = document.createElement('div');
    head.className = 'sdmim-mob-drawer-head';
    head.innerHTML = `<span class="sdmim-mob-drawer-brand">SDMIM</span><button type="button" class="sdmim-mob-drawer-close" aria-label="${ui.close}">&times;</button>`;

    const origLang = header.querySelector('.lang-selector, .lang-pill');
    let langBar = null;
    if (origLang) {
      langBar = document.createElement('div');
      langBar.className = 'sdmim-mob-drawer-lang';
      langBar.innerHTML = origLang.innerHTML;
    }

    const body = document.createElement('div');
    body.className = 'sdmim-mob-drawer-body';
    const list = document.createElement('ul');
    list.className = 'sdmim-mob-nav-list';

    Array.from(navLinksEl.children).forEach((li) => {
      if (li.tagName !== 'LI') return;
      const item = document.createElement('li');
      item.className = 'sdmim-mob-nav-item';

      const subMenu = li.querySelector(':scope > .nav-dropdown-menu');
      const mainLink = li.querySelector(':scope > a');

      if (subMenu && mainLink) {
        // Alt menülü başlık: üst başlık + tek dokunuşluk açık ve girintili alt öğeler
        const groupTitle = document.createElement('a');
        groupTitle.className = 'sdmim-mob-nav-group-title';
        groupTitle.href = mainLink.getAttribute('href') || '#';
        groupTitle.textContent = mainLink.textContent.trim();
        item.appendChild(groupTitle);

        const subUl = document.createElement('ul');
        subUl.className = 'sdmim-mob-sublist';
        Array.from(subMenu.querySelectorAll('li > a')).forEach((subA) => {
          const subLi = document.createElement('li');
          const a = document.createElement('a');
          a.href = subA.getAttribute('href') || '#';
          if (subA.classList.contains('active')) a.classList.add('active');
          const subSpan = subA.querySelector('.nav-dropdown-sub');
          const descText = subSpan ? subSpan.textContent.trim() : '';
          const titleClone = subA.cloneNode(true);
          const cloneSub = titleClone.querySelector('.nav-dropdown-sub');
          if (cloneSub) cloneSub.remove();
          const titleText = titleClone.textContent.trim();
          a.textContent = titleText;
          if (descText) {
            const desc = document.createElement('span');
            desc.className = 'sdmim-mob-sub-desc';
            desc.textContent = descText;
            a.appendChild(desc);
          }
          subLi.appendChild(a);
          subUl.appendChild(subLi);
        });
        item.appendChild(subUl);
      } else if (mainLink) {
        const a = document.createElement('a');
        a.className = 'sdmim-mob-nav-link';
        if (mainLink.classList.contains('active')) a.classList.add('active');
        a.href = mainLink.getAttribute('href') || '#';
        a.textContent = mainLink.textContent.trim();
        item.appendChild(a);
      }
      list.appendChild(item);
    });
    body.appendChild(list);

    // 3) Alt bölüm: ZISOFA ve Sosyal Medya ikonları
    const foot = document.createElement('div');
    foot.className = 'sdmim-mob-drawer-foot';

    const origZisofa = header.querySelector('.zisofa-badge, .header-zisofa');
    if (origZisofa) {
      const zLink = document.createElement('a');
      zLink.className = 'sdmim-mob-drawer-zisofa';
      zLink.href = origZisofa.getAttribute('href') || 'https://www.zisofa.com/';
      zLink.target = '_blank';
      zLink.rel = 'noopener noreferrer';
      zLink.textContent = ui.zisofa;
      foot.appendChild(zLink);
    }

    const origSocial = header.querySelector('.social-strip');
    if (origSocial) {
      const sWrap = document.createElement('div');
      sWrap.className = 'sdmim-mob-drawer-social';
      Array.from(origSocial.querySelectorAll('a')).forEach((sa) => {
        sWrap.appendChild(sa.cloneNode(true));
      });
      foot.appendChild(sWrap);
    }

    drawer.appendChild(head);
    if (langBar) drawer.appendChild(langBar);
    drawer.appendChild(body);
    drawer.appendChild(foot);
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
    header.classList.add('sdmim-mob-ready');

    const closeBtn = head.querySelector('.sdmim-mob-drawer-close');
    let isOpen = false;

    const setDrawer = (open) => {
      isOpen = !!open;
      drawer.classList.toggle('is-open', isOpen);
      backdrop.classList.toggle('is-open', isOpen);
      document.body.classList.toggle('sdmim-mob-drawer-open', isOpen);
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      backdrop.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      if (isOpen) header.classList.remove('is-hidden');
    };

    menuBtn.addEventListener('click', () => setDrawer(!isOpen));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    backdrop.addEventListener('click', () => setDrawer(false));
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) setDrawer(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) setDrawer(false);
    });

    // 4) Aşağı kaydırınca üst barı zarifçe gizle, yukarı çıkınca geri getir (Headroom)
    const isStudioPage = !!document.getElementById('sdmimHomeStudio');
    if (!isStudioPage) {
      let lastY = window.scrollY || 0;
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = window.scrollY || 0;
          if (window.innerWidth <= 960 && !isOpen) {
            if (y <= 24) {
              header.classList.remove('is-hidden');
            } else if (y > 64 && y - lastY > 6) {
              header.classList.add('is-hidden');
            } else if (lastY - y > 6) {
              header.classList.remove('is-hidden');
            }
          } else {
            header.classList.remove('is-hidden');
          }
          lastY = y;
          ticking = false;
        });
      }, { passive: true });
    }
  })();

  // Hafif Tıklamalı YouTube Saha ve Söyleşi Videoları (Facade -> Iframe)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.yt-facade-trigger[data-yt-id]');
    if (!btn) return;
    const vid = btn.getAttribute('data-yt-id');
    const title = btn.getAttribute('data-yt-title') || 'SDMIM Video';
    if (!vid || !/^[A-Za-z0-9_-]{8,15}$/.test(vid)) return;
    const iframe = document.createElement('iframe');
    iframe.className = 'yt-facade-frame';
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + vid + '?autoplay=1&rel=0';
    iframe.title = title;
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
  });
});
