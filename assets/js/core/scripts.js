import { AUTH } from './auth-config.js';
import { getAccessToken } from './auth-client.js';
export function filename(value) {
  const name = value.trim().replace(/\.js$/i,'') + '.js';
  if (!/^[a-zA-Z0-9_-][a-zA-Z0-9_.-]{0,59}\.js$/.test(name)) throw Error('name');
  return name;
}
export async function scripts(method='GET', name='', source='', revision='', request=fetch) {
  const url = new URL(AUTH.origin + '/rest/v1/cornod_scripts');
  url.searchParams.set('select', method === 'GET' && name ? 'name,revision,source' : 'name,revision');
  if (name && method !== 'POST') url.searchParams.set('name','eq.'+filename(name));
  if (method==='GET' && !name) url.searchParams.set('order','name.asc');
  if (['PATCH','DELETE'].includes(method)) {
    if (!name || !revision) throw Error('conflict');
    url.searchParams.set('revision','eq.'+revision);
  }
  const body = method==='POST' ? {name:filename(name),source} :
    method==='PATCH' ? {source,revision:crypto.randomUUID()} : undefined;
  const res = await request(url, {method,body:JSON.stringify(body),cache:'no-store', credentials:'omit',
    headers:{apikey:AUTH.publishableKey,Authorization:'Bearer '+getAccessToken(),
      'Content-Type':'application/json',Prefer:'return=representation'}});
  if (!res.ok) throw Error(res.status===409 ? 'conflict' : res.status===401 ? 'expired' : 'network');
  const rows = await res.json();
  if (name && !rows.length) throw Error('conflict');
  return rows;
}