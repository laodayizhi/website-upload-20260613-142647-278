(function() {
  const menuButton = document.querySelector("[data-menu-button]");
  const mobileNav = document.querySelector("[data-mobile-nav]");

  if (menuButton && mobileNav) {
    menuButton.addEventListener("click", function() {
      mobileNav.classList.toggle("is-open");
    });
  }

  document.querySelectorAll("[data-site-search]").forEach(function(form) {
    form.addEventListener("submit", function(event) {
      const input = form.querySelector("input[name='q']");
      const value = input ? input.value.trim() : "";
      if (value) {
        event.preventDefault();
        location.href = "./search.html?q=" + encodeURIComponent(value);
      }
    });
  });

  const hero = document.querySelector("[data-hero]");
  if (hero) {
    const slides = Array.from(hero.querySelectorAll("[data-hero-slide]"));
    const dots = Array.from(hero.querySelectorAll("[data-hero-dot]"));
    const prev = hero.querySelector("[data-hero-prev]");
    const next = hero.querySelector("[data-hero-next]");
    let index = 0;
    let timer = null;

    const show = function(nextIndex) {
      if (!slides.length) {
        return;
      }
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach(function(slide, slideIndex) {
        slide.classList.toggle("is-active", slideIndex === index);
      });
      dots.forEach(function(dot, dotIndex) {
        dot.classList.toggle("is-active", dotIndex === index);
      });
    };

    const restart = function() {
      if (timer) {
        clearInterval(timer);
      }
      timer = setInterval(function() {
        show(index + 1);
      }, 5200);
    };

    dots.forEach(function(dot, dotIndex) {
      dot.addEventListener("click", function() {
        show(dotIndex);
        restart();
      });
    });

    if (prev) {
      prev.addEventListener("click", function() {
        show(index - 1);
        restart();
      });
    }

    if (next) {
      next.addEventListener("click", function() {
        show(index + 1);
        restart();
      });
    }

    show(0);
    restart();
  }

  const params = new URLSearchParams(location.search);
  const initialQuery = params.get("q") || "";

  document.querySelectorAll("[data-filter-panel]").forEach(function(panel) {
    const scope = panel.closest("[data-listing-scope]") || document;
    const input = panel.querySelector("[data-filter-input]");
    const typeSelect = panel.querySelector("[data-filter-type]");
    const yearSelect = panel.querySelector("[data-filter-year]");
    const categorySelect = panel.querySelector("[data-filter-category]");
    const cards = Array.from(scope.querySelectorAll("[data-card]"));
    const empty = scope.querySelector("[data-empty-state]");

    if (input && initialQuery) {
      input.value = initialQuery;
    }

    const apply = function() {
      const query = input ? input.value.trim().toLowerCase() : "";
      const typeValue = typeSelect ? typeSelect.value : "";
      const yearValue = yearSelect ? yearSelect.value : "";
      const categoryValue = categorySelect ? categorySelect.value : "";
      let visible = 0;

      cards.forEach(function(card) {
        const searchText = (card.getAttribute("data-search") || "").toLowerCase();
        const type = card.getAttribute("data-type") || "";
        const year = card.getAttribute("data-year") || "";
        const category = card.getAttribute("data-category") || "";
        const matched =
          (!query || searchText.indexOf(query) !== -1) &&
          (!typeValue || type.indexOf(typeValue) !== -1) &&
          (!yearValue || year === yearValue) &&
          (!categoryValue || category === categoryValue);

        card.style.display = matched ? "" : "none";
        if (matched) {
          visible += 1;
        }
      });

      if (empty) {
        empty.classList.toggle("is-visible", visible === 0);
      }
    };

    [input, typeSelect, yearSelect, categorySelect].forEach(function(control) {
      if (control) {
        control.addEventListener("input", apply);
        control.addEventListener("change", apply);
      }
    });

    apply();
  });
})();
