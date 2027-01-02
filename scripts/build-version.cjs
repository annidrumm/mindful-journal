// Write only public deployment identifiers into the built application.
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const file = path.join(__dirname, '..', 'version.js');
const source = fs.readFileSync(file, 'utf8');
const current = JSON.parse(source.split('\n')[0].replace(/^window\.prototypeBuild = /, '').replace(/;$/, '')); 
if (!/^\d+\.\d+\.\d+$/.test(current.version)) throw new Error('Invalid product version');
const git = (...args) => {try{return cp.execFileSync('git',args,{cwd:path.dirname(file),encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{return ''}};
const branch = process.env.VERCEL_GIT_COMMIT_REF || git('branch','--show-current');
const sha = process.env.VERCEL_GIT_COMMIT_SHA || git('rev-parse','HEAD');
const environment = process.env.VERCEL_ENV || process.env.VERCEL_TARGET_ENV || ((process.env.VERCEL || process.env.VERCEL_URL) && branch && !['main','master'].includes(branch) ? 'preview' : 'local');
const info = { version: current.version };
if (environment === 'preview') {
  info.environment = 'preview';
  info.branch = branch;
  info.build = /^[a-f0-9]{7,64}$/i.test(sha) ? sha.slice(0, 7) : '';
  if (!info.branch || !info.build) console.warn('Preview build metadata incomplete; check Vercel system environment variables.');
}
fs.writeFileSync(file, 'window.prototypeBuild = ' + JSON.stringify(info) + ';\n' + source.split('\n').slice(1).join('\n'));
