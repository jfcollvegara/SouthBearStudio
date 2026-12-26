import {privacyTasks,privacyDocuments} from './southbear-privacy-content.js';
export const taskStates = ['pending','implemented','verified','not_applicable'];
export const recordKinds = ['right','incident','review'];
export const categories={
 right:['Acceso','Rectificación','Supresión','Limitación','Oposición','Portabilidad','Retirada de consentimiento','Otro'],
 incident:['Sin valorar','Riesgo improbable','Riesgo','Alto riesgo','Incidencia sin datos personales'],
 review:['Conservación','Proveedores','Accesos y seguridad','Documentación','Marketing','Otro']
};
export class PrivacyInputError extends Error{}
const fail=msg=>{throw new PrivacyInputError(msg)};
const clean=(value,label,max,required=false)=>{
 if(typeof value!=='string')fail('Campo no válido: '+label);
 const v=value.trim();
 if((required&&!v)||v.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(v))fail('Revisa el campo '+label+'.');
 return v;
};
function iso(value,label){
 const v=clean(value,label,40,true);
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z$/.test(v))fail('Fecha no válida: '+label);
 const date=new Date(v);
 if(!Number.isFinite(date.getTime())||date.toISOString().slice(0,19)!==v.slice(0,19))fail('Fecha no válida: '+label);
 return date.toISOString();
}
function addMonths(date,n){
 const d=new Date(date); const day=d.getUTCDate();
 d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth()+n);
 const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();
 d.setUTCDate(Math.min(day,last)); return d.toISOString();
}
export function normalizeTask(body){
 if(!privacyTasks.some(t=>t.id===body.task_id))fail('Tarea desconocida.');
 if(!taskStates.includes(body.status))fail('Estado no válido.');
 const evidence=clean(body.evidence??'','evidencia',1800);
 if(['verified','not_applicable'].includes(body.status)&&!evidence)fail('Añade la evidencia o motivo antes de marcar este estado.');
 return {task_id:body.task_id,status:body.status,evidence};
}
export function normalizeRecord(body){
 if(!recordKinds.includes(body.kind))fail('Tipo de registro no válido.');
 if(!categories[body.kind].includes(body.category))fail('Categoría no válida.');
 const reference=clean(body.reference,'referencia',120,true);
 const received_at=iso(body.received_at,'fecha de recepción');
 if(Date.parse(received_at)>Date.now()+5*60000)fail('La fecha de recepción no puede ser futura.');
 if(!['open','closed'].includes(body.status))fail('Estado no válido.');
 const summary=clean(body.summary??'','resumen',1600,true);
 const actions=clean(body.actions??'','actuaciones',2600);
 if(body.status==='closed'&&!actions)fail('Documenta las actuaciones o el motivo de cierre.');
 let deadline_at=null;
 if(body.kind==='right'){
   const base=addMonths(received_at,1);
   deadline_at=base;
   if(body.extended===true){if(!actions)fail('Documenta el motivo y la comunicación de la ampliación.');deadline_at=addMonths(received_at,3);}
 }
 if(body.kind==='incident'&&!['Riesgo improbable','Incidencia sin datos personales'].includes(body.category)){
  deadline_at=new Date(Date.parse(received_at)+72*60*60*1000).toISOString();
 }
 return {kind:body.kind,category:body.category,reference,received_at,deadline_at,status:body.status,summary,actions};
}
const columns='id,kind,category,reference,received_at,deadline_at,status,summary,actions,created_at,updated_at';
export async function readPrivacy(db){
 const [taskRows,recordRows,countRow]=await Promise.all([
  db.prepare('SELECT task_id,status,evidence,updated_at FROM sb_privacy_tasks').all(),
  db.prepare('SELECT '+columns+' FROM sb_privacy_records ORDER BY received_at DESC LIMIT 500').all(),
  db.prepare('SELECT COUNT(*) AS n FROM sb_privacy_records').first()
 ]);
 const map=new Map((taskRows.results||[]).map(t=>[t.task_id,t]));
 return {ok:true,tasks:privacyTasks.map(t=>({...t,status:t.initial,evidence:'',updated_at:null,...(map.get(t.id)||{})})),documents:privacyDocuments,categories,records:recordRows.results||[],record_count:Number(countRow?.n||0)};
}
export async function putTask(db,body){
 const t=normalizeTask(body);
 await db.prepare('INSERT INTO sb_privacy_tasks(task_id,status,evidence,updated_at) VALUES (?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(task_id) DO UPDATE SET status=excluded.status,evidence=excluded.evidence,updated_at=CURRENT_TIMESTAMP').bind(t.task_id,t.status,t.evidence).run();
 return t;
}
export async function createRecord(db,body){
 const r=normalizeRecord(body);const id=crypto.randomUUID();
 await db.prepare('INSERT INTO sb_privacy_records(id,kind,category,reference,received_at,deadline_at,status,summary,actions) VALUES (?,?,?,?,?,?,?,?,?)').bind(id,r.kind,r.category,r.reference,r.received_at,r.deadline_at,r.status,r.summary,r.actions).run();
 return id;
}
export async function updateRecord(db,body){
 const id=body.id;
 if(typeof id!=='string'||!/^[a-f0-9-]{36}$/i.test(id))fail('Registro no válido.');
 const r=normalizeRecord(body);
 const old=await db.prepare('SELECT id,kind FROM sb_privacy_records WHERE id=?').bind(id).first();
 if(!old||old.kind!==r.kind)fail('El registro no existe o no se puede cambiar de tipo.');
 await db.prepare('UPDATE sb_privacy_records SET category=?,reference=?,received_at=?,deadline_at=?,status=?,summary=?,actions=?,updated_at=CURRENT_TIMESTAMP WHERE id=?').bind(r.category,r.reference,r.received_at,r.deadline_at,r.status,r.summary,r.actions,id).run();
 return id;
}
