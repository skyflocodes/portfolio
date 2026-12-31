import { arrive } from './polish.js?v=3';
import { projects, stories, openCase } from './case-studies.js?v=13';

// Honour links shared before the portfolio was split into separate pages.
const destinations = {
  profile: 'work',
  experience: 'experience', skills: 'experience',
  about: 'about', education: 'about', creative: 'about',
  leadership: 'about', interests: 'about', 'background-panel': 'about'
};
function followSectionLink() {
  const url = new URL(location.href);
  const section = url.hash.slice(1) || (url.searchParams.has('focus') ? 'profile' : '');
  if (!Object.hasOwn(destinations, section)) return;
  const target = new URL('./' + destinations[section] + '.html', url);
  target.search = url.search;
  target.hash = section;
  location.replace(target);
}
followSectionLink();
window.addEventListener('hashchange', followSectionLink);

document.querySelectorAll('main a[href*="?case="]').forEach(link => {
  const id = new URL(link.href).searchParams.get('case');
  const project = [...projects, ...stories].find(item => item.id === id);
  if (!project) return;
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    openCase(project);
  });
});

// How I work only animates while it is on screen.
const process = document.querySelector('.process');
new IntersectionObserver(([entry]) => {
  process.classList.toggle('paused', !entry.isIntersecting);
}).observe(process);

// Each step opens to a little more about it. Side by side, the steps share one panel: the line under
// the circles glides across to the new one and its words slide in from the same side.
const steps = [...process.querySelectorAll('details')];
steps.forEach((step, index) => step.querySelector('summary').addEventListener('click', () => {
  if (step.open) return;
  const from = steps.findIndex(other => other.open && other.getBoundingClientRect().top === step.getBoundingClientRect().top);
  process.toggleAttribute('data-switching', from >= 0);
  if (from < 0) return;
  const line = getComputedStyle(steps[from].querySelector('.step-more'), '::before');
  const start = { left: line.left, backgroundColor: line.backgroundColor };
  steps[from].open = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const panel = step.querySelector('.step-more');
  const easing = 'cubic-bezier(.3, .8, .25, 1)';
  panel.animate([start, {}], { duration: 420, easing, pseudoElement: '::before' });
  panel.firstElementChild.animate([{ opacity: 0, translate: (index > from ? 36 : -36) + 'px' }, {}], { duration: 380, easing });
}));

arrive();
