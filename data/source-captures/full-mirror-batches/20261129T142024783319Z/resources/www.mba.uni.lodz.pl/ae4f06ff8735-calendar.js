/**
 * Handles calendar.
 *
 * @author Szymon Krawczyk
 */
class Calendar {
  /** Selectors. */
  _selectors = {
    /** Main element. */
    calendarContainer: '.calendarize',

    /** Week selector. */
    weekSelect: '.select-calendar-dates',

    /** One week of a month. */
    week: '.events-calendar .calendarize__list',

    /** Container of days. */
    daysContainer: '.events-calendar .calendarize__list .section-content',

    /** Navigation button - prev. */
    navPrev: '.section-calendar-arrows .nav-prev',

    /** Navigation button - next. */
    navNext: '.section-calendar-arrows .nav-next',
  };

  /** Constructs the object. */
  constructor() {
    this.bindCallbacks();
  }

  /**
   * Binds callbacks.
   */
  bindCallbacks() {
    $(this._selectors.weekSelect).off('change', this.weekChanged);
    $(this._selectors.weekSelect).on('change', {object: this}, this.weekChanged);

    $(this._selectors.navPrev).off('click', this.navPrevClicked);
    $(this._selectors.navPrev).on('click', {object: this}, this.navPrevClicked);
    $(this._selectors.navNext).off('click', this.navNextClicked);
    $(this._selectors.navNext).on('click', {object: this}, this.navNextClicked);
  }

  /**
   * Handles week select change.
   *
   * @param {Event} event Event.
   * @param {Calendar} event.data.object Calendar object.
   *
   * @author Tomasz Chrabelski <tomasz.chrabelski@uni.lodz.pl>
   * @author Szymon Krawczyk
   */
  weekChanged(event) {
    const object = event.data.object;

    const weekSelect = $(this);

    const calendarContainer = weekSelect.closest(object._selectors.calendarContainer);
    calendarContainer.find(object._selectors.week).hide();

    const selectedWeek = weekSelect.val();
    calendarContainer.find(".calendar-toggle-" + selectedWeek).show();
  }

  /**
   * Handles clicks on navigation button - next.
   *
   * @param {Event} event Event.
   * @param {Calendar} event.data.object Calendar object.
   *
   * @author Szymon Krawczyk
   */
  navPrevClicked(event) {
    const nav = $(this);
    if (!nav.hasClass('nav_active')) {
      return;
    }

    const object = event.data.object;

    const navContainer = nav.parent();

    const calendarContainer = navContainer.closest(object._selectors.calendarContainer);
    calendarContainer.find(object._selectors.navNext).addClass('nav_active');

    const currentWeekPosition = parseInt(navContainer.attr('data-position'));
    let targetPosition = currentWeekPosition - 3;
    if (targetPosition <= 0) {
      targetPosition = 0;
      nav.removeClass('nav_active');
    }
    navContainer.attr('data-position', targetPosition);

    object.changeWeekPosition(object, calendarContainer, targetPosition);
  }

  /**
   * Handles clicks on navigation button - next.
   *
   * @param {Event} event Event.
   * @param {Calendar} event.data.object Calendar object.
   *
   * @author Szymon Krawczyk
   */
  navNextClicked(event) {
    const nav = $(this);
    if (!nav.hasClass('nav_active')) {
      return;
    }

    const object = event.data.object;

    const navContainer = nav.parent();

    const calendarContainer = navContainer.closest(object._selectors.calendarContainer);
    calendarContainer.find(object._selectors.navPrev).addClass('nav_active');

    const currentWeekPosition = parseInt(navContainer.attr('data-position'));
    let targetPosition = currentWeekPosition + 3;
    if (targetPosition >= 4) {
      targetPosition = 4;
      nav.removeClass('nav_active');
    }
    navContainer.attr('data-position', targetPosition);

    object.changeWeekPosition(object, calendarContainer, targetPosition);
  }

  /**
   * Handles week position change.
   *
   * @param {Calendar} object Calendar object.
   * @param {string|Object} calendarContainer Container of calendar that needs change.
   * @param {int} targetPosition Targeted starting position of the week ([0; 4] => monday to friday).
   *
   * @author Szymon Krawczyk
   */
  changeWeekPosition(object, calendarContainer, targetPosition) {
    calendarContainer = $(calendarContainer);

    if (targetPosition < 0) {
      targetPosition = 0;
    } else if (targetPosition > 4) {
      targetPosition = 4;
    }

    const dayOffset = (-100.0 / 3);
    const positionLeft = dayOffset * targetPosition;
    calendarContainer.find(object._selectors.daysContainer).css('left', positionLeft + '%');
  }
}

$(function () {
  new Calendar();
});
