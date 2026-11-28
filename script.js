/* ============================================================
   AURA — site interactions
   ============================================================ */
(function () {
  "use strict";

  // Enable JS-only styles (reveal animations) safely.
  document.documentElement.classList.add("js");

  /* ---------- Mobile navigation ---------- */
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Scroll reveals ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 80}ms`;
      observer.observe(el);
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Shopping bag (persisted across pages) ---------- */
  const STORAGE_KEY = "aura-cart-count";
  const countEls = document.querySelectorAll("[data-cart-count]");
  const toast = document.querySelector("[data-toast]");
  let toastTimer;

  function readCount() {
    const stored = parseInt(localStorage.getItem(STORAGE_KEY), 10);
    return Number.isFinite(stored) && stored > 0 ? stored : 0;
  }

  function renderCount(animate) {
    const count = readCount();
    countEls.forEach((el) => {
      el.textContent = String(count);
      const link = el.closest(".bag-link");
      if (link) link.setAttribute("aria-label", `Shopping bag, ${count} item${count === 1 ? "" : "s"}`);
      if (animate) {
        el.classList.remove("bump");
        void el.offsetWidth; // restart animation
        el.classList.add("bump");
        setTimeout(() => el.classList.remove("bump"), 350);
      }
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function addToBag(button) {
    const name = button.dataset.product || "Item";
    const price = Number(button.dataset.price) || 0;
    const next = readCount() + 1;
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch (e) {
      /* storage may be unavailable — still give feedback */
    }
    renderCount(true);
    showToast(`${name} added — $${price}`);
  }

  document.querySelectorAll(".add-btn, .table-add").forEach((button) => {
    button.addEventListener("click", () => addToBag(button));
  });

  renderCount(false);
  window.addEventListener("storage", () => renderCount(false));

  /* ---------- Product filtering ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("[data-product-grid] .product-card");
  const countLabel = document.querySelector("[data-filter-count]");
  const emptyState = document.querySelector("[data-empty-state]");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.toggle("is-active", btn === button));

      let shown = 0;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        card.classList.remove("is-entering");
        if (match) {
          shown++;
          void card.offsetWidth;
          card.classList.add("is-entering");
        }
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${shown} product${shown === 1 ? "" : "s"}`;
      }
      if (emptyState) emptyState.hidden = shown !== 0;
    });
  });

  /* ---------- Billing toggle ---------- */
  const billingButtons = document.querySelectorAll(".billing-btn");
  const priceNumbers = document.querySelectorAll("[data-price-monthly]");
  const periods = document.querySelectorAll("[data-period]");
  const notes = document.querySelectorAll("[data-note]");

  billingButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const annual = button.dataset.billing === "annual";
      billingButtons.forEach((btn) => btn.classList.toggle("is-active", btn === button));

      priceNumbers.forEach((el) => {
        const value = annual ? el.dataset.priceAnnual : el.dataset.priceMonthly;
        el.textContent = value;
        el.animate(
          [{ opacity: 0.3, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }],
          { duration: 280, easing: "ease-out" }
        );
      });

      periods.forEach((el) => {
        el.textContent = annual ? "/ month, billed yearly" : "/ month";
      });
      notes.forEach((el) => {
        el.textContent = annual ? "Billed yearly · save 20%" : "Billed monthly · cancel any time";
      });
    });
  });

  /* ---------- FAQ: only one open at a time ---------- */
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) {
        faqItems.forEach((other) => {
          if (other !== item) other.open = false;
        });
      }
    });
  });
})();
