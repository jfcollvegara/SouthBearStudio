import {validSlug,reserved} from '../src/server/menu-store.js';
import {renderMenu} from '../src/menu-render.js';

export async function onRequest({request,env,next,params}){
  const slug=params.cliente;
  if(!['GET','HEAD'].includes(request.method)||!validSlug(slug)||!env.SOUTHBEAR_DB)return next();
  try{
    if(await reserved(env,request,slug))return next();
    const row=await env.SOUTHBEAR_DB.prepare('SELECT content,live FROM digital_menus WHERE slug=?').bind(slug).first();
    if(!row)return next();
    const headers={'Cache-Control':'no-store','Content-Type':'text/html; charset=utf-8',
      'Content-Security-Policy':"default-src 'none'; img-src data:; font-src 'self'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
      'X-Content-Type-Options':'nosniff'};
    if(!row.live)return new Response('Carta no disponible.',{status:404,headers});
    return new Response(request.method==='HEAD'?null:renderMenu(JSON.parse(row.content)),{headers});
  }catch{return next()}
}
