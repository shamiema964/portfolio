(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C={bg:"#FFF9EE",wine:"#6E1423",tomato:"#C8372D",sage:"#9CB08F"};

/* ---------- mini games ---------- */
function snake(box,info){
  const N=16,S=16,cv=document.createElement("canvas");cv.width=cv.height=N*S;cv.className="arc-cv";box.appendChild(cv);
  const ctx=cv.getContext("2d");let sn,dir,nd,food,score,timer,over,best=0;
  const place=()=>{do{food={x:Math.random()*N|0,y:Math.random()*N|0}}while(sn.some(p=>p.x==food.x&&p.y==food.y))};
  const say=()=>info("score "+score+" \u00B7 best "+best);
  const draw=()=>{ctx.fillStyle=C.bg;ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle=C.tomato;ctx.fillRect(food.x*S+2,food.y*S+2,S-4,S-4);
    sn.forEach((p,i)=>{ctx.fillStyle=i?C.wine:C.sage;ctx.fillRect(p.x*S+1,p.y*S+1,S-2,S-2)});
    if(over){ctx.fillStyle="rgba(110,20,35,.88)";ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle="#fff";ctx.font="15px 'Special Elite',monospace";ctx.textAlign="center";ctx.fillText("game over. tap to retry",cv.width/2,cv.height/2)}};
  const tick=()=>{dir=nd;const h={x:sn[0].x+dir[0],y:sn[0].y+dir[1]};
    if(h.x<0||h.y<0||h.x>=N||h.y>=N||sn.some(p=>p.x==h.x&&p.y==h.y)){over=true;clearInterval(timer);best=Math.max(best,score);say();draw();return}
    sn.unshift(h);if(h.x==food.x&&h.y==food.y){score++;place();say()}else sn.pop();draw()};
  const start=()=>{clearInterval(timer);sn=[{x:8,y:8},{x:7,y:8},{x:6,y:8}];dir=nd=[1,0];over=false;score=0;place();say();draw();timer=setInterval(tick,115)};
  const turn=d=>{if(over){start();return}if(d[0]!==-dir[0]||d[1]!==-dir[1])nd=d};
  cv.addEventListener("click",()=>over&&start());
  const pad=document.createElement("div");pad.className="arc-pad";
  [["\u25B2",[0,-1],"up"],["\u25C0",[-1,0],"left"],["\u25B6",[1,0],"right"],["\u25BC",[0,1],"down"]].forEach(([l,d,n])=>{const b=document.createElement("button");b.textContent=l;b.className="p-"+n;b.setAttribute("aria-label",n);b.addEventListener("click",()=>turn(d));pad.appendChild(b)});
  box.appendChild(pad);
  const K={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
  return{start,stop:()=>clearInterval(timer),key:e=>{const d=K[e.key];if(d){e.preventDefault();turn(d)}}};
}
function memory(box,info){
  const sy=["\u2726","\u2605","\u2733","\u25CF","\u271A","\u25C6"];let first,lock,moves,found;
  const g=document.createElement("div");g.className="arc-mem";box.appendChild(g);
  const start=()=>{g.innerHTML="";moves=0;found=0;first=null;lock=false;info("moves 0");
    [...sy,...sy].sort(()=>Math.random()-.5).forEach(s=>{const b=document.createElement("button");b.className="mc";b.setAttribute("aria-label","card");b.textContent="?";
      b.addEventListener("click",()=>{if(lock||b.classList.contains("up"))return;b.classList.add("up");b.textContent=s;
        if(!first){first=b;return}moves++;info("moves "+moves);
        if(first.textContent===s){found++;first=null;if(found===6)info("done in "+moves+" moves! tap restart")}
        else{lock=true;const a=first;first=null;setTimeout(()=>{a.classList.remove("up");a.textContent="?";b.classList.remove("up");b.textContent="?";lock=false},650)}});
      g.appendChild(b)})};
  return{start,stop(){},key(){}};
}
function whack(box,info){
  const g=document.createElement("div");g.className="arc-whack";box.appendChild(g);let t,tm,score=0,left=0,hole=-1;
  const holes=[...Array(9)].map((_,i)=>{const b=document.createElement("button");b.className="hole";b.setAttribute("aria-label","hole");
    b.addEventListener("click",()=>{if(i===hole&&left>0){score++;hole=-1;b.classList.remove("bug");info("squashed "+score+" \u00B7 "+left+"s")}});g.appendChild(b);return b});
  const stop=()=>{clearInterval(t);clearInterval(tm)};
  const start=()=>{stop();score=0;left=20;hole=-1;holes.forEach(h=>h.classList.remove("bug"));info("squash the bugs! 20s");
    tm=setInterval(()=>{left--;info("squashed "+score+" \u00B7 "+left+"s");if(left<=0){stop();holes.forEach(h=>h.classList.remove("bug"));info("time! you squashed "+score+" bugs")}},1000);
    t=setInterval(()=>{holes.forEach(h=>h.classList.remove("bug"));hole=Math.random()*9|0;holes[hole].classList.add("bug")},650)};
  return{start,stop,key(){}};
}
function mount(root){
  root.classList.add("arc");root.tabIndex=0;
  root.innerHTML='<div class="arc-tabs"><button data-g="snake" class="on">Snake</button><button data-g="memory">Memory</button><button data-g="whack">Bug squash</button><button class="arc-re" aria-label="Restart">&#8635;</button></div><div class="arc-stage"></div><p class="arc-info" role="status"></p>';
  const stage=$(".arc-stage",root),info=x=>$(".arc-info",root).textContent=x;let cur;
  const load=n=>{if(cur)cur.stop();stage.innerHTML="";cur={snake,memory,whack}[n](stage,info);cur.start();$$("[data-g]",root).forEach(b=>b.classList.toggle("on",b.dataset.g===n))};
  root.addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(b){load(b.dataset.g);return}if(e.target.closest(".arc-re"))cur.start()});
  root.addEventListener("pointerdown",()=>root.focus({preventScroll:true}));
  root.addEventListener("keydown",e=>cur&&cur.key(e));
  load("snake");return{start:()=>cur.start(),stop:()=>cur.stop()};
}
const inline=$("#arcade-inline");
if(inline)mount(inline);
else{
  const btn=document.createElement("button"),panel=document.createElement("div");
  btn.className="arc-launch";btn.innerHTML="&#10022; Play a game";btn.setAttribute("aria-expanded","false");
  panel.className="arc-panel";document.body.append(panel,btn);let m;
  btn.addEventListener("click",()=>{const open=!panel.classList.contains("show");panel.classList.toggle("show",open);btn.setAttribute("aria-expanded",open);
    btn.innerHTML=open?"&times; Close":"&#10022; Play a game";if(open){m?m.start():m=mount(panel)}else m&&m.stop()});
}

/* ---------- introvert flip cards ---------- */
$$(".flip").forEach(b=>b.addEventListener("click",()=>b.classList.toggle("on")));

/* ---------- discount wheel ---------- */
const wh=$("#wheel");
if(wh){const P=[5,10,15,20,10,15];let rot=0,done=false;
  $("#spin").addEventListener("click",function(){if(done)return;done=true;this.disabled=true;
    const i=Math.random()*6|0,c=i*60+30;rot+=360*6+((360-c)-(rot%360)+360)%360;wh.style.transform="rotate("+rot+"deg)";
    setTimeout(()=>{const p=P[i],code="SHAMI"+p;
      $("#prize").innerHTML="You won <b>"+p+"% off</b>! Your code: <b>"+code+"</b>";
      $$(".price[data-p]").forEach(el=>{const v=+el.dataset.p;el.innerHTML="From <s>$"+v+"</s> $"+(v*(1-p/100)).toFixed(v<20?2:0)+" <small>/ "+el.dataset.u+"</small>"});
      const m=$("#m");if(m)m.value="Discount code: "+code+"\n";
      document.body.dispatchEvent(new MouseEvent("click",{bubbles:true}));
    },4400)})}

/* background video: respect reduced motion, retry play if blocked */
const rv=$(".reel video");
if(rv){if(matchMedia("(prefers-reduced-motion:reduce)").matches){rv.removeAttribute("autoplay");rv.pause()}else{const p=rv.play();if(p&&p.catch)p.catch(()=>{})}}
})();

(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* skip link + back to top */
const m=$("main");if(m){m.id="main";const a=document.createElement("a");a.className="skip";a.href="#main";a.textContent="Skip to content";document.body.prepend(a)}
const up=document.createElement("button");up.className="totop";up.setAttribute("aria-label","Back to top");up.innerHTML="&uarr;";document.body.appendChild(up);
up.addEventListener("click",()=>scrollTo({top:0,behavior:"smooth"}));
addEventListener("scroll",()=>up.classList.toggle("show",scrollY>700),{passive:true});
/* edits arrows */
const ed=$(".edits");
if(ed){$(".ed-prev").addEventListener("click",()=>ed.scrollBy({left:-300,behavior:"smooth"}));$(".ed-next").addEventListener("click",()=>ed.scrollBy({left:300,behavior:"smooth"}))}
/* project filter */
const chips=$$(".fchip");
chips.forEach(c=>c.addEventListener("click",()=>{chips.forEach(x=>x.classList.toggle("on",x===c));const f=c.dataset.f;
  $$("[data-cat]").forEach(el=>{const ok=f==="all"||el.dataset.cat.split(" ").includes(f);el.style.display=ok?"":"none";
    if(ok){el.classList.add("in");el.classList.remove("popin");void el.offsetWidth;el.classList.add("popin")}})}));
})();

(function(){
const d=document.querySelector(".draw");
if(d){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){d.classList.add("in");o.disconnect()}}),{threshold:.15});o.observe(d)}
})();
