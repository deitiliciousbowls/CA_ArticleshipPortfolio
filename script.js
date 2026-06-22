/* ══════════════════════════════════════════════════════════════
   ADITYA DNYANESHWAR JADHAV — PORTFOLIO  |  script.js
══════════════════════════════════════════════════════════════ */

/* ── PRELOADER ───────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
      // Trigger initial reveals after preloader
      triggerReveal();
    }
  }, 2400);
});

/* ── CUSTOM CURSOR ───────────────────────────────────────────── */
(function initCursor() {
  const dot = document.getElementById('cursor-dot');
  const outline = document.getElementById('cursor-outline');
  if (!dot || !outline) return;

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  function animateOutline() {
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;
    outline.style.left = outlineX + 'px';
    outline.style.top  = outlineY + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Hover effect on interactive elements
  const hoverTargets = 'a, button, .skills-tab, .highlight-item, .project-card, .cert-card, .achievement-card, .edu-card, .about-card, .timeline-content, .contact-info-item';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();

/* ── NAVBAR ──────────────────────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll state
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
    toggleBackToTop();
  });

  // Hamburger toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Close mobile menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Active nav link on scroll
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
})();

/* ── BACK TO TOP ─────────────────────────────────────────────── */
function toggleBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 400);
}
document.getElementById('back-to-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── HERO PARTICLES ──────────────────────────────────────────── */
(function initParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  const count = 24;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${40 + Math.random() * 50}%;
      --dur: ${4 + Math.random() * 6}s;
      --delay: ${Math.random() * 6}s;
      width: ${1 + Math.random() * 3}px;
      height: ${1 + Math.random() * 3}px;
      opacity: ${0.3 + Math.random() * 0.4};
    `;
    container.appendChild(p);
  }
})();

/* ── SCROLL REVEAL ───────────────────────────────────────────── */
function triggerReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-fade');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => observer.observe(el));
}

/* ── COUNTER ANIMATION ───────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 40));
        const interval = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(interval);
          }
          el.textContent = current;
        }, 40);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
})();

/* ── SKILLS TABS ─────────────────────────────────────────────── */
(function initSkillsTabs() {
  const tabs = document.querySelectorAll('.skills-tab');
  const panels = document.querySelectorAll('.skills-panel');

  function activateTab(tabName) {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
    panels.forEach(p => {
      const active = p.dataset.panel === tabName;
      p.classList.toggle('active', active);
      if (active) animateSkillBars(p);
    });
  }

  function animateSkillBars(panel) {
    panel.querySelectorAll('.skill-fill').forEach(bar => {
      bar.style.width = '0%';
      requestAnimationFrame(() => {
        setTimeout(() => {
          bar.style.width = bar.dataset.pct + '%';
        }, 80);
      });
    });
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.tab));
  });

  // Animate initial active panel on scroll into view
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const activePanel = document.querySelector('.skills-panel.active');
          if (activePanel) animateSkillBars(activePanel);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    observer.observe(skillsSection);
  }
})();

/* ── CONTACT FORM ────────────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit-btn');
  const btnText = submitBtn?.querySelector('.btn-text');
  const formNote = document.getElementById('form-note');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('form-name')?.value.trim();
    const email   = document.getElementById('form-email')?.value.trim();
    const subject = document.getElementById('form-subject')?.value.trim();
    const message = document.getElementById('form-message')?.value.trim();

    if (!name || !email || !subject || !message) {
      shakeForm();
      return;
    }

    // Save to browser database (localStorage log)
    try {
      const db = JSON.parse(localStorage.getItem('aditya_portfolio_messages') || '[]');
      db.push({
        id: Date.now(),
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('aditya_portfolio_messages', JSON.stringify(db));
    } catch (err) {
      console.error('Failed to log message to local storage database:', err);
    }

    // Build direct Gmail compose URL
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=dnyanpriya007@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    // Feedback animation
    if (btnText) btnText.textContent = 'Opening Gmail Compose...';
    submitBtn.disabled = true;

    setTimeout(() => {
      window.open(gmailUrl, '_blank');
      if (btnText) btnText.textContent = 'Message Saved & Sent!';
      if (formNote) {
        formNote.textContent = 'Message saved to local database and opened in Gmail. Thank you!';
        formNote.style.color = 'var(--gold)';
      }
      setTimeout(() => {
        if (btnText) btnText.textContent = 'Send Message';
        submitBtn.disabled = false;
        if (formNote) {
          formNote.textContent = "I'll respond within 24–48 hours.";
          formNote.style.color = '';
        }
        form.reset();
      }, 4000);
    }, 600);
  });

  function shakeForm() {
    form.style.animation = 'none';
    form.offsetHeight; // reflow
    form.style.animation = 'shake 0.4s ease';
    setTimeout(() => form.style.animation = '', 500);
  }

  // Add shake keyframe if not in CSS
  const style = document.createElement('style');
  style.textContent = `
    @keyframes shake {
      0%,100% { transform:translateX(0); }
      20% { transform:translateX(-8px); }
      40% { transform:translateX(8px); }
      60% { transform:translateX(-5px); }
      80% { transform:translateX(5px); }
    }
  `;
  document.head.appendChild(style);
})();

/* ── SMOOTH LINK SCROLLING ───────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── PARALLAX GLOW on MOUSE MOVE ─────────────────────────────── */
(function initParallax() {
  const hero = document.querySelector('.hero-section');
  const photoFrame = document.querySelector('.photo-frame');
  if (!hero || !photoFrame) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    photoFrame.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
  });
  hero.addEventListener('mouseleave', () => {
    photoFrame.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
  });
})();

/* ── CARD TILT EFFECT ────────────────────────────────────────── */
(function initCardTilt() {
  const cards = document.querySelectorAll('.project-card, .achievement-card, .about-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(600px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ── CERTIFICATE PREVIEW MODAL LOGIC ─────────────────────────── */
(function initCertModal() {
  const modal = document.getElementById('cert-modal');
  const modalBody = document.getElementById('cert-modal-body');
  const modalClose = document.getElementById('cert-modal-close');
  const modalOverlay = document.getElementById('cert-modal-overlay');
  const triggers = document.querySelectorAll('.cert-trigger');

  if (!modal || !modalBody) return;

  function openModal(filePath) {
    const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(filePath);
    if (isImage) {
      modalBody.innerHTML = `<img src="${filePath}" alt="Certificate Preview" style="max-width:100%; max-height:100%; object-fit:contain;" />`;
    } else {
      modalBody.innerHTML = `<iframe src="${filePath}" title="Certificate Preview"></iframe>`;
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Clear iframe to stop resources loading or audio playing
    setTimeout(() => {
      modalBody.innerHTML = '';
    }, 400);
  }

  triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const path = trigger.dataset.cert;
      if (path) openModal(path);
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', closeModal);

  // Close on Escape keypress
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
})();
