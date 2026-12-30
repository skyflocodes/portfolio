// "What My Tests Said" and "Weekend Reflection" on the About page. Styles are in reflection.css.
import { createElement as el, useRef, useState } from './preact.js';
import { Icon } from './components.js?v=3';
import { openStudy } from './case-studies.js?v=4';

// To add a post, put it at the top of this list.
const posts = [
  {
    date: 'Dec 28, 2026', icon: 'graduation', title: 'Has AI Changed the Value of My Education?',
    question: 'I spent six years studying code. Now that AI can help write it, was it worth it?',
    takeaway: 'Yes. Thinking critically, communicating requirements and evaluating solutions matter more than ever.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7543411092111388672/'
  },
  {
    date: 'Dec 21, 2026', icon: 'bulb', title: 'What Career Would I Choose From Scratch?',
    question: 'I gave AI my test results, then my experience. Both times it landed near product strategy, partnerships and business development.',
    takeaway: 'Tests and AI shouldn’t dictate a career, but they can offer a fresh perspective.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7540785694105903104/'
  }
];

const tests = [
  {
    id: 'big-five', test: 'Big Five', result: 'The Passionate Advocate', note: 'Top Score: Extraversion',
    lead: '2 for 2', story: 'I pitched our platform to the leaders of two utilities. Both signed on.',
    pair: 'An Early Prototype',
    about: 'The Big Five looks at five broad traits. Extraversion was my highest score.',
    work: 'London Hydro offers its customer portal to other utilities. I walked their leaders and staff through what it could do, how it could be set up and what rollout would take, as someone who also designs, tests and delivers it.',
    why: 'People get behind an idea faster when they can see it. I map the flow and build a Figma prototype early, so they can help shape it while it’s still easy to change.',
    caseId: 'platform-pitch'
  },
  {
    id: 'disc', test: 'DISC', result: 'DI: The Initiator', note: 'Dominance and Influence',
    lead: 'Stepped Up', story: 'When a manager came off a client project, I took the lead and saw it through.',
    pair: 'A Direct Line to Our Director',
    about: 'DISC looks at how people tend to work, across four styles. I landed between Dominance and Influence.',
    work: 'For about two months I ran the project day to day: client communication, requirements, priorities, testing and release coordination. We completed the contracted scope.',
    why: 'Taking the lead didn’t mean going it alone. I reported to our director the whole way, so leadership could see where the project stood.',
    caseId: 'stepping-up'
  },
  {
    id: 'enneagram', test: 'Enneagram', result: '3w2: The Achiever', note: 'Type 3, Wing 2',
    lead: '30-50%', story: 'I cut the clicks on the busiest tasks in a billing portal with about 113,000 accounts.',
    pair: 'Real Usage Data',
    about: 'The Enneagram has nine types, based on what motivates people. Mine is a 3, with a bit of its neighbour, the 2.',
    work: 'I led the redesign of roughly 46 workflows and went over the designs with our CIO every week. Clicks fell 30-50% on the busiest ones, and one customer called the new bill review “very user friendly.”',
    why: 'A good result is one customers can feel. Google Analytics and Firebase showed me where people got stuck, and I designed for those spots instead of guessing.',
    caseId: 'billing-portal'
  },
  {
    id: 'types', test: '16 Types', result: 'ENFP: The Encourager', note: 'Most Letters Were Close Calls',
    lead: '5 Analysts', story: 'I went from being the new analyst to mentoring five of them.',
    pair: 'Clear Direction',
    about: 'This one sorts preferences into four letters. Most of mine were close calls, so I hold it loosely.',
    work: 'Junior analysts were joining the team. I assigned their work, reviewed it and gave them direction, including on the field specifications one of them wrote for a client’s project.',
    why: 'I’d been the new one not long before. Clear work, a proper review and direction along the way meant they could contribute to real client projects.',
    caseId: 'mentoring'
  },
  {
    id: 'strengths', test: 'Character Strengths', result: 'Bravery, Creativity, Fairness', note: 'My Top Three',
    lead: 'Made the Call', story: 'I protected the contract on a big request, and put the client first on the small ones.',
    pair: 'Keeping the Client Happy',
    about: 'This one ranks positive traits. Bravery, creativity and fairness came out on top.',
    work: 'A client asked for a form it thought was included. I went back to the signed document, found that two forms had similar names and only one was covered, and explained that the other would need its own contract.',
    why: 'Holding the line on scope matters, and so does a happy client. When they asked for small changes, like new wording or radio buttons instead of a drop-down, I decided their satisfaction was worth the extra effort.',
    caseId: 'scope'
  },
  {
    id: 'values', test: 'Core Values', result: 'Achievement, Adventure, Creativity', note: 'My Top Three',
    lead: '4.75 hrs', story: 'Saved per person, every week. I was asked to fix a slow upload, and I rebuilt the whole workflow.',
    pair: 'A Good Question First',
    about: 'This one asks what matters most to you. Achievement, adventure and creativity were my top three.',
    work: 'I built a web app that cut a five-hour weekly task to about 15 minutes for each person on a legal team. When I left, they gave me a handwritten thank-you certificate, gold seal and all.',
    why: 'A ticket tells you what someone noticed, not always what’s wrong. I talked to the lawyer behind it, learned the task took her an hour a day and went after the root cause.',
    caseId: 'legal'
  }
];

// Each drawing is a small version of the chart that test gives you. "on" marks my result.
const bar = (x, y, width, height, on) => el('rect', { key: x + '-' + y, x, y, width, height, rx: 3.5, className: on ? 'on' : null });
const drawings = {
  'big-five': () => [94, 78, 70, 54, 48].map((width, i) => bar(3, 7 + i * 18, width, 12, !i)),
  disc: () => [0, 90, 180, 270].map(turn => el('path', {
    key: turn, d: 'M52 48V8a40 40 0 0 1 40 40z', transform: `rotate(${turn} 50 50)`, className: turn === 0 || turn === 270 ? 'on' : null
  })),
  enneagram: () => [el('circle', { key: 'ring', cx: 50, cy: 50, r: 38, className: 'line' }),
    Array.from({ length: 9 }, (_, i) => {
      const angle = i * 2 * Math.PI / 9;
      return el('circle', {
        key: i, cx: 50 + 38 * Math.sin(angle), cy: 50 - 38 * Math.cos(angle),
        r: { 3: 11, 2: 7.5 }[i] ?? 5, className: i === 3 || i === 2 ? 'on' : 'dot'
      });
    })],
  types: () => Array.from({ length: 16 }, (_, i) => bar(4 + i % 4 * 24, 4 + Math.floor(i / 4) * 24, 20, 20, i === 6)),
  strengths: () => [84, 76, 69, 52, 43, 35, 28].map((height, i) => bar(3 + i * 14, 92 - height, 10, height, i < 3)),
  values: () => Array.from({ length: 8 }, (_, i) =>
    el('path', { key: i, d: 'M52 12a38 38 0 0 1 23 9.5', transform: `rotate(${i * 45} 50 50)`, className: i < 3 ? 'line on' : 'line' }))
};
const Drawing = ({ id }) => el('svg', { className: 'test-drawing', viewBox: '0 0 100 100', 'aria-hidden': 'true' }, drawings[id]());

const openTest = (item, onOpenCase) => openStudy({
  context: item.test + ' · ' + item.result,
  title: item.pair,
  parts: [
    ['Why It Helps', item.why, true],
    ['Where It Showed Up', item.work],
    ['What the Test Looks At', item.about]
  ],
  link: { text: 'Read the Full Story', open: () => onOpenCase(item.caseId) }
});

// A mouse flips the card while it is over it. A tap flips it either way.
// Enter flips it from the keyboard, and Escape or tabbing away flips it back.
function TestCard({ item, onOpenCase }) {
  const [flipped, setFlipped] = useState(false);
  const card = useRef(null);
  const pointer = useRef('');
  const popup = () => document.querySelector('dialog[open]');
  const focus = side => requestAnimationFrame(() => card.current.querySelector(side).focus({ preventScroll: true }));

  function click(event) {
    if (event.target.closest('.test-pair') || pointer.current === 'mouse') return;
    setFlipped(!flipped);
    if (!pointer.current) focus('.test-pair');
  }
  function keydown(event) {
    pointer.current = '';
    if (event.key !== 'Escape' || !flipped) return;
    setFlipped(false);
    focus('.test-front');
  }
  // The card stays open behind its pop-ups, then flips back if the mouse has moved off it.
  function settle() {
    if (popup()) popup().addEventListener('close', settle, { once: true });
    else if (pointer.current === 'mouse' && !card.current.matches(':hover')) setFlipped(false);
  }
  function read() {
    openTest(item, onOpenCase);
    settle();
  }

  return el('li', {
    className: 'test-card', 'data-flipped': flipped || undefined, ref: card, onClick: click, onKeyDown: keydown,
    onPointerDown: event => { pointer.current = event.pointerType; },
    onPointerEnter: event => { if (event.pointerType === 'mouse') setFlipped(true); },
    onPointerLeave: event => { if (event.pointerType === 'mouse' && !popup()) setFlipped(false); },
    onFocusOut: event => { if (event.relatedTarget && !card.current.contains(event.relatedTarget) && !popup()) setFlipped(false); }
  },
    el('button', { type: 'button', className: 'test-side test-front', inert: flipped },
      el('span', { className: 'test-name' }, item.test),
      el(Drawing, { id: item.id }),
      el('strong', null, item.result),
      el('small', null, item.note)),
    el('div', { className: 'test-side test-back', inert: !flipped },
      el('span', { className: 'test-name' }, item.test),
      el('p', { className: 'test-lead' }, el('strong', null, item.lead), ' ', item.story),
      el('button', { type: 'button', className: 'test-pair', 'aria-haspopup': 'dialog', onClick: read },
        el('span', null, el('small', null, 'What I Pair It With'), ' ', el('strong', null, item.pair)),
        el(Icon, { name: 'arrow-right' })))
  );
}

export function Tests({ onOpenCase }) {
  return el('ul', { className: 'tests' }, tests.map(item => el(TestCard, { key: item.id, item, onOpenCase })));
}

export function Reflections() {
  return el('ul', { className: 'notes' }, posts.map(post => el('li', { key: post.href },
    el('div', { className: 'note-top' }, el(Icon, { name: post.icon }), el('time', null, post.date)),
    el('h3', null, post.title),
    el('p', null, post.question),
    el('p', { className: 'takeaway' }, el('b', null, 'My Takeaway'), post.takeaway),
    el('a', { href: post.href, 'aria-label': 'Read the post: ' + post.title }, 'Read the Post ', el(Icon, { name: 'arrow-right' })))));
}
