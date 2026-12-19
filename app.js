/* Dahiya Tour and Travel — shared script for every page */
{
document.documentElement.classList.add('html-js');
const B=document.body.dataset.base||'', PAGE=document.body.dataset.page||'';
const OWNER='919999999999', OWNER_TXT='99999 99999', BRAND='Dahiya Tour & Travel';
/* SMS gateway: put your own backend URL here (e.g. a small server using MSG91 / Fast2SMS).
   The page POSTs {to, message, owner, ownerMessage}; your server sends the SMS. Never put an SMS API key in this file. */
const SMS_ENDPOINT='';
/* RATE LIST — fixed package rates: f.s = Swift Dzire, f.e = Ertiga, f.c = Innova Crysta (0 = "On call").
   Edit rates here AND in the matching .html pages. */
const D={"cars": [{"id": "swift-dzire", "n": "Swift Dzire", "short": "Dzire", "cat": "Sedan", "pax": 4, "seat": "4+1", "bags": 2, "km": 0, "k": "s", "tag": "Best price", "from": 2500, "h12": 3500}, {"id": "ertiga", "n": "Maruti Ertiga", "short": "Ertiga", "cat": "MUV", "pax": 6, "seat": "6+1", "bags": 3, "km": 0, "k": "e", "tag": "Family pick", "from": 3000, "h12": 4000}, {"id": "innova-crysta", "n": "Toyota Innova Crysta", "short": "Crysta", "cat": "MUV", "pax": 7, "seat": "6/7+1", "bags": 4, "km": 0, "k": "c", "tag": "Premium", "from": 3500, "h12": 0}], "routes": [{"id": "local-8", "fr": "Jaipur", "to": "Local rental · 8 hours", "name": "Local rental · 8 hours", "line": "8 hour rental · fixed rate", "km": 0, "ph": "jaipur", "f": {"s": 2500, "e": 3000, "c": 3500}}, {"id": "local-12", "fr": "Jaipur", "to": "Local rental · 12 hours", "name": "Local rental · 12 hours", "line": "12 hour rental · fixed rate", "km": 0, "ph": "jaipur", "f": {"s": 3500, "e": 4000, "c": 0}}, {"id": "khatu-shyam", "fr": "Jaipur", "to": "Jaipur → Khatu Shyam Ji", "name": "Jaipur → Khatu Shyam Ji", "line": "Darshan package · fixed rate", "km": 0, "ph": "khatu-shyam", "f": {"s": 3000, "e": 3500, "c": 0}}, {"id": "khatu-salasar-jeen", "fr": "Jaipur", "to": "Khatu Shyam Ji + Salasar + Jeen Mata", "name": "Jaipur → Khatu Shyam + Salasar + Jeen Mata", "line": "3-temple yatra · fixed rate", "km": 0, "ph": "salasar", "f": {"s": 6000, "e": 7000, "c": 0}}], "svg": {"swift-dzire": "<svg class=\"\" viewBox=\"0 0 424 174\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sedan cab\"><ellipse cx=\"212\" cy=\"160\" rx=\"190\" ry=\"7\" fill=\"#000\" opacity=\".16\"/><path d=\"M20,122 C18,110 22,100 36,96 L92,88 C112,72 132,56 156,52 L246,52 C270,54 290,70 306,86 L382,94 C396,96 402,106 402,118 L402,126 C402,132 398,136 392,136 L28,136 C22,136 20,132 20,128 Z\" fill=\"#fff\"/><path d=\"M24,108 H402 V117 H22 Z\" fill=\"#fd6603\"/><path d=\"M24,117 H402 V120 H22 Z\" fill=\"#000\"/><path d=\"M108,88 C124,74 140,62 158,60 L196,60 L196,88 Z\" fill=\"#26323b\"/><path d=\"M204,60 L244,60 C262,62 278,74 292,88 L204,88 Z\" fill=\"#26323b\"/><path d=\"M204,60 L244,60 C262,62 278,74 292,88 L204,88 Z\" fill=\"#fff\" opacity=\".14\" transform=\"translate(6 0) scale(.96 1)\"/><path d=\"M200,88 L200,132\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><path d=\"M110,90 L110,130\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><path d=\"M294,90 L294,130\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><rect x=\"120\" y=\"98\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#000\" opacity=\".6\"/><rect x=\"80\" y=\"98\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#000\" opacity=\".6\"/><path d=\"M384,99 L400,103 L401,110 L382,107 Z\" fill=\"#ffb98a\" stroke=\"#000\" stroke-width=\"2\"/><path d=\"M22,101 L36,98 L36,107 L21,109 Z\" fill=\"#E0251B\" stroke=\"#000\" stroke-width=\"2\"/><path d=\"M20,122 C18,110 22,100 36,96 L92,88 C112,72 132,56 156,52 L246,52 C270,54 290,70 306,86 L382,94 C396,96 402,106 402,118 L402,126 C402,132 398,136 392,136 L28,136 C22,136 20,132 20,128 Z\" fill=\"none\" stroke=\"#000\" stroke-width=\"4\" stroke-linejoin=\"round\"/><g transform=\"translate(182 36)\"><rect width=\"48\" height=\"16\" rx=\"4\" fill=\"#fd6603\" stroke=\"#000\" stroke-width=\"3\"/><text x=\"24\" y=\"12.5\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"10.5\" fill=\"#000\">TAXI</text></g><path d=\"M69,136 A31,31 0 0 1 131,136 Z\" fill=\"#000\"/><circle cx=\"100\" cy=\"136\" r=\"24\" fill=\"#1b1b1b\"/><circle cx=\"100\" cy=\"136\" r=\"13.2\" fill=\"#d9d9d9\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"136\" r=\"4.3\" fill=\"#555\"/><path d=\"M291,136 A31,31 0 0 1 353,136 Z\" fill=\"#000\"/><circle cx=\"322\" cy=\"136\" r=\"24\" fill=\"#1b1b1b\"/><circle cx=\"322\" cy=\"136\" r=\"13.2\" fill=\"#d9d9d9\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"322\" cy=\"136\" r=\"4.3\" fill=\"#555\"/></svg>", "ertiga": "<svg class=\"\" viewBox=\"0 0 424 174\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Ertiga cab\"><ellipse cx=\"212\" cy=\"160\" rx=\"190\" ry=\"7\" fill=\"#000\" opacity=\".16\"/><path d=\"M20,124 C18,108 20,96 30,74 L40,58 C46,50 54,48 66,48 L250,48 C270,50 290,66 308,86 L382,94 C396,96 402,106 402,118 L402,126 C402,132 398,136 392,136 L28,136 C22,136 20,132 20,128 Z\" fill=\"#fff\"/><path d=\"M24,108 H402 V117 H22 Z\" fill=\"#fd6603\"/><path d=\"M24,117 H402 V120 H22 Z\" fill=\"#000\"/><path d=\"M44,88 L52,64 C56,58 60,56 68,56 L120,56 L120,88 Z\" fill=\"#26323b\"/><path d=\"M128,56 L196,56 L196,88 L128,88 Z\" fill=\"#26323b\"/><path d=\"M204,56 L248,56 C266,58 280,72 294,88 L204,88 Z\" fill=\"#26323b\"/><path d=\"M204,56 L248,56 C266,58 280,72 294,88 L204,88 Z\" fill=\"#fff\" opacity=\".14\" transform=\"translate(6 0) scale(.96 1)\"/><path d=\"M124,88 L124,132\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><path d=\"M200,88 L200,132\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><path d=\"M296,90 L296,130\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><rect x=\"210\" y=\"98\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#000\" opacity=\".6\"/><rect x=\"170\" y=\"98\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#000\" opacity=\".6\"/><path d=\"M384,99 L400,103 L401,110 L382,107 Z\" fill=\"#ffb98a\" stroke=\"#000\" stroke-width=\"2\"/><path d=\"M22,92 L32,90 L30,106 L21,108 Z\" fill=\"#E0251B\" stroke=\"#000\" stroke-width=\"2\"/><path d=\"M20,124 C18,108 20,96 30,74 L40,58 C46,50 54,48 66,48 L250,48 C270,50 290,66 308,86 L382,94 C396,96 402,106 402,118 L402,126 C402,132 398,136 392,136 L28,136 C22,136 20,132 20,128 Z\" fill=\"none\" stroke=\"#000\" stroke-width=\"4\" stroke-linejoin=\"round\"/><g transform=\"translate(150 32)\"><rect width=\"48\" height=\"16\" rx=\"4\" fill=\"#fd6603\" stroke=\"#000\" stroke-width=\"3\"/><text x=\"24\" y=\"12.5\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"10.5\" fill=\"#000\">TAXI</text></g><path d=\"M65,136 A31,31 0 0 1 127,136 Z\" fill=\"#000\"/><circle cx=\"96\" cy=\"136\" r=\"24\" fill=\"#1b1b1b\"/><circle cx=\"96\" cy=\"136\" r=\"13.2\" fill=\"#d9d9d9\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"96\" cy=\"136\" r=\"4.3\" fill=\"#555\"/><path d=\"M293,136 A31,31 0 0 1 355,136 Z\" fill=\"#000\"/><circle cx=\"324\" cy=\"136\" r=\"24\" fill=\"#1b1b1b\"/><circle cx=\"324\" cy=\"136\" r=\"13.2\" fill=\"#d9d9d9\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"324\" cy=\"136\" r=\"4.3\" fill=\"#555\"/></svg>", "innova-crysta": "<svg class=\"\" viewBox=\"0 0 424 174\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Innova Crysta cab\"><ellipse cx=\"212\" cy=\"162\" rx=\"190\" ry=\"7\" fill=\"#000\" opacity=\".16\"/><path d=\"M18,124 C16,106 18,92 28,70 L38,52 C44,44 52,40 66,40 L252,40 C274,42 294,62 312,84 L386,92 C400,95 406,106 406,120 L406,128 C406,134 402,138 396,138 L26,138 C20,138 18,134 18,130 Z\" fill=\"#fff\"/><path d=\"M24,110 H402 V119 H22 Z\" fill=\"#fd6603\"/><path d=\"M24,119 H402 V122 H22 Z\" fill=\"#000\"/><path d=\"M42,86 L50,60 C54,52 60,49 68,49 L124,49 L124,86 Z\" fill=\"#26323b\"/><path d=\"M132,49 L200,49 L200,86 L132,86 Z\" fill=\"#26323b\"/><path d=\"M208,49 L250,49 C270,51 286,68 298,86 L208,86 Z\" fill=\"#26323b\"/><path d=\"M208,49 L250,49 C270,51 286,68 298,86 L208,86 Z\" fill=\"#fff\" opacity=\".14\" transform=\"translate(6 0) scale(.96 1)\"/><path d=\"M128,86 L128,134\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><path d=\"M204,86 L204,134\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><path d=\"M300,88 L300,132\" stroke=\"#000\" stroke-width=\"2\" opacity=\".55\"/><rect x=\"214\" y=\"100\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#000\" opacity=\".6\"/><rect x=\"174\" y=\"100\" width=\"16\" height=\"4\" rx=\"2\" fill=\"#000\" opacity=\".6\"/><path d=\"M386,97 L404,102 L405,111 L384,108 Z\" fill=\"#ffb98a\" stroke=\"#000\" stroke-width=\"2\"/><path d=\"M20,90 L31,88 L29,108 L19,110 Z\" fill=\"#E0251B\" stroke=\"#000\" stroke-width=\"2\"/><path d=\"M18,124 C16,106 18,92 28,70 L38,52 C44,44 52,40 66,40 L252,40 C274,42 294,62 312,84 L386,92 C400,95 406,106 406,120 L406,128 C406,134 402,138 396,138 L26,138 C20,138 18,134 18,130 Z\" fill=\"none\" stroke=\"#000\" stroke-width=\"4\" stroke-linejoin=\"round\"/><g transform=\"translate(150 24)\"><rect width=\"48\" height=\"16\" rx=\"4\" fill=\"#fd6603\" stroke=\"#000\" stroke-width=\"3\"/><text x=\"24\" y=\"12.5\" text-anchor=\"middle\" font-family=\"Arial,sans-serif\" font-weight=\"900\" font-size=\"10.5\" fill=\"#000\">TAXI</text></g><path d=\"M65,138 A33,33 0 0 1 131,138 Z\" fill=\"#000\"/><circle cx=\"98\" cy=\"138\" r=\"26\" fill=\"#1b1b1b\"/><circle cx=\"98\" cy=\"138\" r=\"14.3\" fill=\"#d9d9d9\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"98\" cy=\"138\" r=\"4.7\" fill=\"#555\"/><path d=\"M293,138 A33,33 0 0 1 359,138 Z\" fill=\"#000\"/><circle cx=\"326\" cy=\"138\" r=\"26\" fill=\"#1b1b1b\"/><circle cx=\"326\" cy=\"138\" r=\"14.3\" fill=\"#d9d9d9\" stroke=\"#000\" stroke-width=\"2\"/><circle cx=\"326\" cy=\"138\" r=\"4.7\" fill=\"#555\"/></svg>"}};
const CARS=D.cars, ROUTES=D.routes, SVG=D.svg;
const CATS=['All','Sedan','MUV'];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>n?'₹'+Number(n).toLocaleString('en-IN'):'On call';
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const byId=id=>CARS.find(c=>c.id===id);
/* package value: "local-8", "khatu-shyam" … */
function routeOf(v){const r=ROUTES.find(x=>x.id===String(v||'').split(':')[0]);return r?{v:r.id,r,f:r.f,km:0,ph:r.ph,name:r.name}:null}
const routeVal=h=>routeOf(h)?routeOf(h).v:null;

/* ---------- photos ----------
   Real photos from Wikimedia Commons — every one is under a free licence (CC BY / CC BY-SA / CC0)
   and is credited on credits.html. They load straight from upload.wikimedia.org in the size the box needs.
   YOUR OWN PHOTOS: put a file in images/ and add  src:'images/sedan-1.jpg'  to that entry (or replace it) —
   your file is then used instead. If a photo can't load (e.g. offline), a drawing is shown instead. */
const PH={
 place:{
   jaipur:{f:'East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg',p:'4/41',w:3345,t:'Hawa Mahal, Jaipur',a:'Chainwit.',l:'CC BY-SA 4.0',pos:'50% 35%'},
   'khatu-shyam':{f:'Khatu_Shyam_Ji_-_panoramio.jpg',p:'9/9d',w:2048,t:'Khatu Shyam Ji Temple',a:'Indrapal Jangid',l:'CC BY-SA 3.0',pos:'50% 45%'}
  },
 car:{
  sedan:[
   {f:'Maruti_Suzuki_Dzire_VXi_VVT.JPG',p:'1/1c',w:3870,t:'Maruti Suzuki Dzire (sedan)',a:'Biswarup Ganguly',l:'CC BY 3.0',pos:'50% 55%'},
   {f:'Maruti_Suzuki_Dzire_VXi_VVT_(front).JPG',p:'0/0a',w:3665,t:'Maruti Suzuki Dzire — front',a:'Biswarup Ganguly',l:'CC BY 3.0'},
   {f:'Maruti_Suzuki_Dzire_VXi_VVT_(rear).JPG',p:'9/9c',w:3770,t:'Maruti Suzuki Dzire — rear',a:'Biswarup Ganguly',l:'CC BY 3.0'},
   {f:'Suzuki_Dzire_II_1.2_GLX_Hybrid_Arctic_White_Pearl.jpg',p:'e/e7',w:3912,t:'New Suzuki Dzire (white)',a:'Ethan Llamas',l:'CC BY-SA 4.0'}],
  ertiga:[
   {f:'Suzuki_Ertiga_NC_FL_1.5_GLX_Hybrid_Snow_White_Pearl.jpg',p:'f/f9',w:4818,t:'Maruti Suzuki Ertiga (white)',a:'Ethan Llamas',l:'CC BY-SA 4.0',pos:'40% 60%'}],
  'innova-crysta':[
   {f:'Toyota_Innova_Crysta_2.4_Z_front_right.jpg',p:'8/87',w:2623,t:'Toyota Innova Crysta (white)',a:'Premnath Kudva',l:'CC BY-SA 4.0',pos:'55% 60%'},
   {f:'Toyota_Innova_Crysta_2.4_Z_side.jpg',p:'8/87',w:4208,t:'Toyota Innova Crysta — side',a:'Premnath Kudva',l:'CC BY-SA 4.0'},
   {f:'Toyota_Innova_Crysta_2.4_Z_rear_left.jpg',p:'0/0a',w:4208,t:'Toyota Innova Crysta — rear',a:'Premnath Kudva',l:'CC BY-SA 4.0'},
   {f:'Toyota_Innova_Crysta.jpg',p:'6/68',w:4608,t:'Toyota Innova Crysta on the road',a:'Abhishekptlbbk',l:'CC BY-SA 4.0'}]
 }
};
const SIZES=[330,500,960,1280];
/* image address in the size the box needs (never bigger than the original file) */
function imgUrl(x,want){if(x.src)return B+x.src;let w=SIZES.find(s=>s>=want)||1280;while(w>=x.w&&SIZES.indexOf(w)>0)w=SIZES[SIZES.indexOf(w)-1];
 const n=encodeURIComponent(x.f);return `https://upload.wikimedia.org/wikipedia/commons/thumb/${x.p}/${n}/${w}px-${n}`}
const fileLink=x=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(x.f);
function photoOf(k){const [t,id]=k.split(':');if(t==='car'){const l=PH.car[id];return l&&l[0]}return PH.place[id]}
/* fallback picture for a place (shown if the photo cannot load): a highway milestone */
const HI={jaipur:'जयपुर','khatu-shyam':'खाटू श्याम',salasar:'सालासर'};
const EN={jaipur:'JAIPUR','khatu-shyam':'KHATU',salasar:'SALASAR'};
function scene(id){const r=ROUTES.find(x=>x.ph===id),km=r&&r.km?r.km:'';return `<svg class="scene" viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fd6603"/><stop offset="1" stop-color="#bfc9e0"/></linearGradient></defs><rect width="600" height="360" fill="url(#skyG)"/><circle cx="470" cy="96" r="44" fill="#e3e8f2" opacity=".9"/><path d="M0 232 Q80 182 160 216 T320 206 T480 200 T600 212 V262 H0Z" fill="#e95c00" opacity=".55"/><path d="M0 252 Q120 216 240 246 T480 236 T600 242 V282 H0Z" fill="#b84900" opacity=".45"/><rect y="258" width="600" height="102" fill="#122667"/><path d="M255 258 H345 L600 360 H0Z" fill="#2b2b2b"/><path d="M300 262 V360" stroke="#fff" stroke-width="5" stroke-dasharray="16 14"/><g transform="translate(420 150)"><path d="M0 132 V62 A52 52 0 0 1 104 62 V132 Z" fill="#fff" stroke="#111" stroke-width="4"/><path d="M0 62 A52 52 0 0 1 104 62 Z" fill="#fd6603" stroke="#111" stroke-width="4"/><text x="52" y="50" text-anchor="middle" font-family="Mukta,Arial,sans-serif" font-weight="700" font-size="17" fill="#111">${HI[id]||''}</text><text x="52" y="90" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="13" fill="#111">${EN[id]||''}</text><text x="52" y="120" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="22" fill="#111">${km}</text></g></svg>`}
const ph=(k,label,cls)=>`<div class="pimg ${cls||''}" data-photo="${k}" data-alt="${esc(label)}"><span>${esc(label)}</span></div>`;
function fallback(el){const [t,id]=el.dataset.photo.split(':');if(t==='place'){el.classList.add('has','scn');el.insertAdjacentHTML('beforeend',scene(id))}else if(SVG[id]){el.classList.add('has','cabd');el.insertAdjacentHTML('beforeend',SVG[id])}}
let firstImg=true;
function fill(root){(root||document).querySelectorAll('[data-photo]:not([data-f])').forEach(el=>{el.dataset.f=1;
 const x=photoOf(el.dataset.photo);if(!x){fallback(el);return}
 const box=el.getBoundingClientRect().width||el.parentElement.getBoundingClientRect().width||500;
 const im=new Image();im.alt=el.dataset.alt||x.t;im.decoding='async';
 const top=el.closest('.slide')&&firstImg;if(top){firstImg=false;im.fetchPriority='high'}else im.loading='lazy';
 if(x.pos)im.style.objectPosition=x.pos;
 im.onload=()=>{el.classList.add('has');im.classList.add('on')};
 im.onerror=()=>{im.remove();if(!el.classList.contains('scn')&&!el.classList.contains('cabd'))fallback(el)};
 im.src=imgUrl(x,Math.min(1280,box*Math.min(2,devicePixelRatio||1)));el.appendChild(im)})}
/* cab gallery: every photo listed for that cab */
function carPhotos(c){return (PH.car[c.id]||[]).map(x=>({s:imgUrl(x,1280),th:imgUrl(x,330),t:x.t,pos:x.pos}))}
function lightbox(list,start,alt){
 let lb=$('#lb');
 if(!lb){document.body.insertAdjacentHTML('beforeend',`<div id="lb" class="lb" role="dialog" aria-modal="true" aria-label="Cab photos"><button class="lbx" aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button><button class="lbp" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><div class="lbs"></div><button class="lbn" aria-label="Next photo"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button><div class="lbc"></div></div>`);lb=$('#lb');
  const s=lb.querySelector('.lbs'),upd=()=>{const i=Math.round(s.scrollLeft/s.clientWidth);lb.querySelector('.lbc').textContent=`${i+1} / ${s.children.length}`};
  const close=()=>{lb.classList.remove('on');document.body.style.overflow=''};
  s.addEventListener('scroll',upd,{passive:true});lb._upd=upd;
  lb.querySelector('.lbx').addEventListener('click',close);
  lb.querySelector('.lbp').addEventListener('click',()=>s.scrollBy({left:-s.clientWidth,behavior:'smooth'}));
  lb.querySelector('.lbn').addEventListener('click',()=>s.scrollBy({left:s.clientWidth,behavior:'smooth'}));
  lb.addEventListener('click',e=>{if(e.target.classList.contains('lbslide'))close()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')s.scrollBy({left:-s.clientWidth,behavior:'smooth'});if(e.key==='ArrowRight')s.scrollBy({left:s.clientWidth,behavior:'smooth'})});
 }
 const s=lb.querySelector('.lbs');s.innerHTML=list.map((p,i)=>`<div class="lbslide"><img src="${p.s}" alt="${esc(alt)} photo ${i+1}"></div>`).join('');
 lb.classList.toggle('one',list.length<2);lb.classList.add('on');document.body.style.overflow='hidden';
 requestAnimationFrame(()=>{s.scrollLeft=s.clientWidth*start;lb._upd();lb.querySelector('.lbx').focus()});
}

/* ---------- splash: logo when the website opens (once per visit) ---------- */
(()=>{const sp=$('#splash');if(!sp)return;if(document.documentElement.classList.contains('nosplash')){sp.remove();return}
 const t0=performance.now();const hide=()=>setTimeout(()=>{sp.classList.add('out');try{sessionStorage.setItem('dh_splash','1')}catch(e){}setTimeout(()=>sp.remove(),600)},Math.max(0,1200-(performance.now()-t0)));
 if(document.readyState==='complete')hide();else addEventListener('load',hide);setTimeout(hide,3500)})();

/* ---------- helpers ---------- */
const pad=n=>String(n).padStart(2,'0');
const dLocal=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dtLocal=d=>`${dLocal(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const fmt=d=>d.toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
const dd=s=>s?new Date(s+'T00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'';
let wish=store.get('dh_wish',[]), bookings=store.get('dh_bookings',[]);
function toast(t){const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)}
function badge(){const n=wish.length+bookings.length;$$('.wCount').forEach(e=>{e.textContent=n;e.classList.toggle('on',n>0)})}
const I={seat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3"/></svg>',snow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M9 4l3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3"/></svg>',heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5L20 7"/></svg>'};
const url=c=>`${B}cars/${c.id}.html`;
const WA_ICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5l-.8-.3zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2z"/></svg>';
/* package quote: {route} */
function quote(c,o){const x=routeOf(o&&o.route);return x?{name:x.name,line:x.r.line,total:x.f[c.k],extra:''}:{name:'Package',line:'',total:c.from,extra:''}}
/* one-tap WhatsApp booking message for a cab (customer → owner) */
function waCar(c,o){o=o||{};const L=[`🚗 *Car Booking — ${BRAND}*`,``,`Hello! I want to book a car:`,``,`🚘 Car: ${c.n} (${c.seat} seater)`];
  if(o.route){const q=quote(c,o);L.push(`🛣️ Package: ${q.name}`,`💰 Rate: ${inr(q.total)}`)}
  else L.push(`💰 8 hour rental from ${inr(c.from)}`);
  L.push(o.date?`📅 Date: ${o.date}`:`📅 Date: please share availability`,``,`Please confirm. Thank you!`);return `https://wa.me/${OWNER}?text=${encodeURIComponent(L.join('\n'))}`}
function card(c){return `<article class="card rv">
 <div class="ph"><a href="${url(c)}" class="pl" aria-label="${c.n} details">${ph('car:'+c.id,c.n)}</a>
 <span class="tag">${c.tag}</span><span class="seatb">${I.seat}${c.seat} Seater</span>
 <button class="heart ${wish.includes(c.id)?'on':''}" data-w="${c.id}" aria-label="Save ${c.n}">${I.heart}</button></div>
 <div class="cb"><div><h3><a href="${url(c)}">${c.n}</a></h3><div class="cat">${c.seat} Seater · ${c.cat} · AC · with driver</div></div>
 <div class="specs"><span>${I.seat}${c.pax} passengers</span><span>${I.bag}${c.bags} bags</span><span>${I.snow}AC</span></div>
 <div class="pr"><b>${inr(c.from)}</b><small>8 hr rental from</small></div><div class="p12">12 hr: <b>${inr(c.h12)}</b></div>
 <div class="acts"><a class="btn bl" href="${url(c)}">Details</a><a class="btn bo" href="${B}booking.html#${c.id}">Book now</a><a class="btn bg wab" href="${waCar(c)}" aria-label="Book ${c.n} on WhatsApp" title="Book on WhatsApp">${WA_ICON}</a></div></div></article>`}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
function reveal(){$$('.rv:not(.in)').forEach(el=>io.observe(el))}

/* ---------- shared UI ---------- */
document.addEventListener('click',e=>{
 const w=e.target.closest('[data-w]');if(w){e.preventDefault();const id=w.dataset.w;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];store.set('dh_wish',wish);$$(`[data-w="${id}"]`).forEach(b=>b.classList.toggle('on',wish.includes(id)));toast(wish.includes(id)?'Saved to your list ♥':'Removed from saved');badge();if(PAGE==='saved')savedPage()}
 if(e.target.closest('[data-menu]')){openDrawer(true);return}
 if(e.target.closest('[data-close]')||e.target.closest('#drawer aside a[href]:not([data-install])'))openDrawer(false);
});
function openDrawer(on){const d=$('#drawer');if(!d)return;d.classList.toggle('on',on);document.body.style.overflow=on?'hidden':'';
 $$('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',on?'true':'false'));
 if(on){const x=d.querySelector('aside [data-close]');if(x)setTimeout(()=>x.focus(),50)}}
$$('[data-menu]').forEach(b=>{b.setAttribute('aria-controls','drawer');b.setAttribute('aria-expanded','false')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#drawer.on'))openDrawer(false)});
/* side-scrolling rows (routes, reviews): arrow buttons on bigger screens */
$$('.drow,.rscroll').forEach(sc=>{const w=document.createElement('div');w.className='scw';sc.parentNode.insertBefore(w,sc);w.appendChild(sc);
 w.insertAdjacentHTML('beforeend',`<button class="scb l" type="button" aria-label="Scroll left"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><button class="scb r" type="button" aria-label="Scroll right"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>`);
 const l=w.querySelector('.scb.l'),r=w.querySelector('.scb.r'),step=()=>Math.max(260,sc.clientWidth*.8);
 const upd=()=>{l.disabled=sc.scrollLeft<8;r.disabled=sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-8;w.classList.toggle('noscroll',sc.scrollWidth<=sc.clientWidth+8)};
 l.onclick=()=>sc.scrollBy({left:-step(),behavior:'smooth'});r.onclick=()=>sc.scrollBy({left:step(),behavior:'smooth'});
 sc.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()});
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
const mqIn=$('#mqIn');if(mqIn){const m=['Local rental · 8 & 12 hours','Jaipur → Khatu Shyam Ji','Khatu Shyam · Salasar · Jeen Mata','Clean AC cars with driver','Swift Dzire · Ertiga · Innova Crysta','Polite, on-time drivers','Easy booking on WhatsApp'];mqIn.innerHTML=[...m,...m].map(t=>`<span>${t}</span>`).join('')}
$$('[data-cars]').forEach(el=>{el.innerHTML=el.dataset.cars.split(',').map(id=>byId(id)).filter(Boolean).map(card).join('')});
badge();

/* ---------- auto slider ---------- */
$$('.slider').forEach(sl=>{
 const tr=sl.querySelector('.slides'),n=tr.children.length,dots=sl.querySelector('.sdots');let i=0,hold=false;
 dots.innerHTML=Array.from({length:n},(_,j)=>`<button aria-label="Slide ${j+1}" class="${j?'':'on'}" data-s="${j}"></button>`).join('');
 const go=j=>{i=(j+n)%n;tr.scrollTo({left:tr.clientWidth*i,behavior:'smooth'})};
 const syncS=()=>{i=Math.round(tr.scrollLeft/tr.clientWidth);dots.querySelectorAll('button').forEach((d,j)=>d.classList.toggle('on',j===i));[...tr.children].forEach((s,j)=>s.classList.toggle('cur',j===i))};
 tr.addEventListener('scroll',syncS,{passive:true});syncS();
 dots.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(+b.dataset.s)});
 sl.querySelector('.sprev').addEventListener('click',()=>go(i-1));sl.querySelector('.snext').addEventListener('click',()=>go(i+1));
 sl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
 ['mouseenter','touchstart','focusin'].forEach(ev=>sl.addEventListener(ev,()=>hold=true,{passive:true}));
 ['mouseleave','touchend','focusout'].forEach(ev=>sl.addEventListener(ev,()=>{setTimeout(()=>hold=false,2500)},{passive:true}));
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!hold&&!document.hidden)go(i+1)},4500);
});

/* ---------- home ---------- */
if(PAGE==='home'){
  const words=['Local rental, 8 or 12 hours.','Jaipur → Khatu Shyam Ji from ₹3,000.','Khatu Shyam · Salasar · Jeen Mata.','Swift Dzire · Ertiga · Innova Crysta.'];
  let wi=0,ci=0,del=false;const t=$('#typed');
  (function type(){const w=words[wi];ci+=del?-1:1;t.textContent=w.slice(0,ci);let d=del?35:70;if(!del&&ci===w.length){del=true;d=1700}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(type,d)})();
  const now=new Date();$('#fDate').value=dLocal(now);$('#fDate').min=dLocal(now);
  const fq=()=>{const c=byId($('#fCab').value),q=quote(c,{route:$('#fRoute').value});$('#fAmt').textContent=inr(q.total);$('#fNote').textContent=q.name};
  ['fRoute','fCab'].forEach(i=>$('#'+i).addEventListener('change',fq));fq();
  $('#finder').addEventListener('submit',e=>{e.preventDefault();store.set('dh_pre',{trip:'one',route:$('#fRoute').value,date:$('#fDate').value,car:$('#fCab').value});location.href=`booking.html#${$('#fCab').value}`});
}

/* ---------- cabs list ---------- */
if(PAGE==='cars'&&$('#grid')){
 let cat='All',q='',sort='pop',seat=0,lim=12;
 const fromHash=()=>{const h=location.hash.slice(1).toLowerCase();cat=CATS.find(c=>slug(c)===h)||'All'};
 const chips=()=>{$('#chips').innerHTML=CATS.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c==='All'?'All cabs':c}</button>`).join('')};
 const render=()=>{let L=CARS.filter(c=>(cat==='All'||c.cat===cat)&&(c.n+' '+c.cat+' '+c.short).toLowerCase().includes(q)&&c.pax>=seat);
  if(sort==='lo')L.sort((a,b)=>a.from-b.from);if(sort==='hi')L.sort((a,b)=>b.from-a.from);if(sort==='seat')L.sort((a,b)=>b.pax-a.pax);
  $('#count').textContent=`${L.length} cab${L.length===1?'':'s'} available`;
  $('#grid').innerHTML=L.length?L.slice(0,lim).map(card).join(''):`<div class="empty">No cabs match your filters. <button class="btn bl" id="reset" style="margin-top:12px">Clear filters</button></div>`;
  $('#more').hidden=L.length<=lim;fill();reveal()};
 const re=()=>{lim=12;render()};
 fromHash();chips();render();
 window.addEventListener('hashchange',()=>{fromHash();chips();re()});
 $('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;chips();re()});
 $('#q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();re()});
 $('#sort').addEventListener('change',e=>{sort=e.target.value;re()});
 $('#seat').addEventListener('change',e=>{seat=+e.target.value;re()});
 $('#more').addEventListener('click',()=>{lim+=12;render()});
 document.addEventListener('click',e=>{if(e.target.closest('#reset')){cat='All';q='';seat=0;$('#q').value='';$('#seat').value='0';chips();re()}});
}

/* ---------- cab detail ---------- */
if(PAGE==='car'){
 const c=byId(document.body.dataset.car),gal=$('#gal');
 gal.innerHTML=`<div>${ph('car:'+c.id,c.n)}</div>`;
 let cur=[];
 const draw=list=>{cur=list;gal.innerHTML=list.map((p,i)=>`<div class="pimg has zoomable" data-i="${i}"><img class="on" src="${p.s}" alt="${esc(p.t||c.n)}" ${i?'loading="lazy"':'fetchpriority="high"'} decoding="async"${p.pos?` style="object-position:${p.pos}"`:''}></div>`).join('');
  gal.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>{const d=im.parentElement;im.remove();d.classList.remove('zoomable');if(SVG[c.id]){d.classList.add('cabd');d.insertAdjacentHTML('beforeend',SVG[c.id])}}));
  $('#galDots').innerHTML=list.length>1?list.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''):'';
  $('#thumbs').style.gridTemplateColumns=`repeat(${Math.max(list.length,3)},1fr)`;
  $('#thumbs').innerHTML=list.length>1?list.map((p,i)=>`<button class="${i?'':'on'}" data-t="${i}" aria-label="Show photo ${i+1}"><img src="${p.th}" alt="" loading="lazy"></button>`).join(''):'';
  $('#gcount').textContent=`1 / ${list.length}`;$('#gcount').hidden=list.length<2;$('#prev').hidden=$('#next').hidden=list.length<2;gal.scrollLeft=0};
 const plist=carPhotos(c);
 if(plist.length)draw(plist);else{const h=$('.ghint');if(h)h.remove();$('#prev').hidden=$('#next').hidden=true;fill(gal)}
 gal.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d&&cur.length)lightbox(cur,+d.dataset.i,c.n)});
 const sync=()=>{const i=Math.round(gal.scrollLeft/gal.clientWidth);$$('#thumbs button').forEach((b,j)=>b.classList.toggle('on',j===i));$$('#galDots i').forEach((b,j)=>b.classList.toggle('on',j===i));if(cur.length)$('#gcount').textContent=`${i+1} / ${cur.length}`};
 gal.addEventListener('scroll',sync,{passive:true});
 $('#thumbs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)gal.scrollTo({left:gal.clientWidth*+b.dataset.t,behavior:'smooth'})});
 $('#prev').addEventListener('click',()=>gal.scrollBy({left:-gal.clientWidth,behavior:'smooth'}));
 $('#next').addEventListener('click',()=>gal.scrollBy({left:gal.clientWidth,behavior:'smooth'}));
 const now=new Date(),pre=store.get('dh_pre',{});
 $('#cFrom').min=dLocal(now);$('#cFrom').value=pre.date&&pre.date>=dLocal(now)?pre.date:dLocal(now);
 if(pre.route&&routeOf(pre.route))$('#cRoute').value=routeOf(pre.route).v;if(pre.km)$('#cKm').value=pre.km;
 let plan=pre.trip==='round'?'round':'one';
 const cards=()=>{$$('#pcards .pcard').forEach(l=>{const inp=l.querySelector('input');inp.checked=inp.value===plan;l.classList.toggle('on',inp.checked)});$('#cRouteW').hidden=plan==='round';$('#cKmW').hidden=plan!=='round'};
 const calc=()=>{const o={trip:plan,route:$('#cRoute').value,km:$('#cKm').value},q=quote(c,o);
  $('#cBill').innerHTML=`<div><span>${esc(q.name)}</span><span></span></div><div><span>${q.line}</span><span>${inr(q.total)}</span></div>${q.extra?`<div><span>${q.extra}</span><span></span></div>`:''}<div class="t"><span>${plan==='round'?'Estimated fare':'Fare'}</span><span>${inr(q.total)}</span></div><div><span class="small">Final fare confirmed by us on call / WhatsApp</span><span></span></div>`;
  store.set('dh_pre',Object.assign(o,{date:$('#cFrom').value,car:c.id}));
  $('#waCar').href=waCar(c,Object.assign(o,{date:dd($('#cFrom').value)}))};
 $('#pcards').addEventListener('change',e=>{if(e.target.name==='plan'){plan=e.target.value;cards();calc()}});
 ['cRoute','cKm','cFrom'].forEach(i=>$('#'+i).addEventListener('input',calc));
 cards();calc();
 $('#similar').innerHTML=CARS.filter(x=>x.id!==c.id).map(card).join('');
}

/* ---------- booking ---------- */
function bookingPage(){
 const now=new Date(),pre=store.get('dh_pre',{}),h=location.hash.slice(1);
 if(byId(h))$('#bCar').value=h;else if(pre.car&&byId(pre.car))$('#bCar').value=pre.car;
 let trip=h==='round'?'round':(pre.trip==='round'&&!routeVal(h)?'round':'one');
 const rv=routeVal(h)||(pre.route&&routeOf(pre.route)?routeOf(pre.route).v:null);if(rv)$('#bRoute').value=rv;if(pre.km)$('#bKm').value=pre.km;
 const a=pre.date&&pre.date>=dLocal(now)?new Date(pre.date+'T07:00'):new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,7);
 $('#bFrom').value=dtLocal(a<now?new Date(now.getTime()+2*36e5):a);$('#bFrom').min=dtLocal(now);
 const me=store.get('dh_me',{});if(me.n)$('#bName').value=me.n;if(me.m)$('#bMob').value=me.m;
 const setTrip=()=>{$('#t0').checked=trip==='one';$('#t1').checked=trip==='round';$('#bRouteW').hidden=trip==='round';$('#bDestW').hidden=$('#bKmW').hidden=trip!=='round'};
 const calc=()=>{const c=byId($('#bCar').value),o={trip,route:$('#bRoute').value,km:$('#bKm').value},q=quote(c,o);return{c,o,q,f:new Date($('#bFrom').value)}};
 let shown='';
 const bill=()=>{const x=calc();if(shown!==x.c.id){shown=x.c.id;$('#sumImg').innerHTML=ph('car:'+x.c.id,x.c.n);fill($('#sumImg'))}$('#sumName').textContent=x.c.n;$('#sumMeta').textContent=`${x.c.seat} Seater · ${x.c.cat} · AC · with driver`;
  $('#bill').innerHTML=`<div><span>${esc(trip==='round'?'Round trip'+($('#bDest').value.trim()?' to '+$('#bDest').value.trim():''):x.q.name)}</span><span></span></div><div><span>${x.q.line}</span><span>${inr(x.q.total)}</span></div>${x.q.extra?`<div><span>${x.q.extra}</span><span></span></div>`:''}<div class="t"><span>${trip==='round'?'Estimated fare':'Fare'}</span><span>${inr(x.q.total)}</span></div><div><span class="small">Final fare confirmed by us on call</span><span></span></div>`;
  $$('.stp')[1].classList.toggle('on',!!$('#bName').value&&$('#bMob').value.length===10)};
 setTrip();bill();
 $('#t0').addEventListener('change',()=>{trip='one';setTrip();bill()});$('#t1').addEventListener('change',()=>{trip='round';setTrip();bill()});
 ['bName','bMob','bKm','bDest'].forEach(i=>$('#'+i).addEventListener('input',bill));
 ['bRoute','bCar'].forEach(i=>$('#'+i).addEventListener('change',bill));
 $('#bMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 $('#bf').addEventListener('submit',e=>{e.preventDefault();
  const n=$('#bName').value.trim(),m=$('#bMob').value.trim(),x=calc(),loc=$('#bLoc').value.trim(),drop=$('#bDrop').value.trim(),dest=$('#bDest').value.trim();
  if(n.length<2){toast('Please enter your full name');$('#bName').focus();return}
  if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');$('#bMob').focus();return}
  if(isNaN(x.f)){toast('Please choose pickup date & time');$('#bFrom').focus();return}
  if(loc.length<3){toast('Please enter the pickup address');$('#bLoc').focus();return}
  if(trip==='round'&&!(+$('#bKm').value>0)){toast('Please enter approx total km');$('#bKm').focus();return}
  const id='DT'+String(Date.now()).slice(-6),note=$('#bNote').value.trim(),pax=$('#bPax').value,routeTxt=trip==='round'?`Round trip${dest?' to '+dest:''} · ${x.o.km} km`:x.q.name;
  bookings.unshift({id,n,m,car:x.c.id,cn:x.c.n,route:routeTxt,trip,from:x.f.getTime(),loc,total:x.q.total,at:Date.now()});store.set('dh_bookings',bookings);store.set('dh_me',{n,m});badge();
  const msg=[`🚕 *New Car Booking — ${BRAND}*`,``,`Hello! I want to book a car. My details:`,``,`🆔 Booking ID: ${id}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,`🚘 Cab: ${x.c.n} (${x.c.seat} seater)`,`🛣️ Trip: Package — ${routeTxt}`,`📅 Pickup: ${fmt(x.f)}`,`📍 Pickup address: ${loc}`,...(drop?[`🏁 Drop: ${drop}`]:[]),`👥 Passengers: ${pax}`,`💰 ${trip==='round'?'Estimated fare':'Fare'}: ${inr(x.q.total)}${trip==='round'?' (toll, state tax & parking extra)':''}`,...(note?[`📝 Note: ${note}`]:[]),``,`Please confirm my booking. Thank you!`].join('\n');
  const waLink=`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`;
  let waOpened=false;try{waOpened=!!window.open(waLink,'_blank')}catch(err){}
  const cmsg=`Hi ${n}, thank you for choosing ${BRAND}! Booking ${id}: ${x.c.n}, ${routeTxt}, pickup ${fmt(x.f)}. Fare ${inr(x.q.total)}. We will call you to confirm. Help: ${OWNER_TXT}`;
  let smsNote='Automatic SMS to the customer starts once your SMS gateway is connected.';
  if(SMS_ENDPOINT){smsNote='Sending confirmation SMS to +91 '+esc(m)+'…';fetch(SMS_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({to:'91'+m,message:cmsg,owner:OWNER,ownerMessage:msg})}).then(r=>toast(r.ok?'Confirmation SMS sent to +91 '+m:'SMS could not be sent')).catch(()=>toast('SMS could not be sent'))}
  $$('.stp').forEach(s=>s.classList.add('on'));
  $('#bookMain').innerHTML=`<div class="panel" style="text-align:center;max-width:620px;margin:0 auto"><div class="tick">${I.check}</div><h2 style="font-size:32px">Thank you, ${esc(n)}!</h2><p class="lead" style="margin:10px auto 0">Your booking <b>${id}</b> ${waOpened?'is opening in WhatsApp — just tap <b>Send</b> there.':'is ready. Tap the green button to send it on WhatsApp.'} We’ll call you to confirm.</p>
   <div style="border-radius:18px;overflow:hidden;margin:20px 0;aspect-ratio:17/10;position:relative">${ph('car:'+x.c.id,x.c.n)}</div>
   <div class="bill" style="text-align:left"><div><span>Cab</span><span>${esc(x.c.n)}</span></div><div><span>Trip</span><span>${esc(routeTxt)}</span></div><div><span>Pickup</span><span>${fmt(x.f)}</span></div><div><span>Address</span><span>${esc(loc)}</span></div><div><span>Passengers</span><span>${esc(pax)}</span></div><div><span>Mobile</span><span>+91 ${esc(m)}</span></div><div class="t"><span>${trip==='round'?'Estimated fare':'Fare'}</span><span>${inr(x.q.total)}</span></div></div>
   <div class="col"><a class="btn bg" href="${waLink}">${waOpened?'Open WhatsApp again':'Send booking on WhatsApp'}</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send booking by SMS</a><a class="btn bl" href="tel:+${OWNER}">Call ${OWNER_TXT}</a><a class="btn bl" href="saved.html">View my bookings</a></div>
   <p class="small">${smsNote}</p></div>`;
  fill($('#bookMain'));scrollTo({top:0,behavior:'smooth'});
 });
}
if(PAGE==='booking')bookingPage();

/* ---------- saved & bookings ---------- */
function savedPage(){
 const W=CARS.filter(c=>wish.includes(c.id));
 $('#bkList').innerHTML=bookings.length?bookings.map(b=>{const c=byId(b.car)||CARS[0];return`<div class="li"><a class="mini" href="cars/${c.id}.html">${ph('car:'+c.id,c.n)}</a><div style="flex:1"><b>${esc(b.cn)}</b><small>${esc(b.id)} · ${fmt(new Date(b.from))}</small><br><small>${esc(b.route||'')} · ${esc(b.loc||'')}</small></div><b style="white-space:nowrap;color:var(--blue2)">${inr(b.total)}</b></div>`}).join('')+`<button class="btn bl" id="clr">Clear booking history</button>`:`<div class="panel" style="text-align:center"><p class="lead" style="margin:0 auto 14px">No bookings yet.</p><a class="btn bo" href="booking.html">Book a cab</a></div>`;
 $('#wGrid').innerHTML=W.length?W.map(card).join(''):`<div class="empty">Tap the ♥ on any cab to save it here.<br><a class="btn bl" style="margin-top:12px" href="cars.html">See our cabs</a></div>`;
 fill();reveal();
 const cl=$('#clr');if(cl)cl.addEventListener('click',()=>{bookings=[];store.set('dh_bookings',[]);badge();savedPage()});
}
if(PAGE==='saved')savedPage();

/* ---------- contact ---------- */
if(PAGE==='contact'){
 $('#cMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 $('#cf').addEventListener('submit',e=>{e.preventDefault();const n=$('#cName').value.trim(),m=$('#cMob').value.trim(),s=$('#cSub').value,t=$('#cMsg').value.trim();
  if(n.length<2){toast('Please enter your name');return}if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');return}
  const msg=[`💬 *New Enquiry — ${BRAND}*`,``,`📌 Subject: ${s}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,...(t?[`📝 ${t}`]:[]),``,`Please call me back. Thank you!`].join('\n');let op=false;try{op=!!window.open(`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`,'_blank')}catch(err){}
  $('#cOut').innerHTML=`<div class="panel" style="margin-top:14px;text-align:center"><div class="tick" style="width:64px;height:64px">${I.check}</div><b>Message ready, ${esc(n)}!</b><p class="small">${op?'WhatsApp is opening — just tap Send.':'Tap below to send it to us.'}</p><div class="col"><a class="btn bg" href="https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send by SMS</a></div></div>`});
}

/* ---------- photo credits ---------- */
if(PAGE==='credits'){
 const all=[...Object.values(PH.place),...Object.values(PH.car).flat()].filter(x=>x.f&&!x.src);
 $('#credits').innerHTML=all.map(x=>`<tr><td><img src="${imgUrl(x,330)}" alt="" loading="lazy" width="96" height="60" style="width:96px;height:60px;object-fit:cover;border-radius:8px;display:block"></td><td><b>${esc(x.t)}</b><br><span class="small">Photo: ${esc(x.a)} · ${esc(x.l)}</span></td><td style="overflow-wrap:anywhere"><a href="${fileLink(x)}" target="_blank" rel="noopener">View on Wikimedia Commons ↗</a></td></tr>`).join('');
}

/* ---------- counters ---------- */
const co=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,to=+el.dataset.count;let i=0;const st=()=>{i++;el.textContent=(to%1?(to*i/30).toFixed(1):Math.round(to*i/30))+(el.dataset.suf||'');if(i<30)requestAnimationFrame(st)};st();co.unobserve(el)}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));
fill();reveal();

/* ---------- installable web app (PWA) ---------- */
(()=>{
 if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>{try{navigator.serviceWorker.register(B+'sw.js').catch(()=>{})}catch(e){}});
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ua=navigator.userAgent,isIOS=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const isSafari=isIOS&&!/crios|fxios|edgios|opios/i.test(ua),isAndroid=/android/i.test(ua);
 let deferred=null;
 const SNOOZE_KEY='dh_app_popup', snoozed=()=>Date.now()<store.get(SNOOZE_KEY,0);
 const ICON=`${B}icons/icon-192.png`;
 const shareIc='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
 const steps=()=>isIOS
  ?(isSafari?`<ol class="apSteps"><li>Tap the <b>Share</b> button ${shareIc} at the bottom of Safari</li><li>Scroll down and tap <b>Add to Home Screen</b> ➕</li><li>Tap <b>Add</b> — the Dahiya Tour & Travel app is now on your phone</li></ol>`
    :`<ol class="apSteps"><li>Copy this page link and open it in <b>Safari</b></li><li>Tap <b>Share</b> ${shareIc} → <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li></ol>`)
  :`<ol class="apSteps"><li>Tap the browser menu <b>⋮</b> (top right)</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b></li><li>Tap <b>Install</b> — the Dahiya Tour & Travel app is now on your ${isAndroid?'phone':'computer'}</li></ol>`;
 function close(snoozeDays){const el=$('#appPop');if(!el)return;el.classList.remove('on');document.body.classList.remove('apOpen');setTimeout(()=>el.remove(),300);if(snoozeDays)store.set(SNOOZE_KEY,Date.now()+snoozeDays*864e5)}
 function popup(view){
  let el=$('#appPop');if(el)el.remove();
  const main=`<ul class="apPts"><li><span>⚡</span>Book a car in seconds</li><li><span>🚕</span>See every package &amp; rate</li><li><span>📋</span>Your bookings in one place</li><li><span>📶</span>Works on slow internet</li></ul>
   <button class="btn bo apGo" data-ap-go>📲 Download App — Free</button><button class="apLater" data-ap-later>Maybe later</button>`;
  const how=`<h4 class="apHow">Install in 3 easy steps</h4>${steps()}<button class="btn bo apGo" data-ap-later>Got it</button>`;
  document.body.insertAdjacentHTML('beforeend',`<div id="appPop" class="ap" role="dialog" aria-modal="true" aria-labelledby="apT"><div class="apBg" data-ap-later></div>
   <div class="apCard"><button class="apX" aria-label="Close" data-ap-later><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
    <div class="apTop"><img src="${ICON}" alt="Dahiya Tour & Travel app" width="84" height="84"><b id="apT">Download the Dahiya Tour & Travel App</b><small>Free · No Play Store needed · Less than 1 MB</small><div class="apStars">★★★★★ <span>Loved by customers on Google</span></div></div>
    <div class="apBody">${view==='how'?how:main}</div></div></div>`);
  el=$('#appPop');document.body.classList.add('apOpen');requestAnimationFrame(()=>el.classList.add('on'));
  el.querySelectorAll('[data-ap-later]').forEach(b=>b.onclick=()=>close(1));
  const go=el.querySelector('[data-ap-go]');
  if(go)go.onclick=async()=>{
   if(deferred){deferred.prompt();const r=await deferred.userChoice.catch(()=>({}));deferred=null;if(r.outcome==='accepted')close(3650);else close(1);return}
   popup('how')};
  setTimeout(()=>{const f=el.querySelector('.apGo');if(f)f.focus()},350);
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#appPop'))close(1)});
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
 addEventListener('appinstalled',()=>{deferred=null;close(3650);const bar=$('#appBar');if(bar)bar.remove();document.body.classList.remove('abOn');store.set(SNOOZE_KEY,Date.now()+3650*864e5);toast('App installed! Find "Dahiya Tour & Travel" on your home screen 🎉')});
 if(standalone)$$('.instLink').forEach(a=>a.remove());
 else if(!snoozed()&&PAGE!=='booking'){
  /* SEO-safe: the first page a visitor lands on only gets a small banner; the big popup comes from the 2nd page they open. */
  let pv=0;try{pv=+(sessionStorage.getItem('dh_pv')||0)+1;sessionStorage.setItem('dh_pv',pv)}catch(e){pv=2}
  if(pv>=2)setTimeout(()=>{if(!$('#appPop')&&!$('#drawer.on'))popup('main')},2500);
  else setTimeout(()=>{if($('#appBar')||$('#appPop'))return;
   document.body.insertAdjacentHTML('beforeend',`<div id="appBar" class="abar" role="region" aria-label="Get our app"><img src="${ICON}" alt="" width="40" height="40"><div><b>Dahiya Tour & Travel App</b><small>Free · book in seconds</small></div><button class="btn bo" data-install>Download</button><button class="abX" aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>`);
   const bar=$('#appBar');requestAnimationFrame(()=>bar.classList.add('on'));document.body.classList.add('abOn');
   bar.querySelector('.abX').onclick=()=>{bar.remove();document.body.classList.remove('abOn');store.set(SNOOZE_KEY,Date.now()+864e5)};
  },2500);
 }
 document.addEventListener('click',e=>{const a=e.target.closest('[data-install]');if(!a)return;e.preventDefault();
  const d=$('#drawer');if(d&&d.classList.contains('on')){d.classList.remove('on');document.body.style.overflow=''}
  const bar=$('#appBar');if(bar)bar.remove();document.body.classList.remove('abOn');popup('main')});
})();
}
