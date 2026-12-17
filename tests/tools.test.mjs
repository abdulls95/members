import test from 'node:test';
import assert from 'node:assert/strict';
import {handle,domain,hash,link,esc} from '../utils.js';
test('normalizes handles safely',()=>{assert.equal(handle('@user'),'user');assert.throws(()=>handle('../user'));assert.throws(()=>handle('..'))});
test('extracts only public mail domain',()=>{assert.equal(domain('foo+tag@EXAMPLE.com'),'example.com');assert.throws(()=>domain('foo@bar?query=X'))});
test('drops credentials and common trackers',()=>{assert.equal(link('https://u:p@example.org/?utm_source=x&k=2').href,'https://example.org/?k=2');assert.throws(()=>link('javascript:1'))});
test('escapes markup',()=>assert.equal(esc('<script>'),'&lt;script&gt;'));
test('SHA256',async()=>assert.equal(await hash(new TextEncoder().encode('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'));
import {sources,collect,jpegInfo,directory} from '../sources.js';
test('source URLs and search isolation',()=>{
 assert.equal(directory.length,25);
 for(const lang of [true,false]){
  for(const [id,v] of [['user','hello'],['org','Detroit'],['news','عدن'],['link','https://example.com/?token=private']]){
   const specs=sources(id,v,lang);assert.ok(specs.length);
   for(const spec of specs){if(spec.name==='TikTok · oEmbed')assert.equal(spec.api,'tiktok:hello');else assert.equal(new URL(spec.api).protocol,'https:');assert.ok(!spec.api.includes('private'))}
  }
 }
 assert.deepEqual(sources('email','sample@example.net',true),[]);
});
test('source unavailable is distinct from no match',async()=>{
 const [bsky,hn]=sources('user','test',true).slice(-2);
 assert.equal((await collect(hn,async()=>null)).state,'empty');
 assert.equal((await collect(bsky,async()=>{throw Error('429')})).state,'limit');
 assert.equal((await collect(bsky,async()=>({handle:'test.bsky.social',displayName:'Test'}))).state,'match');
 assert.equal((await collect(hn,async()=>{throw Error()})).state,'unavailable');
});
test('jpeg reader bounds and camera model',()=>{
 const sample=Uint8Array.from([255,216,255,225,0,34,69,120,105,102,0,0,73,73,42,0,8,0,0,0,1,0,16,1,2,0,4,0,0,0,65,66,67,0,0,0,0,0]);
 assert.equal(jpegInfo(sample.buffer).model,'ABC');
 for(let i=0;i<sample.length;i++)assert.doesNotThrow(()=>jpegInfo(sample.slice(0,i).buffer));
});
test('ignores links from an unexpected archive host',async()=>{
 const [wayback]=sources('link','https://example.com',true);
 assert.equal((await collect(wayback,async()=>({archived_snapshots:{closest:{available:true,url:'https://example.org'}}}))).state,'unavailable');
});
import {suggest,digestNotes} from '../utils.js';
test('input type suggestions, deduplication and exclusions',()=>{
 assert.equal(suggest('name@example.org'),'email');assert.equal(suggest('@example'),'user');
 assert.equal(suggest('example.org'),'link');assert.equal(suggest('fact check'),'news');
 assert.equal(digestNotes([{body:'One'},{body:'one'},{body:'two',level:'مستبعد'}]).length,1);
});
import {social} from '../sources.js';
test('public handles: independent evidence, no identity inference',async()=>{
 const specs=social('NASA',true);
 const wd=specs.filter(s=>s.name.includes('Wikidata'));
 assert.equal(new Set(wd.map(s=>s.api)).size,1);
 const fixture=async()=>({results:{bindings:[{username:{value:'nasa'},property:{value:'http://www.wikidata.org/prop/direct/P2003'},item:{value:'http://www.wikidata.org/entity/Q23548'},itemLabel:{value:'NASA'}}]}});
 assert.equal((await collect(wd[0],fixture)).rows[0].title,'NASA');
 assert.equal((await collect(wd[1],fixture)).state,'empty');
 assert.equal(social('a"b',false).length,0);
 assert.equal((await collect(specs[1],async()=>({name:'wrong',url:'https://example.org'}))).state,'unavailable');
});

test('reload revalidates short bearer and drops invalid token',async t=>{
 const data=new Map();
 global.window={sessionStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}};
 t.after(()=>{delete global.window});
 const auth=await import('../auth-client.js?initial');
 const fixture=async url=>Response.json(url.includes('/token')?{access_token:'short',refresh_token:'never'}:{id:'x',email:'a@example.org'});
 await auth.signInWithPassword('a@example.org','example-pass',fixture);
 assert.deepEqual([...data.values()],['short']);
 const fresh=await import('../auth-client.js?fresh');
 assert.equal(await fresh.resumeSession(fixture),true);
 assert.equal(fresh.getSignedInUser().id,'x');
 await fresh.signOut(fixture);assert.equal(data.size,0);
 data.set('osintar:auth:v1','expired');
 await assert.rejects(fresh.resumeSession(async()=>Response.json({},{status:401})));
 assert.equal(data.size,0);
});