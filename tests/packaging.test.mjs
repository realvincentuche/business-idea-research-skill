import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const skill = join(root, 'business-idea-research');
const read = path => readFileSync(path, 'utf8').replaceAll('\r\n', '\n');
const main = read(join(skill, 'SKILL.md'));
function documents(dir) {
  return readdirSync(dir, {withFileTypes:true}).flatMap(entry => {
    const path = join(dir, entry.name);
    if (entry.name.startsWith('.') || entry.name === 'node_modules') return [];
    if (entry.isDirectory()) return documents(path);
    return path.endsWith('.md') ? [path] : [];
  });
}

test('portable frontmatter, self-contained locally resolvable references', () => {
  assert.match(main, /^---\nname: business-idea-research\ndescription: [^\n]{1,1024}\nlicense: MIT\n---/);
  for (const path of documents(root)) {
    const body = read(path);
    for (const match of body.matchAll(/\]\(([^)]+)\)/g)) {
      const [target] = match[1].split('#');
      if (!target || target.startsWith('https://')) continue;
      const local = resolve(dirname(path), target);
      assert.ok(existsSync(local), path + ' missing ' + local);
      if (path.startsWith(skill + sep)) assert.ok(local.startsWith(skill + sep));
    }
  }
  for (const dir of ['references','assets','scripts']) {
    for (const name of readdirSync(join(skill, dir))) {
      assert.ok(main.includes('(' + dir + '/' + name + ')'), 'Unreachable ' + name);
      assert.ok(statSync(join(skill, dir, name)).size > 0);
    }
  }
});

test('weight profiles, scoring example, parameter matrix and default template align', () => {
  const ref = read(join(skill,'references','scoring-framework.md'));
  const matrix = read(join(skill,'references','viability-parameters.md'));
  const sheet = read(join(skill,'assets','viability-scorecard-template.md'));
  const profiles = [...ref.matchAll(/\[\d+(?:,\d+){14}\]/g)].map(m => JSON.parse(m[0]));
  assert.equal(profiles.length, 2);
  for (const weights of profiles) assert.equal(weights.reduce((a,b) => a+b), 100);
  const ids = text => [...text.matchAll(/^\|(\d+) /gm)].map(m => Number(m[1]));
  const target = Array.from({length:15}, (_,i) => i+1);
  assert.deepEqual(ids(matrix), target);
  assert.deepEqual(ids(sheet), target);
  const defaults = [...sheet.matchAll(/^\|\d+ [^|]+\|(\d+)\|/gm)].map(m => Number(m[1]));
  assert.deepEqual(defaults, profiles[1]);
  assert.deepEqual(defaults, JSON.parse(read(join(root,'examples','b2b-saas','score.json'))).weights);
});
