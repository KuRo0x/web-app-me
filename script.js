// KuRo Portfolio - Modern Interactive Script
// Animations, Effects, and Interactivity

document.addEventListener('DOMContentLoaded', function() {
  // ===== Page Loader =====
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 500);
  });

  // ===== Generate Stars (subtle, professional) =====
  const starsContainer = document.getElementById('stars');
  if (starsContainer) {
    // Reduced from 50 to 20 stars for subtlety
    for (let i = 0; i < 20; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * 100 + '%';
      star.style.top = Math.random() * 100 + '%';
      star.style.animationDelay = Math.random() * 4 + 's';
      star.style.width = Math.random() * 2 + 1 + 'px'; // Smaller stars
      star.style.height = star.style.width;
      star.style.opacity = '0.4'; // More subtle
      starsContainer.appendChild(star);
    }
  }

  // ===== Cursor Glow Effect (disabled for professional look) =====
  // Keeping the code but not activating - cursor glow can feel "game UI"
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow) {
    cursorGlow.style.display = 'none'; // Disabled for cleaner professional feel
  }

  // ===== Navbar Scroll Effect =====
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // ===== Mobile Nav Toggle =====
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  let isNavOpen = false;

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      isNavOpen = !isNavOpen;
      navMenu.classList.toggle('open', isNavOpen);
      navToggle.setAttribute('aria-expanded', isNavOpen);
      document.body.style.overflow = isNavOpen ? 'hidden' : '';
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (isNavOpen && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        isNavOpen = false;
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isNavOpen) {
        isNavOpen = false;
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // ===== Scroll Reveal Animation =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger-children');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ===== Magnetic Button Effect =====
  const magneticButtons = document.querySelectorAll('.magnetic');
  
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });

  // ===== Skill Tags Hover Effect =====
  const skillTags = document.querySelectorAll('.skill-tag');
  
  skillTags.forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      skillTags.forEach(t => {
        if (t !== tag) {
          t.style.opacity = '0.5';
        }
      });
    });

    tag.addEventListener('mouseleave', () => {
      skillTags.forEach(t => {
        t.style.opacity = '1';
      });
    });
  });

  // ===== Typing Effect =====
  const typingElements = document.querySelectorAll('.typing');
  
  typingElements.forEach(el => {
    const text = el.textContent;
    el.textContent = '';
    el.classList.add('typing-cursor');
    
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          el.classList.remove('typing-cursor');
        }, 1000);
      }
    }, 100);
  });

  // ===== Copy Email Button =====
  const copyBtn = document.getElementById('copy-email');
  const emailLink = document.getElementById('email-link');
  const copyStatus = document.getElementById('copy-status');

  if (copyBtn && emailLink) {
    copyBtn.addEventListener('click', async () => {
      const email = emailLink.textContent.trim();
      
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied!';
        copyBtn.style.background = 'var(--success)';
        
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.style.background = '';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    });
  }

  // ===== Active Nav Link Highlight =====
  const navLinks = document.querySelectorAll('.nav-menu a');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // ===== Parallax Effect for Hero =====
  const heroVisual = document.querySelector('.hero-visual');
  
  if (heroVisual && window.matchMedia('(min-width: 900px)').matches) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      heroVisual.style.transform = `translateY(${scrolled * 0.15}px)`;
    });
  }

  // ===== Smooth Scroll for Anchor Links =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ===== Project Card Tilt Effect =====
  const projectCards = document.querySelectorAll('.project-card, .glass-card');
  
  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== Counter Animation =====
  const counters = document.querySelectorAll('.stat-number');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
          current += step;
          if (current < target) {
            entry.target.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            entry.target.textContent = target;
          }
        };
        
        updateCounter();
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ===== Form Validation & Submission =====
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;
      
      // Simulate form submission (replace with actual form handler)
      setTimeout(() => {
        submitBtn.textContent = 'Sent!';
        submitBtn.style.background = 'var(--success)';
        
        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          contactForm.reset();
        }, 2000);
      }, 1500);
    });
  }

  // ===== Easter Egg - Konami Code =====
  const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let konamiIndex = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konamiCode.length) {
        document.body.style.animation = 'hueRotate 3s linear infinite';
        setTimeout(() => {
          document.body.style.animation = '';
        }, 5000);
        konamiIndex = 0;
      }
    } else {
      konamiIndex = 0;
    }
  });

  // Add hue rotate animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes hueRotate {
      0% { filter: hue-rotate(0deg); }
      100% { filter: hue-rotate(360deg); }
    }
  `;
  document.head.appendChild(style);

  console.log('%c🔐 KuRo Portfolio', 'color: #a855f7; font-size: 24px; font-weight: bold;');
  console.log('%cWelcome! Looking for the code? Check out my GitHub: https://github.com/KuRo0x', 'color: #71717a; font-size: 12px;');
});
