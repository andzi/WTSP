document.addEventListener("DOMContentLoaded", function () {
  // Na ten moment wsparcie tylko dla Horizontal oraz FieldsOfStudy, żeby nie zepsuć widoków w innych miejscach
  const filtersWrapper = document.querySelector(
    ".filters-wrapper.type--Horizontal, .filters-wrapper.type--FieldsOfStudy"
  );
  if (!filtersWrapper) return;

  const filters = filtersWrapper.querySelector(".filters");
  if (!filters) return;

  const filtersTitle = filtersWrapper.querySelector(".filters-title");
  if (!filtersTitle) return;

  const open = function () {
    filtersWrapper.classList.add("is--open");
    filters.style.height = `${filters.scrollHeight}px`;

    const onTransitionEnd = (e) => {
      if (e.propertyName === "height") {
        filters.style.overflow = "visible";
        filters.removeEventListener("transitionend", onTransitionEnd);
      }
    };

    filters.addEventListener("transitionend", onTransitionEnd);
  }

  const close = function () {
    filtersWrapper.classList.remove("is--open");
    filters.style.overflow = "hidden";
    filters.style.height = "0";
  }

  filtersTitle.addEventListener("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    const isOpen = filtersWrapper.classList.contains("is--open");
    isOpen ? close() : open();
  });

  const isDefaultOpened = (function () {
    if (_breakpoints.getNextBreakpoint() > _breakpoints.list.md) {
      return false;
    }

    if (filtersWrapper.classList.contains("type--Horizontal")) {
      const params = new URLSearchParams(window.location.search);
      return Array.from(params.entries()).some(([key, value]) =>
        (key.includes('[filter') || key.includes('[daterange')) && value !== ''
      );
    }

    if (filtersWrapper.classList.contains("type--FieldsOfStudy")) {
      const form = filtersWrapper.closest('form');
      const data = new FormData(form);

      for (const [key, value] of data.entries()) {
        if (key.includes('[units][]') && value !== '') {
          return true;
        }

        if (key.includes('[mode][]') && value !== '') {
          return true;
        }

        if (key.includes('[types][]') && value !== '') {
          return true;
        }
      }

      return false;
    }

    return false;
  })();

  if (isDefaultOpened) {
    open();
  }
});

// Kopiujemy legendę kierunków z filtrów FieldsOfStudy na dół, żeby była widoczna na mobile nawet po zwinięciu filtrów.
document.addEventListener("DOMContentLoaded", function () {
  const filtersWrapper = document.querySelector(".filters-wrapper.type--FieldsOfStudy");
  if (!filtersWrapper) return;

  const legend = filtersWrapper.querySelector(".filter.studies-legend");
  if (!legend) return;

  function cloneWithStyles(element) {
    // Skopiuj element z całą zawartością
    const clone = element.cloneNode(true);

    // Funkcja pomocnicza do kopiowania stylów rekursywnie
    function copyStyles(sourceNode, targetNode) {
      const computedStyle = window.getComputedStyle(sourceNode);
      for (let prop of computedStyle) {
        targetNode.style[prop] = computedStyle.getPropertyValue(prop);
      }

      // Rekurencja dla dzieci
      for (let i = 0; i < sourceNode.children.length; i++) {
        copyStyles(sourceNode.children[i], targetNode.children[i]);
      }
    }

    copyStyles(element, clone);
    return clone;
  }

  const legendClone = cloneWithStyles(legend);
  legendClone.classList.add("is--mobile-clone");

  filtersWrapper.appendChild(legendClone);
});
