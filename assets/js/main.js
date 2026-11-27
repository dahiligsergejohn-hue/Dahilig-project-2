(() => {
  "use strict";

  const year = document.getElementById("current-year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const collapseElement = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = collapseElement
    ? bootstrap.Collapse.getOrCreateInstance(collapseElement, { toggle: false })
    : null;

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && collapseElement.classList.contains("show")) {
        navbarCollapse.hide();
      }
    });
  });

  const backToTop = document.querySelector(".back-to-top");
  const updateBackToTop = () => {
    if (!backToTop) return;
    backToTop.classList.toggle("show", window.scrollY > 600);
  };

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right").forEach((element) => {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right").forEach((element) => {
      element.classList.add("is-visible");
    });
  }
})();
