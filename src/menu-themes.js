import {vanesaTheme} from './vanesa-menu.js';
// Stable identifiers are saved with each menu. Only the chosen CSS ships to guests.
export const themes=[
  ['olivo','Olivo','faf8f1 203e34 163b31 fffaf0 805624',`
    small{color:#e5c688}header{border-bottom:4px solid #d7be88}`],
  ['oro','Art Déco','121315 f1e5c9 121315 e6c990 efcb83',`
    header,footer{outline:1px solid #bca371;outline-offset:-12px;border:4px double #bca371}
    h1,h2{text-transform:uppercase;letter-spacing:.08em;text-align:center}h1{font-size:clamp(28px,6vw,52px)}
    h2{font-size:23px;color:var(--accent)}h2:after{content:"◆";display:block;font:14px serif;margin:9px}
    nav a{border:0;border-radius:0;text-transform:uppercase;letter-spacing:.12em;font-size:12px}
    article{font:19px Georgia;text-align:center;display:block;border:0}b{display:block;margin:7px}article p{margin:auto}`],
  ['costa','Costa Azul','f5fbff 103761 12559c ffffff 14569f',`
    header{background:repeating-radial-gradient(ellipse at 50% 160%,transparent 0 15px,#ffffff14 16px 18px),#12559c;border-radius:0 0 50% 50% / 0 0 12% 12%}
    h1,h2{font-style:italic}nav a{background:#deefff;border:0}
    article{background:white;border:1px solid #d3e6f4;border-radius:18px;padding:18px;margin:10px 0}
    h2:before{content:"≈";margin-right:12px;color:#3584bd}`],
  ['brasa','Brasa','211c18 fcead3 e55623 1c130e ff9456',`
    header{background:linear-gradient(115deg,#ff9947,#e55623 65%);border-bottom:10px solid #0f0d0b}
    h1,h2,strong,nav a{font:900 1em/1.05 Impact,system-ui;text-transform:uppercase}
    h1{font-size:clamp(46px,11vw,98px);letter-spacing:-.06em}h2{font-size:32px;color:var(--accent)}
    nav a{border-radius:0;border:2px solid}article{border-top:2px dashed #705343}
    b{background:#ff9456;color:#241709;padding:3px 9px;transform:rotate(-4deg);align-self:start}`],
  ['sakura','Sakura','fff8f8 432e39 f8dadd 53233a 9a3154',`
    header{background:radial-gradient(circle at 8% 12%,#f8abb690 0 54px,transparent 55px),radial-gradient(circle at 90% 82%,#fffb 0 74px,transparent 75px),#f8dadd}
    h1{font-style:italic}h2{display:flex;align-items:center;gap:12px;font-size:27px}
    h2:before{content:"✿";color:var(--accent)}h2:after{content:"";height:1px;background:#d9aeb9;flex:1}
    article{border:0;padding:14px 0 14px 15px;border-left:3px solid #ebc1c9;margin:16px 0}strong{font:21px Georgia}`],
  ['suiza','Suiza','ffffff 101010 ffffff 101010 be2014',`
    header,footer{text-align:left;padding:34px max(5%,calc(50% - 360px))}header p,footer p{margin-left:0}
    small{color:var(--accent)}h1,h2{font:800 clamp(44px,9vw,92px)/.99 Arial,sans-serif;letter-spacing:-.07em}
    h2{font-size:34px;display:flex;gap:18px;border-top:5px solid;padding-top:12px}
    h2:before{content:counter(group,decimal-leading-zero);color:var(--accent);font:700 16px Arial;letter-spacing:0}
    nav{border-block:1px solid}nav a{border:0;border-radius:0;text-decoration:underline}article{padding:10px 0}`],
  ['pizza','Trattoria','fff8df 25442d 9b2721 fffae6 9b2721',`
    header{position:relative;padding-bottom:57px}header:after,footer:before{content:"";display:block;height:22px;background:repeating-conic-gradient(#ad2d25 0 25%,#fff8df 0 50%) 0 0/22px 22px}
    header:after{position:absolute;inset:auto 0 0}footer:before{margin-bottom:26px}
    h1,h2{font-weight:bold;font-style:italic}h2{text-align:center;border-block:3px double;padding:8px;color:#9b2721}
    nav a{background:#25442d;color:white}article{border-top:0;border-bottom:2px dotted #b2a57c}strong{font:700 20px Georgia}`],
  ['neon','Neón','100e22 f3efff 201441 f7dbff 75fbd3',`
    header{background:radial-gradient(ellipse at bottom,#692499 0%,transparent 78%),#100e22}
    h1,h2{font:900 italic clamp(44px,8vw,82px)/1 system-ui;letter-spacing:-.06em;text-shadow:3px 3px #be2eff}
    h2{font-size:30px}small{color:#75fbd3}nav a{border-color:#9c65ff}
    article{border:1px solid #7344a7;background:linear-gradient(110deg,#301a50,#18132e);border-radius:8px 26px;padding:18px;margin:12px 0}
    b{font:700 17px monospace}`],
  ['tinta','Tinta','f6f3eb 242320 f6f3eb 242320 a02b23',`
    body{font-family:Georgia,serif}header{padding-bottom:22px;border-bottom:6px double}
    h1{font-weight:bold;letter-spacing:-.055em}small{border-block:1px solid;padding:7px 20px}
    nav{border-bottom:2px solid}nav a{font-style:italic;border:0;font-size:17px}
    h2{font-size:23px;text-transform:uppercase;letter-spacing:.07em;border-bottom:3px solid;padding-bottom:8px}
    article{border:0;padding:12px 0}article+article{border-top:1px dotted}strong{font-size:21px}article p{font-style:italic;font-size:17px}
    @media(min-width:700px){section{columns:2;column-rule:1px solid #aaa;column-gap:42px}h2{column-span:all}article{break-inside:avoid}}`],
  ['arena','Duna','f4e9db 57372a b7502f fff7ea 914227',`
    header{border-radius:0 0 48vw 48vw/0 0 64px 64px;padding-bottom:64px;background:linear-gradient(165deg,#983d25,#c56137)}
    h1{font-style:italic}nav{justify-content:safe center;border:0}nav a{border:0;border-radius:0;border-bottom:1px solid}
    h2{text-align:center;font-size:30px}article{background:#fcf5ec;border:0;border-radius:26px 26px 4px 4px;margin:12px 0;padding:21px}
    strong{font:21px Georgia}footer{border-radius:50% 50% 0 0/32px 32px 0 0}`],
  ['ticket','Ticket','f4f1e7 282518 f4f1e7 282518 282518',`
    body,h1,h2,small{font-family:"Courier New",monospace}header{padding-bottom:22px;border-bottom:2px dashed}
    h1{font-size:clamp(30px,7vw,56px);font-weight:bold;text-transform:uppercase}
    nav a{border:1px dashed;border-radius:0}main{max-width:530px}h2{font-size:21px;text-align:center;text-transform:uppercase}
    h2:before,h2:after{content:" *** "}article{border:0;padding:9px 0}article strong{display:flex;align-items:baseline;gap:8px}
    article strong:after{content:"";flex:1;border-bottom:2px dotted}b{color:inherit}footer{border-top:2px dashed}
    footer:after{content:"";display:block;width:145px;height:40px;margin:22px auto;background:repeating-linear-gradient(90deg,#222 0 2px,transparent 2px 6px,#222 6px 11px,transparent 11px 13px)}`],
  ['manga','Tokio','fdfcf8 25221e fdfcf8 191916 bc231b',`
    header{padding-bottom:25px}small{display:inline-block;background:#ba251f;color:#fff;padding:6px 12px}
    h1{font-weight:bold;letter-spacing:.015em}nav{background:#24221f;color:white}nav a{border:0;border-radius:0}
    h2{border-left:10px solid #bc231b;padding-left:14px;font:700 26px system-ui}
    article{grid-template-columns:30px 1fr auto;border-color:#222}article:before{content:counter(dish,decimal-leading-zero);color:var(--accent);font:13px monospace;padding-top:5px}
    article p{grid-column:2/-1}footer{background:#24221f;color:white}`],
  ['pop','Pop Burger','ffdd49 171513 ff89bb 171513 171513',`
    header{background:radial-gradient(#0002 1.5px,transparent 2px) 0 0/14px 14px,#ff89bb;border-bottom:4px solid}
    h1,h2{font:1000 clamp(44px,9vw,92px)/1 system-ui;letter-spacing:-.07em;text-transform:uppercase}
    h1{text-shadow:3px 3px white}h2{font-size:30px;transform:rotate(-2deg)}
    nav a,article{background:white;border:3px solid;box-shadow:4px 4px #171513}article{padding:18px;border-radius:16px;margin:18px 4px 0 0}
    b{background:#ff89bb;padding:3px 8px;border-radius:40px;align-self:start}`],
  ['bodega','Bodega','fbf4e9 442329 54142a fbf4e9 7a1731',`
    header{outline:1px solid #d9b786;outline-offset:-16px}h1{font-style:italic}
    nav a{border:none;border-right:1px solid #d7bec1;border-radius:0;font:17px Georgia}
    h2{font-size:28px;display:grid;grid-template-columns:auto 1fr;align-items:center;gap:15px}
    h2:before{content:counter(group,upper-roman);text-align:center;border:1px solid;border-radius:50%;min-width:45px;padding:8px;font-size:19px}
    article{border:0;padding:15px 0;border-bottom:1px solid #e6d3c4}strong{font:italic 22px Georgia}b{font:20px Georgia}`],
  ['nord','Nórdica','eef2ee 243d39 d9e6df 183c36 21594f',`
    h1,h2{font:300 clamp(38px,8vw,72px)/1.1 system-ui}h2{font-size:28px}
    nav{border:0}nav a{background:#fff;border:0}
    section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,205px),1fr));gap:10px}
    h2{grid-column:1/-1}article{display:flex;flex-direction:column;background:#fff;border:0;padding:20px;border-radius:12px}
    article p{margin:6px 0 12px}b{order:2;margin-top:auto;padding-top:12px;font-weight:500}`],
  ['oceano','Marina','102f44 f1f5ee 0a2439 fff7df 8de4e4',`
    header{border-top:9px solid #8de4e4;border-bottom:3px double #8de4e4}
    h1{text-transform:uppercase;letter-spacing:.05em;font-size:clamp(32px,6vw,65px)}
    nav a{border:0;text-transform:uppercase;font:700 13px monospace;letter-spacing:.08em}
    h2{font:italic 30px Georgia;text-align:right}h2:after{content:" ∿";color:var(--accent)}
    article{border-top:1px solid #8de4e466;grid-template-columns:auto 1fr}
    b{grid-column:1;grid-row:1;min-width:76px}strong{text-align:right}article p{text-align:right;margin-left:auto;margin-right:0}`],
  ['menta','Gelato','fff7ed 432945 9be1cb 38213c 862956',`
    header{background:repeating-linear-gradient(90deg,#a8e7d3 0 34px,#c3f1e2 34px 68px);border-bottom:7px solid #ffadc4}
    h1,h2{font:bold italic clamp(40px,9vw,74px)/1 Georgia;text-shadow:2px 2px white}
    h2{font-size:31px;color:#862956}nav a{background:#ffd8e6;border:none}
    article{border:none;border-bottom:3px dotted #e8bbc9;padding:16px 4px}
    article strong:before{content:"●";color:#2e947b;margin-right:10px}article:nth-child(odd) strong:before{color:#d9588e}
    b{background:#ffdde7;border-radius:100px;padding:3px 10px;align-self:start}`],
  ['luna','Luna','19191e eeeef7 19191e eeeef7 debffc',`
    header{background:radial-gradient(ellipse at top,#504667,transparent 73%),#19191e}
    small{letter-spacing:.55em}h1,h2{font:200 clamp(38px,8vw,80px)/1.1 system-ui}
    h2{font-size:28px;text-align:center}h2:before{content:"☾";display:block;color:#debffc}
    nav a{border:0;background:#ffffff0d}article{display:flex;flex-direction:column;align-items:center;border:0;text-align:center;padding:22px}
    article+article:before{content:"✧";margin:-20px 0 20px;color:#bba5ce}strong{font-size:19px;font-weight:500}b{order:2;margin-top:8px}`],
  ['mercado','Mercado','fffaec 213126 194d33 fffbed 194d33',`
    header{border-top:14px solid #faa924}h1,h2{font:900 clamp(42px,8vw,80px)/1.05 Georgia}
    nav{background:#ffb435;border:none}nav a{border:none;border-radius:0;font-weight:700}
    h2{font-size:26px;background:#194d33;color:white;padding:13px 15px}
    article{padding:13px 15px;border:0}article:nth-child(odd){background:#f4ead2}
    b{border-bottom:3px solid #faad30;align-self:start}`],
  ['studio','Studio','0e100f f2f4ee ddff9a 111510 ddff9a',`
    header{background:linear-gradient(135deg,#ddff9a 75%,#c4eb6b 75%);text-align:left;padding:44px max(5%,calc(50% - 360px))}
    header p{margin-left:0}h1,h2{font:800 clamp(44px,9vw,88px)/.98 system-ui;letter-spacing:-.065em}
    h2{font-size:33px}h2:after{content:" / " counter(group,decimal-leading-zero);font:14px monospace;letter-spacing:0;color:#ddff9a}
    nav a{border-color:#ffffff45}article{background:#1b201d;margin:9px 0;padding:19px;border:0;border-radius:2px 20px 20px 2px;border-left:3px solid #ddff9a}
    b{font:700 17px monospace}`]
].map(([id,name,palette,css])=>({id,name,colors:palette.split(' ').map(hex=>'#'+hex),css}));

export const themesFor=slug=>slug==='vanesa-palenzuela'?[vanesaTheme,...themes]:themes;
export const getTheme=id=>id===vanesaTheme.id?vanesaTheme:themes.find(t=>t.id===id)||themes[0];
