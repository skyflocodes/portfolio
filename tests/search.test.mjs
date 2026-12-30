import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { findMatches, sectionFor } from '../search-index.js';
import { projects, stories, searchFor } from '../case-studies.js';
import { profiles, roles, skills, creativeWork, leadership } from '../portfolio-content.js';

const links = query => findMatches(query).map(result => result.href);

test('UI/UX finds the same skills, projects and roles across spelling variants', () => {
  const results = findMatches('UI/UX');
  assert.equal(results[0].href, './work.html?case=billing-portal');
  assert.match(results[0].snippet, /113,000 active accounts/);
  assert.match(results[0].snippet, /30-50% fewer clicks/);
  assert.equal(results[1].href, './work.html?case=mobile');
  for (const group of ['Skills', 'Work', 'Experience', 'Creative Work']) {
    assert.ok(results.some(hit => hit.group === group), group);
  }
  const all = links('UI/UX');
  assert.equal(new Set(all).size, all.length);
  for (const term of ['UI', 'ux/ui', 'user interface', 'user experience', 'uiux', 'UX design']) {
    assert.deepEqual(links(term), all);
  }
  assert.deepEqual(links('ui/ux skills'), results.filter(r => r.group === 'Skills').map(r => r.href));
  assert.equal(links('UI skills')[0], './experience.html#skill-panel-design');
  assert.equal(links('mobile UI')[0], './work.html?case=mobile');
});

test('photography leads with the SHSM awards and links to each destination once', () => {
  const results = findMatches('photography');
  assert.equal(results[0].href, './about.html?item=shsm#education');
  assert.match(results[0].title, /SHSM/);
  assert.match(results[0].snippet, /Two Awards/);
  assert.equal(results[1].href, './about.html?item=photography#creative');
  assert.deepEqual(links('photos'), links('photography'));
  assert.deepEqual(links('photography work'), links('photography'));
});

test('page defaults and topic searches lead with the same accomplishments', () => {
  assert.deepEqual(projects.map(p => p.id), ['stepping-up', 'platform-pitch', 'scope', 'billing-portal', 'mobile', 'legal']);
  assert.equal(profiles[0].evidence[0].projectId, projects[0].id);
  assert.equal(creativeWork[0].projectId, 'billing-portal');
  assert.ok(creativeWork.findIndex(item => item.id === 'photo-credential') < creativeWork.findIndex(item => item.id === 'photography'));
  assert.equal(roles[0].id, 'london-hydro');
  assert.equal(leadership[0].id, 'delivery-leadership');
  for (const [term, id] of [['analytics', 'billing-portal'], ['React', 'monitoring'], ['web development', 'legal']]) {
    assert.equal(links(term)[0], './work.html?case=' + id);
  }
});

test('internships include both co-ops and distinguish related summer positions', () => {
  const results = findMatches('intern');
  assert.deepEqual(results.map(r => r.group), ['Co-ops', 'Co-ops', 'Summer Roles', 'Summer Roles']);
  assert.equal(results[0].href, './experience.html#career');
  assert.equal(results[1].href, './about.html?item=bear-creek#creative');
  for (const term of ['co-op', 'coop', 'internships', 'intern roles']) {
    assert.deepEqual(links(term), links('intern'));
  }
  assert.equal(findMatches('internal tools')[0].title, 'Build It and Support It');
});

test('only whole section names go directly to a section', () => {
  assert.equal(sectionFor(' EDUCATION ').href, './about.html#education');
  assert.equal(sectionFor('Skills & Tools').href, './experience.html#skills');
  assert.equal(sectionFor('résumé').href, './sky-florence-resume-BXrjxTmg.pdf');
  assert.equal(sectionFor('Western education'), undefined);
  assert.deepEqual(links('Western education'), ['./about.html?item=western#education']);
});

test('specific keywords lead to the right example, case study and skill', () => {
  assert.ok(links('SQL').includes('./work.html?case=billing-estimator'));
  assert.ok(links('Google Analytics').includes('./work.html?case=billing-portal'));
  assert.ok(links('Google Analytics').includes('./experience.html#skill-panel-analytics'));
  assert.equal(links('Green Button')[0], './experience.html#roles-panel-london-hydro');
  assert.deepEqual(links('missingxyz'), []);
  assert.deepEqual(links('   '), []);
});

test('every case study tag leads to more than its own story', () => {
  for (const study of [...projects, ...stories]) {
    for (const tag of study.skills) {
      const query = searchFor(tag);
      assert.equal(sectionFor(query), undefined, tag);
      const found = links(query).filter(href => href !== './work.html?case=' + study.id);
      assert.ok(found.length, tag + ' → ' + query);
    }
  }
});

test('every skill tag finds related work', () => {
  const home = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const queries = [...home.matchAll(/search\.html\?q=([^"]+)/g)].map(match => decodeURIComponent(match[1]));
  assert.ok(queries.length);
  for (const query of [...queries, ...skills.flatMap(skill => skill.methods.map(searchFor))]) {
    assert.equal(sectionFor(query), undefined, query);
    assert.ok(links(query).length > 1, query);
  }
});
