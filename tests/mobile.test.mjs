import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {existsSync,readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const chrome='/usr/bin/google-chrome';
test('OSINTAR mobile search and private cases', {skip:!existsSync(chrome),timeout:30000},async t=>{
  const dir=mkdtempSync(join(tmpdir(),'osintar-ui-'));
  let finish;
  const result=new Promise(resolve=>{finish=resolve;});
  const server=createServer((req,res)=>{
    const path=new URL(req.url,'http://localhost').pathname;
    if(path==='/result'){
      finish(decodeURIComponent(req.url.split('?')[1]));
      return res.end('ok');
    }
    if(path==='/'){
      res.setHeader('Content-Type','text/html');
      return res.end(readFileSync('index.html','utf8').replace('os.js?v=4','smoke.js'));
    }
    if(path==='/smoke.js'){
      res.setHeader('Content-Type','text/javascript');
      return res.end(`
        const network=window.fetch;
        let record;
        window.fetch=async (url,options)=>{
          const s=String(url);
          if(s.includes('/token')) return Response.json({access_token:'fixture'});
          if(s.includes('public.api.bsky.app'))return Response.json({handle:'octocat.bsky.social',displayName:'Blue test'});
          if(s.includes('hacker-news.'))return Response.json(null);
          if(s.includes('query.wikidata.org'))return Response.json({results:{bindings:[{username:{value:'octocat'},property:{value:'http://www.wikidata.org/prop/direct/P2003'},item:{value:'http://www.wikidata.org/entity/Q123'},itemLabel:{value:'Instagram test'}}]}});
          if(s.includes('/functions/v1/public-tiktok'))return Response.json({name:'TikTok test',url:'https://www.tiktok.com/@octocat'});
          if(s.includes('wikidata.org'))return Response.json({search:[{id:'Q1',label:'Test city'}]});
          if(s.includes('geocoding-api.'))return Response.json({results:[]});
          if(s.includes('api.github.com'))return Response.json({login:'octocat',location:'Detroit',created_at:'2024-01-01',public_repos:5});
          if(s.includes('/user')) return Response.json({id:'fixture',email:'test@example.org'});
          if(s.includes('/account_approvals'))return Response.json([{status:'owner'}]);
          if(s.includes('dns.google'))return Response.json({Status:0,Answer:[{type:15,data:'10 mx.example.org'}]});
          if(options.method==='POST')record={...JSON.parse(options.body),id:'fixture',updated_at:new Date().toISOString()};
          return Response.json(record?[record]:[]);
        };
        const wait=async predicate=>{
          for(let i=0;i<200;i++){if(predicate())return;await new Promise(r=>setTimeout(r,40));}
          throw Error('Timeout: '+document.body.innerText.slice(-280));
        };
        const id=x=>document.getElementById(x);
        async function run(){
          const phase=sessionStorage.getItem('check-phase');
          if(!phase)location.hash='#home';
          await import('./os.js');
          if(phase==='reload'){
            await wait(()=>id('value'));
            if(location.hash!=='#user'||id('enter'))throw Error('Session not restored');
            location.hash='#account';
            await wait(()=>id('logout'));
            id('logout').click();
            await wait(()=>id('enter'));
            sessionStorage.setItem('check-phase','out');
            location.reload();
            return new Promise(()=>{});
          }
          if(phase==='out'){
            await wait(()=>id('enter'));
            if(sessionStorage.getItem('osintar:auth:v1'))throw Error('Sign-out did not clear session');
            return 'ok';
          }
          await wait(()=>id('enter'));
          id('mail').value='test@example.org';
          id('pw').value='example-test';
          id('enter').click();
          await wait(()=>id('term'));
          id('term').value='@octocat';
          id('term').dispatchEvent(new Event('input'));
          id('quick').requestSubmit();
          await wait(()=>id('value'));
          if(id('value').value!=='@octocat')throw Error('Search routing');
          id('search').requestSubmit();
          await wait(()=>id('newtitle'));
          if(!id('result').innerText.includes('Detroit'))throw Error('Location missing');
          await wait(()=>id('result').innerText.includes('Blue test'));
          await wait(()=>id('result').innerText.includes('Instagram test')&&id('result').innerText.includes('TikTok test'));
          const gh=[...document.querySelectorAll('.network article')].find(c=>c.innerText.includes('Detroit'));
          gh.querySelector('button').click();
          id('newtitle').value='First case';
          id('entry').requestSubmit();
          await wait(()=>id('proof1'));
          if(!id('proof1').innerText.includes('Detroit'))throw Error('Case missing');
          location.hash='#email';
          await wait(()=>id('value'));
          id('value').value='foo@example.org';
          id('search').requestSubmit();
          await wait(()=>id('result').innerText.includes('mx.example.org'));
          location.hash='#directory';
          await wait(()=>id('resources'));
          if(id('resources').children.length!==25)throw Error('Directory');
          location.hash='#org';
          await wait(()=>id('search'));
          id('value').value='Detroit';
          id('search').requestSubmit();
          await wait(()=>id('result').innerText.includes('Test city'));
          id('lang').click();
          if(document.documentElement.dir!=='ltr')throw Error('Language');
          location.hash='#user';
          await wait(()=>id('value'));
          sessionStorage.setItem('check-phase','reload');
          location.reload();
          return new Promise(()=>{});
        }
        run().catch(e=>String(e)).then(x=>network('/result?'+encodeURIComponent(x)));
      `);
    }
    if(!/^\/[a-zA-Z0-9_/-]+\.(css|js|html)$/.test(path)||!existsSync('.'+path)){res.statusCode=404;return res.end();}
    res.setHeader('Content-Type',path.endsWith('.js')?'text/javascript':path.endsWith('.css')?'text/css':'text/html');
    res.end(readFileSync('.'+path));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const proc=spawn(chrome,['--headless','--disable-gpu','--window-size=390,844','--user-data-dir='+dir,'http://127.0.0.1:'+server.address().port],{stdio:'ignore'});
  const timeout=setTimeout(()=>finish('Browser timeout'),22000);
  t.after(async ()=>{
    clearTimeout(timeout);
    if(proc.exitCode===null && proc.signalCode===null) {
      const closed=once(proc,'close');
      proc.kill();
      await closed;
    }
    server.close();
    server.closeAllConnections();
    try{rmSync(dir,{recursive:true,force:true,maxRetries:3,retryDelay:150})}catch(err){if(err.code!=='ENOTEMPTY')throw err;console.warn('Temporary Chrome cache still in use on disposable runner')}
  });
  proc.on('exit',code=>finish('Chrome exited '+code));
  assert.equal(await result,'ok');
});