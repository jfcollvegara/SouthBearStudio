import QRCode from 'qrcode';
import {renderMenu} from '../menu-render.js';

const root=document.querySelector('#menu-root');
const status=document.querySelector('#menu-status');
const base='https://southbearstudio.com/';
let menu,dirty=false,busy=false,timer;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function notice(msg,error=false){
  clearTimeout(timer);
  status.className=error?'error':'';
  status.textContent=msg;
  timer=setTimeout(()=>status.textContent='',error?8500:3200);
}
async function run(fn){
  if(busy)return;
  busy=true;
  root.inert=true;
  try{await fn()}catch(e){notice(e.message,true)}
  finally{busy=false;root.inert=false}
}
async function api(method='GET',body,slug){
  const res=await fetch('/api/southbear/cartas'+(slug?'?slug='+encodeURIComponent(slug):''),{
    method,cache:'no-store',headers:{'X-SouthBear-Request':'1','Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined
  });
  const result=await res.json().catch(()=>{throw Error('Comprueba tu sesión de Cloudflare y vuelve a entrar.')});
  if(!res.ok)throw Error(typeof result.error==='string'?result.error:'No se pudo completar la operación.');
  return result;
}
const button=(action,label,cls='')=>`<button type="button" class="${cls}" data-action="${action}">${label}</button>`;
async function list(){
  const rows=await api();
  menu=null;dirty=false;
  root.innerHTML=`<h1>Cartas digitales</h1>
    <section><h2>Nueva carta</h2><form id="create">
    <div class="row"><label>Nombre del establecimiento<input name="business" required maxlength="110" placeholder="Casa del Mar"></label>
    <label>Enlace personalizado<input name="slug" required maxlength="64" pattern="[a-z0-9]+(-[a-z0-9]+)*" title="Usa minúsculas, números y guiones entre palabras" placeholder="casa-del-mar"></label>
    <button class="primary">Crear carta</button></div>
    <p>southbearstudio.com/<strong id="slug-example">casa-del-mar</strong> · El enlace será permanente para conservar el QR.</p></form></section>
    <h2>Mis cartas (${rows.length})</h2>
    ${rows.map(m=>`<button class="tile" data-action="open" data-slug="${esc(m.slug)}"><span><strong>${esc(m.name)}</strong><small>southbearstudio.com/${esc(m.slug)}</small></span><span>${m.live?'Publicada':'Borrador'} ↗</span></button>`).join('')||'<p>Crea tu primera carta para añadir categorías, productos y precios.</p>'}`;
  const f=root.querySelector('form').elements;
  let custom=false;
  f.business.oninput=()=>{
    if(!custom)f.slug.value=f.business.value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,64).replace(/^-|-$/g,'');
    example();
  };
  function example(){root.querySelector('#slug-example').textContent=f.slug.value}
  f.slug.oninput=()=>{custom=!!f.slug.value;example()};
}
function field(key,label,value,max,required=false,multi=false){
  const attrs=`data-key="${key}" maxlength="${max}" ${required?'required':''}`;
  return `<label>${label}${multi?`<textarea ${attrs}>${esc(value)}</textarea>`:`<input ${attrs} type="${key==='email'?'email':'text'}" value="${esc(value)}">`}</label>`;
}
function category(c,i){
  return `<section data-cat="${i}"><div class="row">${field('name','Categoría '+(i+1),c.name,90,true)}
    ${button('up','↑ Subir')}${button('down','↓ Bajar')}${button('drop','Quitar categoría','danger')}</div>
    ${c.items.map((p,j)=>`<article data-item="${j}"><div class="row">
      ${field('name','Producto',p.name,140,true)}
      <label class="price">Precio (€)<input data-key="cents" inputmode="decimal" required pattern="[0-9]{1,6}([.,][0-9]{1,2})?" title="Ejemplo 12,50" value="${p.cents==null?'':(p.cents/100).toFixed(2).replace('.',',')}"></label></div>
      ${field('detail','Descripción',p.detail,500,false,true)}
      <div class="row">${button('up','↑ Subir')}${button('down','↓ Bajar')}${button('drop','Quitar producto','danger')}</div></article>`).join('')}
    ${button('add','+ Producto')}</section>`;
}
function preview(){
  root.querySelector('iframe').srcdoc=renderMenu(menu);
  root.querySelector('#dirty').textContent=dirty?'Cambios sin guardar':menu.live?'Publicada':'Borrador';
}
function edit(){
  const url=base+menu.slug;
  root.innerHTML=`<div class="row spread">${button('back','← Mis cartas')}<a href="#preview">Vista previa ↓</a></div>
    <h1>${esc(menu.name)}</h1>
    <div class="row"><span>${url}</span>${button('copy','Copiar enlace')}
    ${menu.live?`<a class="action" target="_blank" rel="noopener" href="${url}">Abrir carta ↗</a>`:'<small>El enlace se activará al publicar.</small>'}</div>
    <div class="split"><form id="editor">
    <section><h2>Establecimiento</h2>${field('name','Nombre',menu.name,110,true)}
      <div class="row">${field('intro','Presentación',menu.intro,300,false,true)}</div></section>
    <h2>Categorías y productos</h2><div id="categories">${menu.categories.map(category).join('')}</div>
    ${button('category','+ Categoría')}
    <section><h2>Contacto al pie de la carta</h2><div class="row">${field('phone','Teléfono',menu.phone,40)}${field('email','Correo electrónico',menu.email,160)}</div>
      ${field('address','Dirección',menu.address,240)}<div class="row">${field('hours','Horario',menu.hours,300,false,true)}</div></section>
    <div class="row bar"><small id="dirty"></small>
      <button class="primary" value="save">${menu.live?'Guardar cambios':'Guardar borrador'}</button>
      <button value="toggle">${menu.live?'Retirar de la web':'Publicar carta'}</button></div>
    </form><aside id="preview"><h2>Vista previa</h2><iframe sandbox title="Carta móvil"></iframe>
    <details><summary>Código QR · PNG transparente</summary><div id="qr"></div><small>Colócalo sobre un fondo claro y liso. Prueba el enlace antes de imprimir.</small></details></aside></div>`;
  preview();
  const box=root.querySelector('#qr');
  QRCode.toDataURL(url,{errorCorrectionLevel:'M',margin:4,width:1600,color:{dark:'#000000ff',light:'#ffffff00'}})
    .then(src=>box.innerHTML=`<img alt="QR de la carta" src="${src}"><a href="${src}" download="${menu.slug}-qr.png">Descargar PNG · 1600 px</a>`)
    .catch(()=>box.textContent='Error al generar el QR. Vuelve a abrir la carta.');
}

function locate(el){
  const i=el.closest('[data-cat]')?.dataset.cat;
  const j=el.closest('[data-item]')?.dataset.item;
  const cat=menu.categories[i];
  return {i,j,cat,obj:cat?.items[j]||cat||menu};
}
root.addEventListener('input',e=>{
  const key=e.target.dataset.key;
  if(!key)return;
  const {obj}=locate(e.target);
  const v=e.target.value;
  obj[key]=key==='cents'?(e.target.validity.valid?Math.round(Number(v.replace(',','.'))*100):null):v;
  dirty=true;
  preview();
});
root.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');
  if(!el)return;
  const action=el.dataset.action;
  if(action==='open')return run(async()=>{menu=await api('GET',null,el.dataset.slug);edit();window.scrollTo(0,0)});
  if(action==='back'){
    if(!dirty||confirm('¿Salir sin guardar los cambios?'))run(list);
    return;
  }
  if(action==='copy')return run(async()=>{await navigator.clipboard.writeText(base+menu.slug);notice('Enlace copiado')});
  const {i,j,cat}=locate(el);
  const arr=j===undefined?menu.categories:cat.items;
  let index=Number(j??i);
  if(action==='category')index=menu.categories.push({name:'',items:[]})-1;
  else if(action==='add')index=cat.items.push({name:'',detail:'',cents:null})-1;
  else if(action==='drop'){
    if(!confirm(j===undefined?'¿Quitar la categoría y sus productos?':'¿Quitar este producto?'))return;
    arr.splice(index,1);
  }else{
    const to=index+(action==='up'?-1:1);
    if(!arr[to])return;
    arr.splice(to,0,arr.splice(index,1)[0]);index=to;
  }
  dirty=true;
  root.querySelector('#categories').innerHTML=menu.categories.map(category).join('');
  preview();
  if(action!=='drop'){
    const selector=j!==undefined||action==='add'?`[data-cat="${i}"] [data-item="${index}"]`:`[data-cat="${index}"]`;
    root.querySelector(selector+' input')?.focus();
  }
});
root.addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target.elements;
  const toggle=e.submitter?.value==='toggle';
  if(toggle&&menu.live&&!confirm('¿Guardar y retirar la carta? El QR dejará de mostrarla hasta que vuelvas a publicarla.'))return;
  run(async()=>{
    const create=e.target.id==='create';
    menu=create?await api('POST',{slug:f.slug.value,name:f.business.value,intro:'',categories:[],address:'',hours:'',phone:'',email:''})
      :await api('PUT',{...menu,live:toggle?!menu.live:menu.live});
    dirty=false;
    edit();
    notice(create?'Borrador creado':menu.live?'Carta publicada y actualizada':'Borrador guardado');
  });
});
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}});
run(list);
