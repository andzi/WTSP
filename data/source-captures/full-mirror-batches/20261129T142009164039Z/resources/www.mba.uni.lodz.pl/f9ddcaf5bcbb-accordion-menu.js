class WidgetAccordionMenu {
  constructor(element) {
    this.menu = element;
  }

  init() {
    this.render();
    this.bindEvents();
  }

  findSubmenu(item) {
    return item.querySelector("ul");
  }

  hasSubmenu(item) {
    return this.findSubmenu(item) !== null;
  }

  open(item) {
    item.classList.add("open");

    const submenu = this.findSubmenu(item);
    submenu.style.maxHeight = submenu.scrollHeight + 'px';

    // Po zakończeniu animacji ustawiamy auto, żeby dopasować do zmiany treści
    submenu.addEventListener('transitionend', function handler() {
      if (item.classList.contains('open')) {
        submenu.style.maxHeight = 'none';
      }
      submenu.removeEventListener('transitionend', handler);
    });
  }

  close(item) {
    const submenu = this.findSubmenu(item);

    submenu.style.maxHeight = submenu.scrollHeight + 'px';
    submenu.offsetHeight; //Upewniamy się, że przeglądarka przeliczy wysokość i nie zoptymalizuje tych linii
    submenu.style.maxHeight = '0px';

    item.classList.remove('open');
  }

  handleClick(item) {
    if (!this.hasSubmenu(item)) return;

    if (item.classList.contains("open")) {
      this.close(item);
    } else {
      this.open(item);
    }
  }

  render() {
    const levelsItems = this.menu.querySelectorAll(".level-item");
    levelsItems.forEach(item => {
      if (!this.hasSubmenu(item)) return;

      if (item.classList.contains("default-open")) {
        this.open(item);
      } else {
        this.close(item);
      }
    });
  }

  bindEvents() {
    const levelsHeaders = this.menu.querySelectorAll(".level-header");
    levelsHeaders.forEach(header => {
      header.addEventListener("click", (event) => {
        const item = header.closest(".level-item");
        if (!item.classList.contains("has-children")) {
          // Kliknięty element bez podmenu — nic nie robimy
          return;
        }

        const label = header.querySelector(".label");
        if (label.classList.contains('no-link')) {
          // Kliknięty element z podmenu i bez linku — obsługujemy
          this.handleClick(item);
          return;
        }

        if (event.target.hasAttribute('href')) {
          // Kliknięty element z podmenu i linkiem oraz ktoś kliknął bezpośrednio link — nic nie robimy
          return;
        }

        if (event.target.classList.contains('button')) {
          // Kliknięty element z podmenu i linkiem oraz ktoś kliknął przycisk — obsługujemy
          this.handleClick(item);
          return;
        }

        if (event.target.classList.contains('level-header')) {
          // Kliknięty element z podmenu i linkiem, ale ktoś kliknął pustą przestrzeń — nic nie robimy
          return;
        }

        // Nie wiemy, co kliknięto, więc na wszelki wypadek obsługujemy kliknięcie — najwyżej rzuci błędem
        this.handleClick(item);
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".widget-accordion-menu").forEach((element) => {
    new WidgetAccordionMenu(element).init();
  });
});
