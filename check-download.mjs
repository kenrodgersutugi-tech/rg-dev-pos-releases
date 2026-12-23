import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { setTimeout as wait } from 'node:timers/promises';
const repo = 'kenrodgersutugi-tech/rg-dev-pos-releases';
const manifest = JSON.parse(readFileSync('windows-files.json','utf8'));
const tag = 'v1.14.0';
const base = 'https://github.com/' + repo + '/releases';
async function getPublic(url,validate) {
  for(let attempt=0;attempt<9;attempt++) {
    try {
      const r=await fetch(url,{headers:{'User-Agent':'POS-release-check'},signal:AbortSignal.timeout(90000)});
      if(!r.ok) throw Error('Network response ' + r.status);
      const b=Buffer.from(await r.arrayBuffer());
      if(!validate(b)) throw Error('Unexpected content');
      console.log('Passed public GET',url,b.length);
      return b;
    } catch(e) {
      if(attempt===8) throw e;
      console.log('Waiting for download page to update',e.message);
      await wait(10000);
    }
  }
}
const pages = 'https://kenrodgersutugi-tech.github.io/rg-dev-pos-releases/';
const latest = 'https://api.github.com/repos/' + repo + '/releases/latest';
const page = await getPublic(pages,b=>b.includes(latest) && b.includes('dl-btn'));
const rel = JSON.parse(await getPublic(latest,b=>JSON.parse(b).tag_name===tag));
const exe=rel.assets.find(a=>a.name.endsWith('.exe'));
if(exe.browser_download_url!==base+'/download/'+tag+'/'+manifest[0].name) throw Error('Unexpected website target');
const hash = (buf,a='sha256',f='hex')=>createHash(a).update(buf).digest(f);
const [installer,map,yml] = await Promise.all(manifest.map(f=>getPublic(
   rel.assets.find(x=>x.name===f.name).browser_download_url,b=>b.length===f.size && hash(b)===f.digest)));
if(!yml.includes(hash(installer,'sha512','base64')) || !yml.includes(exe.name)) throw Error('Bad installer metadata');
await getPublic(base+'/latest/download/latest.yml',b=>b.equals(yml));
console.log('Anonymous download and installer SHA-512 match. SHA-256',hash(installer));

// Check the independent portfolio for older hard-coded links.
for (const suffix of ['/apps/rg-dev-pos','/js/data.js']) {
  try {
    const r = await fetch('https://rgdevs-nine.vercel.app'+suffix,{signal:AbortSignal.timeout(15000)});
    const text = await r.text();
    console.log('Portfolio URL',suffix,r.status,(text.match(/RG-Dev-POS-Setup-[.0-9]+exe/g)||[]).slice(0,4), (text.match(/<title>[^<]{0,90}<\/title>/i)||[])[0]);
  } catch(e) { console.warn('Portfolio check pending',suffix,e.message) }
}
