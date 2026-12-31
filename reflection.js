// "What My Tests Said" and "Weekend Reflection" on the About page. Styles are in reflection.css.
import { createElement as el, render, useEffect, useRef, useState } from './preact.js';
import { Icon } from './components.js?v=16';
import { openStudy } from './case-studies.js?v=14';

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
    question: 'I gave AI my test results, then my experience. Both times it pointed to product strategy, partnerships and business development.',
    takeaway: 'Tests and AI shouldn’t dictate a career, but they can offer a fresh perspective.',
    href: 'https://www.linkedin.com/feed/update/urn:li:activity:7540785694105903104/'
  }
];

const tests = [
  {
    id: 'big-five', test: 'Big Five', ask: 'What’s My Strongest Trait?', answer: 'Extraversion', result: 'The Passionate Advocate',
    lead: '2 for 2', story: 'I pitched London Hydro’s online customer portal to two other utilities. Both signed on.',
    title: 'Pitching to Two Utilities',
    pair: 'An Early Prototype',
    about: 'The Big Five looks at five broad traits. Extraversion was my highest score.',
    work: 'London Hydro sells the software it uses to other utilities as a service. I pitched its customer portal, the website where people see and pay their bills, to two of them. I walked their leaders and staff through what it could do, how it could be set up and what rollout would take. Both signed on.',
    why: 'People get behind an idea faster when they can see it. I sketch out the steps and build a prototype in Figma early, so people can help shape the idea while it’s still easy to change.',
    how: 'You rate how well a set of statements describes you, and get a score for each of five traits. Everyone has some of all five. It’s the model personality researchers use most.',
    guide: [
      ['Openness', 'Curiosity and imagination'],
      ['Conscientiousness', 'Organization and follow-through'],
      ['Extraversion', 'Energy from being around people', 'My Highest'],
      ['Agreeableness', 'Kindness and cooperation'],
      ['Emotional Stability', 'Staying steady under stress']
    ],
    caseId: 'platform-pitch'
  },
  {
    id: 'disc', test: 'DISC', ask: 'How Do I Tend to Work?', answer: 'The Initiator', result: 'Type DI',
    lead: 'Stepped Up', story: 'Partway through moving a utility’s PDF forms online, a manager came off the project. I took the lead and saw it through.',
    title: 'Taking Over a Client Project',
    pair: 'A Direct Line to Our Director',
    about: 'DISC looks at how people tend to work, across four styles. I landed between Dominance and Influence.',
    work: 'London Hydro was helping another Ontario utility replace its PDF forms with online ones. Partway through, a manager came off the project, so I took it over. For about two months I ran client communication, requirements, priorities, testing and release. The new forms went live in December 2026.',
    why: 'Taking the lead didn’t mean going it alone. I reported to our director the whole way, so leadership could see where the project stood.',
    how: 'You answer questions about how you act at work and around other people. Most people come out as a mix.',
    guide: [
      ['Dominance', 'Focused on results and quick to act', 'Mine'],
      ['Influence', 'Wins people over with energy and enthusiasm', 'Mine'],
      ['Steadiness', 'Calm, patient and supportive'],
      ['Conscientiousness', 'Careful, accurate and focused on quality']
    ],
    caseId: 'stepping-up'
  },
  {
    id: 'enneagram', test: 'Enneagram', ask: 'What Motivates Me?', answer: 'The Achiever', result: 'Type 3w2',
    lead: '30-50%', story: 'Fewer clicks on the busiest tasks, after I led the redesign of the website where London Hydro customers see and pay their bills.',
    title: 'Making Bills Easier to Pay Online',
    pair: 'Real Usage Data',
    about: 'The Enneagram has nine types, based on what motivates people. Mine is a 3, with a bit of its neighbour, the 2.',
    work: 'About 113,000 accounts use London Hydro’s customer portal. I led the redesign of roughly 46 of the tasks people do there, and went over the designs with our CIO every week. Clicks fell 30-50% on the busiest ones, and one customer called the new bill review “very user friendly.”',
    why: 'A good result is one customers can feel. Google Analytics and Firebase track how people use a website or app, so they showed me where customers got stuck. I designed for those spots instead of guessing.',
    how: 'Each number is a type, based on what drives a person. The “w” stands for wing, the neighbouring type you also lean toward. So 3w2 is mostly a 3, with some of the 2.',
    guide: [
      ['1. Reformer', 'Wants to do things right'],
      ['2. Helper', 'Wants to help and be close to people', 'My Wing'],
      ['3. Achiever', 'Wants to reach goals and do well', 'My Type'],
      ['4. Individualist', 'Wants to be true to who they are'],
      ['5. Investigator', 'Wants to understand how things work'],
      ['6. Loyalist', 'Wants security and people to rely on'],
      ['7. Enthusiast', 'Wants new experiences'],
      ['8. Challenger', 'Wants to choose their own path'],
      ['9. Peacemaker', 'Wants calm and harmony']
    ],
    caseId: 'billing-portal'
  },
  {
    id: 'types', test: '16 Types', ask: 'What Am I Like with People?', answer: 'The Encourager', result: 'Type ENFP',
    lead: '5 Analysts', story: 'I started at London Hydro as a student. Later, I helped train five junior analysts.',
    title: 'Showing New Analysts the Ropes',
    pair: 'Clear Direction',
    about: 'This one sorts how you prefer to think and work into four letters. I got ENFP, but most of the letters were close calls, so I hold it loosely.',
    work: 'Junior analysts were joining our team at London Hydro. I trained all five in Figma, the tool we design in, then assigned and reviewed their work. One wrote the field specifications our developers used to build a client’s online forms.',
    why: 'I’d been the new one not long before. Clear work, a proper review and direction along the way meant they could contribute to real client projects.',
    how: 'You answer questions about four either-or pairs and get one letter from each, which makes 16 possible types. The letters were made popular by the Myers-Briggs test.',
    guide: [
      ['E or I', 'Extraversion gets energy from people. Introversion gets it from time alone.', 'Mine: E'],
      ['S or N', 'Sensing looks at facts and details. Intuition looks for patterns and ideas.', 'Mine: N'],
      ['T or F', 'Thinking decides with logic. Feeling decides with people in mind.', 'Mine: F'],
      ['J or P', 'Judging likes a plan. Perceiving likes to stay flexible.', 'Mine: P']
    ],
    caseId: 'mentoring'
  },
  {
    id: 'strengths', test: 'Character Strengths', ask: 'What Are My Strengths?', answer: 'Bravery, Creativity, Fairness', result: 'My Top Three',
    lead: 'Made the Call', story: 'A client asked for a form that wasn’t in its contract. I held the line on that, and said yes to the small changes.',
    title: 'The Form That Wasn’t in the Contract',
    pair: 'Keeping the Client Happy',
    about: 'This one ranks positive traits. Bravery, creativity and fairness came out on top.',
    work: 'London Hydro was putting another Ontario utility’s forms online, and the client asked for one it thought was included. I went back to the signed document, found that two forms had similar names and only one was covered, and explained that the other would need its own contract.',
    why: 'Holding the line on a contract matters, and so does a happy client. When this one asked for small changes, like new wording or radio buttons instead of a drop-down, I decided its satisfaction was worth the extra effort.',
    how: 'The best-known version ranks 24 positive traits, sorted into six groups. Everyone has all of them to some degree, and your top few are the ones that come most naturally.',
    guide: [
      ['Wisdom', 'Includes creativity, curiosity and love of learning', 'Creativity'],
      ['Courage', 'Includes bravery, honesty and perseverance', 'Bravery'],
      ['Humanity', 'Includes kindness and social intelligence'],
      ['Justice', 'Includes fairness, leadership and teamwork', 'Fairness'],
      ['Temperance', 'Includes humility, forgiveness and self-control'],
      ['Transcendence', 'Includes gratitude, hope and humour']
    ],
    caseId: 'scope'
  },
  {
    id: 'values', test: 'Core Values', ask: 'What Matters Most to Me?', answer: 'Achievement, Adventure, Creativity', result: 'My Top Three',
    lead: '4.75 hrs', story: 'Saved per person, every week, for a county’s legal team. I was asked to fix a slow upload, and I rebuilt the whole workflow.',
    title: 'Giving a Legal Team Its Time Back',
    pair: 'A Good Question First',
    about: 'This one asks what matters most to you. Achievement, adventure and creativity were my top three.',
    work: 'At the County of Simcoe, I was given a support ticket about a slow upload. The lawyer behind it said the task took her an hour a day, because the software uploaded to the cloud after every action. I built a web app that uploads once, at the end, and cut the task to about 15 minutes a week for each person. When I left, the team gave me a handwritten thank-you certificate, gold seal and all.',
    why: 'A support ticket tells you what someone noticed, not always what’s wrong. Talking to the lawyer who sent it is how I learned what the slow upload was really costing her, and that led me to the root cause.',
    how: 'There’s no single official version. These tests help you narrow down a long list to the few values that guide your choices the most.',
    guide: [
      ['Achievement', 'Setting a goal and reaching it', 'Top Three'],
      ['Adventure', 'Trying new things', 'Top Three'],
      ['Creativity', 'Finding a new way to do something', 'Top Three']
    ],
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

// How a test works, with my own result picked out. It stays closed until someone wants it.
function guide({ test, how, guide }) {
  const details = document.createElement('details');
  details.className = 'disclosure test-guide';
  details.name = 'test-guide';
  details.innerHTML = '<summary></summary><div class="disclosure-body"><p></p><ul></ul></div>';
  details.querySelector('summary').textContent = 'How the ' + test + ' Test Works';
  details.querySelector('p').textContent = how;
  details.querySelector('ul').append(...guide.map(([name, meaning, mine]) => {
    const row = document.createElement('li');
    const add = (tag, text) => row.appendChild(Object.assign(document.createElement(tag), { textContent: text }));
    add('b', name);
    add('span', meaning);
    if (mine) add('em', mine);
    return row;
  }));
  return details;
}

const openGuides = () => openStudy({
  context: 'About the Tests',
  title: 'The Six Tests, in Plain Words',
  icon: 'bulb',
  intro: 'Each one is a set of questions about how you think, work or get along with people. Some workplaces use them to help a team understand each other. They’re a snapshot, not the whole person, so I pair each result with something that really happened.',
  extra: tests.map(guide)
});

function drawing(id) {
  const holder = document.createElement('div');
  render(el(Drawing, { id }), holder);
  return holder.firstChild;
}

const openTest = (item, onOpenCase) => openStudy({
  context: item.test + ' Test · ' + item.answer,
  title: item.title,
  tone: ['blue', 'teal', 'purple'][tests.indexOf(item) % 3],
  art: drawing(item.id),
  parts: [
    ['What Happened', item.work, 'flag'],
    ['What I Paired It With: ' + item.pair, item.why, 'handshake'],
    ['About the Test', item.about, 'bulb']
  ],
  extra: [guide(item)],
  link: { text: 'Read the Full Story', open: () => onOpenCase(item.caseId) }
});

// A mouse flips the card while it is over it, and a click anywhere opens the story.
// A tap or Enter flips the card first, then opens it. Escape or tabbing away flips it back.
function TestCard({ item, onOpenCase, peek }) {
  const [flipped, setFlipped] = useState(false);
  const card = useRef(null);
  const pointer = useRef('');
  const popup = () => document.querySelector('dialog[open]');
  const focus = side => requestAnimationFrame(() => card.current.querySelector(side).focus({ preventScroll: true }));

  // The first card flips over and back once, to show there is a story behind it.
  useEffect(() => {
    if (!peek || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (pointer.current) return;
      setFlipped(true);
      timer = setTimeout(() => { if (!pointer.current && !popup()) setFlipped(false); }, 2200);
    }, { threshold: .8 });
    observer.observe(card.current);
    return () => { observer.disconnect(); clearTimeout(timer); };
  }, []);

  function click() {
    if (flipped || pointer.current === 'mouse') return read();
    setFlipped(true);
    if (!pointer.current) focus('.test-back');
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
    else if (pointer.current && !(pointer.current === 'mouse' && card.current.matches(':hover'))) setFlipped(false);
  }
  function read() {
    openTest(item, onOpenCase);
    settle();
  }

  return el('li', {
    className: 'test-card', 'data-flipped': flipped || undefined, ref: card, onClick: click, onKeyDown: keydown,
    onPointerDown: event => { pointer.current = event.pointerType; },
    onPointerEnter: event => {
      if (event.pointerType !== 'mouse') return;
      pointer.current = 'mouse';
      setFlipped(true);
    },
    onPointerLeave: event => { if (event.pointerType === 'mouse' && !popup()) setFlipped(false); },
    onFocusOut: event => { if (event.relatedTarget && !card.current.contains(event.relatedTarget) && !popup()) setFlipped(false); }
  },
    el('button', { type: 'button', className: 'test-side test-front', inert: flipped },
      el('span', { className: 'test-name' }, item.ask),
      el(Drawing, { id: item.id }),
      el('strong', null, item.answer),
      el('small', null, item.test + ' Test · ' + item.result)),
    el('button', { type: 'button', className: 'test-side test-back', 'aria-haspopup': 'dialog', inert: !flipped },
      el('span', { className: 'test-name' }, item.answer),
      el('span', { className: 'test-lead' }, el('strong', null, item.lead), ' ', item.story),
      el('span', { className: 'test-pair' },
        el('span', null, el('small', null, 'What I Pair It With'), ' ', el('strong', null, item.pair)),
        el(Icon, { name: 'arrow-right' })))
  );
}

export function Tests({ onOpenCase }) {
  return [
    el('button', { key: 'guides', type: 'button', className: 'tests-help', 'aria-haspopup': 'dialog', onClick: openGuides },
      'New to These Tests? See How They Work', el(Icon, { name: 'arrow-right' })),
    el('ul', { key: 'tests', className: 'tests' }, tests.map((item, index) => el(TestCard, { key: item.id, item, onOpenCase, peek: !index })))
  ];
}

export function Reflections() {
  return el('ul', { className: 'notes' }, posts.map(post => el('li', { key: post.href },
    el('div', { className: 'note-top' }, el(Icon, { name: post.icon }), el('time', null, post.date)),
    el('h3', null, post.title),
    el('p', null, post.question),
    el('p', { className: 'takeaway' }, el('b', null, 'My Takeaway'), post.takeaway),
    el('a', { href: post.href, 'aria-label': 'Read the post: ' + post.title }, 'Read the Post ', el(Icon, { name: 'arrow-right' })))));
}
