let activeTransition = null;

/**
 * Runs a DOM update inside a circular View Transition ripple
 * expanding from the clicked element's coordinates.
 */
export function runRippleTransition(event, applyInstantUpdate, applyFallbackUpdate) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    typeof document === 'undefined' ||
    typeof document.startViewTransition !== 'function' ||
    prefersReducedMotion
  ) {
    if (applyFallbackUpdate) {
      applyFallbackUpdate();
    } else {
      applyInstantUpdate();
    }
    return;
  }

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;

  if (event) {
    if (
      typeof event.clientX === 'number' &&
      typeof event.clientY === 'number' &&
      (event.clientX !== 0 || event.clientY !== 0)
    ) {
      x = event.clientX;
      y = event.clientY;
    } else if (
      event.currentTarget &&
      typeof event.currentTarget.getBoundingClientRect === 'function'
    ) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    }
  }

  const endRadius = Math.ceil(
    Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )
  );

  if (activeTransition && typeof activeTransition.skipTransition === 'function') {
    activeTransition.skipTransition();
  }

  const transition = document.startViewTransition(() => {
    applyInstantUpdate();
  });
  activeTransition = transition;

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 900,
          easing: 'cubic-bezier(0.45, 0, 0.15, 1)',
          fill: 'forwards',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {
      // Ignore AbortError if a subsequent click interrupts the active transition
    });

  transition.finished
    .catch(() => {})
    .finally(() => {
      if (activeTransition === transition) {
        activeTransition = null;
      }
    });
}
