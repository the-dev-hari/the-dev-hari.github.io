/* ==========================================================================
   Hari Chari — Light/Dark Modes, Enhanced Typewriter Hero & Animated Nav
   ========================================================================== */

(function () {
  'use strict';

  const PROJECTS = [
    {
      id: 'urban-cart-vendor',
      abbr: 'UC',
      title: 'Urban Cart Vendor App',
      category: 'mobile',
      categoryLabel: 'Play Store · Multi-Vendor E-Commerce',
      domain: 'Google Play · Vendor App',
      url: 'https://play.google.com/store/apps/details?id=com.kanagalatech.urbancartvendorapp&hl=en_IN',
      metric: 'Live App',
      description:
        'Vendor-facing Flutter app for Urban Cart covering food, groceries, and daily essentials with product management, order tracking, and real-time order alerts.',
      tags: ['Flutter', 'Dart', 'REST API', 'Real-Time Alerts'],
      highlights: [
        'Built product and inventory management screens designed for quick daily vendor updates.',
        'Integrated live order tracking and instant new-order notification workflows.',
        'Published and maintained on the Google Play Store.'
      ],
      role: 'Flutter Mobile Developer'
    },
    {
      id: 'manaku-user',
      abbr: 'MU',
      title: 'Manaku User App',
      category: 'mobile',
      categoryLabel: 'Play Store · Local Marketplace',
      domain: 'Google Play · Consumer App',
      url: 'https://play.google.com/store/apps/details?id=com.kanagalatech.manakuuser&hl=en_IN',
      metric: 'Live App',
      description:
        'All-in-one local marketplace Flutter client supporting nearby vendor discovery, food & grocery ordering, and ride booking rollout.',
      tags: ['Flutter', 'Location APIs', 'Cart & Checkout', 'State Mgmt'],
      highlights: [
        'Integrated location-based REST APIs for nearby vendor discovery and ordering.',
        'Engineered clean multi-category browsing, cart, and order history screens.',
        'Designed modular state management to scale across multiple local services.'
      ],
      role: 'Flutter Mobile Developer'
    },
    {
      id: 'manaku-restaurant',
      abbr: 'MR',
      title: 'Manaku Restaurant App',
      category: 'mobile',
      categoryLabel: 'Play Store · Partner App',
      domain: 'Google Play · Restaurant Partner',
      url: 'https://play.google.com/store/apps/details?id=com.kanagalatech.manakurestuarant&hl=en_IN',
      metric: 'Real-Time Sync',
      description:
        'Companion Flutter app for restaurant partners to manage menus, incoming orders, and earnings synced directly with Manaku order APIs.',
      tags: ['Flutter', 'Partner UI', 'Order Sync', 'REST API'],
      highlights: [
        'Crafted instant menu toggling and incoming order queue management screens.',
        'Synced real-time order status updates with Manaku backend order-management APIs.',
        'Provided clear daily earnings visibility for restaurant operators.'
      ],
      role: 'Flutter Mobile Developer'
    },
    {
      id: 'zipty',
      abbr: 'ZP',
      title: 'Zipty App',
      category: 'mobile',
      categoryLabel: 'Play Store · Home Services',
      domain: 'Google Play · Service Booking',
      url: 'https://play.google.com/store/apps/details?id=com.kanagalatech.zipty&hl=en_IN',
      metric: '500+ · 4.5★',
      description:
        'On-demand maid and home service booking Flutter app with streamlined service booking UI and REST APIs for scheduling.',
      tags: ['Flutter', 'Booking UX', 'Scheduling APIs', '4.5★'],
      highlights: [
        'Designed a clear, low-friction booking flow for home service professionals.',
        'Integrated REST APIs for category selection and time-slot scheduling.',
        'Reached 500+ installs with a 4.5-star rating on Google Play Store.'
      ],
      role: 'Flutter Mobile Developer'
    },
    {
      id: 'plantmart',
      abbr: 'PM',
      title: 'PlantMart App',
      category: 'mobile',
      categoryLabel: 'Play Store · B2B Agri Marketplace',
      domain: 'Google Play · B2B Nursery App',
      url: 'https://play.google.com/store/apps/details?id=com.kanagalatech.plantmartapp&hl=en_IN',
      metric: '500+ · 4.4★',
      description:
        'B2B agriculture marketplace connecting plant and nursery buyers with verified suppliers, including lead management and Razorpay subscriptions.',
      tags: ['Flutter', 'Razorpay', 'B2B Leads', '4.4★'],
      highlights: [
        'Built Flutter UI for supplier discovery and B2B buyer-seller lead tracking.',
        'Integrated Razorpay payment gateway for supplier subscription plans.',
        'Reached 500+ installs with a 4.4-star rating on Google Play Store.'
      ],
      role: 'Flutter UI & Payment Developer'
    },
    {
      id: 'godavari-ruchulu',
      abbr: 'GR',
      title: 'Godavari Ruchulu App',
      category: 'mobile',
      categoryLabel: 'Play Store · Food Ordering',
      domain: 'Google Play · Restaurant App',
      url: 'https://play.google.com/store/apps/details?id=com.kanagalatech.godavariruchulu&hl=en_IN',
      metric: 'Delivery & Pickup',
      description:
        'Single-restaurant Flutter food ordering app supporting home delivery and takeaway with menu browsing, cart, and order placement.',
      tags: ['Flutter', 'Food UI', 'Cart Flow', 'REST API'],
      highlights: [
        'Built intuitive menu browsing, cart management, and order checkout flows.',
        'Supported both home delivery and self-pickup takeaway fulfillment.',
        'Published to Google Play Store.'
      ],
      role: 'Flutter Mobile Developer'
    },
    {
      id: 'manavahana-mitra-app',
      abbr: 'MM',
      title: 'Manavahana Mitra App',
      category: 'mobile',
      categoryLabel: 'Play Store · Vehicle Safety',
      domain: 'Google Play · Vehicle Safety',
      url: 'https://play.google.com/store/apps/details?id=com.kanagalatech.manavahanamitra&hl=en_IN',
      metric: '100+ Installs',
      description:
        'End-to-end vehicle safety Flutter app enabling registration-number emergency and non-emergency alerts between vehicle owners and the public.',
      tags: ['Flutter', 'Laravel API', 'MySQL', 'Admin Panels'],
      highlights: [
        'Delivered both the Flutter app and Laravel REST APIs end to end.',
        'Built Admin and Employee panels in Laravel plus the companion alert website.',
        'Reached 100+ installs on Google Play Store.'
      ],
      role: 'Full-Stack Mobile & Backend Developer'
    },
    {
      id: 'manavahana-mitra-web',
      abbr: 'MM',
      title: 'Manavahana Mitra Web',
      category: 'web',
      categoryLabel: 'Live Website · Safety Platform',
      domain: 'manavahanamitra.com',
      url: 'https://manavahanamitra.com/',
      metric: 'Live Web',
      description:
        'Companion alert-notification website and Laravel admin/employee portal powering the Manavahana Mitra vehicle safety system.',
      tags: ['Laravel', 'PHP', 'MySQL', 'Responsive UI'],
      highlights: [
        'Built companion web notification flows synced with the Flutter mobile app.',
        'Implemented secure Admin & Employee management panels in Laravel.'
      ],
      role: 'Full-Stack Web Developer'
    },
    {
      id: 'anumixemahal',
      abbr: 'AM',
      title: 'AnuMixeMahal',
      category: 'web',
      categoryLabel: 'Live Web System · Catalog Ordering',
      domain: 'anumixemahal.com',
      url: 'https://anumixemahal.com/',
      metric: 'Live Catalog',
      description:
        'Full-stack catalog ordering system featuring a customer ordering website and admin panel, integrating WhatsApp order placement, dynamic pricing, and automated billing.',
      tags: ['PHP', 'MySQL', 'WhatsApp Ordering', 'Auto Billing'],
      highlights: [
        'Built a full-stack catalog ordering system with user storefront and centralized admin panel.',
        'Integrated WhatsApp for seamless order placement, automated notifications, and dynamic pricing.',
        'Automated billing workflows, reducing manual billing errors by approximately 30%.'
      ],
      role: 'Full-Stack PHP & MySQL Developer'
    },
    {
      id: 'urban-cookies',
      abbr: 'UC',
      title: 'Urban Cookies',
      category: 'web',
      categoryLabel: 'Live E-Commerce · Bakery Store',
      domain: 'urbancookies.store',
      url: 'https://urbancookies.store/',
      metric: 'Live Store',
      description:
        'Online bakery storefront for handcrafted specialty cookies including dry fruit collections, millet biscuits, and gift combos.',
      tags: ['E-Commerce', 'UI/UX', 'Responsive Web'],
      highlights: [
        'Crafted clean product storytelling and category browsing across devices.',
        'Optimized storefront layout for effortless mobile shopping.'
      ],
      role: 'Web Developer & UI Designer'
    },
    {
      id: 'dharani-foods',
      abbr: 'DF',
      title: 'Dharani Foods',
      category: 'web',
      categoryLabel: 'Live E-Commerce · Foods Store',
      domain: 'dharanifoods.store',
      url: 'http://dharanifoods.store/',
      metric: 'Live Store',
      description:
        'Online food and specialty grocery storefront structured for straightforward catalog browsing and responsive customer access.',
      tags: ['E-Commerce', 'HTML/CSS/JS', 'Responsive UI'],
      highlights: [
        'Structured readable product categories for traditional food items.',
        'Delivered responsive mobile-first storefront navigation.'
      ],
      role: 'Web Developer'
    },
    {
      id: 'prakruthi-gardens',
      abbr: 'PG',
      title: 'Prakruthi Gardens',
      category: 'web',
      categoryLabel: 'Live Website · Nursery & Landscaping',
      domain: 'prakruthigardens.com',
      url: 'https://prakruthigardens.com/',
      metric: 'Live Site',
      description:
        'Gardening, lawn grass supply, indoor plant maintenance, and landscaping services platform.',
      tags: ['Business Web', 'UI/UX', 'Lead Flow'],
      highlights: [
        'Presented landscaping services and nursery products with clean visual spacing.',
        'Built clear mobile contact and inquiry pathways.'
      ],
      role: 'Web Developer'
    },
    {
      id: 'srinivasa-services',
      abbr: 'SS',
      title: 'Srinivasa Services Pvt Ltd',
      category: 'web',
      categoryLabel: 'Live Corporate Site · Security & Facility',
      domain: 'srinivasaservicespvtltd.com',
      url: 'https://srinivasaservicespvtltd.com/',
      metric: 'Corporate',
      description:
        'Corporate website for an integrated facility management, PSARA-licensed security guarding, CCTV, and manpower services provider.',
      tags: ['Corporate Web', 'HTML/CSS/JS', 'B2B UI'],
      highlights: [
        'Organized multi-service offerings into clear, scannable corporate sections.',
        'Designed trustworthy enterprise visual layout across desktop and mobile.'
      ],
      role: 'Web Developer'
    },
    {
      id: '14-century-fashion',
      abbr: '14',
      title: '14 Century Fashion',
      category: 'web',
      categoryLabel: 'Live Website · Fashion & Apparel',
      domain: '14centuryfashion.com',
      url: 'https://14centuryfashion.com/',
      metric: 'Live Web',
      description:
        'Modern apparel and fashion web storefront highlighting collections with clean visual merchandising and responsive grids.',
      tags: ['Fashion UI', 'Frontend', 'Responsive Web'],
      highlights: [
        'Focused on modern editorial spacing and visual product presentation.',
        'Built responsive grids tested across mobile and desktop viewports.'
      ],
      role: 'Web Developer'
    },
    {
      id: 'eaci',
      abbr: 'EA',
      title: 'EACI — Evangelical Anglican Church of India',
      category: 'web',
      categoryLabel: 'Live Portal · Ministry & Education',
      domain: 'eaci.org.in',
      url: 'https://www.eaci.org.in/',
      metric: 'Official Site',
      description:
        'Official portal featuring ministry leadership, theological education programs, worship information, and community outreach.',
      tags: ['Web Portal', 'Information Design', 'Responsive'],
      highlights: [
        'Structured multi-section institutional content for clear readability.',
        'Delivered mobile-friendly navigation for broad community access.'
      ],
      role: 'Web Developer'
    },
    {
      id: 'agcm',
      abbr: 'AG',
      title: 'AGCM — Adon Gospel Church Ministry',
      category: 'web',
      categoryLabel: 'Live Website · Ministry Portal',
      domain: 'agcm.org.in',
      url: 'https://agcm.org.in/',
      metric: 'Live Site',
      description:
        'Community ministry website engineered for clear outreach communication, program visibility, and mobile accessibility.',
      tags: ['Responsive Web', 'UI Design', 'HTML/CSS/JS'],
      highlights: [
        'Built clean, approachable interface tailored for visitors on mobile devices.',
        'Deployed live production web experience at agcm.org.in.'
      ],
      role: 'Web Developer'
    },
    {
      id: 'mahima-church',
      abbr: 'MC',
      title: 'Mahima Church (Edge App)',
      category: 'web',
      categoryLabel: 'Live Web App · Cloudflare Workers',
      domain: 'Cloudflare Workers Edge',
      url: 'https://mahimachurch.harineelax.workers.dev/',
      metric: 'Edge Live',
      description:
        'Edge-deployed community church web experience hosted on Cloudflare Workers for rapid global response times.',
      tags: ['Cloudflare Workers', 'Edge Hosting', 'HTML/CSS/JS'],
      highlights: [
        'Deployed on Cloudflare Workers serverless edge infrastructure.',
        'Clean, responsive layout with instant page loads on mobile.'
      ],
      role: 'Frontend & Edge Developer'
    },
    {
      id: 'e-store-system',
      abbr: 'ES',
      title: 'E-Store Multi-Vendor Platform',
      category: 'system',
      categoryLabel: 'Full-Stack System · Laravel & MySQL',
      domain: 'Admin · Vendor · User Modules',
      url: 'Neelagiri_Hari_Resume%20(1)%20(1)_compressed.pdf',
      linkLabel: 'Resume Details',
      metric: '500+ Products',
      description:
        'Multi-vendor e-commerce platform with centralized Admin panel and Vendor/User web apps managing 500+ products and 100+ transactions.',
      tags: ['Laravel', 'PHP', 'MySQL', 'RBAC'],
      highlights: [
        'Built secure Admin panel managing 500+ products and 100+ transactions.',
        'Implemented role-based access control across Admin, Vendor, and User modules.',
        'Optimized database queries for faster response time.'
      ],
      role: 'Full-Stack Laravel Developer'
    }
  ];

  const root = document.documentElement;
  const body = document.body;

  // =========================================================================
  // Typewriter Animation + Synced Role Badges (Type -> Pause -> Backspace -> Retype)
  // =========================================================================
  const typewriterEl = document.getElementById('typewriter-text');
  const roleBadges = document.querySelectorAll('.role-badge');
  const PHRASES = [
    'Neelagiri Hari Bramha Chari',
    'a Flutter App Developer',
    'a Full-Stack Web Engineer',
    'a UI/UX-Focused Freelancer'
  ];

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncRoleBadge(idx) {
    roleBadges.forEach(function (badge, i) {
      badge.classList.toggle('is-active', i === idx);
    });
  }

  if (typewriterEl && !prefersReducedMotion) {
    let phraseIdx = 0;
    let charIdx = PHRASES[0].length;
    let isDeleting = true;

    function tickTypewriter() {
      const current = PHRASES[phraseIdx];
      if (isDeleting) {
        charIdx--;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
          syncRoleBadge(phraseIdx);
          setTimeout(tickTypewriter, 300);
          return;
        }
        setTimeout(tickTypewriter, 35);
      } else {
        charIdx++;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          isDeleting = true;
          setTimeout(tickTypewriter, 1600);
          return;
        }
        setTimeout(tickTypewriter, 60);
      }
    }

    setTimeout(tickTypewriter, 1500);
  }

  // =========================================================================
  // Light / Dark Mode Switcher
  // =========================================================================
  function getTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-label]').forEach(function (el) {
      el.textContent = theme === 'light' ? 'Dark' : 'Light';
    });
    try {
      localStorage.setItem('nhb-theme', theme);
    } catch (e) {}
  }

  applyTheme(getTheme());

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyTheme(getTheme() === 'light' ? 'dark' : 'light');
    });
  });

  // =========================================================================
  // Animated Top Navbar Sliding Underline + Scroll Spy
  // =========================================================================
  const topNavbar = document.getElementById('top-navbar');
  const topNav = document.getElementById('top-nav');
  const topNavLine = document.getElementById('top-nav-line');
  const topNavLinks = document.querySelectorAll('.top-nav__link');

  function moveTopLine(targetEl) {
    if (!topNavLine || !topNav || !targetEl) return;
    const navRect = topNav.getBoundingClientRect();
    const elRect = targetEl.getBoundingClientRect();
    if (elRect.width === 0) return;
    topNavLine.style.width = Math.max(24, elRect.width - 20) + 'px';
    topNavLine.style.transform = 'translateX(' + (elRect.left - navRect.left + 10) + 'px)';
  }

  function syncTopLine() {
    const active = document.querySelector('.top-nav__link.is-active') || topNavLinks[0];
    if (active) moveTopLine(active);
  }

  if (topNav) {
    topNavLinks.forEach(function (link) {
      link.addEventListener('mouseenter', function () {
        moveTopLine(link);
      });
      link.addEventListener('click', function () {
        topNavLinks.forEach(function (l) { l.classList.remove('is-active'); });
        link.classList.add('is-active');
        moveTopLine(link);
      });
    });

    topNav.addEventListener('mouseleave', syncTopLine);
    window.addEventListener('resize', syncTopLine);
    requestAnimationFrame(syncTopLine);
  }

  window.addEventListener(
    'scroll',
    function () {
      if (topNavbar) {
        topNavbar.classList.toggle('is-scrolled', window.scrollY > 24);
      }
    },
    { passive: true }
  );

  if ('IntersectionObserver' in window && topNavLinks.length) {
    const observed = ['featured', 'projects', 'craft', 'services', 'experience']
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const match = document.querySelector('.top-nav__link[data-section="' + entry.target.id + '"]');
            if (match) {
              topNavLinks.forEach(function (l) { l.classList.remove('is-active'); });
              match.classList.add('is-active');
              moveTopLine(match);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    observed.forEach(function (sec) { spy.observe(sec); });
  }

  // =========================================================================
  // Animated Mobile Edge-to-Edge Bottom Navigation (<= 768px)
  // =========================================================================
  const mobileScreens = document.querySelectorAll('.mobile-screen');
  const mobileBottomNav = document.getElementById('mobile-bottom-nav');
  const bottomNavIndicator = document.getElementById('bottom-nav-indicator');
  const bottomNavItems = document.querySelectorAll('.bottom-nav__item');

  function isMobileViewport() {
    return window.matchMedia('(max-width: 768px)').matches;
  }

  function moveBottomIndicator(activeBtn) {
    if (!bottomNavIndicator || !mobileBottomNav || !activeBtn) return;
    const navRect = mobileBottomNav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (btnRect.width === 0) return;
    const w = Math.min(44, btnRect.width * 0.55);
    const x = btnRect.left - navRect.left + (btnRect.width - w) / 2;
    bottomNavIndicator.style.width = w + 'px';
    bottomNavIndicator.style.transform = 'translateX(' + x + 'px)';
  }

  function switchMobileTab(tabName) {
    if (!tabName) return;
    body.setAttribute('data-active-tab', tabName);

    mobileScreens.forEach(function (sec) {
      sec.classList.toggle('is-active', sec.getAttribute('data-screen') === tabName);
    });

    let activeBtn = null;
    bottomNavItems.forEach(function (item) {
      const match = item.getAttribute('data-tab') === tabName;
      item.classList.toggle('is-active', match);
      if (match) activeBtn = item;
    });

    if (activeBtn) moveBottomIndicator(activeBtn);

    if (isMobileViewport()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  bottomNavItems.forEach(function (btn) {
    btn.addEventListener('click', function () {
      switchMobileTab(btn.getAttribute('data-tab'));
    });
  });

  window.addEventListener('resize', function () {
    const activeBtn = document.querySelector('.bottom-nav__item.is-active');
    if (activeBtn) moveBottomIndicator(activeBtn);
  });

  requestAnimationFrame(function () {
    const activeBtn = document.querySelector('.bottom-nav__item.is-active');
    if (activeBtn) moveBottomIndicator(activeBtn);
  });

  document.querySelectorAll('[data-go-tab]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      const targetTab = el.getAttribute('data-go-tab');
      if (isMobileViewport()) {
        e.preventDefault();
        switchMobileTab(targetTab);
      }
    });
  });

  // =========================================================================
  // Render Desktop Grid, Mobile App Carousel & Mobile Grouped List
  // =========================================================================
  const desktopGrid = document.getElementById('projects-grid');
  const mobileList = document.getElementById('mobile-work-list');
  const mobileCarousel = document.getElementById('mobile-app-carousel');
  const emptyState = document.getElementById('projects-empty');
  const searchInput = document.getElementById('project-search');
  const segBtns = document.querySelectorAll('.seg-btn');
  const resetFiltersBtn = document.getElementById('reset-filters');

  let activeFilter = 'all';
  let searchQuery = '';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderMobileCarousel() {
    if (!mobileCarousel) return;
    const apps = PROJECTS.filter(function (p) {
      return p.category === 'mobile';
    });

    mobileCarousel.innerHTML = apps
      .map(function (p) {
        return (
          '<article class="carousel-app-card">' +
          '<div class="carousel-app-card__top">' +
          '<div class="app-icon-tile app-icon-tile--mobile">' + esc(p.abbr) + '</div>' +
          '<div>' +
          '<strong>' + esc(p.title) + '</strong>' +
          '<small>' + esc(p.metric) + '</small>' +
          '</div>' +
          '</div>' +
          '<p>' + esc(p.description) + '</p>' +
          '<div class="carousel-app-card__foot">' +
          '<button type="button" class="row-pill" data-open-project="' + esc(p.id) + '">Details</button>' +
          '<a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" class="row-pill row-pill--primary">Open Store</a>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderWorkViews() {
    const q = searchQuery.trim().toLowerCase();
    const list = PROJECTS.filter(function (p) {
      if (activeFilter !== 'all' && p.category !== activeFilter) return false;
      if (!q) return true;
      const hay = [p.title, p.categoryLabel, p.domain, p.description, p.tags.join(' ')].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (list.length === 0) {
      if (desktopGrid) desktopGrid.innerHTML = '';
      if (mobileList) mobileList.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;

    if (desktopGrid) {
      desktopGrid.innerHTML = list
        .map(function (p) {
          const cta = p.linkLabel || (p.category === 'mobile' ? 'Play Store' : 'Visit Site');
          return (
            '<article class="project-card">' +
            '<div class="project-card__head">' +
            '<div class="app-icon-tile app-icon-tile--' + p.category + '">' + esc(p.abbr) + '</div>' +
            '<div class="project-card__head-meta">' +
            '<small>' + esc(p.domain) + '</small>' +
            '</div>' +
            '<span class="project-metric">' + esc(p.metric) + '</span>' +
            '</div>' +
            '<div class="project-card__body">' +
            '<span class="card-cat">' + esc(p.categoryLabel) + '</span>' +
            '<h3 class="project-card__title">' + esc(p.title) + '</h3>' +
            '<p class="project-card__desc">' + esc(p.description) + '</p>' +
            '<div class="project-tags">' +
            p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') +
            '</div>' +
            '<div class="project-card__foot">' +
            '<a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">' + esc(cta) + '</a>' +
            '<button type="button" class="btn btn--ghost btn--sm" data-open-project="' + esc(p.id) + '">Case Notes</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    if (mobileList) {
      mobileList.innerHTML = list
        .map(function (p) {
          const cta = p.category === 'mobile' ? 'App' : p.category === 'web' ? 'Visit' : 'PDF';
          return (
            '<div class="mobile-row">' +
            '<div class="app-icon-tile app-icon-tile--' + p.category + '">' + esc(p.abbr) + '</div>' +
            '<div class="mobile-row__info">' +
            '<strong>' + esc(p.title) + '</strong>' +
            '<small>' + esc(p.domain) + ' · ' + esc(p.metric) + '</small>' +
            '</div>' +
            '<div class="mobile-row__actions">' +
            '<button type="button" class="row-pill" data-open-project="' + esc(p.id) + '">Info</button>' +
            '<a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" class="row-pill row-pill--primary">' + cta + '</a>' +
            '</div>' +
            '</div>'
          );
        })
        .join('');
    }
  }

  segBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      segBtns.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderWorkViews();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      searchQuery = e.target.value || '';
      renderWorkViews();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', function () {
      activeFilter = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      segBtns.forEach(function (b) {
        const isAll = b.getAttribute('data-filter') === 'all';
        b.classList.toggle('is-active', isAll);
        b.setAttribute('aria-selected', String(isAll));
      });
      renderWorkViews();
    });
  }

  renderMobileCarousel();
  renderWorkViews();

  // =========================================================================
  // Modal / Mobile Bottom Sheet Case Notes
  // =========================================================================
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');

  function openProjectSheet(projectId) {
    const p = PROJECTS.find(function (item) {
      return item.id === projectId;
    });
    if (!p || !modal || !modalBody) return;

    const cta = p.linkLabel || (p.category === 'mobile' ? 'Open on Google Play Store' : 'Open Live Website');
    modalBody.innerHTML =
      '<span class="modal-kicker">' + esc(p.categoryLabel) + ' · ' + esc(p.metric) + '</span>' +
      '<h3 id="modal-title">' + esc(p.title) + '</h3>' +
      '<p style="color:var(--ink-secondary);margin:0 0 0.85rem;">' + esc(p.description) + '</p>' +
      '<p style="font-size:0.88rem;margin:0 0 0.85rem;"><strong>Role:</strong> ' + esc(p.role) + '</p>' +
      '<ul class="modal-list">' +
      p.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
      '</ul>' +
      '<div class="project-tags">' +
      p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') +
      '</div>' +
      '<a href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--full" style="margin-top:1rem;">' +
      esc(cta) +
      '</a>';

    modal.hidden = false;
    body.style.overflow = 'hidden';
  }

  function closeProjectSheet() {
    if (!modal) return;
    modal.hidden = true;
    body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    const opener = e.target.closest('[data-open-project]');
    if (opener) {
      openProjectSheet(opener.getAttribute('data-open-project'));
      return;
    }
    if (e.target.hasAttribute('data-close-modal') || e.target.closest('[data-close-modal]')) {
      closeProjectSheet();
    }
  });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeProjectSheet();
    }
  });

  // =========================================================================
  // Copy Email Toast & Hire Me Form
  // =========================================================================
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2500);
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const val = btn.getAttribute('data-copy') || '';
      if (!val) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          showToast('Copied email: ' + val);
        });
      } else {
        showToast(val);
      }
    });
  });

  const hireForm = document.getElementById('hire-form');
  const whatsappBtn = document.getElementById('send-whatsapp');
  const formFeedback = document.getElementById('form-feedback');

  function getBrief() {
    return {
      name: (document.getElementById('client-name')?.value || '').trim(),
      email: (document.getElementById('client-email')?.value || '').trim(),
      type: document.getElementById('project-type')?.value || '',
      timeline: document.getElementById('project-timeline')?.value || '',
      brief: (document.getElementById('project-brief')?.value || '').trim()
    };
  }

  function validateBrief(d) {
    if (!d.name || !d.brief) {
      if (formFeedback) formFeedback.textContent = 'Please add your name and a short project summary.';
      return false;
    }
    return true;
  }

  if (hireForm) {
    hireForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const d = getBrief();
      if (!validateBrief(d)) return;
      const subject = encodeURIComponent('Freelance Project: ' + d.type + ' — ' + d.name);
      const mailBody = encodeURIComponent(
        'Hi Hari,\n\nName: ' + d.name + '\nEmail: ' + (d.email || 'N/A') +
        '\nProject: ' + d.type + '\nTimeline: ' + d.timeline + '\n\nDetails:\n' + d.brief
      );
      if (formFeedback) formFeedback.textContent = 'Opening your email app...';
      window.location.href = 'mailto:charineelagiri742@gmail.com?subject=' + subject + '&body=' + mailBody;
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function () {
      const d = getBrief();
      if (!validateBrief(d)) return;
      const text = encodeURIComponent(
        'Hi Hari, I would like to hire you.\nName: ' + d.name +
        '\nProject: ' + d.type + '\nTimeline: ' + d.timeline + '\nDetails: ' + d.brief
      );
      if (formFeedback) formFeedback.textContent = 'Opening WhatsApp...';
      window.open('https://wa.me/916302216549?text=' + text, '_blank', 'noopener,noreferrer');
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
