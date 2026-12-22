(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const add=(tag,cls,html='',ms)=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;document.body.appendChild(e);if(ms)setTimeout(()=>e.remove(),ms);return e};
const pill=document.querySelector('.music-pill');
if(pill){let t;addEventListener('scroll',()=>{pill.classList.add('fx-dim');clearTimeout(t);t=setTimeout(()=>pill.classList.remove('fx-dim'),600)},{passive:true})}
if(calm)return;
// 1. gembok terbuka
const home=document.getElementById('home');
if(home){let locked=home.classList.contains('hidden');
new MutationObserver(()=>{const now=home.classList.contains('hidden');if(locked&&!now){const d=add('div','fx-door','<i></i><i></i><b>🔓</b>',1700);d.setAttribute('aria-hidden','true')}locked=now}).observe(home,{attributes:true,attributeFilter:['class']})}
// 2. amplop
const card=document.querySelector('.pesan-card');
if(card){const env=document.createElement('button');env.type='button';env.className='fx-env';env.setAttribute('aria-label','Buka surat');
card.before(env);card.style.display='none';
env.onclick=()=>{env.classList.add('open');setTimeout(()=>{env.remove();card.style.display='';card.classList.remove('reveal');card.classList.add('fx-rise')},1100)}}
// 4. kartu ruang
document.querySelectorAll('a.card').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();a.classList.add('tap');setTimeout(()=>location.href=a.href,450)}));
addEventListener('pageshow',()=>document.querySelectorAll('.card.tap').forEach(a=>a.classList.remove('tap')));
// 5. hati saat diketuk + bintang jatuh
addEventListener('click',e=>{if(!e.clientX||e.target.closest('a,button'))return;const h=add('span','fx-heart','♥',900);h.style.left=e.clientX-6+'px';h.style.top=e.clientY-12+'px'});
setInterval(()=>{if(document.hidden)return;const s=add('span','fx-star','',1300);s.style.left=Math.random()*60+'vw';s.style.top=Math.random()*35+'vh'},6000);
})();
