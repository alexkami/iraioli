const $=id=>document.getElementById(id);
const V=[["இன்றைய நற்செய்தி — லூக்கா 14:15-24","Gospel · 6:00 AM"],["இன்றைய புனிதர் — புனித மார்ட்டின் தே போரஸ்","Saint · 7:00 AM"],["வேதாகமக் கதை 12 — ஐயாயிரம் பேருக்கு உணவு","Story · 8:00 AM"]];
const th=(i,l)=>`<div class="th g${i%4}" onclick="play(${i})"><span>▶ ${l}</span></div>`;
const vcard=i=>`<div class="vc">${th(i,V[i][1])}<div class="vb"><h3>${V[i][0]}</h3><p>${V[i][1]}</p><div class="row"><button class="w" onclick="play(${i})">▶ பார்க்க</button><button class="lk" onclick="lk(this)">♥ <u>0</u></button><button class="sh" onclick="sh('${i}')">பகிர்</button><button class="lk d" onclick="fav(${i})">+ My List</button></div></div></div>`;
function auto(el,dots,ms){let k=0;setInterval(()=>{if(el.matches(':hover,:active')||!el.offsetParent)return;const n=el.children.length;k=(Math.round(el.scrollLeft/el.clientWidth)+1)%n;el.scrollTo({left:k*el.clientWidth,behavior:'smooth'})},ms);el.onscroll=()=>{const k=Math.round(el.scrollLeft/el.clientWidth);[...dots.children].forEach((d,i)=>d.classList.toggle('on',i==k))}}
/* actions */
function lk(b){const u=b.querySelector('u'),on=b.classList.toggle('d');u.textContent=on?1:0}
function sh(t){const u=location.href;if(navigator.share)navigator.share({title:'இறை ஒளி',url:u}).catch(()=>{});else alert('Share: WhatsApp · Facebook · Copy Link')}
function fav(i){try{const f=JSON.parse(localStorage.getItem('f')||'[]');if(!f.includes(i))f.push(i);localStorage.setItem('f',JSON.stringify(f))}catch(e){}alert('My List இல் சேர்க்கப்பட்டது')}
function play(i){$('pth').className='th g'+(i%4);$('pth').innerHTML='<span>▶ '+V[i][1]+'</span>';$('ptt').textContent=V[i][0];$('pl').classList.add('on')}
function openLive(){window.open('https://www.youtube.com/@IraioliTV','_blank','noopener')}
/* nav */
const N=[['home','🏠','முகப்பு'],['lives','📡','நேரலை'],['bible','📚','பைபிள்'],['prayer','🙏','செபம்'],['more','⚙️','மேலும்']];
$('nv').innerHTML=N.map(n=>`<button id="n_${n[0]}" onclick="go('${n[0]}')"><b>${n[1]}</b>${n[2]}</button>`).join('');
function go(t){location.href=(t=='home'?'index':t)+'.html'}
(()=>{const p=document.body.dataset.p;N.forEach(n=>{const b=$('n_'+n[0]);b&&b.classList.toggle('on',n[0]==p)})})();
