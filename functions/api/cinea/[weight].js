// Serve only the web cuts used by the Vanesa menu, without committing font files.
export async function onRequestGet({env,params,request}){
  if(!/^[345]00$/.test(params.weight))return new Response(null,{status:404});
  const row=await env.SOUTHBEAR_DB.prepare("SELECT woff2 FROM menu_webfonts WHERE family='vp-cinea' AND weight=?").bind(Number(params.weight)).first();
  if(!row)return new Response(null,{status:404});
  const bytes=Uint8Array.from(atob(row.woff2),s=>s.charCodeAt(0));
  const headers={'Content-Type':'font/woff2','Cache-Control':'public,max-age=604800','Vary':'Origin'};
  // The editor previews the page in an isolated srcdoc frame.
  if(request.headers.get('Origin')==='null')headers['Access-Control-Allow-Origin']='null';
  return new Response(bytes,{headers});
}
