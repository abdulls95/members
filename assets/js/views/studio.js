import { html } from '../core/ui.js';
import { getLang } from '../core/i18n.js';
import { scripts, filename } from '../core/scripts.js';
import { getSignedInUser } from '../core/auth-client.js';
const tr = (ar,en) => getLang()==='ar' ? ar : en;
const sample = `// CORNOD • JavaScript
const routes = [
  { city: "Detroit", miles: 180 },
  { city: "Laredo", miles: 420 }
];

const miles = routes.reduce((n, r) => n + r.miles, 0);
const gallons = miles / 7;
console.log("Miles:", miles);
console.log("Fuel:", gallons.toFixed(1), "gal");
console.log("Cost: $" + (gallons * 3.5).toFixed(2));`;
// Unsaved drafts survive route changes only within this signed-in session.
const drafts = new WeakMap();
export const studio = {
  render: () => html`<section class="studio">
    <div class="eyebrow">CORNOD / STUDIO</div>
    <div class="studio-bar"><h1>${tr('محرر البرمجة','Code studio')}</h1>
    <button class="btn primary" id="run-js">▶ &nbsp; ${tr('تشغيل','Run')}</button></div>
    <p>${tr('شغّل JavaScript في المتصفح. احفظ ملفاتك في حسابك بدون كلمات مرور أو مفاتيح خاصة.','Run JavaScript in this browser. Save files in your account without passwords or private keys.')}</p>
    <div class="studio-grid">
      <div class="card accent">
        <div class="studio-bar">
          <select class="input" id="saved-js" aria-label="${tr('ملفاتي','My files')}"></select>
          <button class="btn sm" id="new-js">＋ ${tr('جديد','New')}</button>
          <button class="btn sm" id="demo-js">${tr('مثال','Example')}</button>
        </div>
        <div class="studio-bar">
          <input dir="ltr" class="input" id="name-js" maxlength="63" aria-label="${tr('اسم الملف','Filename')}" spellcheck="false">
          <button class="btn sm" id="save-js">${tr('حفظ','Save')}</button>
          <button class="btn sm ghost" id="export-js">${tr('تنزيل','Download')}</button>
          <button class="btn sm ghost" id="delete-js" hidden>${tr('حذف','Delete')}</button>
        </div>
        <div class="source-pad" dir="ltr">
          <pre id="lines-js" aria-hidden="true"></pre>
          <textarea id="source-js" aria-label="JavaScript" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off" wrap="off"></textarea>
        </div>
        <div class="studio-bar meta"><span id="cloud-js" role="status"></span><span dir="ltr" id="size-js"></span></div>
      </div>
      <div class="card console-js">
        <div class="studio-bar"><strong>${tr('الناتج','Output')}</strong>
          <button id="stop-js" class="btn sm" disabled>${tr('إيقاف','Stop')}</button></div>
        <pre dir="ltr" id="log-js" aria-live="polite"></pre>
        <div class="meta" id="time-js">JavaScript · 5s</div>
      </div>
    </div>
  </section>`,
  mount(root) {
    const el = name => root.querySelector('#'+name+'-js');
    const source=el('source'), name=el('name'), list=el('saved'), status=el('cloud'), log=el('log');
    const user=getSignedInUser();
    let doc=drafts.get(user) || {source:sample,name:'fuel.js'}, active=true, frame, limit, start;
    let busy=false;
    function measure() {
      el('lines').textContent=source.value.split('\n').map((_,i)=>i+1).join('\n');
      el('lines').scrollTop=source.scrollTop;
      el('size').textContent=new Blob([source.value]).size+' B / 64 KiB';
      el('delete').hidden=!doc.revision;
    }
    function open(file) {
      doc=file;
      drafts.set(user,doc);
      name.value=doc.name;
      source.value=doc.source;
      status.textContent=doc.dirty ? tr('غير محفوظ','Unsaved') : doc.revision ? tr('محفوظ','Saved') : '';
      stop('');
      log.textContent=tr('اضغط تشغيل أو Ctrl + Enter','Press Run or Ctrl + Enter');
      measure();
    }
    function change() {
      doc.dirty=true;
      doc.name=name.value;
      doc.source=source.value;
      status.textContent=tr('غير محفوظ','Unsaved');
      measure();
    }
    function discard() { return !doc.dirty || confirm(tr('تجاهل التغييرات غير المحفوظة؟','Discard unsaved changes?')); }
    function stop(message) {
      clearTimeout(limit);
      frame?.remove();
      frame=null;
      el('run').disabled=false;
      el('stop').disabled=true;
      el('time').textContent=message || 'JavaScript · 5s';
    }
    function receive(e) {
      if (!frame || e.source!==frame.contentWindow || e.origin!=='null') return;
      const {kind,text}=e.data || {};
      if (kind==='ready') frame.contentWindow.postMessage(frame.input,'*');
      if (kind==='line' || kind==='error') log.textContent+=String(text).slice(0,2048)+'\n';
      if (kind==='done' || kind==='error') stop((kind==='done'?tr('اكتمل','Completed'):tr('خطأ','Error'))+' · '+Math.round(performance.now()-start)+' ms');
    }
    const tooBig=()=>new Blob([source.value]).size>65536;
    function run() {
      if (frame) return;
      if (tooBig()) { status.textContent=tr('حجم الملف يتجاوز 64 كيلوبايت','File exceeds 64 KiB'); return; }
      log.textContent='';
      start=performance.now();
      el('run').disabled=true;
      el('stop').disabled=false;
      el('time').textContent=tr('قيد التشغيل…','Running…');
      frame=document.createElement('iframe');
      frame.hidden=true;
      frame.setAttribute('sandbox','allow-scripts');
      frame.input=source.value;
      frame.src='./assets/runner.html';
      limit=setTimeout(()=>stop(tr('توقف بعد 5 ثوانٍ','Stopped after 5 seconds')),5000);
      root.append(frame);
    }
    async function cloud(task) {
      if (busy) return;
      busy=true;
      const controls=[name,source,list,el('new'),el('demo'),el('save'),el('delete')];
      controls.forEach(c=>c.disabled=true);
      try { await task(); }
      catch(e) {
        status.textContent=({
          conflict:tr('الملف موجود أو تغيّر. احفظ باسم آخر أو افتح أحدث نسخة.','File exists or changed. Save under a new name or reopen.'),
          name:tr('استخدم حروفًا إنجليزية وأرقامًا وشرطات، حتى 60 حرفًا.','Use letters, digits or dashes, up to 60 characters.'),
          expired:tr('انتهت الجلسة. نزّل نسخة قبل تسجيل الدخول.','Session expired. Download a copy before signing in.')
        })[e.message] || tr('تعذّر الاتصال بالتخزين. يمكنك تنزيل نسخة.','Storage unavailable. You can download a copy.');
      } finally { controls.forEach(c=>c.disabled=false); busy=false; }
    }
    async function refresh() {
      const items=await scripts();
      list.replaceChildren(new Option(tr('ملفاتي','My files')+' ('+items.length+')',''),...items.map(f=>new Option(f.name,f.name)));
    }
    name.oninput=source.oninput=change;
    source.onscroll=()=>{el('lines').scrollTop=source.scrollTop;};
    source.onkeydown=e=>{if ((e.ctrlKey || e.metaKey) && e.key==='Enter') {e.preventDefault();run();}};
    el('run').onclick=run;
    el('stop').onclick=()=>stop(tr('أُوقف','Stopped'));
    el('new').onclick=()=>{if(discard()) open({name:'main.js',source:''});};
    el('demo').onclick=()=>{if(discard()) open({name:'fuel.js',source:sample});};
    list.onchange=()=>{
      const next=list.value;
      list.value='';
      if (next && discard()) cloud(async()=>{
        const [row]=await scripts('GET',next);
        if(active) open({...row,original:row.name});
      });
    };
    el('save').onclick=()=>cloud(async()=>{
      if (tooBig()) { status.textContent=tr('تجاوزت 64 كيلوبايت','Over 64 KiB'); return; }
      const key=filename(name.value);
      const [saved]=await scripts(key===doc.original?'PATCH':'POST',key,source.value,doc.revision);
      if (!active) return;
      Object.assign(doc,saved,{original:key,dirty:false});
      name.value=key;
      measure();
      status.textContent=tr('حُفظ في حسابك','Saved to account');
      await refresh();
    });
    el('delete').onclick=()=>cloud(async()=>{
      if(!doc.revision || !confirm(tr('حذف الملف وتجاهل تعديلاته؟ ','Delete file and discard changes? ')+doc.original)) return;
      await scripts('DELETE',doc.original,'',doc.revision);
      if(active) {open({name:'main.js',source:''});await refresh();}
    });
    el('export').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([source.value],{type:'text/plain'}));
      try {a.download=filename(name.value);} catch {a.download='main.js';}
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),15000);
    };
    window.addEventListener('message',receive);
    open(doc);
    list.append(new Option(tr('ملفاتي','My files'),''));
    refresh().catch(()=>{status.textContent=tr('التخزين غير متاح حاليًا','Storage unavailable');});
    return ()=>{active=false;stop('');window.removeEventListener('message',receive);};
  }
};