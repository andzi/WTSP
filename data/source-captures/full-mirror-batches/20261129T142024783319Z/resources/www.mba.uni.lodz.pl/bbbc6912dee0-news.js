class SliderNews {
  el = null; // element housing the carousel
  items = []; // array of carousel items
  size = null; // total items to display (max)
  sizeMobile = {}; // total items to display for mobile views
  pages = [];
  activeClass = true; // if middle item should get an active class
  itemWidth = 0;
  sliderSection = null;
  sliderWrapper = null;
  sliderTopmNav = null;
  sliderRefBox = null;
  boxWidth = "";

  constructor(el, settings = {}) {
    if (settings.size) {
      this.size = parseInt(settings.size);
    }
    if (settings.sizeMobile) {
      this.sizeMobile = settings.sizeMobile;
    }
    if (settings.activeClass) {
      this.activeClass = true;
    }
    if (settings.boxWidth) {
      this.boxWidth = settings.boxWidth;
    }
    this.el = el;

    this.init();
  }

  async init() {

    await this.createMarkup();

    // set posIndexes
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].posIndex = i;
    }

    await this.resizeSlider();

    this.el.style.height = await this.getHeight();

    // await this.clone("prev");
    await this.build();
    await this.resizeSlider();
    if (this.pages.length > 0) {
      await this.setActive();
      await this.setNavItemsListener();
    }
    this.sliderWrapper.parentElement.classList.remove("invisible");
  }

  getCurrentGap() {
    const currentSize = this.getCurrentSize();

    switch (currentSize) {
      case 4:
        return 20;
      case 3:
        return 30;
      case 2:
      default:
        return 40;
    }
  }

  getCurrentSize() {
    const breakpoint = _breakpoints.getNextBreakpoint(Object.keys(this.sizeMobile));
    if (breakpoint) {
      return this.sizeMobile[breakpoint];
    }

    return this.size;
  }

  async setPages() {
    // detach the "See all" button before rebuilding the nav below, so it
    // survives the bottom-nav teardown (it may already live inside it)
    const showAll = this.sliderSection.getElementsByClassName("megamenu-slider-show-all")[0];
    if (showAll) {
      this.sliderSection.appendChild(showAll);
    }

    // remove existing nav
    const topNav = this.sliderSection.getElementsByClassName("slider-nav-top")[0];
    if (topNav) {
      topNav.remove();
    }
    const bottomNav = this.sliderSection.getElementsByClassName("slider-nav-bottom")[0];
    if (bottomNav) {
      bottomNav.remove();
    }

    // create pages and create nav if needed
    const navBottom = `<div class="slider-nav-bottom box-1440"><button class="nav-item nav-prev" aria-label="Poprzedni slajd" data-dir="prev"></button><button class="nav-item nav-next" aria-label="Nastepny" data-dir="next"></button></div>`;
    const navTop = `<div class="slider-nav-top box-1440"></div>`;

    const p = Math.ceil(this.items.length / this.getCurrentSize());

    if (p > 1) {
      this.sliderSection.insertAdjacentHTML("afterbegin", navTop);
      const topNav = this.sliderSection.getElementsByClassName("slider-nav-top")[0];
      let dot = `<div class="nav-top-item" aria-label="button"><svg height="20" width="20" xmlns="http://www.w3.org/2000/svg"><circle r="4" cx="10" cy="10" fill="black" /></svg></div>`;
      for (let i = 0; i < p; i++) {
        topNav.insertAdjacentHTML("afterbegin", dot);
      }
      this.pages = this.el.parentElement.parentElement.getElementsByClassName("nav-top-item");

      new SwipeHandler(this.el, {
        callbackRight: () => this.prev(),
        callbackLeft: () => this.next(),
      });
    }
    if (this.pages.length > 0) {
      //add bottom nav into sliderSectionBox
      this.sliderSection.insertAdjacentHTML("beforeend", navBottom);

      // move the "See all" button into the bottom nav so it shares the
      // centered .box-1440 track and stays aligned with the arrows on wide screens
      const navBottomEl = this.sliderSection.getElementsByClassName("slider-nav-bottom")[0];
      if (showAll && navBottomEl) {
        navBottomEl.insertAdjacentElement("afterbegin", showAll);
      }
    }
  }

  async createMarkup() {
    // create new element
    let wrapper = document.createElement("div");
    wrapper.classList.add("slider-wrapper");
    this.sliderWrapper = wrapper;

    // clone slider and insert into the wrapper
    let sliderClone = this.el.cloneNode(true);
    this.sliderWrapper.insertAdjacentElement("afterbegin", sliderClone);

    // add the new wrapper before the old slider
    this.el.insertAdjacentElement("beforebegin", this.sliderWrapper);

    // remove the old carousel and reset the variables
    this.el.remove();
    this.el = this.sliderWrapper.firstChild;

    // get and create array of items
    this.items = this.el.getElementsByClassName("slider-news-item");

    // find top root section box
    this.sliderSection = wrapper.parentElement;

    //add top nav into sliderSectionBox and create pages
    await this.setPages();

    //add ref nav into sliderSection
    let refBox = document.createElement("div");
    refBox.classList.add("slider-ref-box");
    refBox.classList.add(this.boxWidth);
    this.sliderSection.insertAdjacentElement("beforeend", refBox);
    this.sliderRefBox = refBox;

    //wrapper resize
    window.addEventListener("resize", () => this.resizeSlider());

  }

  async setNavItemsListener() {
    // set bottom nav listeners
    const navNext = this.el.parentElement.parentElement.getElementsByClassName("nav-next")[0];
    const navPrev = this.el.parentElement.parentElement.getElementsByClassName("nav-prev")[0];
    navPrev.addEventListener("click", () => this.prev());
    navNext.addEventListener("click", () => this.next());
    if (this.items[this.items.length - 1].posIndex > this.getCurrentSize() - 1) {
      navNext.classList.add("nav_active");
    }

    // set top nav listeners
    for (let i = 0; i < this.pages.length; i++) {
      this.pages[i].addEventListener("click", () => this.pagination(this.pages[i]));
    }
  }

  async getHeight() {
    let h = this.items[0].clientHeight;
    // check if another item is higher
    for (let i = 0; i < this.items.length; i++) {
      let item_h = this.items[i].clientHeight;
      if (item_h > h) {
        h = item_h;
      }
    }
    return h + "px";
  }

  async resizeSlider() {
    this.disableTransition();
    let boxReferenceStyles = window.getComputedStyle(this.sliderRefBox);
    this.sliderWrapper.style.marginLeft = boxReferenceStyles.marginLeft;
    this.itemWidth = (this.sliderRefBox.clientWidth + this.getCurrentGap() - 2 * parseInt(boxReferenceStyles.paddingLeft)) / this.getCurrentSize();
    await this.build();
    this.el.style.height = await this.getHeight();

    await this.setPages();
    if (this.pages.length > 0) {
      this.setActive();
      await this.setNavItemsListener();
    }
  }

  async build() {
    const gap = this.getCurrentGap();
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].style.width = this.itemWidth - gap + "px";
      this.items[i].style.left = this.itemWidth * this.items[i].posIndex + "px";
    }
  }

  async enableTransition() {
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].style.transition = "all ease-in-out 600ms";
    }
  }

  async disableTransition() {
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].style.transition = "none";
    }
  }

  async next() {
    this.enableTransition();
    const navNext = this.el.parentElement.parentElement.getElementsByClassName("nav-next")[0];
    let itemsLength = this.items.length;

    if (this.items[itemsLength - 1].posIndex > this.getCurrentSize() - 1) {
      for (let i = 0; i < this.items.length; i++) {
        this.items[i].posIndex = this.items[i].posIndex - 1;
      }
      await this.build();
    }
    this.setActive();
  }

  async prev() {
    this.enableTransition();
    const navPrev = this.el.parentElement.parentElement.getElementsByClassName("nav-prev")[0];
    if (this.items[0].posIndex < 0) {
      for (let i = 0; i < this.items.length; i++) {
        this.items[i].posIndex = this.items[i].posIndex + 1;
      }
      await this.build();
    }
    this.setActive();
  }

  async pagination(target) {
    this.enableTransition();

    // console.log(index);
    let step;
    for (let i = 0; i < this.pages.length; i++) {
      if (target === this.pages[i]) {
        step = i * this.getCurrentSize();
      }
    }
    for (let i = 0; i < this.items.length; i++) {
      this.items[i].posIndex = i - step;
    }
    this.build();
    this.setActive();
  }

  setActive() {
    // opacity outside size row
    if (this.activeClass) {
      for (let i = 0; i < this.items.length; i++) {
        this.items[i].classList.add("item_inactive");
        if (this.items[i].posIndex >= 0 && this.items[i].posIndex < this.getCurrentSize()) {
          this.items[i].classList.remove("item_inactive");
        }
      }
    }
    //bottom navigation
    const navPrev = this.el.parentElement.parentElement.getElementsByClassName("nav-prev")[0];
    const navNext = this.el.parentElement.parentElement.getElementsByClassName("nav-next")[0];

    const currentSize = this.getCurrentSize();

    if (this.items[this.items.length - 1].posIndex === currentSize - 1) {
      navNext.classList.remove("nav_active");
    }
    if (this.items[this.items.length - 1].posIndex > currentSize - 1) {
      navNext.classList.add("nav_active");
    }
    if (this.items[0].posIndex === 0) {
      navPrev.classList.remove("nav_active");
    }
    if (this.items[0].posIndex < 0) {
      navPrev.classList.add("nav_active");
    }

    //top navigation
    let firstSlide = 0;
    let activeButton = 0;

    for (let i = 0; i < this.pages.length; i++) {
      this.pages[i].classList.remove("nav_active");
    }

    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].posIndex === 0) {
        firstSlide = i + 1;
        activeButton = Math.floor(firstSlide / this.getCurrentSize());
        this.pages[activeButton].classList.add("nav_active");
      }
    }
  }
}

window.addEventListener("load", (event) => {
  let sliderNewsInstances = document.getElementsByClassName("slider-news");
  for (let sliderNewsInstance of sliderNewsInstances) {
    sliderSize = 0;
    sliderSizeMobile = {};
    sliderOverlay = false;
    boxWidth = null;

    if (sliderNewsInstance.classList.contains("type--2-columns")) {
      sliderSize = 2;
      sliderSizeMobile[_breakpoints.list.xs] = 1;
    } else if (sliderNewsInstance.classList.contains("type--3-columns")) {
      sliderSize = 3;
      sliderSizeMobile[_breakpoints.list.sm] = 2;

      const isOverlay = $(sliderNewsInstance).closest('.slider.overlay').length > 0;
      if (isOverlay) {
        sliderSizeMobile = {};
        sliderSizeMobile[_breakpoints.list.lg] = 2;
        sliderSizeMobile[_breakpoints.list.sm] = 1;
      }

    } else if (sliderNewsInstance.classList.contains("type--4-columns")) {
      sliderSize = 4;
      sliderSizeMobile[_breakpoints.list.sm] = 3;
      sliderSizeMobile[_breakpoints.list.xs] = 2;
    }

    new SliderNews(sliderNewsInstance, {
      activeClass: true,
      size: sliderSize,
      sizeMobile: sliderSizeMobile,
      boxWidth: "box-1440"
    });
  }
});

// const el = document.getElementById("like_and_subscribe");

// new SliderNews(el, { activeClass: true });


document.addEventListener('click', function (event) {

  if (event.target.id === 'prevButton' || event.target.id === 'nextButton') {

    let number = parseInt(event.target.value, 10);

    if (event.target.id === 'prevButton') {
      number--;
    } else {
      number++;
    }

    const calendarEl = document.querySelector('.calendarize__list');
    const categories = calendarEl ? (calendarEl.dataset.categories || '') : '';
    const storagePid = calendarEl ? (calendarEl.dataset.storagePid || '') : '';
    const conjunction = calendarEl ? (calendarEl.dataset.conjunction || '') : '';

    const calendarize = document.querySelector('.calendarize');
    const contentUid = calendarize ? (calendarize.dataset.cuid || '') : '';

    const url = new URL(window.location.href);

    url.searchParams.set('type', '64732044');
    url.searchParams.set('currentPage', number);
    url.searchParams.set('categories', categories);
    url.searchParams.set('storagePid', storagePid);
    url.searchParams.set('contentUid', contentUid);
    url.searchParams.set('conjunction', conjunction);

    fetch(url.toString())
      .then(response => response.text())
      .then(html => {

        document.querySelector('.calendarize__list').outerHTML = html;

        const newCalendarEl = document.querySelector('.calendarize__list');

        if (newCalendarEl) {
          newCalendarEl.dataset.categories = categories;
          newCalendarEl.dataset.storagePid = storagePid;
          newCalendarEl.dataset.conjunction = conjunction;
        }

      })
      .catch(error => console.error(error));
  }

});
