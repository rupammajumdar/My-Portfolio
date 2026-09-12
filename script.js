/**
 * ============================================================================
 * Rupam Majumdar — Portfolio Controller Script
 * Editorial Luxury Experience Inspired by kumailkmr.vercel.app
 * Pure Vanilla JavaScript (ES6+)
 * ============================================================================
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  // ─── 1. HEADER STICKY & SHADOW ON SCROLL ───────────────────────────────────
  const header = document.getElementById('header');
  const desktopNavLinks = document.querySelectorAll('#desktopNav a');
  const mobileDockItems = document.querySelectorAll('.mobile-dock-item');

  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ─── 2. SCROLLSPY (DESKTOP PILL NAV & MOBILE DOCK) ─────────────────────────
  const observedSections = [
    'hero',
    'about',
    'services',
    'stack',
    'work',
    'process',
    'collaboration',
    'testimonials',
    'faq',
    'contact'
  ];

  // Map sub-sections to their primary mobile dock category
  const sectionToMobileMap = {
    hero: 'hero',
    about: 'about',
    services: 'services',
    stack: 'services',
    work: 'work',
    process: 'work',
    collaboration: 'services',
    testimonials: 'work',
    faq: 'contact',
    contact: 'contact'
  };

  function updateActiveNav() {
    const scrollPosition = window.scrollY + 120;
    let currentSectionId = 'hero';

    for (const id of observedSections) {
      const section = document.getElementById(id);
      if (section) {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        if (scrollPosition >= top && scrollPosition < top + height) {
          currentSectionId = id;
          break;
        }
      }
    }

    // Update Desktop Nav
    desktopNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Mobile Bottom Dock
    const mappedMobileId = sectionToMobileMap[currentSectionId] || currentSectionId;
    mobileDockItems.forEach(item => {
      const href = item.getAttribute('href');
      if (href === `#${mappedMobileId}`) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ─── 3. SMOOTH SCROLL FOR ALL ANCHOR LINKS ─────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const headerOffset = 76;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      });

      // Update URL hash smoothly without jump
      if (history.pushState) {
        history.pushState(null, null, targetId);
      }
    });
  });

  // ─── 4. PROJECT CASE STUDIES FILTER SYSTEM ─────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.case-study-card');

  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active button state
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedFilter = btn.dataset.filter;

        projectCards.forEach(card => {
          const category = card.dataset.category;
          const isMatch = selectedFilter === 'all' || category === selectedFilter;

          if (isMatch) {
            card.style.display = 'flex';
            // Subtle entrance fade
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // ─── 5. INTERACTIVE 8-STAGE COLLABORATION STEPPER ─────────────────────────
  const stagesData = [
    {
      pill: 'Stage 01 / 08',
      channel: 'Channel: Google Meet',
      title: 'Initial Discovery & Goals',
      desc: 'Join an exploratory call to discuss your business requirements, timeline, budget, and vision for the product.',
      deliverable: '“Defined project objectives and scope document.”'
    },
    {
      pill: 'Stage 02 / 08',
      channel: 'Channel: Meet & Email',
      title: 'Deep-Dive Consultation & Requirements',
      desc: 'We refine functional requirements, architectural preferences, user journeys, integrations, and deliverables in detail.',
      deliverable: '“Detailed technical specification & milestone plan.”'
    },
    {
      pill: 'Stage 03 / 08',
      channel: 'Channel: Documentation',
      title: 'Architecture & Database Design',
      desc: 'Structuring scalable relational databases, API endpoints, schema definitions, and system architecture before writing code.',
      deliverable: '“System blueprint, database schema & wireframe approvals.”'
    },
    {
      pill: 'Stage 04 / 08',
      channel: 'Channel: GitHub & Chat',
      title: 'Agile Engineering & Full-Stack Sprints',
      desc: 'Writing modular, typed, clean production code. High-frequency commits, continuous integration, and transparent weekly sprint logs.',
      deliverable: '“Weekly progress commits & private sprint sandbox preview.”'
    },
    {
      pill: 'Stage 05 / 08',
      channel: 'Channel: Live Staging',
      title: 'Interactive Testing & Staging Environment',
      desc: 'Deploy to a private staging URL for end-to-end user testing, responsiveness checks, accessibility validation, and client feedback.',
      deliverable: '“Comprehensive QA review & bug remediation pass.”'
    },
    {
      pill: 'Stage 06 / 08',
      channel: 'Channel: Screen Share',
      title: 'Live Walkthrough & Feature Verification',
      desc: 'Interactive screen sharing session verifying every user path, checkout flow, payment trigger, and admin dashboard controls.',
      deliverable: '“Live demonstration sign-off & client acceptance.”'
    },
    {
      pill: 'Stage 07 / 08',
      channel: 'Channel: DNS & Cloud',
      title: 'Production Deployment & DNS Setup',
      desc: 'Zero-downtime production deployment on Vercel / AWS / Cloudflare with custom domain SSL, environment security, and automated backups.',
      deliverable: '“Live production URL, verified SSL & operational system.”'
    },
    {
      pill: 'Stage 08 / 08',
      channel: 'Channel: Direct Line',
      title: 'Handover, Documentation & Ongoing Support',
      desc: 'Complete repository transfer, environment variable secrets documentation, and 30-day post-launch warranty support.',
      deliverable: '“Complete source code repository transfer & documentation.”'
    }
  ];

  const stageStepBtns = document.querySelectorAll('.stage-step-btn');
  const stageDisplayCard = document.getElementById('stageDisplayCard');
  const stagePill = document.getElementById('stagePill');
  const stageChannel = document.getElementById('stageChannel');
  const stageTitle = document.getElementById('stageTitle');
  const stageDesc = document.getElementById('stageDesc');
  const stageDeliverable = document.getElementById('stageDeliverable');

  if (stageStepBtns.length > 0 && stageDisplayCard) {
    stageStepBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const stageIndex = parseInt(btn.dataset.stage, 10);
        const data = stagesData[stageIndex];
        if (!data) return;

        // Update active class on buttons
        stageStepBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Smooth text transition
        stageDisplayCard.style.opacity = '0.5';
        stageDisplayCard.style.transform = 'scale(0.995)';

        setTimeout(() => {
          if (stagePill) stagePill.textContent = data.pill;
          if (stageChannel) stageChannel.textContent = data.channel;
          if (stageTitle) stageTitle.textContent = data.title;
          if (stageDesc) stageDesc.textContent = data.desc;
          if (stageDeliverable) stageDeliverable.textContent = data.deliverable;

          stageDisplayCard.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
          stageDisplayCard.style.opacity = '1';
          stageDisplayCard.style.transform = 'scale(1)';
        }, 150);
      });
    });
  }

  // ─── 6. TESTIMONIALS CAROUSEL WITH PROGRESS & AUTOPLAY ────────────────────
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const progressBar = document.getElementById('testimonialProgressBar');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const toggleAutoplayBtn = document.getElementById('toggleAutoplay');
  const dots = document.querySelectorAll('#carouselDots .carousel-dot');

  let currentSlideIndex = 0;
  let autoplayTimer = null;
  let isAutoplayActive = true;
  const AUTOPLAY_DURATION = 6500; // 6.5 seconds per slide
  let progressStartTime = 0;
  let progressAnimationFrame = null;

  function setSlide(index) {
    if (testimonialSlides.length === 0) return;

    // Wrap around
    if (index < 0) {
      currentSlideIndex = testimonialSlides.length - 1;
    } else if (index >= testimonialSlides.length) {
      currentSlideIndex = 0;
    } else {
      currentSlideIndex = index;
    }

    // Update slides
    testimonialSlides.forEach((slide, i) => {
      if (i === currentSlideIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update dots
    dots.forEach((dot, i) => {
      if (i === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Reset and start progress bar
    resetProgressBar();
  }

  function resetProgressBar() {
    if (!progressBar) return;
    cancelAnimationFrame(progressAnimationFrame);
    progressBar.style.width = '0%';

    if (!isAutoplayActive) return;

    progressStartTime = performance.now();

    function stepProgress(currentTime) {
      const elapsed = currentTime - progressStartTime;
      const progressRatio = Math.min(elapsed / AUTOPLAY_DURATION, 1);
      progressBar.style.width = `${progressRatio * 100}%`;

      if (progressRatio < 1 && isAutoplayActive) {
        progressAnimationFrame = requestAnimationFrame(stepProgress);
      }
    }

    progressAnimationFrame = requestAnimationFrame(stepProgress);
  }

  function startAutoplay() {
    stopAutoplay();
    isAutoplayActive = true;
    updateToggleBtnUI(true);
    resetProgressBar();

    autoplayTimer = setInterval(() => {
      setSlide(currentSlideIndex + 1);
    }, AUTOPLAY_DURATION);
  }

  function stopAutoplay() {
    isAutoplayActive = false;
    clearInterval(autoplayTimer);
    autoplayTimer = null;
    cancelAnimationFrame(progressAnimationFrame);
    updateToggleBtnUI(false);
  }

  function updateToggleBtnUI(playing) {
    if (!toggleAutoplayBtn) return;
    if (playing) {
      toggleAutoplayBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect width="4" height="16" x="6" y="4"></rect>
          <rect width="4" height="16" x="14" y="4"></rect>
        </svg>
        <span>Pause</span>
      `;
    } else {
      toggleAutoplayBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="5 3 19 12 5 21 5 3"></polygon>
        </svg>
        <span>Play</span>
      `;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      setSlide(currentSlideIndex - 1);
      if (isAutoplayActive) startAutoplay(); // restart timer
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      setSlide(currentSlideIndex + 1);
      if (isAutoplayActive) startAutoplay(); // restart timer
    });
  }

  if (toggleAutoplayBtn) {
    toggleAutoplayBtn.addEventListener('click', () => {
      if (isAutoplayActive) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.index, 10);
      setSlide(idx);
      if (isAutoplayActive) startAutoplay();
    });
  });

  // Start autoplay initially
  if (testimonialSlides.length > 0) {
    startAutoplay();
  }

  // ─── 7. FAQ ACCORDION & CATEGORY FILTER ────────────────────────────────────
  const faqItems = document.querySelectorAll('.faq-item');
  const faqFilterBtns = document.querySelectorAll('.faq-filter-btn');

  // Accordion Toggle
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question-btn');
    if (!questionBtn) return;

    questionBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all other items in accordion
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('open');
      } else {
        item.classList.add('open');
      }
    });
  });

  // FAQ Category Filter
  if (faqFilterBtns.length > 0) {
    faqFilterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        faqFilterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const cat = btn.dataset.cat;

        faqItems.forEach(item => {
          const itemCat = item.dataset.category;
          if (cat === 'all' || itemCat === cat) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // ─── 8. PROJECT INQUIRY FORM CONTROLLER ────────────────────────────────────
  const form = document.getElementById('projectInquiryForm');
  const messageInput = document.getElementById('formMessage');
  const charCounter = document.getElementById('charCounter');
  const submitBtn = document.getElementById('btnSubmitInquiry');
  const statusMsg = document.getElementById('formStatusMsg');

  // Character counter
  if (messageInput && charCounter) {
    messageInput.addEventListener('input', () => {
      const length = messageInput.value.length;
      charCounter.textContent = `${length} / 2000`;
    });
  }

  // Form submission
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('formName')?.value.trim() || 'Colleague';
      const email = document.getElementById('formEmail')?.value.trim() || '';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <span>Transmitting Inquiry...</span>
          <svg class="spin-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="12"></circle>
          </svg>
        `;
      }

      // Simulate network request
      await new Promise(resolve => setTimeout(resolve, 900));

      if (statusMsg) {
        statusMsg.className = 'form-status-msg success';
        statusMsg.innerHTML = `
          ✓ Thank you, ${name}! Your inquiry has been sent successfully. Rupam will review your requirements and respond at ${email} within 24 hours.
        `;
      }

      // Reset form
      form.reset();
      if (charCounter) charCounter.textContent = '0 / 2000';

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `
          <span>Send Project Inquiry</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="m22 2-7 20-4-9-9-4Z"></path>
            <path d="M22 2 11 13"></path>
          </svg>
        `;
      }

      // Clear success message after 8 seconds
      setTimeout(() => {
        if (statusMsg) {
          statusMsg.textContent = '';
          statusMsg.className = 'form-status-msg';
        }
      }, 8000);
    });
  }

  // ─── 9. BACK TO TOP BUTTON ────────────────────────────────────────────────
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ─── 10. SCROLL REVEAL (INTERSECTION OBSERVER) ─────────────────────────────
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Trigger once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if browser doesn't support IntersectionObserver
    revealElements.forEach(el => el.classList.add('active'));
  }
});
