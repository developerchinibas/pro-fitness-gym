/**
 * Pro Fitness Gym Pradhankhanta — Interactive UI Behavior
 */

document.addEventListener("DOMContentLoaded", () => {
  initHeaderScroll();
  initMobileDrawer();
  initEquipmentFilter();
  initGalleryTabs();
  initLightbox();
  initRulesModal();
  initWhatsAppInquiryForm();
  initScrollReveal();
  initScrollSpy();
});

function initHeaderScroll() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

function initMobileDrawer() {
  const toggleBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const closeBtn = document.getElementById("drawer-close");
  if (!toggleBtn || !drawer) return;

  const closeTriggers = drawer.querySelectorAll("[data-close-drawer]");

  const openDrawer = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeBtn?.focus();
  };

  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    toggleBtn.focus();
  };

  toggleBtn.addEventListener("click", openDrawer);
  closeBtn?.addEventListener("click", closeDrawer);
  closeTriggers.forEach((el) => el.addEventListener("click", closeDrawer));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });
}

function initEquipmentFilter() {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("#equipment-grid .equipment-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const match = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
          card.classList.remove("filter-animate-in");
          void card.offsetWidth;
          card.classList.add("filter-animate-in");
        }
      });
    });
  });
}

function initGalleryTabs() {
  const tabBtns = document.querySelectorAll("[data-gallery-tab]");
  const realPanel = document.getElementById("gallery-real");
  const demoPanel = document.getElementById("gallery-demo");
  if (!tabBtns.length || !realPanel || !demoPanel) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-gallery-tab");

      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      realPanel.classList.toggle("is-hidden", target !== "real");
      demoPanel.classList.toggle("is-hidden", target !== "demo");

      const activePanel = target === "real" ? realPanel : demoPanel;
      activePanel.querySelectorAll(".gallery-tile").forEach((tile, idx) => {
        tile.classList.add("is-visible");
        tile.classList.remove("filter-animate-in");
        tile.style.animationDelay = `${Math.min(idx, 5) * 45}ms`;
        void tile.offsetWidth;
        tile.classList.add("filter-animate-in");
      });
    });
  });
}

function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const source = document.getElementById("lightbox-source");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!modal || !img || !title || !source) return;

  let activeTiles = [];
  let currentIndex = 0;
  let lastTrigger = null;

  const showModal = (modalEl) => {
    modalEl.hidden = false;
    requestAnimationFrame(() => {
      modalEl.classList.add("is-open");
    });
  };

  const hideModal = (modalEl, onDone) => {
    modalEl.classList.remove("is-open");
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      modalEl.hidden = true;
      onDone?.();
    };
    modalEl.addEventListener("transitionend", finish, { once: true });
    setTimeout(finish, 280);
  };

  const renderSlide = (index, animate = false) => {
    if (!activeTiles.length) return;
    currentIndex = (index + activeTiles.length) % activeTiles.length;
    const tile = activeTiles[currentIndex];
    const applySlide = () => {
      img.src = tile.getAttribute("data-src") || "";
      img.alt = tile.getAttribute("data-title") || "Pro Fitness Gym image";
      title.textContent = tile.getAttribute("data-title") || "";
      source.textContent = tile.getAttribute("data-source") || "";
      img.classList.remove("is-switching");
    };

    if (animate) {
      img.classList.add("is-switching");
      setTimeout(applySlide, 120);
    } else {
      applySlide();
    }
  };

  const openLightbox = (tile) => {
    lastTrigger = tile;
    const parentGrid = tile.closest(".gallery-grid");
    activeTiles = parentGrid
      ? Array.from(parentGrid.querySelectorAll("[data-lightbox]"))
      : Array.from(document.querySelectorAll("[data-lightbox]"));
    const idx = activeTiles.indexOf(tile);
    renderSlide(idx >= 0 ? idx : 0, false);
    showModal(modal);
    document.body.style.overflow = "hidden";
    modal.querySelector("[data-close-lightbox]")?.focus();
  };

  const closeLightbox = () => {
    hideModal(modal, () => {
      img.src = "";
      document.body.style.overflow = "";
      lastTrigger?.focus();
    });
  };

  document.querySelectorAll("[data-lightbox]").forEach((tile) => {
    tile.addEventListener("click", () => openLightbox(tile));
  });

  modal.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  prevBtn?.addEventListener("click", () => renderSlide(currentIndex - 1, true));
  nextBtn?.addEventListener("click", () => renderSlide(currentIndex + 1, true));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderSlide(currentIndex - 1, true);
    if (e.key === "ArrowRight") renderSlide(currentIndex + 1, true);
  });
}

function initRulesModal() {
  const openBtn = document.getElementById("open-rules-btn");
  const modal = document.getElementById("rules-modal");
  if (!openBtn || !modal) return;

  const openModal = () => {
    modal.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-close")?.focus();
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      modal.hidden = true;
      document.body.style.overflow = "";
      openBtn.focus();
    };
    modal.addEventListener("transitionend", finish, { once: true });
    setTimeout(finish, 280);
  };

  openBtn.addEventListener("click", openModal);
  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initWhatsAppInquiryForm() {
  const form = document.getElementById("whatsapp-inquiry-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("visitor-name")?.value.trim();
    const goal = document.getElementById("inquiry-goal")?.value || "Membership Plans";
    const shift = document.getElementById("preferred-shift")?.value || "Flexible";

    const lines = [
      "Hi Pro Fitness Gym Pradhankhanta,",
      nameInput ? `My name is ${nameInput}.` : "I am reaching out via your website.",
      `I'm interested in: ${goal}.`,
      `Preferred shift: ${shift}.`,
      "Please share details."
    ];

    const url = `https://wa.me/917992464183?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

function initScrollReveal() {
  const extraTargets = document.querySelectorAll(
    ".section-header-split, .value-item, .gallery-tile, .footer-top > *"
  );
  extraTargets.forEach((el) => el.classList.add("reveal"));

  const staggerGroups = [
    ".values-grid .value-item",
    ".equipment-grid .equipment-card",
    ".programs-grid .program-item",
    ".strength-list .strength-row",
    ".gallery-grid .gallery-tile",
    ".footer-top > *"
  ];

  staggerGroups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, idx) => {
      const delay = (idx % 3) * 65;
      el.style.setProperty("--reveal-delay", `${delay}ms`);
    });
  });

  const elements = document.querySelectorAll(".reveal");
  if (!elements.length || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

function initScrollSpy() {
  const navLinks = document.querySelectorAll(".primary-nav a[href^='#']");
  const trackedSections = Array.from(document.querySelectorAll("main > section[id]"));
  if (!trackedSections.length || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  trackedSections.forEach((section) => observer.observe(section));
}
