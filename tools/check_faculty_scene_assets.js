/* 检查八学部图书馆、特色空间、宿舍与食堂是否都使用专属场景图。
   用法：node tools/check_faculty_scene_assets.js
*/
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const FACULTY_DIR = path.join(ROOT, 'js', 'data', 'faculty');
const SCENE_DIR = path.join(ROOT, 'assets', 'img', 'scene');

global.window = {
  MGP: {
    data: { facultyGroups: [] }
  }
};

for (const file of fs.readdirSync(FACULTY_DIR).filter(f => f.endsWith('.js')).sort()) {
  require(path.join(FACULTY_DIR, file));
}

const groups = global.window.MGP.data.facultyGroups;
const libraries = [];
const specials = [];
const dorms = [];
const canteens = [];
const classrooms = [];

groups.forEach(group => {
  group.locations.forEach(loc => {
    if (loc.kind === 'library') libraries.push({ group, loc });
    if (loc.kind === 'special') specials.push({ group, loc });
    if (loc.kind === 'dorm') dorms.push({ group, loc });
    if (loc.kind === 'canteen') canteens.push({ group, loc });
    if (loc.rooms) classrooms.push(...loc.rooms);
  });
});

const PUBLIC_SCENES = new Set(['library', 'hall', 'mirror', 'garden', 'bath', 'field', 'corridor', 'dorm', 'canteen']);
const problems = [];
const scenes = new Set();

for (const entry of libraries.concat(specials, dorms, canteens)) {
  const { group, loc } = entry;
  const label = `${group.name} · ${loc.name}`;
  if (!loc.scene) problems.push(`${label} 缺少 scene`);
  if (PUBLIC_SCENES.has(loc.scene)) problems.push(`${label} 仍在使用公共场景 ${loc.scene}`);
  if (scenes.has(loc.scene)) problems.push(`${label} 与其他地点共用场景 ${loc.scene}`);
  scenes.add(loc.scene);
  const asset = path.join(SCENE_DIR, loc.scene + '.webp');
  if (!fs.existsSync(asset)) problems.push(`${label} 缺少图片 ${path.basename(asset)}`);
}

const counts = {
  groups: groups.length,
  locations: groups.reduce((n, g) => n + g.locations.length, 0),
  libraries: libraries.length,
  specials: specials.length,
  dorms: dorms.length,
  canteens: canteens.length,
  classrooms: classrooms.length,
  uniqueScenes: scenes.size
};

console.log(JSON.stringify(counts, null, 2));
libraries.forEach(({ group, loc }) => console.log(`LIB  ${group.id.padEnd(9)} ${loc.name} -> ${loc.scene}`));
specials.forEach(({ group, loc }) => console.log(`SPCL ${group.id.padEnd(9)} ${loc.name} -> ${loc.scene}`));
dorms.forEach(({ group, loc }) => console.log(`DORM ${group.id.padEnd(9)} ${loc.name} -> ${loc.scene}`));
canteens.forEach(({ group, loc }) => console.log(`EAT  ${group.id.padEnd(9)} ${loc.name} -> ${loc.scene}`));

if (problems.length) {
  console.error('\n问题：');
  problems.forEach(p => console.error('- ' + p));
  process.exit(1);
}

console.log('\nOK：图书馆、特色空间、宿舍与食堂共 ' + scenes.size + ' 个独立场景，全部存在。');
