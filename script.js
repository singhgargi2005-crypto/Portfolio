/**
 * ==========================================================================
 * GARGI SINGH - PERSONAL PORTFOLIO JAVASCRIPT
 * Pure Vanilla JavaScript: Navigation, Scroll-Spy, Animations & Live Features
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Sticky Navbar & Header Elevation
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const handleNavbarScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* --------------------------------------------------------------------------
     2. Mobile Hamburger Menu Drawer
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const openMobileMenu = () => {
    navToggle.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent background scrolling
  };

  const closeMobileMenu = () => {
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navToggle.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Close mobile drawer when any link inside is clicked
  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close when clicking outside drawer on mobile
  document.addEventListener('click', (e) => {
    if (
      mobileDrawer.classList.contains('open') &&
      !mobileDrawer.contains(e.target) &&
      !navToggle.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  // Close mobile menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  /* --------------------------------------------------------------------------
     3. Smooth Anchor Scrolling
     -------------------------------------------------------------------------- */
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
  smoothScrollLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* --------------------------------------------------------------------------
     4. Scroll-Spy: Active Section Highlighting
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-menu .nav-link');

  const updateActiveNavLink = () => {
    const scrollPosition = window.scrollY + 160;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        // Desktop nav update
        desktopNavLinks.forEach((navLink) => {
          if (navLink.getAttribute('href') === `#${sectionId}`) {
            navLink.classList.add('active');
          } else {
            navLink.classList.remove('active');
          }
        });

        // Mobile drawer update
        mobileLinks.forEach((mobLink) => {
          if (mobLink.getAttribute('href') === `#${sectionId}`) {
            mobLink.classList.add('active');
          } else {
            mobLink.classList.remove('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  /* --------------------------------------------------------------------------
     5. Scroll Reveal IntersectionObserver
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     6. Dark Mode Toggle
     -------------------------------------------------------------------------- */
  const darkModeToggle = document.getElementById('dark-mode-toggle');
  const htmlElement = document.documentElement;
  const bodyElement = document.body;

  // Initialize dark mode from localStorage
  const initializeDarkMode = () => {
    const savedDarkMode = localStorage.getItem('gargi_portfolio_dark_mode');
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const isDarkMode = savedDarkMode ? savedDarkMode === 'true' : prefersDarkMode;
    
    if (isDarkMode) {
      enableDarkMode();
    } else {
      disableDarkMode();
    }
  };

  const enableDarkMode = () => {
    bodyElement.classList.add('dark-mode');
    localStorage.setItem('gargi_portfolio_dark_mode', 'true');
  };

  const disableDarkMode = () => {
    bodyElement.classList.remove('dark-mode');
    localStorage.setItem('gargi_portfolio_dark_mode', 'false');
  };

  // Toggle dark mode on button click
  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
      if (bodyElement.classList.contains('dark-mode')) {
        disableDarkMode();
      } else {
        enableDarkMode();
      }
    });
  }

  // Initialize dark mode on page load
  initializeDarkMode();

  /* --------------------------------------------------------------------------
     7. Contact Form Frontend Handler
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      // Basic client-side validation
      if (!name || !email || !message) {
        showFormStatus('Please complete all required fields.', 'error');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormStatus('Please enter a valid email address.', 'error');
        return;
      }

      // Compose mailto URI
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      const mailtoUrl = `mailto:EMAIL_ADDRESS?subject=${subject}&body=${body}`;

      showFormStatus(
        'Thank you! Opening your email client to send your message...',
        'success'
      );

      // Trigger mailto after a brief feedback moment
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 600);
    });
  }

  function showFormStatus(msg, type) {
    if (!formStatus) return;
    formStatus.textContent = msg;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';

    if (type === 'error') {
      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
    }
  }

  /* --------------------------------------------------------------------------
     7. Interactive CGPA & SGPA Calculator Live Demo Modal
     -------------------------------------------------------------------------- */
  const openCalcModalBtn = document.getElementById('open-calc-modal');
  const calcBackdrop = document.getElementById('calc-modal-backdrop');
  const closeCalcModalBtn = document.getElementById('close-calc-modal');
  const subjectsContainer = document.getElementById('calc-subjects-list');
  const addSubjectBtn = document.getElementById('calc-add-subject');
  const computeBtn = document.getElementById('calc-compute-btn');
  const resetBtn = document.getElementById('calc-reset-btn');
  const computedSgpaDisplay = document.getElementById('computed-sgpa');
  const computedSummaryDisplay = document.getElementById('computed-grade-summary');

  // LPU Grading Scale Map
  const gradePoints = {
    'O': 10,
    'A+': 9,
    'A': 8,
    'B+': 7,
    'B': 6,
    'C+': 5,
    'C': 4,
    'F': 0
  };

  // Initial Sample Subjects
  const defaultSubjects = [
    { name: 'Data Structures & Algorithms', credits: 4, grade: 'O' },
    { name: 'Database Management Systems', credits: 4, grade: 'A+' },
    { name: 'Operating Systems', credits: 3, grade: 'A' },
    { name: 'Machine Learning Basics', credits: 4, grade: 'A+' },
    { name: 'Computer Networks', credits: 3, grade: 'A' }
  ];

  function renderSubjectRow(data = { name: '', credits: 3, grade: 'O' }) {
    const row = document.createElement('div');
    row.className = 'calc-row';
    row.innerHTML = `
      <input type="text" class="calc-sub-name" placeholder="Subject Name" value="${escapeHtml(data.name)}" required aria-label="Subject Name">
      <select class="calc-sub-credits" aria-label="Credits">
        <option value="1" ${data.credits === 1 ? 'selected' : ''}>1 Credit</option>
        <option value="2" ${data.credits === 2 ? 'selected' : ''}>2 Credits</option>
        <option value="3" ${data.credits === 3 ? 'selected' : ''}>3 Credits</option>
        <option value="4" ${data.credits === 4 ? 'selected' : ''}>4 Credits</option>
        <option value="5" ${data.credits === 5 ? 'selected' : ''}>5 Credits</option>
      </select>
      <select class="calc-sub-grade" aria-label="Grade">
        <option value="O" ${data.grade === 'O' ? 'selected' : ''}>O (10)</option>
        <option value="A+" ${data.grade === 'A+' ? 'selected' : ''}>A+ (9)</option>
        <option value="A" ${data.grade === 'A' ? 'selected' : ''}>A (8)</option>
        <option value="B+" ${data.grade === 'B+' ? 'selected' : ''}>B+ (7)</option>
        <option value="B" ${data.grade === 'B' ? 'selected' : ''}>B (6)</option>
        <option value="C+" ${data.grade === 'C+' ? 'selected' : ''}>C+ (5)</option>
        <option value="C" ${data.grade === 'C' ? 'selected' : ''}>C (4)</option>
        <option value="F" ${data.grade === 'F' ? 'selected' : ''}>F (0)</option>
      </select>
      <button type="button" class="calc-row-delete" aria-label="Remove subject row" title="Remove row">✕</button>
    `;

    // Row delete event
    row.querySelector('.calc-row-delete').addEventListener('click', () => {
      if (subjectsContainer.children.length > 1) {
        row.remove();
        calculateSGPA();
      } else {
        alert('You must have at least one subject row.');
      }
    });

    // Auto-recalculate on change
    row.querySelectorAll('select, input').forEach((el) => {
      el.addEventListener('change', () => calculateSGPA());
    });

    subjectsContainer.appendChild(row);
  }

  function initializeCalculator() {
    subjectsContainer.innerHTML = '';
    // Load from localStorage if present
    const saved = localStorage.getItem('gargi_portfolio_calc_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          parsed.forEach((s) => renderSubjectRow(s));
          calculateSGPA();
          return;
        }
      } catch (err) {
        console.warn('Could not parse saved calculator data:', err);
      }
    }

    // Default subjects
    defaultSubjects.forEach((s) => renderSubjectRow(s));
    calculateSGPA();
  }

  function calculateSGPA() {
    let totalCredits = 0;
    let totalWeightedPoints = 0;
    const currentData = [];

    const rows = subjectsContainer.querySelectorAll('.calc-row');
    rows.forEach((row) => {
      const name = row.querySelector('.calc-sub-name').value.trim();
      const credits = parseInt(row.querySelector('.calc-sub-credits').value, 10) || 0;
      const grade = row.querySelector('.calc-sub-grade').value;
      const points = gradePoints[grade] !== undefined ? gradePoints[grade] : 0;

      totalCredits += credits;
      totalWeightedPoints += credits * points;

      currentData.push({ name, credits, grade });
    });

    if (totalCredits === 0) {
      computedSgpaDisplay.textContent = '0.00';
      computedSummaryDisplay.textContent = 'Total Credits: 0';
      return;
    }

    const sgpa = (totalWeightedPoints / totalCredits).toFixed(2);
    computedSgpaDisplay.textContent = sgpa;
    computedSummaryDisplay.textContent = `Total Credits: ${totalCredits} | Earned Quality Points: ${totalWeightedPoints}`;

    // Save to LocalStorage
    try {
      localStorage.setItem('gargi_portfolio_calc_data', JSON.stringify(currentData));
    } catch (e) {
      // ignore localStorage quota errors
    }
  }

  function escapeHtml(str) {
    return (str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Modal Open/Close handlers
  if (openCalcModalBtn && calcBackdrop) {
    openCalcModalBtn.addEventListener('click', () => {
      initializeCalculator();
      calcBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    closeCalcModalBtn.addEventListener('click', () => {
      calcBackdrop.classList.remove('open');
      document.body.style.overflow = '';
    });

    calcBackdrop.addEventListener('click', (e) => {
      if (e.target === calcBackdrop) {
        calcBackdrop.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && calcBackdrop.classList.contains('open')) {
        calcBackdrop.classList.remove('open');
        document.body.style.overflow = '';
      }
    });

    addSubjectBtn.addEventListener('click', () => {
      renderSubjectRow({ name: '', credits: 3, grade: 'O' });
    });

    computeBtn.addEventListener('click', () => {
      calculateSGPA();
    });

    resetBtn.addEventListener('click', () => {
      localStorage.removeItem('gargi_portfolio_calc_data');
      initializeCalculator();
    });
  }
});
