/**
 * ============================================================================
 * ROYAL INDIAN WEDDING INVITATION — DATA & INTERACTIVE ENGINE
 * Edit `WEDDING_DATA` below to customize names, dates, events, and photos.
 * ============================================================================
 */

const WEDDING_DATA = {
  couple: {
    groomFirst: 'Aarav',
    brideFirst: 'Ananya',
    groomFullName: 'Aarav Sharma',
    brideFullName: 'Ananya Verma',
    coupleShort: 'Aarav & Ananya',
    coupleSignoff: 'With Love, Aarav & Ananya',
    monogram: 'A & A',
    groomParents: 'Mr. Rajesh Sharma & Mrs. Sunita Sharma',
    brideParents: 'Mr. Amit Verma & Mrs. Pooja Verma',
    groomBio:
      'Guided by grace, warmth, and cherished family values, Aarav steps into a lifelong bond of joy and devotion.',
    brideBio:
      'Radiant with kindness, artistry, and timeless elegance, Ananya brings light and laughter to every moment.',
    groomPhoto: 'assets/images/groom-aarav.jpg',
    bridePhoto: 'assets/images/bride-ananya.jpg'
  },

  ceremonyMeta: {
    weddingDate: '15 February 2027',
    weddingCity: 'Jaipur, Rajasthan',
    weddingLocation: 'Jaipur, Rajasthan, India',
    weddingDateLocation: '15 February 2027 • Jaipur, Rajasthan, India',
    targetDateISO: '2027-02-15T19:00:00+05:30',
    ganeshMessage:
      '“With the blessings of Lord Ganesha, we invite you to celebrate the beginning of our forever.”',
    blessingsMessage:
      'Your presence will make our special day even more memorable. We look forward to celebrating this beautiful beginning with you.'
  },

  venue: {
    venueName: 'Royal Heritage Palace',
    venueAddress: 'Jaipur, Rajasthan, India',
    venueDescription:
      'Nestled amidst sandstone arches, fragrant courtyards, and regal Rajputana grandeur in the Pink City of Jaipur.',
    venuePhoto: 'assets/images/venue-palace.jpg',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Jaipur+Rajasthan+India'
  },

  story: [
    {
      date: 'January 2023',
      title: 'First Meeting',
      description:
        'A serendipitous winter evening in Jaipur introduced two kindred spirits over warm chai and effortless conversation.'
    },
    {
      date: 'June 2023',
      title: 'Our Friendship',
      description:
        'Monsoon drives, shared laughter, and endless stories turned a chance introduction into an inseparable bond.'
    },
    {
      date: 'August 2025',
      title: 'The Proposal',
      description:
        'Under a starlit palace courtyard glowing with diyas, Aarav asked Ananya to walk every tomorrow together.'
    },
    {
      date: 'December 2026',
      title: 'Engagement',
      description:
        'Surrounded by elders, floral garlands, and joyous blessings, both families sealed our union with golden rings.'
    },
    {
      date: 'February 2027',
      title: 'Wedding Day',
      description:
        'Seven sacred vows around the holy fire as Aarav and Ananya begin their royal journey as one.'
    }
  ],

  events: [
    {
      id: 'haldi',
      theme: 'haldi',
      title: 'Haldi Ceremony',
      date: '13 February 2027',
      time: '10:00 AM',
      venue: 'Royal Garden Palace',
      dressCode: 'Yellow Traditional Attire'
    },
    {
      id: 'mehendi',
      theme: 'mehendi',
      title: 'Mehendi Ceremony',
      date: '13 February 2027',
      time: '5:00 PM',
      venue: 'Royal Garden Palace',
      dressCode: 'Green Traditional Attire'
    },
    {
      id: 'sangeet',
      theme: 'sangeet',
      title: 'Sangeet Night',
      date: '14 February 2027',
      time: '7:00 PM',
      venue: 'Grand Royal Banquet',
      dressCode: 'Traditional Indian Glamour'
    },
    {
      id: 'wedding',
      theme: 'wedding',
      title: 'Wedding Ceremony',
      date: '15 February 2027',
      time: '7:00 PM',
      venue: 'Royal Heritage Palace, Jaipur',
      dressCode: 'Traditional Indian Wedding Attire'
    },
    {
      id: 'reception',
      theme: 'reception',
      title: 'Reception',
      date: '16 February 2027',
      time: '7:30 PM',
      venue: 'Royal Heritage Palace, Jaipur',
      dressCode: 'Formal Ethnic Wear'
    }
  ],

  gallery: [
    {
      src: 'assets/images/gallery-prewedding.jpg',
      alt: 'Aarav and Ananya pre-wedding photoshoot under Rajasthani palace arches',
      title: 'Golden Hour at the Palace Arches',
      category: 'couple',
      categoryLabel: 'Pre-Wedding Photoshoot'
    },
    {
      src: 'assets/images/gallery-haldi.jpg',
      alt: 'Vibrant yellow marigold flowers and brass urli bowls for Haldi ceremony',
      title: 'Sunlit Haldi & Marigold Blessings',
      category: 'ceremonies',
      categoryLabel: 'Haldi Ceremony'
    },
    {
      src: 'assets/images/groom-aarav.jpg',
      alt: 'Royal Groom portrait of Aarav Sharma in ivory sherwani',
      title: 'The Groom — Aarav Sharma',
      category: 'couple',
      categoryLabel: 'Couple Portraits'
    },
    {
      src: 'assets/images/gallery-decor.jpg',
      alt: 'Traditional Indian wedding mandap decorated with roses, jasmine, and diyas',
      title: 'Sacred Mandap & Royal Decor',
      category: 'decor',
      categoryLabel: 'Traditional Decorations'
    },
    {
      src: 'assets/images/gallery-mehendi.jpg',
      alt: 'Bridal hands adorned with intricate henna paisley designs and emerald bangles',
      title: 'Intricate Bridal Mehendi',
      category: 'ceremonies',
      categoryLabel: 'Mehendi Ceremony'
    },
    {
      src: 'assets/images/bride-ananya.jpg',
      alt: 'Royal Bride portrait of Ananya Verma in maroon bridal lehenga',
      title: 'The Bride — Ananya Verma',
      category: 'couple',
      categoryLabel: 'Couple Portraits'
    },
    {
      src: 'assets/images/gallery-engagement.jpg',
      alt: 'Couple hands exchanging floral varmala garlands and engagement rings',
      title: 'The Engagement & Ring Ceremony',
      category: 'ceremonies',
      categoryLabel: 'Engagement'
    },
    {
      src: 'assets/images/gallery-flowers.jpg',
      alt: 'Wedding floral arrangements with crimson roses, marigolds, and chandeliers',
      title: 'Crimson Roses & Mogra Garlands',
      category: 'decor',
      categoryLabel: 'Wedding Flowers'
    }
  ]
};

/**
 * Custom traditional Indian SVG illustrations for each ceremony card.
 */
const EVENT_ICONS = {
  haldi: `
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="22" r="10" fill="#FFD54F" stroke="#C98A12" stroke-width="2"/>
      <circle cx="32" cy="22" r="5" fill="#FF8F00"/>
      <path d="M12 34 C16 50 48 50 52 34 Z" fill="#D4AF37" stroke="#800020" stroke-width="1.8"/>
      <ellipse cx="32" cy="34" rx="20" ry="5" fill="#FFF3C4" stroke="#C98A12" stroke-width="1.6"/>
      <path d="M22 14 L20 8 M32 10 L32 4 M42 14 L44 8" stroke="#FF8F00" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  mehendi: `
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 10 C42 20 48 30 44 44 C41 52 23 52 20 44 C16 30 22 20 32 10 Z" fill="rgba(18,61,42,0.14)" stroke="#123D2A" stroke-width="2.2"/>
      <circle cx="32" cy="35" r="7" stroke="#D4AF37" stroke-width="1.8"/>
      <circle cx="32" cy="35" r="2.5" fill="#800020"/>
      <path d="M25 25 Q32 20 39 25 M24 44 Q32 49 40 44" stroke="#123D2A" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,
  sangeet: `
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <ellipse cx="32" cy="34" rx="20" ry="11" fill="#800020" stroke="#D4AF37" stroke-width="2"/>
      <ellipse cx="14" cy="34" rx="4" ry="10" fill="#FFF8E7" stroke="#D4AF37" stroke-width="1.8"/>
      <ellipse cx="50" cy="34" rx="4" ry="10" fill="#FFF8E7" stroke="#D4AF37" stroke-width="1.8"/>
      <path d="M18 27 L26 42 L34 25 L42 42 L46 27" stroke="#F7E199" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M28 16 V8 L38 6 V14" stroke="#D4AF37" stroke-width="2" stroke-linecap="round"/>
      <circle cx="26" cy="17" r="2.5" fill="#D4AF37"/>
      <circle cx="36" cy="15" r="2.5" fill="#D4AF37"/>
    </svg>`,
  wedding: `
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M12 22 L32 10 L52 22" stroke="#D4AF37" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M16 22 V52 M48 22 V52 M10 52 H54" stroke="#800020" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M32 28 C36 33 37 38 32 43 C27 38 28 33 32 28 Z" fill="#FF9800"/>
      <path d="M25 45 H39 L36 52 H28 Z" fill="#D4AF37" stroke="#800020" stroke-width="1.5"/>
    </svg>`,
  reception: `
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 8 V16 M18 22 Q32 14 46 22" stroke="#D4AF37" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M14 26 H50 L44 38 H20 Z" fill="rgba(212,175,55,0.22)" stroke="#800020" stroke-width="2"/>
      <circle cx="22" cy="44" r="3" fill="#F7E199" stroke="#D4AF37"/>
      <circle cx="32" cy="46" r="3.5" fill="#F7E199" stroke="#D4AF37"/>
      <circle cx="42" cy="44" r="3" fill="#F7E199" stroke="#D4AF37"/>
      <path d="M18 54 H46" stroke="#800020" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`
};

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  bindWeddingData();
  renderStoryTimeline();
  renderEvents();
  renderGallery();

  const particleController = initAmbientCanvas(prefersReducedMotion);
  initOpeningEnvelope(particleController, prefersReducedMotion);
  initNavigation();
  initCountdownTimer();
  initLightbox();
  initRsvpForm();
  initScrollAnimations(prefersReducedMotion);
});

/* ==========================================================================
   1. DATA BINDING & DYNAMIC SECTIONS
   ========================================================================== */

function bindWeddingData() {
  const flatData = {
    ...WEDDING_DATA.couple,
    ...WEDDING_DATA.ceremonyMeta,
    ...WEDDING_DATA.venue
  };

  document.querySelectorAll('[data-bind]').forEach((el) => {
    const key = el.dataset.bind;
    if (flatData[key]) {
      el.textContent = flatData[key];
    }
  });

  document.querySelectorAll('[data-bind-src]').forEach((img) => {
    const key = img.dataset.bindSrc;
    if (flatData[key]) {
      img.setAttribute('src', flatData[key]);
    }
  });

  const directionsBtn = document.getElementById('venue-directions-link');
  if (directionsBtn && WEDDING_DATA.venue.directionsUrl) {
    directionsBtn.href = WEDDING_DATA.venue.directionsUrl;
  }
}

function renderStoryTimeline() {
  const container = document.getElementById('story-timeline');
  if (!container) return;

  container.innerHTML = WEDDING_DATA.story
    .map(
      (item) => `
      <li class="timeline-item reveal-up">
        <span class="timeline-node" aria-hidden="true">❖</span>
        <article class="timeline-card">
          <span class="timeline-date">${escapeHtml(item.date)}</span>
          <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
          <p class="timeline-desc">${escapeHtml(item.description)}</p>
        </article>
      </li>
    `
    )
    .join('');
}

function renderEvents() {
  const container = document.getElementById('events-grid');
  if (!container) return;

  container.innerHTML = WEDDING_DATA.events
    .map(
      (ev) => `
      <article class="event-card reveal-up" data-theme="${escapeHtml(ev.theme)}">
        <img src="assets/decorations/corner-paisley.svg" alt="" class="card-corner corner-tl" aria-hidden="true" />
        <img src="assets/decorations/corner-paisley.svg" alt="" class="card-corner corner-br" aria-hidden="true" />
        <div class="event-icon-wrap">
          ${EVENT_ICONS[ev.theme] || EVENT_ICONS.wedding}
        </div>
        <h3 class="event-title">${escapeHtml(ev.title)}</h3>
        <ul class="event-details">
          <li><span class="event-detail-key">Date</span><span>${escapeHtml(ev.date)}</span></li>
          <li><span class="event-detail-key">Time</span><span>${escapeHtml(ev.time)}</span></li>
          <li><span class="event-detail-key">Venue</span><span>${escapeHtml(ev.venue)}</span></li>
        </ul>
        <p class="event-dress-pill">Dress Code: ${escapeHtml(ev.dressCode)}</p>
      </article>
    `
    )
    .join('');
}

function renderGallery(filter = 'all') {
  const container = document.getElementById('gallery-masonry');
  if (!container) return;

  container.innerHTML = WEDDING_DATA.gallery
    .map((photo, index) => {
      const hiddenAttr = filter !== 'all' && photo.category !== filter ? 'hidden' : '';
      return `
        <figure
          class="gallery-item"
          data-index="${index}"
          data-category="${escapeHtml(photo.category)}"
          tabindex="0"
          role="button"
          aria-label="Open photo: ${escapeHtml(photo.title)}"
          ${hiddenAttr}
        >
          <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy" />
          <figcaption class="gallery-caption-overlay">
            <span class="gallery-tag">${escapeHtml(photo.categoryLabel)}</span>
            <span class="gallery-title">${escapeHtml(photo.title)}</span>
          </figcaption>
        </figure>
      `;
    })
    .join('');
}

/* ==========================================================================
   2. OPENING ENVELOPE EXPERIENCE
   ========================================================================== */

function initOpeningEnvelope(particleController, prefersReducedMotion) {
  const openingScreen = document.getElementById('opening-screen');
  const envelope = document.getElementById('invitation-envelope');
  const openBtn = document.getElementById('open-invitation-btn');

  if (!openingScreen || !envelope || !openBtn) {
    document.body.classList.remove('is-locked');
    return;
  }

  let hasOpened = false;

  const openInvitation = () => {
    if (hasOpened) return;
    hasOpened = true;

    openBtn.disabled = true;
    envelope.classList.add('is-opening');

    if (particleController && !prefersReducedMotion) {
      particleController.triggerBurst();
    }

    const revealDelay = prefersReducedMotion ? 120 : 1250;
    window.setTimeout(() => {
      openingScreen.classList.add('is-dismissed');
      document.body.classList.remove('is-locked');
      window.setTimeout(() => {
        openingScreen.setAttribute('aria-hidden', 'true');
        if (window.ScrollTrigger) {
          window.ScrollTrigger.refresh();
        }
      }, 900);
    }, revealDelay);
  };

  openBtn.addEventListener('click', openInvitation);
  envelope.addEventListener('click', openInvitation);
}

/* ==========================================================================
   3. AMBIENT FALLING PETALS & FLOATING GOLD PARTICLES CANVAS
   ========================================================================== */

function initAmbientCanvas(prefersReducedMotion) {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas || prefersReducedMotion) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  const petals = [];
  const sparkles = [];
  const petalColors = [
    'rgba(255, 167, 38, 0.58)', // Marigold saffron
    'rgba(255, 202, 40, 0.52)', // Bright marigold
    'rgba(186, 36, 62, 0.5)',   // Royal rose petal
    'rgba(255, 248, 231, 0.62)' // Jasmine bud
  ];

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const createPetal = (startAtTop = false) => ({
    x: Math.random() * width,
    y: startAtTop ? -20 - Math.random() * 80 : Math.random() * height,
    size: 4 + Math.random() * 6,
    speedY: 0.45 + Math.random() * 0.75,
    speedX: -0.35 + Math.random() * 0.7,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    swayPhase: Math.random() * Math.PI * 2,
    color: petalColors[Math.floor(Math.random() * petalColors.length)]
  });

  const createSparkle = (burst = false) => ({
    x: burst ? width * 0.5 + (Math.random() - 0.5) * 140 : Math.random() * width,
    y: burst ? height * 0.48 + (Math.random() - 0.5) * 80 : Math.random() * height,
    radius: 1 + Math.random() * 2.2,
    vx: burst ? (Math.random() - 0.5) * 4.2 : (Math.random() - 0.5) * 0.25,
    vy: burst ? (Math.random() - 0.7) * 4.2 : -0.15 - Math.random() * 0.35,
    alpha: burst ? 1 : 0.25 + Math.random() * 0.6,
    life: burst ? 85 + Math.random() * 40 : Infinity
  });

  const seed = () => {
    petals.length = 0;
    sparkles.length = 0;
    const isSmall = width < 640;
    const petalCount = isSmall ? 14 : 24;
    const sparkleCount = isSmall ? 20 : 34;

    for (let i = 0; i < petalCount; i += 1) petals.push(createPetal(false));
    for (let i = 0; i < sparkleCount; i += 1) sparkles.push(createSparkle(false));
  };

  resize();
  seed();
  window.addEventListener('resize', () => {
    resize();
    seed();
  });

  const animate = () => {
    ctx.clearRect(0, 0, width, height);

    // Draw floating golden sparkles
    for (let i = sparkles.length - 1; i >= 0; i -= 1) {
      const s = sparkles[i];
      s.x += s.vx;
      s.y += s.vy;

      if (s.life !== Infinity) {
        s.life -= 1;
        s.alpha = Math.max(0, s.life / 110);
        if (s.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
      } else {
        if (s.y < -10) s.y = height + 10;
        if (s.x < -10) s.x = width + 10;
        if (s.x > width + 10) s.x = -10;
      }

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247, 225, 153, ${s.alpha})`;
      ctx.fill();
    }

    // Draw falling flower petals
    petals.forEach((p) => {
      p.swayPhase += 0.02;
      p.x += p.speedX + Math.sin(p.swayPhase) * 0.45;
      p.y += p.speedY;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    window.requestAnimationFrame(animate);
  };

  window.requestAnimationFrame(animate);

  return {
    triggerBurst() {
      for (let i = 0; i < 48; i += 1) {
        sparkles.push(createSparkle(true));
      }
    }
  };
}

/* ==========================================================================
   4. NAVIGATION & SMOOTH SCROLLING
   ========================================================================== */

function initNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('back-to-top');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      navMenu.classList.toggle('is-open');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
      });
    });
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Highlight active section in navbar
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ==========================================================================
   5. REAL-TIME WEDDING COUNTDOWN TIMER
   ========================================================================== */

function initCountdownTimer() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetMs = new Date(WEDDING_DATA.ceremonyMeta.targetDateISO).getTime();

  const updateValue = (el, nextText) => {
    if (el.textContent !== nextText) {
      el.textContent = nextText;
      el.classList.remove('is-ticking');
      void el.offsetWidth;
      el.classList.add('is-ticking');
    }
  };

  const tick = () => {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    updateValue(daysEl, String(days).padStart(3, '0'));
    updateValue(hoursEl, String(hours).padStart(2, '0'));
    updateValue(minsEl, String(mins).padStart(2, '0'));
    updateValue(secsEl, String(secs).padStart(2, '0'));
  };

  tick();
  window.setInterval(tick, 1000);
}

/* ==========================================================================
   6. GALLERY FILTERS & ACCESSIBLE LIGHTBOX
   ========================================================================== */

function initLightbox() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryGrid = document.getElementById('gallery-masonry');
  const lightbox = document.getElementById('gallery-lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCategory = document.getElementById('lightbox-category');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbClose = document.getElementById('lightbox-close');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  if (!galleryGrid || !lightbox) return;

  let activeFilter = 'all';
  let visibleIndices = WEDDING_DATA.gallery.map((_, idx) => idx);
  let currentPos = 0;
  let lastFocusedEl = null;

  const refreshVisibleIndices = () => {
    visibleIndices = WEDDING_DATA.gallery
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => activeFilter === 'all' || item.category === activeFilter)
      .map(({ idx }) => idx);
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });
      renderGallery(activeFilter);
      refreshVisibleIndices();
    });
  });

  const showSlide = (pos) => {
    if (!visibleIndices.length) return;
    currentPos = (pos + visibleIndices.length) % visibleIndices.length;
    const item = WEDDING_DATA.gallery[visibleIndices[currentPos]];

    lbImg.style.opacity = '0.25';
    window.setTimeout(() => {
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCaption.textContent = item.title;
      lbCategory.textContent = item.categoryLabel;
      lbCounter.textContent = `${currentPos + 1} of ${visibleIndices.length}`;
      lbImg.style.opacity = '1';
    }, 110);
  };

  const openModal = (galleryIndex) => {
    lastFocusedEl = document.activeElement;
    refreshVisibleIndices();
    const pos = visibleIndices.indexOf(galleryIndex);
    showSlide(pos >= 0 ? pos : 0);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  };

  const closeModal = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  galleryGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.gallery-item');
    if (card) openModal(Number(card.dataset.index));
  });

  galleryGrid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.gallery-item');
      if (card) {
        e.preventDefault();
        openModal(Number(card.dataset.index));
      }
    }
  });

  lbClose.addEventListener('click', closeModal);
  lbPrev.addEventListener('click', () => showSlide(currentPos - 1));
  lbNext.addEventListener('click', () => showSlide(currentPos + 1));
  lightbox.querySelector('[data-lightbox-close]').addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') showSlide(currentPos - 1);
    if (e.key === 'ArrowRight') showSlide(currentPos + 1);
  });

  // Touch swipe navigation on mobile
  let touchStartX = 0;
  lightbox.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  lightbox.addEventListener(
    'touchend',
    (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        showSlide(deltaX > 0 ? currentPos - 1 : currentPos + 1);
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   7. RSVP FORM VALIDATION & LOCALSTORAGE PERSISTENCE
   ========================================================================== */

function initRsvpForm() {
  const STORAGE_KEY = 'royal_wedding_rsvps_v1';
  const form = document.getElementById('rsvp-form');
  const successBox = document.getElementById('rsvp-success');
  const successText = document.getElementById('rsvp-success-text');
  const resetBtn = document.getElementById('rsvp-reset-btn');
  const drawer = document.getElementById('saved-rsvp-drawer');
  const savedList = document.getElementById('saved-rsvp-list');

  if (!form || !successBox) return;

  const getSavedRsvps = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const renderSavedRsvps = () => {
    const items = getSavedRsvps();
    if (!items.length || !drawer || !savedList) {
      if (drawer) drawer.hidden = true;
      return;
    }

    drawer.hidden = false;
    savedList.innerHTML = items
      .slice(-5)
      .reverse()
      .map(
        (entry) => `
        <li class="saved-rsvp-item">
          <span><strong>${escapeHtml(entry.name)}</strong> (${escapeHtml(entry.guests)} ${Number(entry.guests) === 1 ? 'Guest' : 'Guests'})</span>
          <span>${escapeHtml(entry.attendance === 'Accept' ? 'Joyfully Accepts' : 'Regretfully Declines')}</span>
        </li>
      `
      )
      .join('');
  };

  const setError = (fieldName, message) => {
    const errEl = document.getElementById(`err-${fieldName}`);
    const inputEl = form.querySelector(`[name="${fieldName}"]`);
    if (errEl) errEl.textContent = message;
    if (inputEl && inputEl.type !== 'radio') {
      inputEl.classList.toggle('is-invalid', Boolean(message));
    }
  };

  const validate = () => {
    let valid = true;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const guests = form.guests.value;
    const attendance = form.attendance.value;
    const message = form.message.value.trim();

    if (name.length < 2) {
      setError('name', 'Please enter your full name.');
      valid = false;
    } else setError('name', '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('email', 'Please enter a valid email address.');
      valid = false;
    } else setError('email', '');

    if (phone.replace(/\D/g, '').length < 7) {
      setError('phone', 'Please enter a valid phone number.');
      valid = false;
    } else setError('phone', '');

    if (!guests) {
      setError('guests', 'Please select the number of guests.');
      valid = false;
    } else setError('guests', '');

    if (!attendance) {
      setError('attendance', 'Please confirm whether you will attend.');
      valid = false;
    } else setError('attendance', '');

    if (message.length < 3) {
      setError('message', 'Please share a short wish or message for the couple.');
      valid = false;
    } else setError('message', '');

    return valid;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submission = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      guests: form.guests.value,
      attendance: form.attendance.value,
      message: form.message.value.trim(),
      submittedAt: new Date().toISOString()
    };

    const existing = getSavedRsvps();
    existing.push(submission);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota errors gracefully
    }

    form.hidden = true;
    successBox.hidden = false;
    successText.textContent =
      submission.attendance === 'Accept'
        ? `Thank you, ${submission.name}! We are delighted to welcome your party of ${submission.guests} to Jaipur.`
        : `Thank you, ${submission.name}. We will deeply miss your presence, and cherish your warm blessings.`;

    renderSavedRsvps();
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      successBox.hidden = true;
      form.hidden = false;
    });
  }

  renderSavedRsvps();
}

/* ==========================================================================
   8. SCROLL-TRIGGERED ANIMATIONS (GSAP + INTERSECTION OBSERVER FALLBACK)
   ========================================================================== */

function initScrollAnimations(prefersReducedMotion) {
  const revealElements = document.querySelectorAll('.reveal-up');
  const timelineProgress = document.getElementById('timeline-progress');
  const storySection = document.getElementById('story');
  const heroBgImg = document.getElementById('hero-parallax-img');

  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    if (timelineProgress) timelineProgress.style.height = '100%';
    return;
  }

  // Use GSAP + ScrollTrigger when available
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    window.gsap.utils.toArray('.reveal-up').forEach((el) => {
      window.gsap.fromTo(
        el,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        }
      );
    });

    if (heroBgImg) {
      window.gsap.to(heroBgImg, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    if (timelineProgress && storySection) {
      window.gsap.to(timelineProgress, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: storySection,
          start: 'top 65%',
          end: 'bottom 75%',
          scrub: true
        }
      });
    }
    return;
  }

  // Lightweight IntersectionObserver fallback
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Scroll listener fallback for timeline progress & hero parallax
  window.addEventListener(
    'scroll',
    () => {
      if (heroBgImg) {
        const y = Math.min(window.scrollY * 0.14, 70);
        heroBgImg.style.transform = `translateY(${y}px) scale(1.04)`;
      }
      if (timelineProgress && storySection) {
        const rect = storySection.getBoundingClientRect();
        const total = rect.height || 1;
        const progress = Math.min(100, Math.max(0, ((window.innerHeight * 0.7 - rect.top) / total) * 100));
        timelineProgress.style.height = `${progress}%`;
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   UTILITY
   ========================================================================== */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
