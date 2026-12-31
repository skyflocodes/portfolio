import { createElement as el, useCallback, useEffect, useLayoutEffect, useRef, useState } from './preact.js';
import { openCase, openStudy, projects, stories } from './case-studies.js?v=14';
import { rollNumbers } from './polish.js?v=3';
import { interests, schools } from './portfolio-content.js?v=16';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export const Icon = ({ name }) =>
  el('svg', { className: 'icon', 'aria-hidden': 'true' }, el('use', { href: './icons.svg#' + name }));

const Glyph = ({ name }) =>
  el('span', { className: 'glyph', 'aria-hidden': 'true' }, el(Icon, { name }));

const Photo = props => el('img', { loading: 'lazy', decoding: 'async', ...props });

// Animates the height of a panel when the tab inside it changes.
function usePanelTransition(active, ref) {
  const previousHeight = useRef(null);
  const resize = useRef(null);

  const measure = useCallback(() => {
    if (ref.current) previousHeight.current = ref.current.getBoundingClientRect().height;
  }, [ref]);

  useLayoutEffect(() => {
    const stack = ref.current;
    const from = previousHeight.current;
    previousHeight.current = null;
    if (from === null) return;
    resize.current?.cancel();
    stack?.removeAttribute('data-resizing');
    if (!stack || reducedMotion.matches) return;

    const to = stack.getBoundingClientRect().height;
    if (Math.abs(from - to) < 1) return;
    stack.setAttribute('data-resizing', '');
    const movement = stack.animate(
      [{ height: from + 'px' }, { height: to + 'px' }],
      { duration: 300, easing: 'cubic-bezier(.28,.65,.35,1)' }
    );
    resize.current = movement;
    movement.onfinish = movement.oncancel = () => {
      if (resize.current !== movement) return;
      stack.removeAttribute('data-resizing');
      resize.current = null;
    };
  }, [active, ref]);

  useEffect(() => () => resize.current?.cancel(), []);
  return measure;
}

// The highlight glides to the chosen tab. It stretches on the way and settles with a small squash.
// The panel below slides in from the same side, unless it has a movement of its own.
export function useGlide(active, movesPanel = true) {
  const list = useRef(null);
  const last = useRef(null);
  const glide = useRef(null);
  // Changing tabs again mid-glide carries on from wherever the highlight has got to.
  const moving = glide.current?.playState === 'running' && getComputedStyle(last.current, '::before');
  const [offX = 0, offY = 0] = moving ? moving.translate.split(' ').map(parseFloat) : [];
  const [sizeX = 1, sizeY = sizeX] = moving && moving.scale !== 'none' ? moving.scale.split(' ').map(Number) : [];
  useLayoutEffect(() => {
    const tab = list.current.querySelector('[aria-selected="true"], [aria-pressed="true"]');
    const previous = last.current;
    last.current = tab;
    if (!previous || previous === tab || reducedMotion.matches) return;
    const from = previous.getBoundingClientRect();
    const to = tab.getBoundingClientRect();
    const x = from.x + from.width / 2 - to.x - to.width / 2 + (offX || 0);
    const y = from.y + from.height / 2 - to.y - to.height / 2 + (offY || 0);
    const stretch = Math.abs(x) > Math.abs(y) ? '1.3 .86' : '.94 1.3';
    glide.current = tab.animate([
      { translate: `${x}px ${y}px`, scale: `${from.width / to.width * sizeX} ${from.height / to.height * sizeY}`, easing: 'ease-in' },
      { translate: `${x * .45}px ${y * .45}px`, scale: stretch, easing: 'ease-out', offset: .4 },
      { translate: '0 0', scale: '.97 1.05', easing: 'ease-in-out', offset: .78 },
      { translate: '0 0', scale: '1 1' }
    ], { duration: 420, pseudoElement: '::before' });
    if (!movesPanel) return;
    const side = previous.compareDocumentPosition(tab) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).animate(
      [{ translate: side * 36 + 'px' }, { translate: '0' }],
      { duration: 380, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  }, [active]);
  return list;
}

// Numbers in a panel roll again each time it is opened. The first time, the page does it.
function useRolling(active, panel) {
  const shown = useRef(active);
  useEffect(() => {
    if (shown.current === active) return;
    shown.current = active;
    rollNumbers(document.getElementById(panel));
  }, [active]);
}

// Open the same tab for a shared result URL as for a selection on the page.
const initialPanel = (group, items) =>
  Math.max(0, items.findIndex(item => location.hash === '#' + group + '-panel-' + item.id));

// Arrow keys, Home and End move between tabs.
function moveTab(event, index, count, select) {
  const next = {
    ArrowLeft: (index || count) - 1, ArrowUp: (index || count) - 1,
    ArrowRight: (index + 1) % count, ArrowDown: (index + 1) % count,
    Home: 0, End: count - 1
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  select(next);
  event.currentTarget.parentElement.children[next].focus();
}

export function Tabs({ id, label, items, className, renderTab, children }) {
  const [active, setActive] = useState(() => initialPanel(id, items));
  const panels = useRef(null);
  const measure = usePanelTransition(active, panels);
  const glide = useGlide(active);
  useRolling(active, `${id}-panel-${items[active].id}`);

  function select(index) {
    if (index === active) return;
    measure();
    setActive(index);
  }

  return el('div', { className },
    el('div', { className: 'role-tabs', ref: glide, role: 'tablist', 'aria-label': label, style: { '--active': active } }, items.map((item, index) =>
      el('button', {
        type: 'button', role: 'tab', key: item.id, id: `${id}-tab-${item.id}`,
        'aria-controls': `${id}-panel-${item.id}`, 'aria-selected': active === index,
        tabIndex: active === index ? 0 : -1,
        onClick: () => select(index),
        onKeyDown: event => moveTab(event, index, items.length, select)
      }, renderTab(item)))),
    el('div', { className: 'content-pane-area' },
      el('div', { className: 'content-panes motion-panel-stack', ref: panels }, items.map((item, index) =>
        el('div', {
          key: item.id, className: 'content-pane', role: 'tabpanel', tabIndex: 0,
          hidden: active !== index, inert: active !== index, 'data-active': active === index,
          id: `${id}-panel-${item.id}`, 'aria-labelledby': `${id}-tab-${item.id}`
        }, children(item))))));
}

export function Interests() {
  const [active, setActive] = useState(() => initialPanel('interest', interests));
  const glide = useGlide(active);

  return el('section', { className: 'wrap resume-section interests', id: 'interests', 'aria-labelledby': 'interests-title' },
    el('div', { className: 'section-heading' }, el('h2', { id: 'interests-title' }, 'Outside of Work')),
    el('div', { className: 'interest-options', ref: glide, role: 'tablist', 'aria-label': 'Outside of work topics' },
      interests.map(({ id, label, icon }, index) => el('button', {
        type: 'button', className: 'button glass', role: 'tab', key: id, id: 'interest-tab-' + id,
        'aria-controls': 'interest-panel-' + id, 'aria-selected': active === index,
        tabIndex: active === index ? 0 : -1,
        onClick: () => setActive(index),
        onKeyDown: event => moveTab(event, index, interests.length, setActive)
      }, el(Glyph, { name: icon }), label))),
    el('div', { className: 'interest-panels' }, interests.map(({ id, title, layout, description, photos }, index) => {
      const open = active === index;
      return el('article', {
        className: 'surface interest-feature', key: id, id: 'interest-panel-' + id, role: 'tabpanel',
        'data-topic': id, 'aria-labelledby': 'interest-tab-' + id,
        'aria-hidden': !open || undefined, inert: !open, tabIndex: open ? 0 : undefined
      },
      el('div', { className: 'interest-copy' }, el('h3', null, title), el('p', null, description)),
      el('div', { className: 'interest-photos' },
        el('figure', { className: 'interest-media interest-media-' + layout }, photos.map(({ src, alt, position }) =>
          el(Photo, { key: src, src, alt, style: { objectPosition: position } })))));
    })));
}

// The button at the end of a pop-up that leads on to a case study: its words, then the story.
export const linkTo = story => story && {
  text: story[0],
  open: () => openCase([...projects, ...stories].find(item => item.id === story[1]), true)
};

export function openSchool(id) {
  const index = schools.findIndex(item => item.id === id);
  const { logos = [], story, ...school } = schools[index];
  const row = document.createElement('div');
  row.className = 'school-logos';
  for (const [src, width, height] of logos) row.append(Object.assign(new Image(width, height), { src, alt: '' }));
  openStudy({ ...school, tone: ['blue', 'blue', 'teal', 'purple'][index], link: linkTo(story), extra: logos.length ? [row] : [] });
}

// The degree on top, then a result from each of the others.
function Education() {
  const [western, ...others] = schools;
  return el('div', { className: 'education-record' },
    el('article', { className: 'degree', id: western.id },
      el('p', { className: 'project-lead' },
        el('strong', null, western.title), ' ', el('span', null, 'Bachelor of Engineering Science')),
      el('p', null, 'Western University, 2021–2025. My capstone, an AI system that predicts how hockey players will do in their next game, was graded 95%.'),
      el('button', { type: 'button', className: 'button glass case-card-trigger', 'aria-haspopup': 'dialog', onClick: () => openSchool(western.id) }, 'See the Highlights')),
    el('figure', { className: 'campus-photo' },
      el(Photo, {
        src: './western-university-CxCvfOyO.webp', width: 960, height: 720,
        alt: 'The stone facade and tower of University College at Western University'
      }),
      el('figcaption', { className: 'campus-photo-credit' }, 'Photo by ',
        el('a', { href: 'https://commons.wikimedia.org/wiki/File:University_College,_Western_University.jpg' }, 'R.schneider101'), ' · ',
        el('a', { href: 'https://creativecommons.org/licenses/by-sa/4.0/' }, 'CC BY-SA 4.0'), ' · Cropped for display')),
    el('div', { className: 'results-grid shelf' }, others.map(({ id, icon, value, text, more }) =>
      el('button', { type: 'button', className: 'result', key: id, id, 'aria-haspopup': 'dialog', onClick: () => openSchool(id) },
        el('svg', { className: 'result-art', 'aria-hidden': 'true' }, el('use', { href: './icons.svg#' + icon })),
        el('strong', null, value),
        el('span', { className: 'result-text' }, text),
        el('span', { className: 'result-title' }, more, ' ', el(Icon, { name: 'arrow-right' }))))));
}

const sections = [['education', 'Education', 'graduation'], ['creative', 'Creative Work', 'pencil'], ['leadership', 'Leadership', 'flag']];
const linkedSection = () => sections.find(([id]) => location.hash === '#' + id)?.[0];

// A search result can point at one entry inside a section.
function scrollToSection(section) {
  const target = document.getElementById(new URLSearchParams(location.search).get('item'));
  if (target && document.getElementById(section)?.contains(target)) {
    target.scrollIntoView({ behavior: 'instant', block: 'center' });
    if (section === 'education') openSchool(target.id);
  } else {
    document.getElementById('background-panel')?.scrollIntoView({ behavior: 'instant' });
  }
}

export function Background({ creative, leadership }) {
  const [active, setActive] = useState(() => linkedSection() ?? 'education');
  const panels = useRef(null);
  const measure = usePanelTransition(active, panels);
  const glide = useGlide(active);
  useRolling(active, active);
  const content = { education: el(Education), creative, leadership };

  useEffect(() => {
    let frame;
    function follow() {
      const section = linkedSection();
      if (!section) return;
      measure();
      setActive(section);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => scrollToSection(section));
    }
    follow();
    window.addEventListener('hashchange', follow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', follow);
    };
  }, [measure]);

  function select(id) {
    if (id !== active) {
      measure();
      setActive(id);
    }
    history.replaceState(history.state, '', '#' + id);
  }

  return el('div', { className: 'background-backdrop' },
    el('div', { className: 'wrap surface background-panel', id: 'background-panel' },
      el('div', { className: 'interest-options', ref: glide, role: 'group', 'aria-label': 'View background' }, sections.map(([id, label, icon]) =>
        el('button', {
          type: 'button', key: id, className: 'button glass',
          'aria-pressed': active === id, 'aria-controls': id, onClick: () => select(id)
        }, el(Glyph, { name: icon }), label))),
      el('div', { className: 'motion-panel-stack', ref: panels }, sections.map(([id, label]) =>
        el('section', {
          key: id, className: 'background-section', id, 'aria-labelledby': id + '-title',
          hidden: active !== id, inert: active !== id, 'data-active': active === id
        },
        el('div', { className: 'section-heading' }, el('h2', { id: id + '-title' }, label)),
        content[id])))));
}
