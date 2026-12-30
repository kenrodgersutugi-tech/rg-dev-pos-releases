// Use the stable channel for this product only. All links work before the request.
(() => {
 const channels = {
  'rg-dev-pos-android':['rg-dev-pos-android-releases','RG-Dev-POS-','.apk'],
  'rg-hotelos':['rg-hotelos-releases','RG-HotelOS-Setup-','.exe'],
  'rg-present':['rg-present-releases','RG-Present-Setup-','.exe'],
  'rg-present-alternate':['rg-present-downloads','RG-Present-Setup.exe','']
 }
 const rank=v=>v.split('.').map(p=>p.padStart(6,'0')).join('')
 async function check(k,roots) {
   const [repo,prefix,suffix]=channels[k]
   const git='kenrodgersutugi-tech/'+repo
   const base='https://github.com/'+git+'/releases/download/'
   const current=roots.map(el=>el.querySelector('[data-meta]')?.textContent.match(/v(\d+\.\d+\.\d+)/)?.[1]).find(Boolean)
   if(!current)return
   const res=await fetch('https://api.github.com/repos/'+git+'/releases/latest',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)})
   if(!res.ok)return
   const r=await res.json()
   if(r.draft!==false||r.prerelease!==false||!/^v(0|[1-9]\d{0,5})(\.(0|[1-9]\d{0,5})){2}$/.test(r.tag_name)||!Array.isArray(r.assets))return
   const v=r.tag_name.slice(1)
   if(rank(v)<=rank(current))return
   const file=suffix?prefix+v+suffix:prefix
   const url=base+r.tag_name+'/'+file
   const found=r.assets.filter(a=>a.name===file)
   const asset=found[0]
   if(found.length!==1||asset.state!=='uploaded'||asset.browser_download_url!==url||!Number.isSafeInteger(asset.size)||asset.size<1048576||!/^sha256:[0-9a-f]{64}$/.test(asset.digest))return
   const date=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Africa/Nairobi'}).format(new Date(r.published_at))
   const android=suffix==='.apk'
   const meta={Version:v,File:file,Released:date,Size:(asset.size/1048576).toFixed(android?1:0)+' MB'}
   for(const el of roots){
     for(const a of el.querySelectorAll('a[href]'))if(a.href.startsWith(base)&&a.href.endsWith(android?'.apk':'.exe'))a.href=url
     for(const row of el.querySelectorAll('[data-field]'))row.textContent=meta[row.dataset.field]
     for(const hash of el.querySelectorAll('.checksum'))hash.textContent=asset.digest.slice(7)
     for(const span of el.querySelectorAll('[data-meta]'))span.textContent=(android?'Android':'Windows')+' · v'+v+' · '+meta.Size
   }
   const ld=document.querySelector('script[type="application/ld+json"]')
   if(ld){
     const data=JSON.parse(ld.textContent)
     if(data['@type']==='SoftwareApplication'){data.downloadUrl=url;data.softwareVersion=v;ld.textContent=JSON.stringify(data)}
   }
 }
 for(const k of Object.keys(channels)){
   const roots=Array.from(document.querySelectorAll('[data-item="'+k+'"]'))
   if(roots.length)check(k,roots).catch(()=>{})
 }
})()
