import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {spawn} from 'node:child_process';
import {existsSync,readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const chrome='/usr/bin/google-chrome';
test('mobile studio loads, saves, executes in sandbox and inspects local input', {skip:!existsSync(chrome),timeout:30000},async t=>{
  const dir=mkdtempSync(join(tmpdir(),'cornod-ui-'));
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
      return res.end(readFileSync('index.html','utf8').replace('assets/js/app.js','smoke.js'));
    }
    if(path==='/smoke.js'){
      res.setHeader('Content-Type','text/javascript');
      return res.end(`
        const network=window.fetch;
        let saved=false;
        window.fetch=async (url,options)=>{
          const s=String(url);
          if(s.includes('/token')) return Response.json({access_token:'fixture'});
          if(s.includes('/user')) return Response.json({id:'fixture',email:'test@example.org'});
          if(s.includes('/account_approvals')) return Response.json([{status:'owner'}]);
          if(options.method==='POST') {saved=true;return Response.json([{name:'fuel.js',revision:'test'}]);}
          return Response.json([]);
        };
        const wait=async predicate=>{
          for(let i=0;i<200;i++){if(predicate())return;await new Promise(r=>setTimeout(r,40));}
          throw Error('Timeout: '+document.body.innerText.slice(-280));
        };
        const id=x=>document.getElementById(x);
        async function run(){
          location.hash='#/studio';
          await import('./assets/js/app.js');
          id('signin-email').value='test@example.org';
          id('signin-password').value='example-test';
          id('password-submit').click();
          await wait(()=>id('run-js'));
          id('save-js').click();
          await wait(()=>saved && !id('save-js').disabled);
          id('run-js').click();
          await wait(()=>id('log-js').textContent.includes('300.00'));
          if(document.documentElement.scrollWidth>innerWidth+2) throw Error('horizontal overflow');
          location.hash='#/osint';
          await wait(()=>id('link-check'));
          id('link-check').querySelector('input').value='https://example.org/?utm_source=test';
          id('link-check').querySelector('button').click();
          if(!id('link-check').innerText.includes('example.org'))throw Error('OSINT output');
          return 'ok';
        }
        run().catch(e=>String(e)).then(x=>network('/result?'+encodeURIComponent(x)));
      `);
    }
    if(!/^\/assets\/[a-zA-Z0-9_/-]+\.(css|js|html)$/.test(path)||!existsSync('.'+path)){res.statusCode=404;return res.end();}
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
    rmSync(dir,{recursive:true,force:true,maxRetries:8,retryDelay:150});
  });
  proc.on('exit',code=>finish('Chrome exited '+code));
  assert.equal(await result,'ok');
});