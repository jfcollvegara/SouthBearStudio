export const vanesaTheme={
  id:'vanesa',name:'Vanesa Palenzuela',colors:['#f5f3ed','#514735','#f5f3ed','#514735','#b39154'],
  css:`
  ${[300,400,500].map(w=>'@font-face{font-family:"Cinea Sans";src:url("/api/cinea/'+w+'") format("woff2");font-weight:'+w+';font-display:swap}').join('')}
  :root{--paper:#f5f3ed;--line:#e4dece;--sand:#d3c9b4;--gold:#b39154;--top:clamp(50px,7svh,78px);--edge:clamp(9px,1.4vw,20px)}
  html{background:var(--paper)}
  body{font-family:"Cinea Sans",sans-serif;font-weight:400;padding-bottom:24px}
  body::after{content:"";position:fixed;inset:var(--edge);border:1px solid var(--gold);pointer-events:none;z-index:5;box-shadow:0 0 0 22px var(--paper)}
  header{padding:var(--top) 0 0}
  header small{display:none}
  header h1{font:300 36px/1.2 "Cinea Sans",sans-serif}
  header .brand~h1{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0}
  header .brand{margin:0 auto 28px;padding:0;border-radius:0;background:none;display:grid;place-items:center;mix-blend-mode:darken}
  header .brand img{max-width:min(65vw,330px);max-height:142px}
  /* The uploaded horizontal lockup has wide empty margins embedded in the file. */
  .brand.original{width:min(70vw,364px);aspect-ratio:2.85;overflow:hidden}
  .brand.original img{grid-area:1/1;width:147%;max-width:none;max-height:none;transform:translateY(-5%);filter:brightness(1.035)}
  .brand.original{grid-template-columns:100%;grid-template-rows:100%}
  header p{font-size:clamp(16px,1.6vw,20px);line-height:1.55;font-weight:300;letter-spacing:.015em;text-wrap:balance;width:82%;max-width:36ch;margin:0 auto 34px}
  nav{margin:auto;width:min(90%,1080px);padding:0 6px;gap:0;align-items:center;border-block:1px solid var(--sand);scrollbar-width:none;scrollbar-color:var(--sand) transparent;z-index:3;top:var(--edge);box-shadow:0 -1px var(--paper)}
  nav::-webkit-scrollbar{display:none}
  nav a{position:relative;display:flex;align-items:center;justify-content:center;flex:1 0 auto;padding:18px 17px;border:none;border-radius:0;font:500 11px/1.4 "Cinea Sans",sans-serif;text-transform:uppercase;letter-spacing:.115em;color:#6b5b40}
  nav a+a:before{content:"";position:absolute;left:0;width:3px;height:3px;background:var(--gold);transform:rotate(45deg)}
  nav a:hover,nav a:focus-visible,nav a:focus{color:#514735;background:var(--line)}
  @media(min-width:850px){nav{display:grid;grid-template-columns:repeat(4,1fr);padding-block:7px}nav a{min-width:0;white-space:normal;text-align:center;padding:9px 10px}nav a:nth-child(5):before{display:none}}
  main{width:min(84%,774px);margin-bottom:0}
  section,footer{scroll-margin-top:115px}
  section{padding-top:clamp(42px,6vw,76px)}
  h2{font:300 clamp(26px,3.35vw,41px)/1.16 "Cinea Sans",sans-serif;text-align:center;letter-spacing:-.025em;text-wrap:balance;margin:0 auto 27px}
  h2:before{content:counter(group,decimal-leading-zero);display:block;width:135px;margin:0 auto 13px;font:400 13px/1 "Cinea Sans",sans-serif;letter-spacing:.14em;color:#927239;background:linear-gradient(var(--gold),var(--gold)) left center/35% 1px no-repeat,linear-gradient(var(--gold),var(--gold)) right center/35% 1px no-repeat}
  article{border-color:var(--line);padding:18px 0;align-items:baseline;gap:3px 14px}
  article:last-child{border-bottom:1px solid var(--line)}
  strong,b{font-size:clamp(16px,1.6vw,19px);font-weight:400;line-height:1.4}
  b{color:#806330;font-weight:500;letter-spacing:.015em;text-align:right}
  article p{margin:0;opacity:1;color:#746952;font-size:14px;line-height:1.55;max-width:62ch}
  footer{padding:74px 8% 52px}
  footer small{display:block;font:500 12px "Cinea Sans",sans-serif;letter-spacing:.24em;margin-bottom:20px}
  footer small:before{content:"";width:8px;height:8px;display:block;margin:0 auto 25px;transform:rotate(45deg);border:1px solid var(--gold)}
  footer a{color:#806330;font-weight:400;font-size:clamp(17px,2vw,23px);text-decoration-color:var(--gold);text-decoration-thickness:1px;text-underline-offset:7px}
  @media(max-width:480px){nav{width:calc(100% - 38px)}nav a{font-size:10px;padding:17px 12px}article{padding:15px 0}article p{font-size:13px}b{font-size:15px}header .brand{margin-bottom:20px}header p{margin-bottom:26px}}
  @keyframes vp-logo{
    0%{opacity:0;filter:blur(7px);transform:translateY(calc(50svh - var(--top) - 50%)) scale(1.18)}
    38%,48%{opacity:1;filter:blur(0);transform:translateY(calc(50svh - var(--top) - 50%)) scale(1.18)}
    100%{opacity:1;filter:blur(0);transform:translateY(0) scale(1)}
  }
  @keyframes vp-show{from{opacity:0;visibility:hidden}to{opacity:1;visibility:visible}}
  @media(prefers-reduced-motion:no-preference){
    html{scroll-behavior:smooth}
    .welcome .brand{animation:vp-logo 2.15s cubic-bezier(.42,0,.15,1) both}
    .welcome header p,.welcome nav,.welcome main,.welcome footer{animation:vp-show .72s 2.12s ease-out backwards}
  }
  @media print{body::after{display:none}nav{display:none}.welcome *{animation:none!important}}
  `
};
