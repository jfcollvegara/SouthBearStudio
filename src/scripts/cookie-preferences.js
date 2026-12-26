export const choiceKey='sb-cookie-choice-v1';
const duration=180*24*60*60*1000;
let memory=null;
export function getCookieChoice(){
  try{
    const raw=localStorage.getItem(choiceKey);
    if(raw){
      const choice=JSON.parse(raw);
      if((choice.value==='allow'||choice.value==='deny')&&Date.now()<choice.expires)return choice.value;
      localStorage.removeItem(choiceKey);
    }
  }catch{}
  if(memory&&Date.now()<memory.expires)return memory.value;
  return null;
}
export function setCookieChoice(value){
  if(value!=='allow'&&value!=='deny')return;
  memory={value,expires:Date.now()+duration};
  try{localStorage.setItem(choiceKey,JSON.stringify(memory));}catch{}
  window.dispatchEvent(new CustomEvent('sb:cookie-change',{detail:value}));
}
export function requestCookiePreferences(onAccept){
  window.dispatchEvent(new CustomEvent('sb:cookie-open',{detail:{onAccept}}));
}
