export const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function handle(s){
 const v=s.trim().replace(/^@/,'');
 if(!/^[\p{L}\p{N}_.-]{1,64}$/u.test(v)||/^\.+$/.test(v)) throw Error('invalid');
 return v;
}
export function domain(s){
 const match=/^[^\s@]+@([a-z0-9.-]+)$/i.exec(s.trim());
 if(!match||!match[1].includes('.')||match[1].length>253||match[1].split('.').some(l=>!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(l)))throw Error('invalid');
 return match[1].toLowerCase();
}
export function link(s){
 const u=new URL(s);
 if(!['https:','http:'].includes(u.protocol))throw Error('invalid');
 u.password=u.username='';
 for(const k of [...u.searchParams.keys()])if(/^(utm_|fbclid$|gclid$|msclkid$)/i.test(k))u.searchParams.delete(k);
 return u;
}
export async function hash(data){
 return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('');
}
export function suggest(value){
 const s=value.trim();
 if(/^https?:\/\//i.test(s))return 'link';
 if(s.includes('@')&&!s.startsWith('@'))return 'email';
 if(s.startsWith('@'))return 'user';
 if(/^[a-z0-9-]+(?:\.[a-z0-9-]+)+\/?$/i.test(s))return 'link';
 return /\s/.test(s)?'news':'user';
}
export function digestNotes(rows){
 const seen=new Set(),lines=[];
 for(const v of rows){
  if(['Dismissed','مستبعد'].includes(v.level))continue;
  const line=String(v.body).replace(/\s+/g,' ').trim();
  const key=line.toLowerCase();
  if(!line||seen.has(key))continue;
  seen.add(key);
  lines.push({line:line.slice(0,200)+(line.length>200?'…':''),level:v.level});
  if(lines.length===6)break;
 }
 return lines;
}