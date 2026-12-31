import { arrive } from './polish.js?v=2';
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

arrive();
