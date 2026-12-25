import {
  React, ReactDOM,
  Carousel, Tabs,
  renderAchievement, Background, Interests
} from './index-Ig3D2LWM.js?v=33';
import { createGraphics } from './graphics.js';
import { projects, openCase } from './case-studies.js';
import { profiles, roles, skills, creativeWork, leadership } from './portfolio-content.js';

const { createElement: el, Fragment, useState, useEffect } = React;
const { StepPath, TimeSaved, Traits, Scene } = createGraphics(React);
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const caseId = params.get('case');
// Each case study tab says what changed first, then backs it up.
const projectTabs = {
  'billing-portal': { name: 'Billing portal', icon: 'click', title: 'Billing made easier', proof: '30–50% fewer clicks' },
  mobile: { name: 'Mobile app', icon: 'phone', title: 'Refreshed mobile app', proof: 'About 30,000 users' },
  legal: { name: 'Automation', icon: 'stopwatch', title: 'Hours saved weekly', proof: '4.75 hrs per person' },
  monitoring: { name: 'Dashboard', icon: 'computer', title: 'Problems in one view', proof: 'Built in about 2 weeks' },
  forms: { name: 'Online forms', icon: 'checklist', title: 'No more PDF forms', proof: 'Moved online for a utility' }
};

function Rows({ items }) {
  return el('ul', { className: 'rows' }, items.map(item => {
    const project = projects.find(({ id }) => id === item.projectId);
    return el('li', { key: item.id, id: item.id },
      el('div', null, el('h3', null, item.title), el('small', null, item.org)),
      el('p', null, item.summary),
      project && el('button', {
        type: 'button', className: 'row-link', 'aria-haspopup': 'dialog',
        'aria-label': item.link, onClick: () => openCase(project)
      }, 'Case study'),
      item.href && el('a', { className: 'row-link', href: item.href, 'aria-label': item.link }, 'Details')
    );
  }));
}

function Heading({ level = 'h2', id, intro, children }) {
  return el('div', { className: 'section-heading' }, el(level, { id }, children), intro && el('p', null, intro));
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
      }, 'Read case study')
    ),
    el(Scene, { type: project.art })
  );
}

// Three strengths side by side, each with the results behind it.
function Contributions() {
  const focus = params.get('focus');
  const example = Number(params.get('example')) - 1;

  return el('section', { className: 'wrap resume-section', id: 'profile', 'aria-labelledby': 'profile-title' },
    el('div', { className: 'cutout-row' },
      el(Heading, { id: 'profile-title', intro: 'I can help from the first question to the finished fix.' }, 'Where I can contribute'),
      el('img', { className: 'cutout', src: './sky-florence-laptop.webp', width: 960, height: 524, alt: 'Sky working on an earlier version of this website', loading: 'lazy' })),
    el('div', { className: 'strengths shelf' }, profiles.map(profile =>
      el('article', { className: 'strength', id: 'strength-' + profile.id, key: profile.id },
        el(Scene, { type: profile.scene }),
        el('header', null,
          el('p', null, profile.label),
          el('h3', null, profile.title),
          el('p', null, profile.description)),
        el('ul', null, profile.evidence.map(({ value, text, projectId }, index) => {
          const project = projects.find(({ id }) => id === projectId);
          const proof = [el('strong', { key: 'value' }, value), ' ', el('span', { key: 'text' }, text)];
          return el('li', { key: value, 'data-found': (profile.id === focus && index === example) || undefined },
            project ? el('button', { type: 'button', 'aria-haspopup': 'dialog', onClick: () => openCase(project) },
              ...proof, el('svg', { className: 'icon', 'aria-hidden': 'true' }, el('use', { href: './icons.svg#arrow-right' })))
              : el('div', null, ...proof));
        })))))
  );
}

function Work() {
  const [selected, select] = useState(() => Math.max(0, projects.findIndex(p => p.id === caseId)));

  useEffect(() => {
    const project = projects.find(item => item.id === caseId);
    if (project) {
      const url = new URL(location.href);
      url.searchParams.delete('case');
      history.replaceState(history.state, '', url);
      openCase(project);
    }
  }, []);

  return el(Fragment, null,
    el('section', { className: 'wrap work', id: 'work', 'aria-labelledby': 'work-title' },
      el(Heading, { level: 'h1', id: 'work-title', intro: 'Five real problems, and what got better.' }, 'Case studies'),
      el(Carousel, {
        items: projects, active: selected, onSelect: select,
        label: 'Case studies', getLabel: project => projectTabs[project.id].name,
        getTab: project => projectTabs[project.id],
        className: 'case-carousel'
      }, project => el(Project, { project }))
    ),
    el(Contributions)
  );
}

function Role({ role }) {
  return el('article', { className: 'experience-card role-card' },
    el('header', null,
      el('h2', null, role.role, ' ', el('small', null, role.company)),
      el('p', { className: 'role-summary' }, role.summary)),
    role.id === 'county-of-simcoe' && el(TimeSaved),
    role.progression && el(StepPath, { items: role.progression, id: 'career', 'aria-label': 'London Hydro role progression' }),
    role.steps && el(StepPath, { items: role.steps }),
    el('section', { className: 'results' },
      el('h3', null, 'Responsibilities and results'),
      el('ul', null, role.results.map(({ value, label, title, detail }) =>
        el('li', { key: title },
          el('p', { className: 'result-value' }, el('strong', null, value), ' ', label),
          el('div', null, el('h4', null, title), el('p', null, renderAchievement(detail)))))))
  );
}

// The tools are visible without opening anything; each row expands to the proof.
function Skills() {
  return el('section', { className: 'wrap resume-section', id: 'skills', 'aria-labelledby': 'skills-title' },
    el(Heading, { id: 'skills-title' }, 'Skills and tools'),
    el('div', { className: 'skill-rows' }, skills.map(skill =>
      el('details', { key: skill.id, id: 'skill-panel-' + skill.id, name: 'skills', className: 'disclosure' },
        el('summary', null,
          el('h3', null, skill.title),
          el('span', null, skill.methods.join(' · '))),
        el('div', { className: 'disclosure-body' },
          el('p', null, skill.story),
          el('p', null, skill.practice)))))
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
      el(Heading, { level: 'h1', id: 'about-title' }, 'About me'),
      el('div', { className: 'about-story' },
        el('div', { className: 'story-copy' },
          el('h2', null, 'I notice the little things that make work harder.'),
          el('p', null, 'On Honda’s assembly line, moving a part a little closer saved effort every time someone reached for it. That stuck with me.'),
          el('p', null, 'I still look for those small fixes, and I like working with the people who’ll use them.')
        ),
        el('div', { className: 'about-portrait' },
          el('img', { className: 'cutout', src: './sky-florence-about.webp?v=2', width: 900, height: 908, alt: 'Sky Florence' }))
      )
    ),
    el('section', { 'aria-labelledby': 'background-title' },
      el('div', { className: 'wrap' }, el(Heading, { id: 'background-title' }, 'Education and background')),
      el(Background, {
        creative: el(Rows, { items: creativeWork }),
        leadership: el(Rows, { items: leadership })
      })),
    el('section', { className: 'wrap', id: 'brain', 'aria-labelledby': 'brain-title' },
      el('div', { className: 'cutout-row' },
        el(Heading, { id: 'brain-title' }, 'How my brain works'),
        el('img', { className: 'cutout', src: './sky-florence-thinking.webp', width: 960, height: 547, alt: 'Sky thinking something over at his laptop', loading: 'lazy' })),
      el('div', { className: 'process' }, el(Traits, { items: traits }))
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

ReactDOM.createRoot(document.getElementById('root')).render(el(DetailPage));
