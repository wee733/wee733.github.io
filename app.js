(() => {
  const DEFAULT_LANG = "en";
  const STORAGE_KEY = "wee733_lang";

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

  function applyLang(lang, persist = true) {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title =
      lang === "zh"
        ? "李博钊 | 机器人学习、控制与自主系统"
        : "Bozhao Li | Robotics & Embodied Systems";

    document.querySelectorAll("[data-en][data-zh]").forEach((el) => {
      const val = el.getAttribute(lang === "zh" ? "data-zh" : "data-en");
      if (val !== null) {
        if (el.hasAttribute("data-html")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll("[data-aria-en][data-aria-zh]").forEach((el) => {
      const val = el.getAttribute(lang === "zh" ? "data-aria-zh" : "data-aria-en");
      if (val !== null) el.setAttribute("aria-label", val);
    });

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

  // Language switch buttons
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

  // Video cards: clean gallery poster until clicked; reveal native controls & pause peers on play
  const videos = Array.from(document.querySelectorAll(".video-shell video"));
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

  // Image Lightbox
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
    document.body.style.overflow = "";
    lightboxImg.src = "";
  }

  document.querySelectorAll(".zoom-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      const fig = trigger.closest("figure");
      const capEl = fig ? fig.querySelector("figcaption") : null;
      const src = trigger.dataset.full || (img ? img.src : "");
      const cap = capEl ? capEl.textContent : img ? img.alt : "";
      openLightbox(src, cap);
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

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
