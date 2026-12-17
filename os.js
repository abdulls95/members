import {sources,collect,jpegInfo,directory} from './sources.js?v=3';
import * as auth from './auth-client.js?v=4';
import * as access from './access-client.js?v=4';
import {AUTH} from './auth-config.js';
import {suggest,digestNotes,esc as e,handle,domain,link,hash} from './utils.js';
let ar=localStorage.getItem('osintar.lang')!=='en', serial=0, cleanup=()=>{}, activeId='';
const t=(a,b)=>ar?a:b, $=id=>document.getElementById(id), root=$('root');
const nav=(path,text)=>'<a class="'+(route()===path?'on':'')+'" href="#'+path+'">'+e(text)+'</a>';
const route=()=>location.hash.slice(1).split('/')[0]||'home';
const button=(id,label,cls='')=>'<button type="button" id="'+id+'" class="'+cls+'">'+e(label)+'</button>';
const out=(url,name)=>'<a class="button" target="_blank" rel="noopener noreferrer" href="'+e(url)+'">'+e(name)+' ↗</a>';
const note=msg=>{if($('notice'))$('notice').textContent=msg};
const notice='<div role="status" id="notice"></div>';
const field=(id,title,type='text',more='')=>'<label>'+e(title)+'<input id="'+id+'" type="'+type+'" '+more+'></label>';
const submit=label=>'<button class="primary" type="submit">'+e(label)+'</button>';
function error(err){
 note(({invalid:t('راجع القيمة المدخلة.','Check the input.'),conflict:t('تغيّر الملف. أعد فتحه قبل الحفظ.','Reopen the changed case before saving.'),expired:t('انتهت الجلسة. سجّل الدخول مجددًا.','Please sign in again.'),size:t('بلغ الملف حد التخزين. افتح تحقيقًا جديدًا.','Case full. Start another case.')})[err.message]||t('تعذّر إتمام الطلب. راجع الاتصال أو سجّل الدخول مجددًا.','Request failed. Check the connection or sign in again.'));
}
function bind(id,fn,form=false){
 const el=$(id), stamp=serial;
 el[form?'onsubmit':'onclick']=async event=>{
  event.preventDefault();
  const b=form?el.querySelector('[type=submit]'):el;
  if(b.disabled)return;
  b.disabled=true; note('');
  try{await fn()}catch(err){if(serial===stamp)error(err)}finally{b.disabled=false}
 };
}
function go(path){if(location.hash==='#'+path)render();else location.hash=path}
function login(){
 root.innerHTML='<div class="login"><section class="hero"><small>OSINTAR / 01</small><h1>'+t('من المعلومة إلى الدليل','From lead to evidence')+'</h1><p>'+t('ابحث في المصادر العامة، افحص الوسائط، ورتّب نتائجك في ملف خاص.','Research public sources, inspect media and document your findings privately.')+'</p><svg class="radar" viewBox="0 0 240 210" fill="none" stroke="#57e2c4"><g opacity=".35"><circle cx="120" cy="110" r="87"/><circle cx="120" cy="110" r="61"/><circle cx="120" cy="110" r="33"/><path d="M15 110h210M120 12v192M58 49l124 122M58 171L182 49"/></g><path d="M47 139L92 80L127 118L175 58L197 124L140 167Z" stroke-width="1.4"/><g fill="#57e2c4">'+[[47,139],[92,80],[127,118],[175,58],[197,124],[140,167]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4"/>').join('')+'</g></svg></section><form class="panel" id="login"><h2 id="title">'+t('تسجيل الدخول','Sign in')+'</h2>'+field('mail',t('البريد الإلكتروني','Email'),'email','dir="ltr" autocomplete="email" required')+field('pw',t('كلمة المرور','Password'),'password','autocomplete="current-password" dir="ltr" required maxlength="128"')+'<button class="primary wide" type="submit" id="enter">'+t('دخول','Sign in')+'</button>'+notice+'<div class="line">'+button('recover',t('نسيت كلمة المرور؟','Forgot password?'),'lite')+button('toggle',t('طلب حساب','Request account'),'lite')+'</div></form></div>';
 let signup=false;
 bind('toggle',()=>{signup=!signup;$('pw').minLength=signup?12:1;$('pw').autocomplete=signup?'new-password':'current-password';$('title').textContent=$('enter').textContent=signup?t('طلب حساب','Request account'):t('دخول','Sign in');$('toggle').textContent=signup?t('العودة للدخول','Back to sign in'):t('طلب حساب','Request account');if(signup)note(t('12 حرفًا على الأقل. يتطلب الدخول موافقة المالك.','12 characters minimum. Owner approval required.'))});
 bind('login',async()=>{try{
 if(signup){const x=await auth.signUpWithPassword($('mail').value,$('pw').value);if(x.needsConfirmation)note(t('راجع بريدك لتأكيد الحساب.','Check your inbox for confirmation.'))}
 else await auth.signInWithPassword($('mail').value,$('pw').value);
 }catch{note(t('تعذّر الدخول. تأكد من البريد وكلمة المرور وتفعيل الحساب.','Check email, password and confirmation.'))}},true);
 bind('recover',async()=>{if(!$('mail').reportValidity())return;await auth.requestPasswordReset($('mail').value);note(t('راجع بريدك وافتح الرابط لتغيير كلمة المرور من حسابي.','Check your inbox and change the password under Account.'))});
}
function account(owner,allowed){
 root.innerHTML='<section class="panel"><h2>'+e(auth.getSignedInUser().email)+'</h2><p>'+ (owner?t('مالك المنصة','Owner'):allowed?t('معتمد','Approved'):e(access.getAccessStatus()))+'</p>'+(!allowed?button('retry',t('تحديث حالة الطلب','Check approval')):'')+button('logout',t('خروج','Sign out'))+'<form id="password" class="line">'+field('newpw',t('كلمة مرور جديدة','New password'),'password','autocomplete="new-password" minlength="12" maxlength="128" required')+submit(t('تغيير كلمة المرور','Change password'))+'</form>'+notice+'</section><div id="requests"></div>';
 bind('logout',()=>{activeId='';return auth.signOut()});
 if(!allowed)bind('retry',()=>access.checkAccess());
 bind('password',async()=>{await auth.updatePassword($('newpw').value);$('newpw').value='';note(t('تم التغيير','Updated'))},true);
 if(owner){
 const host=$('requests');
 access.listAccountRequests().then(rows=>{
 host.innerHTML='<h2>'+t('إدارة الحسابات','Accounts')+'</h2>'+rows.map((r,i)=>'<article>'+e(r.email)+' · '+e(r.status)+'<div class="row">'+button('ok'+i,t('موافقة','Approve'))+button('no'+i,t('رفض','Reject'))+'</div></article>').join('');
 if(host.isConnected)rows.forEach((r,i)=>['ok','no'].forEach(k=>bind(k+i,async()=>{if(confirm(r.email+' · '+$(k+i).textContent+'?')){await access.reviewAccount(r.user_id,k==='ok'?'approved':'rejected');render()}})));
 }).catch(error);
 }
}
async function db(method='GET',id='',data,version){
 const url=new URL(AUTH.origin+'/rest/v1/osintar_cases');
 url.searchParams.set('select',id?'*':'id,title,updated_at');
 if(id)url.searchParams.set('id','eq.'+id);
 if(version)url.searchParams.set('version','eq.'+version);
 if(method==='GET')url.searchParams.set('order','updated_at.desc');
 if(method==='PATCH'){data={...data,version:crypto.randomUUID(),updated_at:new Date().toISOString()}}
 if(data&&new Blob([JSON.stringify(data)]).size>490000)throw Error('size');
 const res=await fetch(url,{method,body:JSON.stringify(data),headers:{apikey:AUTH.publishableKey,Authorization:'Bearer '+auth.getAccessToken(),'Content-Type':'application/json',Prefer:'return=representation'},cache:'no-store',credentials:'omit'});
 if(!res.ok)throw Error(res.status===401?'expired':'network');
 const rows=await res.json();
 if(id&&!rows.length)throw Error('conflict');
 return rows;
}
const tools=()=>[
 ['user',t('اسم مستخدم','Username'),t('بيانات عامة وروابط حسابات محتملة','Public data and possible profiles'),'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 7 0 0 1 16 0'],
 ['email',t('بريد إلكتروني','Email'),t('نطاق البريد وسجلات الاستقبال','Domain and mail records'),'M3 5h18v14H3zM3 6l9 7 9-7'],
 ['link',t('رابط أو موقع','Link or site'),t('تفكيك الرابط وفحص المصدر','Inspect a source URL'),'M10 14l4-4M7 12l-2 2a4 4 0 0 0 6 6l3-3M17 12l2-2a4 4 0 0 0-6-6l-3 3'],
 ['media',t('صور وفيديو','Photos & video'),t('الأبعاد واللقطات وبصمة الملف','Dimensions, frames and file hash'),'M3 4h18v16H3zM3 16l6-6 6 6 3-3 3 3M16 8h1'],
 ['news',t('الأخبار','News'),t('مقارنة المصادر وتدقيق الادعاءات','Compare coverage and fact checks'),'M4 3h16v18H4zM8 8h8M8 12h8M8 16h5'],
 ['org',t('شركات وأماكن','Companies & places'),t('سجلات عامة وخرائط','Public records and maps'),'M4 21V4h11v17M15 10h5v11M2 21h20M8 8h3M8 12h3M8 16h3']
];
let pendingSearch;
function home(){
 root.innerHTML='<div class="hero"><small>OSINTAR / RESEARCH</small><h1>'+t('وش تبي تتحقّق منه؟','What are you checking?')+'</h1><p>'+t('اختر نوع البحث. راجع المصدر قبل اعتماد أي نتيجة.','Select a tool. Verify each source before drawing conclusions.')+'</p><form id="quick" class="row"><input id="term" dir="auto" required maxlength="1500" placeholder="'+t('يوزر، بريد، رابط، خبر أو اسم شركة','Username, email, URL, claim or company')+'"><select id="intent" aria-label="Search type">'+tools().filter(r=>r[0]!=='media').map(([key,title])=>'<option value="'+key+'">'+title+'</option>').join('')+'</select>'+submit(t('متابعة','Continue'))+'</form><p class="hint">'+t('راجع المصدر في الخطوة التالية قبل إرسال البحث.','Review the source before submitting.')+'</p><a href="#cases" class="button primary">＋ '+t('ملف تحقيق','Case file')+'</a> <a class="button" href="#directory">'+t('دليل المصادر','Source directory')+' · '+directory.length+'</a></div><div class="grid">'+tools().map(([id,label,desc,path],i)=>'<a href="#'+id+'" class="tile"><small>0'+(i+1)+'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="'+path+'"/></svg></small><h2>'+label+'</h2><p>'+desc+'</p></a>').join('')+'</div>';
 $('term').oninput=()=>{$('intent').value=suggest($('term').value)};
 bind('quick',()=>{
  const key=$('intent').value;
  let val=$('term').value.trim();
  if(!val)return;
  if(key==='link'&&!/^https?:\/\//i.test(val))val='https://'+val;
  pendingSearch={key,val};go(key);
 },true);
}
const query=encodeURIComponent;
async function lookup(url){
 const res=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(8500)});
 if(!res.ok)throw Error(String(res.status));
 return res.json();
}
function tool([id,label]){
 const info={
 user:t('يرسل البحث اليوزر إلى TikTok وWikidata وGitHub وGitLab وBluesky وHacker News حسب تنسيقه. إنستغرام وX عبر سجلات Wikidata فقط.','Checks compatible handles via TikTok, Wikidata, GitHub, GitLab, Bluesky and Hacker News. Instagram and X use public Wikidata records only.'),
 email:t('نرسل النطاق بعد @ فقط إلى Google DNS. لا نرسل عنوان البريد كاملًا.','Only the domain after @ goes to Google DNS.'),
 link:t('فحص محلي دون زيارة الرابط. لا يضمن سلامة الموقع.','Local analysis without visiting the site. Does not guarantee safety.'),
 media:t('معالجة محلية حتى 64 ميجابايت. نحفظ وصف النتيجة فقط عند اختيارك.','Local processing up to 64 MiB. Save only the result description.'),
 news:t('ترسل عبارة البحث إلى ويكي الأخبار وويكيبيديا. راجع التاريخ والمصادر الأصلية.','Searches Wikinews and Wikipedia. Verify against primary sources.'),
 org:t('البحث عن شركات أو أماكن عامة يرسل العبارة إلى Wikidata وOpen-Meteo.','Search public businesses or places via Wikidata and Open-Meteo.')
 };
 const hint={user:'@username',email:'name@example.com',link:'https://example.org',news:t('نص الخبر','Claim'),org:t('اسم أو عنوان عام','Business or landmark')};
 root.innerHTML='<section class="panel">'+nav('home',t('‹ أدوات البحث','‹ All tools'))+'<h1>'+label+'</h1><p>'+info[id]+'</p><form class="row" id="search"><input id="value" required aria-label="'+label+'" '+(id==='media'?'type="file" accept="image/*,video/*"':'maxlength="1500" dir="auto" placeholder="'+hint[id]+'"')+'>'+submit(t('بحث وفحص','Search'))+'</form>'+notice+'</section><div id="result"></div>';
 if(pendingSearch?.key===id)$('value').value=pendingSearch.val;
 pendingSearch=null;
 let blob;
 cleanup=()=>{if(blob)URL.revokeObjectURL(blob)};
 bind('search',async()=>{
 const box=$('result'), value=$('value').value.trim();
 if(!value)throw Error('invalid');
 box.innerHTML='<p>'+t('جارٍ الفحص…','Working…')+'</p>';
 let title=label,body='',url='',links=[],media=null,extra='';
 try{
 if(id==='user'){
 const who=handle(value);title+=' · @'+who;
 links=['https://www.instagram.com/','https://x.com/','https://www.tiktok.com/@','https://www.youtube.com/@','https://github.com/'].map((base,i)=>out(base+query(who),['Instagram','X','TikTok','YouTube','GitHub'][i]));
 extra=t('روابط محتملة. تطابق الاسم لا يثبت الهوية. الموقع يكتبه صاحب الحساب وقد لا يكون دقيقًا.','Possible matches only. A matching name does not establish identity. Location is self-reported.');
 body=t('روابط لفتح الحسابات يدويًا','Manual profile links');
  }else if(id==='email'){
 const d=domain(value);title+=' · '+d;
 url='https://dns.google/resolve?type=MX&name='+query(d);
 extra=t('السجلات تخص النطاق ولا تثبت وجود صندوق البريد أو هوية صاحبه. لفحص تسريبات بريدك أدخله بنفسك في الخدمة الخارجية.','MX records cannot confirm a mailbox or identify its owner. Enter your own address separately to check breaches.');
 links=[out('https://haveibeenpwned.com/','Have I Been Pwned'),out('https://lookup.icann.org/en/lookup?name='+query(d),'ICANN')];
 try{const dns=await lookup(url);
 body=dns.Status===3?t('النطاق غير موجود بحسب الاستعلام','Domain not found'):dns.Status!==0?t('تعذّر الاستعلام','Lookup failed'):'MX · '+d+'\n'+((dns.Answer||[]).filter(x=>x.type===15).map(x=>x.data).join('\n')||t('لا سجلات MX ظاهرة','No MX records returned'));
 }catch{body=t('تعذّر تحميل سجلات البريد.','Mail records unavailable.')}
 }else if(id==='link'){
 let u;try{u=link(value)}catch{throw Error('invalid')}
 title+=' · '+u.hostname;
 body=[t('المضيف','Host')+' — '+u.hostname,t('المسار','Path')+' — '+u.pathname,t('أسماء المعاملات','Parameter names')+' — '+[...u.searchParams.keys()].join(', '),t('بعد إزالة بيانات الدخول ومعرّفات التتبع الشائعة','Common trackers and credentials removed'),u.href].join('\n');
 url=u.origin;
 extra=t('راجع النص قبل الحفظ. بعض الروابط تحمل رموزًا خاصة.','Review before saving. Some URLs contain private tokens.');
 links=[out('https://web.archive.org/web/*/'+u.origin,'Wayback Machine'),out('https://lookup.icann.org/en/lookup?name='+query(u.hostname),'ICANN')];
 }else if(id==='media'){
 const f=$('value').files[0];if(!f||f.size>67108864||!/^image|^video/.test(f.type))throw Error('invalid');
 const video=f.type.startsWith('video');
 media=document.createElement(video?'video':'img');if(blob)URL.revokeObjectURL(blob);blob=URL.createObjectURL(f);
 if(video){media.controls=true;media.playsInline=true}
 const ready=new Promise(resolve=>{media[video?'onloadedmetadata':'onload']=()=>resolve(true);media.onerror=()=>resolve(false);setTimeout(()=>resolve(false),6000)});
 media.src=blob;const buffer=await f.arrayBuffer();const digest=await hash(buffer);const meta=jpegInfo(buffer);const ok=await ready;
 title+=' · '+f.name;
 body=f.type+' · '+f.size+' B\n'+(ok?(video?media.videoWidth+' × '+media.videoHeight+' · '+media.duration.toFixed(1)+' s':media.naturalWidth+' × '+media.naturalHeight):t('المعاينة غير مدعومة','Preview unsupported'))+'\nSHA-256\n'+digest;
 if(f.type==='image/jpeg'){const labels={make:t('الصانع','Make'),model:t('الطراز','Model'),software:t('البرنامج','Software'),taken:t('وقت الالتقاط','Capture time'),modified:t('التعديل','Modified')};body+='\n\nEXIF\n'+(Object.entries(meta).map(([k,v])=>labels[k]+' · '+v).join('\n')||t('لا توجد حقول مدعومة','No supported fields'));}
 extra=t('البصمة لمقارنة النسخ. البحث العكسي يتطلب رفع الصورة بنفسك للخدمة الخارجية.','Hashes compare copies. Reverse search requires a separate upload to the provider.');
 links=[out('https://images.google.com/','Google Images'),out('https://tineye.com/','TinEye')];
 if(!ok)media=null;
 }else{
 const v=query(value);body=value;
 const targets=id==='news'?[['Google News','https://news.google.com/search?q='],['Fact Check Explorer','https://toolbox.google.com/factcheck/explorer/search/'],['Bing','https://www.bing.com/search?q=']]:[['OpenCorporates','https://opencorporates.com/companies?q='],['Google Maps','https://www.google.com/maps/search/?api=1&query='],['OpenStreetMap','https://www.openstreetmap.org/search?query=']];
 links=targets.map(([n,u])=>out(u+v,n));extra=t('اختصارات بحث خارجية. أضف رابط المصدر بعد مراجعته.','External searches. Add a source after reviewing it.');
 }
 }catch(err){box.replaceChildren();throw err}
 if(!box.isConnected)return;
 box.innerHTML='<article class="edge"><h2>'+e(title)+'</h2><pre>'+e(body)+'</pre><p>'+e(extra)+'</p><div class="links">'+links.join('')+'</div><div id="save" class="line"></div></article>';
 if(media){box.querySelector('pre').before(media);if(media.tagName==='VIDEO'){
 const snap=document.createElement('button');snap.textContent=t('حفظ لقطة من الفيديو','Save frame');
 media.after(snap);snap.onclick=()=>{if(media.readyState<2){note(t('شغّل الفيديو أولًا','Play the video first'));return}
 const c=document.createElement('canvas');c.width=media.videoWidth;c.height=media.videoHeight;c.getContext('2d').drawImage(media,0,0);
 const a=document.createElement('a');a.href=c.toDataURL('image/jpeg',0.93);a.download='frame.jpg';a.click()};
 }}
 const moreHost=document.createElement('div');
 if(id==='user')box.querySelector('article').before(moreHost);else box.querySelector('article').after(moreHost);
 if(id==='link'){
  moreHost.innerHTML=button('archive',t('إرسال اسم المضيف فقط لفحص أرشيف الإنترنت','Send hostname only to check Internet Archive'));
  bind('archive',()=>{moreHost.replaceChildren();more(moreHost,sources(id,url,ar))});
 }else more(moreHost,sources(id,id==='user'?handle(value):value,ar));
 await editor($('save'),{body:id==='user'?title:title+'\n'+body,url});
 },true);
}
async function editor(host,seed={},existing){
 const rows=existing?[existing]:await db();
 if(!host.isConnected)return;
 host.innerHTML='<form id="entry"><h3>'+t('توثيق النتيجة','Document finding')+'</h3>'+(!existing?'<select id="target" aria-label="Case"><option value="">＋ '+t('تحقيق جديد','New case')+'</option>'+rows.map(r=>'<option value="'+e(r.id)+'" '+(r.id===activeId?'selected':'')+'>'+e(r.title)+'</option>').join('')+'</select>'+field('newtitle',t('اسم التحقيق','Case name'),'text','required maxlength="100"'):'')+field('source',t('رابط المصدر','Source URL'),'url','dir="ltr" maxlength="1800"')+'<label>'+t('النتيجة وملاحظاتك','Finding and notes')+'<textarea id="text" required maxlength="10000" rows="4" dir="auto">'+e(seed.body)+'</textarea></label>'+field('group',t('وسم الربط بين الأدلة (اختياري)','Common evidence tag (optional)'),'text','maxlength="80"')+'<select id="level" aria-label="Verification"><option>'+t('يحتاج تحقق','Unverified')+'</option><option>'+t('مؤكد بمراجعتي','Verified by me')+'</option><option>'+t('مستبعد','Dismissed')+'</option></select>'+submit(t('حفظ في التحقيق','Save to case'))+'<p id="saved" role="status"></p></form>';
 $('source').value=seed.url||'';$('entry').oninput=()=>{$('entry').dataset.changed='1'};
 if(!existing){const toggle=()=>{$('newtitle').disabled=!!$('target').value;$('newtitle').parentElement.hidden=!!$('target').value};$('target').onchange=toggle;toggle()}
 bind('entry',async()=>{
 const id=existing?.id||$('target')?.value;
 const row={body:$('text').value,group:$('group').value.trim(),level:$('level').value,at:new Date().toISOString(),url:$('source').value?link($('source').value).href:''};
 const title=$('newtitle')?.value.trim();
 const user=auth.getSignedInUser();
 if(!id&&!title)throw Error('invalid');
 const file=existing||(id?(await db('GET',id))[0]:null);
 if(user!==auth.getSignedInUser())return;
 const edit=host.querySelector('form').dataset.edit;
 const entries=file?(edit===undefined?[row,...file.entries]:file.entries.map((v,i)=>String(i)===edit?{...row,at:v.at,edited:new Date().toISOString()}:v)):[row];
 const [saved]=file?await db('PATCH',id,{entries},file.version):await db('POST','',{title,entries:[row]});
 if(host.isConnected){activeId=saved.id;go('cases/'+saved.id)}
 },true);
}
async function cases(){
 const id=location.hash.split('/')[1];
 if(id&&!/^[a-z0-9-]+$/i.test(id)){go('cases');return}
 const stamp=serial;
 root.innerHTML='<h1>'+t('تحقيقاتي','My cases')+'</h1>'+notice+'<div id="files"></div>';
 const rows=await db('GET',id||'');
 if(stamp!==serial)return;
 if(!id){
 $('files').innerHTML='<form id="create" class="row panel"><input id="title" maxlength="100" required placeholder="'+t('اسم التحقيق','Case name')+'">'+submit(t('فتح تحقيق','New case'))+'</form>'+rows.map(r=>'<article><a href="#cases/'+e(r.id)+'">'+e(r.title)+' ↗</a><p>'+e(new Date(r.updated_at).toLocaleString())+'</p></article>').join('');
 bind('create',async()=>{const title=$('title').value.trim();if(!title)throw Error('invalid');const [r]=await db('POST','',{title});if(stamp===serial)go('cases/'+r.id)},true);return;
 }
 const file=rows[0];activeId=file.id;
 const tags=new Map();
 file.entries.forEach((v,i)=>{if(v.group)tags.set(v.group,[...(tags.get(v.group)||[]),i+1])});
 const groups=[...tags.entries()].filter(([,ids])=>ids.length>1);
 $('files').innerHTML='<section class="hero"><small>OSINTAR / REPORT</small><h1>'+e(file.title)+'</h1><p>'+file.entries.length+' · '+t('نتائج مسجلة','Findings')+'</p><div class="links noprint">'+nav('home',t('إضافة من الأدوات','Add from tools'))+button('print',t('طباعة / PDF','Print / PDF'),'primary')+button('remove',t('حذف التحقيق','Delete case'))+'</div></section><details class="panel"><summary>'+t('إضافة دليل يدويًا','Add evidence manually')+'</summary><div id="entryHost"></div></details>'+
 (groups.length?'<section class="panel"><h2>'+t('روابط حسب الوسم','Shared evidence tags')+'</h2>'+groups.map(([k,ids])=>'<p>'+e(k)+' · '+ids.map(i=>'<a href="#cases/'+id+'" data-jump="'+i+'">#'+i+'</a>').join(' ─ ')+'</p>').join('')+'</section>':'')+
 file.entries.map((v,i)=>'<article class="edge" id="proof'+(i+1)+'"><span class="pill">#'+(i+1)+' · '+e(v.level)+'</span> '+e(v.group)+'<pre>'+e(v.body)+'</pre>'+(v.url&&/^https?:\/\//.test(v.url)?'<a target="_blank" rel="noreferrer noopener" href="'+e(v.url)+'">'+e(v.url)+'</a>':'')+'<p>'+e(new Date(v.at).toLocaleString())+'</p>'+button('drop'+i,t('حذف النتيجة','Remove finding'),'lite')+'</article>').join('');
 root.querySelectorAll('[data-jump]').forEach(a=>a.onclick=ev=>{ev.preventDefault();$('proof'+a.dataset.jump).scrollIntoView()});
 bind('print',()=>window.print());
 bind('remove',async()=>{if(confirm(t('حذف التحقيق بكل نتائجه؟','Delete case and all findings?'))){await db('DELETE',id,undefined,file.version);activeId='';go('cases')}});
 file.entries.forEach((_,i)=>bind('drop'+i,async()=>{if(confirm(t('حذف هذه النتيجة؟','Delete finding?'))){await db('PATCH',id,{entries:file.entries.filter((_,j)=>i!==j)},file.version);if(stamp===serial)render()}}));
 await editor($('entryHost'),{},file);if(stamp===serial)reportActions(file);
}
function render(){
 serial++;cleanup();cleanup=()=>{};
 document.documentElement.dir=ar?'rtl':'ltr';document.documentElement.lang=ar?'ar':'en';$('lang').textContent=ar?'EN':'عربي';
 const s=access.getAccessStatus(),owner=s==='owner',allowed=auth.isSignedIn()&&(owner||s==='approved');
 $('nav').innerHTML=(allowed?nav('home',t('البحث','Research')) +nav('directory',t('الدليل','Directory'))+nav('cases',t('تحقيقاتي','Cases')):'')+(auth.isSignedIn()?nav('account',t('حسابي','Account')):'');
 if(!auth.isSignedIn()){pendingSearch=null;return login();}
 if(!allowed||route()==='account')return account(owner,allowed);
 if(route()==='directory')return library();
 if(route()==='cases')return cases().catch(error);
 const choice=tools().find(x=>x[0]===route());
 if(choice)tool(choice);else home();
}
$('lang').onclick=()=>{ar=!ar;localStorage.setItem('osintar.lang',ar?'ar':'en');render()};
access.onAccessChange(render);
let starting=true;
window.addEventListener('hashchange',()=>{if(starting)return;render();window.scrollTo(0,0)});
function library(){
 root.innerHTML='<section class="hero"><small>OSINTAR / '+directory.length+'</small><h1>'+t('دليل المصادر','Source directory')+'</h1><p>'+t('روابط خارجية. قد تتطلب بعض الخدمات تسجيلًا أو رسومًا.','External services may require registration or fees.')+'</p><div class="row"><input type="search" id="filter" placeholder="'+t('ابحث باسم المصدر أو التصنيف','Search name or category')+'"><select id="section" aria-label="Category"><option value="">'+t('كل الأقسام','All categories')+'</option>'+tools().map(([key,n])=>'<option value="'+key+'">'+n+'</option>').join('')+'</select></div></section><div class="grid" id="resources"></div>';
 function draw(){
  const term=$('filter').value.trim().toLowerCase();
  $('resources').innerHTML=directory.map(([type,name,url])=>{
   const group=tools().find(x=>x[0]===type)[1];
   if(($('section').value&&type!==$('section').value)||!(name+' '+group+' '+url).toLowerCase().includes(term))return '';
   return '<a class="tile" target="_blank" rel="noopener noreferrer" href="'+e(url)+'"><small>'+group+' ↗</small><h2>'+e(name)+'</h2><p dir="ltr">'+new URL(url).hostname+'</p></a>';
  }).join('')||t('لا توجد نتائج','No matches');
 }
 $('section').onchange=$('filter').oninput=draw;draw();
}
async function tiktok(name){
 const res=await fetch(AUTH.origin+'/functions/v1/public-tiktok',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(16500),headers:{apikey:AUTH.publishableKey,Authorization:'Bearer '+auth.getAccessToken(),'Content-Type':'application/json'},body:JSON.stringify({handle:name})});
 if(!res.ok)throw Error(String(res.status));
 return res.json();
}
function more(host,specs){
 if(!specs.length){host.textContent=t("تحقّق يدويًا من هذا التنسيق.","Use the links for this handle format.");return;}
 host.innerHTML='<h2>'+t('نتائج المصادر','Source results')+'</h2><p>'+t('اختَر نتيجة لتعبئة نموذج التوثيق. ظهور الاسم لا يؤكد الهوية أو صحة الخبر.','Select a result to cite it. Matches do not verify identity or accuracy.')+'</p>';
 const cache=new Map();
 const fetchSource=url=>{
  if(!cache.has(url))cache.set(url,url.startsWith('tiktok:')?tiktok(url.slice(7)):lookup(url));
  return cache.get(url);
 };
 const grid=document.createElement('div');grid.className='network';host.append(grid);
 specs.forEach(async spec=>{
  const block=document.createElement('article');grid.append(block);
  block.textContent=spec.name+' …';
  const {rows,state}=await collect(spec,fetchSource);
  if(!block.isConnected)return;
  const message={match:t('نتائج','Results')+' · '+rows.length,empty:t('لا تطابق ظاهر','No public match'),unavailable:t('تعذّر التحقق','Service unavailable'),limit:t('بلغت حد الطلبات','Rate limit')};
  block.innerHTML='<h3>'+e(spec.name)+' <span class="pill">'+message[state]+'</span></h3>';
  if(spec.name.includes('Wikidata')&&!rows.length)block.innerHTML+='<p>'+t('لا يؤكد غياب السجل أن الحساب غير موجود.','A missing record does not rule out a profile.')+'</p>';
  if(spec.manual&&(!rows.length||spec.name.includes('Wikidata')))block.innerHTML+=out(spec.manual,t('تحقق يدوي','Check manually'));
  rows.forEach(r=>{
   const part=document.createElement('div');part.className='line';
   part.innerHTML='<b dir="auto">'+e(r.title)+'</b><pre>'+e(r.details)+'</pre><div class="links">'+out(r.href,t('المصدر','Source'))+'<button>'+t('توثيق هذه النتيجة','Cite this finding')+'</button></div>';
   part.querySelector('button').onclick=()=>{
    if(!$('text')){note(t('انتظر تحميل نموذج الحفظ','Wait for the case editor'));return}
    if($('entry').dataset.changed&&!confirm(t('استبدال مسودة النتيجة؟','Replace draft finding?')))return;
    $('text').value=[spec.name,r.title,r.details].join('\n');$('source').value=r.href;$('level').selectedIndex=0;
    $('entry').dataset.changed='';$('entry').scrollIntoView({block:'center'});
   };block.append(part);
  });
 });
}
function analysis(file){
 const refs=new Map(),tags=new Map(),unknown=[],checked=[],excluded=[];
 file.entries.forEach((v,i)=>{
  const id=i+1;
  if(['مؤكد بمراجعتي','Verified by me'].includes(v.level))checked.push(id);
  else if(['مستبعد','Dismissed'].includes(v.level))excluded.push(id);else unknown.push(id);
  try{const domain=link(v.url).hostname.replace(/^www\./,'');refs.set(domain,[...(refs.get(domain)||[]),id])}catch{}
  if(v.group)tags.set(v.group,[...(tags.get(v.group)||[]),id]);
 });
 const groups=[...refs,...tags].filter(([,ids])=>ids.length>1).slice(0,12);
 const stats=[[refs.size,t('نطاقات','Domains')],[checked.length,t('راجعتها وأكدتها','Verified by you')],[unknown.length,t('تحتاج تحقق','Unverified')],[excluded.length,t('مستبعدة','Dismissed')]];
 const nodes=groups.map(([key,ids])=>{
  const height=Math.max(84,36*Math.min(6,ids.length)), mid=height/2;
  return '<div class="relation"><strong>'+e(key)+'</strong><svg viewBox="0 0 300 '+height+'" role="img" aria-label="'+e(key)+'"><circle cx="36" cy="'+mid+'" r="8" fill="#57e2c4"/>'+ids.slice(0,6).map((n,j)=>{
   const y=(j+0.5)*height/Math.min(6,ids.length);
   return '<path d="M44 '+mid+' C120 '+mid+' 140 '+y+' 222 '+y+'" stroke="#54b9b3" fill="none"/><circle cx="222" cy="'+y+'" r="4" fill="#57e2c4"/><text x="236" y="'+(y+5)+'" fill="currentColor" font-size="14">#'+n+'</text>';
  }).join('')+'</svg><div class="links noprint">'+ids.map(n=>'<button class="jump" data-ref="'+n+'">#'+n+'</button>').join('')+'</div></div>';
 }).join('');
 return '<section class="panel"><h2>'+t('ملخّص التحقيق','Case overview')+'</h2><div class="stats">'+stats.map(([num,caption])=>'<div><b>'+num+'</b>'+caption+'</div>').join('')+'</div>'+
 (file.entries.length?'<p>'+t('نتائج بدون رابط مصدر','Missing source URLs')+' · '+file.entries.filter(v=>!v.url).length+'</p>':'')+
 (nodes?'<h3>'+t('خريطة الترابط','Shared connections')+'</h3><p>'+t('الخطوط تربط النتائج التي تشترك في نطاق أو وسم، ولا تثبت علاقة بين الأشخاص.','Links show shared domains or labels only. They do not establish personal relationships.')+'</p><div class="grid">'+nodes+'</div>':'')+'</section>';
}
function reportActions(file){
 $('files').querySelector('.hero').insertAdjacentHTML('afterend',analysis(file)+'<div class="row panel noprint"><input id="searchnotes" type="search" placeholder="'+t('بحث في النتائج والمصادر','Search findings and sources')+'">'+button('json','JSON ↓')+button('rename',t('تغيير العنوان','Rename'))+'</div>');
 const cards=[...root.querySelectorAll('article.edge')];
 const digest=digestNotes(file.entries);
 if(digest.length){
  const brief=document.createElement('section');brief.className='panel';
  brief.innerHTML='<h2>'+t('مقتطفات التحقيق','Case excerpts')+'</h2><p>'+t('آخر ست نتائج مختلفة غير مستبعدة، بحالة التحقق التي سجّلتها.','Up to six recent distinct findings with your review status, excluding dismissed items.')+'</p>'+digest.map(d=>'<p><span>'+e(d.level)+'</span> · '+e(d.line)+'</p>').join('');
  $('files').querySelector('.hero').after(brief);
  if('Summarizer' in window){
   const action=document.createElement('button');action.className='noprint';action.textContent=t('تلخيص بالذكاء الاصطناعي على الجهاز','On-device AI summary');
   const answer=document.createElement('pre');brief.append(action,answer);
   action.onclick=async()=>{
    action.disabled=true;
    const opts={type:'key-points',format:'plain-text',length:'short',outputLanguage:ar?'ar':'en'};
    let model;
    try{
     if(await window.Summarizer.availability(opts)!=='available')throw Error();
     model=await window.Summarizer.create(opts);
     const summary=await model.summarize(digest.map(x=>x.level+' — '+x.line).join('\n'));
     answer.textContent=t('ملخّص آلي يحتاج مراجعة','AI summary, review required')+'\n'+summary;
    }catch{answer.textContent=t('التلخيص غير متاح لهذه اللغة أو على هذا الجهاز.','On-device summarization unavailable for this device or language.')}
    finally{model?.destroy();action.disabled=false}
   };
  }
 }
 $('searchnotes').oninput=()=>cards.forEach(c=>c.classList.toggle('filtered',!c.textContent.toLowerCase().includes($('searchnotes').value.trim().toLowerCase())));
 root.querySelectorAll('[data-ref]').forEach(b=>b.onclick=()=>{const c=$('proof'+b.dataset.ref);c.classList.remove('filtered');c.scrollIntoView({block:'center'});});
 bind('json',()=>{const a=document.createElement('a');a.download='osintar-report.json';a.href=URL.createObjectURL(new Blob([JSON.stringify({title:file.title,updated:file.updated_at,entries:file.entries},null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)});
 bind('rename',async()=>{const name=prompt(t('اسم التحقيق','Case name'),file.title)?.trim();if(!name)return;if(name.length>100)throw Error('invalid');await db('PATCH',file.id,{title:name},file.version);render()});
 cards.forEach((card,i)=>{
  const btn=document.createElement('button');btn.textContent=t('تعديل','Edit');btn.className='lite';card.append(btn);
  btn.onclick=()=>{
   if($('entry').dataset.changed&&!confirm(t('استبدال التعديل؟','Replace draft?')))return;
   const v=file.entries[i];$('entryHost').closest('details').open=true;$('entry').dataset.edit=String(i);$('entry').dataset.changed='1';
   $('source').value=v.url||'';$('text').value=v.body;$('group').value=v.group||'';
   $('level').selectedIndex=['مؤكد بمراجعتي','Verified by me'].includes(v.level)?1:['مستبعد','Dismissed'].includes(v.level)?2:0;
   $('entry').querySelector('h3').textContent=t('تعديل النتيجة','Edit finding')+' #'+(i+1);
   $('entry').scrollIntoView({block:'center'});
  };
 });
}

const recovery=location.hash.includes('type=recovery');
async function start(){
 root.textContent=t('جارٍ التحقق من الجلسة…','Checking session…');
 const callback=auth.isAuthCallback(location.hash);
 try{
   if(callback)await auth.consumeEmailRedirect();
   else await auth.resumeSession();
   starting=false;
   if(recovery)go('account');
   render();
 }catch(err){
   starting=false;
   render();
   if(callback)note(t('انتهت صلاحية الرابط.','Link expired.'));
   else if([400,401,403].includes(err.status))note(t('انتهت الجلسة. سجّل الدخول مجددًا.','Session expired. Please sign in again.'));
   else note(t('تعذّر التحقق من الجلسة. راجع الاتصال وحدّث الصفحة.','Could not check the session. Check your connection and reload.'));
 }
}
start();
