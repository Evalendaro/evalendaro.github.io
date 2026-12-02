(function () {
  "use strict";

  // Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active section highlighting in navigation
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a[href^='#']");
  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Publication filtering and live search
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const searchInput = document.getElementById("pub-search");
  const pubItems = Array.from(document.querySelectorAll(".pub-item"));
  const pubCount = document.getElementById("pub-count");
  const pubEmpty = document.getElementById("pub-empty");

  let activeFilter = "all";

  function applyPublicationFilters() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visible = 0;

    pubItems.forEach((item) => {
      const themes = (item.dataset.themes || "").split(" ");
      const role = item.dataset.role || "";
      const text = item.textContent.toLowerCase();

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "lead" && (role === "first" || role === "co-first" || role === "senior")) ||
        themes.includes(activeFilter);

      const matchesQuery = !query || text.includes(query);
      const show = matchesFilter && matchesQuery;

      item.classList.toggle("hidden", !show);
      if (show) visible += 1;
    });

    if (pubCount) {
      pubCount.textContent = `${visible} of ${pubItems.length}`;
    }
    if (pubEmpty) {
      pubEmpty.classList.toggle("visible", visible === 0);
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });
      applyPublicationFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyPublicationFilters);
  }

  // Copy email helper
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.copy || "lendaro@mit.edu";
      try {
        await navigator.clipboard.writeText(email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }
})();
