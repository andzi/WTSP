/**
 * Detects wheel scrolling and changes it from vertical to horizontal.
 *
 * @author Szymon Krawczyk
 */
class HorizontalScrollHandler {
  /** Element to swipe. */
  element = null;

  /** Distance of one wheel turn (in pixels). */
  distance = 200;

  /** Constructs the object. */
  constructor(element, settings = {}) {
    this.element = $(element);

    if (settings.distance) {
      this.distance = settings.distance;
    }

    this.bindCallbacks();
  }

  /**
   * Binds callbacks.
   */
  bindCallbacks() {
    this.element.off('wheel', this.elementScrolled);
    this.element.on('wheel', {handler: this}, this.elementScrolled);
  }

  /**
   * Handles wheel scroll.
   *
   * @param {Event} event Event.
   * @param {HorizontalScrollHandler} event.data.handler HorizontalScrollHandler object.
   */
  elementScrolled(event) {
    event.preventDefault(); // Prevents vertical scroll
    const handler = event.data.handler;

    const container = $(handler.element);
    const deltaY = event.originalEvent.deltaY;
    const direction = deltaY > 0 ? 1 : -1;

    const currentScroll = container.scrollLeft();
    const newScroll = currentScroll + handler.distance * direction;
    container.scrollLeft(newScroll);
  }
}
