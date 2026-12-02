const counter=document.querySelector('#scienceVisitorCount');
const box=document.querySelector('.science-visitor-counter');
const fallback=5342;
fetch('https://api.counterapi.dev/v1/science-squad/visits/up',{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject()).then(data=>{const value=Number(data.count||data.value||fallback);counter.textContent=Math.max(fallback,value).toLocaleString('en-US')}).catch(()=>{counter.textContent=fallback.toLocaleString('en-US');box?.classList.add('offline')});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const items=document.querySelectorAll('.science-hub-intro,.hub-grade,.hub-community');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});items.forEach((item,index)=>{item.classList.add('science-reveal');item.style.setProperty('--delay',`${Math.min(index,3)*100}ms`);observer.observe(item)})}
