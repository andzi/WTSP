document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const main = document.getElementById("main");
  const header = document.getElementById("header");
  const langContainer = document.getElementById("menu-lang-container");
  const accessibilityContainer = document.getElementById("menu-accessibility-container");


  const megaMenu = document.getElementById("menu-overlay");
  const openMenu = document.getElementById("menu-open");
  const closeMenu = document.getElementById("menu-close");

  const megaSearch = document.getElementById("search-overlay");
  const openSearch = document.getElementById("search-open");
  const closeSearch = document.getElementById("search-close");

  // Header top menu lang dropdown
  if (langContainer) {
    const langButton = document.querySelector(".menu-lang");

    langButton.addEventListener("click", function () {
      const isExpanded = langContainer.classList.contains("active");
      langContainer.classList.toggle("active", !isExpanded);
      langButton.setAttribute("aria-expanded", String(!isExpanded));
    });
    document.addEventListener("click", function (event) {
      if (!langContainer.contains(event.target)) {
        langContainer.classList.remove("active");
        langButton.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && langContainer.classList.contains("active")) {
        langContainer.classList.remove("active");
        langButton.setAttribute("aria-expanded", "false");
        langButton.focus();
      }
    });
  }


  // Header top menu accessibility dropdown
  if (accessibilityContainer) {
    const accessibilityButton = accessibilityContainer.querySelector(".menu-accessibility");

    accessibilityButton.addEventListener("click", function () {
      const isExpanded = accessibilityContainer.classList.contains("active");
      accessibilityContainer.classList.toggle("active", !isExpanded);
      accessibilityButton.setAttribute("aria-expanded", String(!isExpanded));
    });

    document.addEventListener("click", function (event) {
      if (!accessibilityContainer.contains(event.target)) {
        accessibilityContainer.classList.remove("active");
        accessibilityButton.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && accessibilityContainer.classList.contains("active")) {
        accessibilityContainer.classList.remove("active");
        accessibilityButton.setAttribute("aria-expanded", "false");
        accessibilityButton.focus();
      }
    });

    // Wspólny znacznik "tryb dostępności aktywny" (kontrast i/lub powiększona czcionka)
    // – używany do stylów, które mają obowiązywać tylko poza domyślnym widokiem 100%.
    const updateA11yModeFlag = () => {
      const root = document.documentElement;
      const scale = parseFloat(root.style.getPropertyValue("--font-scale")) || 1;
      root.classList.toggle("a11y-mode", root.classList.contains("high-contrast") || scale !== 1);
      // Powiększenie od 130% – włącza m.in. dzielenie wyrazów (hyphens) w kartach newsów.
      root.classList.toggle("font-scale-large", scale >= 1.3);
    };

    // High contrast toggle
    const contrastToggle = document.getElementById("high-contrast-toggle");
    if (contrastToggle) {
      const STORAGE_KEY = "ul-high-contrast";

      const root = document.documentElement;

      const applyContrast = (enabled) => {
        root.classList.toggle("high-contrast", enabled);
        contrastToggle.setAttribute("aria-pressed", String(enabled));
        updateA11yModeFlag();
      };

      // Stan początkowy z localStorage (klasa jest też ustawiana wcześnie w <head> by uniknąć migotania)
      applyContrast(localStorage.getItem(STORAGE_KEY) === "1");

      contrastToggle.addEventListener("click", function () {
        const enabled = !root.classList.contains("high-contrast");
        applyContrast(enabled);
        try {
          localStorage.setItem(STORAGE_KEY, enabled ? "1" : "0");
        } catch (e) {}
      });
    }

    // Skalowanie czcionki (A- / A / A+)
    const fontDec = document.getElementById("font-size-dec");
    const fontReset = document.getElementById("font-size-reset");
    const fontInc = document.getElementById("font-size-inc");

    if (fontDec || fontReset || fontInc) {
      const FONT_KEY = "ul-font-scale";
      const FONT_STEPS = [1, 1.15, 1.3, 1.45];
      const root = document.documentElement;

      const clampIndex = (i) => Math.min(FONT_STEPS.length - 1, Math.max(0, i));

      const currentIndex = () => {
        const stored = parseFloat(localStorage.getItem(FONT_KEY));
        const idx = FONT_STEPS.indexOf(stored);
        return idx === -1 ? 0 : idx;
      };

      const applyFont = (index) => {
        const scale = FONT_STEPS[clampIndex(index)];
        root.style.setProperty("--font-scale", String(scale));
        try {
          localStorage.setItem(FONT_KEY, String(scale));
        } catch (e) {}
        updateA11yModeFlag();

        // Sliderowe/karuzelowe sekcje (np. news-slider) liczą swoją wysokość/szerokość
        // w JS i przeliczają ją tylko na "resize" – zmiana --font-scale go nie odpala,
        // więc bez tego powiększony tekst wychodzi poza (nieaktualny) wymiar kontenera.
        window.dispatchEvent(new Event("resize"));

        // Analogicznie dla two-column-highlight (patrz Frontend.js tego content elementu) –
        // jego detekcja "overflow" liczona jest tylko raz przy starcie strony, więc bez tego
        // eventu powiększony tekst wychodziłby poza kolumnę aż do pełnego przeładowania strony.
        document.dispatchEvent(new Event("ul:font-scale-changed"));
      };

      // Stan początkowy (także ustawiany wcześnie w <head>)
      applyFont(currentIndex());

      if (fontInc) fontInc.addEventListener("click", () => applyFont(currentIndex() + 1));
      if (fontDec) fontDec.addEventListener("click", () => applyFont(currentIndex() - 1));
      if (fontReset) fontReset.addEventListener("click", () => applyFont(0));
    }
  }

  // Menu overlay toggle logic
  if (megaMenu && openMenu && closeMenu) {
    openMenu.addEventListener("click", () => {
      megaMenu.classList.add("show");
      body.classList.add("menu-opened"); // Disable body scroll
      closeMenu.focus();
    });

    const closeMegaMenu = () => {
      megaMenu.classList.remove("show");
      body.classList.remove("menu-opened"); // Enable body scroll
    };

    closeMenu.addEventListener("click", () => {
      closeMegaMenu();
      openMenu.focus();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && megaMenu.classList.contains("show")) {
        closeMegaMenu();
        openMenu.focus();
      }
    });
  }

  // Search overlay toggle logic
  if (megaSearch && openSearch && closeSearch) {
    openSearch.addEventListener("click", () => {
      megaSearch.classList.add("show");
      body.classList.add("search-opened"); // Disable body scroll
    });

    closeSearch.addEventListener("click", () => {
      megaSearch.classList.remove("show");
      body.classList.remove("search-opened"); // Enable body scroll
    });
  }

  // Dodaj klasę photo-topper do headera gdy hero jest type--photo
  if (header && document.querySelector('.topper.type--photo')) {
    header.classList.add('photo-topper');
  }

  // Uproszczone scrollowanie headera
  if (main && header) {
    const toggleHeaderClass = () => {
      const scrollY = window.scrollY;
      if (scrollY > 80) {
        header.classList.add("is-scrolled");

        if (megaMenu) {
          megaMenu.querySelector('.header').classList.add("is-scrolled");
        }

        if (megaSearch) {
          megaSearch.querySelector('.header').classList.add("is-scrolled");
        }

      } else {
        header.classList.remove("is-scrolled");

        if (megaMenu) {
          megaMenu.querySelector('.header').classList.remove("is-scrolled");
        }

        if (megaSearch) {
          megaSearch.querySelector('.header').classList.remove("is-scrolled");
        }
      }
    };

    toggleHeaderClass(); // jeśli użytkownik zaczyna od razu z dołu

    let rafPending = false;
    window.addEventListener("scroll", () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        toggleHeaderClass();
        rafPending = false;
      });
    }, { passive: true });
  }
});
