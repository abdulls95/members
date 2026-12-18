document.body.innerHTML = String.raw`<style>
*{box-sizing:border-box}body{margin:0;font:16px/1.6 Tahoma,Arial,sans-serif;background:#f7f8f5;color:#103e38}button,input,select{font:inherit;color:inherit;border:1px solid #d6e0dc;border-radius:12px;padding:9px 14px;background:white;max-width:100%;cursor:pointer}button{font-weight:bold}button:hover,.active{background:#d6f1e4}header,nav,.row,.brand{display:flex;align-items:center;gap:12px}header{padding:15px 4%;background:#073e38;color:white;justify-content:space-between}header button{background:transparent;border-color:#ffffff40}.brand{font-size:31px;font-weight:900}.brand small{font-size:14px;border-right:1px solid #ffffff40;padding-right:14px;color:#d1e2de}header button:hover,.gold{background:#ffd280;color:#153b34}nav{background:white;padding:14px 4%;border-bottom:1px solid #dae4df;flex-wrap:wrap}nav input{flex:1;min-width:140px;background:#f5f7f5}main{display:grid;grid-template-columns:405px 1fr;height:calc(100dvh - 162px);min-height:540px}aside{overflow:auto;padding:20px}.row{justify-content:space-between}h2,h3,p{margin:0 0 8px}small,.muted{color:#56746f;font-size:13px}article{background:white;border:1px solid #dfe5e1;padding:14px;border-radius:18px;margin:12px 0;cursor:pointer}article.pick{border:2px solid #12816b;box-shadow:0 6px 18px #225c4914}article strong{font-size:21px}article button{padding:4px 10px}article .row{gap:6px}.green,.pin.sel{background:#076750;color:white}.map{position:relative;overflow:hidden;background:#ece8da;direction:ltr}.plane{position:absolute;inset:0;transform-origin:center;transition:.25s}.plane>svg{width:100%;height:100%}.pin{position:absolute;transform:translate(-50%,-50%);box-shadow:0 3px 9px #00362d30;border:0;padding:5px 11px;font:700 15px Arial;white-space:nowrap}.pin:after{content:'';position:absolute;left:45%;bottom:-4px;background:inherit;width:10px;height:10px;transform:rotate(45deg)}.sel{z-index:3}.overlay,.controls,.note{position:absolute;z-index:5}.controls{top:18px;left:15px;display:grid;gap:5px}.note{right:12px;top:18px;background:#fffef1ef;font-size:12px;padding:6px 10px;border-radius:9px}.overlay{direction:rtl;bottom:16px;left:5%;width:90%;background:#073e38;color:white;padding:15px 20px;border-radius:18px;box-shadow:0 8px 22px #14393228}.overlay small{color:#b7dfd1}.overlay button{font-size:14px}.maptext{font:bold 22px Arial;fill:#526e67;paint-order:stroke;stroke:#fff9;stroke-width:5}dialog{border:0;border-radius:22px;color:inherit;width:min(470px,94%);padding:22px;max-height:90dvh}dialog::backdrop{background:#052a2499}dialog input,dialog select,dialog .green{width:100%;margin:5px 0 12px}dialog svg{display:block;width:100%;background:#f2f6f2;border-radius:16px;margin:12px 0}label{display:block;flex:1}input[type=range]{direction:ltr;accent-color:#08765e}output{display:block;color:#a53920;font-weight:bold}#count{font-size:14px}.heart{font-size:21px;color:#b55a3c}form p{font-size:13px}
@media(max-width:850px){header,nav{padding:10px 12px;gap:6px}.brand{font-size:25px;gap:7px}.brand small{font-size:12px;padding-right:6px}button,select{font-size:14px;padding:8px}nav input{flex-basis:65%}nav button{flex:1;white-space:nowrap}nav select{max-width:46%}main{display:flex;flex-direction:column;height:auto}.map{order:-1;height:45dvh;min-height:335px}.pin{font-size:12px;padding:5px 7px}.overlay{font-size:14px;padding:9px 12px;bottom:10px}.controls{left:8px;top:9px}.note{right:8px;top:9px}.controls button{padding:4px 9px}aside{padding:12px}.plane{bottom:30px}header .row{gap:4px}}

.album{background:#e7efeb;border-radius:14px;overflow:hidden;margin:0 0 12px;position:relative}.album .frame{display:grid;place-items:center;min-height:110px;touch-action:pan-y pinch-zoom;background:#e7efeb}.album .frame img{display:block;width:100%;height:210px;object-fit:contain;margin:0;border-radius:0}.album .frame p{padding:14px;text-align:center;color:#6a4637}.strip{display:flex;gap:5px;padding:7px;align-items:center}.strip button{padding:1px;border:2px solid transparent;border-radius:8px;overflow:hidden;flex:1;min-width:0;max-width:64px}.strip button[aria-pressed=true]{border-color:#08765e}.strip button img{width:100%;height:42px;margin:0;object-fit:cover;border-radius:5px;display:block}.strip small{white-space:nowrap;direction:ltr;margin-right:auto}.strip button:disabled{opacity:.6}.editorPics{display:flex;gap:8px;flex-wrap:wrap}.editorPics>div{width:30%;text-align:center}.editorPics button{font-size:13px;padding:5px;width:100%;margin:2px 0}.editorPics img{width:100%;height:75px;object-fit:contain;background:#edf4ef}.album .frame:has(p){min-height:78px}
</style>
<style>
[hidden]{display:none!important}header{padding:9px 4%}#tabs{display:flex;background:#073e38;padding:0 4%;gap:20px}#tabs button{color:#c3dad3;border:0;border-radius:0;background:none;padding:10px 4px;border-bottom:3px solid transparent}#tabs .on{color:#ffda91;border-color:#ffda91}#space{max-width:1100px;margin:auto;padding:24px 4%}main{height:calc(100dvh - 201px)}.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(115deg,#17665e,#073e38);padding:24px;border-radius:22px;color:white;margin-bottom:20px}.hero:before{content:'';position:absolute;inset:-100% 66% -100% -15%;background:repeating-linear-gradient(45deg,transparent 0 32px,#ffffff20 33px 34px),repeating-linear-gradient(-45deg,transparent 0 52px,#ffdf912b 53px 54px);transform:rotate(20deg);z-index:-1}.hero p{color:#d2ebe2;font-size:14px;max-width:77%}.hero h2{font-size:27px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px}.grid article{margin:0;cursor:default;overflow-wrap:anywhere}.badge{color:#156457;background:#def3ec;padding:4px 10px;border-radius:20px;font-size:13px}.facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}.facts div,.box{border-radius:12px;background:#edf4ef;padding:10px;overflow-wrap:anywhere}.facts small{display:block}.photos{display:flex;overflow:auto;gap:6px;scroll-snap-type:x mandatory}.photos img{width:100%;height:190px;object-fit:contain;background:#edf4ef;border-radius:14px;flex:none;scroll-snap-align:start}.grid img{width:100%;height:165px;object-fit:cover;border-radius:12px;margin-bottom:8px}dialog{overflow-wrap:anywhere}dialog label{min-width:0;font-size:14px}dialog input,dialog select{font-size:16px;padding:9px}dialog .row{flex-wrap:wrap}dialog h2{font-size:21px;max-width:80%}.warn{color:#a03d26}.box{margin:10px 0;font-size:14px}.act{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.act button{font-size:14px;flex:auto}#notice{color:#8c3d21;font-size:14px}#account{font-size:14px}#types{width:100%;padding:6px;margin:6px 0}main article img{width:100%;height:125px;object-fit:cover;border-radius:12px}button:disabled{opacity:.5}
@media(max-width:850px){#tabs{gap:0;justify-content:space-between}#tabs button{font-size:15px}header{padding:10px}main{height:auto}.hero{padding:16px}.hero p{max-width:100%}#space{padding:15px}.brand small{display:none}nav{gap:4px}nav button{padding:6px;font-size:13px}.hero h2{font-size:23px}.grid article{padding:13px}}
</style>
<header><div class="brand"><svg width="36" height="38" viewBox="0 0 40 40" fill="none" stroke="#ffd280" stroke-width="3"><path d="M3 12 22 3 37 11 36 29 17 37 3 29Z M3 12 17 20 37 11M17 20V37M11 16 30 7"/></svg>تُخوم<small>عدن</small></div><div class="row"><button id="account" onclick="login()">دخول / تسجيل</button><button class="gold" onclick="add()">＋ إعلان</button></div></header>
<div id="tabs"><button onclick="go(0)">السوق</button><button onclick="go(1)">أملاكي</button><button onclick="go(2)">صكوكي</button><button onclick="go(3)">المتابعة</button><small style="align-self:center;color:#bee5db;font-size:11px;white-space:nowrap">إصدار 1.7</small></div><section id="space" hidden></section><nav><input id="q" placeholder="ابحث بالحي أو رقم القطعة" oninput="draw()"><select id="cap" onchange="draw()"><option value="">كل الأسعار</option><option value="20000">حتى 20 ألف $</option><option value="30000">حتى 30 ألف $</option><option value="50000">حتى 50 ألف $</option></select><button id="fav" onclick="only=!only;draw()">♡ المفضلة</button><button hidden id="mine" onclick="own=!own;draw()">مسوداتي القديمة</button><button onclick="resetAll()">مسح الفلاتر</button></nav>
<main><aside><div class="row"><h2>عقارات للبيع</h2><select id="sort" onchange="draw()"><option value="0">الأحدث</option><option value="1">الأقل سعراً</option><option value="2">الأرخص للمتر</option></select></div><select id="types" onchange="draw()"><option value="">كل العقارات</option><option>أرض</option><option>شقة</option><option>فيلا</option><option>عمارة</option><option>محل</option></select><input id="rateCap" style="width:100%;margin:4px 0 8px" placeholder="أقصى سعر للمتر بالدولار" aria-label="أقصى سعر للمتر بالدولار" type="number" step="0.01" min="0" inputmode="decimal" oninput="draw()"><div id="count"></div><div id="cards"></div></aside>
<section class="map"><div class="plane" id="plane"></div><div class="note">مخطط توضيحي • مواقع وأسعار افتراضية</div><div class="controls"><button onclick="zoom(.25)">＋</button><button onclick="zoom(-.25)">−</button><button onclick="zoom(0)">⌂</button></div><div id="info"></div></section></main>
<dialog id="modal"><div class="row"><h2 id="title"></h2><button onclick="modal.close()">×</button></div><div id="body"></div><p id="notice" role="status"></p></dialog>
`;

const districts=['البريقة','مدينة الشعب','بئر فضل','المنصورة','الشيخ عثمان','خور مكسر'],pos=[[17,60],[26,32],[47,23],[51,48],[76,32],[81,64]],money=n=>'$'+Number(n).toLocaleString('en-US',{maximumFractionDigits:2}),read=k=>JSON.parse(localStorage.getItem('aden1'+k)||'[]'),save=(k,v)=>localStorage.setItem('aden1'+k,JSON.stringify(v));
let data=[[310,2,15,12,14400],[412,3,20,20,35000],[128,1,20,15,19500],[234,5,25,20,62000],[115,0,30,20,27000],[504,4,18,15,21600]].map(([id,d,w,h,p])=>({id,d,w,h,p})),custom=read('lots'),likes=read('likes'),only=false,own=false,pick=310,z=1;
const area=a=>(a.kind&&a.kind!=="أرض")||(!a.w&&!a.h&&a.size)?Number(a.size):+(a.w*a.h).toFixed(4),all=()=>custom.concat(data),get=id=>all().find(a=>a.id===id);
data.push({id:703,d:3,kind:'شقة',size:145,rooms:3,living:1,kitchen:1,bath:2,level:2,floors:5,lift:'نعم',p:43500},{id:705,d:5,kind:'فيلا',size:360,rooms:5,living:2,kitchen:2,bath:4,floors:2,parking:'نعم',p:91000},{id:706,d:1,kind:'عمارة',size:500,floors:4,flats:8,p:180000},{id:707,d:4,kind:'محل',size:45,level:0,bath:1,p:12500});
mine.hidden=!custom.length;
let city='<svg viewBox="0 0 900 650" preserveAspectRatio="none"><defs><pattern id="blocks" width="114" height="74" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><rect width="114" height="74" fill="#faf9ef"/><rect x="3" y="3" width="108" height="68" rx="6" fill="#e6e2d3"/>';
for(let i=0;i<8;i++)city+='<rect x="'+(9+i%4*25)+'" y="'+(9+Math.floor(i/4)*30)+'" width="'+(13+i%3*3)+'" height="'+(14+i%4*3)+'" rx="2" fill="#d4d0bf"/>';
city+='</pattern></defs><rect width="900" height="650" fill="url(#blocks)"/><path fill="#bed8af" d="M345 245l60-20 34 80-62 20zM730 74l96-34 17 52-97 33zM90 310l130-42 12 36-126 45z"/>';
for(let path of ['M-10 388L385 257Q490 219 630 248L930 317','M278 -20L419 245 490 419 606 660','M570 -20L671 251 855 670','M0 85L270 123 510 52 900 10','M0 540L548 355 900 472'])city+='<path d="'+path+'" stroke="#d2c3a3" stroke-width="19" fill="none"/><path d="'+path+'" stroke="#fffdf3" stroke-width="15" fill="none"/>';
city+='<path d="M-5 436Q72 405 134 474L212 440 234 496 336 459Q437 412 522 466T696 493L808 548 905 494V660H-5Z" fill="#9ad7de" stroke="#fff6d7" stroke-width="10"/><path d="M0 468Q90 449 135 514T337 493Q434 452 530 507T701 532L808 586 905 540V660H0" fill="#83cbd6"/><text x="300" y="560" font-size="26" fill="#237687">خليج عدن</text>';
pos.forEach(([x,y],i)=>city+='<text class="maptext" text-anchor="middle" x="'+x*9+'" y="'+(y*6.5+58)+'">'+districts[i]+'</text>');city+='</svg>';
function zoom(v){z=v?Math.max(1,Math.min(2,z+v)):1;plane.style.transform='scale('+z+')'}
function resetAll(){rateCap.value=types.value=q.value=cap.value='';only=own=false;zoom(0);draw()}
function draw(){
let list=all().filter(a=>(!types.value||kind(a)===types.value)&&(districts[a.d]+' '+a.id).includes(q.value.trim())&&(!cap.value||a.p<=+cap.value)&&(!rateCap.value||a.p/area(a)<=Number(rateCap.value))&&(!only||likes.includes(a.id))&&(!own||a.mine));
if(+sort.value)list.sort((a,b)=>+sort.value===1?a.p-b.p:a.p/area(a)-b.p/area(b));
let a=list.find(x=>x.id===pick)||list[0];pick=a?.id;fav.classList.toggle('active',only);mine.classList.toggle('active',own);count.innerText=list.length+' نتيجة • بيانات تجريبية بالدولار';
cards.innerHTML=list.map(x=>'<article class="'+(a===x?'pick':'')+'" onclick="choose('+x.id+')"><div class="row"><strong>'+kind(x)+' • '+districts[x.d]+'</strong><button class="heart" aria-label="حفظ" onclick="event.stopPropagation();like('+x.id+')">'+(likes.includes(x.id)?'♥':'♡')+'</button></div><small>'+(x.mine?'مسودتي':'رقم '+x.id)+'　•　'+area(x)+' م²　•　'+(kind(x)==='أرض'?x.w+' × '+x.h+' م':x.rooms?x.rooms+' غرف • '+x.bath+' حمام':x.floors?x.floors+' أدوار':'تجاري')+'</small><div class="row"><b dir="ltr">'+money(x.p)+'</b><small>'+money(x.p/area(x))+' للمتر</small><button onclick="event.stopPropagation();detail('+x.id+')">التفاصيل</button></div></article>').join('')||'<p>ما فيه نتائج مطابقة. جرّب مسح الفلاتر.</p>';
let used=new Set();plane.innerHTML=city+(a?[a,...list].map(x=>{if(used.has(x.d))return '';used.add(x.d);let [l,t]=pos[x.d];return '<button class="pin '+(a===x?'sel':'')+'" style="left:'+l+'%;top:'+t+'%" onclick="choose('+x.id+')">'+money(x.p)+'</button>'}).join(''):'');
if(a)plane.style.transformOrigin=pos[a.d].join('% ')+'%';
info.innerHTML=a?'<div class="overlay row"><div><b>'+districts[a.d]+' · '+area(a)+' م²</b><br><small>'+money(a.p)+'　 |　 '+money(a.p/area(a))+' / م²</small></div><button class="gold" onclick="detail('+a.id+')">عرض القطعة ←</button></div>':'';
}
function choose(id){pick=id;draw()}
function like(id){likes=likes.includes(id)?likes.filter(i=>i!==id):likes.concat(id);save('likes',likes);draw()}
function show(t,b){statusMsg('');title.innerText=t;body.innerHTML=b;modal.showModal();modal.scrollTop=0}
function detail(id){let a=get(id);if(kind(a)!=='أرض')return show(kind(a)+' • '+districts[a.d],facts(a)+priceBox(a)+'<p>إعلان توضيحي ببيانات افتراضية</p>');let s=Math.min(240/a.w,140/a.h),w=a.w*s,h=a.h*s;
show(districts[a.d]+' · '+(a.mine?'مسودة':'قطعة '+id),'<svg viewBox="0 0 340 210"><g transform="translate(170 105)" text-anchor="middle"><rect x="'+(-w/2)+'" y="'+(-h/2)+'" width="'+w+'" height="'+h+'" fill="#b2e4cb" stroke="#11715e" stroke-width="2"/><text y="'+(-h/2-10)+'">'+a.w+' م</text><text x="'+(w/2+23)+'" y="5">'+a.h+' م</text><text y="6" font-weight="bold">'+area(a)+' م²</text></g></svg><h2>'+money(a.p)+'</h2><p>سعر المتر '+money(a.p/area(a))+'</p>'+priceBox(a)+'<p class="muted">رسم مبني على أبعاد مستطيلة فقط. ما فيه إحداثيات أو وثائق ملكية مرتبطة بالقطعة.</p><button class="green" onclick="lab('+id+')">جرّب فحص التداخل</button>'+(a.mine?'<button onclick="removeLot('+id+')">حذف مسودتي</button>':''))}
function removeLot(id){custom=custom.filter(a=>a.id!==id);save('lots',custom);modal.close();draw()}
function lab(id=pick){let a=get(id)||data[0];show('محاكاة تداخل الحدود','<p>'+districts[a.d]+' · حرّك الحد الأيسر للجار باتجاه أرضك.</p><div id="plot"></div><input type="range" aria-label="عمق التداخل" min="0" max="'+a.w+'" value="'+Math.min(3,a.w)+'" step=".1" id="depth"><output id="result"></output><small>محاكاة هندسية لحد مشترك كامل بين مستطيلين. تحتاج المقارنة الفعلية إلى إحداثيات القطعتين من مسّاح.</small>');
depth.oninput=()=>{let d=+depth.value,v=d/a.w*160;plot.innerHTML='<svg viewBox="0 0 340 180"><rect x="20" y="30" width="160" height="115" fill="#9cdac2" stroke="#166d56"/><rect x="'+(180-v)+'" y="30" width="'+(135+v)+'" height="115" fill="#accfe7" stroke="#266999"/><rect x="'+(180-v)+'" y="30" width="'+v+'" height="115" fill="#f07452"/><path d="M180 20V155" stroke="#102f39" stroke-dasharray="4 4"/><text x="40" y="96">أرضك</text><text x="225" y="96">الجار</text></svg>';result.innerText='عمق التداخل '+d+' م × '+a.h+' م = '+ +(d*a.h).toFixed(2)+' م² ('+(100*d/a.w).toFixed(1)+'٪)'};depth.oninput()}
const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),kinds=['أرض','شقة','فيلا','عمارة','محل'],fields={rooms:'غرف النوم',living:'الصالات',kitchen:'المطابخ',bath:'الحمامات',level:'رقم الدور (0 أرضي)',floors:'عدد أدوار المبنى',flats:'عدد الشقق',age:'عمر البناء بالسنوات',street:'عرض الشارع بالمتر',front:'الواجهة',use:'الاستخدام',lift:'مصعد',parking:'موقف سيارة',water:'المياه',power:'الكهرباء'};
const kind=x=>kinds.includes(x.kind)?x.kind:'أرض',names=t=>t==='أرض'?['use','front','street']:['street','front',...(t==='محل'?[]:['rooms','living']), 'kitchen','bath',...(['شقة','محل'].includes(t)?['level']:[]),'floors',...(t==='عمارة'?['flats']:[]),'age','lift','parking','water','power'];
const base='https://ovzjhaykcrtvyoxneydc.supabase.co',key='sb_publishable_t6rvrM-OF5_S4lnxsa6HEQ_tTl_Gzeo';
let founder=false,identity=null;
let user=JSON.parse(sessionStorage.getItem('tukhumAccount')||'null'),props=[],docs=[],page=0,ready=false,db;
function statusMsg(t){$('notice').textContent=t}
function session(s){user=s?{token:s.access_token,refresh:s.refresh_token,email:s.user.email,exp:s.expires_at}:null;sessionStorage.setItem('tukhumAccount',JSON.stringify(user))}
async function api(path,payload,method,auth=true){
if(auth&&user&&Date.now()/1000>user.exp-45)session(await api('/auth/v1/token?grant_type=refresh_token',{refresh_token:user.refresh},'POST',false));
let r=await fetch(base+path,{method:method||(payload?'POST':'GET'),headers:{apikey:key,'Content-Type':'application/json',...(auth&&user?{Authorization:'Bearer '+user.token}:{}),...(path.includes('/rest/')?{Prefer:'resolution=merge-duplicates,return=minimal'}:{})},body:payload?JSON.stringify(payload):undefined});let v=await r.text();let j=v?JSON.parse(v):{};if(!r.ok)throw Error(r.status===429?'طلبات كثيرة، انتظر قليلاً.':j.code==='email_not_confirmed'||j.error_code==='email_not_confirmed'?'فعّل بريدك أولاً.':path.includes('/auth/')?'تعذر الدخول. تحقق من البريد وكلمة المرور وتفعيل الحساب.':'تعذر الوصول لملفاتك. أعد الدخول ثم حاول مرة أخرى.');return j}
function guest(table,action='getAll',value){return new Promise((resolve,reject)=>{let tx=db.transaction(table,action==='getAll'?'readonly':'readwrite'),s=tx.objectStore(table),r=action==='getAll'?s.getAll():s[action](value);tx.oncomplete=()=>resolve(r.result);tx.onabort=()=>reject(Error('تعذر الحفظ على الجهاز'))})}
async function openLocal(){if(!db)db=await new Promise((ok,no)=>{let r=indexedDB.open('tukhumGuest2',1);r.onupgradeneeded=()=>['properties','deeds'].forEach(k=>r.result.createObjectStore(k,{keyPath:'id'}));r.onsuccess=()=>ok(r.result);r.onerror=no});}
function sameGuest(x){return x.kind==='أرض'&&x.label?.trim()==='عقار 101'&&+x.d===3&&area(x)===225&&+x.p===112500&&Array.isArray(x.photos)&&x.photos.length>0}
async function restoreLocal(id){
 const target=findP(id),owner=identity;if(!target?.restoreGuest||!founder||!owner)return;
 try{
 await openLocal();const matches=(await guest('properties')).filter(sameGuest);
 if(!founder||identity!==owner)return;
 if(!matches.length)return statusMsg('افتح نفس الحساب في Safari على الآيفون الذي أضفت منه العقار، ثم اضغط استكمال من هذا الجهاز.');
 if(matches.length>1)return statusMsg('توجد أكثر من نسخة مطابقة. لم يُنقل شيء.');
 const x=matches[0];
 show('استكمال عقار 101',album(x)+'<p>المنصورة • '+Number(x.w)+' × '+Number(x.h)+' م • '+x.photos.length+' صور</p><p>ستُنسخ الصور والأبعاد والتفاصيل الأصلية بما فيها العنوان إن وُجد إلى حسابك الخاص. تبقى نسخة الزائر على هذا الجهاز، ولا يُنشر إعلان.</p><button id="copyLocal" class="green">تأكيد النقل إلى حسابي</button><button onclick="profile('+id+')">رجوع</button>');
 $('copyLocal').onclick=act(async()=>{
 if(!founder||owner!==identity)throw Error('أعد تسجيل الدخول.');
 const copied=await api('/rest/v1/rpc/tukhum_restore_guest',{asset_id:id,original:{...x,label:x.label.trim()}});
 if(copied!==true)throw Error('تغيّر سجل العقار أو اكتمل نقله من قبل. حدّث الصفحة.');
 await loadPortfolio();if(findP(id)){profile(id);statusMsg('تم نقل الصور والأبعاد. حدّث الصفحة على الآيباد.')}
 })
 }catch{statusMsg('تعذّر الوصول لنسخة الزائر على هذا الجهاز.')}
}
async function loadPortfolio(){
founder=false;identity=null;ready=false;props=[];docs=[];account.innerText=user?'حسابي':'دخول / تسجيل';render();
try{if(!user)await openLocal();
if(user){
 const me=await api('/rest/v1/rpc/tukhum_me',{});
 if(!me?.id)throw Error('تعذر التحقق من الحساب');
 identity=me.id;founder=me.founder===true;
 account.textContent=founder?'المؤسس':'حسابي';
}
let readTable=async t=>user?(await api('/rest/v1/tukhum_'+t+'?select=*&owner_id=eq.'+encodeURIComponent(identity)+'&order=id.desc')).map(r=>({...r.details,id:r.id,parent:r.property_id})): (await guest(t)).reverse();
let pair=await Promise.all([readTable('properties'),readTable('deeds')]);[props,docs]=pair;ready=true;render()}catch(e){$('space').innerHTML='<p>تعذر تحميل المحفظة. تحقق من الاتصال وأعد فتح الحساب.</p><button onclick="loadPortfolio()">إعادة المحاولة</button>'}}
async function write(t,x,del=false){if(!ready)throw Error('انتظر تحميل المحفظة');if(user)await api('/rest/v1/tukhum_'+t+(del?'?owner_id=eq.'+encodeURIComponent(identity)+'&id=eq.'+x.id:''),del?null:{id:x.id,details:x,...(t==='deeds'?{property_id:x.parent}:{})},del?'DELETE':'POST');else await guest(t,del?'delete':'put',del?x.id:x);let a=t==='deeds'?docs:props,i=a.findIndex(y=>y.id===x.id);if(i>=0)a.splice(i,1);if(!del)a.unshift(x);render()}
function act(fn){return async e=>{e.preventDefault();let b=e.submitter||e.currentTarget;b.disabled=true;statusMsg('جارٍ التنفيذ…');try{await fn(e);if(!modal.open)statusMsg('')}catch(err){statusMsg(err instanceof TypeError?'تعذّر الاتصال بالخدمة. تحقق من الإنترنت وحاول ثانية.':err.message)}finally{b.disabled=false}}}
async function founderOverview(){
 if(!user||!founder)return;
 const activeId=identity;
 statusMsg('جارٍ تحميل الملخص…');
 try{
 const stats=await api('/rest/v1/rpc/tukhum_overview',{});
 if(!founder||identity!==activeId||!modal.open)return;
 const counters=[['المحافظ التي فيها عقارات',stats.portfolios],['العقارات المحفوظة',stats.properties],['الوثائق',stats.deeds],['سجلات الإعلانات',stats.listings]];
 show('لوحة المؤسس','<span class="badge">المؤسس الوحيد</span><h3>ملخص المنصة</h3><div class="facts">'+counters.map(([label,count])=>'<div><small>'+label+'</small><b>'+Number(count)+'</b></div>').join('')+'</div><p class="muted">الأرقام تشمل بيانات الاختبار المحفوظة بالحسابات. لا تشمل ملفات الزائر أو عروض السوق الافتراضية.</p><button class="green" onclick="modal.close();go(1)">أملاكي</button><button onclick="login()">حساب المؤسس</button>')
 }catch{statusMsg('تعذر تحميل ملخص المنصة. حاول مرة أخرى.')}
}
function login(){if(user){show(founder?'حساب المؤسس':'حسابي','<p dir="ltr">'+esc(user.email)+'</p>'+(founder?'<div class="box"><b>الحساب الرئيسي للاختبارات</b><p>محمي من الحذف ومن تغيير دور المؤسس داخل المنصة.</p><button class="green" onclick="founderOverview()">لوحة المؤسس</button></div>':'')+'<p>ملفات الحساب منفصلة عن تجربة الزائر. تنتهي الجلسة عند إغلاق علامة التبويب.</p><button class="green" id="exit">تسجيل الخروج</button>');$('exit').onclick=async()=>{let old=user.token;session(null);modal.close();body.replaceChildren();await loadPortfolio();fetch(base+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+old}}).catch(()=>{})};return}
show('حساب تُخوم','<p>احفظ عقاراتك وتابعها من أجهزتك. ملفات الزائر تبقى على هذا المتصفح.</p><form id="authform"><label>البريد الإلكتروني<input type="email" name="email" autocomplete="email" required dir="ltr"></label><label>كلمة المرور<input type="password" name="password" autocomplete="current-password" minlength="8" required dir="ltr" placeholder="8 أحرف على الأقل"></label><button class="green">دخول</button><button value="new">إنشاء حساب</button></form><p class="muted">النسخة تجريبية. استخدم بيانات عقارية وهمية فقط.</p>');
$('authform').onsubmit=act(async e=>{let signup=e.submitter.value==='new',values=Object.fromEntries(new FormData(e.target)),s=await api('/auth/v1/'+(signup?'signup':'token?grant_type=password'),values,'POST',false);if(!s.access_token){statusMsg('راجع بريدك لتفعيل الحساب ثم ارجع هنا وسجّل الدخول.');return}session(s);modal.close();page=1;await loadPortfolio()})}
function go(n){page=n;render();scrollTo(0,0)}
function render(){document.querySelectorAll('#tabs button').forEach((b,i)=>b.classList.toggle('on',page===i));document.querySelectorAll('nav,main').forEach(b=>b.hidden=page!==0);$('space').hidden=!page;if(!page){draw();return}let deed=page===2,follow=page===3;
let items=deed?docs:follow?props.filter(x=>x.next||x.log?.length).sort((a,b)=>(a.next||'9999').localeCompare(b.next||'9999')):props;
let today=day(),pending=props.filter(x=>x.next&&x.next<=today).length;
$('space').innerHTML='<div class="hero"><small style="color:#ffd280">'+(user?(founder?'المؤسس • الحساب الرئيسي للاختبارات':'حساب خاص'):'وضع الزائر • محفوظ على هذا المتصفح فقط')+'</small><h2>'+['','أملاكي','صكوكي ووثائقي','جدول المتابعة'][page]+'</h2><p>'+[null,'عقاراتك خاصة، وتقدر تحفظ العقار حتى لو ما هو للبيع.','اربط كل وثيقة بعقارها. الصكوك لا تظهر في الإعلان ولا تثبت الملكية رسمياً.','عندك '+pending+' متابعة مستحقة. المواعيد تظهر هنا عند فتح المنصة.'][page]+'</p><button class="gold" onclick="'+(deed?'deedForm()':follow&&props.length?'track()':'edit()')+'">＋ '+(deed?'إضافة وثيقة':follow&&props.length?'تسجيل متابعة':'إضافة عقار')+'</button></div><p class="muted">'+props.length+' عقار　 •　 '+docs.length+' وثيقة　 •　 '+pending+' متابعة مستحقة</p><div class="grid">'+(items.map(x=>deed?docCard(x):propCard(x,follow)).join('')||'<article><h3>'+(!ready?'جارٍ التحميل…':deed?'ما عندك وثائق بعد':follow?'ما عندك متابعات حالياً':'ابدأ بأول عقار')+'</h3><p>'+(deed?'أضف عقارك أولاً، ثم اربط به عقد البيع أو البصيرة أو مخطط المساحة.':follow?'سجّل زيارة أو حدّد موعداً من ملف العقار.':'أضف أرضاً أو شقة أو مبنى، ثم اربط به مستنداتك وصورك.')+'</p></article>')+'</div><p class="box">نسخة تجريبية • استخدم صوراً ووثائق وهمية فقط.'+(!user?' ملفات الزائر مرئية لمن يستخدم هذا المتصفح وقد تضيع عند مسح بياناته.':'')+'</p>'}
const day=()=>new Date().toLocaleDateString('sv-SE'),findP=id=>props.find(x=>x.id===+id),safePic=v=>/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)?'<img alt="صورة العقار" src="'+v+'">':'',heading=x=>esc(x.label||kind(x)+' في '+districts[x.d]),summary=x=>kind(x)+' • '+districts[x.d]+' • '+area(x)+' م²',nextDate=x=>x.next?'<p class="'+(x.next<=day()?'warn':'')+'">المتابعة '+esc(x.next)+'</p>':'';
function blankPhoto(im){
 const c=document.createElement('canvas');c.width=c.height=48;
 try{const ctx=c.getContext('2d');if(!ctx)return false;
 ctx.drawImage(im,0,0,48,48);const d=ctx.getImageData(0,0,48,48).data;
 for(let i=0;i<d.length;i+=4)if(d[i+3]>0&&Math.min(d[i],d[i+1],d[i+2])<249)return false;
 return true}catch{return false}finally{c.width=c.height=0}
}
function album(x){
 const pics=x.photos||[];if(!pics.length)return '';if(!pics.some(v=>safePic(v)))return '<p class="box">تعذر عرض الصور. راجع الصور في تعديل العقار.</p>';
 return '<div class="album"><div class="frame" aria-live="polite"><p>جارٍ عرض الصور…</p></div><div class="strip">'+pics.map((v,i)=>{
 const im=safePic(v);return '<button type="button" aria-label="عرض الصورة '+(i+1)+'" onclick="choosePhoto(this)" '+(im?'':'data-bad="1" disabled')+'>'+(im?im.replace('<img ','<img onload="photoReady(this)" onerror="photoFailed(this)" '):'×')+'</button>'}).join('')+'<small></small></div></div>'
}
function choosePhoto(b,manual=true){
 const root=b.closest('.album');if(!root||b.disabled)return;
 const im=b.querySelector('img');if(!im?.naturalWidth)return;
 if(manual)root.dataset.manual='1';
 const list=[...root.querySelectorAll('button')],frame=root.querySelector('.frame');
 list.forEach(k=>k.setAttribute('aria-pressed',String(k===b)));
 const big=new Image();big.alt='صورة العقار '+(list.indexOf(b)+1);big.onerror=()=>{if(big.isConnected)photoFailed(im)};big.src=im.src;frame.replaceChildren(big);
 root.querySelector('small').textContent=(list.indexOf(b)+1)+' / '+list.length;
 let start;
 frame.ontouchstart=e=>{start=e.touches.length===1?e.touches[0].clientX:null};
 frame.ontouchend=e=>{if(start==null)return;const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)<36)return;const valid=list.filter(k=>k.dataset.ok);if(valid.length)choosePhoto(valid[(valid.indexOf(b)+(dx>0?1:-1)+valid.length)%valid.length])};
}
function photoReady(im){
 const b=im.parentElement;if(!b||!b.isConnected)return;
 if(blankPhoto(im))return photoFailed(im);
 b.dataset.ok='1';refreshAlbum(b.closest('.album'))
}
function photoFailed(im){
 const b=im.parentElement;if(!b||!b.isConnected)return;
 b.disabled=true;delete b.dataset.ok;b.dataset.bad='1';b.textContent='×';b.title='تعذر عرض الصورة';refreshAlbum(b.closest('.album'))
}
function refreshAlbum(root){
 const buttons=[...root.querySelectorAll('button')],first=buttons.find(b=>b.dataset.ok),current=buttons.find(b=>b.getAttribute('aria-pressed')==='true'&&b.dataset.ok);
 if(first&&(!current||(!root.dataset.manual&&current!==first)))choosePhoto(first,false);
 if(!first&&buttons.every(b=>b.dataset.bad)){root.querySelector('.frame').innerHTML='<p>تعذّر عرض الصور. افتح تعديل العقار واختر الصور الأصلية من جهازك.</p>';root.querySelector('small').textContent=''}
}
function propCard(x,f){return '<article>'+album(x)+'<span class="badge">'+esc(x.state)+'</span><h3>'+heading(x)+'</h3><p>'+summary(x)+'</p>'+priceLine(x)+'<small>'+docs.filter(d=>d.parent===x.id).length+' وثائق • '+x.photos.length+' صور</small>'+nextDate(x)+(f&&x.log?.length?'<p>'+esc(x.log[0].note)+'</p>':'')+'<div class="act"><button class="green" onclick="profile('+x.id+')">ملف العقار</button><button onclick="track('+x.id+')">متابعة</button></div></article>'}
const pair=(a,b)=>'<div class="row">'+a+b+'</div>',input=(n,l,v='',type='text',extra='')=>'<label>'+l+'<input name="'+n+'" type="'+type+'" value="'+esc(v)+'" maxlength="160" '+extra+'></label>',select=(n,l,v,opts)=>'<label>'+l+'<select name="'+n+'">'+opts.map((o,i)=>'<option '+(o===v?'selected':'')+'>'+o+'</option>').join('')+'</select></label>',chooseP=id=>'<label>العقار<select name="parent">'+props.map(x=>'<option value="'+x.id+'" '+(id===x.id?'selected':'')+'>'+heading(x)+' • '+districts[x.d]+'</option>').join('')+'</select></label>';
function asData(file){return new Promise((ok,no)=>{let r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(file)})}
async function imageFile(file){
 if(file.size>15000000)throw Error('أقصى حجم للصورة 15 ميجابايت');
 const im=new Image(),url=URL.createObjectURL(file),c=document.createElement('canvas');
 try{
 await new Promise((ok,no)=>{im.onload=ok;im.onerror=()=>no(Error('تعذر فتح الصورة. اختر JPG أو PNG'));im.src=url});
 const s=Math.min(1,1100/Math.max(im.naturalWidth,im.naturalHeight));
 c.width=Math.max(1,Math.round(im.naturalWidth*s));c.height=Math.max(1,Math.round(im.naturalHeight*s));
 const ctx=c.getContext('2d');if(!ctx)throw Error('تعذر تجهيز الصورة، جرّب صورة أصغر');
 ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);
 const jpeg=c.toDataURL('image/jpeg',.82),check=new Image();check.src=jpeg;
 try{await check.decode()}catch{throw Error('تعذر قراءة الصورة بعد تجهيزها')}
 if(!safePic(jpeg)||blankPhoto(check))throw Error('الصورة تبدو فارغة. اختر صورة أخرى.');
 return jpeg
 }finally{URL.revokeObjectURL(url);c.width=c.height=0}
}
function syncPrice(total,rate,m,byRate){
 const valid=Number.isFinite(m)&&m>0;
 if(byRate)total.value=valid&&+rate.value>0?String(Math.round(m*Number(rate.value)*100+1e-7)/100):'';
 else rate.value=valid&&+total.value>0?String(+(total.value/m).toFixed(2)):'';
 rate.min=byRate?'0.01':'0';
}
function priceBox(x){
 const m=area(x),p=Number(x.p)||0;
 if(!(m>0&&Number.isFinite(m)))return '';
 return '<details class="box quote" data-m="'+m+'"><summary style="cursor:pointer;font-weight:bold">حاسبة السعر • '+m+' م²</summary><p class="muted">جرّب سعراً مختلفاً بدون تغيير السعر المحفوظ.</p><div class="row"><label>سعر المتر ($)<input type="number" dir="ltr" inputmode="decimal" min="0.01" step="0.01" value="'+(p?+(p/m).toFixed(2):'')+'" oninput="quoteChange(this,true)"></label><label>الإجمالي ($)<input type="number" dir="ltr" inputmode="decimal" min="0.01" step="0.01" value="'+(p||'')+'" oninput="quoteChange(this,false)"></label></div><div aria-live="polite"></div></details>'
}
function quoteChange(input,byRate){
 const box=input.closest('.quote'),[rate,total]=box.querySelectorAll('input'),m=Number(box.dataset.m);
 syncPrice(total,rate,m,byRate);
 box.lastElementChild.textContent=+total.value>0?money(rate.value)+' للمتر • الإجمالي '+money(total.value):'';
}
function priceLine(x){return +x.p>0&&area(x)>0?'<p><b>'+money(x.p)+'</b> • '+money(x.p/area(x))+' للمتر</p>':''}
function edit(id,sale=false){let x=findP(id)||{},pics=[...(x.photos||[])];show(id?'تعديل العقار':sale?'تجهيز إعلان':'إضافة عقار','<form id="ef">'+pair(select('kind','نوع العقار',kind(x),kinds),select('district','المنطقة',districts[x.d],districts))+input('label','اسم خاص للعقار',x.label,'text','placeholder="مثلاً أرض الوالد"')+select('state','حالة العقار',sale?'مسودة بيع':x.state,['خاص','مؤجر','قيد البناء','مسودة بيع','مباع'])+'<div id="attrs"></div>'+'<p class="muted">أدخل سعر المتر أو الإجمالي، ونحسب لك الثاني تلقائياً.</p>'+pair(input('rate','سعر المتر ($)',x.rate||'','number','min="0.01" step="0.01" inputmode="decimal" dir="ltr" placeholder="0.00"'),input('price','الإجمالي ($)',x.p||'','number','min="0.01" max="99999999" step="0.01" inputmode="decimal" dir="ltr" placeholder="0.00"'))+'<div id="calc" class="box" aria-live="polite"></div>'+input('desc','الوصف العام',x.desc)+'<label>صور العقار فقط • حتى 5 صور<input id="images" type="file" accept="image/*" multiple></label><div id="pics"></div><details><summary>معلومات خاصة • خارج الإعلان</summary>'+pair(input('plot','رقم القطعة',x.plot),input('block','البلوك',x.block))+pair(input('lat','خط العرض',x.lat,'number','step="any" min="-90" max="90"'),input('lng','خط الطول',x.lng,'number','step="any" min="-180" max="180"'))+input('address','العنوان التفصيلي',x.address)+'</details><p>صور وبيانات تجريبية فقط. الإعلان يُحفظ كمسودة خاصة.</p><button class="green">حفظ العقار</button></form>');
let f=$('ef'),v=()=>Object.fromEntries(new FormData(f)),dims=()=>{let t=v().kind;$('attrs').innerHTML=(t==='أرض'&&!(x.size&&!x.w&&!x.h&&kind(x)==='أرض')?pair(...['w','h'].map((n,i)=>input(n,i?'العرض (م)':'الطول (م)',x[n],'number','required step=".01" min=".01" max="50000"'))):input('size','المساحة (م²)',x.size,'number','required min=".01" max="9999999" step=".01"'))+'<div class="facts">'+names(t).map(n=>['lift','parking','water','power'].includes(n)?select(n,fields[n],x[n],['غير محدد','نعم','لا']):['front','use'].includes(n)?input(n,fields[n],x[n]):input(n,fields[n],x[n],'number','min="0" max="999" '+(n==='street'?'step=".1"':''))).join('')+'</div>';calcNow()};
let priceBasis=x.priceBasis==='rate'?'rate':'price';
function calcNow(e){
 const el=f.elements, total=el.price, rate=el.rate;
 if(e?.target===rate||e?.target===total)priceBasis=e.target.name;
 const m=area(v()),valid=Number.isFinite(m)&&m>0, byRate=priceBasis==='rate';
 total.required=el.state.value==='مسودة بيع';
 syncPrice(total,rate,m,byRate);
 $('calc').innerText=!valid?'أدخل المساحة أو الأبعاد لحساب السعر':!total.value?'المساحة '+m+' م²':'المساحة '+m+' م²  •  '+money(rate.value)+' للمتر\nالسعر الإجمالي '+money(total.value);
}
f.elements.kind.onchange=dims;f.oninput=calcNow;dims();
function thumbnails(){
 const panel=$('pics');panel.className='editorPics';
 panel.innerHTML=pics.map((p,i)=>'<div>'+safePic(p)+'<button type="button" '+(i?'':'disabled')+'>'+(i?'اجعلها الغلاف':'الغلاف')+'</button><button type="button">إزالة ×</button></div>').join('');
 [...panel.children].forEach((el,i)=>{const [cover,remove]=el.querySelectorAll('button');cover.onclick=()=>{pics.unshift(pics.splice(i,1)[0]);thumbnails()};remove.onclick=()=>{pics.splice(i,1);thumbnails()}})
}thumbnails();
$('images').onchange=async e=>{let files=[...e.target.files];e.target.value='';if(files.length+pics.length>5)return statusMsg('الحد خمس صور');let b=f.querySelector('.green');b.disabled=true;e.target.disabled=true;statusMsg('جارٍ تجهيز الصور…');try{for(let file of files)pics.push(await imageFile(file));statusMsg('')}catch(err){statusMsg(err.message)}finally{e.target.disabled=false;b.disabled=false;if(f.isConnected)thumbnails()}};
f.onsubmit=act(async()=>{let a=v();if(Boolean(a.lat)!==Boolean(a.lng))throw Error('أدخل خط العرض وخط الطول معاً');if(a.kind!=='أرض'&&a.level&&a.floors&&+a.level>+a.floors)throw Error('رقم الدور أكبر من عدد أدوار المبنى');let o={...a,...(x.restoreGuest&&a.kind==='أرض'&&a.label==='عقار 101'&&a.district==='المنصورة'&&+a.size===225&&+a.price===112500&&!pics.length?{restoreGuest:true}:{}),priceBasis,id:id||Date.now(),d:districts.indexOf(a.district),p:+a.price,photos:pics,log:x.log||[],next:x.next||''};if(JSON.stringify(o).length>5700000)throw Error('حجم الصور كبير، قلّل عددها');await write('properties',o);go(1);profile(o.id)})}
function facts(x){return album(x)+'<h3>'+summary(x)+'</h3>'+(x.p?'<b>'+money(x.p)+'　•　'+money(x.p/area(x))+' للمتر</b>':'')+'<div class="facts">'+(kind(x)==='أرض'&&x.w&&x.h?'<div>الأبعاد<br>'+Number(x.w)+' × '+Number(x.h)+' م</div>':'')+names(kind(x)).filter(n=>x[n]!==undefined&&x[n]!==''&&x[n]!=='غير محدد').map(n=>'<div><small>'+fields[n]+'</small>'+esc(x[n])+'</div>').join('')+'</div><p>'+esc(x.desc)+'</p>'}
function profile(id){let x=findP(id);show(x.label||kind(x)+' في '+districts[x.d],facts(x)+(x.restoreGuest&&founder?'<div class="box">المساحة مسجلة من بطاقة العقار. لاستكمال الصور والأبعاد افتح هذا الملف من الآيفون الأصلي.<button class="green" onclick="restoreLocal('+id+')">استكمال من هذا الجهاز</button></div>':'')+priceBox(x)+'<div class="act"><button onclick="edit('+id+')">تعديل</button><button onclick="previewAd('+id+')">معاينة الإعلان</button></div><div class="box"><b>بيانات خاصة</b><p>'+esc([x.address,x.plot&&'قطعة '+x.plot,x.block&&'بلوك '+x.block,x.lat&&x.lng&&'النقطة '+x.lat+', '+x.lng].filter(Boolean).join(' • ')||'لم تُضف بيانات خاصة')+'</p><small>النقطة تحدد موقعاً تقريبياً فقط.</small></div><div class="row"><b>صكوك ووثائق</b><button onclick="deedForm('+id+')">＋ وثيقة</button></div>'+docs.filter(d=>d.parent===id).map(docCard).join('')+'<div class="row"><b>سجل المتابعة</b><button onclick="track('+id+')">＋ متابعة</button></div>'+nextDate(x)+(x.log||[]).map(l=>'<div class="box">'+esc(l.date)+' • '+esc(l.note)+'</div>').join('')+'<button class="warn" onclick="removeItem('+id+',false)">حذف العقار</button>')}
function previewAd(id){let x=findP(id);show('معاينة فقط • غير منشور',facts(x)+priceBox(x)+'<p>هذه البيانات والصور هي اللي بتظهر للمشتري. الصكوك والعنوان الدقيق وسجل المتابعة تبقى خاصة.</p><button class="green" onclick="edit('+id+',true)">تعديل مسودة البيع</button><button onclick="profile('+id+')">العودة للملف</button>')}
function track(id){if(!props.length)return edit();let x=findP(id)||props[0];show('تسجيل متابعة','<form id="tf">'+chooseP(x.id)+input('note','تفاصيل الزيارة أو الملاحظة','','text','placeholder="مثلاً تمت معاينة السور"')+input('next','الموعد القادم • اتركه فارغاً لإلغاء الموعد',x.next,'date')+'<button class="green">حفظ المتابعة</button></form>');let f=$('tf');f.elements.parent.onchange=()=>f.elements.next.value=findP(f.elements.parent.value).next||'';f.onsubmit=act(async()=>{let a=Object.fromEntries(new FormData(f)),y=findP(a.parent);await write('properties',{...y,next:a.next,log:[{date:day(),note:a.note||(a.next?'تحديد موعد '+a.next:'إغلاق الموعد')},...y.log]});profile(y.id)})}
function docCard(d){let x=findP(d.parent);return '<article><span class="badge">'+esc(d.type)+'</span><h3>'+heading(x)+'</h3><small>'+esc([d.num,d.date,d.issuer].filter(Boolean).join(' • '))+'</small><div class="act"><button onclick="docView('+d.id+')">عرض الوثيقة</button><button onclick="profile('+x.id+')">العقار</button></div></article>'}
function deedForm(id){if(!props.length)return show('أضف العقار أولاً','<p>كل صك مرتبط بملف عقار. بعد الحفظ اختر «＋ وثيقة» من الملف.</p><button class="green" onclick="edit()">إضافة عقار</button>');
show('وثيقة خاصة','<form id="df">'+chooseP(id)+select('type','نوع الوثيقة','',['صك ملكية','بصيرة','عقد بيع','مخطط مساحي','حصر ورثة','وكالة','أخرى'])+input('num','رقم أو مرجع الوثيقة','','text','required')+input('issuer','الجهة المصدرة')+input('date','تاريخ الإصدار','','date')+'<label>صورة أو PDF اختياري حتى 3 ميجابايت<input id="attachment" type="file" accept="image/*,application/pdf"></label><p>للتجربة فقط. لا ترفع أصل الصك أو وثائق شخصية. الحفظ لا يعني التصديق.</p><button class="green">ربط الوثيقة بالعقار</button></form>');$('df').onsubmit=act(async e=>{let a=Object.fromEntries(new FormData(e.target)),file=$('attachment').files[0],blob='';if(file){if(file.size>3000000)throw Error('الملف أكبر من 3 ميجابايت');blob=file.type==='application/pdf'?await asData(file):await imageFile(file)}await write('deeds',{...a,id:Date.now(),parent:+a.parent,blob});modal.close();go(2)})}
function docView(id){let d=docs.find(a=>a.id===id);show(d.type,'<h3>'+heading(findP(d.parent))+'</h3><small>سعر العقار الحالي حسب ملفك</small>'+priceLine(findP(d.parent))+priceBox(findP(d.parent))+'<p>'+esc([d.num,d.issuer,d.date].filter(Boolean).join(' • '))+'</p>'+safePic(d.blob).replace('<img','<img style="width:100%"')+(/^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/.test(d.blob)?'<a download="document.pdf" href="'+d.blob+'">تنزيل ملف PDF</a>':'')+'<p>نسخة خاصة • غير مصدّقة</p><div class="act"><button onclick="profile('+d.parent+')">ملف العقار</button><button class="warn" onclick="removeItem('+id+',true)">حذف الوثيقة</button></div>')}
function removeItem(id,deed){if(!deed&&docs.some(d=>d.parent===id))return statusMsg('احذف الوثائق المرتبطة أولاً');show('تأكيد الحذف','<p>سيُحذف '+(deed?'المستند':'العقار وصوره ومتابعاته')+' نهائياً.</p><button id="confirmDelete" class="warn">حذف نهائي</button>');$('confirmDelete').onclick=act(async()=>{await write(deed?'deeds':'properties',{id},true);modal.close()})}
function add(){if(!ready)return login();if(!props.length)return edit(null,true);show('تجهيز إعلان','<button class="green" onclick="edit(null,true)">عقار جديد</button><p>أو اختر من أملاكي</p>'+props.map(x=>'<button onclick="previewAd('+x.id+')">'+heading(x)+'</button>').join(' '))}
if(document.documentElement.dataset.start==='portfolio')page=1;
loadPortfolio();
