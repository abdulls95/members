import { html } from '../core/ui.js';
import { getLang } from '../core/i18n.js';
const tx=(ar,en)=>getLang()==='ar'?ar:en;
export function inspectLink(value) {
  const url=new URL(value);
  if(!['http:','https:'].includes(url.protocol)) throw Error('scheme');
  const keys=[...new Set(url.searchParams.keys())];
  for (const k of keys) if (/^(utm_|fbclid$|gclid$|msclkid$)/i.test(k)) url.searchParams.delete(k);
  const login=Boolean(url.username || url.password);
  url.username=url.password='';
  return {host:url.hostname,protocol:url.protocol,path:url.pathname,keys,login,clean:url.href};
}
export async function fingerprint(buffer) {
  return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buffer)),b=>b.toString(16).padStart(2,'0')).join('');
}
export const inspect={
  render:()=>html`<div class="eyebrow">CORNOD / OSINT</div>
    <h1>${tx('فحص المصادر','Source inspection')}</h1>
    <p>${tx('الفحص محلي دون فتح الرابط أو رفع الملف. لا يضمن سلامة المحتوى.','Local analysis without visiting links or uploading files. This does not establish safety.')}</p>
    <div class="grid g2">
      <form class="card accent" id="link-check"><h3>${tx('تحليل رابط','URL inspector')}</h3>
      <div class="studio-bar"><input class="input" type="url" dir="ltr" maxlength="4096" required placeholder="https://example.org" aria-label="URL">
      <button class="btn primary">${tx('تحليل','Analyze')}</button></div>
      <pre class="inspect-out" role="status"></pre></form>
      <section class="card accent"><h3>${tx('بصمة ملف','File fingerprint')} · SHA-256</h3>
      <input type="file" class="input" id="file-hash" aria-label="SHA-256">
      <p class="meta">${tx('الحد الأقصى 32 ميجابايت','Maximum 32 MiB')}</p>
      <pre class="inspect-out" id="digest" role="status"></pre></section>
    </div>`,
  mount(root) {
    const form=root.querySelector('#link-check'), file=root.querySelector('#file-hash');
    form.onsubmit=e=>{
      e.preventDefault();
      const result=form.querySelector('pre');
      try {
        const d=inspectLink(form.querySelector('input').value);
        result.textContent=[
          d.login?tx('تنبيه، الرابط يحتوي بيانات دخول','Warning: embedded credentials'):'',
          tx('المضيف','Host')+'  '+d.host,
          tx('البروتوكول','Protocol')+'  '+d.protocol,
          tx('المسار','Path')+'  '+d.path,
          tx('أسماء المعاملات','Parameters')+'  '+(d.keys.join(', ')||'—'),
          tx('بعد إزالة معرّفات التتبع الشائعة وبيانات الدخول','Without common tracking parameters and credentials'),d.clean
        ].filter(Boolean).join('\n');
      } catch { result.textContent=tx('استخدم رابط HTTP أو HTTPS صالحًا','Enter a valid HTTP or HTTPS URL'); }
    };
    file.onchange=async()=>{
      const item=file.files[0], out=root.querySelector('#digest');
      out.textContent='';
      if(!item) return;
      if(item.size>33554432){out.textContent=tx('الملف أكبر من الحد','File too large');return;}
      try {
        const hash=await fingerprint(await item.arrayBuffer());
        if(file.files[0]===item) out.textContent=item.name+' · '+item.size+' B\n'+hash;
      } catch {out.textContent=tx('تعذرت قراءة الملف','Unable to read file');}
    };
  }
};