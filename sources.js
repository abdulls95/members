export function sources(id,v,ar) {
 const lang=ar?'ar':'en', q=encodeURIComponent(v), list=[];
 const add=(name,api,extract,manual='')=>list.push({name,api,extract,manual});
 if(id==='user'){
  list.push(...social(v,ar));
  if(/^[a-z0-9-]{1,63}$/i.test(v)||/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(v)){
   const who=v.toLowerCase()+(v.includes('.')?'':'.bsky.social');
   add('Bluesky','https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor='+encodeURIComponent(who),
    x=>x.handle?.toLowerCase()===who?[[x.displayName||x.handle,'https://bsky.app/profile/'+encodeURIComponent(x.handle),['@'+x.handle,x.description,(ar?'المتابعون ':'Followers ')+(x.followersCount??'—')].filter(Boolean).join('\n')]]:[],
    'https://bsky.app/profile/'+encodeURIComponent(who));
  }
  if(/^[a-z0-9_-]{1,64}$/i.test(v))add('Hacker News','https://hacker-news.firebaseio.com/v0/user/'+q+'.json',
   x=>x?.id===v?[[x.id,'https://news.ycombinator.com/user?id='+q,'Karma · '+x.karma+'\n'+(ar?'تاريخ التسجيل ':'Joined ')+new Date(x.created*1000).toISOString().slice(0,10)]]:[],
   'https://news.ycombinator.com/user?id='+q);
 }
 if(id==='org'){
  add('Wikidata','https://www.wikidata.org/w/api.php?action=wbsearchentities&origin=*&format=json&limit=4&language='+lang+'&search='+q,x=>{
   if(!Array.isArray(x.search))throw Error();
   return x.search.map(r=>[r.label,'https://www.wikidata.org/wiki/'+r.id,r.description||r.id]);
  });
  add('Open-Meteo · GeoNames','https://geocoding-api.open-meteo.com/v1/search?count=4&language='+lang+'&name='+q,
   x=>(x.results||[]).map(r=>[r.name,'https://www.openstreetmap.org/?mlat='+r.latitude+'&mlon='+r.longitude,[r.admin1,r.country,r.latitude+' / '+r.longitude].filter(Boolean).join(' · ')]));
 }
 if(id==='news'){
  for(const site of [lang+'.wikinews.org',lang+'.wikipedia.org']){
   add(site,'https://'+site+'/w/api.php?action=query&format=json&origin=*&list=search&srlimit=4&srsearch='+q,x=>{
    if(!Array.isArray(x.query?.search))throw Error();
    return x.query.search.map(r=>[r.title,'https://'+site+'/?curid='+r.pageid,(ar?'آخر تعديل ':'Last edit ')+r.timestamp.slice(0,10)]);
   },'https://'+site+'/wiki/Special:Search?search='+q);
  }
 }
 if(id==='link'){
  const domain=new URL(v).hostname;
  add('Internet Archive','https://archive.org/wayback/available?url='+encodeURIComponent(domain),x=>{
   const hit=x.archived_snapshots?.closest;
   if(!hit?.available)return [];
   const url=new URL(hit.url);
   if(url.hostname!=='web.archive.org')throw Error();
   url.protocol='https:';
   return [[domain,url.href,hit.timestamp.slice(0,8)]];
  },'https://web.archive.org/web/*/'+domain);
 }
 return list;
}
export async function collect(spec,lookup){
 try{
  const x=await lookup(spec.api);
  if(x?.error)throw Error();
  const rows=spec.extract(x).slice(0,4).map(([title,href,details])=>{
   const u=new URL(href);
   if(u.protocol!=='https:'||u.username||u.password)throw Error();
   return {title:String(title).slice(0,200),href:u.href,details:String(details).slice(0,1200)};
  });
  return {rows,state:rows.length?'match':'empty'};
 }catch(err){return {rows:[],state:err.message==='404'&&spec.name==='GitHub'?'empty':err.message==='429'?'limit':'unavailable'}}
}
// Read selected TIFF fields inside a JPEG APP1 block, keeping offsets inside it.
export function jpegInfo(data){
 const d=new DataView(data), fields={};
 try{
  if(d.getUint16(0)!==0xffd8)return fields;
  let i=2;
  while(i+4<=d.byteLength && d.getUint8(i)===255){
   const tag=d.getUint8(i+1),len=d.getUint16(i+2),end=i+2+len,base=i+10;
   if(tag===218||len<2||end>d.byteLength)break;
   if(tag!==225||len<16||d.getUint32(i+4)!==0x45786966){i=end;continue}
   const b=new DataView(data,base,end-base),little=b.getUint16(0)===0x4949;
   const u16=p=>b.getUint16(p,little),u32=p=>b.getUint32(p,little);
   if(u16(2)!==42)break;
   const read=(offset,nested=false)=>{
    const count=Math.min(256,u16(offset));
    for(let j=0;j<count;j++){
     const k=offset+2+j*12,key=u16(k),type=u16(k+2),n=u32(k+4);
     if(key===0x8769&&!nested){read(u32(k+8),true);continue}
     const name=({271:'make',272:'model',305:'software',306:'modified',36867:'taken'})[key];
     if(!name||type!==2||!n||n>200)continue;
     const p=n<=4?k+8:u32(k+8);
     if(p+n<=b.byteLength)fields[name]=new TextDecoder().decode(new Uint8Array(data,base+p,n)).replace(/\0.*$/s,'').trim();
    }
   };
   read(u32(4));break;
  }
 }catch{}
 return fields;
}
export const directory=[
 ['user','GitHub','https://github.com/search'],['user','Bluesky','https://bsky.app/search'],['user','Hacker News','https://news.ycombinator.com/'],['user','ORCID','https://orcid.org/'],
 ['email','Have I Been Pwned','https://haveibeenpwned.com/'],['email','Google Admin Toolbox','https://toolbox.googleapps.com/apps/dig/'],
 ['link','ICANN Lookup','https://lookup.icann.org/'],['link','Wayback Machine','https://web.archive.org/'],['link','Google Transparency Report','https://transparencyreport.google.com/safe-browsing/search'],
 ['media','TinEye','https://tineye.com/'],['media','Google Lens','https://lens.google.com/'],['media','Wikimedia Commons','https://commons.wikimedia.org/'],['media','InVID','https://www.invid-project.eu/'],
 ['news','Google Fact Check Explorer','https://toolbox.google.com/factcheck/explorer'],['news','AFP Fact Check','https://factcheck.afp.com/'],['news','مسبار · Misbar','https://misbar.com/'],['news','فتبينوا · Fatabyyano','https://fatabyyano.net/'],['news','Google News','https://news.google.com/'],
 ['org','Wikidata','https://www.wikidata.org/'],['org','OpenCorporates','https://opencorporates.com/'],['org','SEC EDGAR','https://www.sec.gov/edgar/search/'],['org','Companies House','https://find-and-update.company-information.service.gov.uk/'],['org','OpenStreetMap','https://www.openstreetmap.org/'],['org','GeoNames','https://www.geonames.org/'],['org','Google Earth','https://earth.google.com/']
];
export function social(raw,ar){
 const v=raw.trim().replace(/^@/,'');
 if(!/^[a-zA-Z0-9_.-]{1,64}$/.test(v)||/^\.+$/.test(v))return [];
 const variants=[...new Set([v,v.toLowerCase()])].map(s=>JSON.stringify(s)).join(' ');
 const query='SELECT ?item ?property ?username ?itemLabel WHERE { VALUES ?property { wdt:P2003 wdt:P7085 wdt:P2002 } VALUES ?username { '+variants+' } ?item ?property ?username . SERVICE wikibase:label { bd:serviceParam wikibase:language "'+(ar?'ar,en':'en,ar')+'". } } LIMIT 12';
 const api='https://query.wikidata.org/sparql?format=json&query='+encodeURIComponent(query);
 const specs=[];
 for(const [property,platform,base] of [['P2003','Instagram','https://www.instagram.com/'],['P7085','TikTok','https://www.tiktok.com/@'],['P2002','X','https://x.com/']]){
  specs.push({name:platform+' · Wikidata',api,manual:base+v,extract:x=>{
   if(!Array.isArray(x.results?.bindings))throw Error();
   return x.results.bindings.filter(r=>r.property?.value==='http://www.wikidata.org/prop/direct/'+property&&r.username?.value?.toLowerCase()===v.toLowerCase()&&/^https?:\/\/www\.wikidata\.org\/entity\/Q\d+$/.test(r.item?.value)).map(r=>[r.itemLabel?.value||v,'https://www.wikidata.org/wiki/'+r.item.value.split('/').pop(),base+r.username.value]);
  }});
 }
 if(/^[\w.]{1,24}$/.test(v)&&!v.endsWith('.'))specs.splice(1,0,{name:'TikTok · oEmbed',api:'tiktok:'+v,manual:'https://www.tiktok.com/@'+v,extract:x=>{
  if(!x.name||x.url!=='https://www.tiktok.com/@'+v)throw Error();
  return [[x.name,x.url,'@'+v]];
 }});
 if(/^[a-z0-9-]{1,39}$/i.test(v))specs.push({name:'GitHub',api:'https://api.github.com/users/'+v,manual:'https://github.com/'+v,extract:p=>{
  if(p.login?.toLowerCase()!==v.toLowerCase())throw Error();
  return [[p.login,'https://github.com/'+v,[p.name,p.bio,(ar?'الموقع المعلن':'Listed location')+' — '+(p.location||(ar?'غير مذكور':'Unlisted')),(ar?'تاريخ التسجيل ':'Joined ')+p.created_at.slice(0,10),(ar?'المستودعات العامة ':'Public repositories ')+p.public_repos].filter(Boolean).join('\n')]];
 }});
 specs.push({name:'GitLab',api:'https://gitlab.com/api/v4/users?username='+encodeURIComponent(v),manual:'https://gitlab.com/'+v,extract:x=>x.filter(r=>r.username?.toLowerCase()===v.toLowerCase()).map(r=>[r.name||v,'https://gitlab.com/'+v,'@'+r.username])});
 return specs;
}