// Animated graphics for the Work, Experience and About pages. Styles are in graphics.css.
import { createElement as el, useEffect, useRef } from './preact.js';
import { Icon } from './components.js?v=3';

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
export function StepPath({ items, ...props }) {
  return el('ol', { className: 'steps step-path', ref: usePauseAway(), ...props },
    items.map(item => el('li', { key: item.title, 'aria-current': item.current || undefined },
      el('div', { className: 'step-art', 'aria-hidden': 'true' },
        el(Icon, { name: item.icon }), item.badge && el('span', null, el(Icon, { name: item.badge }))),
      el('h3', null, item.title),
      el('p', null, item.note ?? item.dates, item.current && el('strong', null, 'Current Role')))));
}

// Each interest turns into the work it led to.
export function Traits({ items }) {
  return el('ul', { className: 'steps traits', ref: usePauseAway() },
    items.map(({ title, text, icons }) => el('li', { key: title },
      el('div', { className: 'step-art', 'aria-hidden': 'true' }, icons.map(name => el(Icon, { key: name, name }))),
      el('h3', null, title),
      el('p', null, text))));
}

const dots = count => Array.from({ length: count }, (_, index) => el('i', { key: index, style: { '--n': index } }));
const checks = items => items.map(([icon, label, note], index) =>
  el('div', { className: 'check-row' + (note === 'Not Yet' ? ' not-yet' : ''), key: label, style: { '--n': index } },
    el(Icon, { name: icon }), label, note && el('em', null, note), el('i', null, el(Icon, { name: note === 'Not Yet' ? 'scope' : 'check' }))));
const scenes = {
  portal: () => [
    row('scene-head', el(Icon, { name: 'cursor' }), 'Clicks per Task'),
    row('compare', el('b', null, 'Before'), row('clicks', dots(6))),
    row('compare after', el('b', null, 'After'), row('clicks', dots(4), el(Icon, { name: 'check' })))
  ],
  workflow: () => [
    row('scene-head', el(Icon, { name: 'stopwatch' }), 'Per Person, Every Week'),
    row('compare', el('b', null, 'Before'), el('em', null, 'About 5 hrs'), row('bar', el('i'))),
    row('compare after', el('b', null, 'After'), el('em', null, '15 min'), row('bar', el('i')))
  ],
  mobile: () => [
    row('phone', el('i'), el('i'), el('i'), el('i')),
    row('badge', el(Icon, { name: 'people' })),
    row('badge', el(Icon, { name: 'megaphone' }))
  ],
  climb: () => [
    row('stairs', dots(4)),
    el(Icon, { name: 'flag', key: 'flag' })
  ],
  signed: () => [
    row('scene-head', el(Icon, { name: 'present' }), 'After the Pitch'),
    ...checks([['handshake', 'First Utility'], ['handshake', 'Second Utility']])
  ],
  scope: () => [
    row('scene-head', el(Icon, { name: 'scope' }), 'In the Contract?'),
    ...checks([['form', 'First Form'], ['form', 'Second Form', 'Not Yet'], ['pencil', 'Small Changes', 'Easy Yes']])
  ],
  sketch: () => [
    row('window sketch', dots(4)),
    el(Icon, { name: 'cursor', key: 'cursor' })
  ],
  build: () => [
    row('window code', dots(6)),
    row('badge', el(Icon, { name: 'check' }))
  ]
};
export function Scene({ type }) {
  return el('div', { className: 'art ' + type, ref: usePauseAway(), 'aria-hidden': 'true' },
    el('div', { className: 'scene' }, ...scenes[type]()));
}

// A T of skills: people skills across the top, technical skills down the stem.
export function SkillShape({ across, deep, onOpen }) {
  const list = (name, items) => el('ul', { className: name }, items.map(({ title, short, note, icon, story }) =>
    el('li', { key: title },
      el('button', { type: 'button', 'aria-haspopup': 'dialog', 'aria-label': title, onClick: () => onOpen(story) },
        el('div', { className: 'step-art', 'aria-hidden': 'true' }, el(Icon, { name: icon })),
        el('strong', null, short ? [el('span', null, title), el('span', null, short)] : title),
        note && el('small', null, note)))));

  return el('div', { className: 'process skill-shape', ref: usePauseAway() },
    el('p', null, el('strong', null, 'Wide'), ' People and leadership skills'),
    list('across', across),
    el('div', null,
      el('p', null, el('strong', null, 'Deep'), ' Technical skills, rooted in problem solving'),
      list('deep', deep)));
}

// The Legal result again, across the full width of the Simcoe card.
export function TimeSaved() {
  return el('div', { className: 'scene time-saved', ref: usePauseAway(), role: 'img',
    'aria-label': 'Each person’s weekly time on the Legal task went from about 5 hours to 15 minutes.' }, ...scenes.workflow());
}
