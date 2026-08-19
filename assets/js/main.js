/**
 * SHE KNOWS THE LAW (SKTL)
 * Vanilla ES6+ Frontend Interactions, Navigation & Accessibility
 * Optimized for High Performance & GitHub Pages
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Dynamic Copyright Year
  // --------------------------------------------------------------------------
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 2. Sticky Header Scroll Indicator
  // --------------------------------------------------------------------------
  const header = document.getElementById('siteHeader');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer Toggle & Accessibility
  // --------------------------------------------------------------------------
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerInner = document.querySelector('.mobile-drawer-inner');

  const openMobileMenu = () => {
    if (!mobileDrawer || !mobileToggleBtn) return;
    mobileDrawer.classList.add('open');
    mobileToggleBtn.classList.add('open');
    mobileToggleBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    if (!mobileDrawer || !mobileToggleBtn) return;
    mobileDrawer.classList.remove('open');
    mobileToggleBtn.classList.remove('open');
    mobileToggleBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  const toggleMobileMenu = () => {
    const isOpen = mobileDrawer && mobileDrawer.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  };

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', toggleMobileMenu);

    // Close when clicking any link inside the mobile drawer
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close when clicking the backdrop outside drawer content
    mobileDrawer.addEventListener('click', (e) => {
      if (mobileDrawerInner && !mobileDrawerInner.contains(e.target) && e.target === mobileDrawer) {
        closeMobileMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        closeMobileMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && mobileDrawer.classList.contains('open')) {
        closeMobileMenu();
      }
    }, { passive: true });
  }

  // --------------------------------------------------------------------------
  // 4. Smooth Anchor Scrolling with Header Offset
  // --------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#' || targetId === '#pathway-modal') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. Active Navigation Link Spy via IntersectionObserver
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${activeId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));
  }

  // --------------------------------------------------------------------------
  // 6. Pathway Interactive Modal System
  // --------------------------------------------------------------------------
  const pathwayData = {
    rights: {
      category: 'PERSONAL LEGAL EMPOWERMENT',
      title: 'Understand My Rights',
      content: `
        <p><strong>Equip yourself with practical everyday legal protection:</strong></p>
        <ul style="margin: 0.75rem 0 1rem 1.25rem; list-style: disc; display: flex; flex-direction: column; gap: 0.5rem;">
          <li><strong>Workplace Rights:</strong> Equal remuneration, maternity & family leave, protection from harassment, and unfair dismissal safeguards.</li>
          <li><strong>Bodily Autonomy & Safety:</strong> Domestic violence protections, harassment relief acts, and emergency protective orders.</li>
          <li><strong>Financial & Civil Agency:</strong> Contractual independence, consumer protections, and credit agreement safeguards.</li>
        </ul>
        <p>Know your rights. Understand your options. Protect yourself, your family, your assets and your future.</p>
      `
    },
    business: {
      category: 'ECONOMIC LEGAL EMPOWERMENT',
      title: 'Protect My Business',
      content: `
        <p><strong>Legal readiness is business readiness:</strong></p>
        <ul style="margin: 0.75rem 0 1rem 1.25rem; list-style: disc; display: flex; flex-direction: column; gap: 0.5rem;">
          <li><strong>Business Structure & Governance:</strong> Entity registration, Memorandum of Incorporation (MOI), board resolutions, and founding documentation.</li>
          <li><strong>Co-Founder & Shareholder Protection:</strong> Shareholder agreements, vesting schedules, minority protections, and exit clauses.</li>
          <li><strong>Commercial Contracts & IP:</strong> Master service agreements, NDAs, supplier terms, and trademark registration.</li>
        </ul>
        <p>Strengthen the legal foundations on which you access funding, build businesses, enter markets, and employ people.</p>
      `
    },
    legacy: {
      category: 'ESTATE AND SUCCESSION',
      title: 'Plan My Legacy',
      content: `
        <p><strong>Understand what you own. Protect what you build:</strong></p>
        <ul style="margin: 0.75rem 0 1rem 1.25rem; list-style: disc; display: flex; flex-direction: column; gap: 0.5rem;">
          <li><strong>Will & Testament Drafting:</strong> Ensure your assets, business equity, and dependents are legally safeguarded.</li>
          <li><strong>Matrimonial Property Regimes:</strong> Antenuptial contracts, accrual system implications, and marital property protections.</li>
          <li><strong>Trusts & Succession Planning:</strong> Protecting founder-led business continuity and transferring wealth intentionally.</li>
        </ul>
      `
    }
  };

  const pathwayModal = document.getElementById('pathwayModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalActionBtn = document.getElementById('modalActionBtn');

  const openPathwayModal = (key) => {
    const data = pathwayData[key];
    if (!data || !pathwayModal) return;

    if (modalCategory) modalCategory.textContent = data.category;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalBody) modalBody.innerHTML = data.content;

    pathwayModal.classList.add('active');
    pathwayModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closePathwayModal = () => {
    if (!pathwayModal) return;
    pathwayModal.classList.remove('active');
    pathwayModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.pathway-card[data-pathway]').forEach(card => {
    card.addEventListener('click', (e) => {
      const pathwayKey = card.getAttribute('data-pathway');
      if (pathwayKey && pathwayData[pathwayKey]) {
        e.preventDefault();
        openPathwayModal(pathwayKey);
      }
    });
  });

  if (modalCloseBtn && pathwayModal) {
    modalCloseBtn.addEventListener('click', closePathwayModal);
    pathwayModal.addEventListener('click', (e) => {
      if (e.target === pathwayModal) {
        closePathwayModal();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && pathwayModal.classList.contains('active')) {
        closePathwayModal();
      }
    });
  }

  if (modalActionBtn) {
    modalActionBtn.addEventListener('click', () => {
      closePathwayModal();
    });
  }

  // --------------------------------------------------------------------------
  // 7. Toast Notification System
  // --------------------------------------------------------------------------
  const showToast = (title, message) => {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <div class="toast-icon">✓</div>
      <div>
        <div class="toast-title">${title}</div>
        <div class="toast-body">${message}</div>
      </div>
    `;

    container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Remove after timeout
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4500);
  };

  // --------------------------------------------------------------------------
  // 8. Legal Help Intake Form Submission
  // --------------------------------------------------------------------------
  const legalHelpForm = document.getElementById('legalHelpForm');
  if (legalHelpForm) {
    legalHelpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = legalHelpForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Submit Inquiry';

      if (submitBtn) {
        submitBtn.innerHTML = 'Sending Inquiry...';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        showToast(
          'Inquiry Received',
          'Thank you for reaching out to She Knows The Law. Our team will review your message and connect with you shortly.'
        );
        legalHelpForm.reset();
        if (submitBtn) {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }
      }, 600);
    });
  }
});
