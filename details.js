import { createElement as el, Fragment, render, useState, useEffect } from './preact.js';
import { Icon, Tabs, Background, Interests } from './components.js?v=3';
import { Carousel } from './feature-carousel.js?v=13';
import { StepPath, TimeSaved, Traits, Scene, SkillShape } from './graphics.js?v=5';
import { projects, stories, openCase, searchLink } from './case-studies.js?v=4';
import { Tests, Reflections } from './reflection.js?v=2';
import { profiles, roles, skills, shape, creativeWork, leadership } from './portfolio-content.js?v=4';

const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const caseId = params.get('case');
const findCase = id => [...projects, ...stories].find(item => item.id === id);
// Each case study tab says what changed first, then backs it up.
const projectTabs = {
  'stepping-up': { name: 'Stepping Up', icon: 'flag', title: 'Stepped Up to Lead', proof: 'Day to Day, Mid-Project' },
  'platform-pitch': { name: 'Platform Pitch', icon: 'present', title: 'Won the Room', proof: 'Both Utilities Signed On' },
  scope: { name: 'Scope Decision', icon: 'scope', title: 'Made the Call', proof: 'What’s In, What’s Not' },
  'billing-portal': { name: 'Billing Portal', icon: 'cursor', title: 'Billing Made Easier', proof: '30-50% Fewer Clicks' },
  mobile: { name: 'Mobile App', icon: 'phone', title: 'Refreshed Mobile App', proof: 'About 30,000 Users' },
  legal: { name: 'Automation', icon: 'stopwatch', title: 'Hours Saved Weekly', proof: '4.75 Hrs per Person' }
};

function Rows({ items }) {
  return el('ul', { className: 'rows' }, items.map(item => {
    const project = findCase(item.projectId);
    return el('li', { key: item.id, id: item.id },
      el('div', null, el('h3', null, item.title), el('small', null, item.org)),
      el('p', null, item.summary),
      project && el('button', {
        type: 'button', className: 'row-link', 'aria-haspopup': 'dialog',
        'aria-label': item.link, onClick: () => openCase(project)
      }, 'Case Study'),
      item.href && el('a', { className: 'row-link', href: item.href, 'aria-label': item.link }, 'Details')
    );
  }));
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

// Three strengths side by side, each with the results behind it.
function Contributions() {
  return el('section', { className: 'wrap resume-section', id: 'profile', 'aria-labelledby': 'profile-title' },
    el('div', { className: 'cutout-row' },
      el(Heading, { id: 'profile-title', intro: 'I can help from the first question to the finished fix.' }, 'Where I Can Contribute'),
      el('img', { className: 'cutout', src: './sky-florence-laptop.webp', width: 960, height: 524, alt: 'Sky working on an earlier version of this website', loading: 'lazy' })),
    el('div', { className: 'strengths shelf' }, profiles.map(profile =>
      el('article', { className: 'strength', id: 'strength-' + profile.id, key: profile.id },
        el(Scene, { type: profile.scene }),
        el('header', null,
          el('p', null, profile.label),
          el('h3', null, profile.title),
          el('p', null, profile.description)),
        el('ul', null, profile.evidence.map(({ value, text, projectId }) =>
          el('li', { key: value },
            el('button', { type: 'button', 'aria-haspopup': 'dialog', onClick: () => openCase(findCase(projectId)) },
              el('strong', null, value), ' ', el('span', null, text),
              el(Icon, { name: 'arrow-right' }))))))))
  );
}

function Work() {
  const [selected, select] = useState(() => Math.max(0, projects.findIndex(p => p.id === caseId)));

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
      el(Heading, { level: 'h1', id: 'work-title', intro: 'Where I stepped up, the calls I made and the craft behind them.' }, 'Case Studies'),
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

function Role({ role }) {
  return el('article', { className: 'experience-card role-card' },
    el('header', null,
      el('h2', null, role.role, ' ', el('small', null, role.company)),
      el('p', { className: 'role-summary' }, role.summary)),
    role.id === 'county-of-simcoe' && el(TimeSaved),
    role.progression && el(StepPath, { items: role.progression, id: 'career', 'aria-label': 'London Hydro role progression' }),
    role.steps && el(StepPath, { items: role.steps }),
    el('section', { className: 'results' },
      el('h3', null, 'Responsibilities and Results'),
      el('ul', null, role.results.map(({ value, label, title, detail, projectId }) =>
        el('li', { key: title },
          el('p', { className: 'result-value' }, el('strong', null, value), ' ', label),
          el('div', null,
            el('h4', null, projectId ? el(CaseButton, { id: projectId }, title, el(Icon, { name: 'arrow-right' })) : title),
            el('p', null, el(Detail, { text: detail })))))))
  );
}

// The tools are visible without opening anything; each skill expands to the proof.
function Skills() {
  return el('section', { className: 'wrap resume-section', id: 'skills', 'aria-labelledby': 'skills-title' },
    el(Heading, { id: 'skills-title', intro: 'Open a skill for a quick story, or pick a tag to see where I’ve used it.' }, 'Skills and Tools'),
    el('div', { className: 'skill-grid' }, skills.map(skill =>
      el('article', { key: skill.id, className: 'skill' },
        el('details', { id: 'skill-panel-' + skill.id, name: 'skills', className: 'disclosure' },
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

function Shape() {
  return el('section', { className: 'wrap resume-section', id: 'shape', 'aria-labelledby': 'shape-title' },
    el(Heading, { id: 'shape-title', intro: 'I can lead the people side and still do the technical work. Pick any skill for the story behind it.' }, 'How My Skills Fit Together'),
    el(SkillShape, { ...shape, onOpen: id => openCase(findCase(id)) })
  );
}

function Experience() {
  return el(Fragment, null,
    el('section', { className: 'wrap resume-section', id: 'experience', 'aria-labelledby': 'experience-title' },
      el(Heading, { level: 'h1', id: 'experience-title' }, 'Experience'),
      el(Tabs, {
        id: 'roles', label: 'Choose an employer', items: roles, className: 'role-browser',
        renderTab: role => el('span', null, el('strong', null, role.company), el('small', null, role.dates))
      }, role => el(Role, { role }))
    ),
    el(Shape),
    el(Skills)
  );
}

// About is the person behind the work, so it carries no headline numbers.
const traits = [
  { title: 'I build things', icons: ['blocks', 'computer', 'code'],
    text: 'It started with LEGO. Now I build PCs in my spare time and web apps at work.' },
  { title: 'I care about design', icons: ['shirt', 'watch', 'ux'],
    text: 'Clothes came first. I’m still obsessed with sneakers and watches, and at work I design in Figma.' },
  { title: 'I like being around people', icons: ['baseball', 'bubble', 'people'],
    text: 'Live games are how I bond with friends, family and coworkers. At work, my projects start with people too.' }
];

function About() {
  return el(Fragment, null,
    el('section', { className: 'wrap about', id: 'about', 'aria-labelledby': 'about-title' },
      el(Heading, { level: 'h1', id: 'about-title' }, 'About Me'),
      el('div', { className: 'about-story' },
        el('div', { className: 'story-copy' },
          el('h2', null, 'I was asked to fix a slow upload. I\u00a0fixed the whole workflow.'),
          el('p', null, 'At my first internship, a lawyer told me one cloud task was eating an hour of her day. My ticket only asked me to fix the lag. I found the real cause, reworked the process and built an app that gave her and her department that time back.'),
          el('p', null, 'That’s the kind of person I am. I jump into a problem, look for the root cause, then talk through how to fix it.')
        ),
        el('div', { className: 'about-portrait' },
          el('img', { className: 'cutout', src: './sky-florence-about.webp?v=2', width: 900, height: 908, alt: 'Sky Florence' }))
      )
    ),
    el('section', { 'aria-labelledby': 'background-title' },
      el('div', { className: 'wrap' }, el(Heading, { id: 'background-title' }, 'Education and Background')),
      el(Background, {
        creative: el(Rows, { items: creativeWork }),
        leadership: el(Rows, { items: leadership })
      })),
    el('section', { className: 'wrap', id: 'brain', 'aria-labelledby': 'brain-title' },
      el('div', { className: 'cutout-row' },
        el(Heading, {
          id: 'brain-title',
          intro: [
            'I was raised in Montessori, and I’ve been looking for better ways to do things my whole life.',
            'I’m a natural Lean thinker. On Honda’s assembly line, I saw how moving a part a little closer saves effort every time someone reaches for it.'
          ]
        }, 'How My Brain Works'),
        el('img', { className: 'cutout', src: './sky-florence-thinking.webp', width: 960, height: 547, alt: 'Sky thinking something over at his laptop', loading: 'lazy' })),
      el('div', { className: 'process' }, el(Traits, { items: traits }))
    ),
    el('section', { className: 'wrap', id: 'tests', 'aria-labelledby': 'tests-title' },
      el(Heading, {
        id: 'tests-title',
        intro: 'In December 2026 I took six personality and values tests as an experiment. They’re a snapshot, not a label. Hover over or tap a card for a real moment from work.'
      }, 'What My Tests Said'),
      el(Tests, { onOpenCase: id => openCase(findCase(id)) })
    ),
    el('section', { className: 'wrap reflections', id: 'reflection', 'aria-labelledby': 'reflection-title' },
      el(Heading, { id: 'reflection-title', intro: 'Things I’ve been thinking about, from my LinkedIn.' }, 'Weekend Reflection'),
      el(Reflections)
    ),
    el(Interests)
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

// Wait until the browser has looked for the link's #target, or it would outline the whole panel.
setTimeout(() => render(el(DetailPage), document.getElementById('root')));
