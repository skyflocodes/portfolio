// The finishing touches every page shares. Each one is skipped for people who prefer less motion.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const use = name => `<svg class="icon" aria-hidden="true"><use href="./icons.svg#${name}"/></svg>`;

// Header: the search icon opens out into a search bar, and closes back into the icon.
const searchLink = document.querySelector('.search-link');
if (!searchLink.hasAttribute('aria-current')) {
  const nav = searchLink.parentElement;
  const form = document.createElement('form');
  form.className = 'nav-search';
  form.action = './search.html';
  form.setAttribute('role', 'search');
  form.inert = true;
  form.innerHTML = `${use('search')}
    <input type="search" name="q" aria-label="Search my portfolio" placeholder="Skill, project or role" maxlength="100" autocomplete="off" enterkeyhint="search" required>
    <button type="button" aria-label="Close search"></button>`;
  nav.append(form);
  const input = form.elements.q;
  const toggle = open => {
    nav.toggleAttribute('data-searching', open);
    form.inert = !open;
    for (const link of nav.querySelectorAll('a')) link.inert = open;
    (open ? input : searchLink).focus();
  };
  searchLink.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    toggle(true);
  });
  form.lastElementChild.addEventListener('click', () => toggle(false));
  form.addEventListener('keydown', event => { if (event.key === 'Escape') toggle(false); });
  // Coming back with the Back button finds the normal menu again.
  addEventListener('pagehide', () => { if (nav.hasAttribute('data-searching')) toggle(false); });
}

// Resume: the last word changes and the icon becomes a ring that closes into a tick.
document.addEventListener('click', event => {
  const link = event.target.closest('a[download]');
  if (!link || link.dataset.started !== undefined) return;
  const words = [...link.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.data.includes('Resume'));
  if (!words) return;
  link.dataset.started = '';
  const label = document.createElement('span');
  label.innerHTML = 'Download <span class="swap"><span aria-hidden="true">Resume</span><span role="status">Started</span></span>';
  words.replaceWith(label);
  const icon = link.querySelector('.icon');
  const ring = document.createElement('span');
  if (icon) {
    ring.className = 'ring';
    icon.replaceWith(ring);
    ring.append(icon);
    ring.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" pathLength="1"/><path d="m7.5 12.4 3 3 6-6.6" pathLength="1"/></svg>');
  }
  setTimeout(() => {
    label.replaceWith(words);
    if (icon) ring.replaceWith(icon);
    delete link.dataset.started;
  }, 3600);
});

// Each digit rolls once around, like an odometer, and lands on the number it started from.
export function roll(strong) {
  if (calm.matches) return;
  const text = strong.firstChild;
  // Already rolling: start this one over.
  if (text.nodeName === 'BDI') {
    for (const animation of text.getAnimations({ subtree: true })) animation.currentTime = 0;
    return;
  }
  if (!/\d/.test(text.data)) return;
  // bdi, because the lists already style their spans.
  const parts = document.createElement('bdi');
  parts.append(...text.data.split(/(\d)/).filter(Boolean).map((part, index) => {
    if (!/\d/.test(part)) return part;
    const digit = document.createElement('bdi');
    digit.className = 'digit';
    digit.textContent = part;
    digit.dataset.roll = Array.from({ length: 11 }, (_, step) => (+part + step) % 10).join('\n');
    digit.style.setProperty('--n', index);
    return digit;
  }));
  text.replaceWith(parts);
  Promise.allSettled(parts.getAnimations({ subtree: true }).map(animation => animation.finished))
    .then(() => parts.replaceWith(text));
}

// Numbers roll as soon as they can be seen: when a page opens, and again whenever a tab brings
// them back. Scrolling past them does not set them off again.
const NUMBERS = '.home .results-grid strong, .role-card strong, .strength strong, .education-record strong, .proof strong, [data-current] .project-lead strong';
const unseen = new IntersectionObserver(entries => {
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting) continue;
    unseen.unobserve(target);
    roll(target);
  }
}, { threshold: .6 });
export function rollNumbers(root = document) {
  for (const strong of root.querySelectorAll(NUMBERS)) {
    unseen.unobserve(strong);
    unseen.observe(strong);
  }
}
// The browser's Back button can bring a page back without loading it again.
addEventListener('pageshow', event => { if (event.persisted) rollNumbers(); });
// Pop-ups count as opening too.
document.addEventListener('toggle', event => {
  if (event.newState === 'open') event.target.querySelectorAll('.study-lead strong').forEach(roll);
}, true);

// Runs once, as soon as the top of something is properly on screen, however tall it is.
function onFirstView(element, action) {
  new IntersectionObserver((entries, observer) => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    action();
  }, { rootMargin: '0px 0px -15%' }).observe(element);
}

// Every page calls this once its content is in place.
export function arrive() {
  if (calm.matches) return;
  rollNumbers();

  // Questions, skills, test cards and notes arrive one after another, unless they are already on screen.
  for (const group of document.querySelectorAll('.home .ask ul, .skill-grid, .tests, .notes')) {
    if (group.getBoundingClientRect().top < innerHeight) continue;
    [...group.children].forEach((item, index) => item.style.setProperty('--n', index));
    group.classList.add('waiting');
    onFirstView(group, () => group.classList.replace('waiting', 'arriving'));
  }
}

// With a mouse: a soft light follows the pointer across the panels, and the main buttons lean towards it.
if (matchMedia('(hover: hover)').matches && !calm.matches) {
  const REACH = 28;
  const lean = (button, event) => {
    const box = button.getBoundingClientRect();
    if (!box.width) return;
    // Measure from where the button rests, not from where it has already leaned to.
    const [x = 0, y = 0] = (button.style.translate && getComputedStyle(button).translate.match(/-?[\d.]+/g) || []).map(Number);
    const across = event.clientX - (box.x - x + box.width / 2);
    const down = event.clientY - (box.y - y + box.height / 2);
    const near = Math.abs(across) < box.width / 2 + REACH && Math.abs(down) < box.height / 2 + REACH;
    button.style.translate = near ? `${across * .12}px ${down * .2}px` : '';
  };
  let frame;
  document.addEventListener('pointermove', event => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const panel = event.target.closest('.role-card, .shelf, .skill-grid, .process, .connect, .project-feature, .strength .art, .about-story, .interest-feature, .education-record, .match');
      if (panel) {
        const box = panel.getBoundingClientRect();
        panel.style.setProperty('--x', event.clientX - box.x + 'px');
        panel.style.setProperty('--y', event.clientY - box.y + 'px');
      }
      document.querySelectorAll('.actions .action, .connect-link, .feature-carousel-slide:not([inert]) .case-card-trigger').forEach(button => lean(button, event));
    });
  }, { passive: true });
}
