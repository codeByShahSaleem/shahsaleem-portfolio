/**
 * Shah Saleem Portfolio — Dark Cinematic Interactive & Animation Engine
 * - Preserves 100% of existing content, PROJECT_DETAILS, and functionality
 * - GSAP + ScrollTrigger choreography & Lenis smooth momentum scrolling
 * - Respects prefers-reduced-motion with full graceful fallbacks
 * - Animated sliding nav indicator, filter pill glider, magnetic buttons,
 *   3D card tilt, mouse-tracking spotlight sheen, and scroll-driven timeline rail
 */

const PROJECT_DETAILS = {
  shahtrends: {
    eyebrow: "FLAGSHIP FULL-STACK E-COMMERCE",
    title: "ShahTrends Fashion Store",
    summary:
      "End-to-end clothing e-commerce platform architected independently with a fresh Dockerized PostgreSQL database, Alembic migrations, JWT role-based authentication, persistent cart, and a luxury editorial storefront.",
    highlights: [
      "Designed an 8-table relational schema (users, categories, products, product_variants, carts, cart_items, orders, order_items) with per-size & per-color stock tracking.",
      "Implemented atomic checkout using PostgreSQL row-level locking (SELECT ... FOR UPDATE) to prevent overselling and automatically restore stock when orders are cancelled.",
      "Built real bcrypt password hashing, signed PyJWT tokens, and separate Customer vs. Admin RBAC dependencies.",
      "Crafted a mobile-first SEO storefront (dynamic meta tags, JSON-LD Product schema, sitemap.xml) + Admin Studio for live variant stock & order management.",
      "Verified with 21 automated Pytest tests and a 24-request Bruno API collection."
    ],
    tags: [
      "Python",
      "FastAPI",
      "SQLModel",
      "PostgreSQL",
      "Alembic",
      "JWT & RBAC",
      "Docker",
      "uv",
      "Tailwind CSS",
      "DaisyUI",
      "Pytest",
      "Bruno"
    ],
    github: "https://github.com/codeByShahSaleem/"
  },
  "ai-salesman": {
    eyebrow: "FINAL YEAR PROJECT · AI & MOBILE",
    title: "AI Salesman",
    summary:
      "An AI-assisted mobile shopping concept for clothing and footwear combining intuitive product discovery, descriptive search, conversational assistant support, and frequent-itemset recommendations.",
    highlights: [
      "Built cross-platform mobile UI in Flutter backed by FastAPI REST endpoints.",
      "Integrated Apriori association-rule mining to surface complementary outfit recommendations.",
      "Combined MongoDB catalog storage with Firebase authentication and real-time sync.",
      "Designed conversational product discovery to bridge natural customer descriptions with catalog items."
    ],
    tags: ["Flutter", "Dart", "FastAPI", "Python", "MongoDB", "Firebase", "Apriori", "ML"],
    github: "https://github.com/codeByShahSaleem/"
  },
  "noor-foods": {
    eyebrow: "BACKEND ENGINEERING PROJECT",
    title: "Noor Foods REST API",
    summary:
      "A structured backend API for managing food catalog products and categories, built to practice clean FastAPI architecture, SQLModel ORM modeling, validation, and dynamic filtering.",
    highlights: [
      "Implemented clean CRUD routers for products and categories backed by PostgreSQL.",
      "Added query-parameter filtering (including price bounds and category lookups) with Pydantic validation.",
      "Practiced reproducible dependency management with uv and endpoint testing via Swagger UI and Postman/Bruno."
    ],
    tags: ["Python", "FastAPI", "SQLModel", "PostgreSQL", "REST APIs", "uv"],
    github: "https://github.com/codeByShahSaleem/"
  }
};

const RESUME_CONFIG = {
  filePath: "resume.pdf",
  downloadName: "Shah_Saleem_Resume.pdf"
};

const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const HAS_FINE_POINTER = window.matchMedia("(pointer: fine)").matches;
let lenisInstance = null;

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileDrawer();
  initSmoothScroll();
  initHeaderScrollAndSpy();
  initScrollProgressBar();
  initProjectFilters();
  initProjectModal();
  initResumeModal();
  initCopyEmailButtons();
  initContactForm();
  initSpotlightCards();
  initMagneticButtons();
  initCardTilt();
  initFooterYear();
  initLoaderAndAnimations();
});

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

/* Dynamic Copyright Year in Footer */
function initFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* 1. Light / Dark Theme Toggle (Dark Cinematic Default) */
function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("shah_portfolio_theme_v2", next);
    showToast(`Switched to ${next} mode`);
  });
}

/* 2. Accessible Mobile Drawer */
function initMobileDrawer() {
  const toggleBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const closeDrawer = () => {
    drawer.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
  };

  toggleBtn.addEventListener("click", () => {
    const willOpen = drawer.hidden;
    drawer.hidden = !willOpen;
    toggleBtn.setAttribute("aria-expanded", String(willOpen));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) closeDrawer();
  });
}

/* 3. Smooth Momentum Scrolling (Lenis + Anchor Interception) */
function initSmoothScroll() {
  if (!PREFERS_REDUCED_MOTION && typeof window.Lenis === "function") {
    lenisInstance = new window.Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95
    });

    if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
      lenisInstance.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    }
  }

  // Smooth anchor scrolling for all internal hash links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: -84 });
      } else {
        target.scrollIntoView({ behavior: PREFERS_REDUCED_MOTION ? "auto" : "smooth" });
      }
      history.replaceState(null, "", href);
    });
  });
}

/* 4. Sticky Floating Header + Scroll-Spy + Animated Sliding Nav Indicator */
function initHeaderScrollAndSpy() {
  const header = document.getElementById("site-header");
  const navContainer = document.getElementById("desktop-nav");
  const indicator = document.getElementById("nav-indicator");
  const navLinks = Array.from(document.querySelectorAll("#desktop-nav a[data-nav]"));
  const trackableLinks = navLinks.filter((link) => !link.classList.contains("nav-cta"));
  const sections = navLinks
    .map((link) => document.getElementById(link.getAttribute("data-nav")))
    .filter(Boolean);

  let activeTrackLink = null;

  const moveIndicatorTo = (linkEl) => {
    if (!indicator || !navContainer) return;
    if (!linkEl || linkEl.classList.contains("nav-cta")) {
      indicator.style.opacity = "0";
      return;
    }
    const navRect = navContainer.getBoundingClientRect();
    const linkRect = linkEl.getBoundingClientRect();
    indicator.style.width = `${linkRect.width}px`;
    indicator.style.transform = `translate(${linkRect.left - navRect.left}px, -50%)`;
    indicator.style.opacity = "1";
  };

  trackableLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => moveIndicatorTo(link));
  });

  navContainer?.addEventListener("mouseleave", () => {
    moveIndicatorTo(activeTrackLink);
  });

  const onScroll = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 18);
    }

    const scrollPos = window.scrollY + 170;
    let currentId = "";
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    activeTrackLink = null;
    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute("data-nav") === currentId;
      link.classList.toggle("active", isCurrent);
      if (isCurrent && !link.classList.contains("nav-cta")) {
        activeTrackLink = link;
      }
    });

    moveIndicatorTo(activeTrackLink);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => moveIndicatorTo(activeTrackLink), { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => moveIndicatorTo(activeTrackLink));
  }
  onScroll();
}

/* 5. Top Neon Scroll Progress Beam */
function initScrollProgressBar() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  const updateProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    bar.style.transform = `scaleX(${progress})`;
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress, { passive: true });
  updateProgress();
}

/* 6. Interactive Project Category Filter + Animated Sliding Glider */
function initProjectFilters() {
  const filterBar = document.getElementById("filter-bar");
  const glider = document.getElementById("filter-glider");
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  const cards = Array.from(document.querySelectorAll("#projects-grid .project-card"));

  const positionGlider = (activeBtn) => {
    if (!filterBar || !glider || !activeBtn) return;
    const barRect = filterBar.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    glider.style.width = `${btnRect.width}px`;
    glider.style.height = `${btnRect.height}px`;
    glider.style.transform = `translate(${btnRect.left - barRect.left}px, ${btnRect.top - barRect.top}px)`;
  };

  const initialActive = buttons.find((b) => b.classList.contains("active")) || buttons[0];
  requestAnimationFrame(() => positionGlider(initialActive));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const currentActive = buttons.find((b) => b.classList.contains("active")) || buttons[0];
      positionGlider(currentActive);
    });
  }
  window.addEventListener("resize", () => {
    const currentActive = buttons.find((b) => b.classList.contains("active"));
    positionGlider(currentActive);
  });

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      positionGlider(btn);

      const shownCards = [];
      cards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) shownCards.push(card);
      });

      if (!PREFERS_REDUCED_MOTION && typeof window.gsap !== "undefined" && shownCards.length) {
        window.gsap.fromTo(
          shownCards,
          { opacity: 0, y: 18, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.42,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform"
          }
        );
      }

      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.refresh();
      }
    });
  });
}

/* 7. Interactive Project Case-Study Modal */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  const doneBtn = document.getElementById("modal-done");
  if (!modal) return;

  const openModal = (key) => {
    const info = PROJECT_DETAILS[key];
    if (!info) return;

    document.getElementById("modal-eyebrow").textContent = info.eyebrow;
    document.getElementById("modal-title").textContent = info.title;
    document.getElementById("modal-summary").textContent = info.summary;
    document.getElementById("modal-github").href = info.github;

    const listEl = document.getElementById("modal-highlights");
    listEl.innerHTML = info.highlights.map((h) => `<li>${h}</li>`).join("");

    const tagsEl = document.getElementById("modal-tags");
    tagsEl.innerHTML = info.tags.map((t) => `<span>${t}</span>`).join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (lenisInstance) lenisInstance.stop();
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lenisInstance) lenisInstance.start();
  };

  document.querySelectorAll("[data-project-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-project-modal")));
  });

  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* 7b. Interactive Resume Preview Modal */
function initResumeModal() {
  const modal = document.getElementById("resume-modal");
  const closeBtn = document.getElementById("resume-modal-close");
  const doneBtn = document.getElementById("resume-modal-done");
  const frame = document.getElementById("resume-frame");
  const fallback = document.getElementById("resume-fallback");
  const downloadBtn = document.getElementById("resume-download-btn");
  const newTabBtn = document.getElementById("resume-newtab-btn");
  if (!modal) return;

  let lastTrigger = null;

  // Keep all download / view links synced with RESUME_CONFIG
  document.querySelectorAll(".resume-download-link").forEach((link) => {
    link.setAttribute("href", RESUME_CONFIG.filePath);
    link.setAttribute("download", RESUME_CONFIG.downloadName);
    link.addEventListener("click", () => {
      showToast("Downloading resume PDF...");
    });
  });

  if (downloadBtn) {
    downloadBtn.setAttribute("href", RESUME_CONFIG.filePath);
    downloadBtn.setAttribute("download", RESUME_CONFIG.downloadName);
  }
  if (newTabBtn) {
    newTabBtn.setAttribute("href", RESUME_CONFIG.filePath);
  }

  const loadPreview = async () => {
    if (!frame) return;
    const isHttp = window.location.protocol === "http:" || window.location.protocol === "https:";

    if (isHttp) {
      try {
        const res = await fetch(RESUME_CONFIG.filePath, { method: "HEAD" });
        if (!res.ok) {
          if (fallback) fallback.hidden = false;
          frame.removeAttribute("src");
          return;
        }
      } catch {
        // Ignore network errors and attempt iframe load directly
      }
    }

    if (fallback) fallback.hidden = true;
    const previewUrl = `${RESUME_CONFIG.filePath}#view=FitH`;
    if (frame.getAttribute("src") !== previewUrl) {
      frame.setAttribute("src", previewUrl);
    }
  };

  const openModal = (triggerEl) => {
    lastTrigger = triggerEl || null;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (lenisInstance) lenisInstance.stop();
    loadPreview();
    closeBtn?.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lenisInstance) lenisInstance.start();
    lastTrigger?.focus();
  };

  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn));
  });

  closeBtn?.addEventListener("click", closeModal);
  doneBtn?.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* 8. One-Click Copy Email */
function initCopyEmailButtons() {
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "shahsaleem632@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        const label = btn.querySelector(".copy-label");
        const original = label ? label.textContent : "";
        if (label) label.textContent = "Copied!";
        showToast(`Copied ${email} to clipboard`);
        setTimeout(() => {
          if (label) label.textContent = original;
        }, 2000);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
}

/* 9. Contact Form (Opens pre-filled email cleanly) */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const email = document.getElementById("cf-email").value.trim();
    const message = document.getElementById("cf-message").value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in your name, email, and message.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Shah,\n\n${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:shahsaleem632@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
    form.reset();
  });
}

/* 10. Mouse-Tracking Radial Spotlight Rim Lighting */
function initSpotlightCards() {
  if (!HAS_FINE_POINTER) return;

  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

/* 11. Magnetic Button Pull Effect */
function initMagneticButtons() {
  if (PREFERS_REDUCED_MOTION || !HAS_FINE_POINTER || typeof window.gsap === "undefined") return;

  document.querySelectorAll(".magnetic").forEach((el) => {
    const xTo = window.gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = window.gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left - rect.width / 2) * 0.2;
      const relY = (e.clientY - rect.top - rect.height / 2) * 0.24;
      xTo(relX);
      yTo(relY);
    });

    el.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

/* 12. Subtle 3D Perspective Tilt on Project Cards */
function initCardTilt() {
  if (PREFERS_REDUCED_MOTION || !HAS_FINE_POINTER) return;

  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 4.5;
      const rotateX = -y * 3.5;
      card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

/* 13. Cinematic Loader Curtain + GSAP ScrollTrigger Choreography */
function initLoaderAndAnimations() {
  const loader = document.getElementById("cinematic-loader");
  const railProgress = document.getElementById("timeline-rail-progress");

  const dismissLoader = () => {
    if (!loader) return;
    loader.classList.add("is-done");
    setTimeout(() => loader.remove(), 650);
  };

  if (PREFERS_REDUCED_MOTION) {
    dismissLoader();
    if (railProgress) railProgress.style.transform = "scaleY(1)";
    return;
  }

  // Fallback if GSAP failed to load (e.g., offline environment)
  if (typeof window.gsap === "undefined") {
    setTimeout(dismissLoader, 420);
    if (railProgress) railProgress.style.transform = "scaleY(1)";
    initFallbackObserver();
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Prepare hero entrance states cleanly before curtain lifts
  gsap.set(".hero-title .line-inner", { yPercent: 112, opacity: 0 });
  gsap.set(".hero-anim", { y: 20, opacity: 0 });
  gsap.set(".hero-visual-anim", { y: 28, opacity: 0, scale: 0.96 });

  const runHeroTimeline = () => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(".hero-title .line-inner", {
      yPercent: 0,
      opacity: 1,
      duration: 0.85,
      stagger: 0.1
    })
      .to(
        ".hero-anim",
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08
        },
        "-=0.52"
      )
      .to(
        ".hero-visual-anim",
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out"
        },
        "-=0.68"
      );
  };

  // Smooth, swift loader transition (~520ms)
  setTimeout(() => {
    dismissLoader();
    runHeroTimeline();
  }, 520);

  if (!ScrollTrigger) return;

  // Scroll-triggered reveals for sections and cards
  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 34,
      opacity: 0,
      duration: 0.82,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true
      }
    });
  });

  // Staggered skill bento cards
  const skillCards = gsap.utils.toArray(".skills-grid .stagger-item");
  if (skillCards.length) {
    gsap.from(skillCards, {
      y: 32,
      opacity: 0,
      duration: 0.72,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: ".skills-grid",
        start: "top 84%",
        once: true
      }
    });
  }

  // Subtle hero scroll parallax on portrait & badges
  gsap.utils.toArray("[data-parallax]").forEach((el) => {
    const speed = parseFloat(el.getAttribute("data-parallax") || "12");
    gsap.to(el, {
      y: speed * -1.4,
      ease: "none",
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });
  });

  // Scroll-drawn glowing vertical timeline spine in Education & Experience
  const timelineEl = document.getElementById("timeline");
  if (timelineEl && railProgress) {
    gsap.to(railProgress, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: timelineEl,
        start: "top 72%",
        end: "bottom 75%",
        scrub: 0.35
      }
    });
  }
}

/* Native IntersectionObserver fallback when GSAP CDN isn't available */
function initFallbackObserver() {
  const targets = document.querySelectorAll(".reveal-up, .stagger-item");
  if (!("IntersectionObserver" in window)) return;

  targets.forEach((el) => el.classList.add("js-fallback-reveal"));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}
