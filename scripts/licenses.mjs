import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const chunks = join(root, 'out/_next/static/chunks');
const read = (file) => readFileSync(file, 'utf8');
const packages = new Map();
const files = readdirSync(chunks);
for (const file of files.filter((file) => file.endsWith('.js.map'))) {
  for (const source of JSON.parse(read(join(chunks, file))).sources) {
    const path = source.split('/node_modules/')[1];
    if (!path) continue;
    let dir = dirname(join(root, 'node_modules', path));
    while (dir.startsWith(join(root, 'node_modules'))) {
      if (existsSync(join(dir, 'package.json'))) {
        const pkg = JSON.parse(read(join(dir, 'package.json')));
        if (pkg.name) { packages.set(dir, pkg); break; }
      }
      dir = dirname(dir);
    }
  }
}
packages.set(root, JSON.parse(read(join(root, 'package.json'))));
const tailwind = join(root, 'node_modules/tailwindcss');
packages.set(tailwind, JSON.parse(read(join(tailwind, 'package.json'))));
const repositories = { 'open-search-maker': 'progamesigner/open-search-maker', process: 'defunctzombie/node-process', 'react-builtin': 'react/react', 'react-dom-builtin': 'react/react', 'react-server-dom-turbopack-builtin': 'react/react', 'scheduler-builtin': 'react/react' };
const entries = [...packages].sort(([a], [b]) => a.localeCompare(b)).map(([dir, pkg]) => {
  const files = readdirSync(dir);
  const license = files.find((file) => /^(licen[sc]e|copying)(\.|$)/i.test(file));
  const shared = !license && (pkg.name.startsWith('@fluent/') || pkg.name === 'cached-iterable');
  let text = read(shared ? join(root, 'licenses/fluent/LICENSE') : join(dir, license || 'LICENSE'));
  if (!text.trim()) throw new Error(`Missing license: ${pkg.name}`);
  const notices = files.filter((file) => /^(notice|authors)(\.|$)/i.test(file)).map((file) => read(join(dir, file)));
  if (shared && pkg.name !== 'cached-iterable') notices.push(read(join(root, 'licenses/fluent/NOTICE')));
  if (pkg.name === '@fluent/react') notices.push(read(join(dir, 'vendor/LICENSE')));
  text = [typeof pkg.author === 'string' ? pkg.author : '', text, ...notices].filter(Boolean).join('\n\n');
  const repository = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url;
  const github = `https://github.com/${(repository || repositories[pkg.name]).replace(/^.*github.com[:/]|^github:/, '').replace(/\.git$/, '')}`;
  return { name: pkg.name, version: pkg.version || '', identifier: pkg.license || 'MIT', github, text };
});
const polyfill = read(join(root, 'node_modules/next/dist/build/polyfills/polyfill-nomodule.js'));
entries.push({ name: 'core-js', version: polyfill.match(/version:"([^"]+)",mode:"global"/)[1], identifier: 'MIT', github: 'https://github.com/zloirock/core-js', text: read(join(root, 'licenses/core-js/LICENSE')) });
mkdirSync(join(root, 'out/licenses'), { recursive: true });
writeFileSync(join(root, 'out/licenses/data.json'), JSON.stringify(entries));
copyFileSync(join(root, 'out/licenses.html'), join(root, 'out/licenses/index.html'));
for (const file of files) {
  if (file.endsWith('.map')) unlinkSync(join(chunks, file));
  else if (file.endsWith('.js')) writeFileSync(join(chunks, file), read(join(chunks, file)).replace(/\n?\/\/# sourceMappingURL=[^\r\n]+/g, ''));
}
