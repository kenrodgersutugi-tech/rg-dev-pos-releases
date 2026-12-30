import { latestRelease } from './release.js'
async function refresh(){
const release=await latestRelease(AbortSignal.timeout?.(6500))
const {version,downloadUrl,notesUrl,size,publishedAt,fileName,digest,releasesUrl}=release
const id='rg-dev-pos'
for(const a of document.links){
 if(a.href.startsWith(releasesUrl+'/download/')&&a.href.endsWith('.exe'))a.href=downloadUrl
 if(a.href.startsWith(releasesUrl+'/tag/'))a.href=notesUrl
}
for(const root of document.querySelectorAll('[data-item="'+id+'"]')){
 for(const el of root.querySelectorAll('[data-meta]'))el.textContent='Windows · v'+version+' · '+size
 const values={Version:version,Size:size,Released:publishedAt,File:fileName}
 for(const el of root.querySelectorAll('[data-field]'))el.textContent=values[el.dataset.field]
 for(const el of root.querySelectorAll('.checksum'))el.textContent=digest
}
const ld=document.querySelector('script[type="application/ld+json"]')
if(ld){
 const app=JSON.parse(ld.textContent)
 if(app['@type']==='SoftwareApplication'){
   app.softwareVersion=version
   app.downloadUrl=downloadUrl
   ld.textContent=JSON.stringify(app)
 }
}
}
refresh()
