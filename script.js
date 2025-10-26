// Basic interactive behavior: menu filter, gallery thumbnails, form validation, mobile toggle

document.addEventListener('DOMContentLoaded', () => {
  // set copyright year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile nav toggle
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.main-nav');
  toggle?.addEventListener('click', () => {
    if (!nav) return;
    nav.style.display = (nav.style.display === 'flex') ? '' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.background = 'white';
    nav.style.padding = '12px';
    nav.style.borderRadius = '10px';
    nav.style.position = 'absolute';
    nav.style.right = '18px';
    nav.style.top = '66px';
    nav.style.boxShadow = '0 8px 30px rgba(16,24,40,0.08)';
  });

  // Menu filter buttons
  const filterButtons = document.querySelectorAll('.filters button');
  const menuCards = document.querySelectorAll('.menu-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      menuCards.forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.category === filter) ? '' : 'none';
      });
    });
  });

  // Gallery thumbnail click -> change main photo
  const thumbs = document.querySelectorAll('.thumb');
  const mainPhoto = document.getElementById('mainPhoto');
  thumbs.forEach(th => {
    th.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      th.classList.add('active');
      const src = th.dataset.src;
      if (mainPhoto && src) {
        mainPhoto.src = src;
      }
    });
  });

  // Contact form validation (email & message required; name optional)
  const form = document.getElementById('contactForm');
  const emailEl = document.getElementById('email');
  const messageEl = document.getElementById('message');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formStatus = document.getElementById('formStatus');

  function validateEmail(value) {
    // simple email regex (reasonable, not perfect)
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    emailError.textContent = '';
    messageError.textContent = '';
    formStatus.textContent = '';

    const email = emailEl.value.trim();
    const message = messageEl.value.trim();

    if (!email) {
      emailError.textContent = 'Email is required.';
      valid = false;
    } else if (!validateEmail(email)) {
      emailError.textContent = 'Enter a valid email address.';
      valid = false;
    }

    if (!message) {
      messageError.textContent = 'Please enter a message or order details.';
      valid = false;
    }

    if (!valid) {
      formStatus.textContent = 'Please fix the errors above.';
      formStatus.style.color = '#b91c1c';
      return;
    }

    // Simulate successful submission (replace with real submission endpoint)
    formStatus.textContent = 'Thanks! Your message has been sent.';
    formStatus.style.color = 'green';
    form.reset();
  });

  // Small accessibility: show required notice for screenreaders if JS available
  const reqs = document.querySelectorAll('.required');
  reqs.forEach(r => r.setAttribute('aria-hidden', 'false'));
});
  // Buy Now buttons
  const buyButtons = document.querySelectorAll('.buy-btn');
  buyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.dataset.item;
      const price = btn.dataset.price;
      alert(`✅ You selected "${item}" — Price: PKR ${price}\n\n(Next step: connect to checkout or order form.)`);
    });
  });
