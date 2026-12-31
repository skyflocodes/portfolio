import { createElement as element, useEffect, useId, useRef, useState } from './preact.js';
import { useGlide } from './components.js?v=15';

const EDGE_SLIDES = 2;
const SLIDE_DURATION = 420;
const DRAG_THRESHOLD = 8;
const SWIPE_THRESHOLD = 48;
// How far a flick carries on after the finger lifts, in milliseconds of travel.
const FLICK_GLIDE = 99;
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

export function Carousel({
  items,
  active,
  onSelect,
  label,
  getLabel,
  getTab,
  className,
  children
}) {
  const id = useId();
  // The highlight moves between the cards the way it does between employers.
  const navigationRef = useGlide(active, false);
  const gesture = useRef(null);
  const suppressClick = useRef(false);
  const [placement, setPlacement] = useState(() => ({
    active,
    index: active + EDGE_SLIDES,
    instant: true
  }));
  const count = items.length;
  const center = active + EDGE_SLIDES;
  const previous = wrapIndex(active - 1, count);
  const next = wrapIndex(active + 1, count);
  const atEdgeCopy = placement.index !== center;

  if (placement.active !== active) {
    setPlacement(getPlacement(placement, active, count));
  }

  useEffect(() => {
    if (!atEdgeCopy) return;
    const shouldAnimate = !reducedMotionQuery.matches;
    // Settle even if a transition is interrupted before its end event.
    const timeout = window.setTimeout(() => {
      setPlacement({ active, index: center, instant: true });
    }, shouldAnimate ? SLIDE_DURATION + 60 : 0);
    return () => window.clearTimeout(timeout);
  }, [active, atEdgeCopy, center]);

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
      limit: event.currentTarget.clientWidth * 0.17,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      speed: 0,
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
      event.currentTarget.parentElement.setAttribute('data-dragging', '');
      setPlacement(current => ({ ...current, instant: false }));
    }
    event.preventDefault();
    const elapsed = event.timeStamp - start.lastTime;
    if (elapsed > 0) {
      start.speed = (event.clientX - start.lastX) / elapsed;
      start.lastX = event.clientX;
      start.lastTime = event.timeStamp;
    }
    // Only move the track during a drag. No per-pixel layout reads or React renders.
    // Past the limit it keeps following, with more and more resistance.
    const extra = Math.max(0, Math.abs(offset) - start.limit);
    const distance = Math.sign(offset) * (Math.min(Math.abs(offset), start.limit) + extra * start.limit / (extra + 3 * start.limit));
    event.currentTarget.style.setProperty('--feature-drag', distance + 'px');
  }

  function endDrag(event) {
    const start = gesture.current;
    if (start?.pointerId !== event.pointerId) return;
    gesture.current = null;
    event.currentTarget.parentElement.removeAttribute('data-dragging');
    event.currentTarget.style.removeProperty('--feature-drag');
    if (!start.dragging || event.type !== 'pointerup') return;

    suppressClick.current = true;
    // A quick flick counts as much as a long drag, and flicking back cancels.
    const speed = event.timeStamp - start.lastTime > 80 ? 0 : start.speed;
    const landing = event.clientX - start.startX + speed * FLICK_GLIDE;
    if (Math.abs(landing) >= SWIPE_THRESHOLD && landing < 0 === event.clientX < start.startX) {
      onSelect(landing < 0 ? next : previous);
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

  // One card per slide. The lines in graphics.css join the active card to the slide.
  const navigation = element('div', {
    className: 'feature-carousel-nav',
    ref: navigationRef,
    role: 'group',
    'aria-label': `Browse ${label}`,
    style: { '--active': active, '--count': count },
    onKeyDown: handleControlKey
  }, items.map((item, index) => {
    const { icon, title, proof } = getTab(item);
    return element('button', {
      type: 'button',
      key: item.id,
      className: 'feature-carousel-step',
      'aria-label': `${getLabel(item)}: ${title}, ${proof}`,
      'aria-controls': `${id}-${item.id}`,
      'aria-pressed': active === index,
      onClick: () => onSelect(index)
    },
    element('svg', { className: 'icon' }, element('use', { href: './icons.svg#' + icon })),
    element('strong', null, title),
    element('span', null, proof));
  }), element('i', { 'aria-hidden': 'true' }));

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
    }, (!copy || Math.abs(distance) <= 1) && children(item, itemIndex, copy)),
    isNeighbor && element('button', {
      type: 'button',
      className: 'feature-carousel-preview',
      'aria-label': `Show ${position} card: ${getLabel(item)}`,
      'aria-controls': slideId,
      onClick: event => selectPreview(event, itemIndex)
    }, element('span', { className: 'feature-carousel-preview-content', 'aria-hidden': 'true' },
      element('svg', { className: 'icon feature-carousel-preview-icon' }, element('use', { href: './icons.svg#' + getTab(item).icon })),
      element('span', { className: 'feature-carousel-preview-arrow' },
        element('svg', { className: 'icon' }, element('use', { href: './icons.svg#' + position }))),
      element('span', { className: 'feature-carousel-preview-label' }, getLabel(item)))));
  });

  return element('div', {
    className: 'feature-carousel ' + className,
    role: 'region',
    'aria-roledescription': 'carousel',
    'aria-label': label,
    'data-instant': placement.instant || undefined,
    style: {
      '--feature-transition-duration': `${SLIDE_DURATION}ms`
    }
  },
  navigation,
  element('div', {
    className: 'feature-carousel-window',
    onClickCapture: handleClick,
    onPointerDown: startDrag,
    onPointerMove: moveDrag,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onLostPointerCapture: handleLostCapture
  }, element('div', {
    className: 'feature-carousel-track',
    onTransitionEnd: settlePlacement
  }, slides)));
}
