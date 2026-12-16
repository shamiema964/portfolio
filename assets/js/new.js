(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const page=(location.pathname.split("/").pop()||"index.html").toLowerCase();
const canHover=matchMedia("(hover:hover)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches;

/* nav + footer + progress bar */
const links=[["index.html","Home"],["about.html","About"],["projects.html","Projects"],["games.html","Games"],["services.html","Services"],["#mail","Contact"]];
document.body.insertAdjacentHTML("afterbegin",'<div id="prog"></div><nav><a href="index.html" class="logo">Shamiema</a><ul>'+
  links.map(l=>'<li><a href="'+l[0]+'"'+(l[0]===page?' class="on"':'')+'>'+l[1]+'</a></li>').join("")+'</ul></nav>');
document.body.insertAdjacentHTML("beforeend",'<footer><p class="find">Find me online: <a href="https://www.linkedin.com/in/shamiema-shahzad-34aa19311/" target="_blank" rel="noopener noreferrer">LinkedIn</a> &middot; <a href="https://github.com/shamiema964" target="_blank" rel="noopener noreferrer">GitHub</a> &middot; <a href="https://www.etsy.com/shop/TheMimiMuse" target="_blank" rel="noopener noreferrer">Etsy shop</a> &middot; <a href="assets/files/Shamiema-Shahzad-CV.pdf" download>CV</a> &middot; <a href="mailto:shamiemashahzad454@gmail.com">Email</a></p>&copy; Shamiema Shahzad &middot; Lahore, Pakistan</footer>');
addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;$("#prog").style.width=(h>0?scrollY/h*100:0)+"%"},{passive:true});

/* envelope + vintage form (any page with #mail-slot) */
const slot=$("#mail-slot");
if(slot){
  slot.innerHTML='<section class="wrap" id="mail"><h2 class="t"><small>drop me a line</small>Send a letter</h2>'+
  '<div class="stage" id="stage"><div class="env-back"></div><div class="flap"></div>'+
  '<div class="lclip"><form class="letter" id="letter"><h3>Correspondence Form <small>No. 0042</small></h3><span class="rcv" aria-hidden="true">RECEIVED</span>'+
  '<input type="hidden" name="access_key" value="c1b374c6-5b52-4a13-9501-91f88385e10e"><input type="hidden" name="from_name" value="Portfolio Website"><input type="checkbox" name="botcheck" style="display:none" tabindex="-1">'+
  '<label for="n">Name</label><input id="n" name="name" required autocomplete="name">'+
  '<label for="e">Email</label><input id="e" type="email" name="email" required autocomplete="email">'+
  '<label for="sv">Regarding</label><select id="sv" name="service"><option>Project Mentoring</option><option>Shopify Store Developer</option><option>Video Editing</option><option>Custom Job</option></select>'+
  '<label for="m">Message</label><textarea id="m" name="message" rows="4" required></textarea>'+
  '<button class="btn main" type="submit" id="send">Post this letter</button><p id="st" role="status"></p></form></div>'+
  '<div class="pocket"></div><div class="post">POST<br>PAID</div><div class="pm">LAHORE<br>PK<br>2026</div>'+
  '<button class="seal" id="seal" aria-expanded="false" aria-controls="letter" aria-label="Break the seal and open the envelope">S</button></div>'+
  '<p class="reach">Or email <a href="mailto:shamiemashahzad454@gmail.com">shamiemashahzad454@gmail.com</a></p></section>';
  const stage=$("#stage");let t;
  const open=()=>{if(stage.classList.contains("open"))return;stage.classList.add("open");$("#seal").setAttribute("aria-expanded","true");
    t=setTimeout(()=>stage.classList.add("out"),1500);setTimeout(()=>$("#n").focus({preventScroll:true}),1700)};
  $("#seal").addEventListener("click",open);
  $$(".flap,.pocket,.env-back",stage).forEach(el=>el.addEventListener("click",open));
  $$("[data-service]").forEach(a=>a.addEventListener("click",()=>{$("#sv").value=a.dataset.service;open()}));
  const f=$("#letter"),st=$("#st"),sb=$("#send");
  f.addEventListener("submit",async ev=>{ev.preventDefault();sb.disabled=true;sb.textContent="Posting...";st.textContent="";
    const d=new FormData(f);d.set("subject","Portfolio inquiry: "+d.get("service"));
    try{const j=await(await fetch("https://api.web3forms.com/submit",{method:"POST",body:d})).json();if(!j.success)throw 0;
      st.textContent="Posted! I will reply soon.";st.style.color="#2f6b3a";f.reset()}
    catch(_){st.textContent="Could not send. Please email me directly.";st.style.color="#a82a25"}
    sb.disabled=false;sb.textContent="Post this letter"});
}

/* ticker */
const tk=$("#tk");
if(tk){const w=["Next.js","TypeScript","Python","PostgreSQL","LLMs & RAG","Raspberry Pi","Shopify","Video editing"];
  tk.innerHTML=(w.map(x=>x+" <span>&#10033;</span>").join(" ")+" ").repeat(4)}

/* rotating role */
const role=$("#role");
if(role){const r=["full-stack web developer","AI & LLM builder","robotics tinkerer","Shopify developer","video editor"];let i=0;
  setInterval(()=>{role.style.opacity=0;setTimeout(()=>{i=(i+1)%r.length;role.textContent=r[i];role.style.opacity=1},350)},2800)}

/* reveal on scroll + count-up */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add("in");io.unobserve(el);
  if(el.dataset.n){const end=parseFloat(el.dataset.n),dec=el.dataset.n.includes(".")?2:0,s=performance.now();
    const step=n=>{const k=Math.min((n-s)/1200,1);el.firstChild.textContent=(end*k).toFixed(dec)+(el.dataset.suf||"");if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}),{threshold:.2});
$$(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+"ms";io.observe(el)});
$$("[data-n]").forEach(el=>io.observe(el));

})();

(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches,hover=matchMedia("(hover:hover)").matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.25});
$$("h2.t,.band,.stat").forEach((el,i)=>{if(el.classList.contains("band"))el.style.transitionDelay=(i%4)*120+"ms,"+(i%4)*120+"ms,0s";io.observe(el)});

/* hero name: letters pop in one by one */
const h1=$(".hero h1");
if(h1&&!reduced){const t=h1.textContent;h1.setAttribute("aria-label",t);let i=0;
  h1.innerHTML=t.split(" ").map(w=>'<span class="w" aria-hidden="true">'+[...w].map(c=>'<span class="ch" style="--i:'+(i++)+'">'+c+'</span>').join("")+'</span>').join(" ")}

/* badge: drag it and it swings back like a real lanyard */
const pivot=$(".pivot"),card=$(".pivot .card");
if(pivot&&card&&!reduced){
  card.insertAdjacentHTML("afterend","");
  $(".badge-wrap").insertAdjacentHTML("beforeend",'<span class="drag-hint" aria-hidden="true">psst, drag my badge</span>');
  let a=0,w=0,drag=false,raf;
  const set=v=>pivot.style.transform="rotate("+v.toFixed(2)+"deg)";
  card.addEventListener("pointerdown",e=>{drag=true;cancelAnimationFrame(raf);pivot.style.animation="none";card.setPointerCapture(e.pointerId)});
  card.addEventListener("pointermove",e=>{if(!drag)return;const r=pivot.getBoundingClientRect();
    a=Math.max(-40,Math.min(40,(e.clientX-(r.left+r.width/2))/5));set(a)});
  const release=()=>{if(!drag)return;drag=false;w=0;
    (function spring(){w+=-0.05*a;w*=.95;a+=w;set(a);
      if(Math.abs(a)>.15||Math.abs(w)>.05)raf=requestAnimationFrame(spring);else{pivot.style.transform="";pivot.style.animation=""}})()};
  card.addEventListener("pointerup",release);card.addEventListener("pointercancel",release);
}

/* ticker speeds up and flips direction with your scroll */
const tk=$("#tk");
if(tk&&!reduced){tk.style.animation="none";let x=0,last=scrollY,v=0,dir=1;
  (function loop(){const dy=scrollY-last;last=scrollY;if(dy)dir=dy>0?1:-1;v+=(Math.min(Math.abs(dy),40)-v)*.1;
    x-=dir*(.8+v*.5);const half=tk.scrollWidth/2;if(x<=-half)x+=half;if(x>0)x-=half;
    tk.style.transform="translateX("+x+"px)";requestAnimationFrame(loop)})()}

/* floating background shapes with scroll parallax */
if(!reduced){const sh=["\u2726","\u2605","\u2733","\u25CF","\u271A","\u25EF"],col=["#F3C9C4","#9CB08F","#C8372D","#F3C9C4","#6E1423","#9CB08F"],els=[];
  for(let i=0;i<9;i++){const s=document.createElement("span");s.className="bg-shape";s.textContent=sh[i%6];
    s.style.cssText="left:"+(4+(i*11)%90)+"%;top:"+(6+(i*23)%80)+"%;color:"+col[i%6]+";font-size:"+(22+(i%4)*12)+"px;opacity:.55;animation-duration:"+(18+i*3)+"s";
    s.dataset.sp=(.04+(i%5)*.03)*(i%2?1:-1);document.body.appendChild(s);els.push(s)}
  addEventListener("scroll",()=>els.forEach(s=>s.style.transform="translateY("+(scrollY*s.dataset.sp).toFixed(1)+"px)"),{passive:true})}

if(!reduced)document.addEventListener("click",e=>{if(!e.target.closest(".btn,.seal,.band,.cutout"))return;
  const ch=["\u2726","\u2605","\u2733","\u25CF"],cl=["#C8372D","#6E1423","#9CB08F","#F3C9C4"];
  for(let i=0;i<16;i++){const s=document.createElement("span");s.className="confetti";s.textContent=ch[i%4];s.style.color=cl[i%4];
    s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";document.body.appendChild(s);
    const ang=Math.random()*6.28,d=60+Math.random()*90;
    s.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate("+Math.cos(ang)*d+"px,"+(Math.sin(ang)*d+40)+"px) rotate("+(Math.random()*360)+"deg) scale(.3)",opacity:0}],{duration:900,easing:"cubic-bezier(.1,.8,.3,1)"}).onfinish=()=>s.remove()}});
})();

(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* folders: tap to open a note with the projects inside */
const close=()=>$$(".fw.open").forEach(x=>{x.classList.remove("open");$(".fold",x).setAttribute("aria-expanded","false")});
$$(".fw").forEach(f=>$(".fold",f).addEventListener("click",e=>{e.stopPropagation();const o=!f.classList.contains("open");close();
  if(o){f.classList.add("open");$(".fold",f).setAttribute("aria-expanded","true")}}));
document.addEventListener("click",e=>{if(!e.target.closest(".fw"))close()});
/* sticker jumps when clicked */
const c=$(".cutout");if(c)c.addEventListener("click",()=>{c.classList.remove("jump");void c.offsetWidth;c.classList.add("jump")});
})();
