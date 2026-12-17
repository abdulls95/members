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