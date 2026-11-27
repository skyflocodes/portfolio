const EDGE_SLIDES = 3;
const SLIDE_DURATION = 320;
const DRAG_THRESHOLD = 8;
const SWIPE_THRESHOLD = 36;
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

function wrapIndex(index, count) {
  return ((index % count) + count) % count;
}

function getPlacement(previous, active, count) {
  const center = active + EDGE_SLIDES;
  const lastWithNeighbors = count + 2 * EDGE_SLIDES - 2;
  let index = center;
  for (const copy of [center - count, center + count]) {
    if (copy < 1 || copy > lastWithNeighbors) continue;
    if (Math.abs(copy - previous.index) < Math.abs(index - previous.index)) {
      index = copy;
    }
  }
  return { active, index, instant: false };
}

export function createFeatureCarousel(React, useInView) {
  const { createElement: element, useEffect, useId, useRef, useState } = React;

  return function FeatureCarousel({
    items,
    active,
    onSelect,
    label,
    getLabel,
    className = '',
    children,
    rotation,
    showStepLabels = false
  }) {
    const id = useId();
    const navigationRef = useRef(null);
    const gesture = useRef(null);
    const suppressClick = useRef(false);
    const { ref, inView } = useInView({ enabled: !rotation });
    const [dragOffset, setDragOffset] = useState(null);
    const [placement, setPlacement] = useState(() => ({
      active,
      index: active + EDGE_SLIDES,
      instant: true
    }));
    const count = items.length;
    const center = active + EDGE_SLIDES;
    const previous = wrapIndex(active - 1, count);
    const next = wrapIndex(active + 1, count);
    const visible = rotation?.inView ?? inView;
    const atEdgeCopy = placement.index !== center;
    const windowRef = rotation?.panelRef ?? ref;

    if (placement.active !== active) {
      setPlacement(getPlacement(placement, active, count));
    }

    useEffect(() => {
      if (!atEdgeCopy) return;
      const globallyPaused = windowRef.current?.closest('[data-motion-paused="true"]');
      const shouldAnimate = !globallyPaused && !reducedMotionQuery.matches;
      // Settle even if a transition is interrupted before its end event.
      const timeout = window.setTimeout(() => {
        setPlacement({ active, index: center, instant: true });
      }, shouldAnimate ? SLIDE_DURATION + 60 : 0);
      return () => window.clearTimeout(timeout);
    }, [active, atEdgeCopy, center, windowRef]);

    function settlePlacement(event) {
      if (atEdgeCopy && event.target.dataset.position === 'current' && event.propertyName === 'transform') {
        setPlacement({ active, index: center, instant: true });
      }
    }

    function startDrag(event) {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick.current = false;
      if (atEdgeCopy) return;

      gesture.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        dragging: false
      };
    }

    function moveDrag(event) {
      const start = gesture.current;
      if (start?.pointerId !== event.pointerId) return;

      const offset = event.clientX - start.startX;
      const vertical = event.clientY - start.startY;
      if (!start.dragging) {
        if (Math.abs(vertical) > DRAG_THRESHOLD && Math.abs(vertical) >= Math.abs(offset)) {
          gesture.current = null;
          return;
        }
        if (Math.abs(offset) <= DRAG_THRESHOLD) return;

        start.dragging = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        setPlacement(current => ({ ...current, instant: false }));
      }
      event.preventDefault();
      const limit = event.currentTarget.clientWidth * 0.17;
      setDragOffset(Math.max(-limit, Math.min(offset, limit)));
    }

    function endDrag(event) {
      const start = gesture.current;
      if (start?.pointerId !== event.pointerId) return;
      gesture.current = null;
      setDragOffset(null);
      if (!start.dragging || event.type !== 'pointerup') return;

      suppressClick.current = true;
      const offset = event.clientX - start.startX;
      if (Math.abs(offset) >= SWIPE_THRESHOLD) {
        onSelect(offset < 0 ? next : previous);
      }
    }

    function handleLostCapture(event) {
      if (event.target === event.currentTarget) endDrag(event);
    }

    function handleClick(event) {
      if (suppressClick.current && event.detail !== 0) {
        suppressClick.current = false;
        event.stopPropagation();
        event.preventDefault();
      }
    }

    function handleControlKey(event) {
      const destinations = { ArrowLeft: previous, ArrowRight: next, Home: 0, End: count - 1 };
      if (!Object.hasOwn(destinations, event.key)) return;
      const destination = destinations[event.key];
      event.preventDefault();
      onSelect(destination);
      event.currentTarget.querySelectorAll('.feature-carousel-step')[destination].focus();
    }

    function selectPreview(event, itemIndex) {
      onSelect(itemIndex);
      if (event.detail === 0) {
        const buttons = navigationRef.current?.querySelectorAll('.feature-carousel-step');
        buttons?.[itemIndex]?.focus({ preventScroll: true });
      }
    }

    const navigation = element('div', {
      className: 'feature-carousel-nav',
      ref: navigationRef,
      role: 'group',
      'aria-label': `Browse ${label}`,
      onKeyDown: handleControlKey
    },
    element('button', {
      type: 'button',
      className: 'feature-carousel-direction',
      onClick: () => onSelect(previous),
      'aria-label': `Previous: ${getLabel(items[previous])}`
    }, 'Previous'),
    element('div', { className: 'feature-carousel-index' }, items.map((item, index) =>
      element('button', {
        type: 'button',
        key: item.id,
        className: 'feature-carousel-step',
        'aria-label': getLabel(item),
        title: showStepLabels ? undefined : getLabel(item),
        'aria-controls': `${id}-${item.id}`,
        'aria-pressed': active === index,
        onClick: () => onSelect(index)
      },
      showStepLabels && element('span', null, getLabel(item)),
      (!showStepLabels || rotation) && element('span', { className: 'rotation-progress', 'aria-hidden': 'true' })
    ))),
    element('button', {
      type: 'button',
      className: 'feature-carousel-direction',
      onClick: () => onSelect(next),
      'aria-label': `Next: ${getLabel(items[next])}`
    }, 'Next'));

    // Keep both neighboring cards visible while a wrap animates through an edge copy.
    const slides = Array.from({ length: count + 2 * EDGE_SLIDES }, (_, index) => {
      const original = index - EDGE_SLIDES;
      const itemIndex = wrapIndex(original, count);
      const item = items[itemIndex];
      const copy = original !== itemIndex;
      const inactive = copy || itemIndex !== active;
      const distance = index - placement.index;
      const position = ({ '-1': 'previous', 0: 'current', 1: 'next' })[distance];
      const isNeighbor = count > 1 && Math.abs(distance) === 1;
      const slideId = `${id}-${item.id}`;

      return element('div', {
        key: copy ? `copy-${original}` : item.id,
        className: 'feature-carousel-slot',
        'data-position': position,
        style: { '--feature-distance': distance }
      },
      element('div', {
        className: 'feature-carousel-slide',
        id: copy ? undefined : slideId,
        role: 'group',
        'aria-roledescription': 'slide',
        'aria-label': `${getLabel(item)}, ${itemIndex + 1} of ${count}`,
        'aria-hidden': inactive || undefined,
        inert: inactive,
        'data-current': position === 'current' || undefined
      }, children(item, itemIndex, copy)),
      isNeighbor && element('button', {
        type: 'button',
        className: 'feature-carousel-preview',
        'aria-label': `Show ${position} card: ${getLabel(item)}`,
        'aria-controls': slideId,
        onClick: event => selectPreview(event, itemIndex)
      }, element('span', { className: 'feature-carousel-preview-content', 'aria-hidden': 'true' },
        element('span', { className: 'feature-carousel-preview-arrow' }, position === 'previous' ? '‹' : '›'),
        element('span', { className: 'feature-carousel-preview-label' }, getLabel(item)))));
    });

    return element('div', {
      className: `feature-carousel ${className}`.trim(),
      ref: rotation?.regionRef,
      role: 'region',
      'aria-roledescription': 'carousel',
      'aria-label': label,
      'data-in-view': visible,
      'data-counting-down': rotation?.countingDown,
      'data-motion-held': rotation?.held,
      'data-step-labels': showStepLabels || undefined,
      'data-instant': placement.instant || undefined,
      'data-dragging': dragOffset !== null || undefined,
      style: {
        '--feature-drag': `${dragOffset ?? 0}px`,
        '--feature-transition-duration': `${SLIDE_DURATION}ms`,
        '--rotation-duration': rotation && `${rotation.duration}ms`
      }
    },
    showStepLabels && navigation,
    element('div', {
      className: 'feature-carousel-window',
      ref: windowRef,
      onClickCapture: handleClick,
      onPointerDown: startDrag,
      onPointerMove: moveDrag,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onLostPointerCapture: handleLostCapture
    }, element('div', {
      className: 'feature-carousel-track',
      onTransitionEnd: settlePlacement
    }, slides)),
    !showStepLabels && navigation);
  };
}
