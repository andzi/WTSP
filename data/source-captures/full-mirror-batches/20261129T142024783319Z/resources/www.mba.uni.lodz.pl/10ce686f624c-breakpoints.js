/**
 * Basic breakpoints functionality.
 *
 * @author Szymon Krawczyk
 */
class Breakpoints {
  /**
   * List of standard breakpoints.
   */
  list = {
    xxs: 360,
    xs: 576,
    sm: 768,
    md: 1024,
    lg: 1200,
    xl: 1536,
  };

  /**
   * Returns value of a given breakpoint.
   *
   * @param {int|string} breakpoint Amount of pixels or property name of `this.list`.
   *
   * @returns {int}
   */
  getBreakpointValue(breakpoint) {
    if (!isNaN(breakpoint)) {
      return parseInt(breakpoint);
    }

    if (typeof breakpoint !== 'string' || !Object.hasOwn(this.list, breakpoint)) {
      console.error('Invalid breakpoint value!');
      return 0;
    }

    return this.list[breakpoint];
  }

  /**
   * Returns breakpoint that is lower than current screen width. If there is none, returns `null`.
   *
   * @param {Array} breakpoints List of breakpoints (amounts of pixels or property names of `this.list`).
   *
   * @returns {int|null}
   */
  getPrevBreakpoint(breakpoints= Object.keys(this.list)) {
    const windowWidth = document.documentElement.clientWidth || window.innerWidth;

    let prevBreakpoint = null;
    for (let breakpoint of breakpoints) {
      breakpoint = this.getBreakpointValue(breakpoint);
      if (!breakpoint) {
        return;
      }
      if (windowWidth > breakpoint && (!prevBreakpoint || breakpoint > prevBreakpoint)) {
        prevBreakpoint = breakpoint;
      }
    }

    return prevBreakpoint;
  }

  /**
   * Returns breakpoint that is higher or equal to current screen width. If there is none, returns `null`.
   *
   * @param {Array} breakpoints List of breakpoints (amounts of pixels or property names of `this.list`).
   *
   * @returns {int|null}
   */
  getNextBreakpoint(breakpoints = Object.keys(this.list)) {
    const windowWidth = document.documentElement.clientWidth || window.innerWidth;

    let nextBreakpoint = null;
    for (let breakpoint of breakpoints) {
      breakpoint = this.getBreakpointValue(breakpoint);
      if (!breakpoint) {
        return;
      }
      if (windowWidth <= breakpoint && (!nextBreakpoint || breakpoint < nextBreakpoint)) {
        nextBreakpoint = breakpoint;
      }
    }

    return nextBreakpoint;
  }
}

const _breakpoints = new Breakpoints();
