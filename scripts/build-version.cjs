// Write only public deployment identifiers into the built application.
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '..', 'version.js');
const source = fs.readFileSync(file, 'utf8');
const current = JSON.parse(source.split('\n')[0].replace(/^window\.prototypeBuild = /, '').replace(/;$/, '')); 
if (!/^\d+\.\d+\.\d+$/.test(current.version)) throw new Error('Invalid product version');
const environment = process.env.VERCEL_ENV || 'local';
const info = { version: current.version };
if (environment === 'preview') {
  info.environment = 'preview';
  info.branch = process.env.VERCEL_GIT_COMMIT_REF || '';
  info.build = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7);
}
fs.writeFileSync(file, 'window.prototypeBuild = ' + JSON.stringify(info) + ';\n' + source.split('\n').slice(1).join('\n'));
