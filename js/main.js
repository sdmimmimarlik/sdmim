// SDMIM Main Client Script
document.addEventListener('DOMContentLoaded', () => {
  // Image Protection Shield (Sağ tık ve sürükleme engeli)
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

    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Görsel Galerisi');
    modal.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Kapat">&times;</button>
      <button type="button" class="lightbox-nav-btn lightbox-prev" aria-label="Önceki Görsel">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <div class="lightbox-content-wrap">
        <img src="" alt="" draggable="false">
        <div class="lightbox-meta-bar">
          <div class="lightbox-caption"></div>
          <div class="lightbox-counter">1 / 1</div>
        </div>
      </div>
      <button type="button" class="lightbox-nav-btn lightbox-next" aria-label="Sonraki Görsel">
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
    btn.addEventListener('click', function() {
      var item = this.closest('.faq-item');
      if (item) {
        item.classList.toggle('active');
      }
    });
  });
});
