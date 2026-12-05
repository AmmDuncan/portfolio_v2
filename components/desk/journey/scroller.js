import Lenis from "lenis";

/**
 * Page scrolling: smooth (Lenis) normally, the browser's own under reduced motion. Touch scrolling is synced too
 * (syncTouch), so on phones the page and the 3D camera move in the same frame instead of drifting apart.
 */
/** Pinches, and any touch while the page is zoomed in, stay with the browser so people can zoom and pan back out. */
function leaveToBrowser({ event }) {
  const pinching = (event.touches?.length ?? 0) > 1;
  const zoomedIn = (window.visualViewport?.scale ?? 1) > 1.01;
  return pinching || zoomedIn;
}

export function createScroller({ reduceMotion }) {
  const lenis = reduceMotion
    ? null
    : new Lenis({
        lerp: 0.09,
        syncTouch: true,
        touchInertiaExponent: 1.9,
        virtualScroll: (data) => !leaveToBrowser(data),
      });

  function jump(y) {
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  }

  return {
    smooth: lenis !== null,
    raf: (time) => lenis?.raf(time),
    jump,
    freeze: () => lenis?.stop(),
    release(y) {
      lenis?.start();
      jump(y);
    },
    destroy: () => lenis?.destroy(),
  };
}
