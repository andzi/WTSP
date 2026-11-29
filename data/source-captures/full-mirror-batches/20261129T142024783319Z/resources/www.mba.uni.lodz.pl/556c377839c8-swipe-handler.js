/**
 * Detects and handles swipes.
 *
 * @author Szymon Krawczyk
 */
class SwipeHandler {
  /** Element to swipe. */
  element = null;

  /** Callback after successful swipe to the top. */
  callbackTop = null;

  /** Callback after successful swipe to the bottom .*/
  callbackBottom = null;

  /** Callback after successful swipe to the right. */
  callbackRight = null;

  /** Callback after successful swipe to the left. */
  callbackLeft = null;

  /** Minimum length of a swipe to be considered a swipe (in pixels). */
  distanceMin = 30;

  /** Starting touch of a swipe. */
  _touchStart = {};

  /** Constructs the object. */
  constructor(element, settings = {}) {
    this.element = $(element);

    if (settings.callbackTop) {
      this.callbackTop = settings.callbackTop;
    }
    if (settings.callbackBottom) {
      this.callbackBottom = settings.callbackBottom;
    }
    if (settings.callbackRight) {
      this.callbackRight = settings.callbackRight;
    }
    if (settings.callbackLeft) {
      this.callbackLeft = settings.callbackLeft;
    }
    if (settings.distanceMin) {
      this.distanceMin = settings.distanceMin;
    }

    this.bindCallbacks();
  }

  /**
   * Binds callbacks.
   */
  bindCallbacks() {
    this.element.off('touchstart', this.swipeStarted);
    this.element.on('touchstart', {handler: this}, this.swipeStarted);

    this.element.off('touchend', this.swipeEnded);
    this.element.on('touchend', {handler: this}, this.swipeEnded);
  }

  /**
   * Handles swipe start.
   *
   * @param {TouchEvent} event Event.
   * @param {SwipeHandler} event.data.handler SwipeHandler object.
   */
  swipeStarted(event) {
    const handler = event.data.handler;
    handler._touchStart = event.originalEvent.touches[0];
  }

  /**
   * Handles swipe end.
   *
   * @param {TouchEvent} event Event.
   * @param {SwipeHandler} event.data.handler SwipeHandler object.
   */
  swipeEnded(event) {
    const touchEnd = event.originalEvent.changedTouches[0];
    const handler = event.data.handler;

    const deltaX = touchEnd.clientX - handler._touchStart.clientX;
    const deltaY = touchEnd.clientY - handler._touchStart.clientY;

    handler._touchStart = {};

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX >= handler.distanceMin && handler.callbackRight !== null) {
        handler.callbackRight();
      } else if (deltaX <= -handler.distanceMin && handler.callbackLeft !== null) {
        handler.callbackLeft();
      }
    } else {
      if (deltaY >= handler.distanceMin && handler.callbackBottom !== null) {
        handler.callbackBottom();
      } else if (deltaY <= -handler.distanceMin && handler.callbackTop !== null) {
        handler.callbackTop();
      }
    }
  }
}
