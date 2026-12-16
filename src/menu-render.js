import {getTheme} from './menu-themes.js';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
const wholeEuros=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:0});
export function renderMenu(m,animate=true){
  const vp=m.theme==='vanesa';
  const heading=s=>vp&&s===s.toUpperCase()?s.charAt(0)+s.slice(1).toLocaleLowerCase('es'):s;
  const original=vp&&m.logo?.startsWith('data:image/webp;base64,UklGRq42AABXRUJQVlA4WAoAAAAgAAAAvwMAeQIA');
  const theme=getTheme(m.theme);
  const [paper,ink,cover,onCover,accent]=theme.colors;
  const logoBg=m.logoBg==='dark'?'#191919':m.logoBg==='white'?'#fff':'transparent';
  const sections=m.categories.filter(c=>c.items.length);
  const title=esc(m.name||'Nombre del establecimiento');
  return `<!doctype html><html lang="es"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} · ${vp?'Tratamientos':'Carta'}</title>
  ${vp?'<meta name="theme-color" content="#f5f3ed"><link rel="preload" href="/api/cinea/400" as="font" type="font/woff2" crossorigin>':''}
  <style>
  *{box-sizing:border-box}body{margin:0;color:#203e34;background:#faf8f1;font:16px/1.5 system-ui;overflow-wrap:anywhere}
  header,footer{text-align:center;background:#163b31;color:#fffaf0;padding:48px 6%}
  small{font:bold 11px system-ui;letter-spacing:.3em;text-transform:uppercase;color:#e5c688}
  h1,h2{font:normal clamp(38px,8vw,68px)/1.07 Georgia,serif;letter-spacing:-.035em;margin:18px 0}
  h2{font-size:34px;margin:0 0 14px}p{white-space:pre-line;margin:6px auto;max-width:48ch}
  nav{position:sticky;top:0;display:flex;gap:10px;padding:13px max(5%,calc(50% - 360px));overflow:auto;background:#faf8f1;border-bottom:1px solid #203e3426}
  a{color:inherit;text-underline-offset:4px}nav a{white-space:nowrap;text-decoration:none;border:1px solid #203e3444;border-radius:28px;padding:7px 16px;font-size:14px}
  nav a:hover,nav a:focus{background:#203e34;color:white}
  main{width:min(90%,720px);margin:0 auto 60px}section,footer{scroll-margin-top:78px}section{padding-top:36px}
  article{display:grid;grid-template-columns:1fr auto;gap:0 14px;border-top:1px solid #203e3426;padding:17px 0}
  article p{margin:5px 0 0;color:#56665d;font-size:15px;grid-column:1/-1}
  b{font-variant-numeric:tabular-nums;white-space:nowrap;color:#805624}
  footer a{display:block;padding:7px}footer p{margin:14px auto}
  :root{--accent:${accent}}
  body,nav{background:${paper};color:${ink}}header,footer{background:${cover};color:${onCover}}
  small,article p{color:inherit}article p{opacity:.83}b{color:var(--accent)}
  nav a,nav,article{border-color:color-mix(in srgb,currentColor 22%,transparent)}
  nav a:hover,nav a:focus{background:${ink};color:${paper}}
  main{counter-reset:group}section{counter-increment:group;counter-reset:dish}
  article{counter-increment:dish;grid-template-columns:minmax(0,1fr) auto}
  .brand{display:block;width:fit-content;max-width:100%;margin:0 auto 22px;background:${logoBg};border-radius:14px;padding:${logoBg==='transparent'?'0':'12px'}}
  .brand img{display:block;max-width:min(54vw,240px);max-height:130px;width:auto;height:auto;object-fit:contain}
  ${theme.css}
  </style></head><body${vp&&animate&&m.logo?' class="welcome"':''}>
  <header>${m.logo?`<div class="brand${original?' original':''}"><img alt="Logo de ${title}" src="${esc(m.logo)}"></div>`:''}<small>La carta</small><h1>${title}</h1><p>${esc(m.intro)}</p></header>
  <nav aria-label="Categorías">${sections.map((c,i)=>`<a href="#c${i}">${esc(c.name)}</a>`).join('')}<a href="#contacto">Contacto</a></nav>
  <main>${sections.map((c,i)=>`<section id="c${i}"><h2>${esc(heading(c.name))}</h2>${c.items.map(p=>`<article><strong>${esc(p.name)}</strong><b>${p.askPrice?'Consultar':p.cents==null?'—':(vp&&p.cents%100===0?wholeEuros:money).format(p.cents/100)}</b>${p.detail?'<p>'+esc(p.detail)+'</p>':''}</article>`).join('')}</section>`).join('')||'<section>Añade productos para verlos aquí.</section>'}</main>
  <footer id="contacto"><small>Contacto</small><p>${esc(m.address)}</p>
  ${m.phone?`<a href="tel:${m.phone.replace(/[^+0-9]/g,'')}">${esc(m.phone)}</a>`:''}
  ${m.email?`<a href="mailto:${esc(encodeURIComponent(m.email).replace('%40','@'))}">${esc(m.email)}</a>`:''}
  <p>${esc(m.hours)}</p></footer></body></html>`;
}
