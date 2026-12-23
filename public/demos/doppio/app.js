"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const products=[
  {
    "id": "espresso",
    "name": "Espresso",
    "category": "Cafés",
    "description": "Intenso, equilibrado y con crema sedosa.",
    "price": 1.9,
    "image": "espresso",
    "options": "coffee"
  },
  {
    "id": "doppio",
    "name": "Doppio",
    "category": "Cafés",
    "description": "Dos shots de espresso. El de la casa.",
    "price": 2.6,
    "image": "espresso",
    "options": "coffee"
  },
  {
    "id": "americano",
    "name": "Americano",
    "category": "Cafés",
    "description": "Espresso alargado con agua caliente.",
    "price": 2.3,
    "image": null,
    "options": "coffee"
  },
  {
    "id": "cortado",
    "name": "Cortado",
    "category": "Cafés",
    "description": "Espresso con un toque de leche.",
    "price": 2.2,
    "image": null,
    "options": "milk"
  },
  {
    "id": "cappuccino",
    "name": "Cappuccino",
    "category": "Cafés",
    "description": "Espresso, leche cremosa y mucha espuma.",
    "price": 3.1,
    "image": "cappuccino",
    "options": "milk"
  },
  {
    "id": "flat-white",
    "name": "Flat white",
    "category": "Cafés",
    "description": "Doble espresso y microespuma de leche.",
    "price": 3.4,
    "image": null,
    "options": "milk"
  },
  {
    "id": "latte",
    "name": "Caffè latte",
    "category": "Cafés",
    "description": "Espresso suave con abundante leche.",
    "price": 3.2,
    "image": null,
    "options": "milk"
  },
  {
    "id": "mocha",
    "name": "Mocha",
    "category": "Cafés",
    "description": "Espresso, chocolate y leche.",
    "price": 3.9,
    "image": null,
    "options": "milk"
  },
  {
    "id": "caramel-latte",
    "name": "Latte de caramelo",
    "category": "Cafés",
    "description": "Café con leche y caramelo.",
    "price": 4.1,
    "image": null,
    "options": "milk"
  },
  {
    "id": "bombon",
    "name": "Café bombón",
    "category": "Cafés",
    "description": "Espresso con leche condensada.",
    "price": 2.8,
    "image": null,
    "options": "coffee"
  },
  {
    "id": "iced-latte",
    "name": "Iced latte",
    "category": "Bebidas frías",
    "description": "Espresso, hielo y leche a tu gusto.",
    "price": 3.8,
    "image": "iced",
    "options": "milk"
  },
  {
    "id": "iced-matcha",
    "name": "Iced matcha",
    "category": "Bebidas frías",
    "description": "Matcha batido, leche y mucho hielo.",
    "price": 4.2,
    "image": "matcha",
    "options": "tea-milk"
  },
  {
    "id": "matcha-latte",
    "name": "Iced matcha vainilla",
    "category": "Bebidas frías",
    "description": "Matcha frío, leche y un toque de vainilla.",
    "price": 4.5,
    "image": null,
    "options": "tea-milk"
  },
  {
    "id": "cold-brew",
    "name": "Cold brew",
    "category": "Bebidas frías",
    "description": "Café de extracción en frío, suave y refrescante.",
    "price": 3.9,
    "image": null,
    "options": "coffee"
  },
  {
    "id": "orange-juice",
    "name": "Zumo de naranja natural",
    "category": "Bebidas frías",
    "description": "Naranjas recién exprimidas.",
    "price": 3.7,
    "image": "orange-juice",
    "options": "food"
  },
  {
    "id": "smoothie",
    "name": "Smoothie fresa y plátano",
    "category": "Bebidas frías",
    "description": "Fruta triturada, fresco y cremoso.",
    "price": 5.2,
    "image": "smoothie",
    "options": "food"
  },
  {
    "id": "smoothie-mango",
    "name": "Smoothie tropical",
    "category": "Bebidas frías",
    "description": "Mango, piña y naranja.",
    "price": 5.4,
    "image": null,
    "options": "food"
  },
  {
    "id": "lemonade",
    "name": "Limonada casera",
    "category": "Bebidas frías",
    "description": "Limón, hierbabuena y hielo.",
    "price": 3.6,
    "image": null,
    "options": "food"
  },
  {
    "id": "frappe",
    "name": "Frappé de café",
    "category": "Bebidas frías",
    "description": "Café, hielo batido y leche.",
    "price": 4.8,
    "image": null,
    "options": "milk"
  },
  {
    "id": "iced-tea",
    "name": "Té helado de melocotón",
    "category": "Bebidas frías",
    "description": "Té frío con melocotón y limón.",
    "price": 3.2,
    "image": null,
    "options": "food"
  },
  {
    "id": "water",
    "name": "Agua mineral",
    "category": "Bebidas frías",
    "description": "Botella de 50 cl.",
    "price": 1.8,
    "image": null,
    "options": "food"
  },
  {
    "id": "sparkling",
    "name": "Agua con gas",
    "category": "Bebidas frías",
    "description": "Agua mineral carbonatada de 33 cl.",
    "price": 2.1,
    "image": null,
    "options": "food"
  },
  {
    "id": "cola",
    "name": "Refresco de cola",
    "category": "Bebidas frías",
    "description": "Refresco frío de 33 cl.",
    "price": 2.5,
    "image": null,
    "options": "food"
  },
  {
    "id": "matcha-hot",
    "name": "Matcha latte",
    "category": "Tés y chocolate",
    "description": "Matcha ceremonial con leche caliente.",
    "price": 4.2,
    "image": null,
    "options": "tea-milk"
  },
  {
    "id": "chai",
    "name": "Chai latte",
    "category": "Tés y chocolate",
    "description": "Té negro, canela, cardamomo y leche.",
    "price": 3.9,
    "image": null,
    "options": "tea-milk"
  },
  {
    "id": "black-tea",
    "name": "Té negro",
    "category": "Tés y chocolate",
    "description": "Infusión de té negro.",
    "price": 2.7,
    "image": null,
    "options": "food"
  },
  {
    "id": "green-tea",
    "name": "Té verde",
    "category": "Tés y chocolate",
    "description": "Té verde aromático.",
    "price": 2.7,
    "image": null,
    "options": "food"
  },
  {
    "id": "rooibos",
    "name": "Rooibos de vainilla",
    "category": "Tés y chocolate",
    "description": "Infusión sin cafeína con vainilla.",
    "price": 2.8,
    "image": null,
    "options": "food"
  },
  {
    "id": "chocolate",
    "name": "Chocolate caliente",
    "category": "Tés y chocolate",
    "description": "Chocolate intenso y leche cremosa.",
    "price": 3.5,
    "image": null,
    "options": "tea-milk"
  },
  {
    "id": "tomato-toast",
    "name": "Tostada de tomate y AOVE",
    "category": "Desayunos",
    "description": "Pan artesano, tomate rallado y aceite de oliva.",
    "price": 3.5,
    "image": null,
    "options": "food"
  },
  {
    "id": "serrano-toast",
    "name": "Tostada de jamón serrano",
    "category": "Desayunos",
    "description": "Pan crujiente, tomate, jamón serrano y AOVE.",
    "price": 5.8,
    "image": "serrano-toast",
    "options": "food"
  },
  {
    "id": "tostada",
    "name": "Avocado toast",
    "category": "Desayunos",
    "description": "Aguacate, huevo y hierbas frescas en pan artesano.",
    "price": 7.5,
    "image": "toast",
    "options": "food"
  },
  {
    "id": "scrambled",
    "name": "Tostada de huevos revueltos",
    "category": "Desayunos",
    "description": "Huevos cremosos, tostada y cebollino.",
    "price": 6.9,
    "image": null,
    "options": "food"
  },
  {
    "id": "salmon-toast",
    "name": "Tostada de salmón",
    "category": "Desayunos",
    "description": "Salmón ahumado, aguacate, queso crema y limón.",
    "price": 8.6,
    "image": null,
    "options": "food"
  },
  {
    "id": "yogurt",
    "name": "Bowl de yogur y granola",
    "category": "Desayunos",
    "description": "Yogur griego, granola, frutos rojos y miel.",
    "price": 6.2,
    "image": null,
    "options": "food"
  },
  {
    "id": "pancakes",
    "name": "Pancakes con frutos rojos",
    "category": "Desayunos",
    "description": "Tortitas esponjosas, fruta y sirope de arce.",
    "price": 7.5,
    "image": "pancakes",
    "options": "food"
  },
  {
    "id": "french-toast",
    "name": "French toast",
    "category": "Desayunos",
    "description": "Brioche caramelizado, fruta y crema de vainilla.",
    "price": 7.9,
    "image": null,
    "options": "food"
  },
  {
    "id": "breakfast-classic",
    "name": "Desayuno clásico",
    "category": "Desayunos",
    "description": "Café o té, tostada de tomate y zumo de naranja.",
    "price": 6.5,
    "image": null,
    "options": "breakfast"
  },
  {
    "id": "breakfast-italian",
    "name": "Desayuno italiano",
    "category": "Desayunos",
    "description": "Café o té, croissant y zumo natural.",
    "price": 6.9,
    "image": null,
    "options": "breakfast"
  },
  {
    "id": "breakfast-brunch",
    "name": "Brunch DOPPIO",
    "category": "Desayunos",
    "description": "Café o té, avocado toast, pancakes y zumo natural.",
    "price": 13.9,
    "image": null,
    "options": "breakfast"
  },
  {
    "id": "focaccia",
    "name": "Focaccia burrata",
    "category": "Salados",
    "description": "Burrata, tomate, albahaca y pesto.",
    "price": 8.5,
    "image": "focaccia",
    "options": "food"
  },
  {
    "id": "focaccia-mortadella",
    "name": "Focaccia de mortadela",
    "category": "Salados",
    "description": "Mortadela italiana, stracciatella y pistacho.",
    "price": 8.9,
    "image": null,
    "options": "food"
  },
  {
    "id": "club",
    "name": "Club sándwich",
    "category": "Salados",
    "description": "Pollo, bacon, lechuga, tomate y patatas chips.",
    "price": 8.5,
    "image": "club",
    "options": "food"
  },
  {
    "id": "bikini",
    "name": "Sándwich mixto",
    "category": "Salados",
    "description": "Jamón cocido y queso fundido.",
    "price": 4.5,
    "image": null,
    "options": "food"
  },
  {
    "id": "bagel",
    "name": "Bagel de salmón",
    "category": "Salados",
    "description": "Salmón ahumado, queso crema y rúcula.",
    "price": 8.2,
    "image": null,
    "options": "food"
  },
  {
    "id": "tortilla",
    "name": "Bocadillo de tortilla",
    "category": "Salados",
    "description": "Tortilla de patata en pan crujiente.",
    "price": 5.8,
    "image": null,
    "options": "food"
  },
  {
    "id": "caprese",
    "name": "Ensalada caprese",
    "category": "Salados",
    "description": "Tomate, mozzarella, albahaca y aceite de oliva.",
    "price": 8.1,
    "image": null,
    "options": "food"
  },
  {
    "id": "croissant",
    "name": "Croissant",
    "category": "Bollería",
    "description": "Mantequilla, capas crujientes y recién horneado.",
    "price": 2.5,
    "image": "croissant",
    "options": "food"
  },
  {
    "id": "croissant-choc",
    "name": "Croissant con chocolate",
    "category": "Bollería",
    "description": "Croissant de mantequilla con chocolate fundido.",
    "price": 3.2,
    "image": null,
    "options": "food"
  },
  {
    "id": "pistachio-croissant",
    "name": "Croissant de pistacho",
    "category": "Bollería",
    "description": "Croissant relleno de crema de pistacho.",
    "price": 4.2,
    "image": null,
    "options": "food"
  },
  {
    "id": "cinnamon-roll",
    "name": "Cinnamon roll",
    "category": "Bollería",
    "description": "Bollo de canela con glaseado.",
    "price": 3.9,
    "image": null,
    "options": "food"
  },
  {
    "id": "cookie",
    "name": "Cookie de chocolate",
    "category": "Bollería",
    "description": "Galleta artesana con trozos de chocolate.",
    "price": 2.9,
    "image": null,
    "options": "food"
  },
  {
    "id": "muffin",
    "name": "Muffin de arándanos",
    "category": "Bollería",
    "description": "Magdalena esponjosa con arándanos.",
    "price": 3.1,
    "image": null,
    "options": "food"
  },
  {
    "id": "tiramisu",
    "name": "Tiramisú de pistacho",
    "category": "Postres",
    "description": "Crema de pistacho, cacao y bizcocho al café.",
    "price": 5.5,
    "image": "tiramisu",
    "options": "food"
  },
  {
    "id": "cheesecake",
    "name": "Tarta de queso",
    "category": "Postres",
    "description": "Tarta cremosa estilo vasco con exterior tostado.",
    "price": 5.9,
    "image": "cheesecake",
    "options": "food"
  },
  {
    "id": "carrot-cake",
    "name": "Carrot cake",
    "category": "Postres",
    "description": "Bizcocho de zanahoria, especias y crema de queso.",
    "price": 5.3,
    "image": null,
    "options": "food"
  },
  {
    "id": "brownie",
    "name": "Brownie de chocolate",
    "category": "Postres",
    "description": "Brownie templado con chocolate negro.",
    "price": 4.8,
    "image": null,
    "options": "food"
  },
  {
    "id": "affogato",
    "name": "Affogato",
    "category": "Postres",
    "description": "Helado de vainilla bañado en espresso.",
    "price": 4.7,
    "image": null,
    "options": "coffee"
  },
  {
    "id": "banana-bread",
    "name": "Banana bread",
    "category": "Postres",
    "description": "Bizcocho de plátano con nueces.",
    "price": 4.2,
    "image": null,
    "options": "food"
  }
];
const categories=["Todo", "Cafés", "Bebidas frías", "Tés y chocolate", "Desayunos", "Salados", "Bollería", "Postres"];
const states=['Recibido','En preparación','Servido'];
const money=v=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'}).format(v);
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='doppio-demo-v1';
const seed=()=>({carts:{},orders:[
{id:'DP-104',table:2,status:'Recibido',created:Date.now()-3*60000,items:[{id:'doppio',name:'Doppio',image:'espresso',qty:2,unit:2.6,options:'Normal',note:''},{id:'croissant',name:'Croissant',image:'croissant',qty:1,unit:2.5,options:'',note:''}]},
{id:'DP-103',table:7,status:'En preparación',created:Date.now()-8*60000,items:[{id:'iced-latte',name:'Iced latte',image:'iced',qty:1,unit:4.2,options:'Leche de avena',note:'Poco hielo'},{id:'focaccia',name:'Focaccia burrata',image:'focaccia',qty:2,unit:8.5,options:'',note:''}]},
{id:'DP-102',table:10,status:'Servido',created:Date.now()-16*60000,items:[{id:'cappuccino',name:'Cappuccino',image:'cappuccino',qty:2,unit:3.1,options:'Leche entera',note:''},{id:'tiramisu',name:'Tiramisú de pistacho',image:'tiramisu',qty:1,unit:5.5,options:'',note:''}]}]});
let memory=seed(),storeOK=true;
function read(){try{const raw=localStorage.getItem(key);if(raw){const data=JSON.parse(raw);if(data&&Array.isArray(data.orders)&&data.carts){memory=data;return data}}else localStorage.setItem(key,JSON.stringify(memory));}catch(e){storeOK=false}return memory}
function save(data){memory=data;try{localStorage.setItem(key,JSON.stringify(data))}catch(e){storeOK=false}}
const itemTotal=i=>i.qty*i.unit;
const total=items=>items.reduce((sum,i)=>sum+itemTotal(i),0);
const amount=items=>items.reduce((sum,i)=>sum+i.qty,0);
const cartFor=t=>read().carts[t]||[];
const product=id=>products.find(p=>p.id===id);
const validTable=t=>Number.isInteger(t)&&t>=1&&t<=12;
let route={page:'inicio',table:null},category='Todo',query='',filterStatus='Todos',filterTable=null,toastTimer=null;
const main=$('main'),nav=$('#nav'),navToggle=$('#navToggle'),productDialog=$('#productDialog'),cartDialog=$('#cartDialog'),qrDialog=$('#qrDialog');
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
function closeDialogs(){[productDialog,cartDialog,qrDialog].forEach(d=>{if(d.open)d.close()})}
function openDialog(d){closeDialogs();d.showModal();document.body.classList.add('lock')}
[productDialog,cartDialog,qrDialog].forEach(d=>{d.addEventListener('close',()=>document.body.classList.toggle('lock',[productDialog,cartDialog,qrDialog].some(x=>x.open)));d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
navToggle.onclick=()=>{const open=nav.classList.toggle('open');navToggle.setAttribute('aria-expanded',String(open));navToggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú')};
nav.addEventListener('click',()=>{nav.classList.remove('open');navToggle.setAttribute('aria-expanded','false')});
function heading(label,title,desc){return '<section class="page-heading reveal"><div><p class="kicker">'+label+'</p><h1>'+title+'</h1></div><p>'+desc+'</p></section>'}
function photo(p){return '/demos/doppio/assets/'+p.image+'.webp'}
function card(p,ordering=false){return '<article class="product-card"><img class="product-photo" src="'+photo(p)+'" alt="'+escape(p.name)+'" loading="lazy" decoding="async" width="640" height="640"><div class="product-info"><div class="product-name"><h3>'+escape(p.name)+'</h3><span class="price">'+money(p.price)+'</span></div><p>'+escape(p.description)+'</p>'+(ordering?'<button class="button button-orange" data-product="'+p.id+'">Personalizar y añadir</button>':'<button class="button button-plain" data-product="'+p.id+'">Pedir</button>')+'</div></article>'}
function productsGrid(list,ordering=false){return list.length?list.map(p=>card(p,ordering)).join(''):'<p class="empty">No encontramos productos. Prueba otra búsqueda.</p>'}
function menuResults(list,ordering=false){
 if(!list.length)return '<p class="empty">No encontramos productos. Prueba otra búsqueda.</p>';
 return categories.slice(1).map(c=>{const items=list.filter(p=>p.category===c);if(!items.length)return '';return '<section class="menu-category"><div class="menu-category-heading"><h2>'+escape(c)+'</h2><span>'+items.length+' productos</span></div><div class="menu-items">'+items.map(p=>'<article class="menu-item '+(p.image?'with-photo':'')+'">'+(p.image?'<img src="'+photo(p)+'" alt="'+escape(p.name)+'" loading="lazy" decoding="async">':'')+'<div class="menu-item-copy"><h3>'+escape(p.name)+'</h3><p>'+escape(p.description)+'</p><div class="menu-item-bottom"><strong>'+money(p.price)+'</strong><button class="button '+(ordering?'button-orange':'button-plain')+'" data-product="'+p.id+'" aria-label="Pedir '+escape(p.name)+'">'+(ordering?'Añadir':'Pedir')+' +</button></div></div></article>').join('')+'</div></section>'}).join('')
}
function ticker(){const s='<div class="ticker-content"><span>GOOD COFFEE.</span><b>✳</b><span>GOOD MOOD.</span><b>✳</b><span>ESPRESSO YOURSELF.</span><b>✳</b><span>CAFÉ DE ESPECIALIDAD.</span><b>✳</b></div>';return '<div class="ticker" aria-hidden="true">'+s+s+s+'</div>'}
function home(){return '<section class="hero reveal"><div class="hero-copy"><p class="kicker">CAFÉ DE ESPECIALIDAD · BUENA ENERGÍA</p><h1><span>GOOD</span><span>COFFEE.</span><span>GOOD MOOD.</span></h1><p>Café de verdad, desayunos sin prisa y un sitio al que siempre apetece volver.</p><div class="hero-actions"><a class="button button-blue" href="#carta">Ver la carta</a><a class="button" href="#pedir">Pide desde tu mesa</a></div></div><div class="hero-image" role="img" aria-label="Dos tazas de espresso en la barra de Doppio"><div class="seal">DOBLE<br>BUEN<br>ROLLO.</div></div></section>'+ticker()+'<section class="section"><div class="section-head"><div><p class="kicker">LOS FAVORITOS DE LA CASA</p><h2>¿Qué te pide<br>el cuerpo?</h2></div><a class="button button-orange" href="#carta">Toda la carta</a></div><div class="product-grid">'+productsGrid(['doppio','cappuccino','iced-latte','croissant'].map(product))+'</div></section><section class="split"><div class="split-image" role="img" aria-label="Interior retro de cafetería Doppio"></div><div class="split-copy"><p class="kicker">ESTAMOS HECHOS DE CAFÉ</p><h2>Tu pausa.<br>Tu lugar.</h2><p>Un rincón de inspiración italiana, colores sin miedo, música y café de especialidad. Entra por el espresso y quédate por el ambiente.</p><a class="button button-orange" href="#local">Conoce DOPPIO</a></div></section><section class="section how"><div class="section-head"><div><p class="kicker">NO HAY QUE HACER COLA</p><h2>Escanea.<br>Pide. Disfruta.</h2></div><p>Tu café llega a la mesa. Así de fácil.</p></div><div class="how-grid"><div class="how-item"><h3>Escanea el QR</h3><p>Elige tu mesa o abre el código con tu móvil.</p></div><div class="how-item"><h3>Hazlo a tu gusto</h3><p>Personaliza el café, añade lo que quieras y revisa el pedido.</p></div><div class="how-item"><h3>Relájate</h3><p>Consulta el estado mientras preparamos tu pedido.</p></div></div><div class="section-bottom"><a class="button button-blue" href="#pedir">Probar pedido en mesa</a><a class="button" href="#personal">Ver panel del personal</a></div></section>'}
function toolbar(){return '<div class="menu-toolbar"><div class="filter-bar" role="group" aria-label="Filtrar carta">'+categories.map(c=>'<button class="filter '+(c===category?'active':'')+'" data-filter="'+c+'" aria-pressed="'+(c===category)+'">'+c+'</button>').join('')+'</div><input class="search" id="search" type="search" placeholder="Buscar en la carta" aria-label="Buscar en la carta" value="'+escape(query)+'"></div>'}
function filtered(){const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const q=norm(query.trim());return products.filter(p=>(category==='Todo'||p.category===category)&&(!q||norm(p.name+' '+p.description+' '+p.category).includes(q)))}
function carta(){return heading('DOPPIO · CARTA','LA CARTA.','De un espresso rápido a un brunch sin prisas. Elige a tu gusto.')+'<section class="menu-section">'+toolbar()+'<div class="menu-results" id="products">'+menuResults(filtered())+'</div></section>'}
function local(){return heading('CAFÉ, COLOR Y COMUNIDAD','EL LOCAL.','Un café distinto para cada persona, un sitio para todos.')+'<div class="local-hero" role="img" aria-label="Interior retro italiano de DOPPIO"></div><section class="section local-story"><h2>Más que<br>un café.</h2><p>DOPPIO nace de una idea sencilla: el café puede ser serio sin perder el sentido del humor. Un local de inspiración italiana, una carta variada y cuidada y un ambiente que invita a hacer una pausa. Todo, con una buena dosis de color.</p></section><section class="section"><div class="section-head"><h2>Good mood.<br>All day.</h2><a class="button button-orange" href="#carta">Descubre la carta</a></div><div class="product-grid">'+productsGrid(['espresso','iced-matcha','tostada','tiramisu'].map(product))+'</div></section>'}
function contact(){return heading('VEN A TOMARTE UN CAFÉ','HOLA.','Encuentra DOPPIO, haz una pausa y disfruta de algo rico.')+'<section class="section"><div class="contact-grid"><div class="info-block"><h3>Nos encuentras</h3><p><strong>Cafetería conceptual · Murcia, España</strong></p><p>Local ficticio para una demostración de diseño web de SouthBear Studio.</p><a class="button button-blue" href="#local">Descubre el local</a></div><div class="info-block"><h3>Horarios de ejemplo</h3><dl><div><dt>Lunes a viernes</dt><dd>08:00–20:00</dd></div><div><dt>Sábado</dt><dd>09:00–21:00</dd></div><div><dt>Domingo</dt><dd>09:00–14:00</dd></div></dl><p class="contact-notice">Horarios ficticios. No existe un establecimiento abierto al público.</p></div></div></section>'}
function tableGrid(mode){return '<div class="table-grid '+(mode==='qr'?'qr-grid':'')+'">'+Array.from({length:12},(_,i)=>{const t=i+1;if(mode==='qr')return '<button class="table-button" data-qr="'+t+'"><b>'+String(t).padStart(2,'0')+'</b><small>Ver QR</small></button>';if(mode==='staff'){const os=read().orders.filter(o=>o.table===t&&!o.releasedAt);const active=os.some(o=>o.status!=='Servido'),served=os.length>0&&!active;return '<button class="table-button '+(active?'table-occupied':served?'table-served':'')+'" data-staff-table="'+t+'" aria-pressed="'+(filterTable===t)+'"><b>'+String(t).padStart(2,'0')+'</b><small>'+(active?'Activa':served?'Servida':'Libre')+'</small></button>'}return '<a class="table-button" href="#pedir/'+t+'" aria-label="Elegir mesa '+t+'"><b>'+String(t).padStart(2,'0')+'</b><small>Mesa</small></a>'}).join('')+'</div>'}
function tableSelect(){return heading('PEDIDO EN MESA','TÚ MANDAS.','Selecciona tu mesa para comenzar el pedido de demostración.')+'<section class="order-shell"><div class="order-select"><h2>¿Dónde estás?</h2><p>Simula que has escaneado el QR de una de nuestras 12 mesas.</p>'+tableGrid('customer')+'<a class="button button-blue" href="#mesas">Ver los códigos QR</a><p class="order-note">Sin pagos ni pedidos reales. Los datos se guardan en este navegador.</p></div></section>'}
function orderStatus(t){const list=read().orders.filter(o=>o.table===t&&!o.releasedAt).sort((a,b)=>b.created-a.created);if(!list.length)return '';const o=list[0],step=states.indexOf(o.status);return '<div class="status-panel"><span class="demo-label">Pedido '+escape(o.id)+'</span><h3>'+(o.status==='Servido'?'¡Buen provecho!':'Tu pedido está en marcha')+'</h3><div class="status-steps">'+states.map((s,i)=>'<div class="status-step '+(i===step?'current':i<step?'done':'')+'">'+s+'</div>').join('')+'</div><div class="status-summary"><span>'+amount(o.items)+' productos · Mesa '+t+'</span><span>'+money(total(o.items))+'</span></div><details><summary>Ver detalle del pedido</summary>'+o.items.map(i=>'<div class="ticket-line"><div>'+i.qty+' × '+escape(i.name)+'<small>'+escape(i.options)+(i.note?' · '+escape(i.note):'')+'</small></div><span>'+money(itemTotal(i))+'</span></div>').join('')+'</details><p class="order-note">Pedido simulado. El estado se actualiza desde el panel del personal.</p></div>'}
function order(t){return '<section class="order-shell"><div class="order-top"><div><span class="table-pill">MESA '+String(t).padStart(2,'0')+'</span><h2 style="margin-top:12px">¿Qué te apetece?</h2><p>Elige y personaliza tu pedido.</p></div><div class="order-tools"><a href="#pedir" class="button button-plain">Cambiar mesa</a><a href="#personal" class="button button-plain">Panel demo</a></div></div><div id="statusWrap">'+orderStatus(t)+'</div>'+toolbar()+'<div id="products" class="menu-results">'+menuResults(filtered(),true)+'</div><button class="button cart-float" id="cartButton" data-cart><span>Ver carrito (<span id="cartCount">'+amount(cartFor(t))+'</span>)</span><strong id="cartSum">'+money(total(cartFor(t)))+'</strong></button></section>'}
function qrPage(){return heading('MENÚ DIGITAL · 12 MESAS','CÓDIGOS QR.','Cada mesa tiene un acceso directo a su carta y pedido.')+'<section class="order-shell"><div class="order-select"><h2>Escanea y pide.</h2><p>Selecciona una mesa para generar su QR y abrir la experiencia de cliente.</p>'+tableGrid('qr')+'<p class="order-note">Escanea el QR desde cualquier móvil para abrir su mesa. Los pedidos de demostración se guardan en cada navegador y no se sincronizan entre dispositivos.</p><div class="section-bottom"><a class="button button-blue" href="#personal">Panel del personal</a><a class="button" href="#pedir">Probar como cliente</a></div></div></section>'}
function ticket(o){const cl=o.status==='Recibido'?'received':o.status==='En preparación'?'preparing':'served';return '<article class="ticket"><div class="ticket-head"><div><h3>Mesa '+o.table+'</h3><p>'+escape(o.id)+' · '+new Date(o.created).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})+'</p></div><span class="ticket-status '+cl+'">'+escape(o.status)+'</span></div><div class="ticket-body">'+o.items.map(i=>'<div class="ticket-line"><div><strong>'+i.qty+' × '+escape(i.name)+'</strong><small>'+escape(i.options)+(i.note?' · '+escape(i.note):'')+'</small></div><span>'+money(itemTotal(i))+'</span></div>').join('')+'</div><div class="ticket-foot"><div class="ticket-total"><span>Total pedido</span><span>'+money(total(o.items))+'</span></div>'+(o.releasedAt?'<p class="archived-note">Archivado · mesa liberada</p>':'<label for="status-'+escape(o.id)+'">Estado del pedido</label><select id="status-'+escape(o.id)+'" data-order-status="'+escape(o.id)+'">'+states.map(s=>'<option '+(s===o.status?'selected':'')+'>'+s+'</option>').join('')+'</select><button class="button button-plain release-button" data-release="'+o.table+'">Liberar mesa '+o.table+'</button>')+'</div></article>'}
function staff(){const os=read().orders;const current=os.filter(o=>!o.releasedAt);const open=current.filter(o=>o.status!=='Servido');const list=os.filter(o=>(filterStatus==='Archivados'?!!o.releasedAt:!o.releasedAt&&(filterStatus==='Todos'||o.status===filterStatus))&&(!filterTable||o.table===filterTable)).sort((a,b)=>states.indexOf(a.status)-states.indexOf(b.status)||b.created-a.created);return '<section class="staff-shell"><div class="staff-header"><div><span class="demo-label">PANEL DE DEMOSTRACIÓN</span><h1>En servicio.</h1><p>Gestiona los pedidos por mesa y cambia su estado.</p></div><div class="staff-actions"><a href="#mesas" class="button button-orange">Códigos QR</a><a href="#pedir" class="button button-plain">Vista cliente</a></div></div><div class="metrics"><div class="metric"><strong>'+open.length+'</strong><span>Pedidos activos</span></div><div class="metric"><strong>'+current.filter(o=>o.status==='Recibido').length+'</strong><span>Por preparar</span></div><div class="metric"><strong>'+new Set(current.map(o=>o.table)).size+'/12</strong><span>Mesas ocupadas</span></div><div class="metric"><strong>'+money(os.reduce((s,o)=>s+total(o.items),0))+'</strong><span>Total simulado</span></div></div><div class="staff-tables"><h2>Las mesas</h2>'+tableGrid('staff')+(filterTable&&current.some(o=>o.table===filterTable)?'<button class="button button-orange release-table" data-release="'+filterTable+'">Liberar mesa '+filterTable+'</button>':'')+'</div><div class="staff-filters"><button class="filter '+(filterStatus==='Todos'?'active':'')+'" data-staff-filter="Todos">Todos los pedidos</button>'+[...states,'Archivados'].map(s=>'<button class="filter '+(filterStatus===s?'active':'')+'" data-staff-filter="'+s+'">'+s+'</button>').join('')+(filterTable?'<button class="filter active" data-clear-table>Mesa '+filterTable+' ×</button>':'')+'</div><div class="tickets">'+(list.length?list.map(ticket).join(''):'<div class="empty">No hay pedidos con estos filtros.</div>')+'</div><div class="section-bottom"><button class="button button-plain" data-reset>Restablecer demo</button><span class="order-note">Datos locales de demostración. No hay un servidor ni pedidos reales.</span></div></section>'}
function refreshProducts(){const el=$('#products');if(el)el.innerHTML=menuResults(filtered(),route.page==='pedir');$$('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===category);b.setAttribute('aria-pressed',String(b.dataset.filter===category))})}
function updateCart(){const t=route.table;if(!validTable(t))return;const c=cartFor(t);if($('#cartCount'))$('#cartCount').textContent=amount(c);if($('#cartSum'))$('#cartSum').textContent=money(total(c))}
function updateStatus(){if($('#statusWrap')&&validTable(route.table))$('#statusWrap').innerHTML=orderStatus(route.table)}
function readRoute(){const hash=location.hash.slice(1)||'inicio';const [page,t]=hash.split('/');return {page:['inicio','carta','local','contacto','pedir','personal','mesas'].includes(page)?page:'inicio',table:validTable(+t)?+t:null}}
function render(reset=true){if(reset){route=readRoute();category='Todo';query='';filterStatus='Todos';filterTable=null;closeDialogs();window.scrollTo({top:0,behavior:'instant'})}const views={inicio:home,carta,local,contacto:contact,pedir:()=>validTable(route.table)?order(route.table):tableSelect(),personal:staff,mesas:qrPage};main.innerHTML=views[route.page]();document.title=(route.page==='inicio'?'DOPPIO — Good coffee. Good mood.':({carta:'Carta',local:'El local',contacto:'Contacto',pedir:'Pedido en mesa',personal:'Panel del personal',mesas:'Códigos QR'}[route.page]+' | DOPPIO'));$$('#nav a').forEach(a=>{const on=a.getAttribute('href')==='#'+route.page;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});nav.classList.remove('open');navToggle.setAttribute('aria-expanded','false')}
let pendingProduct=null,modalQty=1;
function chooseProduct(id){const p=product(id);if(!p)return;if(route.page!=='pedir'||!validTable(route.table)){pendingProduct=id;location.hash='pedir';toast('Elige tu mesa para añadir '+p.name);return}modalQty=1;const milk=['milk','tea-milk'].includes(p.options),coffee=['coffee','milk'].includes(p.options),breakfast=p.options==='breakfast';$('#productContent').innerHTML='<div class="product-modal '+(p.image?'':'no-image')+'"><button class="x-close" data-close-product aria-label="Cerrar producto">×</button>'+(p.image?'<img class="modal-image" src="'+photo(p)+'" alt="'+escape(p.name)+'">':'')+'<div class="modal-copy"><h2>'+escape(p.name)+'</h2><p>'+escape(p.description)+'</p><form id="productForm"><input type="hidden" name="product" value="'+p.id+'">'+(milk?'<fieldset><legend>Leche</legend><select name="milk" aria-label="Tipo de leche"><option value="Leche entera|0">Leche entera</option><option value="Leche sin lactosa|0.2">Sin lactosa (+0,20 €)</option><option value="Leche de avena|0.4">Avena (+0,40 €)</option><option value="Leche de soja|0.4">Soja (+0,40 €)</option></select></fieldset>':'')+(breakfast?'<fieldset><legend>Bebida incluida</legend><select name="breakfast" aria-label="Bebida incluida"><option value="Café con leche|0">Café con leche</option><option value="Espresso|0">Espresso</option><option value="Té verde|0">Té verde</option></select></fieldset>':'')+(coffee?'<fieldset><legend>Extra</legend><select name="extra" aria-label="Extra de café"><option value="Normal|0">Normal</option><option value="Shot extra|0.8">Shot extra (+0,80 €)</option></select></fieldset>':'')+'<label for="note">Notas opcionales</label><textarea id="note" name="note" placeholder="Ej. poco hielo, sin azúcar..." maxlength="160"></textarea><div class="quantity"><strong>Cantidad</strong><div class="quantity-controls"><button type="button" data-qty="-1" aria-label="Reducir cantidad">−</button><span id="qtyValue">1</span><button type="button" data-qty="1" aria-label="Aumentar cantidad">+</button></div></div><button type="submit" class="button button-blue">Añadir al carrito · <span id="modalPrice">'+money(p.price)+'</span></button></form></div></div>';$('#productForm').addEventListener('change',updateModal);$('#productForm').addEventListener('submit',e=>{e.preventDefault();const v=modalValues(),data=read(),t=route.table;const item={id:p.id,name:p.name,image:p.image,qty:modalQty,unit:v.unit,options:v.options,note:$('#note').value.trim(),lineId:Date.now().toString(36)+Math.random().toString(36).slice(2,7)};const list=data.carts[t]||[];data.carts[t]=[...list,item];save(data);productDialog.close();updateCart();toast('Añadido: '+modalQty+' × '+p.name)});openDialog(productDialog)}
function modalValues(){const form=$('#productForm'),p=product(form.elements.product.value),options=[];let unit=p.price;['milk','extra','breakfast'].forEach(n=>{const el=form.elements[n];if(el){const [label,extra]=el.value.split('|');options.push(label);unit+=+extra}});return {unit,options:options.join(' · ')}}
function updateModal(){$('#qtyValue').textContent=modalQty;$('#modalPrice').textContent=money(modalValues().unit*modalQty)}
function showCart(){const t=route.table,c=cartFor(t);$('#cartContent').innerHTML='<div class="cart-inner"><button class="x-close" data-close-cart aria-label="Cerrar carrito">×</button><h2>Tu pedido.</h2><p>Mesa '+t+' · '+amount(c)+' productos</p>'+(c.length?c.map(i=>'<div class="cart-line '+(i.image?'':'no-image')+'">'+(i.image?'<img src="/demos/doppio/assets/'+i.image+'.webp" alt="">':'')+'<div><h3>'+i.qty+' × '+escape(i.name)+'</h3><small>'+escape(i.options)+(i.note?' · '+escape(i.note):'')+'</small><button data-remove="'+escape(i.lineId)+'">Eliminar</button></div><strong>'+money(itemTotal(i))+'</strong></div>').join(''):'<p class="empty">Todavía no hay nada en tu carrito.</p>')+'<div class="cart-pay"><div class="cart-total"><span>Total</span><span>'+money(total(c))+'</span></div><button class="button button-orange" data-confirm '+(!c.length?'disabled':'')+'>Confirmar pedido simulado</button><p>No se realiza ningún pago. El pedido aparecerá en el panel de demostración.</p></div></div>';if(!cartDialog.open)openDialog(cartDialog)}
function placeOrder(){const t=route.table,data=read(),c=data.carts[t]||[];if(!c.length)return;const id='DP-'+Date.now().toString(36).slice(-5).toUpperCase();data.orders.unshift({id,table:t,status:'Recibido',created:Date.now(),items:c});data.carts[t]=[];save(data);cartDialog.close();updateCart();updateStatus();window.scrollTo({top:0,behavior:'smooth'});toast('Pedido '+id+' recibido. ¡Gracias!')}
function showQR(t){const url=new URL(location.href);url.hash='pedir/'+t;$('#qrContent').innerHTML='<p class="kicker">DOPPIO · PEDIDO EN MESA</p><h2>MESA '+String(t).padStart(2,'0')+'</h2><canvas id="qrCanvas" role="img" aria-label="Código QR de la mesa '+t+'"></canvas><p>Escanea el código para abrir la carta de esta mesa.</p><a class="button button-blue" href="#pedir/'+t+'" data-qr-go>Abrir como cliente</a><button class="button button-plain" data-download-qr>Guardar QR PNG</button><p>Escanea el QR para abrir esta mesa desde cualquier móvil. Los pedidos son simulados y se guardan en el navegador.</p>';try{makeDoppioQR(url.toString(),$('#qrCanvas'))}catch(e){$('#qrCanvas').hidden=true;toast('Puedes abrir la mesa con el botón de acceso.')}openDialog(qrDialog)}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;
if(b.matches('[data-filter]')){category=b.dataset.filter;refreshProducts()}
if(b.matches('[data-product]'))chooseProduct(b.dataset.product);
if(b.matches('[data-qty]')){modalQty=Math.max(1,Math.min(15,modalQty+Number(b.dataset.qty)));updateModal()}
if(b.matches('[data-close-product]'))productDialog.close();
if(b.matches('[data-cart]'))showCart();
if(b.matches('[data-close-cart]'))cartDialog.close();
if(b.matches('[data-remove]')){const d=read();d.carts[route.table]=(d.carts[route.table]||[]).filter(i=>i.lineId!==b.dataset.remove);save(d);showCart();updateCart()}
if(b.matches('[data-confirm]'))placeOrder();
if(b.matches('[data-staff-filter]')){filterStatus=b.dataset.staffFilter;render(false)}
if(b.matches('[data-staff-table]')){const t=+b.dataset.staffTable;filterTable=filterTable===t?null:t;render(false)}
if(b.matches('[data-clear-table]')){filterTable=null;render(false)}
if(b.matches('[data-release]')){const t=+b.dataset.release,d=read(),active=d.orders.filter(o=>o.table===t&&!o.releasedAt);if(!active.length)return;const pending=active.some(o=>o.status!=='Servido');if(!confirm('¿Liberar la mesa '+t+'? '+(pending?'Hay pedidos pendientes. ':'')+'Se archivarán los pedidos y se vaciará su carrito de esta sesión.'))return;const now=Date.now();active.forEach(o=>o.releasedAt=now);delete d.carts[t];save(d);filterStatus='Todos';render(false);toast('Mesa '+t+' liberada. Pedidos archivados.')}
if(b.matches('[data-qr]'))showQR(+b.dataset.qr);
if(b.matches('[data-qr-go]'))qrDialog.close();
if(b.matches('[data-download-qr]')){const c=$('#qrCanvas');if(!c.hidden){const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='DOPPIO-mesa-QR.png';a.click()}}
if(b.matches('[data-reset]')){const old=b.textContent;if(old!=='Confirmar restablecimiento'){b.textContent='Confirmar restablecimiento';toast('Pulsa de nuevo para borrar solo los pedidos de demo');setTimeout(()=>{if(b.isConnected)b.textContent=old},4500)}else{save(seed());render(false);toast('Demostración restablecida')}}
});
$('#qrClose').onclick=()=>qrDialog.close();
document.addEventListener('input',e=>{if(e.target.id==='search'){query=e.target.value;refreshProducts()}});
document.addEventListener('change',e=>{if(e.target.matches('[data-order-status]')){const data=read(),o=data.orders.find(x=>x.id===e.target.dataset.orderStatus);if(o&&states.includes(e.target.value)){o.status=e.target.value;save(data);render(false);toast('Mesa '+o.table+' · '+o.status)}}});
window.addEventListener('storage',e=>{if(e.key===key){read();if(route.page==='personal')render(false);if(route.page==='pedir'){updateStatus();updateCart()}}});
window.addEventListener('hashchange',()=>{render();if(pendingProduct&&route.page==='pedir'&&validTable(route.table)){const id=pendingProduct;pendingProduct=null;chooseProduct(id)}});
read();render();
