document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toastEl = document.getElementById("toast");
  let toastTimer;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
  };

  // Profile image fallback
  const profileImg = document.querySelector(".blob-frame img");
  if (profileImg) {
    profileImg.addEventListener("error", () => {
      profileImg.style.display = "none";
    });
  }

  // Mobile menu toggle
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Placeholder (#) links -> clear coming-soon toast
  document.querySelectorAll('a[data-coming-soon]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const label = link.getAttribute("data-coming-soon") || "Link";
      showToast(`${label} will be added after launch.`);
    });
  });

  // Project category filter chips
  const chips = document.querySelectorAll(".chip[data-filter]");
  const cards = document.querySelectorAll(".project-card[data-category]");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;
      chips.forEach((c) => c.classList.toggle("active", c === chip));
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Copy email button
  document.querySelectorAll(".copy-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Email copied.");
      } catch {
        showToast(text);
      }
    });
  });

  // Active section highlight (scroll-spy)
  const sections = document.querySelectorAll("main section[id]");
  const navMap = new Map(
    Array.from(document.querySelectorAll('.nav-links a[href^="#"]')).map((a) => [
      a.getAttribute("href").slice(1),
      a,
    ])
  );
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navMap.forEach((el) => el.classList.remove("active"));
          const activeLink = navMap.get(entry.target.id);
          if (activeLink) activeLink.classList.add("active");
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Back to top button
  const toTop = document.getElementById("toTop");
  if (toTop) {
    window.addEventListener(
      "scroll",
      () => toTop.classList.toggle("show", window.scrollY > 360),
      { passive: true }
    );
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });
  }
});
