const PANEL_RESIZE_DURATION = 300;
const MOTION_EASING = 'cubic-bezier(.28,.65,.35,1)';

// One shared query object; matchMedia() allocates a new list on every call.
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

export function createPortfolioMotion(React) {
  const { useCallback, useEffect, useLayoutEffect, useRef } = React;

  function usePanelTransition(active, ref) {
    const previousHeight = useRef(null);
    const resize = useRef(null);

    const measureBeforeChange = useCallback(() => {
      const stack = ref.current;
      if (stack) previousHeight.current = stack.getBoundingClientRect().height;
    }, [ref]);

    useLayoutEffect(() => {
      const stack = ref.current;
      const fromHeight = previousHeight.current;
      previousHeight.current = null;

      if (fromHeight === null) return;
      resize.current?.cancel();
      stack?.removeAttribute('data-resizing');
      if (!stack || reducedMotionQuery.matches || !stack.animate) return;

      const toHeight = stack.getBoundingClientRect().height;
      if (Math.abs(fromHeight - toHeight) < 1) return;

      stack.setAttribute('data-resizing', '');
      const movement = stack.animate(
        [{ height: `${fromHeight}px` }, { height: `${toHeight}px` }],
        { duration: PANEL_RESIZE_DURATION, easing: MOTION_EASING }
      );
      resize.current = movement;
      movement.onfinish = movement.oncancel = () => {
        if (resize.current === movement) {
          stack.removeAttribute('data-resizing');
          resize.current = null;
        }
      };
    }, [active, ref]);

    useEffect(() => () => resize.current?.cancel(), []);
    return measureBeforeChange;
  }

  return { usePanelTransition };
}
