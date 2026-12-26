const $=id=>document.getElementById(id);
const CH='UCcw61DgO4DIsT7SYKlA61DA';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let V=[["இன்றைய நற்செய்தி — மத்தேயு 10:17-22","Gospel · 6:00 AM","PLZbHjIquWOiQ"],["புனித ஸ்தேவான் — முதல் மறைசாட்சி","Saint · 7:00 AM","PLKJJ3Ywb7RMQ"],["கதை 64 — அஞ்சாதீர்கள் என்ற இயேசு","Story · 8:00 AM","PLZ1wtBju5K8E"]];
const R={LIVE:'நேரலை — Iraioli TV',PLZbHjIquWOiQ:'அன்றாட நற்செய்தி',PLKJJ3Ywb7RMQ:'இன்றைய புனிதர்',PLZ1wtBju5K8E:'வேதாகமக் கதைகள்'};
document.head.insertAdjacentHTML('beforeend','<style>.ytw{position:relative;aspect-ratio:16/9;background:#000}.ytw iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.th.im:before,.th.im:after{display:none}.th span{z-index:2}</style>');
const tile=(id,l,i)=>{const ok=/^[\w-]{11}$/.test(id);return `<div class="th g${i%4}${ok?' im':''}" onclick="play('${id}')">${ok?`<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onerror="var p=this.parentNode;this.remove();p.classList.remove('im')">`:''}<span>▶ ${esc(l)}</span></div>`};
const th=(i,l)=>tile(V[i][2],l,i);
const vcard=i=>`<div class="vc">${th(i,V[i][1])}<div class="vb"><h3>${esc(V[i][0])}</h3><p>${V[i][1]}</p><div class="row"><button class="w" onclick="play(${i})">▶ பார்க்க</button><button class="lk" onclick="lk(this)">♥ <u>0</u></button><button class="sh" onclick="sh('${i}')">பகிர்</button><button class="lk d" onclick="fav(${i})">+ My List</button></div></div></div>`;
function auto(el,dots,ms){let k=0;setInterval(()=>{if(el.matches(':hover,:active')||!el.offsetParent)return;const n=el.children.length;k=(Math.round(el.scrollLeft/el.clientWidth)+1)%n;el.scrollTo({left:k*el.clientWidth,behavior:'smooth'})},ms);el.onscroll=()=>{const k=Math.round(el.scrollLeft/el.clientWidth);[...dots.children].forEach((d,i)=>d.classList.toggle('on',i==k))}}
const px=async u=>{const t=await(await fetch(u)).text();const x=new DOMParser().parseFromString(t,'text/xml');return[...x.getElementsByTagName('entry')].map(e=>{const v=e.getElementsByTagNameNS('*','videoId')[0],p=e.getElementsByTagName('published')[0];return[e.getElementsByTagName('title')[0].textContent,v&&v.textContent,p&&p.textContent]})};
async function feed(kind){const key='f_'+kind;try{const c=sessionStorage.getItem(key);if(c)return JSON.parse(c)}catch(e){}
 const u='https://www.youtube.com/feeds/videos.xml?'+kind;
 const ways=[async()=>{const d=await(await fetch('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(u))).json();if(d.status!='ok')throw 0;return d.items.map(x=>[x.title,(x.link.match(/v=([\w-]{11})/)||[])[1],x.pubDate])},()=>px('https://api.allorigins.win/raw?url='+encodeURIComponent(u)),()=>px('https://corsproxy.io/?'+encodeURIComponent(u))];
 for(const w of ways){try{const a=(await w()).filter(x=>x[1]);if(a.length){try{sessionStorage.setItem(key,JSON.stringify(a))}catch(e){}return a}}catch(e){}}
 if(kind.startsWith('playlist_id='))return(await feed('channel_id='+CH)).filter(x=>x[0].includes('கதை'));
 return[]}
let onV=null;
function afterV(){if($('qv'))$('qv').innerHTML=V.map((v,i)=>`<button class="chip" onclick="play(${i})">▶ ${v[1]}</button>`).join('');onV&&onV()}
const ready=(async()=>{const it=await feed('channel_id='+CH);if(it.length){const f=k=>it.find(x=>x[0].includes(k)),lab=['Gospel · 6:00 AM','Saint · 7:00 AM','Story · 8:00 AM'];const daily=[f('நற்செய்தி'),f('புனிதர்'),f('கதை')].map((x,i)=>x?[x[0],lab[i],x[1]]:V[i]);const xmas=it.filter(x=>/கிறிஸ்|christmas/i.test(x[0])).slice(0,3).map(x=>[x[0],'🎄 கிறிஸ்து பிறப்பு',x[1]]);const used=new Set([...xmas,...daily].map(x=>x[2]));const rest=it.filter(x=>!used.has(x[1])).map(x=>[x[0],'Video',x[1]]);V=[...xmas,...daily,...rest].slice(0,6)}V.forEach(v=>R[v[2]]=v[0]);afterV()})();
function closePl(){const p=$('pl');p.classList.remove('on');p.querySelector('.box').innerHTML=''}
$('pl').onclick=closePl;
function play(i){const id=typeof i=='number'?V[i][2]:i,t=R[id]||'';if(id=='LIVE'){openLive();return}let s='';if(/^[\w-]{11}$/.test(id))s=id;else if(id.length>11)s='videoseries?list='+id;
$('pl').querySelector('.box').innerHTML=(s?`<div class="ytw"><iframe src="https://www.youtube-nocookie.com/embed/${s}${s.includes('?')?'&':'?'}autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`:`<div class="th g0"><span>▶ ${esc(t)}</span></div>`)+`<div class="vb"><h3>${esc(t)}</h3>${s?'':'<p>வீடியோ விரைவில் சேர்க்கப்படும்.</p>'}<button class="w" onclick="closePl()" style="width:100%">மூடு</button></div>`;$('pl').classList.add('on')}
function openLive(){window.open('https://www.youtube.com/@IraioliTV/live','_blank','noopener')}
function lk(b){const u=b.querySelector('u'),on=b.classList.toggle('d');u.textContent=on?1:0}
function sh(t){const u=location.href;if(navigator.share)navigator.share({title:'இறை ஒளி',url:u}).catch(()=>{});else alert('Share: WhatsApp · Facebook · Copy Link')}
function fav(i){try{const f=JSON.parse(localStorage.getItem('f')||'[]'),id=V[i][2];if(!f.includes(id))f.push(id);localStorage.setItem('f',JSON.stringify(f));localStorage.setItem('t_'+id,V[i][0])}catch(e){}alert('My List இல் சேர்க்கப்பட்டது')}
const N=[['home','🏠','முகப்பு'],['lives','📡','நேரலை'],['bible','📚','பைபிள்'],['prayer','🙏','செபம்'],['more','⚙️','மேலும்']];
$('nv').innerHTML=N.map(n=>`<button id="n_${n[0]}" onclick="go('${n[0]}')"><b>${n[1]}</b>${n[2]}</button>`).join('');
function go(t){location.href=(t=='home'?'index':t)+'.html'}
(()=>{const p=document.body.dataset.p;N.forEach(n=>{const b=$('n_'+n[0]);b&&b.classList.toggle('on',n[0]==p)})})();
