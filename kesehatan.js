(()=>{
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fall=(c,n=1)=>{if(calm||document.hidden)return;for(let i=0;i<n;i++){const p=document.createElement('span');p.className='petal';p.textContent=c[Math.random()*c.length|0];p.setAttribute('aria-hidden','true');p.style.cssText=`left:${Math.random()*90}vw;animation-duration:${5+Math.random()*4}s;animation-delay:${n>1?Math.random():0}s`;document.body.appendChild(p);setTimeout(()=>p.remove(),11000)}};
setInterval(()=>fall(['🌸','🌷','🤍']),1800);
document.querySelectorAll('.note').forEach(n=>{const a=n.textContent,b=n.dataset.msg;n.onclick=()=>{n.classList.remove('flip');void n.offsetWidth;n.classList.add('flip');setTimeout(()=>n.textContent=n.textContent===a?b:a,calm?0:250)}});
const d=[...document.querySelectorAll('.drops button')],s=document.getElementById('dropMsg');
d.forEach(x=>x.onclick=()=>{x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');const n=d.filter(y=>y.getAttribute('aria-pressed')==='true').length;s.textContent=n===0?'Yuk, mulai dari satu teguk.':n<d.length?`${n} gelas. Pintar, Dede 💧`:'Wah, penuh! Abam bangga 🤍';if(n===d.length)fall(['💧','💗'],20)});
const c=[...document.querySelectorAll('.check input')];
c.forEach(x=>x.addEventListener('change',()=>{if(c.every(y=>y.checked))fall(['🌷','🎉','💗'],30)}));
})();
(()=>{
document.querySelectorAll('section.story').forEach(s=>{const g=document.createElement('div');g.className='garden';g.setAttribute('aria-hidden','true');g.innerHTML=['🌷','🌿','🌼','🌿','🌸'].map(f=>`<span>${f}</span>`).join('');s.after(g)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('kin');io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('.story-card').forEach(c=>io.observe(c));
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const fly=()=>{if(document.hidden)return;const b=document.createElement('span');b.className='fly';b.textContent='🦋';b.setAttribute('aria-hidden','true');b.style.top=20+Math.random()*50+'vh';document.body.appendChild(b);setTimeout(()=>b.remove(),11000)};
setTimeout(fly,1500);setInterval(fly,13000);
})();
