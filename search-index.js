import { projects, stories } from './case-studies.js?v=13';
import { skills, roles, profiles, interests, creativeWork, leadership, shsm } from './portfolio-content.js?v=16';

const sections = [
  ['Work', './work.html', 'case studies', 'case study', 'projects', 'selected work', 'portfolio'],
  ['Experience', './experience.html', 'work experience', 'employment', 'career', 'experience skills', 'experience and skills'],
  ['How My Skills Fit Together', './#shape', 'skills in words', 'what i bring', 'expertise'],
  ['Skills and Tools', './experience.html#skills', 'skills', 'tools', 'skills tools'],
  ['Interview Me', './#ask', 'interview questions', 'questions'],
  ['Education', './about.html#education', 'school', 'schools', 'schooling', 'academic background'],
  ['Where I Can Contribute', './work.html#profile', 'contributions', 'profile'],
  ['About Me', './about.html', 'about'],
  ['How I Work', './#approach', 'approach'],
  ['What I’m Like to Work With', './about.html#tests', 'what my tests said', 'personality', 'personality test', 'personality tests', 'disc', 'enneagram', 'big five', 'enfp'],
  ['Weekend Reflection', './about.html#reflection', 'reflections', 'posts', 'linkedin posts'],
  ['Creative Work', './about.html#creative'],
  ['Leadership', './about.html#leadership'],
  ['Outside of Work', './about.html#interests', 'interests', 'hobbies'],
  ['Contact', './#contact', 'connect', 'linkedin', 'let s connect'],
  ['Resume', './sky-florence-resume-BXrjxTmg.pdf', 'cv']
];

function normalize(text) {
  return text.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '')
    .replace(/(\d),(?=\d{3}\b)/g, '$1')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function sectionFor(query) {
  const name = normalize(query);
  const match = sections.find(([label, , ...aliases]) =>
    [label.toLowerCase(), ...aliases].includes(name));
  return match && { title: match[0], href: match[1] };
}

// Normalize vocabulary used by different employers. Compare whole words so
// "intern" never matches "internal", and "UI" cannot match "build".
function words(text) {
  const normalized = normalize(text)
    .replace(/\b(?:user interface|user experience|ui ux|ux ui|uiux|uxui|ui|ux)(?: design)?\b/g, 'ux')
    .replace(/\b(?:photos?|photographers?)\b/g, 'photography')
    .replace(/\b(?:co ?ops?|cooperative education|internships?|interns?|placements?)\b/g, 'intern')
    .replace(/\b(?:business systems? analysts?|bsa)\b/g, 'business systems analyst')
    .replace(/\b(?:quality assurance|qa)\b/g, 'qa')
    .replace(/\b(?:user acceptance testing|uat)\b/g, 'uat')
    .replace(/\b(?:front end|frontend)\b/g, 'frontend')
    .replace(/\b(?:full stack|fullstack)\b/g, 'fullstack')
    .replace(/\b(?:hrs?|hours?)\b/g, 'hours')
    .replace(/\b(?:jobs|apis|apps)\b/g, word => word.slice(0, -1))
    .replace(/\b(?:prototypes?|prototyping)\b/g, 'prototype')
    .replace(/\b(?:wireframes?|wireframing)\b/g, 'wireframe')
    .replace(/\b(?:designers?|designing|designed|designs)\b/g, 'design')
    .replace(/\b(?:tests?|testing|tested)\b/g, 'testing')
    .replace(/\b(?:developers?|developing|developed)\b/g, 'development')
    .replace(/\bcase stud(?:y|ies)\b/g, 'project');
  return normalized.split(' ').filter(Boolean).map(word =>
    word.length > 4 && !/(ss|is|ics|ous)$/.test(word) ? word.replace(/s$/, '') : word);
}

const passages = story =>
  [story.situation, story.task, ...story.action, story.result, story.skills.join(' · ')];

const catalog = [];
function add(group, title, href, summary, keywords = '', passages = [], featuredFor = '') {
  const headline = new Set(words(title));
  const tags = new Set(words(keywords));
  const featured = new Set(words(featuredFor));
  // A long responsibility may describe several different projects. Only show
  // the sentence that best explains why the entry matched.
  const snippets = [summary, ...passages]
    .flatMap(text => text.length > 165 ? text.split(/(?<=[.!?])\s+/) : text)
    .map(text => ({ text, terms: new Set(words(text)) }));
  catalog.push({ group, title, href, headline, tags, snippets, featured });
}

const skillTags = {
  analysis: 'business analyst discovery process mapping process improvement lean requirements gathering onboarding business rules UX',
  analytics: 'GA4 product analytics data usage analysis service status UX',
  delivery: 'leading leadership product delivery stakeholder management agile scrum backlog vendors release notes UAT',
  testing: 'QA support regression testing troubleshooting test scripts forms specifications codex',
  design: 'UI/UX usability product design wireframes mobile user flows journey mapping interface app store banners posters',
  development: 'frontend backend fullstack javascript database programming dashboard automation'
};
for (const skill of skills) {
  add('Skills', skill.title, './experience.html#skill-panel-' + skill.id,
    skill.story, skillTags[skill.id], [skill.methods.join(' · '), skill.result]);
}

// Prefer concrete outcomes for the topics they demonstrate. Equally strong
// matches keep the same order as the cards on the Work page.
const projectTopics = {
  'billing-portal': 'UI/UX portal redesign design self service usability data analytics firebase business analysis workflows payment wireframes prototypes',
  mobile: 'UI/UX mobile app design redesign marketing campaign launch',
  legal: 'automation savings hours legal development web efficiency workflow',
  monitoring: 'React dashboard monitoring operational reporting web development UI/UX live production support service status automated testing',
  'stepping-up': 'leading leadership project team people management director',
  'platform-pitch': 'pitch sales presenting executive leadership demos SaaS',
  scope: 'scope contract client decision leading',
  forms: 'forms PDF stakeholder management requirements QA product delivery UAT'
};
for (const project of projects) {
  // Combine project evidence with its case study to avoid duplicate hits.
  const evidence = profiles.flatMap(profile => profile.evidence)
    .filter(item => item.projectId === project.id);
  add('Work', project.name, './work.html?case=' + project.id,
    project.org + ' · ' + project.metrics.join(' · '), project.category,
    [project.summary, ...passages(project), ...evidence.map(e => e.value + ' ' + e.text)],
    projectTopics[project.id]);
}

for (const profile of profiles) {
  const link = './work.html?focus=' + profile.id;
  add('Work', profile.title, link + '#profile', profile.description, profile.label);
}
const highlights = profiles.flatMap(profile => profile.evidence);
for (const story of stories) {
  const highlight = highlights.find(item => item.projectId === story.id);
  add('Work', story.name, './work.html?case=' + story.id,
    highlight ? highlight.value + ' ' + highlight.text : story.result,
    story.category + (story.id === 'forms' ? ' UX' : ''), passages(story), projectTopics[story.id]);
}

const roleTags = {
  'london-hydro': 'UI/UX business analysis product delivery',
  freelance: 'UI/UX frontend fullstack',
  'honda-canada': 'manufacturing industrial process improvement Kaizen lean ergonomics quality',
  'county-of-simcoe': 'web development UI/UX'
};
for (const role of roles) {
  const moments = (role.moments ?? []).map(({ value, text }) => value + ' · ' + text);
  const results = role.results.map(({ value, label, title, detail }) => {
    const text = Array.isArray(detail) ? detail.map(part => part.text ?? part).join('') : detail;
    return title + ' · ' + value + ' ' + label + ' · ' + text;
  });
  add('Experience', role.company + ' · ' + role.role,
    './experience.html#roles-panel-' + role.id, role.dates + ' · ' + role.summary,
    roleTags[role.id], [...results, ...moments]);
}
const hydro = roles.find(role => role.id === 'london-hydro');
add('Experience', 'London Hydro · Business Systems Analyst Co-op', './experience.html#career',
  hydro.progression[0].dates + ' · I started as a co-op student and progressed to Analyst II.',
  'BSA internship', hydro.progression.map(role => role.title + ' · ' + role.dates));

add('Education', 'Western University · Software Engineering', './about.html?item=western#education',
  'Capstone graded 95% · Bachelor of Engineering Science, 2021–2025.',
  'degree graduate university requirements interface design implementation testing leadership engineering student representative Delta Upsilon London Hydro',
  ['My capstone, What The Puck, is an AI system that predicts hockey players’ next-game performance.'], 'engineering degree university software capstone');
add('Education', 'Certified Lean Six Sigma Green Belt', './about.html?item=lean#education',
  'Awarded December 2026 by Six Sigma Academy Amsterdam (SSAA).',
  'certification certificate certified course training DMAIC process improvement root cause statistical process control SPC');
add('Education', 'Lakehead University & Georgian College', './about.html?item=lakehead#education',
  'Dean’s List with an average above 90% · Computer Programming & Computer Science in Barrie.',
  'honours bsc programmer diploma pathway debugging troubleshooting problem solving', [], 'computer science programming college');
add('Education', shsm.title, './about.html?item=shsm#education',
  shsm.award + ' · ' + shsm.focus,
  'high school certification Ontario diploma award scholarship honour roll Ontario Scholar', [], 'photography graphic digital media arts culture certification');

const backgroundTags = {
  'alumni-board': 'mentorship board planning renovations construction',
  'delta-upsilon': 'volunteer volunteering elected fraternity events',
  'portal-design': 'UI/UX',
  'app-launch': 'campaign marketing UI/UX',
  'client-websites': 'UI/UX web design development frontend',
  photography: 'marketing',
  'bear-creek': 'co-op internship Adobe tools construction site final project CD covers racecar livery uniforms',
  'delivery-leadership': 'stakeholder management leadership cross-functional delivery stepped up to lead a client project trained junior analysts'
};
for (const item of creativeWork) {
  add('Creative Work', item.org + ' · ' + item.title, item.href || './about.html?item=' + item.id + '#creative',
    item.summary, backgroundTags[item.id], [], item.id === 'photo-credential' ? 'photography digital media' : '');
}
for (const item of leadership) {
  add('Leadership', item.org + ' · ' + item.title, './about.html?item=' + item.id + '#leadership',
    item.summary, backgroundTags[item.id]);
}
for (const topic of interests) {
  add('Interests', topic.title, './about.html#interest-panel-' + topic.id,
    topic.description, topic.label, topic.photos.map(photo => photo.alt));
}
add('About', 'How I Work', './#approach',
  'I start with stakeholders and user data, walk people through a Figma prototype early and stay through testing and release.',
  'feedback demos process root cause QA UAT testers triage bugs defects');
add('About', 'How My Brain Works', './about.html#brain',
  'Montessori schooling wired my brain to look for a better way, and Honda’s assembly line showed me how much a little change can save.',
  'problem solving root cause');
add('About', 'What I’m Like to Work With', './about.html#tests',
  'Six personality and values tests, each next to a real moment from work.',
  'personality big five disc enneagram 16 types enfp character strengths core values');
add('About', 'Weekend Reflection', './about.html#reflection',
  'My LinkedIn posts on careers, education and AI.',
  'linkedin posts ai career');

function hasTerm(set, term) {
  if (set.has(term)) return true;
  if (term.length < 4 || term === 'intern' || term === 'design') return false;
  for (const candidate of set) if (candidate.startsWith(term)) return true;
  return false;
}

const ignored = new Set(['a', 'and', 'an', 'at', 'for', 'in', 'of', 'on', 'the', 'my', 'with', 'to']);
const summerRoles = new Set(['./experience.html#roles-panel-honda-canada', './experience.html#roles-panel-county-of-simcoe']);
const scopes = new Map([
  ['skill', ['Skills']], ['project', ['Work']],
  ['work', ['Work', 'Creative Work']], ['experience', ['Experience']],
  ['role', ['Experience']], ['job', ['Experience']], ['education', ['Education']]
]);

export function findMatches(query) {
  const requested = [...new Set(words(query).filter(word => !ignored.has(word)))];
  if (!requested.length) return [];
  const groups = new Set(requested.flatMap(term => scopes.get(term) || []));
  const terms = requested.filter(word => !scopes.has(word));
  const internships = terms.includes('intern');
  // The design co-op is documented under Creative work, but it is also a role.
  if (internships && groups.has('Experience')) groups.add('Creative Work');
  const hits = [];
  for (const item of catalog) {
    if (groups.size && !groups.has(item.group)) continue;
    const related = internships && summerRoles.has(item.href);
    const counts = item.snippets.map(() => 0);
    let score = 0;
    const matched = terms.every(term => {
      if (related && term === 'intern') return true;
      item.snippets.forEach((part, index) => {
        if (hasTerm(part.terms, term)) counts[index]++;
      });
      if (item.featured.has(term)) score += 15;
      else if (hasTerm(item.headline, term)) score += 10;
      else if (hasTerm(item.tags, term)) score += 6;
      else if (item.snippets.some(part => hasTerm(part.terms, term))) score += 3;
      else return false;
      return true;
    });
    if (!matched) continue;
    // For a featured topic, lead with the result instead of an incidental
    // keyword match in a list of tools or deliverables.
    const showOutcome = terms.every(term => item.featured.has(term) || item.headline.has(term));
    const snippet = item.snippets[showOutcome ? 0 : counts.indexOf(Math.max(...counts))].text;
    const group = related ? 'Summer Roles' : internships ? 'Co-ops' : item.group;
    hits.push({ title: item.title, href: item.href, group, snippet, score: related ? -1 : score });
  }
  // A credential may be linked from both Education and Creative work.
  // Keep the strongest match for each destination after applying any scope.
  const seen = new Set();
  return hits.sort((a, b) => b.score - a.score).filter(hit => {
    if (seen.has(hit.href)) return false;
    seen.add(hit.href);
    return true;
  });
}
