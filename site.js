/* Earth Pottery: shared by every page */
{
const $=i=>document.getElementById(i);
const L={icon:{src:'img/logo_icon.png',w:260,h:338},icon_dot:{src:'img/logo_icon_dot.png',w:260,h:338},word:{src:'img/logo_word.png',w:380,h:271},full:{src:'img/logo_full.png',w:380,h:611},full_dot:{src:'img/logo_full_dot.png',w:380,h:611}};
const layer=(k,c)=>{const i=document.createElement('i');i.style.background=c;i.style.setProperty('--m','url('+L[k].src+')');return i};
const part=(k,h,c,dot)=>{const s=document.createElement('span');s.className='lg';s.style.height=h+'px';s.style.width=(h*L[k].w/L[k].h)+'px';s.appendChild(layer(k,c));if(dot&&L[k+'_dot'])s.appendChild(layer(k+'_dot',dot));return s};

const W={
 nature:{name:'The Nature Collection',k:'N',sig:'Our signature collection',tag:'Walk with us into the forest.',d:'Inspired by the feeling of being in nature, among meadows, daisies and blue skies.',cover:'col/cover4.jpg',p:[
  ['p5','Mugs & cups','Meadow mug','For your daily chai or coffee.'],['p6','Mugs & cups','Sunrise peaks mug',''],['p7','Mugs & cups','Blue sky mug',''],['p8','Mugs & cups','Sunlit hills mug',''],['p9','Mugs & cups','Daisy field mug',''],['p10','Mugs & cups','Earth and sky mug',''],['p11','Mugs & cups','Blossom mug',''],['p12','Mugs & cups','Wildflower mug',''],['p13','Mugs & cups','Blue daisy mug',''],['p14','Mugs & cups','Blue leaf mug',''],['p15','Mugs & cups','Blush daisy mug',''],
  ['p16','Luminaries','Leafy luminary','To light up your space.'],['p17','Luminaries','Forest luminary','To light up your space.'],['p18','Luminaries','Blue cottage luminary','To light up your space.'],['p19','Luminaries','Woodland cottage luminary','To light up your space.'],
  ['p22','Bowls','Pasta bowl','For pasta, ramen and slow dinners.'],['p21','Planters & more','House wall piece','Hang it on your door.']]},
 sunset:{reel:12,story:{t:'One sunset, a whole story',b:"Turn the mug and the sunset keeps going. A girl lost in her book, a sign that says Justice, a little home with a heart. Every side holds a part of someone's story.",img:['ss1','ss2','ss3','ss4']},name:'The Sunset Collection',k:'S',sig:'Hampi, at golden hour',tag:'Always ready for a sundowner.',d:'Inspired by the feeling of sitting with a sunset, slow and at peace.',cover:'col/cover23.jpg',p:[
  ['p24','Mugs & cups','Sundowner cup','With or without a handle, your pick.'],['p25','Mugs & cups','Sunset mug',''],['p26','Bowls','Sunset bowl',''],['p27','Planters & more','Sunset planter','A pen stand, a planter or your cocktail glass.'],['p28','Luminaries','Sunset luminary','For an evening with candlelight from within.']]},
 aqua:{name:'The Aqua Collection',k:'Q',sig:'For divers and dreamers',tag:'Miss the sea? Bring a little of it home.',d:'Inspired by that underwater calm, quiet and beauty.',cover:'col/cover29.jpg',p:[
  ['b1','Mugs & cups','Pink waders mug',''],['p30','Luminaries','Octopus luminary','For an evening with candlelight from within.'],['b2','Mugs & cups','Blue herons mug',''],['p31','Luminaries','Turtle luminary',''],['b3','Mugs & cups','Yellow birds mug',''],['p32','Luminaries','Dolphin luminary',''],['b4','Mugs & cups','Two in love mug',''],['p33','Luminaries','Starry luminary',''],
  ['b5','Mugs & cups','Pink flock mug',''],['b6','Mugs & cups','Grassland gossip mug',''],['b7','Mugs & cups','Rainy reeds mug',''],['b8','Mugs & cups','Misty marsh mug',''],
  ['p34','Bowls','Sea glass bowls',''],['p36','Mugs & cups','Deep sea mugs',''],['p35','Planters & more','Folk flower vase','Inscriptions inspired by Indian folk art.'],['p20','Planters & more','Deer flower holder','Pick a flower on your morning walk and keep it in.'],['p37','Planters & more','"Wear your heart on your sleeve" planter','']]},
 custom:{name:'Made to order',k:'D',stories:[
  {img:['c40_1','c40_2'],t:'For Ishita, the new mum',by:'A gift from Siddharth, her husband',b:"For Ishita's baby shower, Sid wanted something she could hold every day to keep this phase close. A little Ishita, in the white t-shirt and baggy pants she lived in all through her pregnancy.",q:"It has that comforting, personal feel that only a handmade piece can offer. We'll treasure it for years to come.",qb:'Siddharth'},
  {img:['c41_1','c41_2'],t:'For soulmates',by:'Milan and his good boy Mylo',b:"When I heard Milan call Mylo his soulmate, I knew what to make. Their warmth and love, translated onto a cup."},
  {img:['c42_2','c42_1'],t:'A love story, in clay',by:'From Khyati, for Jitu',b:"For Jitu's birthday, Khyati gave me the landmarks of their story and a free hand. Their core memories, drawn around a mug."}]}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let curW='nature',curT='All',active=null,all=false;
const renderWorld=()=>{const w=W[curW],el=$('world');const fl=document.querySelector('#collections .first');if(fl)fl.hidden=!!w.stories;const sn=document.querySelector('#collections .soon.top');if(sn){sn.textContent=w.stories?'To start a piece, message me.':'No online orders right now. To buy, message me.';if(sn.tagName==='A')sn.href='https://wa.me/917389016805?text='+encodeURIComponent(w.stories?"Hi Gunjan, I'd like to get a custom piece made.":"Hi Gunjan, I'd like to buy from "+w.name+".")}
 document.querySelectorAll('.world[data-w]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===curW));
 if(w.stories){el.innerHTML=`<div class="banner dark"><div class="cmugs" aria-hidden="true"><img src="col/c40_2.jpg" alt="" loading="lazy" decoding="async"><img src="col/c42_1.jpg" alt="" loading="lazy" decoding="async"><img src="col/c41_1.jpg" alt="" loading="lazy" decoding="async"></div><div><h3>Made to order</h3><span class="tag" style="color:var(--seam)">Your memories, in clay.</span><p>Tell me about a person, a pet or a moment. I'll turn it into something you can hold in your hands every day.</p><a class="btn p" href="#enquire" data-type="Made to order">Get a custom piece made</a></div></div><div class="stories">${w.stories.map(s=>`<article class="story-c"><div class="duo">${s.img.map(i=>`<img src="col/${i}.jpg" alt="${esc(s.t)}" loading="lazy">`).join('')}</div><div class="t"><small>${esc(s.by)}</small><h4>${esc(s.t)}</h4><p>${esc(s.b)}</p>${s.q?`<blockquote class="sq">"${esc(s.q)}"<cite>${esc(s.qb)}</cite></blockquote>`:''}</div></article>`).join('')}</div>`;return}
 const types=['All',...new Set(w.p.map(p=>p[1]))];if(!types.includes(curT))curT='All';
 let list=w.p.filter(p=>curT==='All'||p[1]===curT);const lim=innerWidth>560&&innerWidth<=1000?9:8,more=!all&&list.length>lim?list.length:0;if(more)list=list.slice(0,lim);
 el.innerHTML=`<div class="banner" style="background-image:url(${w.cover})">${w.reel?`<button type="button" class="sring" data-reel="${w.reel}" aria-label="Watch the story behind the Sunset Collection"><i><img src="col/sst_ring.jpg" alt=""></i><span>The story</span></button>`:''}<div><h3>${esc(w.name)}</h3><span class="tag">${esc(w.tag)}</span><p>${esc(w.d)}</p></div></div>${false&&w.story?`<div class="sstory"><div class="st4">${w.story.img.map(i=>`<img src="col/${i}.jpg" alt="A hand-painted sunset mug, seen from another side" loading="lazy">`).join('')}</div><div><h4>${esc(w.story.t)}</h4><p>${esc(w.story.b)}</p><a class="btn s" href="#enquire" data-type="Made to order">Tell me your story</a></div></div>`:''}
 <div class="types" role="group" aria-label="Filter by type">${types.map(x=>`<button type="button" class="chip" data-t="${esc(x)}" aria-pressed="${x===curT}">${esc(x)}${x==='All'?' ('+w.p.length+')':''}</button>`).join('')}</div>
 <div class="pieces">${list.map(([i,ty,n,c])=>`<div class="piece"><div class="ph"><img src="col/${i}.jpg" alt="${esc(n)}, ${esc(w.name)}" loading="lazy"></div><small>${esc(ty)}</small><b>${esc(n)}</b>${c?`<p>${esc(c)}</p>`:''}<a href="#enquire" data-type="Individual pottery enquiry" data-note="${esc(n)} (${esc(w.name)})">Ask about availability</a></div>`).join('')}</div>${more?`<button type="button" class="btn s" id="showAll" style="margin-top:26px">Show all ${more} pieces</button>`:''}`;};
const coll=$('collections'),PAGE=document.body.dataset.page;
if(coll)$('world').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c){curT=c.dataset.t;renderWorld()}if(e.target.id==='showAll'){all=true;renderWorld()}});

const THEMES={
 A:{note:'A · Fired Clay · Wada 263',v:{ground:'#F7F0E6',surface:'#EFE2D0',glaze:'#B5DECC',fill:'#EEB480',primary:'#A94F2B',primaryHover:'#8F3F1F',deep:'#7E3B22',ink:'#3A2A20',line:'#E2D2BE',seam:'#E0B24A',footBg:'#7E3B22',footInk:'#F7F0E6',headerBg:'rgba(247,240,230,.94)'}},
 B:{note:'B · Pastel Terracotta · Wada 121',v:{ground:'#FBF5EE',surface:'#F1E6D8',glaze:'#D9DDC8',fill:'#D8A37B',primary:'#7C4226',primaryHover:'#66361F',deep:'#555832',ink:'#4A382E',line:'#E6D7C6',seam:'#E3B65A',footBg:'#555832',footInk:'#FBF5EE',headerBg:'rgba(251,245,238,.94)'}},
 C:{note:'C · Hampi Dusk · Wada 249 + 275',v:{ground:'#F4ECDF',surface:'#ECDAC6',glaze:'#C9D6D4',fill:'#D6B43E',primary:'#A5452A',primaryHover:'#8A3922',deep:'#547076',ink:'#4A3239',line:'#E3D3C0',seam:'#E0B24A',footBg:'#4A3239',footInk:'#F4ECDF',headerBg:'rgba(244,236,223,.94)'}},
 D:{note:'D · Clay and Glaze · Wada 167 + 152',v:{ground:'#FAFAF8',surface:'#F3F2EF',glaze:'#A5C8D1',fill:'#E8A64C',primary:'#A9542F',primaryHover:'#924626',deep:'#3E5B81',ink:'#33291F',line:'#E4E2DD',seam:'#E0B24A',footBg:'#3E5B81',footInk:'#F8F1E7',headerBg:'rgba(250,250,248,.95)'}},
 N:{note:'Nature Collective · Wada 202',v:{ground:'#F3F5EE',surface:'#E2EBDC',glaze:'#B5DECC',fill:'#96D1AA',primary:'#4A7358',primaryHover:'#3B5F47',deep:'#35553F',ink:'#25332A',line:'#D9E2D1',seam:'#E0B24A',footBg:'#35553F',footInk:'#F3F5EE',headerBg:'rgba(243,245,238,.94)'}},
 S:{note:'Sunset Collection · Wada 222',v:{ground:'#FBF2E4',surface:'#F6E2C2',glaze:'#F6D28C',fill:'#F99D1B',primary:'#A84B1A',primaryHover:'#8C3D14',deep:'#7A3524',ink:'#3A2219',line:'#EEDCC0',seam:'#F2B84B',footBg:'#7A3524',footInk:'#FBF2E4',headerBg:'rgba(251,242,228,.94)'}},
 Q:{note:'Aqua Collection · Wada 140',v:{ground:'#EFF6F5',surface:'#DAECEB',glaze:'#A7D4E4',fill:'#F3A257',primary:'#006A86',primaryHover:'#00566D',deep:'#0E4F64',ink:'#163038',line:'#D3E4E3',seam:'#F3A257',footBg:'#0E4F64',footInk:'#EFF6F5',headerBg:'rgba(239,246,245,.94)'}}};
let base='D';
const theme=(k,save)=>{const t=THEMES[k],R=document.documentElement.style;Object.entries(t.v).forEach(([n,v])=>R.setProperty('--'+n,v));
 const f=$('logoFoot');f.innerHTML='';f.appendChild(part('full',120,t.v.footInk,'#E8A64C'));
 if($('palNote'))$('palNote').textContent=t.note;document.querySelectorAll('#pal button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===k));
 if(save){base=k;try{localStorage.setItem('ep_pal',k)}catch(e){}}};
/* markets: public markets only (no apartment markets). Add one as soon as it's booked:
   {name:'A Hundred Hands',area:'Jayamahal Palace',start:'2027-02-10',end:'2027-02-14'}
   The Markets page strip shows the next one; the top bar shows it from 10 days before until it ends.
   With nothing booked, both stay hidden and the top bar keeps the teams line. */
const MARKETS=[];
(()=>{const D=s=>new Date(s+'T00:00:00'),now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
 const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
 const day=d=>d.getDate()+' '+M[d.getMonth()];
 const when=m=>{const a=D(m.start),b=D(m.end);return +a===+b?day(a):a.getMonth()===b.getMonth()?a.getDate()+' to '+day(b):day(a)+' to '+day(b)};
 const nx=MARKETS.filter(m=>D(m.end)>=today).sort((x,y)=>D(x.start)-D(y.start))[0];
 if(!nx)return;
 if((D(nx.start)-today)/864e5<=10){const t=document.getElementById('annText');if(t)t.innerHTML='Next market: '+nx.name+'<span class="annArea">, '+nx.area+'</span> \u00b7 '+when(nx)+' - <a href="markets#mkNow">Come say hi</a>'}
 const s=document.getElementById('mkNow');
 if(s){s.innerHTML='<i></i><span class="mkl">Next market</span><b>'+nx.name+'</b><span>'+nx.area+' \u00b7 '+when(nx)+'</span>';s.hidden=false}
})();
const ANN=$('annText').innerHTML;
let inColl=false;
const applyTheme=()=>{const w=active&&inColl?active:null;if(w!==window.__fxW){window.__fxW=w;if(w&&window.epFx)window.epFx(w)}
 if(w){theme(W[w].k==='D'?base:W[w].k);$('annText').innerHTML=(W[w].tag?'<span class="annTag">'+esc(W[w].tag)+' </span>':'')+"You're in "+esc(W[w].name)+'. <a href="#enquire" class="annCta" data-type="'+(w==='custom'?'Made to order':'Individual pottery enquiry')+'" data-note="'+(w==='custom'?'':esc(W[w].name))+'">Get in touch</a>'}
 else{theme(base);$('annText').innerHTML=ANN}};
const setWorld=(w,scroll)=>{active=w;if(w)curW=w;curT='All';all=false;renderWorld();
 if(w){if(location.hash.slice(1)!==w)history.replaceState(null,'','#'+w)}else if(W[location.hash.slice(1)])history.replaceState(null,'',location.pathname+location.search);
 if(scroll){inColl=true;$('collections').scrollIntoView({behavior:'smooth'})}
 applyTheme()};
if(coll)new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v!==inColl){inColl=v;applyTheme()}},{rootMargin:'-35% 0px -35% 0px'}).observe(coll);
document.querySelectorAll('.world[data-w]').forEach(b=>b.onclick=()=>{setWorld(b.dataset.w);if(innerWidth<=700)$('world').scrollIntoView({behavior:'smooth'})});
document.querySelector('.announce').addEventListener('click',e=>{if(e.target.id==='backEarth')setWorld(null)});
document.querySelectorAll('#pal button').forEach(b=>b.onclick=()=>{active=null;renderWorld();$('annText').innerHTML=ANN;theme(b.dataset.p,true)});
base='D';theme(base);



const lb=$('lb'),lbImg=$('lbImg'),lbCap=$('lbCap');let lbSet=[],lbI=0;
const lbShow=()=>{const g=lbSet[lbI];lbImg.src=g.dataset.full||g.src;lbImg.alt=g.alt;lbCap.textContent=''};
document.querySelectorAll('.cgal img,.chero img').forEach(im=>im.addEventListener('click',()=>{lbSet=[...im.closest('.casepage').querySelectorAll('.chero img,.cgal img')];lbI=lbSet.indexOf(im);lbShow();lb.hidden=false;document.body.style.overflow='hidden'}));
let lbX0=null;lb.addEventListener('touchstart',e=>{lbX0=e.touches.length===1?e.touches[0].clientX:null},{passive:true});lb.addEventListener('touchend',e=>{if(lbX0===null)return;const d=e.changedTouches[0].clientX-lbX0;lbX0=null;if(Math.abs(d)>45)$(d<0?'lbN':'lbP').click()});
const lbClose=()=>{lb.hidden=true;document.body.style.overflow=''};
$('lbX').onclick=lbClose;$('lbP').onclick=()=>{lbI=(lbI-1+lbSet.length)%lbSet.length;lbShow()};$('lbN').onclick=()=>{lbI=(lbI+1)%lbSet.length;lbShow()};
lb.addEventListener('click',e=>{if(e.target===lb)lbClose()});addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')$('lbP').click();if(e.key==='ArrowRight')$('lbN').click()});
/* collections page: #nature, #sunset, #aqua and #custom pick the collection */
const route=first=>{if(!lb.hidden)lbClose();if(!coll)return;const h=location.hash.slice(1);
 if(W[h])setWorld(h,!first);else if(first){active=curW='nature';inColl=true;renderWorld();applyTheme()}};
route(true);addEventListener('hashchange',()=>route(false));
const nav=$('mainnav'),mb=$('menuBtn');
mb.onclick=()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded',false)}));

$('copyBtn').onclick=async()=>{try{await navigator.clipboard.writeText($('readyText').textContent);$('copyBtn').textContent='Copied'}catch(e){$('copyBtn').textContent='Select the text to copy'}};

$('firstForm')&&$('firstForm').addEventListener('submit',e=>{e.preventDefault();const n=$('firstWa').value;
 if(n.replace(/\D/g,'').length<10){$('firstMsg').textContent='Please enter a WhatsApp number.';return}
 $('firstMsg').textContent='';const a=document.createElement('a');a.href='https://wa.me/917389016805?text='+encodeURIComponent('Hi Gunjan, please add me to the first look list for the collections. My number: '+n.trim());a.textContent='Tap to send your request on WhatsApp';$('firstMsg').appendChild(a)});
}
;
(()=>{const e=document.getElementById('enquire'),bar=document.getElementById('mbar'),t=document.getElementById('mformBtn');
if(t)t.onclick=()=>{e.classList.add('fopen');t.setAttribute('aria-expanded','true');document.getElementById('fName').focus()};
document.addEventListener('click',ev=>{if(ev.target.closest('[data-type],a[href="#enquire"]'))e.classList.add('fopen')});
if(bar&&'IntersectionObserver'in window)new IntersectionObserver(es=>es.forEach(x=>{bar.classList.toggle('hide',x.isIntersecting);const fb=document.getElementById('wafab');if(fb)fb.classList.toggle('hide',x.isIntersecting)}),{threshold:.15}).observe(e)})();
;
(()=>{const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* the scale: pull it to AI, it springs back to Handmade.
   Lines come in random order, and none repeats until its list has run out. Keep each under 30 characters. */
const LINES={
 tiny:['A tiny tug. Brave.','Testing the waters?','Go on, a bit more.','Still very handmade.','The clay felt that.','Barely moved. Wise.','Baby steps.','Not far from the mud.'],
 hmm:['Hmm, sure?','Where are you off to?','The clay is watching.','Your thumbs just sighed.','Even the wheel stopped.','Slippery slope, this.','Got a prompt for mud?','Your mug is worried.'],
 far:['Come back!','Too clean in here.','Nothing to squish here.','No mud found.','Error 404: hands missing.','It smells of laptop.','Ask it to hold a mug.','Loading feelings...'],
 win:['Hands win.','Clay 1, cloud 0.','Ten fingers, zero prompts.','Back where it\'s muddy.','You can\'t download this.','Mud over megabytes.','Your hands missed you.','Some things need squishing.','No undo button. Good.','Wifi can\'t do this.','Wobbly is wonderful.','Best tool: your thumbs.','Ctrl Z can\'t fix a mug.','Thumbs up. Literally.','Made you smile, no?','Handmade, every time.']};
const bags={},lastLine={};
const line=n=>{if(!bags[n]||!bags[n].length){const b=LINES[n].slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
  if(b[b.length-1]===lastLine[n])b.unshift(b.pop());bags[n]=b}return lastLine[n]=bags[n].pop()};
document.querySelectorAll('.scale .bar.play').forEach(bar=>{const k=bar.querySelector('.knob'),q=bar.parentNode.querySelector('.quip');
 let p=0,v=0,drag=false,raf=0,t0=0,zone='';
 const set=x=>{p=x;bar.style.setProperty('--p',Math.max(-.04,Math.min(1,x)));k.setAttribute('aria-valuenow',Math.round(Math.max(0,x)*100));k.setAttribute('aria-valuetext',x>.5?'Closer to AI':'Handmade')};
 const say=t=>{if(!q)return;q.textContent=t;q.style.opacity=t?1:0};
 const enter=z=>{if(z===zone)return;zone=z;say(z?line(z):'')};
 const win=()=>{zone='';say(line('win'));clearTimeout(t0);t0=setTimeout(()=>say(''),2600)};
 const back=()=>{cancelAnimationFrame(raf);if(R){set(0);return}let last=performance.now();
  const step=n=>{const dt=Math.min(.032,(n-last)/1000);last=n;v+=(-180*p-14*v)*dt;set(p+v*dt);
   if(Math.abs(p)>.002||Math.abs(v)>.01)raf=requestAnimationFrame(step);else{set(0);v=0}};raf=requestAnimationFrame(step)};
 const pull=raw=>raw<=0?0:Math.min(1,raw-raw*(1-raw)*.3);
 k.addEventListener('pointerdown',e=>{drag=true;zone='';clearTimeout(t0);say('');k.classList.add('drag');k.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);v=0;e.preventDefault()});
 bar.addEventListener('pointerdown',e=>{if(e.target===k)return;const r=bar.getBoundingClientRect();set(pull((e.clientX-r.left)/r.width));if(p>.02)win();back()});
 k.addEventListener('pointermove',e=>{if(!drag)return;const r=bar.getBoundingClientRect();const x=pull(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)));set(x);
  enter(x>.56?'far':x>.25?'hmm':x>.02?'tiny':'')});
 const up=()=>{if(!drag)return;drag=false;k.classList.remove('drag');if(p>.02)win();else say('');back()};
 k.addEventListener('pointerup',up);k.addEventListener('pointercancel',up);k.addEventListener('lostpointercapture',up);window.addEventListener('blur',up);
 k.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowUp'){set(Math.min(1,p+.2));enter(p>.5?'far':'hmm');clearTimeout(t0);t0=setTimeout(()=>{win();back()},900);e.preventDefault()}});
});
/* the values: throw them around, they come back home */
document.querySelectorAll('.cloud').forEach(cloud=>{const box=cloud.closest('section')||cloud.parentNode;
 /* they dangle while on screen: each with its own swing */
 cloud.querySelectorAll('span').forEach((el,i)=>{el.style.setProperty('--sw',(i%2?-1:1)*(1+Math.random()*.8)+'deg');el.style.setProperty('--sd',(4+Math.random()*2).toFixed(2)+'s');el.style.setProperty('--sl',(i*.07).toFixed(2)+'s')});
 if('IntersectionObserver'in window)new IntersectionObserver(es=>cloud.classList.toggle('dangle',es[0].isIntersecting),{threshold:.25}).observe(cloud);
 cloud.querySelectorAll('span').forEach(el=>{let x=0,y=0,vx=0,vy=0,raf=0,drag=false,sx=0,sy=0,lx=0,ly=0,lt=0,lim=null,settle=0;
  const put=()=>{el.style.transform=x||y?`translate(${x}px,${y}px) rotate(${Math.max(-14,Math.min(14,vx*.012))}deg)`:''};
  const bounds=()=>{const b=box.getBoundingClientRect(),r=el.getBoundingClientRect(),hx=r.left-x,hy=r.top-y,m=6;
   return{x0:b.left+m-hx,x1:b.right-m-hx-r.width,y0:b.top+m-hy,y1:b.bottom-m-hy-r.height}};
  const run=()=>{cancelAnimationFrame(raf);let last=performance.now(),still=0,home=false;
   const step=n=>{const dt=Math.min(.032,(n-last)/1000);last=n;
    if(!home){vx*=Math.pow(.18,dt);vy*=Math.pow(.18,dt);x+=vx*dt;y+=vy*dt;
     if(lim){if(x<lim.x0){x=lim.x0;vx=Math.abs(vx)*.7}if(x>lim.x1){x=lim.x1;vx=-Math.abs(vx)*.7}if(y<lim.y0){y=lim.y0;vy=Math.abs(vy)*.7}if(y>lim.y1){y=lim.y1;vy=-Math.abs(vy)*.7}}
     if(Math.hypot(vx,vy)<40){still+=dt;if(still>.5)home=true}}
    else{vx+=(-60*x-11*vx)*dt;vy+=(-60*y-11*vy)*dt;x+=vx*dt;y+=vy*dt}
    put();
    if(home&&Math.hypot(x,y)<.4&&Math.hypot(vx,vy)<2){x=y=vx=vy=0;put();el.classList.remove('drag');return}
    raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
  el.addEventListener('pointerdown',e=>{if(R)return;drag=true;cancelAnimationFrame(raf);el.classList.add('drag');el.setPointerCapture(e.pointerId);lim=bounds();
   sx=e.clientX-x;sy=e.clientY-y;lx=e.clientX;ly=e.clientY;lt=performance.now();vx=vy=0;e.preventDefault()});
  el.addEventListener('pointermove',e=>{if(!drag)return;const n=performance.now(),dt=Math.max(8,n-lt)/1000;
   const nx=Math.max(lim.x0,Math.min(lim.x1,e.clientX-sx)),ny=Math.max(lim.y0,Math.min(lim.y1,e.clientY-sy));
   vx=vx*.4+.6*(e.clientX-lx)/dt;vy=vy*.4+.6*(e.clientY-ly)/dt;lx=e.clientX;ly=e.clientY;lt=n;x=nx;y=ny;put()});
  const up=()=>{if(!drag)return;drag=false;if(performance.now()-lt>90){vx=vy=0}const s=Math.hypot(vx,vy);if(s>2600){vx*=2600/s;vy*=2600/s}run()};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
 });});
})();
;
(()=>{const t=document.querySelector('.chapters .chs');if(t)document.querySelectorAll('.chb').forEach(b=>b.onclick=()=>{const c=t.querySelector('.ch');t.scrollBy({left:(c.offsetWidth+20)*+b.dataset.d,behavior:'smooth'})})})();
;
(()=>{const b=document.querySelector('.scale .bar.play');if(!b)return;const s=()=>b.style.setProperty('--bw',b.clientWidth+'px');s();new ResizeObserver(s).observe(b)})();
;
(()=>{const $=i=>document.getElementById(i);const T=$('fType');if(!T)return;
const CODE={'Corporate workshop':'cw','Studio workshop':'sw','Office pop-up':'op','Corporate gifting':'cg','Individual pottery enquiry':'ip','Made to order':'mo','Something else':'se'};
const ITEM={ip:'Selected product',cg:'Product of interest',sw:'Workshop'};
let auto='';
const sync=()=>{const c=CODE[T.value]||'se';
 document.querySelectorAll('#enqForm [data-for]').forEach(l=>{l.hidden=!l.dataset.for.split(' ').includes(c)});
 if(ITEM[c])$('fItemL').textContent=ITEM[c];
 $('fWhenL').textContent=(c==='mo'||c==='cg')?'Preferred delivery date':'Preferred date';
 if(c==='sw'&&!$('fItem').value)$('fItem').closest('label').hidden=true;
 const solo={sw:['fName'],op:['fWhen'],ip:['fName','fQty'],mo:['fName','fWhen'],se:['fName','fWhen']}[c]||[];
 ['fName','fWhen','fQty'].forEach(i=>$(i).closest('label').classList.toggle('full',solo.includes(i)))};
const setItem=v=>{const f=$('fItem');if(!f.value||f.value===auto)f.value=v||'';auto=v||''};
document.addEventListener('click',e=>{const a=e.target.closest('[data-type]');if(!a)return;
 if(CODE[a.dataset.type]===undefined)return;T.value=a.dataset.type;setItem(a.dataset.note||'');sync();if(ready.classList.contains('on'))build(false)});
T.addEventListener('change',()=>{setItem('');sync();if(ready.classList.contains('on'))build(false)});
const ready=$('ready');const v=i=>{const el=$(i);return el&&!el.closest('label').hidden?el.value.trim():''};
const build=show=>{const c=CODE[T.value]||'se';
 const lines=['Hi Gunjan, found you on the Earth Pottery site.','Looking for: '+T.value,'Name: '+$('fName').value.trim()];
 if(v('fCo'))lines.push('Company: '+v('fCo'));lines.push('Contact: '+$('fContact').value.trim());
 if(c==='cw')lines.push('Group size: '+v('fSize'));
 if(v('fPeople'))lines.push('Number of people: '+v('fPeople'));
 if(v('fItem'))lines.push(($('fItemL').textContent)+': '+v('fItem'));
 if(v('fQty'))lines.push('Quantity: '+v('fQty'));
 if(v('fWhat'))lines.push('What I would like made: '+v('fWhat'));
 if(v('fWhen'))lines.push($('fWhenL').textContent+': '+v('fWhen'));
 if($('fMsg').value.trim())lines.push('Notes: '+$('fMsg').value.trim());
 const txt=lines.join('\n');$('readyText').textContent=txt;
 $('waBtn').href='https://wa.me/917389016805?text='+encodeURIComponent(txt);
 $('mailBtn').href='mailto:gunjan@earthpottery.in?subject='+encodeURIComponent('Enquiry: '+T.value)+'&body='+encodeURIComponent(txt);
 ready.classList.add('on');if(show)ready.scrollIntoView({block:'nearest',behavior:'smooth'})};
$('enqForm').addEventListener('submit',e=>{e.preventDefault();
 const cv=$('fContact').value.trim(),okC=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cv)||cv.replace(/\D/g,'').length>=10;
 const miss=[['fName','your name',!!$('fName').value.trim()],['fContact','a real email or 10-digit phone number',okC]].filter(([i,,ok])=>{$(i).setAttribute('aria-invalid',!ok);return !ok});
 if(miss.length){$('fErr').textContent='Please add '+miss.map(x=>x[1]).join(' and ')+'.';$(miss[0][0]).focus();ready.classList.remove('on');return}
 $('fErr').textContent='';build(false);
 const how=(e.submitter&&e.submitter.dataset.send)||'wa';
 if(how==='mail')location.href=$('mailBtn').href;else window.open($('waBtn').href,'_blank','noopener');
 ready.classList.add('on')});
$('enqForm').addEventListener('input',e=>{if(e.target!==T&&ready.classList.contains('on'))build(false)});
sync();
/* nav: workshops menu, current page marks */
const dds=[...document.querySelectorAll('#mainnav .dd')];
dds.forEach(dd=>dd.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{dd.classList.add('shut');setTimeout(()=>dd.classList.remove('shut'),400)})));
const mark=()=>document.querySelectorAll('#mainnav .ddm a').forEach(a=>a.setAttribute('aria-current',document.body.dataset.page==='collections'&&a.hash===location.hash?'page':'false'));
addEventListener('hashchange',()=>setTimeout(mark,0));mark();
/* offerings: dots on phones, arrows hide when all four fit */
const t=$('chs'),dots=$('chdots');if(t&&dots){const cards=[...t.children];
 cards.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show offering '+(i+1));b.onclick=()=>t.scrollTo({left:c.offsetLeft-t.offsetLeft-parseFloat(getComputedStyle(t).paddingLeft||0),behavior:'smooth'});dots.appendChild(b)});
 const upd=()=>{const x=t.scrollLeft,w=cards[0].offsetWidth+parseFloat(getComputedStyle(t).columnGap||12);let i=Math.round(x/w);if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)i=cards.length-1;[...dots.children].forEach((b,k)=>b.setAttribute('aria-current',k===i))};
 t.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd()}
/* bottom bar stays out of the way of forms and the footer */
const bar=$('mbar'),fb=$('wafab');
document.addEventListener('focusin',e=>{if(e.target.matches('input,select,textarea')){bar&&bar.classList.add('kb')}});
document.addEventListener('focusout',e=>{if(e.target.matches('input,select,textarea')){bar&&bar.classList.remove('kb')}});
const foot=document.querySelector('footer');if(foot&&'IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(x=>{bar&&bar.classList.toggle('ft',x.isIntersecting);fb&&fb.classList.toggle('ft',x.isIntersecting)}),{threshold:0}).observe(foot);
})();
;
(()=>{const f=document.getElementById('wafab');if(!f)return;const u=()=>f.classList.toggle('mini',scrollY>240);addEventListener('scroll',u,{passive:true});addEventListener('hashchange',()=>setTimeout(u,50));u()})();
;
(()=>{const h=document.getElementById('story');if(!h||!('IntersectionObserver' in window))return;new IntersectionObserver(([e])=>document.body.classList.toggle('herov',e.isIntersecting&&!h.hidden),{threshold:.25}).observe(h);addEventListener('hashchange',()=>setTimeout(()=>{if(h.hidden)document.body.classList.remove('herov')},60))})();
;
(()=>{
const $=i=>document.getElementById(i);const y=$('yr');if(y)y.textContent=Math.max(2027,new Date().getFullYear());
const sc=()=>document.body.classList.toggle('scrolled',scrollY>60);addEventListener('scroll',sc,{passive:true});sc();
const sk=document.querySelector('.skip');if(sk)sk.addEventListener('click',e=>{e.preventDefault();const m=$('main-content');m&&m.focus()});
/* phone menu */
const nav=$('mainnav'),mb=$('menuBtn');
if(mb&&!mb.querySelector('.ic-x')){mb.querySelector('svg').classList.add('ic-m');mb.insertAdjacentHTML('beforeend','<svg class="ic-x" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>')}
const sync=()=>{const o=nav.classList.contains('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.classList.toggle('menuopen',o&&innerWidth<=1100)};
new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:['class']});
const close=()=>nav.classList.remove('open');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();mb.focus()}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!nav.contains(e.target)&&!mb.contains(e.target))close()});
addEventListener('hashchange',close);
/* page-aware WhatsApp + Enquire */
const N='917389016805',W=t=>'https://wa.me/'+N+'?text='+encodeURIComponent(t);
const MSG={corporate:["Hi Gunjan, I'd like to plan a team workshop for about __ people.","Corporate workshop"],linkedin:["Hi Gunjan, I'd like to plan a team workshop for about __ people.","Corporate workshop"],nanonets:["Hi Gunjan, I'd like to plan a team workshop for about __ people.","Corporate workshop"],gifting:["Hi Gunjan, I'd like to talk about corporate gifting.","Corporate gifting"],studio:["Hi Gunjan, when is the next Forest & Clay session?","Studio workshop"],"studio-sessions":["Hi Gunjan, when is the next Forest & Clay session?","Studio workshop"],markets:["Hi Gunjan, I'd like to talk about a pop-up market at our office.","Office pop-up"],makers:["Hi Gunjan, which market will you be at next?","Something else"],nature:["Hi Gunjan, I'm interested in a piece from The Nature Collection.","Individual pottery enquiry"],sunset:["Hi Gunjan, I'm interested in a piece from The Sunset Collection.","Individual pottery enquiry"],aqua:["Hi Gunjan, I'm interested in a piece from The Aqua Collection.","Individual pottery enquiry"],collections:["Hi Gunjan, I'm interested in one of your pieces.","Individual pottery enquiry"],custom:["Hi Gunjan, I'd like a custom piece made.","Made to order"]};
const DEF="Hi Gunjan, I found you on earthpottery.in";
let last='';document.addEventListener('click',e=>{const a=e.target.closest('[data-note]');if(a&&a.dataset.note&&a.dataset.type==='Individual pottery enquiry')last='Hi Gunjan, is the '+a.dataset.note+' available?'},true);
 const FT=$('fType');if(FT)FT.addEventListener('change',e=>{if(e.isTrusted)FT.dataset.user='1'});
 const PAGE=document.body.dataset.page;
 const upd=()=>{const h=location.hash.slice(1),enq=h==='enquire',m=MSG[h]||MSG[PAGE];if(m&&!enq)last=m[0];const t=enq&&last?last:m?m[0]:DEF;
 if(m&&!upd.off&&FT&&!FT.dataset.user&&FT.value!==m[1]){FT.value=m[1];FT.dispatchEvent(new Event('change'))}
 upd.off=enq;
 document.querySelectorAll('#wafab,#mbar .wa,.hacts .hwa,a.mwa').forEach(a=>a.href=W(t));
 ['enqTop','enqBar'].forEach(id=>{const a=$(id);if(!a)return;if(m)a.dataset.type=m[1];else delete a.dataset.type});};
addEventListener('hashchange',()=>{upd.off=location.hash==='#enquire';upd()});upd();
})();
;
(()=>{
const R=matchMedia('(prefers-reduced-motion: reduce)');
const G={sunset:'radial-gradient(60vmax 60vmax at 92% 8%,rgba(244,170,110,.16),transparent 60%);--dy:6vh',
 nature:'radial-gradient(70vmax 50vmax at 50% -10%,rgba(140,170,110,.12),transparent 65%)',
 aqua:'radial-gradient(70vmax 50vmax at 50% 110%,rgba(120,175,195,.13),transparent 65%)',
 custom:'radial-gradient(60vmax 45vmax at 50% 110%,rgba(169,84,47,.09),transparent 65%)'};
window.epFx=w=>{if(R.matches||!G[w])return;const o=document.getElementById('fx');if(o)o.remove();
 const d=document.createElement('div');d.id='fx';const g=G[w].split(';');d.innerHTML='<i style="background:'+g[0]+';'+(g[1]||'')+'"></i>';
 document.body.appendChild(d);setTimeout(()=>d.remove(),3600)};
})();
;
(function(){var l=document.getElementById('logoTop');if(!l)return;l.addEventListener('click',function(e){var n=document.getElementById('mainnav');if(n&&n.classList.contains('open')){n.classList.remove('open');var b=document.getElementById('menuBtn');if(b)b.setAttribute('aria-expanded','false');document.body.classList.remove('navopen')}if(document.body.dataset.page==='home'){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}})})();

/* hide the bottom WhatsApp/Enquire bar while a page's first-screen buttons are on screen (30 Dec) */
(()=>{const els=[...document.querySelectorAll('#corporate .cbtns,.sbtns')];if(!els.length||!('IntersectionObserver' in window))return;const on=new Set();
 const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?on.add(e.target):on.delete(e.target));document.body.classList.toggle('ctav',on.size>0)},{threshold:0});
 els.forEach(el=>io.observe(el))})();
/* Sunset story: Gunjan's Instagram-style story, opened from the ring on the Sunset banner (30 Dec) */
(()=>{let ov=null,i=0,n=0,t=0,paused=false,left=0,start=0;const D=4500;
 const wa='https://wa.me/917389016805?text='+encodeURIComponent("Hi Gunjan, I saw the Sunset story and I'd love to know more about the sunset mugs.");
 const build=()=>{ov=document.createElement('div');ov.className='reel';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','The Sunset story');
  ov.innerHTML='<div class="rbox"><div class="rbars">'+Array.from({length:n},()=>'<i><b></b></i>').join('')+'</div><img class="rimg" alt=""><button type="button" class="rx" aria-label="Close">&times;</button><button type="button" class="rp" aria-label="Previous"></button><button type="button" class="rn" aria-label="Next"></button><a class="rcta" href="'+wa+'" target="_blank" rel="noopener">Ask about this mug</a></div>';
  document.body.appendChild(ov);
  ov.querySelector('.rx').onclick=close;ov.querySelector('.rp').onclick=()=>go(i-1);ov.querySelector('.rn').onclick=()=>go(i+1);
  ov.addEventListener('click',e=>{if(e.target===ov)close()});
  const box=ov.querySelector('.rbox');let y0=null;
  box.addEventListener('pointerdown',e=>{y0=e.clientY;paused=true;left=Math.max(0,left-(performance.now()-start));clearTimeout(t);ov.classList.add('hold')});
  const rel=e=>{if(y0===null)return;const dy=e.clientY-y0;y0=null;ov.classList.remove('hold');if(dy>90){close();return}paused=false;run(left)};
  box.addEventListener('pointerup',rel);box.addEventListener('pointercancel',rel);
  for(let k=1;k<=n;k++){const im=new Image();im.src='col/sst'+k+'.jpg'}};
 const bars=()=>ov.querySelectorAll('.rbars b').forEach((b,k)=>{b.style.transition='none';b.style.width=k<i?'100%':'0%'});
 const run=ms=>{clearTimeout(t);const b=ov.querySelectorAll('.rbars b')[i];start=performance.now();left=ms;
  b.style.transition='none';b.style.width=(100*(1-ms/D))+'%';b.offsetWidth;b.style.transition='width '+ms+'ms linear';b.style.width='100%';
  t=setTimeout(()=>{if(i<n-1)go(i+1)},ms)};
 const go=k=>{if(k<0)k=0;if(k>=n){close();return}i=k;ov.querySelector('.rimg').src='col/sst'+(i+1)+'.jpg';
  ov.querySelector('.rimg').alt='Sunset story, part '+(i+1)+' of '+n;ov.classList.toggle('last',i===n-1);bars();run(D)};
 const key=e=>{if(!ov||!ov.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)};
 let back=null;
 function close(){if(!ov)return;clearTimeout(t);ov.classList.remove('on');document.documentElement.style.overflow='';if(back)back.focus()}
 const open=(btn)=>{n=+btn.dataset.reel;back=btn;if(!ov)build();ov.classList.add('on');document.documentElement.style.overflow='hidden';go(0);ov.querySelector('.rx').focus()};
 document.addEventListener('click',e=>{const b=e.target.closest('.sring');if(b){e.preventDefault();e.stopPropagation();open(b)}},true);
 document.addEventListener('keydown',key);
})();
