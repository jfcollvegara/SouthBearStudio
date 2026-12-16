import {getTheme} from '../menu-themes.js';
export function validSlug(s){
  return typeof s==='string' && s.length<=64 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)
    && !'api acceso admin en servicios proyectos contacto blog cdn-cgi carta cartas formulario formularios'.split(' ').includes(s);
}
export async function reserved(env,request,slug){
  const res=await env.ASSETS.fetch(new URL('/menu-reserved.json',request.url).href);
  const names=await res.json();
  if(!Array.isArray(names))throw Error('Missing routes');
  return names.includes(slug);
}
export function normalize(data){
  function field(v,max,required=false){
    if(typeof v!=='string'||v.length>max||(required&&!v.trim()))throw Error('Revisa los campos obligatorios y su longitud.');
    return v.trim();
  }
  function list(v,max){
    if(!Array.isArray(v)||v.length>max)throw Error('Se ha superado el límite de categorías o productos.');
    return v;
  }
  const categories=list(data.categories,100).map(c=>({
    name:field(c.name,90,true),
    items:list(c.items,300).map(p=>{
      if(p.askPrice===true)return {name:field(p.name,140,true),detail:field(p.detail,500),askPrice:true,cents:null};
      if(!Number.isSafeInteger(p.cents)||p.cents<0||p.cents>99999999)throw Error('Precio incorrecto.');
      return {name:field(p.name,140,true),detail:field(p.detail,500),cents:p.cents};
    })
  }));
  const phone=field(data.phone,40),email=field(data.email,160);
  if(phone&&!/^\+?[\d ().-]+$/.test(phone))throw Error('Revisa el teléfono.');
  if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw Error('Revisa el correo.');
  if(data.live===true&&!categories.some(c=>c.items.length))throw Error('Añade algún producto antes de publicar.');
  const theme=data.theme??'olivo';
  if(getTheme(theme).id!==theme||(theme==='vanesa'&&data.slug!=='vanesa-palenzuela'))throw Error('Diseño desconocido.');
  const logo=data.logo??'';
  if(typeof logo!=='string'||logo.length>300000 ||
    (logo && !/^data:image\/(?:webp;base64,UklGR[a-zA-Z0-9+/]{6}XRUJQ|png;base64,iVBORw0KGgo)[a-zA-Z0-9+/]+=*$/.test(logo)))
    throw Error('Logo no válido. Prueba con otra imagen.');
  const logoBg=data.logoBg??'none';
  if(!['none','white','dark'].includes(logoBg))throw Error('Fondo no válido.');
  return {theme,logo,logoBg,name:field(data.name,110,true),intro:field(data.intro,300),categories,phone,email,address:field(data.address,240),hours:field(data.hours,300)};
}
