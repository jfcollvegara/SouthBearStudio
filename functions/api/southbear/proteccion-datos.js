import {apiResponse,apiError} from '../../../src/server/southbear-access.js';
import {requestBody} from '../../../src/server/southbear-clients.js';
import {readPrivacy,putTask,createRecord,updateRecord,PrivacyInputError} from '../../../src/server/southbear-privacy.js';
const dbError=()=>apiError('No se pudo acceder al registro privado. Reinténtalo.',503);
async function handle(request,env,fn){
 let body;
 try{body=await requestBody(request,12000);}catch(e){return apiError(e.message,400);}
 try{const item=await fn(env.SOUTHBEAR_DB,body);return apiResponse({ok:true,item});}
 catch(e){if(e instanceof PrivacyInputError)return apiError(e.message,400);return dbError();}
}
export async function onRequestGet({env}){try{return apiResponse(await readPrivacy(env.SOUTHBEAR_DB));}catch{return dbError();}}
export async function onRequestPut({env,request}){return handle(request,env,putTask);}
export async function onRequestPost({env,request}){return handle(request,env,createRecord);}
export async function onRequestPatch({env,request}){return handle(request,env,updateRecord);}
