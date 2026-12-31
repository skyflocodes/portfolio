import { rollNumbers } from './polish.js?v=3';
import { findMatches, sectionFor } from './search-index.js?v=21';

const form = document.querySelector('.search-bar');
const input = form.elements.q;
const status = document.getElementById('search-status');
const filters = document.getElementById('filters');
const results = document.getElementById('matches');
const browse = document.getElementById('browse');
const initial = new URLSearchParams(location.search);
let matches = [];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function row({ title, group, href, snippet }) {
  const link = element('a', '', 'match');
  link.href = href;
  const description = element('div');
  description.append(element('h3', title));
  if (snippet) description.append(element('p', snippet));
  link.append(element('span', group, 'match-type'), description);
  link.insertAdjacentHTML('beforeend', '<svg class="icon" aria-hidden="true"><use href="./icons.svg#arrow-right"/></svg>');
  return link;
}

// Changing the filter: results that stay slide to their new place, and new ones fade in.
function rearrange(change) {
  const tops = new Map([...results.children].map(node => [node.textContent, node.getBoundingClientRect().top]));
  change();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const node of results.children) {
    const from = tops.get(node.textContent);
    node.animate(from === undefined
      ? [{ opacity: 0, scale: .97 }, { opacity: 1, scale: 1 }]
      : [{ translate: `0 ${from - node.getBoundingClientRect().top}px` }, { translate: '0 0' }],
    { duration: 380, easing: 'cubic-bezier(.2, .8, .2, 1)' });
  }
}

function showGroup(group) {
  const query = input.value.trim();
  const visible = matches.filter(hit => !group || hit.group === group);
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.value === group));
  }
  const count = visible.length;
  const label = count === 1 ? 'Result' : 'Results';
  status.textContent = count
    ? count + ' ' + label + ' for “' + query + '”'
    : 'No Results for “' + query + '”';
  results.replaceChildren(...visible.map(row));
  if (!count) {
    results.append(element('p', 'Try a shorter term, a tool name or one of the sections below.'));
  }

  // Keep the current view shareable, including after following a result and going back.
  const url = new URL(location.href);
  url.searchParams.set('q', query);
  if (group) url.searchParams.set('in', group);
  else url.searchParams.delete('in');
  history.replaceState(null, '', url);
}

function render(group = '') {
  const query = input.value.trim();
  const section = sectionFor(query);
  filters.replaceChildren();
  results.replaceChildren();
  status.textContent = '';
  if (!query || section) {
    browse.hidden = !!section;
    if (section) {
      status.textContent = 'Go Straight to This Section';
      results.append(row({ ...section, group: 'Shortcut' }));
    }
    if (location.search) history.replaceState(null, '', location.pathname);
    return;
  }

  matches = findMatches(query);
  browse.hidden = matches.length > 0;
  const counts = new Map();
  for (const hit of matches) counts.set(hit.group, (counts.get(hit.group) ?? 0) + 1);
  if (counts.size > 1) {
    for (const [name, count] of [['', matches.length], ...counts]) {
      const button = element('button', name || 'All');
      button.type = 'button';
      button.value = name;
      button.setAttribute('aria-label', (name || 'All') + ' (' + count + ')');
      button.append(element('span', String(count)));
      button.addEventListener('click', () => rearrange(() => showGroup(name)));
      filters.append(button);
    }
  }
  showGroup(counts.has(group) ? group : '');
}

input.addEventListener('input', event => {
  if (!event.isComposing) render();
});
function revealResults() {
  if (results.getBoundingClientRect().top > window.innerHeight - 120) {
    form.scrollIntoView({ block: 'start' });
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const section = sectionFor(input.value);
  if (section) {
    location.assign(section.href);
    return;
  }
  render();
  if (input.value.trim()) {
    input.blur();
    revealResults();
  } else {
    input.focus();
  }
});

rollNumbers();

input.value = (initial.get('q') || '').trim().slice(0, input.maxLength);
const destination = sectionFor(input.value);
if (destination) {
  location.replace(destination.href);
} else {
  render(initial.get('in'));
  if (!input.value) input.focus({ preventScroll: true });
  else revealResults();
}
