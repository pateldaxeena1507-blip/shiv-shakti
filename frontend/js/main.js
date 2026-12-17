(() => {
  const {
    SITE_CONFIG,
    STATS,
    TESTIMONIALS,
    PROCESS_STEPS,
    buildWhatsAppUrl,
  } = window.ShivShaktiConfig;
  const { SERVICES, PROJECTS } = window.ShivShaktiData;

// Inline SVG icon helpers (crisp at all DPIs, zero external icon dependency)
const ICONS = {
  whatsapp:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  expand:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
  pin:
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  star:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="#B7791F" stroke="#B7791F" stroke-width="1.5" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  check:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  alert:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  menu:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
  close:
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
};

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* --------------------------------------------------------------------------
   1. Header Scroll & Mobile Menu
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.querySelector("[data-header]");
  const toggleBtn = document.querySelector("[data-menu-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (!header) return;

  const isHome = header.dataset.transparentHero === "true";

  const syncHeader = () => {
    const isOpen = drawer && drawer.classList.contains("is-open");
    if (isHome && window.scrollY <= 36 && !isOpen) {
      header.classList.add("is-transparent");
    } else {
      header.classList.remove("is-transparent");
    }
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      const opening = !drawer.classList.contains("is-open");
      drawer.classList.toggle("is-open", opening);
      toggleBtn.setAttribute("aria-expanded", String(opening));
      toggleBtn.setAttribute(
        "aria-label",
        opening ? "Close navigation menu" : "Open navigation menu"
      );
      toggleBtn.innerHTML = opening ? ICONS.close : ICONS.menu;
      syncHeader();
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.innerHTML = ICONS.menu;
        syncHeader();
      });
    });
  }
}

/* --------------------------------------------------------------------------
   2. Scroll Reveal & Animated Stats Count-Up (respects prefers-reduced-motion)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".fade-up");
  if (!items.length) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  // Apply gentle stagger delay for sibling cards in the same grid
  items.forEach((el) => {
    const parent = el.parentElement;
    if (parent) {
      const idx = Array.from(parent.children).indexOf(el);
      if (idx > 0 && idx < 8) {
        el.style.transitionDelay = `${idx * 70}ms`;
      }
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   3. Home Page: Stats (Count-Up), Featured Projects, Process, Testimonials
   -------------------------------------------------------------------------- */
function renderStats() {
  const host = document.getElementById("stats-grid");
  if (!host) return;
  host.innerHTML = STATS.map(
    (s) => `
      <div class="stat-card fade-up">
        <p class="stat-value" data-count-target="${escapeHtml(s.value)}">${escapeHtml(
      s.value
    )}</p>
        <p class="stat-label">${escapeHtml(s.label)}</p>
      </div>`
  ).join("");

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReduced || !("IntersectionObserver" in window)) return;

  const counters = host.querySelectorAll("[data-count-target]");
  const animateCount = (el) => {
    const raw = el.dataset.countTarget || "";
    const match = raw.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2] || "";
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((c) => statObserver.observe(c));
}

function renderProcessSteps(hostId) {
  const host = document.getElementById(hostId);
  if (!host) return;
  host.innerHTML = PROCESS_STEPS.map(
    (step) => `
      <div class="dark-card fade-up">
        <span class="step-badge">${escapeHtml(step.step)}</span>
        <h3 class="font-heading" style="margin-top:1.15rem;font-size:1.25rem;color:#D9A441;">
          ${escapeHtml(step.title)}
        </h3>
        <p style="margin-top:0.5rem;font-size:0.9rem;color:rgba(250,247,242,0.8);line-height:1.55;">
          ${escapeHtml(step.description)}
        </p>
      </div>`
  ).join("");
}

function initTestimonialsSlider() {
  const box = document.getElementById("testimonial-slider");
  if (!box) return;

  let index = 0;
  const quoteEl = box.querySelector("[data-t-quote]");
  const nameEl = box.querySelector("[data-t-name]");
  const roleEl = box.querySelector("[data-t-role]");
  const typeEl = box.querySelector("[data-t-type]");
  const starsEl = box.querySelector("[data-t-stars]");
  const dotsEl = box.querySelector("[data-t-dots]");
  const prevBtn = box.querySelector("[data-t-prev]");
  const nextBtn = box.querySelector("[data-t-next]");

  const render = () => {
    const t = TESTIMONIALS[index];
    if (!t) return;
    quoteEl.textContent = `“${t.quote}”`;
    nameEl.textContent = t.name;
    roleEl.textContent = `${t.role} · ${t.location}`;
    typeEl.textContent = t.projectType;
    starsEl.setAttribute("aria-label", `${t.rating} out of 5 stars`);
    starsEl.innerHTML = Array.from({ length: t.rating })
      .map(() => ICONS.star)
      .join("");

    dotsEl.innerHTML = TESTIMONIALS.map(
      (item, i) => `
        <button
          type="button"
          class="slider-dot ${i === index ? "is-active" : ""}"
          aria-label="View testimonial ${i + 1}"
          data-dot-index="${i}"
        ></button>`
    ).join("");

    dotsEl.querySelectorAll("[data-dot-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        index = Number(btn.dataset.dotIndex);
        render();
      });
    });
  };

  prevBtn?.addEventListener("click", () => {
    index = (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    render();
  });

  nextBtn?.addEventListener("click", () => {
    index = (index + 1) % TESTIMONIALS.length;
    render();
  });

  // Gentle auto-advance every 6 seconds (pauses on hover, respects reduced motion)
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (!prefersReduced) {
    let paused = false;
    box.addEventListener("mouseenter", () => {
      paused = true;
    });
    box.addEventListener("mouseleave", () => {
      paused = false;
    });
    setInterval(() => {
      if (!paused) {
        index = (index + 1) % TESTIMONIALS.length;
        render();
      }
    }, 6000);
  }

  render();
}

/* --------------------------------------------------------------------------
   Before / After Interactive Comparison Component
   -------------------------------------------------------------------------- */
function buildBeforeAfterHtml({
  afterImage,
  afterAlt,
  beforeImage,
  beforeAlt,
  sizeClass = "",
  overlayHtml = "",
  controlsClass = "",
  labelText = "Slide Before / After",
  detailUrl = "",
}) {
  // If no pixel-aligned Before image exists for this variant, render a clean single-photo showcase
  if (!beforeImage) {
    const isTall = sizeClass.includes("ba-tall");
    const isDetail = sizeClass.includes("ba-detail");
    if (isDetail) {
      return `
        <div class="detail-photo-frame">
          <img src="${escapeHtml(afterImage)}" alt="${escapeHtml(afterAlt)}" />
        </div>`;
    }
    const mediaCls = isTall ? "card-media card-media-tall" : "card-media";
    const mediaTag = detailUrl
      ? `<a href="${escapeHtml(detailUrl)}" class="${mediaCls}" aria-label="View details for ${escapeHtml(
          afterAlt
        )}">`
      : `<div class="${mediaCls}">`;
    const mediaClose = detailUrl ? `</a>` : `</div>`;
    return `
      ${mediaTag}
        <img src="${escapeHtml(afterImage)}" alt="${escapeHtml(afterAlt)}" />
        <div class="card-media-overlay" aria-hidden="true"></div>
        ${overlayHtml}
      ${mediaClose}
      <div class="ba-controls" style="justify-content:space-between;">
        <span class="ba-hint-text">Completed Original Design</span>
        <span style="font-size:0.72rem;font-weight:600;color:#8A5A14;">Finished Project</span>
      </div>`;
  }

  return `
    <div class="ba-wrap" data-ba-wrap>
      <div class="ba-slider ${sizeClass}" data-ba-slider style="--ba-pos: 50%;">
        <img class="ba-img ba-img-after" src="${escapeHtml(afterImage)}" alt="${escapeHtml(
    afterAlt
  )}" />
        <div class="ba-before-layer">
          <img class="ba-img ba-img-before" src="${escapeHtml(beforeImage)}" alt="${escapeHtml(
    beforeAlt || `Before stage: ${afterAlt}`
  )}" />
        </div>
        <span class="ba-label ba-label-before">Before</span>
        <span class="ba-label ba-label-after">After</span>
        ${overlayHtml}
        <div class="ba-divider" aria-hidden="true">
          <span class="ba-handle">⇄</span>
        </div>
        <input
          type="range"
          class="ba-range"
          min="0"
          max="100"
          value="50"
          aria-label="Slide to compare before and after: ${escapeHtml(afterAlt)}"
        />
      </div>
      <div class="ba-controls ${controlsClass}">
        <span class="ba-hint-text">${escapeHtml(labelText)}</span>
        <div class="ba-preset-group" role="group" aria-label="Comparison view presets">
          <button type="button" class="ba-preset-btn" data-ba-preset="100">Before</button>
          <button type="button" class="ba-preset-btn is-active" data-ba-preset="50">Split</button>
          <button type="button" class="ba-preset-btn" data-ba-preset="0">After</button>
        </div>
      </div>
    </div>`;
}

function initBeforeAfterSliders(root = document) {
  const wraps = root.querySelectorAll("[data-ba-wrap]");
  if (!wraps.length) return;

  const setSliderPos = (wrap, val, animate = false) => {
    const slider = wrap.querySelector("[data-ba-slider]");
    const range = wrap.querySelector(".ba-range");
    if (!slider) return;
    slider.classList.toggle("is-preset-transition", animate);
    const clamped = Math.max(0, Math.min(100, Number(val)));
    slider.style.setProperty("--ba-pos", `${clamped}%`);
    if (range) range.value = String(clamped);

    wrap.querySelectorAll("[data-ba-preset]").forEach((btn) => {
      const target = Number(btn.dataset.baPreset);
      btn.classList.toggle("is-active", Math.abs(target - clamped) <= 2);
    });
  };

  wraps.forEach((wrap) => {
    if (wrap.dataset.baBound === "true") return;
    wrap.dataset.baBound = "true";

    const range = wrap.querySelector(".ba-range");

    range?.addEventListener("input", (e) => {
      setSliderPos(wrap, e.target.value, false);
    });

    wrap.querySelectorAll("[data-ba-preset]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        setSliderPos(wrap, btn.dataset.baPreset, true);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   4. Services Page Rendering (with Before / After Slider on every card)
   -------------------------------------------------------------------------- */
function renderServiceCards() {
  const resGrid = document.getElementById("residential-services-grid");
  const comGrid = document.getElementById("commercial-services-grid");
  if (!resGrid && !comGrid) return;

  const makeCard = (s) => {
    const detailUrl = `service-detail.html?id=${encodeURIComponent(s.id)}`;
    const waHref = buildWhatsAppUrl(`Hello, I'm interested in ${s.name}.`);
    const sliderHtml = buildBeforeAfterHtml({
      afterImage: s.image,
      afterAlt: s.imageAlt,
      beforeImage: s.beforeImage,
      beforeAlt: s.beforeAlt,
      detailUrl,
      overlayHtml: `<span class="card-badge" style="z-index:3;">${escapeHtml(
        s.category
      )}</span>`,
      labelText: "Drag Before / After",
    });

    return `
      <article class="card card-hover fade-up">
        ${sliderHtml}
        <div class="card-body">
          <div>
            <h3 class="card-title">
              <a href="${detailUrl}">${escapeHtml(s.name)}</a>
            </h3>
            <p class="card-text line-clamp-2">${escapeHtml(s.description)}</p>
          </div>
          <div style="display:grid;gap:0.55rem;">
            <a href="${detailUrl}" style="font-size:0.84rem;font-weight:600;color:#8A5A14;display:inline-flex;align-items:center;gap:0.25rem;min-height:32px;">
              <span>Materials, Specs &amp; Full Info →</span>
            </a>
            <a
              href="${waHref}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-whatsapp"
            >
              ${ICONS.whatsapp}
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </article>`;
  };

  if (resGrid) {
    resGrid.innerHTML = SERVICES.filter((s) => s.category === "Residential")
      .map(makeCard)
      .join("");
    initBeforeAfterSliders(resGrid);
  }
  if (comGrid) {
    comGrid.innerHTML = SERVICES.filter((s) => s.category === "Commercial")
      .map(makeCard)
      .join("");
    initBeforeAfterSliders(comGrid);
  }
}

/* --------------------------------------------------------------------------
   5. Lightbox & Projects Gallery (with Before / After Sliders)
   -------------------------------------------------------------------------- */
function createLightboxController() {
  const backdrop = document.getElementById("project-lightbox");
  if (!backdrop) return null;

  const closeBtn = backdrop.querySelector("[data-lb-close]");
  const prevBtn = backdrop.querySelector("[data-lb-prev]");
  const nextBtn = backdrop.querySelector("[data-lb-next]");
  const imgEl = backdrop.querySelector("[data-lb-img]");
  const beforeImgEl = backdrop.querySelector("[data-lb-before-img]");
  const lbWrap = backdrop.querySelector("[data-ba-wrap]");
  const catEl = backdrop.querySelector("[data-lb-cat]");
  const subEl = backdrop.querySelector("[data-lb-sub]");
  const titleEl = backdrop.querySelector("[data-lb-title]");
  const descEl = backdrop.querySelector("[data-lb-desc]");
  const scopeEl = backdrop.querySelector("[data-lb-scope]");
  const locEl = backdrop.querySelector("[data-lb-loc]");
  const yearEl = backdrop.querySelector("[data-lb-year]");
  const counterEl = backdrop.querySelector("[data-lb-counter]");
  const waBtn = backdrop.querySelector("[data-lb-wa]");
  const pageBtn = backdrop.querySelector("[data-lb-page]");

  let items = [];
  let activeIndex = null;

  const renderModal = () => {
    if (activeIndex === null || !items[activeIndex]) return;
    const p = items[activeIndex];
    imgEl.src = p.image;
    imgEl.alt = p.imageAlt;
    if (beforeImgEl) {
      beforeImgEl.src = p.beforeImage || p.image;
      beforeImgEl.alt = p.beforeAlt || `Before stage: ${p.title}`;
    }
    if (lbWrap) {
      const slider = lbWrap.querySelector("[data-ba-slider]");
      const range = lbWrap.querySelector(".ba-range");
      const hasBefore = Boolean(p.beforeImage);
      lbWrap.classList.toggle("is-single-photo", !hasBefore);
      if (slider) {
        slider.classList.toggle("is-single-photo", !hasBefore);
        slider.style.setProperty("--ba-pos", "50%");
      }
      if (range) range.value = "50";
    }
    catEl.textContent = p.category;
    subEl.textContent = p.subType;
    titleEl.textContent = p.title;
    descEl.textContent = p.description;
    scopeEl.textContent = p.scope;
    locEl.textContent = p.location;
    yearEl.textContent = p.year;
    counterEl.textContent = `${activeIndex + 1} / ${items.length}`;
    waBtn.href = buildWhatsAppUrl(
      `Hello ${SITE_CONFIG.brandName}, I liked your project "${p.title}" and would like a similar quote.`
    );
    if (pageBtn) {
      pageBtn.href = `project-detail.html?id=${encodeURIComponent(p.id)}`;
    }
  };

  const open = (projectList, idx) => {
    items = projectList;
    activeIndex = idx;
    renderModal();
    backdrop.classList.add("is-open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const close = () => {
    activeIndex = null;
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const prev = () => {
    if (activeIndex === null || !items.length) return;
    activeIndex = (activeIndex - 1 + items.length) % items.length;
    renderModal();
  };

  const next = () => {
    if (activeIndex === null || !items.length) return;
    activeIndex = (activeIndex + 1) % items.length;
    renderModal();
  };

  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", prev);
  nextBtn?.addEventListener("click", next);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  window.addEventListener("keydown", (e) => {
    if (activeIndex === null) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") prev();
    else if (e.key === "ArrowRight") next();
  });

  return { open, close };
}

function initProjectsAndFeatured(lightbox) {
  // Featured projects on Home
  const featuredHost = document.getElementById("featured-projects-grid");
  if (featuredHost) {
    const featured = PROJECTS.filter((p) => p.featured).slice(0, 6);
    featuredHost.innerHTML = featured
      .map((p, idx) => {
        const detailUrl = `project-detail.html?id=${encodeURIComponent(p.id)}`;
        const sliderHtml = buildBeforeAfterHtml({
          afterImage: p.image,
          afterAlt: p.imageAlt,
          beforeImage: p.beforeImage,
          beforeAlt: p.beforeAlt,
          overlayHtml: `
            <span class="card-badge" style="z-index:3;">${escapeHtml(p.category)}</span>
            <button type="button" class="project-expand-badge" style="border:none;cursor:pointer;z-index:6;bottom:2.6rem;" aria-label="Quick preview ${escapeHtml(
              p.title
            )}" data-featured-zoom="${idx}">${ICONS.expand}</button>`,
          labelText: "Before / After Work",
        });

        return `
        <article class="card card-hover fade-up">
          ${sliderHtml}
          <div class="card-body">
            <div>
              <p style="font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#B7791F;">
                ${escapeHtml(p.subType)}
              </p>
              <h3 class="card-title" style="margin-top:0.25rem;">
                <a href="${detailUrl}">${escapeHtml(p.title)}</a>
              </h3>
              <p class="card-text line-clamp-2">${escapeHtml(p.description)}</p>
            </div>
            <a href="${detailUrl}" style="font-size:0.84rem;font-weight:600;color:#8A5A14;">View Full Details →</a>
          </div>
        </article>`;
      })
      .join("");

    initBeforeAfterSliders(featuredHost);
    featuredHost.querySelectorAll("[data-featured-zoom]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        lightbox?.open(featured, Number(btn.dataset.featuredZoom));
      });
    });
  }

  // Full filterable gallery on projects.html
  const galleryHost = document.getElementById("projects-gallery-grid");
  if (!galleryHost) return;

  const tabsHost = document.getElementById("project-category-tabs");
  const chipsHost = document.getElementById("project-subtype-chips");

  let activeCategory = "All";
  let activeSubType = "All Types";

  const CATEGORIES = ["All", "Residential", "Commercial"];
  const SUBTYPES = [
    "All Types",
    "Kitchen",
    "Wardrobe",
    "Bedroom",
    "Living & TV",
    "Office",
    "Cafe & Restaurant",
    "Reception",
  ];

  const renderFilters = () => {
    if (tabsHost) {
      tabsHost.innerHTML = CATEGORIES.map(
        (cat) => `
          <button
            type="button"
            role="tab"
            aria-selected="${cat === activeCategory}"
            class="filter-tab ${cat === activeCategory ? "is-active" : ""}"
            data-cat="${escapeHtml(cat)}"
          >${escapeHtml(cat)}</button>`
      ).join("");

      tabsHost.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.cat;
          activeSubType = "All Types";
          renderAll();
        });
      });
    }

    if (chipsHost) {
      chipsHost.innerHTML = SUBTYPES.map(
        (sub) => `
          <button
            type="button"
            class="filter-chip ${sub === activeSubType ? "is-active" : ""}"
            data-sub="${escapeHtml(sub)}"
          >${escapeHtml(sub)}</button>`
      ).join("");

      chipsHost.querySelectorAll("[data-sub]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSubType = btn.dataset.sub;
          renderAll();
        });
      });
    }
  };

  const renderGrid = () => {
    const filtered = PROJECTS.filter((p) => {
      const catOk = activeCategory === "All" || p.category === activeCategory;
      const subOk = activeSubType === "All Types" || p.subType === activeSubType;
      return catOk && subOk;
    });

    if (!filtered.length) {
      galleryHost.className = "";
      galleryHost.innerHTML = `
        <div style="text-align:center;padding:3.5rem 1.5rem;border-radius:1rem;background:rgba(241,232,216,0.65);border:1px solid rgba(183,121,31,0.22);">
          <p class="font-heading" style="font-size:1.35rem;font-weight:500;color:#1F1A17;">
            No projects match that exact filter combination.
          </p>
          <button type="button" id="reset-project-filters" class="btn btn-gold" style="margin-top:1rem;">
            Show All Projects
          </button>
        </div>`;
      document
        .getElementById("reset-project-filters")
        ?.addEventListener("click", () => {
          activeCategory = "All";
          activeSubType = "All Types";
          renderAll();
        });
      return;
    }

    galleryHost.className = "grid-3";
    galleryHost.innerHTML = filtered
      .map((p, idx) => {
        const detailUrl = `project-detail.html?id=${encodeURIComponent(p.id)}`;
        const sliderHtml = buildBeforeAfterHtml({
          afterImage: p.image,
          afterAlt: p.imageAlt,
          beforeImage: p.beforeImage,
          beforeAlt: p.beforeAlt,
          sizeClass: "ba-tall",
          detailUrl,
          overlayHtml: `
            <span class="card-badge" style="z-index:3;">${escapeHtml(p.category)}</span>
            <span class="card-badge card-badge-dark" style="left:auto;right:0.75rem;z-index:3;">${escapeHtml(
              p.subType
            )}</span>
            <button type="button" class="project-expand-badge" style="border:none;cursor:pointer;z-index:6;bottom:${
              p.beforeImage ? "2.6rem" : "0.75rem"
            };" aria-label="Quick zoom ${escapeHtml(
              p.title
            )}" data-proj-zoom="${idx}">${ICONS.expand}</button>`,
          labelText: "Before / After Work",
        });

        return `
        <article class="card card-hover">
          ${sliderHtml}
          <div class="card-body">
            <div>
              <h3 class="card-title">
                <a href="${detailUrl}">${escapeHtml(p.title)}</a>
              </h3>
              <p class="card-text line-clamp-2">${escapeHtml(p.description)}</p>
            </div>
            <a href="${detailUrl}" style="padding-top:0.65rem;border-top:1px solid rgba(183,121,31,0.16);display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;color:rgba(31,26,23,0.68);">
              <span style="display:inline-flex;align-items:center;gap:0.35rem;">
                ${ICONS.pin}
                <span>${escapeHtml(p.location)}</span>
              </span>
              <span style="font-weight:600;color:#8A5A14;">View Full Details →</span>
            </a>
          </div>
        </article>`;
      })
      .join("");

    initBeforeAfterSliders(galleryHost);
    galleryHost.querySelectorAll("[data-proj-zoom]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        lightbox?.open(filtered, Number(btn.dataset.projZoom));
      });
    });
  };

  const renderAll = () => {
    renderFilters();
    renderGrid();
  };

  renderAll();
}

/* --------------------------------------------------------------------------
   6. Contact Form Validation, Submission & WhatsApp Fallback
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const serviceSelect = document.getElementById("serviceRequired");
  if (serviceSelect && serviceSelect.options.length === 0) {
    const resGroup = document.createElement("optgroup");
    resGroup.label = "Residential Furniture";
    SERVICES.filter((s) => s.category === "Residential").forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.name;
      opt.textContent = s.name;
      resGroup.appendChild(opt);
    });

    const comGroup = document.createElement("optgroup");
    comGroup.label = "Commercial Furniture";
    SERVICES.filter((s) => s.category === "Commercial").forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.name;
      opt.textContent = s.name;
      comGroup.appendChild(opt);
    });

    serviceSelect.appendChild(resGroup);
    serviceSelect.appendChild(comGroup);

    // Pre-select service or project type from query parameters (?service=...&type=...)
    const params = new URLSearchParams(window.location.search);
    const reqService = params.get("service");
    const reqType = params.get("type");
    if (reqService) {
      const match = Array.from(serviceSelect.options).find(
        (opt) => opt.value.toLowerCase() === reqService.toLowerCase()
      );
      if (match) serviceSelect.value = match.value;
    }
    if (reqType && ["Residential", "Commercial"].includes(reqType)) {
      const radio = form.querySelector(
        `input[name="projectType"][value="${reqType}"]`
      );
      if (radio) radio.checked = true;
    }
  }

  const submitBtn = document.getElementById("contact-submit-btn");
  const waFallbackBtn = document.getElementById("contact-whatsapp-btn");
  const statusBox = document.getElementById("form-status-box");

  const setFieldError = (name, msg) => {
    const errEl = form.querySelector(`[data-error-for="${name}"]`);
    const inputEl = form.elements[name];
    if (errEl) errEl.textContent = msg || "";
    if (inputEl && inputEl.setAttribute) {
      inputEl.setAttribute("aria-invalid", msg ? "true" : "false");
    }
  };

  const showStatus = (type, message) => {
    if (!statusBox) return;
    statusBox.className = `alert-box is-visible ${
      type === "success" ? "alert-success" : "alert-error"
    }`;
    statusBox.setAttribute("role", type === "success" ? "status" : "alert");
    statusBox.innerHTML = `${
      type === "success" ? ICONS.check : ICONS.alert
    }<span>${escapeHtml(message)}</span>`;
  };

  const clearStatus = () => {
    if (!statusBox) return;
    statusBox.className = "alert-box";
    statusBox.innerHTML = "";
  };

  const getValues = () => {
    const fd = new FormData(form);
    return {
      fullName: String(fd.get("fullName") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      serviceRequired: String(fd.get("serviceRequired") || ""),
      projectType: String(fd.get("projectType") || "Residential"),
      message: String(fd.get("message") || "").trim(),
      website: String(fd.get("website") || "").trim(),
    };
  };

  const validate = (v) => {
    const errors = {};
    if (v.fullName.length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[+\d\s()-]{7,20}$/.test(v.phone)) {
      errors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!v.serviceRequired) {
      errors.serviceRequired = "Please select a service.";
    }
    if (!["Residential", "Commercial"].includes(v.projectType)) {
      errors.projectType = "Please select a project type.";
    }
    if (v.message.length < 10) {
      errors.message =
        "Please tell us a little about your requirement (min 10 characters).";
    }
    return errors;
  };

  waFallbackBtn?.addEventListener("click", () => {
    const v = getValues();
    const lines = [
      `Hello ${SITE_CONFIG.brandName}, I would like to request a furniture quote:`,
      v.fullName ? `Name: ${v.fullName}` : "",
      v.phone ? `Phone: ${v.phone}` : "",
      v.email ? `Email: ${v.email}` : "",
      `Project Type: ${v.projectType}`,
      `Service: ${v.serviceRequired || "Custom Furniture"}`,
      v.message ? `Details: ${v.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearStatus();

    const data = getValues();
    ["fullName", "phone", "email", "serviceRequired", "projectType", "message"].forEach(
      (f) => setFieldError(f, "")
    );

    // Honeypot triggered silently
    if (data.website.length > 0) {
      showStatus("success", "Thank you! Your inquiry has been received.");
      form.reset();
      return;
    }

    const errors = validate(data);
    const errorKeys = Object.keys(errors);
    if (errorKeys.length > 0) {
      errorKeys.forEach((k) => setFieldError(k, errors[k]));
      return;
    }

    const { web3FormsKey, formspreeUrl, backendUrl } = SITE_CONFIG.formConfig;
    const origBtnHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending Inquiry...";

    try {
      let resolvedWeb3Key = (web3FormsKey || "").trim();
      let savedInBackend = false;

      // 1. Save inquiry to Express backend / Vercel serverless API (if available) — if SMTP is enabled, it emails directly
      if (backendUrl) {
        const cleanBase = backendUrl.replace(/\/$/, "");
        try {
          const res = await fetch(`${cleanBase}/api/inquiries`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data),
          });
          const ct = res.headers.get("content-type") || "";
          const json = ct.includes("application/json") ? await res.json() : null;
          if (!res.ok || !json?.success) {
            throw new Error(json?.message || `Submission failed (HTTP ${res.status}).`);
          }
          savedInBackend = true;

          if (json.emailSentVia === "smtp") {
            showStatus(
              "success",
              json.message ||
                "Thank you! Your inquiry has been emailed to Shiv Shakti Enterprise."
            );
            form.reset();
            return;
          }

          if (!resolvedWeb3Key) {
            try {
              const cfgRes = await fetch(`${cleanBase}/api/catalog/form-config`);
              if (cfgRes.ok) {
                const cfgJson = await cfgRes.json();
                if (cfgJson.web3FormsKey) {
                  resolvedWeb3Key = cfgJson.web3FormsKey.trim();
                }
              }
            } catch {
              // Ignore config fetch issue
            }
          }
        } catch (backendErr) {
          if (!resolvedWeb3Key && !formspreeUrl) {
            throw backendErr;
          }
        }
      }

      // 2. Send email client-side via Web3Forms (required by Web3Forms free tier)
      if (resolvedWeb3Key) {
        const emailRes = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: resolvedWeb3Key,
            subject: `New ${data.projectType} Furniture Inquiry — ${data.serviceRequired}`,
            from_name: SITE_CONFIG.brandName,
            name: data.fullName,
            phone: data.phone,
            email: data.email || "Not provided",
            service: data.serviceRequired,
            project_type: data.projectType,
            message: data.message,
            botcheck: "",
          }),
        });
        const emailJson = await emailRes.json();
        if (!emailRes.ok || !emailJson.success) {
          throw new Error(
            emailJson.message ||
              "Email service rejected the submission. Please check your Web3Forms Access Key."
          );
        }
        showStatus(
          "success",
          "Thank you! Your inquiry has been emailed to our team. Jay Jadvani's team will reach out soon."
        );
        form.reset();
        return;
      }

      // 3. Or send via Formspree if configured
      if (formspreeUrl) {
        const res = await fetch(formspreeUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.fullName,
            phone: data.phone,
            email: data.email || "Not provided",
            serviceRequired: data.serviceRequired,
            projectType: data.projectType,
            message: data.message,
          }),
        });
        if (!res.ok) throw new Error("Could not submit form via Formspree.");
        showStatus(
          "success",
          "Thank you! Your inquiry has been sent. We will get back to you shortly."
        );
        form.reset();
        return;
      }

      if (savedInBackend) {
        showStatus(
          "error",
          "Email delivery is not configured on the server yet (add SMTP_USER & SMTP_PASS or WEB3FORMS_ACCESS_KEY in Vercel Environment Variables). Please click \"Send on WhatsApp\" below to send your details right away."
        );
      } else {
        showStatus(
          "error",
          'Online email relay is not configured yet (add WEB3FORMS_ACCESS_KEY in backend/.env or formConfig.web3FormsKey in js/config.js). Please click "Send on WhatsApp" to send these details instantly.'
        );
      }
    } catch (err) {
      showStatus(
        "error",
        err instanceof Error
          ? `${err.message} You can also click "Send on WhatsApp" below.`
          : 'Something went wrong. Please use the "Send on WhatsApp" button below.'
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origBtnHtml;
    }
  });
}

/* --------------------------------------------------------------------------
   7. Service Detail Sub-Page (service-detail.html?id=...)
   -------------------------------------------------------------------------- */
function initServiceDetailPage() {
  const host = document.getElementById("service-detail-root");
  if (!host) return;

  const params = new URLSearchParams(window.location.search);
  const serviceId = params.get("id");
  const serviceIdx = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === serviceId)
  );
  const service = SERVICES[serviceIdx] || SERVICES[0];

  document.title = `${service.name} | ${SITE_CONFIG.brandName}`;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", service.longDescription);

  const prevService = SERVICES[(serviceIdx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(serviceIdx + 1) % SERVICES.length];

  const relatedProjects = PROJECTS.filter(
    (p) => p.category === service.category
  )
    .sort((a, b) => Number(b.image === service.image) - Number(a.image === service.image))
    .slice(0, 3);

  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like extra details and a quote for ${service.name}.`
  );
  const quoteHref = `contact.html?service=${encodeURIComponent(
    service.name
  )}&type=${encodeURIComponent(service.category)}`;

  host.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a>
      <span aria-hidden="true">/</span>
      <a href="services.html">Services</a>
      <span aria-hidden="true">/</span>
      <span style="color:#1F1A17;font-weight:600;">${escapeHtml(service.name)}</span>
    </nav>

    <div class="detail-hero-grid">
      <div>
        ${buildBeforeAfterHtml({
          afterImage: service.image,
          afterAlt: service.imageAlt,
          beforeImage: service.beforeImage,
          beforeAlt: service.beforeAlt,
          sizeClass: "ba-detail",
          controlsClass: "ba-controls-detail",
          labelText: "Before (Bare Space) ↔ After (Completed Work)",
        })}
      </div>

      <div>
        <div class="detail-pill-row">
          <span class="pill-gold">${escapeHtml(service.category)} Furniture</span>
          <span class="pill-dark">Custom Made to Order</span>
        </div>
        <h1 class="page-title" style="margin-top:0;font-size:2.35rem;">${escapeHtml(
          service.name
        )}</h1>
        <p style="margin-top:1rem;font-size:1.02rem;color:rgba(31,26,23,0.82);line-height:1.7;">
          ${escapeHtml(service.longDescription)}
        </p>

        <div class="spec-grid">
          <div class="spec-card">
            <p class="spec-label">Ideal For</p>
            <p class="spec-value">${escapeHtml(service.idealFor)}</p>
          </div>
          <div class="spec-card">
            <p class="spec-label">Typical Timeline</p>
            <p class="spec-value">${escapeHtml(service.timeline)}</p>
          </div>
        </div>

        <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;gap:0.85rem;">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">
            ${ICONS.whatsapp}
            <span>Enquire on WhatsApp</span>
          </a>
          <a href="${quoteHref}" class="btn btn-gold btn-lg">Request Custom Quote →</a>
        </div>
      </div>
    </div>

    <div class="grid-2" style="margin-top:3.5rem;">
      <div class="card" style="padding:1.75rem;">
        <p class="eyebrow">What Is Included</p>
        <h2 class="font-heading" style="margin-top:0.35rem;font-size:1.65rem;">Key Specifications &amp; Craftsmanship</h2>
        <ul class="highlight-list">
          ${service.highlights
            .map(
              (h) => `
            <li class="highlight-item">
              <span class="highlight-check" aria-hidden="true">✓</span>
              <span>${escapeHtml(h)}</span>
            </li>`
            )
            .join("")}
        </ul>
      </div>

      <div class="card" style="padding:1.75rem;">
        <p class="eyebrow">Material Standards</p>
        <h2 class="font-heading" style="margin-top:0.35rem;font-size:1.65rem;">Boards, Finishes &amp; Hardware</h2>
        <div class="highlight-list">
          <div class="spec-card">
            <p class="spec-label">Core Structure</p>
            <p class="spec-value">${escapeHtml(service.materials.core)}</p>
          </div>
          <div class="spec-card">
            <p class="spec-label">Available Finishes</p>
            <p class="spec-value">${escapeHtml(service.materials.finishes)}</p>
          </div>
          <div class="spec-card">
            <p class="spec-label">Hardware &amp; Fittings</p>
            <p class="spec-value">${escapeHtml(service.materials.hardware)}</p>
          </div>
        </div>
      </div>
    </div>

    <div style="margin-top:4rem;">
      <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:1rem;margin-bottom:1.75rem;">
        <div>
          <p class="eyebrow">Related Installations</p>
          <h2 class="font-heading" style="margin-top:0.3rem;font-size:1.85rem;">Recent ${escapeHtml(
            service.category
          )} Projects</h2>
        </div>
        <a href="projects.html" style="font-weight:600;color:#8A5A14;">Browse All Projects →</a>
      </div>
      <div class="grid-3">
        ${relatedProjects
          .map((p) => {
            const relSlider = buildBeforeAfterHtml({
              afterImage: p.image,
              afterAlt: p.imageAlt,
              beforeImage: p.beforeImage,
              beforeAlt: p.beforeAlt,
              overlayHtml: `<span class="card-badge" style="z-index:3;">${escapeHtml(
                p.subType
              )}</span>`,
              labelText: "Before / After",
            });
            return `
          <article class="card card-hover">
            ${relSlider}
            <div class="card-body">
              <h3 class="card-title">
                <a href="project-detail.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.title)}</a>
              </h3>
              <p class="card-text line-clamp-2">${escapeHtml(p.description)}</p>
              <a href="project-detail.html?id=${encodeURIComponent(p.id)}" style="font-size:0.84rem;font-weight:600;color:#8A5A14;">View Project Details →</a>
            </div>
          </article>`;
          })
          .join("")}
      </div>
    </div>

    <div class="detail-pager">
      <a href="service-detail.html?id=${encodeURIComponent(prevService.id)}" class="btn btn-outline">
        ← ${escapeHtml(prevService.name)}
      </a>
      <a href="services.html" class="btn btn-dark">All 12 Services</a>
      <a href="service-detail.html?id=${encodeURIComponent(nextService.id)}" class="btn btn-outline">
        ${escapeHtml(nextService.name)} →
      </a>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   8. Project Detail Sub-Page (project-detail.html?id=...)
   -------------------------------------------------------------------------- */
function initProjectDetailPage() {
  const host = document.getElementById("project-detail-root");
  if (!host) return;

  const params = new URLSearchParams(window.location.search);
  const projectId = params.get("id");
  const projIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.id === projectId)
  );
  const project = PROJECTS[projIdx] || PROJECTS[0];

  document.title = `${project.title} | ${SITE_CONFIG.brandName}`;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", project.longDescription || project.description);

  const prevProj = PROJECTS[(projIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(projIdx + 1) % PROJECTS.length];

  const waHref = buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I viewed your project "${project.title}" and would like a quote for a similar setup.`
  );
  const quoteHref = `contact.html?type=${encodeURIComponent(project.category)}`;

  host.innerHTML = `
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a>
      <span aria-hidden="true">/</span>
      <a href="projects.html">Projects</a>
      <span aria-hidden="true">/</span>
      <span style="color:#1F1A17;font-weight:600;">${escapeHtml(project.title)}</span>
    </nav>

    <div class="detail-hero-grid">
      <div>
        ${buildBeforeAfterHtml({
          afterImage: project.image,
          afterAlt: project.imageAlt,
          beforeImage: project.beforeImage,
          beforeAlt: project.beforeAlt,
          sizeClass: "ba-detail",
          controlsClass: "ba-controls-detail",
          labelText: "Before (Bare Space) ↔ After (Completed Work)",
        })}
        ${
          project.beforeImage
            ? `<div class="detail-gallery-grid" role="group" aria-label="Before and after views for ${escapeHtml(
                project.title
              )}">
                <button type="button" class="detail-gallery-thumb" data-detail-preset="100" aria-label="View Before bare site photo">
                  <img src="${escapeHtml(project.beforeImage)}" alt="${escapeHtml(
                project.beforeAlt || project.title
              )}" />
                  <span class="detail-thumb-caption">Before · Bare Site</span>
                </button>
                <button type="button" class="detail-gallery-thumb is-active" data-detail-preset="50" aria-label="View 50/50 split comparison">
                  <img src="${escapeHtml(project.image)}" alt="${escapeHtml(
                project.imageAlt
              )}" />
                  <span class="detail-thumb-caption" style="background:rgba(183,121,31,0.92);">Split · 50 / 50</span>
                </button>
                <button type="button" class="detail-gallery-thumb" data-detail-preset="0" aria-label="View completed After photo">
                  <img src="${escapeHtml(project.image)}" alt="${escapeHtml(
                project.imageAlt
              )} completed finish" />
                  <span class="detail-thumb-caption">After · Completed</span>
                </button>
              </div>`
            : ""
        }
      </div>

      <div>
        <div class="detail-pill-row">
          <span class="pill-gold">${escapeHtml(project.category)}</span>
          <span class="pill-dark">${escapeHtml(project.subType)}</span>
        </div>
        <h1 class="page-title" style="margin-top:0;font-size:2.25rem;">${escapeHtml(
          project.title
        )}</h1>
        <p style="margin-top:1rem;font-size:1.02rem;color:rgba(31,26,23,0.84);line-height:1.7;">
          ${escapeHtml(project.longDescription || project.description)}
        </p>

        <div class="spec-grid">
          <div class="spec-card">
            <p class="spec-label">Scope of Work</p>
            <p class="spec-value">${escapeHtml(project.scope)}</p>
          </div>
          <div class="spec-card">
            <p class="spec-label">Location</p>
            <p class="spec-value">${escapeHtml(project.location)}</p>
          </div>
          <div class="spec-card">
            <p class="spec-label">Space / Area</p>
            <p class="spec-value">${escapeHtml(project.area || "Custom Site")}</p>
          </div>
          <div class="spec-card">
            <p class="spec-label">Execution Time</p>
            <p class="spec-value">${escapeHtml(project.timeline || "3–4 Weeks")} (${escapeHtml(
              project.year
            )})</p>
          </div>
        </div>

        <div class="spec-card" style="margin-top:1rem;">
          <p class="spec-label">Materials &amp; Finishes Used</p>
          <p class="spec-value">${escapeHtml(
            project.materials || "BWP Plywood, Natural Veneer & Soft-Close Hardware"
          )}</p>
        </div>

        <div style="margin-top:1.75rem;display:flex;flex-wrap:wrap;gap:0.85rem;">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">
            ${ICONS.whatsapp}
            <span>Enquire Similar Project</span>
          </a>
          <a href="${quoteHref}" class="btn btn-gold btn-lg">Request Quote →</a>
        </div>
      </div>
    </div>

    ${
      Array.isArray(project.highlights) && project.highlights.length
        ? `<div class="card" style="margin-top:3rem;padding:1.75rem;">
            <p class="eyebrow">Execution Highlights</p>
            <h2 class="font-heading" style="margin-top:0.35rem;font-size:1.65rem;">What We Delivered</h2>
            <ul class="highlight-list" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));">
              ${project.highlights
                .map(
                  (h) => `
                <li class="highlight-item">
                  <span class="highlight-check" aria-hidden="true">✓</span>
                  <span>${escapeHtml(h)}</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>`
        : ""
    }

    <div class="detail-pager">
      <a href="project-detail.html?id=${encodeURIComponent(prevProj.id)}" class="btn btn-outline">
        ← ${escapeHtml(prevProj.title)}
      </a>
      <a href="projects.html" class="btn btn-dark">Back to Portfolio</a>
      <a href="project-detail.html?id=${encodeURIComponent(nextProj.id)}" class="btn btn-outline">
        ${escapeHtml(nextProj.title)} →
      </a>
    </div>
  `;

  // Clicking Before / Split / After thumbnails syncs the main Before/After slider
  host.querySelectorAll("[data-detail-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetVal = btn.dataset.detailPreset;
      const presetBtn = host.querySelector(`[data-ba-preset="${targetVal}"]`);
      presetBtn?.click();
      host
        .querySelectorAll("[data-detail-preset]")
        .forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
    });
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  renderStats();
  renderProcessSteps("home-process-grid");
  renderProcessSteps("services-process-grid");
  renderServiceCards();
  const lightbox = createLightboxController();
  initProjectsAndFeatured(lightbox);
  initServiceDetailPage();
  initProjectDetailPage();
  initBeforeAfterSliders(document);
  initTestimonialsSlider();
  initContactForm();
  initScrollReveal();
});
})();
