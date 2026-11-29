document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  const header = document.getElementById("header");
  const main = document.getElementById("main");

  // Adjust content height based on image height
  // const modTwoColumnHighlights = document.querySelectorAll(".mod-two-column-highlight");
  // const updateContentHeight = () => {
  //   modTwoColumnHighlights.forEach((highlight) => {
  //     const image = highlight.querySelector(".img_box");
  //     const content = highlight.querySelector(".content");
  //
  //     if (image && content) {
  //       content.style.maxHeight = `${image.offsetHeight}px`;
  //     }
  //   });
  // };
  // updateContentHeight();

  // Remove margin-top for main if Hero is present
  if (main) {
    const mainFirstElement = main.firstElementChild;

    if (mainFirstElement.classList.contains("hero")) {
      main.style.paddingTop = "0px";

      // Add inner shadow and make header white for photo hero
      if (mainFirstElement.classList.contains("type--photo")) {
        mainFirstElement.style.boxShadow =
          "inset 0 0px 0px rgba(0, 0, 0, 0.52), inset 0 150px 150px rgba(0, 0, 0, 0.7)";
        const header = document.getElementById("header");
        header?.classList.add("header--white");
      }
    }

    if (mainFirstElement.classList.contains("topper")) {
      main.style.paddingTop = "0px";

      // Add inner shadow and make header white for photo hero
      if (mainFirstElement.classList.contains("type--photo")) {
        mainFirstElement.style.boxShadow =
          "inset 0 0px 0px rgba(0, 0, 0, 0.52), inset 0 150px 150px rgba(0, 0, 0, 0.7)";
        const header = document.getElementById("header");
        header?.classList.add("header--white");
      }
    }
  }

  // --------------------------------------------------------------------
  // ------  Sidebar Toggle Accordion menu for Employees and Units
  // --------------------------------------------------------------------

  function initSidebarSectionToggle() {
    const menuContainer = document.querySelector(".menu-sidebar-acc");
    if (!menuContainer) return;

    const menuLinks = menuContainer.querySelectorAll("a");
    const sections = document.querySelectorAll(".sidebar-acc-content > section");

    function showSection(id) {
      sections.forEach((section) => {
        section.style.display = section.id === id ? "block" : "none";
      });

      // Dodajemy klasę "active" do aktywnego linku, usuwamy z pozostałych
      menuLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === `#${id}`) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });

      // Jeśli sekcja zawiera mapę, odświeżamy ją
      const visibleSection = document.getElementById(id);
      if (visibleSection && visibleSection.querySelector(".leaflet-container")) {
        setTimeout(() => {
          window.dispatchEvent(new Event("resize"));
        }, 300); // Dostosuj delay do animacji, jeśli potrzebne
      }
    }

    menuLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        const href = link.getAttribute("href");
        if (href.startsWith("#")) {
          e.preventDefault();
          const targetId = href.substring(1);
          showSection(targetId);
          history.replaceState(null, "", "#" + targetId);
        }
      });
    });

    const initialHash = window.location.hash.substring(1);
    if (initialHash) {
      showSection(initialHash);
    } else if (sections.length > 0) {
      showSection(sections[0].id);
    }
  }

  initSidebarSectionToggle();

  // --------------------------------------------------------------------
  // ------  Split Hero Page Title into individual word spans
  // --------------------------------------------------------------------

  // Split Hero Page Title into individual word spans
  const heroPageTitles = document.querySelectorAll(".hero-page-title");
  heroPageTitles.forEach((pageTitleContainer) => {
    const pageTitleText = pageTitleContainer.innerText.trim();
    const words = pageTitleText.split(" ");
    pageTitleContainer.innerHTML = words
      .map((word) => `<div class="title-blocks"><span>${word}</span></div>`)
      .join(" ");
    pageTitleContainer.style.display = "flex";
  });

  // Zmniejsz font-size pojedynczych słów, które są za szerokie, żeby zmieścić
  // się w jednej linii (np. bardzo długie słowo na mobile). Słowa nie łamią
  // się (text-wrap: nowrap w CSS), więc zamiast tego dopasowujemy font tylko
  // dla tego konkretnego słowa - reszta nagłówka zostaje bez zmian.
  const MIN_TITLE_WORD_FONT_PX = 14;
  const TITLE_WORD_RIGHT_MARGIN_PX = 16; // żeby słowo nie dotykało krawędzi ekranu

  function fitLongTitleWords() {
    heroPageTitles.forEach((pageTitleContainer) => {
      pageTitleContainer.querySelectorAll(".title-blocks span").forEach((span) => {
        // Reset do wartości z CSS przed pomiarem, żeby nie sumować skalowania
        // przy kolejnych wywołaniach (np. po zmianie breakpointu).
        span.style.fontSize = "";

        // Mierzymy względem realnej krawędzi viewportu, a nie kontenera -
        // flex-item z domyślnym min-width: auto potrafi się rozciągnąć do
        // szerokości nie łamiącego się słowa, więc kontener sam "kłamie"
        // o dostępnej przestrzeni.
        const spanRect = span.getBoundingClientRect();
        const availableWidth =
          document.documentElement.clientWidth - spanRect.left - TITLE_WORD_RIGHT_MARGIN_PX;
        if (availableWidth <= 0 || spanRect.width <= availableWidth) return;

        const currentFontSize = parseFloat(getComputedStyle(span).fontSize);
        const scale = availableWidth / spanRect.width;
        const newFontSize = Math.max(currentFontSize * scale, MIN_TITLE_WORD_FONT_PX);

        span.style.fontSize = `${newFontSize}px`;
      });
    });
  }

  // Custom font (BuloRoundedBold) nie ma font-display: swap, więc przy
  // DOMContentLoaded może być jeszcze nie wczytany - mierzenie słów przed
  // jego załadowaniem daje błędne (za wąskie) wyniki. Czekamy na fonts.ready.
  if (document.fonts && document.fonts.ready) {
    fitLongTitleWords();
    document.fonts.ready.then(fitLongTitleWords);
  } else {
    fitLongTitleWords();
  }

  let titleFitResizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(titleFitResizeTimeout);
    titleFitResizeTimeout = setTimeout(fitLongTitleWords, 150);
  });

  // --------------------------------------------------------------------
  // ------  line-blocks + trim-bodytext (NAPRAWIONE: bez konfliktu)
  // --------------------------------------------------------------------

  function getCleanText(el) {
    if (!el) return "";
    // textContent jest stabilniejsze niż innerText (nie zależy od layoutu/flex/łamań)
    return (el.textContent || "").replace(/\s+/g, " ").trim();
  }

  function trimTextStringByChars(text, maxChars) {
    if (!text) return "";
    if (text.length <= maxChars) return text;

    let sliced = text.slice(0, maxChars);
    const lastSpace = sliced.lastIndexOf(" ");
    if (lastSpace > 0) sliced = sliced.slice(0, lastSpace);

    return sliced + "…";
  }

  function splitIntoWordSpans(el, text) {
    const words = text.split(/\s+/).filter(Boolean);
    el.innerHTML = words.map((w) => `<span>${w}</span>`).join(" ");
    el.style.display = "flex";
  }

  // Trim zachowujący strukturę akapitów (<p>) i puste linie
  function trimHtmlParagraphsByChars(el, maxChars) {
    const children = Array.from(el.children);
    // Brak tagów blokowych — fallback do plain text
    if (children.length === 0) {
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      el.textContent = trimTextStringByChars(text, maxChars);
      return;
    }
    let charCount = 0;
    let exceeded = false;
    for (const child of children) {
      if (exceeded) {
        child.remove();
        continue;
      }
      const childText = child.textContent.trim();
      // Pusty akapit — usuń
      if (childText === "") { child.remove(); continue; }
      if (charCount + childText.length > maxChars) {
        exceeded = true;
        // Utnij w miejscu limitu na granicy słowa i dodaj …
        const remaining = maxChars - charCount;
        let sliced = childText.slice(0, remaining);
        const lastSpace = sliced.lastIndexOf(" ");
        if (lastSpace > 0) sliced = sliced.slice(0, lastSpace);
        child.textContent = sliced + "…";
      } else {
        charCount += childText.length;
      }
    }
  }

  // Trim + split (kolejność: najpierw trim, potem ewentualny split)
  document.querySelectorAll(".trim-bodytext").forEach((el) => {
    if (el.classList.contains("line-blocks")) {
      if (el.children.length === 0) {
        const original = getCleanText(el);
        const trimmed = trimTextStringByChars(original, 350);
        splitIntoWordSpans(el, trimmed);
        return;
      }
      // Każdy akapit <p> z RTE zaczyna się w nowej linii; słowa w obrębie
      // akapitu zawijają się osobno (flex-wrap), zachowując podświetlenie słów.
      trimHtmlParagraphsByChars(el, 350);
      el.style.display = "flex";
      el.style.flexDirection = "column";
      el.style.alignItems = "flex-start";
      Array.from(el.children).forEach((child) => {
        splitIntoWordSpans(child, getCleanText(child));
        child.style.margin = "0";
        child.style.flexWrap = "wrap";
        child.style.maxWidth = "100%";
      });
    } else {
      trimHtmlParagraphsByChars(el, 350);
    }
  });

  function trimTextByChars(element, maxChars) {
    if (!element) return;
    let text = (element.textContent || "").replace(/\s+/g, " ").trim();
    if (text.length > maxChars) {
      text = text.slice(0, maxChars);
      text = text.slice(0, text.lastIndexOf(" ")) + "…";
    }
    element.textContent = text;
  }

  function toTitleCase(str) {
    return str
      .toLowerCase()
      .split(" ")
      .map(function (word, index) {
        if (index === 0) {
          return word.charAt(0).toUpperCase() + word.slice(1);
        }
        return word.length > 3
          ? word.charAt(0).toUpperCase() + word.slice(1)
          : word.toLowerCase();
      })
      .join(" ");
  }

  // --------------------- textsToTitleCase  ---------------------------//

  // document.querySelectorAll(".title-case").forEach(function (element) {
  //   // Działa tylko jeśli zawiera wyłącznie tekst (bez zagnieżdżonych znaczników)
  //   if (element.children.length === 0) {
  //     element.textContent = toTitleCase(element.textContent);
  //   }
  // });

  // --------------------------------------------------------------------
  // ------  Sticku mod-menu_section for old content - anchor top offest
  // --------------------------------------------------------------------

  document.querySelectorAll(".anchor-menu-section").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetElement = document.querySelector(this.getAttribute("href"));
      const offset = 250; // Adjust this to your header's height in pixels

      // Scroll to the target element with an offset
      window.scrollTo({
        top: targetElement.offsetTop - offset, // Adjust scroll position
        behavior: "smooth",
      });
    });
  });

  // --------------------------------------------------------------------
  // ------  Sticku mod-menu_section for old content - main logic
  // --------------------------------------------------------------------

  const menuSection = document.querySelector(".mod-menu_section");
  const stickyMenu = menuSection?.querySelector(".menu-section.sticky");
  const nonStickyMenu = menuSection?.querySelector(".menu-section:not(.sticky)");
  const slider = menuSection?.querySelector(".menu-section.sticky .slider");
  const listItems = menuSection?.querySelectorAll(
    ".menu-section.sticky .horizontal-buttons-set li"
  );

  if (menuSection && stickyMenu && slider && listItems && listItems.length) {
    new HorizontalScrollHandler(slider);

    let previousScrollY = window.scrollY;

    window.addEventListener("scroll", () => {
      const currentScrollY = window.scrollY;

      const headerHeight = header ? header.offsetHeight : 0;

      const sidebarMenuHeader = document.querySelector(
        ".sidebar-menu-header-mobile"
      );
      const sidebarMenuHeaderHeight = sidebarMenuHeader
        ? sidebarMenuHeader.offsetHeight
        : 0;

      const offset = headerHeight + sidebarMenuHeaderHeight;

      if (
        currentScrollY > previousScrollY &&
        menuSection.getBoundingClientRect().top <= offset + 16
      ) {
        // Scrolling down and menuSection is out of view
        if (!stickyMenu.classList.contains("visible")) {
          stickyMenu.style.top = `${offset}px`;
          stickyMenu.style.display = "block";
          stickyMenu.classList.add("visible"); // Mark it as visible
          if (nonStickyMenu) nonStickyMenu.style.visibility = "hidden";

          const prevButton = document.querySelector(".menu-section-prev");
          const nextButton = document.querySelector(".menu-section-next");

          if (prevButton && nextButton) {
            prevButton.addEventListener("click", () => scrollToNextButton("left"));
            nextButton.addEventListener("click", () => scrollToNextButton("right"));
            updateButtons(); // Initial check
          } else {
            console.log("Sticky menu buttons not found.");
          }
        }
      } else if (
        currentScrollY < previousScrollY &&
        menuSection.getBoundingClientRect().top >= offset + 16
      ) {
        // Scrolling up and menuSection is in view
        if (stickyMenu.classList.contains("visible")) {
          stickyMenu.style.display = "none";
          stickyMenu.classList.remove("visible"); // Mark it as not visible
          stickyMenu.style.top = "";
          if (nonStickyMenu) nonStickyMenu.style.visibility = "visible";
        }
      }
      previousScrollY = currentScrollY;
    });
  }

  // --------------------------------------------------------------------

  // Function to move exactly one button per click
  function scrollToNextButton(direction) {
    if (!slider || !listItems || !listItems.length) return;

    const sliderRect = slider.getBoundingClientRect();
    let scrollAmount = 0;
    let targetButtonIndex = -1;

    if (direction === "right") {
      for (let i = 0; i < listItems.length; i++) {
        const li = listItems[i];
        const rect = li.getBoundingClientRect();

        if (rect.left >= sliderRect.left) {
          const style = getComputedStyle(li);
          scrollAmount = li.offsetWidth + parseFloat(style.marginRight);
          targetButtonIndex = i;
          break;
        }
      }
    } else {
      for (let i = listItems.length - 1; i >= 0; i--) {
        const li = listItems[i];
        const rect = li.getBoundingClientRect();

        if (rect.left < sliderRect.left) {
          const style = getComputedStyle(li);
          scrollAmount =
            sliderRect.left -
            rect.left +
            li.offsetWidth +
            parseFloat(style.marginLeft);
          targetButtonIndex = i;
          scrollAmount = -scrollAmount; // Scroll left
          break;
        }
      }
    }

    if (scrollAmount !== 0 && targetButtonIndex !== -1) {
      slider.scrollBy({ left: scrollAmount, behavior: "smooth" });

      setTimeout(() => {
        updateButtons();
      }, 300);
    } else {
      console.log("🔸 No movement needed.");
    }
  }

  function updateButtons() {
    if (!slider || !listItems || !listItems.length) return;

    const prevButton = document.querySelector(".menu-section-prev");
    const nextButton = document.querySelector(".menu-section-next");

    if (!prevButton || !nextButton) return;

    const sliderRect = slider.getBoundingClientRect();
    const lastItemRect = listItems[listItems.length - 1].getBoundingClientRect();

    // Enable or disable the previous button
    prevButton.disabled = slider.scrollLeft <= 0;

    // Enable or disable the next button
    nextButton.disabled = lastItemRect.right <= sliderRect.right + 1;
  }

  // --------------------------------------------------------------------
  // ------  Scoring rules table — arrow navigation
  // --------------------------------------------------------------------

  function initScoringTableNav() {
    const scoringRules = document.querySelector(".scoring-rules");
    if (!scoringRules) return;

    const wrap = scoringRules.querySelector(".table-wrap");
    const table = wrap && wrap.querySelector(".contenttable");
    if (!wrap || !table) return;

    let offset = 0;

    const getMaxOffset = () => Math.max(0, table.offsetWidth - wrap.clientWidth);

    const prevBtn = document.createElement("button");
    prevBtn.className = "nav-item nav-prev";
    prevBtn.setAttribute("aria-label", "Przewiń w lewo");
    prevBtn.setAttribute("type", "button");
    prevBtn.setAttribute("data-dir", "prev");

    const nextBtn = document.createElement("button");
    nextBtn.className = "nav-item nav-next";
    nextBtn.setAttribute("aria-label", "Przewiń w prawo");
    nextBtn.setAttribute("type", "button");
    nextBtn.setAttribute("data-dir", "next");

    const navBottom = document.createElement("div");
    navBottom.className = "scoring-nav-bottom";
    navBottom.appendChild(prevBtn);
    navBottom.appendChild(nextBtn);
    wrap.insertAdjacentElement("afterend", navBottom);

    const applyOffset = () => {
      table.style.transform = `translateX(${-offset}px)`;
    };

    const updateBtns = () => {
      const max = getMaxOffset();
      const scrollable = max > 0;
      navBottom.style.display = scrollable ? "flex" : "none";
      prevBtn.classList.toggle("nav_active", offset > 0);
      nextBtn.classList.toggle("nav_active", offset < max);
    };

    prevBtn.addEventListener("click", () => {
      offset = Math.max(0, offset - wrap.clientWidth);
      applyOffset();
      updateBtns();
    });

    nextBtn.addEventListener("click", () => {
      offset = Math.min(getMaxOffset(), offset + wrap.clientWidth);
      applyOffset();
      updateBtns();
    });

    window.addEventListener("resize", () => {
      offset = Math.min(offset, getMaxOffset());
      applyOffset();
      updateBtns();
    });

    let touchStartX = 0;
    wrap.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    wrap.addEventListener("touchend", (e) => {
      const delta = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(delta) < 30) return;
      if (delta > 0) {
        offset = Math.min(getMaxOffset(), offset + wrap.clientWidth);
      } else {
        offset = Math.max(0, offset - wrap.clientWidth);
      }
      applyOffset();
      updateBtns();
    }, { passive: true });

    updateBtns();
  }

  initScoringTableNav();
});

function waitForLeafletMapAndFix() {
  const observer = new MutationObserver(() => {
    // Szukamy kontenera z mapą
    const mapEl = document.getElementById("mapid");
    if (!mapEl) return;

    // Szukamy jakiejkolwiek mapy Leaflet przez __leaflet_id lub inne własności
    const mapObj = Object.values(mapEl).find(
      (v) =>
        v &&
        typeof v === "object" &&
        typeof v.invalidateSize === "function" &&
        typeof v.setView === "function"
    );

    if (mapObj) {
      console.log("✅ Mapa znaleziona i odświeżona");
      setTimeout(() => mapObj.invalidateSize(), 300);
      observer.disconnect(); // przestajemy obserwować
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}

document.addEventListener("DOMContentLoaded", () => {
  waitForLeafletMapAndFix();
});

//
//
//
// // Poniższy kod odpowiada za generowanie chmurek przy linkach do profili pracowniczych
$('a[data-employee-uid]').addClass('employee-profile-link');
$('.employee-profile-link').hover(function () {
  var employee = $(this);
  var position = employee.position();

  if ($('.employee-profile-contener.employee-' + employee.data('employee-uid')).length) {
    $('.employee-profile-contener.employee-' + employee.data('employee-uid')).css('position', 'absolute').css('top', position.top).fadeIn();
  } else {
    employee.before($('<div>').addClass('employee-profile-contener employee-' + employee.data('employee-uid')).css('display', 'block').append($('<div>').addClass('employee-profile-tooltip employee-profile-tooltip-plug')));
    $('.employee-profile-contener.employee-' + employee.data('employee-uid')).css('position', 'absolute').css('top', position.top).fadeIn();
    $.ajax({
      url: "/?type=230420?" + 'employee=' + employee.data('employee-uid') + '&L=' + document.documentElement.lang.toLowerCase(),
      dataType: "html",
      success: function (data) {
        $('.employee-profile-contener.employee-' + employee.data('employee-uid') + ' .employee-profile-tooltip-plug').removeClass('employee-profile-tooltip-plug').html(data);
        $('.employee-profile-contener.employee-' + employee.data('employee-uid') + ' .employee-profile').fadeIn();
      },
      error: function () {
        $('.employee-profile-contener.employee-' + employee.data('employee-uid')).remove();
      }
    });
  }
}, function () {
  $('.employee-profile-contener').hide('slow');
  // var employee = $(this);
  // $('.employee-profile-contener.employee-' + employee.data('employee-uid')).fadeOut(400, () => {
  //   $('.employee-profile-contener.employee-' + employee.data('employee-uid')).remove();
  // });
});
