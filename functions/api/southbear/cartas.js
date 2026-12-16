import {normalize,validSlug,reserved} from '../../../src/server/menu-store.js';

const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}});
const fail=(error,status=400)=>reply({error},status);

export async function onRequest({request,env}){
  const db=env.SOUTHBEAR_DB;
  try{
    await db.prepare(`CREATE TABLE IF NOT EXISTS digital_menus (
      slug TEXT PRIMARY KEY, name TEXT NOT NULL, content TEXT NOT NULL,
      live INTEGER NOT NULL DEFAULT 0, version INTEGER NOT NULL DEFAULT 1,
      updated TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )`).run();
    if(request.method==='GET'){
      const slug=new URL(request.url).searchParams.get('slug');
      if(!slug)return reply((await db.prepare('SELECT slug,name,live FROM digital_menus ORDER BY updated DESC,slug').all()).results);
      const row=await db.prepare('SELECT * FROM digital_menus WHERE slug=?').bind(slug).first();
      return row?reply({...JSON.parse(row.content),slug,version:row.version,live:!!row.live}):fail('Carta no encontrada.',404);
    }
    if(!['POST','PUT'].includes(request.method))return fail('Método no permitido.',405);
    const raw=await request.text();
    if(raw.length>400000)return fail('Carta demasiado grande.',413);
    let data,menu;
    try{
      data=JSON.parse(raw);
      if(!validSlug(data?.slug))return fail('Enlace reservado o incorrecto. Usa minúsculas, números y guiones.');
      menu=normalize(data);
    }catch(e){return fail(e instanceof TypeError||e instanceof SyntaxError?'Datos incorrectos.':e.message)}
    const {slug,version}=data;
    if(await reserved(env,request,slug))return fail('Esta dirección pertenece a la web. Elige otra.',409);
    const content=JSON.stringify(menu);
    if(request.method==='POST'){
      const r=await db.prepare('INSERT INTO digital_menus (slug,name,content) VALUES (?,?,?) ON CONFLICT(slug) DO NOTHING').bind(slug,menu.name,content).run();
      return r.meta.changes?reply({slug,version:1,live:false,...menu},201):fail('Ya existe una carta con ese enlace.',409);
    }
    if(!Number.isSafeInteger(version)||typeof data.live!=='boolean')return fail('Versión o estado incorrecto.');
    const r=await db.prepare('UPDATE digital_menus SET name=?,content=?,live=?,version=version+1,updated=CURRENT_TIMESTAMP WHERE slug=? AND version=?').bind(menu.name,content,Number(data.live),slug,version).run();
    return r.meta.changes?reply({slug,version:version+1,live:data.live,...menu}):fail('La carta cambió en otra ventana. Copia tus cambios y vuelve a abrirla.',409);
  }catch{return fail('No se pudo acceder a las cartas. Vuelve a intentarlo.',503)}
}
