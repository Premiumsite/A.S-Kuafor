const navbar=document.getElementById('navbar');
const menu=document.getElementById('menu');
const navlinks=document.getElementById('navlinks');
const particles=document.getElementById('particles');

window.addEventListener('scroll',()=>navbar.classList.toggle('scrolled',window.scrollY>40));

menu.addEventListener('click',()=>navlinks.classList.toggle('open'));
document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>navlinks.classList.remove('open')));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add('show');
  });
},{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

for(let i=0;i<115;i++){
  const p=document.createElement('span');
  p.className='particle';
  p.style.left=Math.random()*100+'%';
  p.style.animationDuration=(8+Math.random()*14)+'s';
  p.style.animationDelay=(-Math.random()*18)+'s';
  p.style.opacity=(.22+Math.random()*.72).toFixed(2);
  const s=2+Math.random()*4;
  p.style.width=s+'px';
  p.style.height=s+'px';
  particles.appendChild(p);
}

const counters=document.querySelectorAll('[data-count]');
const counterObs=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const el=entry.target;
    const target=parseFloat(el.dataset.count);
    let cur=0;
    const step=target/60;
    const timer=setInterval(()=>{
      cur+=step;
      if(cur>=target){cur=target;clearInterval(timer)}
      el.textContent=target%1?cur.toFixed(1):Math.round(cur);
    },22);
    counterObs.unobserve(el);
  });
},{threshold:.65});
counters.forEach(c=>counterObs.observe(c));
