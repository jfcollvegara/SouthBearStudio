export function initPrivacyPanel(){
 const root=document.querySelector('.dp');if(!root)return;
 const q=id=>document.getElementById(id);
 const endpoint='/api/southbear/proteccion-datos';
 const stateNames={pending:'Pendiente',implemented:'Implementado',verified:'Verificado',not_applicable:'No aplica'};
 const kindNames={right:'Ejercicio de derechos',incident:'Incidencia / brecha',review:'Revisión interna'};
 let data=null,selectedDoc=null,editing=null;
 const form=q('dp-record-form'),f=name=>form.elements.namedItem(name);
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
 function msg(text,error=false,target=q('dp-feedback')){target.textContent=text;target.dataset.error=String(error)}
 function option(value,text){const o=el('option','',text);o.value=value;return o}
 function button(label,fn,secondary=false){const b=el('button','dp-button'+(secondary?' secondary':''),label);b.type='button';b.addEventListener('click',fn);return b}
 function link(text,href){const a=el('a','',text);a.href=href;if(href.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}return a;}
 function fmt(value){if(!value)return '—';const d=new Date(value);return Number.isNaN(d.getTime())?'—':new Intl.DateTimeFormat('es-ES',{dateStyle:'medium',timeStyle:'short'}).format(d)}
 async function api(method='GET',payload){
  const res=await fetch(endpoint,{method,credentials:'same-origin',cache:'no-store',headers:{Accept:'application/json',...(payload?{'Content-Type':'application/json','X-SouthBear-Request':'1'}:{})},...(payload?{body:JSON.stringify(payload)}:{})});
  if(res.status===401||res.status===403)throw Error('Sesión privada no disponible. Vuelve a iniciar sesión.');
  let json;try{json=await res.json()}catch{throw Error('No se pudo leer el expediente. Comprueba tu sesión.')}
  if(!res.ok||!json.ok)throw Error(json.error||'No se pudo completar la operación.');
  return json;
 }
 function stats(){
  q('dp-pending').textContent=String(data.tasks.filter(t=>t.status==='pending').length);
  q('dp-doc-count').textContent=String(data.documents.length);
  q('dp-open').textContent=String(data.records.filter(r=>r.status==='open').length)+(data.record_count>data.records.length?'*':'');
  q('dp-due').textContent=String(data.records.filter(r=>r.status==='open'&&r.deadline_at&&Date.parse(r.deadline_at)<=Date.now()+7*864e5).length)+(data.record_count>data.records.length?'*':'');
 }
 function showTab(tab){
  for(const n of root.querySelectorAll('[data-tab]'))n.setAttribute('aria-pressed',String(n.dataset.tab===tab));
  for(const key of ['tasks','docs','records'])q('dp-'+key).hidden=key!==tab;
 }
 function renderTasks(){
  const target=q('dp-task-list');target.replaceChildren();const filter=q('dp-filter').value;
  const items=data.tasks.filter(t=>filter==='all'||filter===t.group||(filter==='pending'&&t.status==='pending'));
  if(!items.length){target.append(el('p','dp-empty','No hay tareas en este filtro.'));return;}
  for(const task of items){
   const card=el('article','dp-task');const head=el('div','dp-task-header'),title=el('div');
   title.append(el('span','dp-task-group',task.group),el('h3','',task.title));
   const tag=el('span','dp-tag',stateNames[task.status]);tag.dataset.state=task.status;
   head.append(title,tag);card.append(head,el('p','',task.steps));
   if(task.link)card.append(link(task.link.startsWith('https://')?'Abrir documentación oficial ↗':'Abrir apartado relacionado ↗',task.link));
   const edit=el('div','dp-task-edit');const label=el('label','','Estado');const select=el('select');
   for(const [v,t] of Object.entries(stateNames))select.append(option(v,t));
   select.value=task.status;label.append(select);
   const evidenceLabel=el('label','','Evidencia / fecha / motivo');const evidence=el('textarea');evidence.maxLength=1800;evidence.rows=2;evidence.value=task.evidence||'';evidence.placeholder='Ej. contrato revisado, fecha y referencia del archivo privado';evidenceLabel.append(evidence);
   const save=button('Guardar',async()=>{
    save.disabled=true;
    try{
     if(['verified','not_applicable'].includes(select.value)&&!evidence.value.trim())throw Error('Añade evidencia o motivo para este estado.');
     await api('PUT',{task_id:task.id,status:select.value,evidence:evidence.value}); 
     task.status=select.value;task.evidence=evidence.value.trim();task.updated_at=new Date().toISOString();
     msg('Tarea guardada.');stats();renderTasks();
    }catch(e){msg(e.message,true,local)}finally{save.disabled=false}
   });
   edit.append(label,evidenceLabel,save);
   const local=el('p','dp-small',task.updated_at?'Última actualización: '+fmt(task.updated_at.replace(' ','T')+(task.updated_at.endsWith('Z')?'':'Z')):'');local.setAttribute('role','status');
   card.append(edit,local);target.append(card);
  }
 }
 function docText(d){return 'SOUTHBEAR STUDIO · DOCUMENTACIÓN INTERNA\n'+d.title+'\n\n'+d.intro+'\n\n'+d.sections.map(([h,p])=>h+'\n'+p).join('\n\n')+'\n'}
 function download(filename,text){
  const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=el('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
 }
 function renderDoc(){
  const menu=q('dp-doc-menu'),view=q('dp-doc-view');menu.replaceChildren();view.replaceChildren();
  if(!selectedDoc)selectedDoc=data.documents[0]?.id;
  for(const doc of data.documents){const b=el('button','',doc.title);b.type='button';b.setAttribute('aria-pressed',String(doc.id===selectedDoc));b.addEventListener('click',()=>{selectedDoc=doc.id;renderDoc()});menu.append(b)}
  const doc=data.documents.find(d=>d.id===selectedDoc);if(!doc)return;
  view.append(el('h2','',doc.title),el('p','dp-doc-intro',doc.intro));
  for(const [heading,body] of doc.sections){view.append(el('h3','',heading),el('p','',body))}
  view.append(button('Descargar documento .txt',()=>download('SouthBear-RGPD-'+doc.id+'.txt',docText(doc))));
 }
 function localDate(value){const d=new Date(value);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
 function categories(){
  const select=f('category'),kind=f('kind').value,prior=select.value;select.replaceChildren(...data.categories[kind].map(c=>option(c,c)));if(data.categories[kind].includes(prior))select.value=prior;
  q('dp-extension').hidden=kind!=='right';if(kind!=='right')f('extended').checked=false;
 }
 function openRecord(r=null){
  editing=r;form.reset();form.hidden=false;f('kind').disabled=false;
  f('kind').value=r?.kind||'right';categories();
  if(r){f('kind').disabled=true;f('category').value=r.category;f('reference').value=r.reference;f('received_at').value=localDate(r.received_at);f('status').value=r.status;f('summary').value=r.summary;f('actions').value=r.actions;f('extended').checked=r.kind==='right'&&r.deadline_at&&Date.parse(r.deadline_at)-Date.parse(r.received_at)>45*864e5}
  else{f('received_at').value=localDate(new Date());}
  q('dp-form-title').textContent=r?'Editar registro':'Nuevo registro';msg('',false,q('dp-record-message'));form.scrollIntoView({behavior:'smooth',block:'start'});f('reference').focus({preventScroll:true});
 }
 function renderRecords(){
  const target=q('dp-record-list');target.replaceChildren();
  if(data.record_count>data.records.length)target.append(el('p','dp-empty','Se muestran los 500 registros más recientes; los anteriores permanecen guardados. Las cifras del resumen se limitan a esos registros.'));
  if(!data.records.length){target.append(el('p','dp-empty','No hay casos o revisiones registrados. Añade uno solo cuando exista una actuación real.'));return;}
  for(const record of data.records){
   const card=el('article','dp-record'),head=el('div','dp-task-header'),titles=el('div');
   titles.append(el('span','dp-task-group',kindNames[record.kind]+' / '+record.category),el('h3','',record.reference));
   const label=el('span','dp-tag',record.status==='closed'?'Cerrado':'Abierto');label.dataset.state=record.status==='closed'?'verified':'pending';
   head.append(titles,label);card.append(head,el('p','','Fecha: '+fmt(record.received_at)));
   if(record.deadline_at){const due=el('p',record.status==='open'&&Date.parse(record.deadline_at)<Date.now()?'dp-overdue':'','Plazo orientativo: '+fmt(record.deadline_at)+(record.kind==='incident'?' (si procede notificación)':''));card.append(due)}
   card.append(el('p','',record.summary));
   if(record.actions)card.append(el('p','','Actuaciones: '+record.actions));
   const controls=el('div','dp-actions');controls.append(button('Editar registro',()=>openRecord(record),true));card.append(controls);target.append(card);
  }
 }
 async function load(showFeedback=true){
  try{data=await api();q('dp-dashboard').hidden=false;stats();renderTasks();renderDoc();renderRecords();if(showFeedback)msg('Expediente cargado. Las verificaciones pendientes requieren tu confirmación.');}
  catch(e){msg(e.message,true);if(!data)q('dp-dashboard').hidden=true;}
 }
 root.querySelectorAll('[data-tab]').forEach(n=>n.addEventListener('click',()=>showTab(n.dataset.tab)));
 q('dp-filter').addEventListener('change',()=>data&&renderTasks());
 q('dp-download-all').addEventListener('click',()=>data&&download('SouthBear-expediente-RGPD.txt',data.documents.map(docText).join('\n---\n\n')));
 q('dp-print').addEventListener('click',()=>window.print());
 q('dp-export-records').addEventListener('click',()=>{if(!data)return;const report={generated_at:new Date().toISOString(),note:'Documento interno. No compartir sin autorización. Si hay más de 500 casos, la exportación contiene los 500 más recientes.',record_count:data.record_count,tasks:data.tasks.map(({id,title,status,evidence,updated_at})=>({id,title,status,evidence,updated_at})),records:data.records};download('SouthBear-registro-RGPD.txt',JSON.stringify(report,null,2))});
 q('dp-new').addEventListener('click',()=>openRecord());
 q('dp-cancel').addEventListener('click',()=>{editing=null;form.hidden=true});
 f('kind').addEventListener('change',categories);
 form.addEventListener('submit',async event=>{
  event.preventDefault();const save=q('dp-record-save');save.disabled=true;
  const status=q('dp-record-message');msg('Guardando…',false,status);
  try{
   if(!form.reportValidity())return;
   const payload={kind:f('kind').value,category:f('category').value,reference:f('reference').value,received_at:new Date(f('received_at').value).toISOString(),status:f('status').value,summary:f('summary').value,actions:f('actions').value,extended:f('extended').checked,...(editing?{id:editing.id}:{})};
   await api(editing?'PATCH':'POST',payload);form.hidden=true;editing=null;await load(false);msg('Registro guardado.');
  }catch(e){msg(e.message,true,status)}finally{save.disabled=false}
 });
 load();
}
