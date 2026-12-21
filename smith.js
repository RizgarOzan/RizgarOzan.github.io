const tr = document.documentElement.lang !== 'en';
const t = (a,b) => tr ? a : b;
const shapes = t(['Uzun kılıç','Pala','Meç','Yaprak','Alev','Cellat'],['Longsword','Falchion','Rapier','Leafblade','Flamberge','Executioner']);
const metals = t(['Ay çeliği','Kor bronzu','Gece çeliği','Yeşim','Gül altını','Buz taşı'],['Moonsteel','Ember bronze','Nightsteel','Jade','Rose gold','Froststone']);
const guards = t(['Şahin','Hilal','Haç','Kuzgun','Lale','Yıldız'],['Falcon','Crescent','Cross','Raven','Tulip','Star']);
const inks = [['#fffdf5','#acbdcb','#455569','#84efff'],['#ffefc7','#e9a155','#73361d','#ff8150'],['#d5d8fc','#8586b7','#383256','#ba9aff'],['#eefff3','#63cca0','#12433e','#b6ffba'],['#ffece1','#f19b91','#773244','#ffabb9'],['#f3ffff','#6ebcf1','#234884','#54ceff']];
const points = mark => mark.map(i=>(i%3-1)*10+','+(Math.floor(i/3)-1)*10).join(' ');
const serial = id => String(id).padStart(4,'0');
let uid=0;

function sword({shape,metal,guard,mark},stage=3,sealed=true) {
  const n='s'+(++uid), [hi,mid,lo,gem]=inks[metal];
  const url=k=>'url(#'+n+k+')';
  const blade=['M0 12 21 69 15 292 0 311 -15 292 -21 69Z','M-5 10 Q35 59 29 146 L15 294 0 310 -16 290 -11 75Z','M0 5 10 85 9 270 15 295 0 310 -15 295 -9 270 -10 85Z','M0 9Q48 96 20 173Q6 240 20 294L0 311 -20 294Q-6 240 -20 173Q-48 96 0 9Z','M0 8L26 67 13 106 26 147 13 189 24 229 15 293 0 311 -15 293 -24 229 -13 189 -26 147 -13 106 -26 67Z','M-26 24Q0 5 26 24L26 279 0 311 -26 279Z'][shape];
  const wing=['M0 293 30 287 64 263 79 265 55 284 77 277 54 301 25 308 0 322Z','M0 291 Q55 310 70 251 Q88 318 0 322Z','M0 292 64 294 75 285 82 306 75 317 64 308 0 315Z','M0 291L47 303 77 344 48 329 53 343 31 320 0 312Z','M0 292L38 274 53 250 50 282 76 267 61 299 0 317Z','M0 291L51 294 65 274 72 294 88 302 72 310 65 330 51 310 0 316Z'][guard];
  const line=shape===1?'M-5 11 Q13 121 0 291':'M0 12V291';
  const hot=stage<3;
  return `<svg viewBox="-92 0 184 448" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="${n}steel"><stop stop-color="${hi}"/><stop offset=".13" stop-color="${mid}"/><stop offset=".48" stop-color="${hi}"/><stop offset=".5" stop-color="${lo}"/><stop offset=".9" stop-color="${mid}"/><stop offset="1" stop-color="${hi}"/></linearGradient>
    <linearGradient id="${n}hot" x2="0" y2="1"><stop stop-color="#f65c27"/><stop offset=".46" stop-color="#fff3a1"/><stop offset=".85" stop-color="#ff8438"/><stop offset="1" stop-color="#93331b"/></linearGradient>
    <linearGradient id="${n}gold" x2=".25" y2="1"><stop stop-color="#fff2c9"/><stop offset=".38" stop-color="#efbc75"/><stop offset=".48" stop-color="#765030"/><stop offset=".86" stop-color="#c99454"/><stop offset="1" stop-color="#fff0b7"/></linearGradient>
    <path id="${n}wing" d="${wing}"/>
    <pattern id="${n}grip" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#322025"/><path d="M0 0L24 12M24 0L0 12" stroke="#936844" stroke-width="2"/></pattern>
  </defs>
  <g transform="translate(0 ${[120,72,25,0][stage]}) scale(${[1.45,1.18,1.04,1][stage]} ${[.51,.72,.9,1][stage]})">
    <path d="${stage===0?'M-16 12H16V300H-16Z':blade}" fill="${url(hot?'hot':'steel')}" stroke="${hot?'#ffbd61':hi}" stroke-width="1.4"/>
    ${stage? `<path d="${line}" fill="none" stroke="${hot?'#fff0a4':hi}" stroke-width="1.6"/><path d="M0 104V269" stroke="${lo}" stroke-width="3"/><path d="M0 165V264" stroke="${gem}"/>`:''}
  </g>
  ${stage===3?`<rect x="-11" y="307" width="22" height="104" rx="7" fill="${url('grip')}" stroke="#b18351"/>
  <path d="M-14 330H14M-14 398H14" stroke="${url('gold')}" stroke-width="8"/>
  <path d="M-8 345L8 353 -8 361 8 369 -8 377 8 385" stroke="${gem}" opacity=".72" fill="none"/>
  <g fill="${url('gold')}" stroke="#f6ce88"><use href="#${n}wing"/><use href="#${n}wing" transform="scale(-1 1)"/>
  <path d="M0 270 29 301 0 335 -29 301Z M0 399 18 417 0 441 -18 417Z"/></g>
  <circle cy="302" r="19" fill="#170f13" stroke="#ffda8b" stroke-width="2"/>
  <path d="M0 409 8 417 0 429 -8 417Z" fill="${gem}"/>
  ${sealed?`<polyline transform="translate(0 302)" points="${points(mark)}" stroke="${gem}" fill="none" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>`:''}`:''}</svg>`;
}

export function init(dialog) {
  const $=q=>dialog.querySelector(q);
  const recall=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
  const store=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}};
  const valid=m=>Array.isArray(m)&&m.length<=40&&m.every(i=>Number.isInteger(i)&&i>=0&&i<=8);
  const saved=recall('forge-mark-v1',[]);
  const design={shape:0,metal:0,guard:0,mark:valid(saved)?saved:[]};
  let blows=0,sealed=false,posting=false,revision=0;
  let mine=recall('smith-owner',null);
  const title=d=>metals[d.metal]+' · '+shapes[d.shape];
  const api=document.querySelector('meta[name=gallery-api]')?.content || (location.hostname==='rizgarozan.github.io' ? '' : '/api/swords');
  const localKey='smith-private-v1';
  if(!api)mine=recall(localKey,[]).length?{id:1}:null;
  dialog.innerHTML=`<header><div><small>✦ &nbsp; ${t('DEMİRHANE','THE FORGE')}</small><h2 id="smith-title">${t('Kılıcını döv','Forge your blade')}</h2></div>
    <button class="exit" aria-label="${t('Kapat','Close')}">×</button></header>
    <nav><button aria-pressed="true" id="bench-tab">${t('Örs','Anvil')}</button><button aria-pressed="false" id="rack-tab">${api?t('Ortak sergi','Shared gallery'):t('Kişisel raf','My rack')}</button></nav>
    <section id="bench"><div class="piece"><div id="steel"></div><small id="caption"></small></div>
    <div class="smith-controls">
    ${[[t('Bıçak','Blade'),shapes],[t('Maden','Metal'),metals],[t('Balçak','Guard'),guards]].map(([label,opts],i)=>`<label>${label}<select data-part="${['shape','metal','guard'][i]}">${opts.map((opt,j)=>`<option value="${j}">${opt}</option>`).join('')}</select></label>`).join('')}
    <div class="smith-mark"><div class="anvil"><svg viewBox="-15 -15 30 30"><polyline stroke="#ffd68c" stroke-width=".8" fill="none"/></svg></div>
    <div><strong>${t('Usta damgası','Maker’s mark')}</strong><p>${t('En az iki noktayı birleştir.','Connect at least two dots.')}</p><button id="undo">${t('Geri al','Undo')}</button></div></div>
    <button class="gold" id="strike"></button><button id="again">${t('Baştan döv','Start over')}</button>
    <p id="notice" role="status"></p></div></section>
    <section id="rack" hidden><div class="rack-actions"><button id="refresh">${t('Yenile','Refresh')}</button><button id="withdraw">${api?t('Sergiden çek','Withdraw mine'):t('Son kılıcı kaldır','Remove latest')}</button></div>
    <p role="status"></p><div class="swords"></div><button id="more">${t('Daha eski kılıçlar','Older swords')}</button></section>`;
  dialog.onkeydown=e=>e.stopPropagation();
  dialog.onclose=()=>{revision++};

  dialog.addEventListener('wheel',e=>e.stopPropagation(),{passive:true});
  $('.exit').onclick=()=>dialog.close();
  window.addEventListener('hashchange',()=>dialog.close());
  function draw() {
    $('#steel').innerHTML=sword(design,blows,sealed);
    $('#caption').textContent=blows<3?t(['Külçe','Biçim','Ağız'],['Billet','Shape','Edge'])[blows]+'  ·  '+blows+' / 3':title(design);
    $('.anvil polyline').setAttribute('points',points(design.mark));
    dialog.querySelectorAll('.anvil button').forEach((b,i)=>b.classList.toggle('marked',design.mark.includes(i)));
    $('#undo').disabled=!design.mark.length||posting;
    $('#strike').textContent=blows<3?t('Çekiç vur','Strike')+'  ·  '+(blows+1)+'/3':!sealed?t('Damgayı işle','Stamp blade'):!api?t('Rafa koy','Place on rack'):mine?.id?t('Sergidekini güncelle','Update my exhibit'):t('Sergile','Exhibit');
    $('#strike').disabled=posting||(blows===3&&new Set(design.mark).size<2);
    $('#notice').textContent=sealed&&!api?t('Yalnızca bu cihazda saklanır.','Saved only on this device.'):sealed?t('Sergilersen kılıç ve damga herkese görünür.','Exhibiting makes the blade and mark public.'):blows===3?t('Çelik hazır. Damganı seç.','Steel tempered. Choose your mark.'):'';
    dialog.querySelectorAll('select').forEach(el=>el.disabled=blows>0||posting);
    $('#again').disabled=posting;
  }
  for(let i=0;i<9;i++){
    const b=document.createElement('button');
    b.setAttribute('aria-label',t('Nokta ','Point ')+(i+1));
    b.onclick=()=>{
      if(posting||design.mark.length>=40||design.mark.at(-1)===i)return;
      design.mark.push(i);sealed=false;draw();
    };
    $('.anvil').append(b);
  }
  $('#undo').onclick=()=>{design.mark.pop();sealed=false;draw()};
  dialog.querySelectorAll('select').forEach(el=>el.onchange=()=>{design[el.dataset.part]=Number(el.value);draw()});
  $('#again').onclick=()=>{blows=0;sealed=false;draw()};
  async function request(method,body,query=''){
    const r=await fetch(api+query,{method,cache:'no-store',signal:AbortSignal.timeout(8000),...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
    if(!r.ok)throw Error(String(r.status));
    return r.json();
  }
  const offline=t('Sergiye ulaşılamadı. Tekrar dene.','Gallery unavailable. Try again.');
  $('#strike').onclick=async()=>{
    if(blows<3||!sealed){
      if(blows<3)blows++;else {sealed=true;store('forge-mark-v1',design.mark)}
      draw();
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        $('#steel').animate([{transform:'translateY(-7px)',filter:'brightness(2.5)'},{transform:'translateY(3px)'},{transform:'none'}],{duration:270});
      }
      return;
    }
    if(!api){
      const items=[{...design,id:1},...recall(localKey,[]).slice(0,4).map((o,i)=>({...o,id:i+2}))];
      if(!store(localKey,items)){ $('#notice').textContent=offline;return }
      mine={id:1};show(true);return;
    }
    if(!mine?.key){
      const key=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
      if(!store('smith-owner',{key})){ $('#notice').textContent=t('Sergilemek için cihazda depolamaya izin ver.','Enable local storage to exhibit.');return}
      mine={key};
    }
    posting=true;draw();
    try{
      const {id}=await request('POST',{...design,key:mine.key});
      mine.id=id;store('smith-owner',mine);posting=false;draw();show(true);
    }catch(e){posting=false;draw();$('#notice').textContent=e.message==='429'?t('Bir dakika sonra tekrar dene.','Try again in a minute.'):offline}
  };
  let cursor='';
  async function gallery(append=false){
    const ticket=++revision;
    const grid=$('.swords'),msg=$('#rack p');
    $('#withdraw').hidden=!mine?.id;
    $('#more').hidden=true;
    if(!append)grid.replaceChildren();
    msg.textContent=t('Kılıçlar getiriliyor…','Loading blades…');
    try {
      const {items,more}=!api?{items:recall(localKey,[]),more:false}:await request('GET',null,append?'?before='+cursor:'');
      if(ticket!==revision)return;
      const exhibit=detail=>window.dispatchEvent(new CustomEvent('rz:blades',{detail}));
      if(!append)exhibit(items);
      for(const item of items){
        if(!valid(item.mark))continue;
        const fig=document.createElement('figure');
        fig.innerHTML=sword(item)+'<figcaption></figcaption>';
        fig.querySelector('figcaption').textContent='#'+serial(item.id)+' · '+title(item);
        if(api&&item.id===mine?.id){fig.className='mine';fig.querySelector('figcaption').prepend(t('Senin · ','Yours · '))}
        const view=document.createElement('button');
        view.textContent=t('Rafta gör','View on rack');
        view.onclick=()=>{
          const others=items.filter(o=>o.id!==item.id).slice(0,4);
          others.splice(Math.floor(others.length/2),0,item);
          exhibit(others);
          dialog.close();
        };
        fig.append(view);
        grid.append(fig);
      }
      cursor=items.at(-1)?.id;
      $('#more').hidden=!more;
      msg.textContent=grid.childElementCount?'':!api?t('Rafın boş.','Your rack is empty.'):t('İlk kılıcı sen sergile.','Be the first to exhibit.');
    }catch{if(ticket===revision)msg.textContent=offline}
  }
  $('#withdraw').onclick=async()=>{
    if(!api){
      const rest=recall(localKey,[]).slice(1);
      if(store(localKey,rest)){mine=rest.length?{id:1}:null;gallery()}
      return;
    }
    const b=$('#withdraw');b.disabled=true;
    try{await request('DELETE',mine);delete mine.id;store('smith-owner',mine);draw();gallery()}
    catch{$('#rack p').textContent=offline}finally{b.disabled=false}
  };
  function show(rack){
    $('#bench').hidden=rack;$('#rack').hidden=!rack;
    $('#bench-tab').setAttribute('aria-pressed',String(!rack));
    $('#rack-tab').setAttribute('aria-pressed',String(rack));
    if(rack)gallery();
  }
  $('#refresh').onclick=()=>gallery();
  $('#more').onclick=()=>gallery(true);
  $('#bench-tab').onclick=()=>show(false);
  $('#rack-tab').onclick=()=>show(true);
  draw();
}
