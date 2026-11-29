//Obsługa niestandardowych przycisków/strzałek przy strefach
document.addEventListener("DOMContentLoaded", () => {
  const accordionMenu = document.querySelector("importantmenu > .menu-section:nth-child(2) > .widget-accordion-menu");
  if (!accordionMenu) return;

  const headers = accordionMenu.querySelectorAll(".level-header");

  headers.forEach(header => {
    const button = document.createElement("div");
    button.className = "button";
    header.appendChild(button);

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      header.querySelector(".label > a").click();
    });
  });
});

//Szukamy SidebarMenu.
//Jeżeli istnieje, to dodajemy obsługę "przyklejania" menu mobilnego do góry ekranu podczas przewijania.
document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;

  const sidebarMenuWrapper = sidebar.querySelector(".sidebar-menu-wrapper");
  if (!sidebarMenuWrapper) return;

  const sidebarMenuHeader = sidebarMenuWrapper.querySelector(".sidebar-menu-header-mobile");
  if (!sidebarMenuHeader) return;

  const header = document.querySelector("#header");
  if (!header) return;

  const marker = document.querySelector('#sidebar-menu-marker');
  if (!marker) return;

  const observerCallback = (entries) => {
    if (_breakpoints.getNextBreakpoint() == null) {
      return;
    }

    if (_breakpoints.getNextBreakpoint() > _breakpoints.list.sm) {
      return;
    }

    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        sidebarMenuWrapper.style.height = `${sidebarMenuHeader.offsetHeight}px`;
        sidebarMenuHeader.style.top = `${header.offsetHeight}px`;
        sidebarMenuHeader.classList.add("fixed");

        header.classList.add("is-scrolled");
      } else {
        sidebarMenuWrapper.style.height = '';
        sidebarMenuHeader.style.top = '';
        sidebarMenuHeader.classList.remove("fixed");
      }
    });
  };

  const observerOptions = {
    root: null,
    rootMargin: `-${header.offsetHeight}px 0px 0px 0px`,
    threshold: 1,
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);
  observer.observe(marker);
});

//Szukamy SidebarMenu.
//Jeżeli istnieje, to dodajemy obsługę otwierania/zamykania menu mobilnego.

let wasMenuScrolled = false; //Flaga do zapamiętania stanu menu przed jego otwarciem.
document.addEventListener("DOMContentLoaded", () => {
  const sidebarMenuWrapper = document.querySelector(".sidebar-menu-wrapper");
  if (!sidebarMenuWrapper) return;

  const sidebarMenuHeader = sidebarMenuWrapper.querySelector(".sidebar-menu-header-mobile");
  if (!sidebarMenuHeader) return;

  const toggleButton = sidebarMenuHeader.querySelector("button.menu-toggle");
  if (!toggleButton) return;

  const widgetAccordionMenu = sidebarMenuWrapper.querySelector(".widget-accordion-menu");
  if (!widgetAccordionMenu) return;

  toggleButton.addEventListener("click", function () {
    const sidebarMenuWrapper = document.querySelector(".sidebar-menu-wrapper");
    const sidebarMenuHeader = sidebarMenuWrapper.querySelector(".sidebar-menu-header-mobile");

    const menu = sidebarMenuWrapper.querySelector('.widget-accordion-menu > ul.level-menu');
    const header = document.querySelector("#header");

    if (!menu || !header) return;

    if (sidebarMenuWrapper.classList.contains('open')) {
      document.body.style.overflow = '';
      menu.style.height = '';

      sidebarMenuWrapper.style.top = '';
      sidebarMenuWrapper.classList.remove('open');

      if (!wasMenuScrolled) {
        header.classList.remove("is-scrolled");
      }
    } else {
      document.body.style.overflow = 'hidden';
      menu.style.height = `calc(100vh - ${header.offsetHeight}px - ${sidebarMenuHeader.offsetHeight}px)`;

      sidebarMenuWrapper.style.top = `${header.offsetHeight}px`;
      sidebarMenuWrapper.classList.add('open');

      wasMenuScrolled = header.classList.contains("is-scrolled");
      header.classList.add("is-scrolled");

      // Renderujemy menu na nowo, aby poprawnie ustawić otwarte podmenu.
      new WidgetAccordionMenu(widgetAccordionMenu).render();
    }
  });
});
