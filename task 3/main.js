/* ============================
   GREYSTONE CAFÉ – MAIN JS
   ============================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- NAV SCROLL EFFECT ---
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // --- MOBILE NAV TOGGLE ---
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // --- MENU TABS ---
  const tabs   = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.menu__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const activePanel = document.getElementById('tab-' + target);
      activePanel.classList.add('active');
    });
  });

  // --- RESERVATION FORM ---
  const form        = document.getElementById('reserveForm');
  const successMsg  = document.getElementById('formSuccess');

  // Set min date to today
  const dateInput = document.getElementById('date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    const name   = form.name.value.trim();
    const email  = form.email.value.trim();
    const date   = form.date.value;
    const time   = form.time.value;
    const guests = form.guests.value;

    if (!name || !email || !date || !time || !guests) {
      shakeForm();
      return;
    }

    if (!isValidEmail(email)) {
      form.email.style.borderColor = '#E05A5A';
      form.email.focus();
      return;
    }

    // Simulate submission
    const submitBtn = form.querySelector('.btn--primary');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      form.reset();
      submitBtn.style.display = 'none';
      successMsg.classList.add('show');
    }, 1200);
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function shakeForm() {
    form.style.animation = 'shake 0.4s ease';
    setTimeout(() => form.style.animation = '', 400);
  }

  // Inject shake keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-6px); }
      40%, 80% { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(style);

  // Reset email error on input
  form.email.addEventListener('input', () => {
    form.email.style.borderColor = '';
  });

  // --- SCROLL FADE-UP ANIMATIONS ---
  const fadeEls = document.querySelectorAll(
    '.section__header, .menu__tabs, .menu__panel, .gallery__item, .reserve__info, .reserve__form, .footer__top'
  );

  fadeEls.forEach(el => el.classList.add('fade-up'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(el => observer.observe(el));

  // --- GALLERY LIGHTBOX (simple overlay) ---
  const galleryItems = document.querySelectorAll('.gallery__item');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const label = item.querySelector('span')?.textContent || 'Photo';
      showLightbox(label);
    });
  });

  function showLightbox(label) {
    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; background: rgba(17,17,16,0.95);
      display: flex; flex-direction: column; align-items: center;
      justify-content: center; z-index: 999; cursor: zoom-out;
      animation: fadeIn 0.25s ease;
    `;

    const style2 = document.createElement('style');
    style2.textContent = `@keyframes fadeIn { from { opacity:0 } to { opacity:1 } }`;
    document.head.appendChild(style2);

    overlay.innerHTML = `
      <p style="color:#C8A96E; font-family:'DM Sans',sans-serif;
        font-size:0.65rem; letter-spacing:0.18em; text-transform:uppercase;
        margin-bottom:1rem;">${label}</p>
      <div style="width:min(80vw,600px); height:min(60vh,400px);
        background:#2A2A28; border-radius:2px; display:flex;
        align-items:center; justify-content:center;">
        <p style="color:#6B6B68; font-size:0.75rem; letter-spacing:0.12em;
          text-transform:uppercase; font-family:'DM Sans',sans-serif;">
          Replace with actual photo
        </p>
      </div>
      <p style="color:#3A3A38; margin-top:1.5rem; font-size:0.7rem;
        font-family:'DM Sans',sans-serif; letter-spacing:0.1em;">
        Click anywhere to close
      </p>
    `;

    overlay.addEventListener('click', () => {
      overlay.style.opacity = '0';
      overlay.style.transition = 'opacity 0.2s ease';
      setTimeout(() => overlay.remove(), 200);
    });

    document.body.appendChild(overlay);
  }

  // --- ACTIVE NAV LINK ON SCROLL ---
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav__links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) {
        current = sec.getAttribute('id');
      }
    });

    navAnchors.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current ? 'var(--ink)' : '';
    });
  }, { passive: true });

});
