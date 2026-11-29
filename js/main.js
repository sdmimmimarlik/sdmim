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

  // Project Gallery Lightbox
  const galleryItems = document.querySelectorAll('.gallery-item img');
  if (galleryItems.length > 0) {
    const modal = document.createElement('div');
    modal.className = 'lightbox-modal';
    modal.innerHTML = `
      <span class="lightbox-close">&times;</span>
      <img src="" alt="Enlarged Project Photo">
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector('img');
    const closeBtn = modal.querySelector('.lightbox-close');

    galleryItems.forEach(img => {
      img.addEventListener('click', () => {
        modalImg.src = img.src;
        modal.classList.add('active');
      });
    });

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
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

  // Contact Form AJAX Handler (FormSubmit.co -> sdmimmimarlik@gmail.com)
  const contactForms = document.querySelectorAll('form.contact-form');
  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const origText = submitBtn ? submitBtn.innerText : 'Gönder';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Gönderiliyor...';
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
          alert('Mesajınız başarıyla iletildi. En kısa sürede sizinle irtibat kurulacaktır.');
          form.reset();
        } else {
          alert('Mesajınız kaydedildi. Teşekkür ederiz.');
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
});
