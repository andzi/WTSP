class moduleAccordionUnit {
  constructor(element) {
    this.accordion = element;
    if (this.accordion) {
      this.init();
    } else {
      console.error("Accordion element is not provided or invalid.");
    }
  }

  init() {
    // Nagłówek zawiera czasem link (nazwa podjednostki), więc przełącznikiem
    // rozwijania/zwijania jest wyłącznie przycisk .btn-plus – link nawiguje normalnie.
    const toggleButtons = this.accordion.querySelectorAll(".ac-card > .ac-header .btn-plus");
    toggleButtons.forEach((btn) => {
      btn.addEventListener("click", (e) => this.toggleTabs(e, btn));
    });

    // Otwieranie domyślnie otwartych kart
    const defaultOpen = this.accordion.querySelectorAll(".ac-card.open-by-default");
    defaultOpen.forEach((tab) => {
      const tabBody = tab.querySelector(".ac-body");
      const tabList = tabBody?.querySelector("ul");
      const btn = tab.querySelector(".ac-header .btn-plus");

      tab.classList.add("open");
      if (btn) btn.setAttribute("aria-expanded", "true");

      if (tabBody && tabList) {
        const trySetHeight = () => {
          const height = tabList.scrollHeight;
          if (height > 0) {
            tabBody.style.maxHeight = height + "px";
            clearInterval(interval);
          }
        };

        const interval = setInterval(trySetHeight, 50);
        setTimeout(() => clearInterval(interval), 2000);
      }
    });
  }

  toggleTabs(event, btn) {
    const tab = btn.closest(".ac-card");
    const tabBody = tab?.querySelector(".ac-body");
    if (!tab || !tabBody) return;

    const isOpen = tab.classList.contains("open");

    // zachowanie jak wcześniej: jedna karta otwarta naraz
    this.closeAllSubmenus();

    if (!isOpen) {
      tab.classList.add("open");
      btn.setAttribute("aria-expanded", "true");

      const tabList = tabBody.querySelector("ul");
      const height = tabList ? tabList.scrollHeight * 3 : tabBody.scrollHeight * 3;
      tabBody.style.maxHeight = height + "px";
    }
  }

  closeAllSubmenus() {
    const openItems = this.accordion.querySelectorAll(".ac-card.open");
    openItems.forEach((item) => {
      item.classList.remove("open");
      const btn = item.querySelector(".ac-header .btn-plus");
      if (btn) btn.setAttribute("aria-expanded", "false");
      const tabBody = item.querySelector(".ac-body");
      if (tabBody) tabBody.style.maxHeight = null;
    });
  }
}

window.addEventListener("load", () => {
  const accordionsUnit = document.querySelectorAll(".accordion-units");
  accordionsUnit.forEach((accordionUnit) => {
    new moduleAccordionUnit(accordionUnit);
  });
});
