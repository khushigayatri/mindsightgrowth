/* ============================================
   MindSightGrowth - script.js
   Smooth scrolling, animations, form handling,
   and interactive enhancements.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ——————————————————————————————————
  // ELEMENT REFERENCES
  // ——————————————————————————————————
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const newsletter = document.getElementById('newsletterForm');
  const appointmentForm = document.getElementById('appointmentForm');
  const allLinks = document.querySelectorAll('.nav-links a');
  const revealEls = document.querySelectorAll('.reveal');
  const statNumbers = document.querySelectorAll('.stat-number');

  // ——————————————————————————————————
  // 1. SMOOTH SCROLLING NAVIGATION
  // ——————————————————————————————————
  allLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      // Close the mobile menu if open
      closeMobileMenu();

      // Smooth scroll to target (offset for fixed nav)
      const offset = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ——————————————————————————————————
  // 2. MOBILE HAMBURGER MENU
  // ——————————————————————————————————
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    navOverlay.classList.toggle('show');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  navOverlay.addEventListener('click', closeMobileMenu);

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    navOverlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  // ——————————————————————————————————
  // 3. NAVBAR SCROLL EFFECT
  // ——————————————————————————————————
  window.addEventListener('scroll', () => {
    // Add shadow when scrolled
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // Show / hide back-to-top button
    backToTop.classList.toggle('show', window.scrollY > 500);

    // Highlight active nav link based on scroll position
    highlightActiveLink();
  });

  function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + navbar.offsetHeight + 80;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        allLinks.forEach(a => a.classList.remove('active'));
        const match = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }

  // ——————————————————————————————————
  // 4. BACK TO TOP BUTTON
  // ——————————————————————————————————
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ——————————————————————————————————
  // 5. SCROLL REVEAL ANIMATION
  // ——————————————————————————————————
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  // ——————————————————————————————————
  // 6. ANIMATED NUMBER COUNTER (About section)
  // ——————————————————————————————————
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = +el.getAttribute('data-target');
    const duration = 1500; // ms
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out quad
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * ease) + '+';
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // ——————————————————————————————————
  // 7. BUTTON CLICK RIPPLE ANIMATION
  // ——————————————————————————————————
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.remove('ripple');
      // Force reflow so animation restarts
      void btn.offsetWidth;
      btn.classList.add('ripple');
    });
  });

  // ——————————————————————————————————
  // 8. CONTACT FORM SUBMISSION
  // ——————————————————————————————————
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const name = contactForm.querySelector('#name').value.trim();
    const email = contactForm.querySelector('#email').value.trim();
    const message = contactForm.querySelector('#message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      showAlert('⚠️ Please fill in all fields.', 'warning');
      return;
    }

    if (!isValidEmail(email)) {
      showAlert('⚠️ Please enter a valid email address.', 'warning');
      return;
    }

    // Success
    showAlert(`✅ Thank you, ${name}! Your message has been received. We'll reply soon.`, 'success');
    contactForm.reset();
  });

  // ——————————————————————————————————
  // 9. NEWSLETTER FORM SUBMISSION
  // ——————————————————————————————————
  newsletter.addEventListener('submit', e => {
    e.preventDefault();
    const input = newsletter.querySelector('input');
    const email = input.value.trim();

    if (!email || !isValidEmail(email)) {
      showAlert('⚠️ Please enter a valid email.', 'warning');
      return;
    }

    showAlert('🎉 You\'re subscribed! Welcome to the MindSightGrowth community.', 'success');
    input.value = '';
  });

  // ——————————————————————————————————
  // 10. APPOINTMENT FORM SUBMISSION
  // ——————————————————————————————————
  appointmentForm.addEventListener('submit', e => {
    e.preventDefault();

    const name = appointmentForm.querySelector('#apptName').value.trim();
    const email = appointmentForm.querySelector('#apptEmail').value.trim();
    const phone = appointmentForm.querySelector('#apptPhone').value.trim();
    const session = appointmentForm.querySelector('#sessionType').value;
    const date = appointmentForm.querySelector('#apptDate').value;
    const time = appointmentForm.querySelector('#apptTime').value;

    // Validation
    if (!name || !email || !phone || !session || !date || !time) {
      showAlert('⚠️ Please fill in all required fields.', 'warning');
      return;
    }

    if (!isValidEmail(email)) {
      showAlert('⚠️ Please enter a valid email address.', 'warning');
      return;
    }

    // Format the date nicely
    const dateObj = new Date(date);
    const dateDisplay = dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    // Success
    showAlert(
      `✅ Appointment confirmed! ${name}, your ${session} session is booked for ${dateDisplay} at ${time}. A confirmation will be sent to ${email}.`,
      'success'
    );
    appointmentForm.reset();
  });

  // ——————————————————————————————————
  // HELPER: Email validation
  // ——————————————————————————————————
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // ——————————————————————————————————
  // HELPER: Custom alert toast
  // ——————————————————————————————————
  function showAlert(message, type) {
    // Remove any existing toast
    const existing = document.querySelector('.toast-alert');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-alert toast-${type}`;
    toast.textContent = message;

    // Inline styles for the toast
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      padding: '16px 28px',
      borderRadius: '12px',
      fontSize: '0.92rem',
      fontFamily: "'Poppins', sans-serif",
      fontWeight: '500',
      color: '#fff',
      background: type === 'success'
        ? 'linear-gradient(135deg, #43B89C, #6DD5B8)'
        : 'linear-gradient(135deg, #FF8C42, #FFAD60)',
      boxShadow: '0 8px 30px rgba(0,0,0,0.18)',
      zIndex: '9999',
      opacity: '0',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      maxWidth: '90%',
      textAlign: 'center',
    });

    document.body.appendChild(toast);

    // Trigger entrance animation
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    // Auto-dismiss after 4 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

});
