import {themesFor,getTheme} from '../menu-themes.js';
import QRCode from 'qrcode';
import {renderMenu} from '../menu-render.js';

const root=document.querySelector('#menu-root');
const status=document.querySelector('#menu-status');
const base='https://southbearstudio.com/';
let themes=themesFor(),menu,dirty=false,busy=false,timer;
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
      <label class="price">Precio (€)<input data-key="cents" inputmode="decimal" ${p.askPrice?'disabled':'required'} pattern="[0-9]{1,6}([.,][0-9]{1,2})?" title="Ejemplo 12,50" value="${p.cents==null?'':(p.cents/100).toFixed(2).replace('.',',')}"></label>
      <label class="ask-price"><input type="checkbox" data-key="askPrice" ${p.askPrice?'checked':''}> Consultar</label></div>
      ${field('detail','Descripción',p.detail,500,false,true)}
      <div class="row">${button('up','↑ Subir')}${button('down','↓ Bajar')}${button('drop','Quitar producto','danger')}</div></article>`).join('')}
    ${button('add','+ Producto')}</section>`;
}
function preview(){
  root.querySelector('#preview iframe').srcdoc=renderMenu(menu,false);
  root.querySelector('#dirty').textContent=dirty?'Cambios sin guardar':menu.live?'Publicada':'Borrador';
}
function stylePanel(){
  return `<section class="appearance" id="appearance">
    <h2>Diseño de la carta</h2>
    <div class="row spread"><strong id="theme-name"></strong>${button('gallery','Ver los '+themes.length+' diseños','primary')}</div>
    <div class="row">${button('prev','← Anterior')}${button('next','Siguiente →')}<a href="#preview">Ver carta ↓</a></div>
    <h2>Logo del establecimiento</h2>
    <div id="brand-box"></div>
    <label>Subir o sustituir logo<input type="file" id="brand-file" accept="image/png,image/jpeg,image/webp"></label>
    <small>PNG, JPG o WebP de hasta 8 MB. Se coloca centrado sobre el nombre, sin recortes.</small>
    <div class="row"><label>Fondo del logo<select id="brand-bg">
      <option value="none">Transparente</option><option value="white">Blanco</option><option value="dark">Oscuro</option>
    </select></label></div>
    <p>Guarda la carta para aplicar los cambios.</p>
    </section>`;
}
function refreshStyle(){
  const theme=getTheme(menu.theme);
  root.querySelector('#preview-name').textContent=theme.name;
  root.querySelector('#theme-name').textContent=String(themes.indexOf(theme)+1).padStart(2,'0')+' / '+theme.name;
  root.querySelector('#brand-bg').closest('.row').hidden=theme.id==='vanesa';
  root.querySelector('#brand-bg').closest('.row').style.display=theme.id==='vanesa'?'none':'';
  root.querySelector('#brand-bg').value=menu.logoBg||'none';
  root.querySelector('#brand-box').innerHTML=menu.logo?
    `<div class="row spread"><img alt="Logo actual" class="${menu.logoBg||'none'}" src="${esc(menu.logo)}">${button('remove-logo','Quitar logo','danger')}</div>`:'';
}
function gallery(){
  const modal=root.querySelector('dialog');
  const sample={name:'Casa Mar',intro:'Cocina de temporada',phone:'',email:'',address:'',hours:'',
    categories:[{name:'Entrantes',items:[{name:'Burrata',detail:'Tomate asado, albahaca y piñones',cents:1250},{name:'Croquetas',detail:'Jamón ibérico · 6 unidades',cents:950}]},{name:'Postres',items:[{name:'Tarta de queso',detail:'',cents:600}]}]};
  modal.querySelector('.options').innerHTML=themes.map((t,i)=>`<button type="button" class="design" data-action="choose" data-theme="${t.id}" aria-pressed="${getTheme(menu.theme)===t}">
    <span class="sample" inert><iframe sandbox tabindex="-1" aria-hidden="true" title="Ejemplo de ${t.name}" srcdoc="${esc(renderMenu(t.id==='vanesa'?menu.theme==='vanesa'?menu:{...menu,theme:t.id}:{...sample,theme:t.id},false))}"></iframe></span>
    <span>${String(i+1).padStart(2,'0')} · ${t.name}</span></button>`).join('');
  modal.onclose=()=>modal.querySelector('.options').replaceChildren();
  modal.showModal();
  modal.scrollTop=0;
}
async function resizeLogo(file){
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>8*1024*1024)throw Error('Elige un PNG, JPG o WebP de hasta 8 MB.');
  const img=await createImageBitmap(file).catch(()=>{throw Error('No se pudo leer la imagen.')});
  try{
    const canvas=document.createElement('canvas');
    for(const limit of [960,720,512,320,220]){
      const ratio=Math.min(1,limit/Math.max(img.width,img.height));
      canvas.width=Math.max(1,Math.round(img.width*ratio));
      canvas.height=Math.max(1,Math.round(img.height*ratio));
      const ctx=canvas.getContext('2d');
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      const data=canvas.toDataURL('image/webp',.94);
      if(data.length<=300000)return data;
    }
    throw Error('Reduce el tamaño del logo y vuelve a intentarlo.');
  }finally{img.close()}
}
function changedStyle(){
  dirty=true;
  refreshStyle();
  preview();
}
root.addEventListener('change',e=>{
  if(e.target.id==='brand-bg'){menu.logoBg=e.target.value;changedStyle()}
  if(e.target.id==='brand-file'&&e.target.files[0]){
    const file=e.target.files[0];
    e.target.value='';
    run(async()=>{menu.logo=await resizeLogo(file);changedStyle();notice('Logo preparado. Guarda la carta para aplicarlo.')});
  }
});
function edit(){
  themes=themesFor(menu.slug);
  const url=base+menu.slug;
  root.innerHTML=`<div class="row spread">${button('back','← Mis cartas')}<a href="#preview">Vista previa ↓</a></div>
    <h1>${esc(menu.name)}</h1>
    <div class="row"><span>${url}</span>${button('copy','Copiar enlace')}
    ${menu.live?`<a class="action" target="_blank" rel="noopener" href="${url}">Abrir carta ↗</a>`:'<small>El enlace se activará al publicar.</small>'}</div>
    <div class="split"><form id="editor">${stylePanel()}
    <section><h2>Establecimiento</h2>${field('name','Nombre',menu.name,110,true)}
      <div class="row">${field('intro','Presentación',menu.intro,300,false,true)}</div></section>
    <h2>Categorías y productos</h2><div id="categories">${menu.categories.map(category).join('')}</div>
    ${button('category','+ Categoría')}
    <section><h2>Contacto al pie de la carta</h2><div class="row">${field('phone','Teléfono',menu.phone,40)}${field('email','Correo electrónico',menu.email,160)}</div>
      ${field('address','Dirección',menu.address,240)}<div class="row">${field('hours','Horario',menu.hours,300,false,true)}</div></section>
    <div class="row bar"><small id="dirty"></small>
      <button class="primary" value="save">${menu.live?'Guardar cambios':'Guardar borrador'}</button>
      <button value="toggle">${menu.live?'Retirar de la web':'Publicar carta'}</button></div>
    </form><aside id="preview"><div class="row spread"><h2>Vista previa · <span id="preview-name"></span></h2><div>${button('prev','←')}${button('next','→')}</div></div><iframe sandbox title="Carta móvil"></iframe><div class="row"><a href="#appearance">↑ Volver al diseño</a></div>
    <details><summary>Código QR · PNG transparente</summary><div id="qr"></div><small>Colócalo sobre un fondo claro y liso. Prueba el enlace antes de imprimir.</small></details></aside></div>
    <dialog aria-labelledby="gallery-title"><div class="row spread gallery-top"><h2 id="gallery-title">Elige un diseño</h2>${button('close','Cerrar')}</div>
    <p>Ejemplos con la misma carta. Elige uno para verlo con tus productos y tu logo.</p><div class="options"></div></dialog>`;
  refreshStyle();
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
  if(key==='askPrice'){
    obj.askPrice=e.target.checked;
    const price=e.target.closest('article').querySelector('[data-key="cents"]');
    price.disabled=obj.askPrice;
    price.required=!obj.askPrice;
    if(!obj.askPrice)price.focus();
  }else obj[key]=key==='cents'?(e.target.validity.valid?Math.round(Number(v.replace(',','.'))*100):null):v;
  dirty=true;
  preview();
});
root.addEventListener('click',e=>{
  const el=e.target.closest('[data-action]');
  if(!el)return;
  const action=el.dataset.action;
  if(action==='gallery')return gallery();
  if(action==='close'||action==='choose'){
    const modal=root.querySelector('dialog');
    modal.close();
    if(action==='choose'){
      menu.theme=el.dataset.theme;
      changedStyle();
      if(matchMedia('(max-width:1050px)').matches)root.querySelector('#preview').scrollIntoView();
    }
    return;
  }
  if(action==='next'||action==='prev'){
    const i=themes.indexOf(getTheme(menu.theme));
    menu.theme=themes[(i+(action==='next'?1:-1)+themes.length)%themes.length].id;
    return changedStyle();
  }
  if(action==='remove-logo'){menu.logo='';return changedStyle()}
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
