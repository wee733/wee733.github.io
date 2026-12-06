(() => {
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "wee733_lang";
  let currentLang = DEFAULT_LANG;

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("lang");
    if (q === "zh" || q === "en") return q;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return DEFAULT_LANG;
  }

  function translateTree(root, lang) {
    root.querySelectorAll("[data-en][data-zh]").forEach((el) => {
      const val = el.getAttribute(lang === "zh" ? "data-zh" : "data-en");
      if (val !== null) {
        if (el.hasAttribute("data-html")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });
    root.querySelectorAll("[data-aria-en][data-aria-zh]").forEach((el) => {
      const val = el.getAttribute(lang === "zh" ? "data-aria-zh" : "data-aria-en");
      if (val !== null) el.setAttribute("aria-label", val);
    });
  }

  function applyLang(lang, persist = true) {
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title =
      lang === "zh"
        ? "李博钊 | 机器人学习、控制与自主系统"
        : "Bozhao Li | Robotics & Embodied Systems";

    translateTree(document, lang);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (_) {}
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  // Open-source repo filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const repoCards = document.querySelectorAll(".repo-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      repoCards.forEach((card) => {
        const match = cat === "all" || card.dataset.category === cat;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Lightbox (images)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "";
    lightboxCap.textContent = caption || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    if (!detailModal.classList.contains("open")) {
      document.body.style.overflow = "";
    }
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  function bindMediaInteractions(scope) {
    const videos = Array.from(scope.querySelectorAll(".video-shell video"));
    videos.forEach((video) => {
      const shell = video.closest(".video-shell");
      video.controls = false;
      shell.addEventListener("click", () => {
        if (!video.controls) {
          video.controls = true;
          video.play().catch(() => {});
        }
      });
      video.addEventListener("play", () => {
        video.controls = true;
        shell.classList.add("is-playing");
        videos.forEach((other) => {
          if (other !== video && !other.paused) other.pause();
        });
      });
      video.addEventListener("pause", () => {
        if (video.currentTime === 0 || video.ended) {
          shell.classList.remove("is-playing");
        }
      });
      video.addEventListener("ended", () => {
        shell.classList.remove("is-playing");
      });
    });

    scope.querySelectorAll(".zoom-trigger").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const img = trigger.querySelector("img");
        const fig = trigger.closest("figure");
        const capEl = fig ? fig.querySelector("figcaption") : null;
        const src = trigger.dataset.full || (img ? img.src : "");
        const cap =
          trigger.getAttribute(currentLang === "zh" ? "data-cap-zh" : "data-cap-en") ||
          (capEl ? capEl.textContent : img ? img.alt : "");
        openLightbox(src, cap);
      });
    });
  }

  // Project / Demo Detail Modal
  const detailModal = document.getElementById("detail-modal");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function openDetail(templateId) {
    const tpl = document.getElementById(templateId);
    if (!tpl) return;
    modalKicker.textContent = tpl.dataset.kicker || "";
    modalTitle.setAttribute("data-en", tpl.dataset.titleEn || "");
    modalTitle.setAttribute("data-zh", tpl.dataset.titleZh || "");
    modalBody.innerHTML = "";
    modalBody.appendChild(tpl.content.cloneNode(true));
    translateTree(detailModal, currentLang);
    bindMediaInteractions(modalBody);

    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalBody.scrollTop = 0;
    modalClose.focus();
  }

  function closeDetail() {
    modalBody.querySelectorAll("video").forEach((v) => v.pause());
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalBody.innerHTML = "";
  }

  modalClose.addEventListener("click", closeDetail);
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeDetail();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (lightbox.classList.contains("open")) {
      closeLightbox();
    } else if (detailModal.classList.contains("open")) {
      closeDetail();
    }
  });

  // Trigger modal from flagship cards, engineering cards, or paper demo thumbnails
  document.querySelectorAll("[data-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openDetail(el.dataset.modal);
    });
    el.addEventListener("keydown", (e) => {
      if ((e.key === "Enter" || e.key === " ") && !e.target.closest("a, button")) {
        e.preventDefault();
        openDetail(el.dataset.modal);
      }
    });
  });

  bindMediaInteractions(document);

  // Active nav highlight on scroll
  const sections = ["flagship", "open-source", "engineering", "papers"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = new Map(
    Array.from(document.querySelectorAll(".nav-links a")).map((a) => [
      a.getAttribute("href").slice(1),
      a,
    ])
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link, id) => {
              link.classList.toggle("active", id === entry.target.id);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  applyLang(resolveInitialLang(), false);
})();
