// Animated graphics for the Work, Experience and About pages. Styles are in graphics.css.
export function createGraphics(React) {
  const { createElement: el, useEffect, useRef } = React;
  const Icon = ({ name }) => el('svg', { className: 'icon' }, el('use', { href: './icons.svg#' + name }));
  const row = (name, ...children) => el('div', { className: name }, ...children);

  // Animations rest while their graphic is off screen.
  function usePauseAway() {
    const ref = useRef(null);
    useEffect(() => {
      const watcher = new IntersectionObserver(([entry]) =>
        entry.target.classList.toggle('paused', !entry.isIntersecting));
      watcher.observe(ref.current);
      return () => watcher.disconnect();
    }, []);
    return ref;
  }

  // A lit path through three roles or steps.
  function StepPath({ items, ...props }) {
    return el('ol', { className: 'steps step-path', ref: usePauseAway(), ...props },
      items.map(item => el('li', { key: item.title, 'aria-current': item.current || undefined },
        el('div', { className: 'step-art', 'aria-hidden': 'true' },
          el(Icon, { name: item.icon }), item.badge && el('span', null, el(Icon, { name: item.badge }))),
        el('h3', null, item.title),
        el('p', null, item.note ?? item.dates, item.current && el('strong', null, 'Current role')))));
  }

  // Each interest turns into the work it led to.
  function Traits({ items }) {
    return el('ul', { className: 'steps traits', ref: usePauseAway() },
      items.map(({ title, text, icons }) => el('li', { key: title },
        el('div', { className: 'step-art', 'aria-hidden': 'true' }, icons.map(name => el(Icon, { key: name, name }))),
        el('h3', null, title),
        el('p', null, text))));
  }

  const dots = count => Array.from({ length: count }, (_, index) => el('i', { key: index, style: { '--n': index } }));
  const scenes = {
    portal: () => [
      row('scene-head', el(Icon, { name: 'bill' }), 'Clicks per task'),
      row('compare', el('b', null, 'Before'), row('clicks', dots(6))),
      row('compare after', el('b', null, 'After'), row('clicks', dots(4), el(Icon, { name: 'check' })))
    ],
    workflow: () => [
      row('scene-head', el(Icon, { name: 'stopwatch' }), 'Per person, every week'),
      row('compare', el('b', null, 'Before'), el('em', null, 'About 5 hrs'), row('bar', el('i'))),
      row('compare after', el('b', null, 'After'), el('em', null, '15 min'), row('bar', el('i')))
    ],
    mobile: () => [
      row('phone', el('i'), el('i'), el('i'), el('i')),
      row('badge', el(Icon, { name: 'people' })),
      row('badge', el(Icon, { name: 'megaphone' }))
    ],
    monitor: () => [['signal', 'Service status'], ['gauge', 'Performance'], ['warning', 'Production issues']].map(([icon, label], index) =>
      el('div', { className: 'check-row', key: icon, style: { '--n': index } }, el(Icon, { name: icon }), label, el('i', null, el(Icon, { name: 'check' })))),
    find: () => [
      row('dots', dots(18)),
      row('lens')
    ],
    sketch: () => [
      row('window sketch', dots(4)),
      el(Icon, { name: 'cursor', key: 'cursor' })
    ],
    build: () => [
      row('window code', dots(6)),
      row('badge', el(Icon, { name: 'check' }))
    ],
    forms: () => [
      row('paper', el(Icon, { name: 'pdf' })),
      el(Icon, { name: 'arrow-right', key: 'arrow' }),
      row('form', [0, 1, 2].map(index => el('div', { key: index, style: { '--n': index } }, el('i', null, el(Icon, { name: 'check' })))))
    ]
  };
  function Scene({ type }) {
    return el('div', { className: 'art ' + type, ref: usePauseAway(), 'aria-hidden': 'true' },
      el('div', { className: 'scene' }, ...scenes[type]()));
  }

  // The Legal result again, across the full width of the Simcoe card.
  function TimeSaved() {
    return el('div', { className: 'scene time-saved', ref: usePauseAway(), role: 'img',
      'aria-label': 'Each person’s weekly time on the Legal task went from about 5 hours to 15 minutes.' }, ...scenes.workflow());
  }

  return { StepPath, TimeSaved, Traits, Scene };
}
