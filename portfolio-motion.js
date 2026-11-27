export const ROTATION_INTERVALS = {
  workSteps: 4500,
  caseStudies: 5500,
  supportingExamples: 5000,
  skills: 4000,
  interests: 6000
};

const PAUSE_PREFERENCE_KEY = 'portfolio-motion-paused';
const PANEL_RESIZE_DURATION = 300;
const DIALOG_CLOSE_TIMEOUT = 350;
const MOTION_EASING = 'cubic-bezier(.28,.65,.35,1)';
const HEADLINE_ERASE_DELAY = 9;
const HEADLINE_TYPE_DELAY = 20;

// One shared query object; matchMedia() allocates a new list on every call.
export const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function allowsMotion(element) {
  return !element.closest('[data-motion-paused="true"]')
    && !reducedMotionQuery.matches;
}

function observeInteraction(region, onChange) {
  const hover = window.matchMedia('(any-hover: hover)');
  const isInside = target => target?.nodeType && region.contains(target);
  const hasKeyboardFocus = target => isInside(target) && target.matches(':focus-visible');
  let hovered = hover.matches && region.matches(':hover');
  let tapped = false;
  let keyboardFocused = hasKeyboardFocus(document.activeElement);
  let held = null;

  // Only report real changes; scroll events fire many times per second.
  function notify() {
    const next = Boolean(hovered || tapped || keyboardFocused);
    if (next === held) return;
    held = next;
    onChange(next);
  }

  function handleHover(event) {
    if (event.pointerType !== 'mouse') return;
    hovered = event.type === 'pointerenter';
    notify();
  }

  function handlePointerDown(event) {
    if (!event.isPrimary) return;
    keyboardFocused = false;
    tapped = event.pointerType !== 'mouse' && isInside(event.target);
    if (event.pointerType !== 'mouse') hovered = false;
    notify();
  }

  function handleFocus(event) {
    const target = event.type === 'focusin' ? event.target : event.relatedTarget;
    keyboardFocused = !tapped && hasKeyboardFocus(target);
    notify();
  }

  function handleScroll() {
    tapped = false;
    if (hovered) hovered = region.matches(':hover');
    notify();
  }

  region.addEventListener('pointerenter', handleHover);
  region.addEventListener('pointerleave', handleHover);
  region.addEventListener('focusin', handleFocus);
  region.addEventListener('focusout', handleFocus);
  document.addEventListener('pointerdown', handlePointerDown, true);
  window.addEventListener('scroll', handleScroll, { passive: true });
  notify();

  return () => {
    region.removeEventListener('pointerenter', handleHover);
    region.removeEventListener('pointerleave', handleHover);
    region.removeEventListener('focusin', handleFocus);
    region.removeEventListener('focusout', handleFocus);
    document.removeEventListener('pointerdown', handlePointerDown, true);
    window.removeEventListener('scroll', handleScroll);
  };
}

export function createPortfolioMotion(React, useInView, motionContext) {
  const { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } = React;

  function useManualMotionPause() {
    const [paused, setPaused] = useState(() => {
      try {
        return window.localStorage.getItem(PAUSE_PREFERENCE_KEY) === 'true';
      } catch {
        return false;
      }
    });

    function togglePause() {
      const next = !paused;
      setPaused(next);
      try {
        window.localStorage.setItem(PAUSE_PREFERENCE_KEY, String(next));
      } catch {
        // The button can still control motion if storage is disabled.
      }
    }

    return [paused, togglePause];
  }

  function useInteractionPause(regionRef, enabled) {
    const [held, setHeld] = useState(false);
    useEffect(() => {
      if (!enabled || !regionRef.current) {
        setHeld(false);
        return;
      }
      return observeInteraction(regionRef.current, setHeld);
    }, [enabled, regionRef]);
    return enabled && held;
  }

  function useReducedMotion(enabled) {
    const [reduced, setReduced] = useState(() => reducedMotionQuery.matches);
    useEffect(() => {
      if (!enabled) return;
      const update = () => setReduced(reducedMotionQuery.matches);
      reducedMotionQuery.addEventListener('change', update);
      update();
      return () => reducedMotionQuery.removeEventListener('change', update);
    }, [enabled]);
    return reduced;
  }

  function useRotation({ duration, onAdvance, suspended = false, interactionRef }) {
    const { paused } = useContext(motionContext);
    const { ref: panelRef, inView } = useInView({ threshold: 0.35, enabled: !suspended });
    const regionRef = useRef(null);
    const enabled = duration > 0 && inView;
    const held = useInteractionPause(interactionRef ?? regionRef, inView);
    const reducedMotion = useReducedMotion(enabled);
    const countingDown = enabled && !paused && !reducedMotion;
    const clock = useRef({ remaining: duration });
    const [cycle, setCycle] = useState(0);
    const restart = useCallback(() => {
      clock.current = { remaining: duration };
      setCycle(current => current + 1);
    }, [duration]);

    useEffect(() => {
      if (!countingDown) {
        clock.current = { remaining: duration };
        return;
      }
      if (held) return;

      const interval = clock.current;
      const started = performance.now();
      const timeout = window.setTimeout(() => {
        if (!document.hidden) onAdvance();
        restart();
      }, interval.remaining);

      // A manual selection replaces the interval with a full reading window.
      return () => {
        window.clearTimeout(timeout);
        interval.remaining = Math.max(0, interval.remaining - (performance.now() - started));
      };
    }, [countingDown, cycle, duration, held, onAdvance, restart]);

    return { panelRef, regionRef, inView, countingDown, held, restart };
  }

  function useMotionRegion() {
    const { ref, inView } = useInView();
    const held = useInteractionPause(ref, inView);
    return { ref, inView, held };
  }

  function useWorkStory(steps, selected, onActivate) {
    const { paused } = useContext(motionContext);
    const reducedMotion = useReducedMotion(true);
    const [frame, setFrame] = useState(() => ({
      index: selected,
      count: steps[selected].headline.length,
      phase: 'idle',
      changed: false
    }));
    const latest = useRef(frame);

    useLayoutEffect(() => {
      const previous = latest.current;
      const length = steps[selected].headline.length;
      let request;

      function show(index, count, phase) {
        const current = latest.current;
        const switched = current.index !== index;
        if (!switched && current.count === count && current.phase === phase) return;
        const next = { index, count, phase, changed: current.changed || switched };
        latest.current = next;
        setFrame(next);
        if (switched) onActivate();
      }

      const sameHeadline = previous.index === selected;
      if (paused || reducedMotion || (sameHeadline && previous.count === length)) {
        show(selected, length, 'idle');
        return;
      }

      const eraseDuration = sameHeadline ? 0 : previous.count * HEADLINE_ERASE_DELAY;
      const retained = sameHeadline ? previous.count : 0;
      const started = performance.now();

      function step(now) {
        const elapsed = Math.max(0, now - started);
        if (elapsed < eraseDuration) {
          const erased = Math.floor(elapsed / HEADLINE_ERASE_DELAY);
          show(previous.index, previous.count - erased, 'erasing');
        } else {
          const typed = Math.floor((elapsed - eraseDuration) / HEADLINE_TYPE_DELAY);
          const count = Math.min(length, retained + typed);
          show(selected, count, count === length ? 'idle' : 'typing');
          if (count === length) return;
        }
        request = window.requestAnimationFrame(step);
      }

      step(started);
      return () => window.cancelAnimationFrame(request);
    }, [onActivate, paused, reducedMotion, selected, steps]);

    return { ...frame, reducedMotion };
  }

  function usePanelTransition(active, ref) {
    const previousHeight = useRef(null);
    const resize = useRef(null);
    const { paused } = useContext(motionContext);

    const measureBeforeChange = useCallback(() => {
      const stack = ref.current;
      if (stack) previousHeight.current = stack.getBoundingClientRect().height;
    }, [ref]);

    useLayoutEffect(() => {
      const stack = ref.current;
      const fromHeight = previousHeight.current;
      previousHeight.current = null;

      if (fromHeight === null && !paused) return;
      resize.current?.cancel();
      stack?.removeAttribute('data-resizing');
      if (!stack || fromHeight === null || !allowsMotion(stack) || !stack.animate) return;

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
    }, [active, paused, ref]);

    useEffect(() => () => resize.current?.cancel(), []);
    return measureBeforeChange;
  }

  function useDialogTransition(ref) {
    const [closing, setClosing] = useState(false);

    function requestClose(event) {
      const dialog = ref.current;
      event.preventDefault();
      if (!allowsMotion(dialog)) {
        dialog.close();
        return;
      }
      setClosing(true);
    }

    function finishOnTransition(event) {
      if (closing && event.target === ref.current && event.propertyName === 'opacity') {
        ref.current.close();
      }
    }

    useEffect(() => {
      if (!closing) return;
      const timeout = window.setTimeout(() => ref.current?.close(), DIALOG_CLOSE_TIMEOUT);
      return () => window.clearTimeout(timeout);
    }, [closing, ref]);

    return { closing, requestClose, finishOnTransition, reset: () => setClosing(false) };
  }

  return { useManualMotionPause, useRotation, useMotionRegion, useWorkStory, usePanelTransition, useDialogTransition };
}
