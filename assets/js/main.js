/* ================================================
   Oshadha Kavintha — Portfolio · main.js
   ================================================ */

/*
  EmailJS Setup (one-time — see index.html comment for steps):
  1. Sign up at https://www.emailjs.com
  2. Add a Gmail service using oshadhakavinthajava@gmail.com
     (use the App Password: nvqk jdsa opxm hjadj when prompted)
  3. Create an email template — set the recipient to kavinthaoshada@gmail.com
     Template variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
  4. Paste your keys below and remove the placeholder strings.
*/
const EMAILJS_PUBLIC_KEY  = 'jtGRaIVfArR-q-J4s';
const EMAILJS_SERVICE_ID  = 'nvqk kdwa opxm rofw';
const EMAILJS_TEMPLATE_ID = 'template_2rhxi7g';

document.addEventListener('DOMContentLoaded', () => {

  // ---- Init EmailJS ----
  if (typeof emailjs !== 'undefined' && EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }

  // ---- Footer year ----
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Navbar ----
  const navbar   = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const navItems  = navLinks ? navLinks.querySelectorAll('a') : [];

  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navItems.forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ---- Smooth scroll (nav & hero arrow) ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = href === '#hero' ? 0 : 68;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });

  // ---- Scroll events (navbar shadow + active nav + scroll-to-top) ----
  const scrollTopBtn = document.getElementById('scrollTop');
  const sections = Array.from(document.querySelectorAll('section[id]'));

  const onScroll = () => {
    const y = window.scrollY;

    // Navbar shadow
    navbar?.classList.toggle('scrolled', y > 10);

    // Scroll-to-top visibility
    scrollTopBtn?.classList.toggle('visible', y > 500);

    // Active nav link
    let current = '';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 90) current = sec.id;
    });
    navItems.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- Certificate Lightbox ----
  const certModal      = document.getElementById('certModal');
  const certModalClose = document.getElementById('certModalClose');
  const certModalImg   = document.getElementById('certModalImg');
  const certModalTitle = document.getElementById('certModalTitle');

  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
      certModalImg.src         = card.dataset.img;
      certModalTitle.textContent = card.dataset.title;
      certModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    certModal?.classList.remove('open');
    document.body.style.overflow = '';
  };

  certModalClose?.addEventListener('click', closeLightbox);
  certModal?.addEventListener('click', e => { if (e.target === certModal) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // ---- Contact Form ----
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const formMsg     = document.getElementById('formMsg');

  if (contactForm && submitBtn) {
    const btnText    = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!contactForm.checkValidity()) { contactForm.reportValidity(); return; }

      setLoading(true);
      formMsg.style.display = 'none';

      if (typeof emailjs === 'undefined' || EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
        showMsg(
          'Email service not yet configured. Please email me directly at kavinthaoshada@gmail.com',
          'error'
        );
        setLoading(false);
        return;
      }

      emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
        .then(() => {
          showMsg("Message sent! I'll get back to you soon.", 'success');
          contactForm.reset();
        })
        .catch(err => {
          console.error('EmailJS error:', err);
          showMsg('Something went wrong. Please try again or email me directly.', 'error');
        })
        .finally(() => setLoading(false));
    });

    function setLoading(on) {
      btnText.style.display    = on ? 'none' : 'inline';
      btnLoading.style.display = on ? 'inline-flex' : 'none';
      submitBtn.disabled       = on;
    }

    function showMsg(text, type) {
      formMsg.textContent   = text;
      formMsg.className     = 'form-msg ' + type;
      formMsg.style.display = 'block';
    }
  }

});
