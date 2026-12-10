const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],R=matchMedia("(prefers-reduced-motion:reduce)").matches;
let th;try{th=localStorage.getItem("th")}catch(e){}
const set=t=>{document.documentElement.dataset.theme=t;$$("[data-t]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t==t));try{localStorage.setItem("th",t)}catch(e){}};
set(th||(matchMedia("(prefers-color-scheme:dark)").matches?"ink":"harmattan"));$$("[data-t]").forEach(b=>b.onclick=()=>set(b.dataset.t));
const typeIt=()=>$$(".type").forEach(e=>{const s=e.dataset.s;if(R){e.textContent=s;e.classList.add("d");return}let i=0;const k=setInterval(()=>{e.textContent=s.slice(0,++i);if(i>=s.length){clearInterval(k);e.classList.add("d")}},55)});
const st=$$(".st");if(st.length){let i=0;st[0].classList.add("on");setInterval(()=>{st[i].classList.remove("on");i=(i+1)%st.length;st[i].classList.add("on")},2800)}
const ld=$("#ld"),seen=(()=>{try{return sessionStorage.seen}catch(e){}})();
if(ld&&!seen&&!R){const n=$("b",ld),bar=$("i",ld),t0=performance.now(),D=1100,N=10865;(function f(t){const p=Math.min((t-t0)/D,1),e=1-Math.pow(1-p,3);n.textContent=Math.round(N*e).toLocaleString("en-US");bar.style.width=p*100+"%";if(p<1)requestAnimationFrame(f);else{ld.classList.add("go");try{sessionStorage.seen=1}catch(e){}setTimeout(typeIt,500)}})(t0)}
else{ld&&ld.remove();typeIt()}
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.15});$$(".rv").forEach(e=>io.observe(e));
const c=$("#cur");if(c&&matchMedia("(pointer:fine)").matches){addEventListener("mousemove",e=>{c.style.left=e.clientX+"px";c.style.top=e.clientY+"px"});$$(".card").forEach(e=>{e.onmouseenter=()=>{c.classList.add("v");c.textContent="View"};e.onmouseleave=()=>{c.classList.remove("v");c.textContent=""}})}
