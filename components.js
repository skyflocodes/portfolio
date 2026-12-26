import { createElement as el, useCallback, useEffect, useLayoutEffect, useRef, useState } from './preact.js';
import { interests, shsm } from './portfolio-content.js?v=2';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export const Icon = ({ name }) =>
  el('svg', { className: 'icon', 'aria-hidden': 'true' }, el('use', { href: './icons.svg#' + name }));

const Glyph = ({ name }) =>
  el('span', { className: 'glyph', 'aria-hidden': 'true' }, el(Icon, { name }));

const Photo = props => el('img', { loading: 'lazy', decoding: 'async', ...props });

function Disclosure({ label, className = '', children }) {
  return el('details', { className: ('disclosure ' + className).trim() },
    el('summary', null, label),
    el('div', { className: 'disclosure-body' }, children));
}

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

  function select(index) {
    if (index === active) return;
    measure();
    setActive(index);
  }

  return el('div', { className: 'content-browser ' + className },
    el('div', { className: 'content-choices', role: 'tablist', 'aria-label': label }, items.map((item, index) =>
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

  return el('section', { className: 'wrap resume-section interests', id: 'interests', 'aria-labelledby': 'interests-title' },
    el('div', { className: 'section-heading' }, el('h2', { id: 'interests-title' }, 'Outside of Work')),
    el('div', { className: 'interest-options', role: 'tablist', 'aria-label': 'Outside of work topics' },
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

const Logo = ({ src, width, height }) => el('span', null, el(Photo, { src, width, height, alt: '' }));

const milestones = [
  ['people', 'First Year', 'Served as Engineering Student Representative and as class president in Delta Upsilon.'],
  ['camera', 'Third Year', 'Became VP of Brotherhood, led chapter photography and social media, and started freelancing in web design and development.'],
  ['graduation', 'Fourth Year', 'Completed my capstone while working roughly 30 hours a week at London Hydro.']
];

function Education() {
  return el('div', { className: 'surface education-record' },
    el('figure', { className: 'campus-photo' },
      el(Photo, {
        src: './western-university-CxCvfOyO.webp', width: 960, height: 720,
        alt: 'The stone facade and tower of University College at Western University'
      }),
      el('figcaption', { className: 'campus-photo-credit' }, 'Photo by ',
        el('a', { href: 'https://commons.wikimedia.org/wiki/File:University_College,_Western_University.jpg' }, 'R.schneider101'), ' · ',
        el('a', { href: 'https://creativecommons.org/licenses/by-sa/4.0/' }, 'CC BY-SA 4.0'), ' · Cropped for display')),
    el('article', { className: 'education-degree', id: 'western' },
      el('div', null,
        el('p', { className: 'eyebrow' }, 'Western University'),
        el('h3', null, 'Software Engineering'),
        el('p', { className: 'degree-name' }, 'Bachelor of Engineering Science'),
        el('p', { className: 'education-honour' }, 'Capstone Graded 95%')),
      el('div', { className: 'degree-record' },
        el('p', { className: 'degree-year' }, '2021–2025'),
        el('p', null, 'Degree Completed'))),
    el(Disclosure, { label: 'Western Highlights', className: 'western-story' },
      el('p', null, 'At Western, I learned to carry a software project from requirements and interface design through implementation and testing.'),
      el('ol', { className: 'western-milestones', 'aria-label': 'Western University highlights' }, milestones.map(([icon, year, text]) =>
        el('li', { key: year }, el(Glyph, { name: icon }), el('div', null, el('h4', null, year), el('p', null, text)))))),
    el('div', { className: 'education-path' },
      el('article', { id: 'lean', className: 'education-course' },
        el('div', null,
          el('p', { className: 'eyebrow' }, 'Six Sigma Academy Amsterdam (SSAA), via Udemy'),
          el('h3', null, 'Lean Six Sigma Green Belt Coursework'),
          el('p', { className: 'education-honour' }, 'Completed December 2026')),
        el('p', null, 'Finding the root cause, measuring it and making the fix last. I covered the DMAIC method, process improvement, measurement systems and statistical process control.')),
      el('article', { id: 'lakehead' },
        el('div', { className: 'school-wordmarks', 'aria-hidden': 'true' },
          el(Logo, { src: './lakehead-university-CRixcX_T.webp', width: 500, height: 136 }),
          el(Logo, { src: './georgian-college-C_cAZtgN.webp', width: 500, height: 122 })),
        el('p', { className: 'eyebrow' }, 'Lakehead University & Georgian College'),
        el('h3', null, 'Computer Programming & Computer Science'),
        el('p', { className: 'education-honour' }, 'Dean’s List · Above 90% GPA'),
        el(Disclosure, { label: 'About the Program' },
          el('p', null, 'I studied the first two years in Barrie before continuing at Western. The joint pathway pairs Lakehead’s Honours BSc in Computer Science with Georgian’s Computer Programmer diploma.'))),
      el('article', { id: 'shsm' },
        el('div', { className: 'school-wordmarks', 'aria-hidden': 'true' },
          el(Logo, { src: './shsm-BffqXbuI.webp', width: 456, height: 200 })),
        el('p', { className: 'eyebrow' }, 'Specialist High Skills Major (SHSM)'),
        el('h3', null, 'Arts & Culture'),
        el('p', { className: 'education-honour' }, shsm.award),
        el('p', null, shsm.focus),
        el(Disclosure, { label: 'About the Certification' },
          el('p', null, 'I earned the SHSM seal on my high school diploma through Ontario’s program, combining specialized coursework with co-op experience and industry training.')))));
}

const sections = [['education', 'Education'], ['creative', 'Creative Work'], ['leadership', 'Leadership']];
const linkedSection = () => sections.find(([id]) => location.hash === '#' + id)?.[0];

// A search result can point at one entry inside a section.
function scrollToSection(section) {
  const target = document.getElementById(new URLSearchParams(location.search).get('item'));
  if (target && document.getElementById(section)?.contains(target)) {
    const detail = target.id === 'western' ? target.nextElementSibling : target.querySelector('details');
    if (detail) detail.open = true;
    target.scrollIntoView({ behavior: 'instant', block: 'center' });
  } else {
    document.getElementById('background-panel')?.scrollIntoView({ behavior: 'instant' });
  }
}

export function Background({ creative, leadership }) {
  const [active, setActive] = useState(() => linkedSection() ?? 'education');
  const panels = useRef(null);
  const measure = usePanelTransition(active, panels);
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
      el('div', { className: 'profile-options', role: 'group', 'aria-label': 'View background' }, sections.map(([id, label]) =>
        el('button', {
          type: 'button', key: id, className: 'button glass',
          'aria-pressed': active === id, 'aria-controls': id, onClick: () => select(id)
        }, label))),
      el('div', { className: 'motion-panel-stack', ref: panels }, sections.map(([id, label]) =>
        el('section', {
          key: id, className: 'background-section', id, 'aria-labelledby': id + '-title',
          hidden: active !== id, inert: active !== id, 'data-active': active === id
        },
        el('div', { className: 'section-heading' }, el('h2', { id: id + '-title' }, label)),
        content[id])))));
}
