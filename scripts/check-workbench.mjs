// Run after pnpm build; check the rendered routes, not just the content inputs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = file => readFileSync(file, 'utf8');
const page = route => read(join('dist', route, 'index.html'));
const main = route => page(route).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
const projects = JSON.parse(read('src/content/data/projects.json'));
const appearances = JSON.parse(read('src/content/data/speaking.json'));
const home = main('/');
const archive = main('projects');

for (const project of projects) {
	const link = `href="${project.url}"`;
	assert.ok(archive.includes(link), `Missing project: ${project.name}`);
	if (project.featured) assert.ok(home.includes(link), `Missing homepage project: ${project.name}`);
}
assert.match(home, /href="\/projects"/);
assert.match(home, /engineering manager/i);
assert.match(home, /Built at WorkOS/);
assert.match(home, /href="https:\/\/www.youtube.com\/watch\?/);
assert.match(main('about'), /nick-presenting-workos-claude-skills/);
assert.match(main('about'), /href="https:\/\/x\.com\/nicknisi"/);
assert.doesNotMatch(home, /nick-presenting-workos-claude-skills/);

const speaking = main('speaking');
assert.equal(speaking.match(/href="\/speaking\/all"/g)?.length, 2);
assert.match(speaking, /mailto:[^"?]+\?subject=Speaking/);
assert.equal(speaking.match(/<img\b/g)?.length, 1 + Math.min(9, appearances.length));
assert.equal(main('speaking/all').match(/<img\b/g)?.length, appearances.length);

const workshops = main('workshops');
for (const id of ['sprints', 'how-it-runs', 'advisory', 'business']) {
	assert.ok(workshops.includes(`id="${id}"`), `Missing workshop section: ${id}`);
}
assert.doesNotMatch(workshops, /WorkOS|shared crew|calendly\.com/i);
assert.match(workshops, /href="https:\/\/cal\.com\/nicknisi\/meet"/);
assert.match(workshops, /\$10k-\$15k/);
assert.match(workshops, /\$25k-\$35k/);
assert.match(workshops, /Two slots per year/);
for (const legacy of ['ai-engineering', 'ai-native-engineer']) assert.match(page(legacy), /href="\/workshops"/);

const resume = main('resume');
assert.ok(resume.indexOf('WorkOS') !== -1 && resume.indexOf('Meta') !== -1, 'Missing WorkOS or Meta on /resume');
assert.ok(resume.indexOf('WorkOS') < resume.indexOf('Meta'), 'Expected WorkOS before Meta on /resume');
assert.doesNotMatch(resume, /Pollenware|4022161612/);

const now = main('now');
assert.doesNotMatch(now, /Cincinatti|September 19, 2025/);
console.log(`Checked ${projects.length} projects, ${appearances.length} appearances, and workshop entry points.`);
