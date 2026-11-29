
class moduleAccordion {
  constructor(element) {
    this.accordion = element; // Pass the actual DOM element
    if (this.accordion) {
      this.init();
    } else {
      console.error("Accordion element is not provided or invalid.");
    }
  }

  init() {
    const tabItems = this.accordion.querySelectorAll(".ac-card > .ac-header");
    tabItems.forEach((tabItem) => {
      tabItem.addEventListener("click", (e) => this.toggleTabs(e, tabItem));
    });
  }

  toggleTabs(event, tabItem) {
    event.preventDefault(); // Prevent default link behavior

    const tab = tabItem.parentElement; // Parent <div>
    const tabBody = tab.querySelector(".ac-body");
    if (!tab) return; // If no submenu, do nothing

    const isOpen = tab.classList.contains("open");

    // Close all other open submenus
    this.closeAllSubmenus();

    // Toggle the clicked submenu
    if (!isOpen) {
      tab.classList.add("open");
      tabItem.setAttribute("aria-expanded", "true");
      tabBody.style.maxHeight = tabBody.scrollHeight + "px"; // Set height to expand
    }
  }

  closeAllSubmenus() {
    const openItems = this.accordion.querySelectorAll(".ac-card.open");
    openItems.forEach((item) => {
      item.classList.remove("open");
      const header = item.querySelector(".ac-header");
      if (header) header.setAttribute("aria-expanded", "false");
      const tabBody = item.querySelector(".ac-body");
      if (tabBody) tabBody.style.maxHeight = null; // Reset height to collapse
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Select all accordion containers
  const accordions = document.querySelectorAll(".accordion");

  // Initialize a new moduleAccordion instance for each accordion
  accordions.forEach((accordion) => {
    new moduleAccordion(accordion);
  });
});
