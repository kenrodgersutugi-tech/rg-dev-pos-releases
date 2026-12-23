// Publish a single tested Windows installer. Keep the existing release active until
// GitHub has independently verified all three files on the new draft.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { setTimeout as wait } from 'node:timers/promises';

const repo = process.env.GITHUB_REPOSITORY;
if (repo !== 'kenrodgersutugi-tech/rg-dev-pos-releases' || process.env.GITHUB_REF !== 'refs/heads/release/windows-1.14.0') throw Error('Wrong repository or branch');
const api = 'https://api.github.com/repos/' + repo;
const headers = { 'Accept': 'application/vnd.github+json', Authorization: 'Bearer ' + process.env.GH_TOKEN };
const installer = 'RG-Dev-POS-Setup-1.14.0.exe';
const tag = 'v1.14.0';
const base = '6295a2c4ce830e66fe7cfde8dda83f5ba9006851';
const releaseNotes = readFileSync('windows-notes.md', 'utf8');
const files = JSON.parse(readFileSync('windows-files.json', 'utf8'));
const hash = (bytes, name = 'sha256', format = 'hex') => createHash(name).update(bytes).digest(format);
async function request(path, method = 'GET', body) {
  const tries = method === 'GET' ? 4 : 1;
  for (let i = 0; i < tries; i++) {
    const r = await fetch(api + path, { method, headers: { ...headers, 'Content-Type': 'application/json' },
      redirect: 'error', body: body ? JSON.stringify(body) : undefined });
    if (r.ok) return r.json();
    if (i + 1 === tries) throw Error(method + ' ' + path + ' failed with ' + r.status);
    await wait(3000 * (i+1));
  }
}

async function latest() {
  if ((await request('/releases/latest')).tag_name !== 'v1.13.0') throw Error('Latest release has changed');
}
await latest();
const expected = [installer, installer + '.blockmap', 'latest.yml'];
if (files.length !== expected.length || files.some((f, i) => f.name !== expected[i])) throw Error('Unexpected file list');
if (files[0].digest !== '9566f8acab65aa7f323a79601e57801364ead2527b03f0a8e73bd40c58a018da') throw Error('Unexpected Windows installer');
const main = await request('/commits/main');
if (main.sha !== base) throw Error('Unexpected distribution base');
const bytes = new Map();
for (const file of files) {
  const parts = [];
  for (const id of file.parts) {
    if (!/^[0-9a-f]{40}$/.test(id)) throw Error('Invalid file part');
    const blob = await request('/git/blobs/' + id);
    if (blob.encoding !== 'base64' || blob.sha !== id) throw Error('Unexpected blob');
    parts.push(Buffer.from(blob.content, 'base64'));
  }
  const data = Buffer.concat(parts);
  if (data.length !== file.size || hash(data) !== file.digest) throw Error('Integrity check failed for ' + file.name);
  bytes.set(file.name, data);
  console.log('Verified', file.name, file.digest);
}
const yml = bytes.get('latest.yml').toString();
if (!yml.includes('version: 1.14.0') || !yml.includes(installer) || !yml.includes(hash(bytes.get(installer), 'sha512', 'base64'))) throw Error('Installer and update feed do not agree');
const {gunzipSync} = await import('node:zlib');
const blockmap = JSON.parse(gunzipSync(bytes.get(installer + '.blockmap')).toString('utf8'));
if (blockmap.version !== '2' || blockmap.files.length !== 1 || blockmap.files[0].sizes.reduce((s,n)=>s+n,0) !== bytes.get(installer).length ||
    blockmap.files[0].checksums.length !== blockmap.files[0].sizes.length) throw Error('Check update block map');
const title = 'RG Dev POS 1.14.0';
let draft = (await request('/releases?per_page=20')).find((r) => r.tag_name === tag);
if (!draft) {
  draft = await request('/releases', 'POST', { name: title, tag_name: tag, target_commitish: base, draft: true, prerelease: false, body: releaseNotes });
}
if (!draft.draft || draft.name !== title || draft.body !== releaseNotes || draft.target_commitish !== base) throw Error('Unexpected existing release');
const upload = draft.upload_url.split('{')[0];
if (upload !== 'https://uploads.github.com/repos/' + repo + '/releases/' + draft.id + '/assets') throw Error('Unexpected upload destination');
function verified(a, f) {
  return a.name === f.name && a.size === f.size && a.state === 'uploaded' && a.digest === 'sha256:' + f.digest;
}
for (const f of files) {
  if (draft.assets.some((a) => verified(a, f))) continue;
  const r = await fetch(upload + '?name=' + encodeURIComponent(f.name), {
    method: 'POST', headers: { ...headers, 'Content-Type': f.name === 'latest.yml' ? 'text/yaml' : 'application/octet-stream' },
    redirect: 'error', body: bytes.get(f.name),
  });
  if (!r.ok || !verified(await r.json(), f)) throw Error('Check failed for ' + f.name + ', HTTP ' + r.status);
}
const id = '/releases/' + draft.id;
const fresh = await request(id);
if (!fresh.draft || fresh.tag_name !== tag || fresh.assets.length !== 3 || !files.every(f => fresh.assets.some(a => verified(a, f)))) throw Error('Unexpected draft assets');
await latest();
const published = await request(id, 'PATCH', { draft: false, make_latest: 'true' });
if (published.draft || published.prerelease || published.tag_name !== tag) throw Error('Release status needs review');
console.log('Released', published.html_url);
