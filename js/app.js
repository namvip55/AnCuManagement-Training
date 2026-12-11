(() => {
  const STORAGE_KEY = "ancu_training_done_v1";

  // 1. Role Filter on Workflow Cards
  const filterBtns = document.querySelectorAll(".filter-btn");
  const flowCards = document.querySelectorAll("[data-roles]");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const role = btn.dataset.filter || "all";

      flowCards.forEach((card) => {
        if (role === "all") {
          card.classList.remove("hidden");
          return;
        }
        const roles = (card.dataset.roles || "").split(",");
        card.classList.toggle("hidden", !roles.includes(role));
      });
    });
  });

  // 2. Progress Checklist (persisted in localStorage)
  let savedDone = {};
  try {
    savedDone = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    savedDone = {};
  }

  const checkboxes = document.querySelectorAll(".done-checkbox");
  const progressPill = document.getElementById("progressPill");

  function updateProgress() {
    const total = checkboxes.length;
    const doneCount = Array.from(checkboxes).filter((c) => c.checked).length;
    if (progressPill) {
      progressPill.textContent = `Đã ôn: ${doneCount}/${total}`;
    }
  }

  checkboxes.forEach((cb) => {
    const id = cb.dataset.stepId;
    if (id && savedDone[id]) {
      cb.checked = true;
    }
    cb.addEventListener("change", () => {
      if (id) {
        savedDone[id] = cb.checked;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(savedDone));
        } catch {
          // ignore storage quota issues
        }
      }
      updateProgress();
    });
  });
  updateProgress();

  // 3. Lightbox Image Zoom (Mobile + Desktop)
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("open");
    lightboxImg.classList.remove("zoomed");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".shot-box img").forEach((img) => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxTitle) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxImg.classList.remove("zoomed");
      lightboxTitle.textContent = img.dataset.title || img.alt || "Xem chi tiết ảnh";
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxImg) {
    lightboxImg.addEventListener("click", (e) => {
      e.stopPropagation();
      lightboxImg.classList.toggle("zoomed");
    });
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target === document.getElementById("lightboxBody")) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 4. Sticky nav active state highlight on scroll
  const navLinks = document.querySelectorAll(".nav-pill");
  const sections = document.querySelectorAll("section[id]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -65% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));

  // 5. Back to Top
  const toTopBtn = document.getElementById("toTopBtn");
  if (toTopBtn) {
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
