import { arrive, roll } from './polish.js?v=3';
import { createElement as el, Fragment, render, useRef, useState, useEffect } from './preact.js';
import { Icon, Tabs, Background, Interests, openSchool, linkTo } from './components.js?v=16';
import { Carousel } from './feature-carousel.js?v=16';
import { StepPath, TimeSaved, Traits, Scene } from './graphics.js?v=18';
import { projects, stories, openCase, openStudy, searchLink } from './case-studies.js?v=14';
import { Tests, Reflections } from './reflection.js?v=17';
import { profiles, roles, skills, creativeWork, leadership } from './portfolio-content.js?v=16';

const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const caseId = params.get('case');
const findCase = id => [...projects, ...stories].find(item => item.id === id);
// Each case study tab says what changed first, then backs it up.
const projectTabs = {
  'stepping-up': { name: 'Stepping Up', icon: 'flag', title: 'Stepped Up to Lead', proof: 'Led It Through Launch' },
  'platform-pitch': { name: 'Portal Pitch', icon: 'present', title: 'Won the Room', proof: 'Both Utilities Signed On' },
  scope: { name: 'Scope Decision', icon: 'scope', title: 'Made the Call', proof: 'What’s In, What’s Not' },
  'billing-portal': { name: 'Billing Portal', icon: 'cursor', title: 'Billing Made Easier', proof: '30-50% Fewer Clicks' },
  mobile: { name: 'Mobile App', icon: 'phone', title: 'Refreshed Mobile App', proof: 'About 30,000 Users' },
  legal: { name: 'Automation', icon: 'stopwatch', title: 'Hours Saved Weekly', proof: '4.75 Hrs per Person' }
};

// Creative work and leadership, laid out like the skills. A click anywhere on a tile opens its story.
function Tiles({ items }) {
  function open({ projectId, school, study, icon, org, title }, index) {
    if (school) openSchool(school);
    else if (projectId) openCase(findCase(projectId));
    else openStudy({ context: org, title, icon, tone: ['blue', 'teal', 'purple'][index % 3], ...study, link: linkTo(study.story) });
  }
  return el('ul', { className: 'skill-grid tiles' }, items.map((item, index) =>
    el('li', { key: item.id, id: item.id, className: 'skill' },
      el('span', { className: 'skill-icon' }, el(Icon, { name: item.icon })),
      el('div', null,
        el('h3', null, item.title, ' ', el('small', null, item.org)),
        el('p', null, item.summary),
        el('button', {
          type: 'button', className: 'case-link', 'aria-haspopup': 'dialog', 'aria-label': 'Read the story: ' + item.title,
          onClick: () => open(item, index)
        }, 'Read the Story ', el(Icon, { name: 'arrow-right' }))))));
}

function Heading({ level = 'h2', id, intro, children }) {
  return el('div', { className: 'section-heading' }, el(level, { id }, children), [].concat(intro || []).map(text => el('p', { key: text }, text)));
}

function Project({ project }) {
  function read(event) {
    event.currentTarget.querySelector('button').focus({ preventScroll: true });
    openCase(project);
  }

  return el('article', { className: 'project project-feature', 'data-project': project.id, onClick: read },
    el('div', { className: 'project-copy' },
      el('p', { className: 'project-lead' },
        el('strong', null, project.lead.value), ' ', el('span', null, project.lead.label)),
      el('h3', null, project.name),
      el('p', null, project.summary),
      el('p', { className: 'eyebrow' }, project.org),
      el('button', {
        type: 'button', className: 'button glass case-card-trigger',
        'aria-haspopup': 'dialog', 'aria-label': 'Read case study: ' + project.name
      }, 'Read Case Study')
    ),
    el(Scene, { type: project.art })
  );
}

// Three strengths, each with the stories the slides above have not told yet.
function Contributions() {
  return el('section', { className: 'wrap resume-section', id: 'profile', 'aria-labelledby': 'profile-title' },
    el('div', { className: 'cutout-row' },
      el(Heading, { id: 'profile-title', intro: 'Seven more stories, from the first question to the finished fix.' }, 'Where I Can Contribute'),
      el('img', { className: 'cutout', src: './sky-florence-laptop.webp', width: 960, height: 524, alt: 'Sky working on an earlier version of this website', loading: 'lazy' })),
    el('div', { className: 'strengths' }, profiles.map(profile =>
      el('article', { className: 'strength', id: 'strength-' + profile.id, key: profile.id },
        el(Scene, { type: profile.scene }),
        el('div', null,
          el('p', null, profile.label),
          el('h3', null, profile.title),
          el('p', null, profile.description),
          el('ul', null, profile.evidence.filter(item => !projects.some(project => project.id === item.projectId)).map(({ value, text, projectId }) =>
            el('li', { key: value },
              el('button', { type: 'button', 'aria-haspopup': 'dialog', onClick: () => openCase(findCase(projectId)) },
                el('strong', null, value), ' ', el('span', null, text),
                el(Icon, { name: 'arrow-right' }))))))))));
}

function Work() {
  const [selected, select] = useState(() => Math.max(0, projects.findIndex(p => p.id === caseId)));
  const shown = useRef(selected);

  // The chosen slide's number rolls again. Going round the end shows a copy first, so both roll together.
  useEffect(() => {
    if (shown.current === selected) return;
    shown.current = selected;
    document.querySelectorAll(`[data-project="${projects[selected].id}"] .project-lead strong`).forEach(roll);
  }, [selected]);

  useEffect(() => {
    const project = findCase(caseId);
    if (project) {
      const url = new URL(location.href);
      url.searchParams.delete('case');
      history.replaceState(history.state, '', url);
      openCase(project);
    }
  }, []);

  return el(Fragment, null,
    el('section', { className: 'wrap work', id: 'work', 'aria-labelledby': 'work-title' },
      el(Heading, { level: 'h1', id: 'work-title', intro: 'Told with the STAR method: the situation, my task, the action I took and the result.' }, 'Case Studies'),
      el(Carousel, {
        items: projects, active: selected, onSelect: select,
        label: 'Case Studies', getLabel: project => projectTabs[project.id].name,
        getTab: project => projectTabs[project.id],
        className: 'case-carousel'
      }, project => el(Project, { project }))
    ),
    el(Contributions)
  );
}

// Opens the story behind a result without leaving the page.
const CaseButton = ({ id, children }) =>
  el('button', { type: 'button', className: 'case-link', 'aria-haspopup': 'dialog', onClick: () => openCase(findCase(id)) }, children);

const Detail = ({ text }) => [].concat(text).map(part =>
  part.projectId ? el(CaseButton, { key: part.text, id: part.projectId }, part.text)
    : part.href ? el('a', { key: part.text, href: part.href }, part.text) : part);

// The times I led, as cards that open the full story.
function Moments({ items }) {
  return el('section', { className: 'moments' },
    el('h3', null, 'Where I Took the Lead'),
    el('div', { className: 'results-grid shelf' }, items.map(({ icon, value, text, title, projectId }) =>
      el('button', { type: 'button', className: 'result', key: projectId, 'aria-haspopup': 'dialog', onClick: () => openCase(findCase(projectId)) },
        el('svg', { className: 'result-art', 'aria-hidden': 'true' }, el('use', { href: './icons.svg#' + icon })),
        el('strong', null, value),
        el('span', { className: 'result-text' }, text),
        el('span', { className: 'result-title' }, title, ' ', el(Icon, { name: 'arrow-right' })))))
  );
}

// A long list starts as headlines, and each one opens to the detail. Opening one never closes
// another, so nothing moves out from under the pointer.
const ResultPicker = ({ items }) => el('ul', { className: 'result-picker' }, items.map(({ value, label, title, detail, projectId }, index) =>
  el('li', { key: title },
    el('details', { open: !index, className: 'disclosure' },
      el('summary', null,
        el('span', { className: 'result-value' }, el('strong', null, value), ' ', label),
        el('b', null, title)),
      el('div', { className: 'disclosure-body' },
        el('p', null, el(Detail, { text: detail })),
        projectId && el(CaseButton, { id: projectId }, 'Read the Story ', el(Icon, { name: 'arrow-right' })))))));

function Role({ role }) {
  return el('article', { className: 'experience-card role-card' },
    el('header', null,
      el('h2', null, role.role, ' ', el('small', null, role.company)),
      el('p', { className: 'role-summary' }, role.summary)),
    role.id === 'county-of-simcoe' && el(TimeSaved),
    role.moments && el(Moments, { items: role.moments }),
    role.progression && el(StepPath, { items: role.progression, id: 'career', 'aria-label': 'London Hydro role progression' }),
    role.steps && el(StepPath, { items: role.steps }),
    el('section', { className: 'results' },
      el('h3', null, 'Responsibilities and Results'),
      role.results.length > 5 ? el(ResultPicker, { items: role.results }) : el('ul', null, role.results.map(({ value, label, title, detail, projectId }) =>
        el('li', { key: title },
          el('p', { className: 'result-value' }, el('strong', null, value), ' ', label),
          el('div', null,
            el('h4', null, projectId ? el(CaseButton, { id: projectId }, title, el(Icon, { name: 'arrow-right' })) : title),
            el('p', null, el(Detail, { text: detail })))))))
  );
}

// The tools are visible without opening anything; each skill expands to the proof. As above, opening
// one leaves the others alone.
function Skills() {
  return el('section', { className: 'wrap resume-section', id: 'skills', 'aria-labelledby': 'skills-title' },
    el(Heading, { id: 'skills-title', intro: 'Open a skill for a quick story, or pick a tag to see where I’ve used it.' }, 'Skills and Tools'),
    el('div', { className: 'skill-grid' }, skills.map(skill =>
      el('article', { key: skill.id, className: 'skill' },
        el('details', { id: 'skill-panel-' + skill.id, className: 'disclosure' },
          el('summary', null,
            el('span', { className: 'skill-icon' }, el(Icon, { name: skill.icon })),
            el('h3', null, skill.title, ' ', el('small', null, skill.lead))),
          el('div', { className: 'disclosure-body' },
            el('p', null, skill.story),
            el('p', { className: 'skill-result' }, skill.result))),
        el('p', { className: 'tags' }, skill.methods.map(method =>
          el('a', { key: method, className: 'tag', href: searchLink(method), title: 'Find related work' }, method))))))
  );
}

function Experience() {
  return el(Fragment, null,
    el('section', { className: 'wrap resume-section', id: 'experience', 'aria-labelledby': 'experience-title' },
      el('div', { className: 'title-row' },
        el(Heading, { level: 'h1', id: 'experience-title' }, 'Experience'),
        el('a', { className: 'more', href: '#skills' }, 'Skills and Tools ', el(Icon, { name: 'arrow-down' }))),
      el(Tabs, {
        id: 'roles', label: 'Choose an employer', items: roles, className: 'role-browser',
        renderTab: role => el(Fragment, null, el(Icon, { name: role.icon }), el('strong', null, role.company), el('span', null, role.dates))
      }, role => el(Role, { role }))
    ),
    el(Skills)
  );
}

// About is the person behind the work, so it carries no headline numbers.
const traits = [
  { title: 'Still Playing with LEGO', icons: ['blocks', 'computer', 'code'],
    text: 'The sets just got bigger. Now I build PCs, and tools that make someone’s workday easier.' },
  { title: 'Fit Is Everything', icons: ['shirt', 'watch', 'ux'],
    text: 'Fashion got me into design. An outfit and a screen both have to look good and work for the person using them.' },
  { title: 'Better in a Crowd', icons: ['baseball', 'bubble', 'people'],
    text: 'I love a live game with friends. On a project, I’d rather ask the room than guess.' }
];

function About() {
  return el(Fragment, null,
    el('section', { className: 'wrap about', id: 'about', 'aria-labelledby': 'about-title' },
      el(Heading, { level: 'h1', id: 'about-title' }, 'About Me'),
      el('div', { className: 'about-story' },
        el('div', { className: 'story-copy' },
          el('h2', null, 'I was asked to fix a slow upload. I\u00a0fixed the whole workflow.'),
          el('p', null, 'At my first internship, a lawyer told me one cloud task was eating an hour of her day. My ticket only asked me to fix the lag. I found the real cause, reworked the process and built an app that gave her and her department that time back.'),
          el('p', null, 'That’s the kind of person I am. I jump into a problem, look for the root cause and talk it through with the people dealing with it. Then I fix it.')
        ),
        el('div', { className: 'about-portrait' },
          el('img', { className: 'cutout', src: './sky-florence-about.webp?v=3', width: 900, height: 908, alt: 'Sky Florence' }))
      )
    ),
    el('section', { className: 'wrap', id: 'tests', 'aria-labelledby': 'tests-title' },
      el(Heading, {
        id: 'tests-title',
        intro: 'I took six well-known personality tests, the kind some workplaces use to see how people work together. They’re a snapshot, not a label, so every result comes with a true story from work. Flip a card to see it, then open it for the rest.'
      }, 'What I’m Like to Work With'),
      el(Tests, { onOpenCase: id => openCase(findCase(id)) })
    ),
    el(Interests),
    el('section', { className: 'wrap', id: 'brain', 'aria-labelledby': 'brain-title' },
      el('div', { className: 'cutout-row' },
        el(Heading, {
          id: 'brain-title',
          intro: 'Montessori schooling wired my brain to look for a better way to do things, even as a child. Working repetitive tasks on Honda’s assembly line, I noticed how a little change, like moving a part or tool closer, kills inefficiency and saves effort over time. That’s Lean thinking, and it comes naturally to me.'
        }, 'How My Brain Works'),
        el('img', { className: 'cutout', src: './sky-florence-thinking.webp', width: 960, height: 547, alt: 'Sky thinking something over at his laptop', loading: 'lazy' })),
      el('div', { className: 'process' }, el(Traits, { items: traits }))
    ),
    el('section', { className: 'wrap reflections', id: 'reflection', 'aria-labelledby': 'reflection-title' },
      el(Heading, { id: 'reflection-title', intro: 'Things I’ve been thinking about, from my LinkedIn.' }, 'Weekend Reflection'),
      el(Reflections)
    ),
    el('section', { 'aria-labelledby': 'background-title' },
      el('div', { className: 'wrap' }, el(Heading, { id: 'background-title' }, 'Education and Background')),
      el(Background, {
        creative: el(Tiles, { items: creativeWork }),
        leadership: el(Tiles, { items: leadership })
      }))
  );
}

const pages = { work: Work, experience: Experience, about: About };

function DetailPage() {
  useEffect(() => {
    // Restore old fragment links after their target has been mounted.
    const anchor = location.hash.slice(1);
    if (!anchor || anchor === page || ['education', 'creative', 'leadership'].includes(anchor)) return;
    // Search results can point at one of the three strengths.
    const target = document.getElementById(anchor === 'profile' && params.has('focus') ? 'strength-' + params.get('focus') : anchor);
    if (!target || target.closest('[inert]')) return;
    if (target.matches('details')) target.open = true;
    target.scrollIntoView({ behavior: 'instant', block: anchor === 'career' ? 'center' : 'start' });
  }, []);

  return el('div', { className: 'portfolio-site' },
    el('main', { id: 'main' }, el(pages[page])));
}

// With a #link, wait until the browser has looked for its target, or it would outline the whole panel.
const start = () => {
  render(el(DetailPage), document.getElementById('root'));
  arrive();
};
if (location.hash) setTimeout(start);
else start();
