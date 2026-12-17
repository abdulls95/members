const headers = {
  'Access-Control-Allow-Origin':'https://abdulls95.github.io',
  'Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info',
  'Access-Control-Allow-Methods':'POST, OPTIONS',
  'Content-Type':'application/json', 'Cache-Control':'no-store'
};
const reply=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers});
Deno.serve(async req=>{
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 if(req.method!=='POST')return reply({},405);
 const token=req.headers.get('authorization')||'';
 if(!token.startsWith('Bearer '))return reply({},401);
 try {
  const {handle}=await req.json();
  if(typeof handle!=='string'||!/^\w[\w.]{0,23}$/.test(handle)||handle.endsWith('.'))return reply({},400);
  const root=Deno.env.get('SUPABASE_URL')!;
  const authHeaders={apikey:Deno.env.get('SUPABASE_ANON_KEY')!,Authorization:token};
  const res=await fetch(root+'/auth/v1/user',{headers:authHeaders,signal:AbortSignal.timeout(4500)});
  if(!res.ok)return reply({},401);
  const {id}=await res.json();
  const status=await fetch(root+'/rest/v1/account_approvals?select=status&user_id=eq.'+encodeURIComponent(id),{headers:authHeaders,signal:AbortSignal.timeout(4500)});
  if(!status.ok||!['approved','owner'].includes((await status.json())[0]?.status))return reply({},403);
  const profile='https://www.tiktok.com/@'+handle;
  const upstream=await fetch('https://www.tiktok.com/oembed?url='+encodeURIComponent(profile),{redirect:'error',signal:AbortSignal.timeout(5500)});
  if(!upstream.ok)return reply({},upstream.status===429?429:502);
  const result=await upstream.json();
  const author=new URL(result.author_url);
  if(!['www.tiktok.com','tiktok.com'].includes(author.hostname)||author.pathname.replace(/\/$/,'').toLowerCase()!=='/@'+handle.toLowerCase()||typeof result.author_name!=='string')return reply({},502);
  return reply({name:result.author_name.slice(0,160),url:profile});
 }catch{return reply({},502)}
});