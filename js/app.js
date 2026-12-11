(() => {
  const STORAGE_KEY = "ancu_training_viva_done_v2";

  // 1. Role Filter on Scenario Cards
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

  // 2. Quick Search in Form Map Table
  const mapSearch = document.getElementById("mapSearch");
  const mapRows = document.querySelectorAll("#formMapBody tr");
  if (mapSearch) {
    mapSearch.addEventListener("input", () => {
      const q = mapSearch.value.trim().toLowerCase();
      mapRows.forEach((row) => {
        const text = row.textContent?.toLowerCase() || "";
        row.style.display = !q || text.includes(q) ? "" : "none";
      });
    });
  }

  // 3. Progress Checklist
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
          // ignore
        }
      }
      updateProgress();
    });
  });
  updateProgress();

  // 4. Lightbox Zoom Modal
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

  // 5. Sticky nav highlight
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

  // 6. Back to top
  const toTopBtn = document.getElementById("toTopBtn");
  if (toTopBtn) {
    toTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
