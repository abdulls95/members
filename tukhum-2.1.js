document.body.innerHTML = String.raw`<style>
*{box-sizing:border-box}body{margin:0;font:16px/1.6 Tahoma,Arial,sans-serif;background:#f7f8f5;color:#103e38}button,input,select{font:inherit;color:inherit;border:1px solid #d6e0dc;border-radius:12px;padding:9px 14px;background:white;max-width:100%;cursor:pointer}button{font-weight:bold}button:hover,.active{background:#d6f1e4}header,nav,.row,.brand{display:flex;align-items:center;gap:12px}header{padding:15px 4%;background:#073e38;color:white;justify-content:space-between}header button{background:transparent;border-color:#ffffff40}.brand{font-size:31px;font-weight:900}.brand small{font-size:14px;border-right:1px solid #ffffff40;padding-right:14px;color:#d1e2de}header button:hover,.gold{background:#ffd280;color:#153b34}nav{background:white;padding:14px 4%;border-bottom:1px solid #dae4df;flex-wrap:wrap}nav input{flex:1;min-width:140px;background:#f5f7f5}main{display:grid;grid-template-columns:405px 1fr;height:calc(100dvh - 162px);min-height:540px}aside{overflow:auto;padding:20px}.row{justify-content:space-between}h2,h3,p{margin:0 0 8px}small,.muted{color:#56746f;font-size:13px}article{background:white;border:1px solid #dfe5e1;padding:14px;border-radius:18px;margin:12px 0;cursor:pointer}article.pick{border:2px solid #12816b;box-shadow:0 6px 18px #225c4914}article strong{font-size:21px}article button{padding:4px 10px}article .row{gap:6px}.green,.pin.sel{background:#076750;color:white}.map{position:relative;overflow:hidden;background:#ece8da;direction:ltr}.plane{position:absolute;inset:0;transform-origin:center;transition:.25s}.plane>svg{width:100%;height:100%}.pin{position:absolute;transform:translate(-50%,-50%);box-shadow:0 3px 9px #00362d30;border:0;padding:5px 11px;font:700 15px Arial;white-space:nowrap}.pin:after{content:'';position:absolute;left:45%;bottom:-4px;background:inherit;width:10px;height:10px;transform:rotate(45deg)}.sel{z-index:3}.overlay,.controls,.note{position:absolute;z-index:5}.controls{top:18px;left:15px;display:grid;gap:5px}.note{right:12px;top:18px;background:#fffef1ef;font-size:12px;padding:6px 10px;border-radius:9px}.overlay{direction:rtl;bottom:16px;left:5%;width:90%;background:#073e38;color:white;padding:15px 20px;border-radius:18px;box-shadow:0 8px 22px #14393228}.overlay small{color:#b7dfd1}.overlay button{font-size:14px}.maptext{font:bold 22px Arial;fill:#526e67;paint-order:stroke;stroke:#fff9;stroke-width:5}dialog{border:0;border-radius:22px;color:inherit;width:min(470px,94%);padding:22px;max-height:90dvh}dialog::backdrop{background:#052a2499}dialog input,dialog select,dialog .green{width:100%;margin:5px 0 12px}dialog svg{display:block;width:100%;background:#f2f6f2;border-radius:16px;margin:12px 0}label{display:block;flex:1}input[type=range]{direction:ltr;accent-color:#08765e}output{display:block;color:#a53920;font-weight:bold}#count{font-size:14px}.heart{font-size:21px;color:#b55a3c}form p{font-size:13px}
@media(max-width:850px){header,nav{padding:10px 12px;gap:6px}.brand{font-size:25px;gap:7px}.brand small{font-size:12px;padding-right:6px}button,select{font-size:14px;padding:8px}nav input{flex-basis:65%}nav button{flex:1;white-space:nowrap}nav select{max-width:46%}main{display:flex;flex-direction:column;height:auto}.map{order:-1;height:45dvh;min-height:335px}.pin{font-size:12px;padding:5px 7px}.overlay{font-size:14px;padding:9px 12px;bottom:10px}.controls{left:8px;top:9px}.note{right:8px;top:9px}.controls button{padding:4px 9px}aside{padding:12px}.plane{bottom:30px}header .row{gap:4px}}

.album{background:#e7efeb;border-radius:14px;overflow:hidden;margin:0 0 12px;position:relative}.album .frame{display:grid;place-items:center;min-height:110px;touch-action:pan-y pinch-zoom;background:#e7efeb}.album .frame img{display:block;width:100%;height:210px;object-fit:contain;margin:0;border-radius:0}.album .frame p{padding:14px;text-align:center;color:#6a4637}.strip{display:flex;gap:5px;padding:7px;align-items:center}.strip button{padding:1px;border:2px solid transparent;border-radius:8px;overflow:hidden;flex:1;min-width:0;max-width:64px}.strip button[aria-pressed=true]{border-color:#08765e}.strip button img{width:100%;height:42px;margin:0;object-fit:cover;border-radius:5px;display:block}.strip small{white-space:nowrap;direction:ltr;margin-right:auto}.strip button:disabled{opacity:.6}.editorPics{display:flex;gap:8px;flex-wrap:wrap}.editorPics>div{width:30%;text-align:center}.editorPics button{font-size:13px;padding:5px;width:100%;margin:2px 0}.editorPics img{width:100%;height:75px;object-fit:contain;background:#edf4ef}.album .frame:has(p){min-height:78px}
</style>
<style>
[hidden]{display:none!important}header{padding:9px 4%}#tabs{display:flex;background:#073e38;padding:0 4%;gap:20px}#tabs button{color:#c3dad3;border:0;border-radius:0;background:none;padding:10px 4px;border-bottom:3px solid transparent}#tabs .on{color:#ffda91;border-color:#ffda91}#space{max-width:1100px;margin:auto;padding:24px 4%}main{height:calc(100dvh - 201px)}.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(115deg,#17665e,#073e38);padding:24px;border-radius:22px;color:white;margin-bottom:20px}.hero:before{content:'';position:absolute;inset:-100% 66% -100% -15%;background:repeating-linear-gradient(45deg,transparent 0 32px,#ffffff20 33px 34px),repeating-linear-gradient(-45deg,transparent 0 52px,#ffdf912b 53px 54px);transform:rotate(20deg);z-index:-1}.hero p{color:#d2ebe2;font-size:14px;max-width:77%}.hero h2{font-size:27px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px}.grid article{margin:0;cursor:default;overflow-wrap:anywhere}.badge{color:#156457;background:#def3ec;padding:4px 10px;border-radius:20px;font-size:13px}.facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}.facts div,.box{border-radius:12px;background:#edf4ef;padding:10px;overflow-wrap:anywhere}.facts small{display:block}.photos{display:flex;overflow:auto;gap:6px;scroll-snap-type:x mandatory}.photos img{width:100%;height:190px;object-fit:contain;background:#edf4ef;border-radius:14px;flex:none;scroll-snap-align:start}.grid img{width:100%;height:165px;object-fit:cover;border-radius:12px;margin-bottom:8px}dialog{overflow-wrap:anywhere}dialog label{min-width:0;font-size:14px}dialog input,dialog select{font-size:16px;padding:9px}dialog .row{flex-wrap:wrap}dialog h2{font-size:21px;max-width:80%}.warn{color:#a03d26}.box{margin:10px 0;font-size:14px}.act{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.act button{font-size:14px;flex:auto}#notice{color:#8c3d21;font-size:14px}#account{font-size:14px}#types{width:100%;padding:6px;margin:6px 0}main article img{width:100%;height:125px;object-fit:cover;border-radius:12px}button:disabled{opacity:.5}
@media(max-width:850px){#tabs{gap:0;justify-content:space-between}#tabs button{font-size:15px}header{padding:10px}main{height:auto}.hero{padding:16px}.hero p{max-width:100%}#space{padding:15px}.brand small{display:none}nav{gap:4px}nav button{padding:6px;font-size:13px}.hero h2{font-size:23px}.grid article{padding:13px}}
</style>
<style>
:root{--pine:#073e38;--line:#d9e4df;--mint:#e6f6ed}body{background:#f5f8f6;padding-bottom:74px}button,input,select{font-family:Arial,Tahoma,sans-serif}header{height:64px;padding:8px 3%;background:var(--pine)}header .brand{font-size:27px}#tabs{background:white;justify-content:center;gap:14px;box-shadow:0 -5px 20px #0c33220c;border-top:1px solid var(--line);position:fixed;z-index:50;bottom:0;inset-inline:0;padding:4px 2% max(5px,env(safe-area-inset-bottom))}#tabs button{font-size:13px;color:#466663;padding:5px 14px;min-width:56px;border:0;display:flex;align-items:center;flex-direction:column;gap:2px}#tabs button.on{color:#007657;background:#e1f5ec;border-radius:13px}#tabs svg,.bar svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round}#tabs .plus svg{background:#086454;color:white;border-radius:10px;padding:3px;width:29px;height:29px;margin-top:-6px}
.bar{display:flex;gap:9px;background:white;padding:11px 3%;border-bottom:1px solid var(--line)}.bar button{display:flex;align-items:center;justify-content:center;gap:5px}.bar input,.bar select{background:#f5f8f6}.bar input{flex:1;min-width:0;font-size:16px}.bar select{max-width:170px}#towns{display:flex;gap:7px;overflow:auto;white-space:nowrap;background:white;padding:6px 3% 10px;scrollbar-width:none}#towns button{font-size:14px;border-radius:25px;padding:5px 14px}#towns .on,.bar .on{background:var(--pine);color:white}.market{display:grid;grid-template-columns:390px 1fr;height:calc(100dvh - 268px);min-height:435px}.market aside{padding:14px 16px}.market .row h2{font-size:19px;margin:0}.market select{font-size:14px;padding:7px}.market article{padding:13px;margin:10px 0}.market article.pick{border:1.5px solid #12816b}.market article h3{font-size:18px;margin:4px 0}.market article small{font-size:14px}.market article strong{font-size:22px}.market article .heart{font-size:22px;border:0;color:#8d5345}.market article img{height:130px;object-fit:cover}.market .money{font-size:21px;font-weight:800;color:#096755}.light{font-size:12px;color:#785117;background:#fff1d7;border-radius:6px;padding:3px 7px}.market .tag{font-size:12px;background:#eef3f0;border-radius:6px;padding:3px 7px}.market #count{font-size:13px;margin-top:6px;color:#50716c}.market.listOnly{display:block;height:auto}.listOnly .map{display:none}.listOnly #cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:12px}#map{background:#e7e8dc;isolation:isolate}.map #base,.map #pins,.map #sketch{position:absolute;inset:0;overflow:hidden}#base{touch-action:none;cursor:grab}#base:active{cursor:grabbing}#base img{position:absolute;width:256px;height:256px;max-width:none;pointer-events:none;user-select:none}#sketch,#pins,#pins svg{pointer-events:none}#sketch svg{width:100%;height:100%}#pins button{pointer-events:auto;position:absolute;transform:translate(-50%,-50%);border-radius:24px;box-shadow:0 2px 6px #16312b52;background:white;color:#063a34;font:bold 14px Arial;border:1px solid #c9d7d3;padding:7px 10px;white-space:nowrap;direction:ltr}#pins button.selected{background:#075648;border-color:white;color:white;z-index:3}#pins button.rent{border:2px solid #967030}#pins button:focus{outline:2px solid orange}#pins svg{position:absolute;inset:0;width:100%;height:100%}.market .controls{top:12px;left:10px}.market .controls button{font-size:18px;padding:3px 9px;line-height:1.6;box-shadow:0 1px 3px #17212517}.legend{direction:rtl;position:absolute;right:9px;top:10px;max-width:80%;font-size:12px;background:#ffffffef;color:var(--pine);padding:4px 9px;border-radius:10px}.credit{position:absolute;bottom:0;right:0;background:#ffffffef;color:#1e5147;padding:1px 5px;font:11px Arial}.credit a{color:inherit}.peek{position:absolute;direction:rtl;left:10px;right:10px;bottom:21px;margin:auto;max-width:460px;background:#fff;box-shadow:0 3px 18px #03261e33;padding:9px 14px;border-radius:15px;display:flex;align-items:center;justify-content:space-between;gap:4px}.peek button{font-size:14px}.peek b{font-size:16px}.peek small{display:block}.chip{font-size:13px;padding:4px 8px}.pills{display:flex;gap:6px;flex-wrap:wrap}.pills button{font-size:13px}.pills .on{background:#ddf2e6}.muted{line-height:1.7}#compareBar{position:fixed;bottom:85px;z-index:40;background:#ffd280;right:18px;border-radius:16px;box-shadow:0 3px 12px #193b3422}.tableWrap{overflow:auto}table{border-collapse:collapse;width:100%}th,td{padding:9px;border:1px solid var(--line);white-space:nowrap;font-size:14px}th{background:#eff6ef}.actions2{display:grid;grid-template-columns:1fr 1fr;gap:7px}.actions2 button{font-size:14px;padding:9px 4px}.warning{background:#fff6de;padding:9px;border-radius:12px;font-size:14px}.panel{padding:10px 0;border-bottom:1px solid var(--line)}.panel p{font-size:15px}.check{display:flex;align-items:center;gap:8px;margin:10px 0}.check input{width:auto;margin:0}.inlineTabs{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:14px}.inlineTabs button{flex:1;font-size:14px;white-space:nowrap}#space{padding-bottom:60px}#space .hero{margin-bottom:10px}.statusLine{font-size:13px;color:#835319;background:#fff8e9;padding:5px 10px}.market .map{min-height:350px}#brandVersion{font-size:11px;color:#c8ddd8;font-weight:400}.market .pinCard{display:flex;gap:8px;margin-top:9px;align-items:center}.market .pinCard button{flex:1;padding:7px;font-size:14px}
@media(max-width:850px){header{height:55px;padding:6px 13px}.brand svg{width:27px}header .brand{font-size:23px}#account{padding:6px 9px;font-size:13px}.bar{padding:8px 10px;gap:5px;flex-wrap:nowrap}.bar button,.bar input,.bar select{font-size:14px;padding:7px}.bar input{font-size:16px;min-width:70px}.bar select{max-width:86px}.bar button svg{width:17px}.bar button span{display:none}#towns{padding:2px 10px 8px}#towns button{font-size:13px;padding:4px 12px}.market{display:flex;flex-direction:column;height:auto;min-height:0}.market aside{padding:12px;overflow:visible}.market .map{order:-1;height:clamp(365px,54dvh,570px)}.market .controls button{padding:3px 8px}#tabs{gap:1px;justify-content:space-around}#tabs button{font-size:12px;padding:4px 2px;flex:1}#pins button{font-size:12px;padding:6px 8px}.peek{bottom:19px;padding:8px 10px}.peek b{font-size:14px}.peek small{font-size:12px}.market .legend{font-size:11px}.market aside .row select{max-width:45%}.market .map{overscroll-behavior:contain}body{padding-bottom:calc(78px + env(safe-area-inset-bottom))}.market .row h2{font-size:17px}.market .row select{font-size:12px}}
</style>
<header><div class="brand"><svg width="36" height="38" viewBox="0 0 40 40" fill="none" stroke="#ffd280" stroke-width="3"><path d="M3 12 22 3 37 11 36 29 17 37 3 29Z M3 12 17 20 37 11M17 20V37M11 16 30 7"/></svg>تُخوم<small>عدن</small></div><div class="row"><button id="account" onclick="login()">دخول / تسجيل</button><span id="brandVersion">2.1</span></div></header>
<div id="tabs"><button class="" onclick="openMarket()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5L9 2 15 5 22 2V19L15 22 9 19 2 22ZM9 2V19M15 5V22"/></svg>السوق</button><button class="" onclick="go(1)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10L12 3 21 10V21H15V14H9V21H3Z"/></svg>أملاكي</button><button class="plus" onclick="add()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12H20M12 4V20"/></svg>إضافة</button><button class="" onclick="inbox()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4H21V17H10L4 21V17H3ZM7 9H17M7 13H13"/></svg>الرسائل</button><button class="" onclick="login()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21C4 12 20 12 20 21"/></svg>حسابي</button></div><section id="space" hidden></section>
<div id="marketTools"><div class="bar"><input id="q" placeholder="ابحث بالحي أو الرقم" aria-label="البحث بالحي أو رقم العقار" oninput="filterChange()"><select id="deal" aria-label="بيع أو إيجار" onchange="filterChange()"><option value="">الكل</option><option value="sale">للبيع</option><option value="rent">للإيجار</option></select><button onclick="filters()" id="filterBtn" aria-label="الفلاتر"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7H8M12 7H21M3 17H13M17 17H21M8 4V10H12V4ZM13 14V20H17V14Z"/></svg><span>الفلاتر</span></button><button onclick="toggleList()" id="listSwitch">القائمة</button></div><div id="towns"></div><div id="net" class="statusLine" hidden></div></div>
<main class="market" id="market"><aside><div class="row"><h2 id="resultHead">عقارات عدن</h2><select id="sort" aria-label="الترتيب" onchange="draw()"><option value="0">الأحدث</option><option value="1">الأقل سعراً</option><option value="2">الأرخص للمتر</option><option value="3">الأكبر مساحة</option></select></div><div class="row"><div id="count"></div><button class="chip" onclick="saveQuery()">حفظ البحث</button></div><div id="cards"></div></aside>
<section class="map" id="map"><div id="sketch" hidden></div><div id="base"></div><div id="pins"></div><div class="legend" id="legend">مواقع تقريبية للأحياء • عدن</div><div class="controls"><button aria-label="تكبير" onclick="zoom(1)">＋</button><button aria-label="تصغير" onclick="zoom(-1)">−</button><button aria-label="إظهار النتائج" onclick="fitMap()">⌂</button></div><div id="info"></div><div class="credit" id="credit">© <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/fixthemap">تصحيح</a></div></section></main><button id="compareBar" hidden onclick="compareNow()"></button>
<dialog id="modal"><div class="row"><h2 id="title"></h2><button onclick="modal.close()">×</button></div><div id="body"></div><p id="notice" role="status"></p></dialog>
`;
const districts=['البريقة','مدينة الشعب','بئر فضل','المنصورة','الشيخ عثمان','خور مكسر','كريتر','المعلا','التواهي','دار سعد'],pos=[[17,60],[26,32],[47,23],[51,48],[76,32],[81,64],[65,73],[43,68],[29,77],[77,14]],money=n=>'$'+Number(n).toLocaleString('en-US',{maximumFractionDigits:2}),read=k=>JSON.parse(localStorage.getItem('aden1'+k)||'[]'),save=(k,v)=>localStorage.setItem('aden1'+k,JSON.stringify(v));
let data=[[310,2,15,12,14400],[412,3,20,20,35000],[128,1,20,15,19500],[234,5,25,20,62000],[115,0,30,20,27000],[504,4,18,15,21600]].map(([id,d,w,h,p])=>({id,d,w,h,p})),pick=310;
const area=a=>(a.kind&&a.kind!=="أرض")||(!a.w&&!a.h&&a.size)?Number(a.size):+(a.w*a.h).toFixed(4);
data.push({id:703,d:3,kind:'شقة',size:145,rooms:3,living:1,kitchen:1,bath:2,level:2,floors:5,lift:'نعم',p:43500},{id:705,d:5,kind:'فيلا',size:360,rooms:5,living:2,kitchen:2,bath:4,floors:2,parking:'نعم',p:91000},{id:706,d:1,kind:'عمارة',size:500,floors:4,flats:8,p:180000},{id:707,d:4,kind:'محل',size:45,level:0,bath:1,p:12500});
let city='<svg viewBox="0 0 900 650" preserveAspectRatio="none"><defs><pattern id="blocks" width="114" height="74" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><rect width="114" height="74" fill="#faf9ef"/><rect x="3" y="3" width="108" height="68" rx="6" fill="#e6e2d3"/>';
for(let i=0;i<8;i++)city+='<rect x="'+(9+i%4*25)+'" y="'+(9+Math.floor(i/4)*30)+'" width="'+(13+i%3*3)+'" height="'+(14+i%4*3)+'" rx="2" fill="#d4d0bf"/>';
city+='</pattern></defs><rect width="900" height="650" fill="url(#blocks)"/><path fill="#bed8af" d="M345 245l60-20 34 80-62 20zM730 74l96-34 17 52-97 33zM90 310l130-42 12 36-126 45z"/>';
for(let path of ['M-10 388L385 257Q490 219 630 248L930 317','M278 -20L419 245 490 419 606 660','M570 -20L671 251 855 670','M0 85L270 123 510 52 900 10','M0 540L548 355 900 472'])city+='<path d="'+path+'" stroke="#d2c3a3" stroke-width="19" fill="none"/><path d="'+path+'" stroke="#fffdf3" stroke-width="15" fill="none"/>';
city+='<path d="M-5 436Q72 405 134 474L212 440 234 496 336 459Q437 412 522 466T696 493L808 548 905 494V660H-5Z" fill="#9ad7de" stroke="#fff6d7" stroke-width="10"/><path d="M0 468Q90 449 135 514T337 493Q434 452 530 507T701 532L808 586 905 540V660H0" fill="#83cbd6"/><text x="300" y="560" font-size="26" fill="#237687">خليج عدن</text>';
pos.forEach(([x,y],i)=>city+='<text class="maptext" text-anchor="middle" x="'+x*9+'" y="'+(y*6.5+58)+'">'+districts[i]+'</text>');city+='</svg>';
function show(t,b){statusMsg('');title.innerText=t;body.innerHTML=b;modal.showModal();modal.scrollTop=0}
function lab(id=pick){let a={...(get(id)||data[0])};a.w=Number(a.w);a.h=Number(a.h);show('محاكاة تداخل الحدود','<p>'+districts[a.d]+' · حرّك الحد الأيسر للجار باتجاه أرضك.</p><div id="plot"></div><input type="range" aria-label="عمق التداخل" min="0" max="'+a.w+'" value="'+Math.min(3,a.w)+'" step=".1" id="depth"><output id="result"></output><small>محاكاة هندسية لحد مشترك كامل بين مستطيلين. تحتاج المقارنة الفعلية إلى إحداثيات القطعتين من مسّاح.</small>');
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
let r=await fetch(base+path,{method:method||(payload?'POST':'GET'),headers:{apikey:key,'Content-Type':'application/json',...(auth&&user?{Authorization:'Bearer '+user.token}:{}),...((path.includes('/rest/')&&!path.includes('/rpc/'))?{Prefer:'resolution=merge-duplicates,return=minimal'}:{})},body:payload?JSON.stringify(payload):undefined});let v=await r.text();let j=v?JSON.parse(v):{};if(!r.ok)throw Error(r.status===429?'طلبات كثيرة، انتظر قليلاً.':j.code==='email_not_confirmed'||j.error_code==='email_not_confirmed'?'فعّل بريدك أولاً.':path.includes('/auth/')?'تعذر الدخول. تحقق من البريد وكلمة المرور وتفعيل الحساب.':'تعذر الوصول لملفاتك. أعد الدخول ثم حاول مرة أخرى.');return j}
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
try{if(!user){ready=true;render();return}
if(user){
 const me=await api('/rest/v1/rpc/tukhum_me',{});
 if(!me?.id)throw Error('تعذر التحقق من الحساب');
 identity=me.id;founder=me.founder===true;
 account.textContent=founder?'المؤسس':'حسابي';
}
let readTable=async t=>user?(await api('/rest/v1/tukhum_'+t+'?select=*&owner_id=eq.'+encodeURIComponent(identity)+'&order=id.desc')).map(r=>({...r.details,id:r.id,parent:r.property_id})): (await guest(t)).reverse();
let pair=await Promise.all([readTable('properties'),readTable('deeds')]);[props,docs]=pair;await loadMine();ready=true;render()}catch(e){$('net').hidden=false;$('net').innerText='تعذر تحميل حسابك. افتح حسابي لإعادة تسجيل الدخول.';$('space').innerHTML='<p>تعذر تحميل المحفظة. تحقق من الاتصال وأعد فتح الحساب.</p><button onclick="loadPortfolio()">إعادة المحاولة</button>'}}
async function write(t,x,del=false){if(!user||!identity||!ready)throw Error('انتظر تحميل المحفظة');const prevOwner=identity;if(user)await api('/rest/v1/tukhum_'+t+(del?'?owner_id=eq.'+encodeURIComponent(identity)+'&id=eq.'+x.id:''),del?null:{id:x.id,details:x,...(t==='deeds'?{property_id:x.parent}:{})},del?'DELETE':'POST');if(identity!==prevOwner)throw Error('تغيّر الحساب');let a=t==='deeds'?docs:props,i=a.findIndex(y=>y.id===x.id);if(i>=0)a.splice(i,1);if(!del)a.unshift(x);render()}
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
function login(){if(user){show(founder?'حساب المؤسس':'حسابي','<p dir="ltr">'+esc(user.email)+'</p>'+myMenu()+(founder?'<div class="box"><b>الحساب الرئيسي للاختبارات</b><p>محمي من الحذف ومن تغيير دور المؤسس داخل المنصة.</p><button class="green" onclick="founderOverview()">لوحة المؤسس</button></div>':'')+'<p>ملفات الحساب منفصلة عن تجربة الزائر. تنتهي الجلسة عند إغلاق علامة التبويب.</p><button class="green" id="exit">تسجيل الخروج</button>');$('exit').onclick=async()=>{let old=user.token;session(null);space.replaceChildren();prefs={};ads=[];reviewData=[];verification="none";messages=[];page=0;criteria={};modal.close();body.replaceChildren();await loadPortfolio();fetch(base+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+old}}).catch(()=>{})};return}
show('حساب تُخوم','<p>تصفّح الخريطة وقارن مجاناً. سجّل لإضافة عقار وحفظ البحث ومراسلة المعلنين. يمكنك نقل ملفات الزائر السابقة من حسابي.</p><form id="authform"><label>البريد الإلكتروني<input type="email" name="email" autocomplete="email" required dir="ltr"></label><label>كلمة المرور<input type="password" name="password" autocomplete="current-password" minlength="8" required dir="ltr" placeholder="8 أحرف على الأقل"></label><button class="green">دخول</button><button value="new">إنشاء حساب</button></form><p class="muted">النسخة تجريبية. استخدم بيانات عقارية وهمية فقط.</p>');
$('authform').onsubmit=act(async e=>{let signup=e.submitter.value==='new',values=Object.fromEntries(new FormData(e.target)),s=await api('/auth/v1/'+(signup?'signup':'token?grant_type=password'),values,'POST',false);if(!s.access_token){statusMsg('راجع بريدك لتفعيل الحساب ثم ارجع هنا وسجّل الدخول.');return}session(s);modal.close();page=0;await loadPortfolio()})}
function go(n){if(n&&!checkAccount())return;modal.close();page=n;render();scrollTo(0,0)}
function render(){document.querySelectorAll('#tabs button').forEach((b,i)=>b.classList.toggle('on',i===(page?1:0)));$('marketTools').hidden=market.hidden=!!page;$('space').hidden=!page;if(!page){draw();return}$('compareBar').hidden=true;let deed=page===2,follow=page===3;
let items=deed?docs:follow?props.filter(x=>x.next||x.log?.length).sort((a,b)=>(a.next||'9999').localeCompare(b.next||'9999')):props;
let today=day(),pending=props.filter(x=>x.next&&x.next<=today).length;
$('space').innerHTML='<div class="inlineTabs">'+['أملاكي','صكوكي','المتابعة'].map((n,i)=>'<button class="'+(page===i+1?'green':'')+'" onclick="go('+(i+1)+')">'+n+'</button>').join('')+'</div><div class="hero"><small style="color:#ffd280">'+(user?(founder?'المؤسس • الحساب الرئيسي للاختبارات':'حساب خاص'):'وضع الزائر • محفوظ على هذا المتصفح فقط')+'</small><h2>'+['','أملاكي','صكوكي ووثائقي','جدول المتابعة'][page]+'</h2><p>'+[null,'عقاراتك خاصة، وتقدر تحفظ العقار حتى لو ما هو للبيع.','اربط كل وثيقة بعقارها. الصكوك لا تظهر في الإعلان ولا تثبت الملكية رسمياً.','عندك '+pending+' متابعة مستحقة. المواعيد تظهر هنا عند فتح المنصة.'][page]+'</p><button class="gold" onclick="'+(deed?'deedForm()':follow&&props.length?'track()':'edit()')+'">＋ '+(deed?'إضافة وثيقة':follow&&props.length?'تسجيل متابعة':'إضافة عقار')+'</button></div><p class="muted">'+props.length+' عقار　 •　 '+docs.length+' وثيقة　 •　 '+pending+' متابعة مستحقة</p><div class="grid">'+(items.map(x=>deed?docCard(x):propCard(x,follow)).join('')||'<article><h3>'+(!ready?'جارٍ التحميل…':deed?'ما عندك وثائق بعد':follow?'ما عندك متابعات حالياً':'ابدأ بأول عقار')+'</h3><p>'+(deed?'أضف عقارك أولاً، ثم اربط به عقد البيع أو البصيرة أو مخطط المساحة.':follow?'سجّل زيارة أو حدّد موعداً من ملف العقار.':'أضف أرضاً أو شقة أو مبنى، ثم اربط به مستنداتك وصورك.')+'</p></article>')+'</div><p class="box">نسخة تجريبية • استخدم صوراً ووثائق وهمية فقط.'+(!user?' ملفات الزائر مرئية لمن يستخدم هذا المتصفح وقد تضيع عند مسح بياناته.':'')+'</p>'}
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
function edit(id,sale=false){if(!checkAccount())return;let x=findP(id)||{},pics=[...(x.photos||[])];show(id?'تعديل العقار':sale?'تجهيز إعلان':'إضافة عقار','<form id="ef">'+pair(select('kind','نوع العقار',kind(x),kinds),select('district','المنطقة',districts[x.d],districts))+input('label','اسم خاص للعقار',x.label,'text','placeholder="مثلاً أرض الوالد"')+select('state','حالة العقار',sale?'مسودة بيع':x.state,['خاص','مؤجر','قيد البناء','مسودة بيع','مباع'])+'<div id="attrs"></div>'+'<p class="muted">أدخل سعر المتر أو الإجمالي، ونحسب لك الثاني تلقائياً.</p>'+pair(input('rate','سعر المتر ($)',x.rate||'','number','min="0.01" step="0.01" inputmode="decimal" dir="ltr" placeholder="0.00"'),input('price','الإجمالي ($)',x.p||'','number','min="0.01" max="99999999" step="0.01" inputmode="decimal" dir="ltr" placeholder="0.00"'))+'<div id="calc" class="box" aria-live="polite"></div>'+input('desc','الوصف العام',x.desc)+'<label>صور العقار فقط • حتى 5 صور<input id="images" type="file" accept="image/*" multiple></label><div id="pics"></div><details><summary>معلومات خاصة • خارج الإعلان</summary>'+pair(input('plot','رقم القطعة',x.plot),input('block','البلوك',x.block))+pair(input('lat','خط العرض',x.lat,'number','step="any" min="-90" max="90"'),input('lng','خط الطول',x.lng,'number','step="any" min="-180" max="180"'))+input('address','العنوان التفصيلي',x.address)+'</details><p>صور وبيانات تجريبية فقط. الإعلان يُحفظ كمسودة خاصة.</p><button class="green">حفظ العقار</button></form>');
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
f.onsubmit=act(async()=>{let a=v();if(Boolean(a.lat)!==Boolean(a.lng))throw Error('أدخل خط العرض وخط الطول معاً');if(a.kind!=='أرض'&&a.level&&a.floors&&+a.level>+a.floors)throw Error('رقم الدور أكبر من عدد أدوار المبنى');let o={...a,guestSource:x.guestSource,...(x.restoreGuest&&a.kind==='أرض'&&a.label==='عقار 101'&&a.district==='المنصورة'&&+a.size===225&&+a.price===112500&&!pics.length?{restoreGuest:true}:{}),priceBasis,id:id||Date.now(),d:districts.indexOf(a.district),p:+a.price,photos:pics,log:x.log||[],next:x.next||''};if(JSON.stringify(o).length>5700000)throw Error('حجم الصور كبير، قلّل عددها');await write('properties',o);go(1);if(sale)previewAd(o.id);else profile(o.id)})}
function facts(x){return album(x)+'<h3>'+summary(x)+'</h3>'+(x.p?'<b>'+money(x.p)+'　•　'+money(x.p/area(x))+' للمتر</b>':'')+'<div class="facts">'+(kind(x)==='أرض'&&x.w&&x.h?'<div>الأبعاد<br>'+Number(x.w)+' × '+Number(x.h)+' م</div>':'')+names(kind(x)).filter(n=>x[n]!==undefined&&x[n]!==''&&x[n]!=='غير محدد').map(n=>'<div><small>'+fields[n]+'</small>'+esc(x[n])+'</div>').join('')+'</div><p>'+esc(x.desc)+'</p>'}
function profile(id){let x=findP(id);show(x.label||kind(x)+' في '+districts[x.d],facts(x)+(x.restoreGuest&&founder?'<div class="box">المساحة مسجلة من بطاقة العقار. لاستكمال الصور والأبعاد افتح هذا الملف من الآيفون الأصلي.<button class="green" onclick="restoreLocal('+id+')">استكمال من هذا الجهاز</button></div>':'')+priceBox(x)+'<div class="act"><button onclick="edit('+id+')">تعديل</button><button onclick="previewAd('+id+')">تجهيز إعلان</button></div><div class="box"><b>بيانات خاصة</b><p>'+esc([x.address,x.plot&&'قطعة '+x.plot,x.block&&'بلوك '+x.block,x.lat&&x.lng&&'النقطة '+x.lat+', '+x.lng].filter(Boolean).join(' • ')||'لم تُضف بيانات خاصة')+'</p><small>النقطة تحدد موقعاً تقريبياً فقط.</small></div><div class="row"><b>صكوك ووثائق</b><button onclick="deedForm('+id+')">＋ وثيقة</button></div>'+docs.filter(d=>d.parent===id).map(docCard).join('')+'<div class="row"><b>سجل المتابعة</b><button onclick="track('+id+')">＋ متابعة</button></div>'+nextDate(x)+(x.log||[]).map(l=>'<div class="box">'+esc(l.date)+' • '+esc(l.note)+'</div>').join('')+'<button class="warn" onclick="removeItem('+id+',false)">حذف العقار</button>')}
function track(id){if(!props.length)return edit();let x=findP(id)||props[0];show('تسجيل متابعة','<form id="tf">'+chooseP(x.id)+input('note','تفاصيل الزيارة أو الملاحظة','','text','placeholder="مثلاً تمت معاينة السور"')+input('next','الموعد القادم • اتركه فارغاً لإلغاء الموعد',x.next,'date')+'<button class="green">حفظ المتابعة</button></form>');let f=$('tf');f.elements.parent.onchange=()=>f.elements.next.value=findP(f.elements.parent.value).next||'';f.onsubmit=act(async()=>{let a=Object.fromEntries(new FormData(f)),y=findP(a.parent);await write('properties',{...y,next:a.next,log:[{date:day(),note:a.note||(a.next?'تحديد موعد '+a.next:'إغلاق الموعد')},...y.log]});profile(y.id)})}
function docCard(d){let x=findP(d.parent);return '<article><span class="badge">'+esc(d.type)+'</span><h3>'+heading(x)+'</h3><small>'+esc([d.num,d.date,d.issuer].filter(Boolean).join(' • '))+'</small><div class="act"><button onclick="docView('+d.id+')">عرض الوثيقة</button><button onclick="profile('+x.id+')">العقار</button></div></article>'}
function deedForm(id){if(!props.length)return show('أضف العقار أولاً','<p>كل صك مرتبط بملف عقار. بعد الحفظ اختر «＋ وثيقة» من الملف.</p><button class="green" onclick="edit()">إضافة عقار</button>');
show('وثيقة خاصة','<form id="df">'+chooseP(id)+select('type','نوع الوثيقة','',['صك ملكية','بصيرة','عقد بيع','مخطط مساحي','حصر ورثة','وكالة','أخرى'])+input('num','رقم أو مرجع الوثيقة','','text','required')+input('issuer','الجهة المصدرة')+input('date','تاريخ الإصدار','','date')+'<label>صورة أو PDF اختياري حتى 3 ميجابايت<input id="attachment" type="file" accept="image/*,application/pdf"></label><p>للتجربة فقط. لا ترفع أصل الصك أو وثائق شخصية. الحفظ لا يعني التصديق.</p><button class="green">ربط الوثيقة بالعقار</button></form>');$('df').onsubmit=act(async e=>{let a=Object.fromEntries(new FormData(e.target)),file=$('attachment').files[0],blob='';if(file){if(file.size>3000000)throw Error('الملف أكبر من 3 ميجابايت');blob=file.type==='application/pdf'?await asData(file):await imageFile(file)}await write('deeds',{...a,id:Date.now(),parent:+a.parent,blob});modal.close();go(2)})}
function docView(id){let d=docs.find(a=>a.id===id);show(d.type,'<h3>'+heading(findP(d.parent))+'</h3><small>سعر العقار الحالي حسب ملفك</small>'+priceLine(findP(d.parent))+priceBox(findP(d.parent))+'<p>'+esc([d.num,d.issuer,d.date].filter(Boolean).join(' • '))+'</p>'+safePic(d.blob).replace('<img','<img style="width:100%"')+(/^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/.test(d.blob)?'<a download="document.pdf" href="'+d.blob+'">تنزيل ملف PDF</a>':'')+'<p>نسخة خاصة • غير مصدّقة</p><div class="act"><button onclick="profile('+d.parent+')">ملف العقار</button><button class="warn" onclick="removeItem('+id+',true)">حذف الوثيقة</button></div>')}
function removeItem(id,deed){if(!deed&&ads.some(a=>a.asset===id&&['pending','live'].includes(a.state)))return statusMsg('اسحب الإعلان من إعلاناتي قبل حذف العقار');if(!deed&&docs.some(d=>d.parent===id))return statusMsg('احذف الوثائق المرتبطة أولاً');show('تأكيد الحذف','<p>سيُحذف '+(deed?'المستند':'العقار وصوره ومتابعاته')+' نهائياً.</p><button id="confirmDelete" class="warn">حذف نهائي</button>');$('confirmDelete').onclick=act(async()=>{await write(deed?'deeds':'properties',{id},true);modal.close()})}
function add(){if(!checkAccount())return;if(!props.length)return edit(null,true);show('تجهيز إعلان','<button class="green" onclick="edit(null,true)">عقار جديد</button><p>أو اختر من أملاكي</p>'+props.map(x=>'<button onclick="previewAd('+x.id+')">'+heading(x)+'</button>').join(' '))}
const centers=[[12.743,44.884],[12.8342,44.9269],[12.869,44.96],[12.856,44.978],[12.8768,44.9931],[12.8115,45.036],[12.78,45.034],[12.792,45.002],[12.786,44.982],[12.895,45.032]];
let center=[12.815,44.963],zoomLevel=11,sketchMode=false,tileErrors=0,shown=[],listOnly=false;
const tiles=new Map(),board=$('map'),baseLayer=$('base'),points=new Map();
const project=([la,lo],z=zoomLevel)=>{const scale=256*2**z;return [(lo+180)/360*scale,(1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI)/2*scale]};
const unproject=([x,y],z=zoomLevel)=>{const scale=256*2**z;return [Math.atan(Math.sinh(Math.PI*(1-2*y/scale)))*180/Math.PI,x/scale*360-180]};
let lastBounds='';
function fitMap(){
 if(listOnly||page)return;
 const ds=[...new Set(shown.map(x=>x.d))],w=board.clientWidth,h=board.clientHeight;
 if(ds.length===1){center=centers[ds[0]];zoomLevel=14}
 else{
 const pts=(ds.length?ds:centers.map((_,i)=>i)).map(d=>project(centers[d],0));
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);
 zoomLevel=Math.max(9,Math.min(14,Math.floor(Math.log2(Math.min(Math.max(140,w-130)/(dx||.001),Math.max(130,h-180)/(dy||.001))))));
 center=unproject([Math.min(...xs)+dx/2,Math.min(...ys)+dy/2+25/2**zoomLevel],0)
 }
 paintMap()
}
function zoom(by){zoomLevel=Math.min(17,Math.max(9,zoomLevel+by));paintMap()}
function useSketch(){if(sketchMode)return;sketchMode=true;$('sketch').innerHTML=city;$('sketch').hidden=false;$('credit').hidden=true;baseLayer.replaceChildren();tiles.clear();board.querySelector('.controls').hidden=true;$('legend').innerText='تعذّر تحميل الشوارع • مخطط توضيحي فقط';paintMap()}
function paintMap(){
 if(listOnly||page||!board.clientWidth)return;
 const w=board.clientWidth,h=board.clientHeight,[cx,cy]=project(center),left=cx-w/2,top=cy-h/2;
 if(!sketchMode){
 const live=new Set();
 for(let tx=Math.floor(left/256);tx<=Math.floor((left+w)/256);tx++)for(let ty=Math.floor(top/256);ty<=Math.floor((top+h)/256);ty++){
 const id=[zoomLevel,tx,ty].join('/');live.add(id);let img=tiles.get(id);
 if(!img){img=new Image();img.alt='';img.draggable=false;img.onerror=()=>{if(img.isConnected&&++tileErrors>=3&&!Array.from(tiles.values()).some(v=>v.naturalWidth))useSketch()};img.onload=()=>{tileErrors=0};img.src='https://tile.openstreetmap.org/'+id+'.png';tiles.set(id,img);baseLayer.append(img)}
 img.style.left=Math.round(tx*256-left)+'px';img.style.top=Math.round(ty*256-top)+'px'
 }
 tiles.forEach((img,id)=>{if(!live.has(id)){img.remove();tiles.delete(id)}})
 }
 let occupied=[],buttons='',lines='',ordered=[...shown].sort((a,b)=>Number(b.id===pick)-Number(a.id===pick));
 for(const x of ordered){
 let [px,py]=project(centers[x.d]);px-=left;py-=top;
 if(sketchMode){px=w*pos[x.d][0]/100;py=h*pos[x.d][1]/100}
 if(px<0||px>w||py<0||py>h)continue;
 let spot=null;
 for(let t=0;t<180&&!spot;t++){
 let ang=t*2.4,r=12*Math.sqrt(t),bx=Math.round(Math.max(53,Math.min(w-50,px+Math.cos(ang)*r))),by=Math.round(Math.max(52,Math.min(h-110,py+Math.sin(ang)*r)));
 if(bx<85&&by<160||occupied.some(([x,y])=>Math.abs(bx-x)<(w<550?85:101)&&Math.abs(by-y)<37))continue;
 spot=[bx,by]
 }
 if(!spot)continue;
 occupied.push(spot);let [bx,by]=spot;
 lines+='<path d="M'+px+' '+py+'L'+bx+' '+by+'" stroke="#295d57" stroke-width="1.3" opacity=".7"/><circle cx="'+px+'" cy="'+py+'" r="3.5" fill="#065f50" stroke="white"/>';
 buttons+='<button title="'+summary(x)+'" aria-label="'+summary(x)+' '+money(x.p)+'" class="'+(x.id===pick?'selected ':'')+(x.deal==='rent'?'rent':'')+'" style="top:'+by+'px;left:'+bx+'px" onclick="choose('+x.id+')">'+money(x.p)+(x.deal==='rent'?' /ش':'')+'</button>'
 }
 $('pins').innerHTML='<svg>'+lines+'</svg>'+buttons;
 const a=get(pick);
 $('info').innerHTML=a?'<div class="peek"><div><b>'+kind(a)+' • '+districts[a.d]+' • '+area(a)+' م²</b><small>'+money(a.p)+period(a)+' · '+(a.demo?'تجريبي':'إعلان')+' · '+(a.deal==='rent'?'إيجار':'بيع')+'</small></div><button class="green" onclick="detail('+a.id+')">التفاصيل</button></div>':'';
 if(!sketchMode)$('legend').textContent='مراكز الأحياء تقريبية • '+occupied.length+' من '+shown.length+' • '+(shown.every(x=>x.demo)&&shown.length?'تجريبي':'عدن')
}
let pinch=0,paintFrame=0;
baseLayer.onpointerdown=e=>{if(sketchMode)return;baseLayer.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);pinch=0};
baseLayer.onpointermove=e=>{const old=points.get(e.pointerId);if(!old)return;points.set(e.pointerId,[e.clientX,e.clientY]);
if(points.size===2){let [a,b]=points.values(),d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(!pinch)pinch=d;if(d>pinch*1.42||d<pinch*.71){zoom(d>pinch?1:-1);pinch=d}return}
const [x,y]=project(center);let [la,lo]=unproject([x+old[0]-e.clientX,y+old[1]-e.clientY]);center=[Math.min(13.1,Math.max(12.55,la)),Math.min(45.35,Math.max(44.58,lo))];if(!paintFrame)paintFrame=requestAnimationFrame(()=>{paintFrame=0;paintMap()})};
baseLayer.onlostpointercapture=baseLayer.onpointerup=baseLayer.onpointercancel=e=>points.delete(e.pointerId);
baseLayer.onwheel=e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();zoom(e.deltaY<0?1:-1)}};
addEventListener('resize',fitMap);

let published=[],prefs={},ads=[],messages=[],verification='none',comparing=[],criteria={},district=-1;
const rpc=(op,args={},secure=true)=>api('/rest/v1/rpc/tukhum_market',{op,args},'POST',secure);
const norm=s=>String(s||'').trim().replace(/[إأآ]/g,'ا').replace(/ئ/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,n=>'٠١٢٣٤٥٦٧٨٩'.indexOf(n)).replace(/\s/g,'');
const period=x=>x.deal==='rent'?' شهرياً':'',publicRows=()=>published.concat(data),get=id=>publicRows().find(x=>x.id===+id);
data.forEach(x=>{x.demo=true;x.deal='sale'});
data.push(...[[721,6,'شقة',110,350],[722,7,'شقة',135,420],[723,8,'محل',60,260],[724,9,'أرض',400,29000],[725,3,'شقة',125,300]].map(([id,d,kind,size,p])=>({id,d,kind,size,p,demo:true,deal:kind==='أرض'?'sale':'rent',...(kind==='شقة'?{rooms:3,bath:2,kitchen:1,level:2,floors:4}:{})})));
function cleanListing(x){return {...x,d:+x.d,p:+x.p,photos:[],w:Number(x.w)||0,h:Number(x.h)||0,demo:false,kind:kind(x)}}
async function fetchFeed(){
 try{const v=await rpc('feed',{},false);published=v.map(cleanListing).filter(x=>districts[x.d]&&Number.isFinite(area(x))&&area(x)>0&&x.p>0);$('net').hidden=true}
 catch{$('net').innerText='تعذّر تحديث السوق. العروض التجريبية متاحة.';$('net').hidden=false}
 if(page===0)draw()
}
function checkAccount(){if(!user){login();return false}if(!ready||!identity){show('الحساب','<p>تعذّر الوصول للحساب أو ما زال التحميل جارياً.</p><button onclick="modal.close();loadPortfolio()">إعادة المحاولة</button>');return false}return true}
function matchRow(x,f){
 const test=norm(f.q);return (f.d<0||x.d===f.d)&&(!test||norm(districts[x.d]+kind(x)+x.id).includes(test))&&(!f.deal||f.deal===x.deal)&&(!f.type||kind(x)===f.type)&&(!+f.max||x.p<=+f.max)&&(!+f.min||x.p>=+f.min)&&(!+f.rate||x.p/area(x)<=+f.rate)&&(!+f.size||area(x)>=+f.size)&&(!+f.rooms||+x.rooms>=+f.rooms)&&(!f.real||!x.demo)&&(!f.liked||prefs.likes?.includes(x.id))
}
const current=()=>({...criteria,d:district,q:q.value,deal:deal.value});
function resetAll(){lastBounds='';criteria={};district=-1;q.value=deal.value='';sort.value='0';filterChange()}
function filterChange(){pick=null;draw()}
function draw(){
 if(page)return;
 const f=current();shown=publicRows().filter(x=>matchRow(x,f));const value=x=>sort.value==='1'?x.p:sort.value==='2'?x.p/area(x):-area(x);
 if(+sort.value)shown.sort((a,b)=>value(a)-value(b));
 if(!shown.some(x=>x.id===pick))pick=shown[0]?.id;
 $('towns').innerHTML=['كل عدن',...districts].map((d,i)=>'<button class="'+(district===i-1?'on':'')+'" onclick="selectDistrict('+(i-1)+')">'+d+'</button>').join('');
 $('resultHead').innerText='عقارات '+(district>=0?districts[district]:'عدن');
 $('count').innerText=shown.length+' نتيجة • '+shown.filter(x=>x.demo).length+' تجريبية';
 $('filterBtn').classList.toggle('on',Object.values(criteria).some(Boolean));
 $('cards').innerHTML=shown.map(x=>'<article class="'+(x.id===pick?'pick':'')+'" onclick="detail('+x.id+')"><div class="row"><div class="pills"><span class="tag">'+(x.deal==='rent'?'للإيجار':'للبيع')+'</span>'+(x.demo?'<span class="light">تجريبي</span>':x.verified?'<span class="badge">هوية موثّقة</span>':'')+'</div><button class="heart" aria-label="حفظ بالمفضلة" onclick="event.stopPropagation();like('+x.id+')">'+(prefs.likes?.includes(x.id)?'♥':'♡')+'</button></div><h3>'+kind(x)+' في '+districts[x.d]+'</h3><div class="row"><b class="money">'+money(x.p)+period(x)+'</b><small>'+money(x.p/area(x))+' / م²</small></div><small>'+area(x)+' م²　'+(x.rooms?esc(x.rooms)+' غرف · '+esc(x.bath||'—')+' حمام':x.w?Number(x.w)+' × '+Number(x.h)+' م':'')+'　 رقم '+x.id+'</small><div class="pinCard"><button onclick="event.stopPropagation();locate('+x.id+')">على الخريطة</button><button onclick="event.stopPropagation();compare('+x.id+')">'+(comparing.includes(x.id)?'✓ محدد':'＋ مقارنة')+'</button><button class="green">التفاصيل</button></div></article>').join('')||'<article>ما فيه نتائج مطابقة.<br><button onclick="resetAll()">مسح الفلاتر</button></article>';
 $('market').classList.toggle('listOnly',listOnly);$('listSwitch').innerText=listOnly?'الخريطة':'القائمة';$('compareBar').hidden=!comparing.length;$('compareBar').innerText='مقارنة ('+comparing.length+')';
 const bounds=district+'|'+shown.map(x=>x.id).join(',');
 if(!listOnly){if(bounds!==lastBounds){lastBounds=bounds;fitMap()}else paintMap()}
}
function selectDistrict(i){lastBounds='';district=i;q.value='';filterChange();$('towns').querySelector('.on')?.scrollIntoView({block:'nearest',inline:'center'})}
function choose(id){if(id===pick)return detail(id);pick=id;[...cards.children].forEach((el,i)=>el.classList.toggle('pick',shown[i]?.id===id));paintMap()}
function locate(id){listOnly=false;pick=id;draw();center=centers[get(id).d];zoomLevel=14;paintMap();scrollTo(0,0)}
function toggleList(){listOnly=!listOnly;render();scrollTo(0,0)}
function home(){lastBounds='';modal.close();listOnly=false;page=0;criteria={};district=-1;q.value=deal.value='';render();scrollTo(0,0)}
function openMarket(){if(criteria.liked){delete criteria.liked}go(0)}
function marketList(){listOnly=true;go(0)}
function filters(){
 show('تصفية العقارات','<form id="flt">'+select('type','نوع العقار',criteria.type||'كل الأنواع',['كل الأنواع',...kinds])+pair(...['min','max'].map((n,i)=>input(n,i?'أعلى سعر ($)':'أقل سعر ($)',criteria[n],'number','min="0" step="any"')))+pair(input('size','أقل مساحة (م²)',criteria.size,'number','min="0" step="any"'),input('rate','أعلى سعر للمتر',criteria.rate,'number','min="0" step="any"'))+input('rooms','الحد الأدنى لغرف النوم',criteria.rooms,'number','min="0"')+'<label class="check"><input name="real" type="checkbox" '+(criteria.real?'checked':'')+'>إخفاء العروض التجريبية</label><button class="green">عرض النتائج</button><button type="button" onclick="resetAll();modal.close()">مسح الفلاتر</button></form>');
 $('flt').onsubmit=e=>{e.preventDefault();let o=Object.fromEntries(new FormData(e.target));if(o.type==='كل الأنواع')o.type='';if(+o.max&&+o.max<+o.min)return statusMsg('راجع حدود السعر');criteria=o;modal.close();filterChange()}
}
function compare(id){if(comparing.includes(id))comparing=comparing.filter(i=>i!==id);else if(comparing.length<3)comparing.push(id);else return compareNow();draw()}
function compareNow(){
 const items=comparing.map(get).filter(Boolean);
 show('مقارنة العقارات','<p>اختر حتى ثلاثة عروض. أسعار الإيجار شهرية.</p><div class="tableWrap"><table>'+[['العقار',x=>kind(x)+' '+x.id],['الحي',x=>districts[x.d]],['السعر',x=>money(x.p)+period(x)],['المساحة',x=>area(x)+' م²'],['سعر المتر',x=>money(x.p/area(x))],['غرف النوم',x=>x.rooms],['الحمامات',x=>x.bath],['الدور',x=>x.level],['المصعد',x=>x.lift],['المصدر',x=>x.demo?'تجريبي':'إعلان']].map(([n,fn])=>'<tr><th>'+n+'</th>'+items.map(x=>'<td>'+esc(fn(x)??'—')+'</td>').join('')+'</tr>').join('')+'</table></div><div class="act"><button onclick="modal.close()">عودة</button><button onclick="comparing=[];draw();modal.close()">مسح المقارنة</button></div>')
}
function nearby(x){
 const [la,lo]=centers[x.d];
 return '<p><a href="https://www.openstreetmap.org/#map=16/'+la+'/'+lo+'" target="_blank" rel="noopener">استكشف الطرق والخدمات حول مركز الحي ↗</a></p>'
}
function videoId(v){
 if(!v)return '';
 try{const url=new URL(v),id=url.hostname==='youtu.be'?url.pathname.slice(1):['youtube.com','www.youtube.com','m.youtube.com'].includes(url.hostname)?(url.pathname.startsWith('/shorts/')?url.pathname.split('/')[2]:url.searchParams.get('v')):'';
 if(/^[a-zA-Z0-9_-]{11}$/.test(id))return id}catch{}
 throw Error('أدخل رابط فيديو YouTube صحيحاً أو اتركه فارغاً.')
}
function sellerNote(x){return '<p class="muted">'+(x.demo?'عرض افتراضي للتجربة':('صفة المعلن بحسب إفادته • '+(x.role==='agent'?'وسيط مفوّض':'مالك')) )+'</p>'+(/^[A-Za-z0-9_-]{11}$/.test(x.video||'')?'<p><a target="_blank" rel="noreferrer noopener" href="https://www.youtube.com/watch?v='+x.video+'">مشاهدة فيديو العقار على YouTube ↗</a></p>':'')}
function detail(id){
 let x=get(id);if(!x)return;
 if(user&&ready){prefs.seen=[id,...(prefs.seen||[]).filter(n=>n!==id)].slice(0,25);syncPrefs()}
 let others=publicRows().filter(y=>y.id!==id&&kind(y)===kind(x)&&y.deal===x.deal&&y.demo===x.demo),local=others.filter(y=>y.d===x.d);
 show(kind(x)+' في '+districts[x.d],'<div class="pills"><span class="badge">'+(x.deal==='rent'?'إيجار شهري':'للبيع')+' • '+id+'</span>'+(x.demo?'<span class="light">تجريبي • لا يوجد معلن</span>':'')+'</div><div id="publicImages"></div>'+facts({...x,photos:[]})+sellerNote(x)+priceBox(x)+'<div class="actions2"><button onclick="modal.close();locate('+id+')">موقع الحي</button><button onclick="like('+id+');if(user&&ready)detail('+id+')">'+(prefs.likes?.includes(id)?'♥ محفوظ':'♡ المفضلة')+'</button></div><p class="muted">الموقع مركز الحي تقريباً. العنوان الدقيق والصكوك خاصة.</p>'+nearby(x)+'<div class="box"><b>حالة التحقق</b><p>هوية المعلن • '+(x.verified?'تمت مراجعتها':'غير موثّقة')+'</p>الملكية والمساحة والنزاعات • لم تُفحص</div>'+(x.w&&x.h?'<button onclick="lab('+id+')">محاكاة تداخل تجريبية</button>':'')+(local.length?'<p>متوسط سعر المتر في '+local.length+' عرض مشابه بالحي '+money(local.reduce((a,b)=>a+b.p/area(b),0)/local.length)+'</p>':'')+(x.history?.length?'<details><summary>سجل الأسعار</summary>'+x.history.map(y=>'<p>'+esc(y.date)+' • '+money(y.p)+'</p>').join('')+'</details>':'')+'<div class="act">'+Object.entries(actions).filter(([k])=>k!=='reply').map(([k,n])=>'<button onclick="contact('+id+',\''+k+'\')">'+n+'</button>').join('')+'</div>'+(others.length?'<h3>عروض مشابهة</h3>'+others.slice(0,3).map(y=>'<button class="chip" onclick="detail('+y.id+')">'+districts[y.d]+' • '+money(y.p)+'</button>').join(''):''));
 if(x.hasImages){let target=$('publicImages');target.innerText='تحميل الصور…';rpc('images',{id},false).then(photos=>target.innerHTML=album({photos})).catch(()=>target.innerText='تعذّر تحميل الصور')}
}

const actions={message:'مراسلة المعلن',offer:'تقديم عرض',visit:'طلب معاينة',location:'طلب الموقع',report:'إبلاغ الإدارة',reply:'رد'};
const statename={pending:'قيد المراجعة',live:'منشور',rejected:'مرفوض أو موقوف',closed:'مغلق',verified:'موثّق',none:'غير موثّق'};
let prefsChain=Promise.resolve();
async function loadMine(){const owner=identity,r=await rpc('mine');if(owner!==identity)return;prefs=r.prefs||{};ads=r.ads||[];messages=r.messages||[];verification=r.verification}
function syncPrefs(){
 let owner=identity,copy=JSON.parse(JSON.stringify(prefs));
 prefsChain=prefsChain.then(()=>owner&&owner===identity?rpc('prefs',{prefs:copy}):null).catch(()=>{if(identity===owner){$('net').hidden=false;$('net').innerText='تعذّر حفظ التفضيلات في الحساب.'}});
 return prefsChain
}
function like(id){
 if(!checkAccount())return;
 let ids=prefs.likes||[];prefs.likes=ids.includes(id)?ids.filter(i=>i!==id):[id,...ids].slice(0,100);prefs.prices={...prefs.prices,[id]:get(id).p};syncPrefs();draw()
}
function saveQuery(){if(!checkAccount())return;const f=current();prefs.queries=[{f,ids:shown.map(x=>x.id).slice(0,100)},...(prefs.queries||[])].slice(0,12);syncPrefs();saved()}
function saved(){
 const queries=prefs.queries||[],changes=(prefs.likes||[]).map(get).filter(x=>x&&+x.p<+prefs.prices?.[x.id]);
 show('البحث والتنبيهات','<p>تظهر المستجدات هنا عند فتح الموقع. تنبيه انخفاض السعر يعتمد على السعر وقت الحفظ.</p>'+changes.map(x=>'<button onclick="detail('+x.id+')">انخفض سعر '+summary(x)+' إلى '+money(x.p)+'</button>').join('')+'<h3>عمليات البحث المحفوظة</h3>'+(queries.map(({f,ids},i)=>'<div class="panel"><b>'+esc([districts[f.d]||'عدن',f.q,f.type,f.deal==='sale'?'بيع':f.deal==='rent'?'إيجار':'',f.max?'حتى '+money(f.max):''].filter(Boolean).join(' · '))+'</b><p>'+publicRows().filter(x=>matchRow(x,f)&&!ids.includes(x.id)).length+' عروض جديدة</p><button onclick="recall('+i+')">عرض</button> <button onclick="prefs.queries.splice('+i+',1);syncPrefs();saved()">حذف</button></div>').join('')||'<p>من السوق اضغط حفظ البحث.</p>')+'<h3>شاهدت مؤخراً</h3>'+(prefs.seen||[]).map(get).filter(Boolean).map(x=>'<button class="chip" onclick="detail('+x.id+')">'+summary(x)+'</button>').join(''))
}
function recall(i){const f=prefs.queries[i].f;home();district=f.d;q.value=f.q;deal.value=f.deal;criteria={...f};delete criteria.q;delete criteria.d;delete criteria.deal;filterChange();prefs.queries[i].ids=shown.map(x=>x.id).slice(0,100);syncPrefs()}
function contact(id,type){
 if(!checkAccount())return;
 if(type!=='reply'&&get(id)?.demo)return show(actions[type],'<p>هذا مثال تجريبي بدون معلن. اختر إعلاناً منشوراً للتواصل.</p>');
 if(type!=='reply'&&ads.some(a=>a.id===id))return show('إعلانك','<p>هذا إعلانك. تابع الردود من الرسائل.</p>');
 const preset={visit:'أرغب بمعاينة العقار، ما الوقت المناسب؟',location:'هل يمكنك مشاركة موقع العقار معي في المحادثة؟'};
 show(actions[type],'<form id="sendForm"><p>رقم '+(type==='reply'?'الرسالة':'العقار')+' '+id+'</p>'+input('msg',type==='offer'?'قيمة العرض بالدولار':'رسالتك',preset[type]||'',type==='offer'?'number':'text','required '+(type==='offer'?'min="1" step=".01"':''))+'<p>لا تُرسل وثائق خاصة. طلب الموقع لا يشارك إحداثياتك تلقائياً.</p><button class="green">إرسال</button></form>');
 $('sendForm').onsubmit=act(async e=>{let msg=e.target.elements.msg.value.trim();if(!msg)throw Error('أدخل رسالة');await rpc('send',{id,action:type,msg:type==='offer'?money(msg):msg});await inbox()})
}
async function inbox(){
 if(!checkAccount())return;show('الرسائل','جارٍ التحميل…');let owner=identity;
 try{await prefsChain;await loadMine();if(!modal.open||owner!==identity)return;
 show('الرسائل والطلبات','<button onclick="inbox()">تحديث</button>'+(messages.map(m=>'<div class="panel"><b>'+(m.sent?'صادر':'وارد')+' • '+actions[m.action]+' • عقار '+m.listing+'</b><p>'+esc(m.msg)+'</p><small>'+esc(new Date(m.created).toLocaleString('ar'))+'</small> '+(!m.sent?'<button onclick="contact('+m.id+',\'reply\')">رد خاص</button>':'')+'</div>').join('')||'<p>لا توجد رسائل أو عروض حتى الآن.</p>'))}catch{statusMsg('تعذّر تحديث الرسائل.')}
}
function myMenu(){
 return '<div class="actions2"><button onclick="go(1)">أملاكي</button><button onclick="go(2)">صكوكي</button><button onclick="go(3)">المتابعة</button><button onclick="myAds()">إعلاناتي</button><button onclick="home();criteria.liked=true;marketList()">المفضلة</button><button onclick="saved()">البحث والتنبيهات</button><button onclick="inbox()">الرسائل والعروض</button><button onclick="importLocal()">ملفات الزائر</button></div><p class="box">حالة الهوية • '+statename[verification]+'</p>'+(verification==='none'||verification==='rejected'?'<button onclick="verifyRequest()">طلب توثيق الهوية</button>':'')+(founder?'<button class="green" onclick="reviewQueue()">مراجعة الإعلانات والحسابات</button>':'')
}
function verifyRequest(){if(!checkAccount())return;show('طلب مراجعة الهوية','<p>يظهر بريد حسابك للمؤسس للمراجعة اليدوية. لا ترفع هويتك هنا. توثيق الهوية لا يثبت ملكية أي عقار.</p><button class="green" id="verifyMe">إرسال الطلب</button>');$('verifyMe').onclick=act(async()=>{await rpc('verify');verification='pending';login()})}
function myAds(){
 if(!checkAccount())return;
 show('إعلاناتي','<button class="green" onclick="add()">تجهيز إعلان</button>'+props.map(x=>{const a=ads.find(i=>i.asset===x.id);return '<div class="panel"><b>'+heading(x)+'</b> • '+(a?statename[a.state]:'خاص')+'<div class="act"><button onclick="previewAd('+x.id+')">معاينة وتجهيز</button>'+(a&&['pending','live'].includes(a.state)?'<button onclick="closeAd('+a.id+')">سحب الإعلان</button>':'')+'</div></div>'}).join(''))
}
function closeAd(id){show('سحب الإعلان','<p>سيختفي الإعلان ويبقى ملف العقار الخاص.</p><button id="closeNow" class="green">تأكيد السحب</button>');$('closeNow').onclick=act(async()=>{await rpc('close',{id});await loadMine();await fetchFeed();myAds()})}
function previewAd(id){
 if(!checkAccount())return;const x=findP(id);
 show('معاينة الإعلان',facts(x)+priceBox(x)+'<p class="warning">راجع الوصف والصور قبل الإرسال. العنوان الدقيق والصكوك لا تُنقل للإعلان. إعادة الإرسال توقف العرض حتى المراجعة.</p><button onclick="edit('+id+',true)">تعديل البيانات والسعر</button>'+(x.p?'<form id="publishForm"><label>صفة المعلن<select name="sellerRole"><option value="owner">مالك</option><option value="agent">وسيط مفوض</option></select></label><label>رابط فيديو عام على YouTube (اختياري)<input name="videoLink" type="url" dir="ltr"></label><label>نوع العرض<select name="mode"><option value="sale">بيع • '+money(x.p)+'</option><option value="rent">إيجار شهري • '+money(x.p)+'</option></select></label>'+(x.photos.length?'<label class="check"><input type="checkbox" name="photos">أوافق على نشر صور العقار الظاهرة أعلاه</label>':'')+'<label class="check"><input required type="checkbox">أنا مخوّل بالإعلان وأوافق على نشر المواصفات والسعر والحي والوصف بعد مراجعة الإدارة.</label><button class="green">إرسال للمراجعة</button></form>':'<p>أضف السعر أولاً.</p>')+'<button onclick="profile('+id+')">العودة للملف</button>');
 if($('publishForm'))$('publishForm').onsubmit=act(async e=>{let el=e.target.elements;await rpc('submit',{id,role:el.sellerRole.value,video:videoId(el.videoLink.value.trim()),deal:el.mode.value,consent:'yes',photos:el.photos?.checked?'yes':'no'});await loadMine();await fetchFeed();myAds()})
}
let reviewData=[];
async function reviewQueue(){
 if(!founder)return;show('مراجعة المؤسس','جارٍ التحميل…');
 try{const r=await rpc('queue');if(!founder||!modal.open)return;reviewData=r.ads;
 show('مراجعة المؤسس','<h3>الإعلانات</h3>'+(r.ads.map((x,i)=>'<div class="panel">'+summary(cleanListing(x))+' • '+statename[x.state]+' <button onclick="reviewOne('+i+')">مراجعة</button></div>').join('')||'<p>لا توجد إعلانات.</p>')+'<h3>طلبات التوثيق</h3><p>لا تعتمد الهوية إلا بعد التحقق المستقل من صاحبها.</p>'+r.people.map((x,i)=>'<div class="panel">'+esc(x.email)+' • '+statename[x.state]+'<div class="act">'+(x.state==='pending'?'<button id="accept'+i+'">اعتماد بعد التحقق</button>':'')+'<button id="deny'+i+'">رفض أو إلغاء</button></div></div>').join(''));
 r.people.forEach((x,i)=>['accept','deny'].forEach(n=>{let el=$(n+i);if(el)el.onclick=act(async()=>{if(!confirm('تأكيد تغيير حالة الهوية؟'))return;await rpc('verification',{person:x.id,action:n==='accept'?'verified':'rejected'});await reviewQueue()})}))
 }catch{statusMsg('تعذر تحميل طلبات المراجعة.')}
}
async function reviewOne(i){
 if(!founder)return;const {id,state,hasImages,...snapshot}=reviewData[i];show('مراجعة إعلان','جارٍ تحميل الصور…');
 try{let images=await rpc('images',{id});if(!founder||!modal.open)return;
 show('مراجعة إعلان '+id,facts({...cleanListing(snapshot),photos:images})+sellerNote(snapshot)+'<p>'+(snapshot.deal==='rent'?'إيجار شهري':'بيع')+'</p><p>تأكد من خلو المحتوى من معلومات خاصة. النشر لا يعني إثبات الملكية.</p>'+(state==='pending'?'<button class="green" id="live">موافقة ونشر للعامة</button>':'')+'<button id="rejected">رفض أو إيقاف</button>');
 for(let action of ['live','rejected'])if($(action))$(action).onclick=act(async()=>{if(!confirm('تأكيد القرار؟'))return;await rpc('review',{id,action,snapshot,images});await fetchFeed();await reviewQueue()})
 }catch{statusMsg('تعذر عرض الإعلان')}
}
async function importLocal(){
 if(!checkAccount())return;
 try{await openLocal();const [ps,ds]=await Promise.all([guest('properties'),guest('deeds')]);for(const old of read('lots'))if(old.mine&&Number.isSafeInteger(old.id)&&districts[old.d]&&+old.w>0&&+old.h>0&&!ps.some(x=>x.id===old.id))ps.push({id:old.id,kind:'أرض',w:+old.w,h:+old.h,p:+old.p,d:+old.d,label:'مسودة قديمة',state:'خاص',photos:[],log:[],next:''});
 show('ملفات الزائر على هذا الجهاز','<p>اختر ملفك فقط. تُنسخ بيانات العقار وصوره والوثائق المرتبطة به إلى حسابك الخاص دون حذف الأصل المحلي.</p>'+(ps.map((x,i)=>'<div class="panel">'+heading(x)+' • '+summary(x)+' • '+ds.filter(d=>d.parent===x.id).length+' وثائق <button id="copy'+i+'">مراجعة النقل</button></div>').join('')||'<p>لا توجد أملاك زائر في هذا المتصفح.</p>'));
 ps.forEach((x,i)=>$('copy'+i).onclick=act(async()=>{
 const match=props.find(p=>p.id===x.id||p.guestSource===x.id||(sameGuest(x)&&p.label===x.label&&area(p)===225&&p.d===3));
 if(match?.restoreGuest)return restoreLocal(match.id);
 if(match&&!match.guestSource)return profile(match.id);
 if(!confirm('هل هذه ملفاتك وتريد نسخها إلى حسابك الحالي؟'))return;
 const newId=match?.id||Date.now();if(!match)await write('properties',{...x,id:newId,guestSource:x.id});
 for(let d of ds.filter(d=>d.parent===x.id))if(!docs.some(y=>y.guestSource===d.id))await write('deeds',{...d,id:Math.max(Date.now(),...docs.map(y=>+y.id+1)),guestSource:d.id,parent:newId});
 go(1);profile(newId)
 }))
 }catch{statusMsg('تعذر قراءة ملفات الزائر من هذا الجهاز.')}
}

page=0;
loadPortfolio();fetchFeed();