// ===== NAVBAR SCROLL =====
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Inner pages: navbar always solid
if (!document.querySelector('.hero')) {
  navbar.classList.add('scrolled');
}

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 100);
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .article-card, .team-card').forEach(el => {
  observer.observe(el);
});

// ===== CATEGORY FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const articleCards = document.querySelectorAll('.article-card[data-category]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.dataset.category;

    articleCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = '';
        setTimeout(() => card.classList.add('visible'), 50);
      } else {
        card.classList.remove('visible');
        card.style.display = 'none';
      }
    });
  });
});

// ===== FORM VALIDATION =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const fields = [
      { id: 'name', msg: 'Lütfen adınızı girin.' },
      { id: 'email', msg: 'Lütfen geçerli bir e-posta girin.', validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: 'subject', msg: 'Lütfen bir konu girin.' },
      { id: 'message', msg: 'Lütfen mesajınızı yazın.' }
    ];

    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = input.parentElement.querySelector('.contact-form__error');
      const value = input.value.trim();

      if (!value || (field.validate && !field.validate(value))) {
        input.classList.add('error');
        if (error) {
          error.textContent = field.msg;
          error.style.display = 'block';
        }
        isValid = false;
      } else {
        input.classList.remove('error');
        if (error) error.style.display = 'none';
      }
    });

    if (isValid) {
      contactForm.style.display = 'none';
      document.querySelector('.form-success').style.display = 'block';
    }
  });
}

// ===== NEWSLETTER FORM =====
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const value = input.value.trim();

    if (value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      const btn = newsletterForm.querySelector('button');
      btn.textContent = 'Abone Olundu!';
      btn.style.background = 'var(--turquoise)';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Abone Ol';
        btn.style.background = '';
      }, 3000);
    }
  });
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
