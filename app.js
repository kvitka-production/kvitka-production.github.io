(() => {
const C = window.SITE, W = window.WORKS, $ = s => document.querySelector(s);
let lang = "en";
try{ lang = localStorage.lang || (navigator.language.startsWith("uk") ? "uk" : "en"); }catch{}
if(!I18N[lang]) lang = "en";
let T = I18N[lang], S = {...C, ...C[lang]};
const ORDER = {photo:["commercial","art","portrait"], video:["art","clips","commercial"]};
// Каждая работа: {type,cat,id,w,h,title}
const list = (t,c) => W[t][c].map((x,i) => ({type:t,cat:c,id:x[0],w:x[1],h:x[2],title:x[3]||`${T.cats[c]} ${String(i+1).padStart(2,"0")}`}));
const find = (t,c,id) => list(t,c).find(x => x.id === id);
const pic = (o,s="s") => o.type === "photo" ? `media/photo/${o.cat}/${o.id}-${s}.jpg` : `media/video/${o.cat}/${o.id}.jpg`;
const mp4 = o => `media/video/${o.cat}/${o.id}.mp4`;
const img = (o,sizes,lazy=true) => `<img src="${pic(o)}" ${o.type==="photo"?`srcset="${pic(o)} ${Math.round(Math.min(900,900*o.w/o.h))}w, ${pic(o,"l")} ${o.w}w" sizes="${sizes}"`:""} width="${o.w}" height="${o.h}" alt="${o.title}, ${T.types[o.type].toLowerCase()}" ${lazy?'loading="lazy"':""} decoding="async">`;
const count = t => ORDER[t].reduce((n,c) => n + W[t][c].length, 0);
const nick = u => "@"+u.replace(/\/$/,"").split("/").pop().replace("@","");
const social = () => [["Instagram",S.instagram],["Instagram",S.instagram2],["Telegram",S.telegram && "https://t.me/"+S.telegram.replace("@","")],["YouTube",S.youtube],["Vimeo",S.vimeo],["TikTok",S.tiktok]].filter(x => x[1]);

let current = [], heroTimer = 0;
const tile = (o,i,extra="") => `<button class="tile ${o.type==="video"?"play":""}" data-i="${i}" style="--r:${o.w}/${o.h}" aria-label="${T.open} ${o.title}">${img(o,extra||"25vw")}</button>`;

/* ---------- страницы ---------- */
function home(){
  const H = W.home.hero.map(a => a[1]==="me" ? {type:"photo",cat:"me",id:a[2],w:2000,h:2000,title:"Kvitka Production"} : find(...a));
  const [dp,dv] = [find(...W.home.photo), find(...W.home.video)];
  const door = (t,o,title) => `<div class="tile door"><a class="cover" href="#/${t}" aria-label="${T.types[t]}">${img(o,"(max-width:860px) 100vw, 50vw")}</a><div class="cap"><h2>${title}</h2><div class="links">${ORDER[t].map(c=>`<a href="#/${t}/${c}">${T.cats[c]}</a>`).join("")}</div></div></div>`;
  $("#main").innerHTML = `
  <section class="hero">${H.map((o,i)=>`<div class="slide ${i?"":"on"} ${o.cat==="me"?"me":""}">${img(o,"100vw",i>0)}</div>`).join("")}
    <div class="hero-in"><h1><b>KVITKA</b>PRODUCTION</h1><p class="tag">${T.tag[0]} <em>${T.tag[1]}</em></p><p class="t">${S.heroText}</p><a class="more" href="#/photo">${T.explore} <span>→</span></a></div>
    <button class="count" aria-label="${T.next}"><b>01</b><span>0${H.length}</span></button></section>
  <section class="doors" aria-label="${T.types.photo}, ${T.types.video}">${door("photo",dp,T.types.photo)}${door("video",dv,T.types.video)}</section>
  <section class="split"><div class="pic">${img(find(...W.home.about),"(max-width:860px) 100vw, 50vw")}</div><div class="txt"><h2>${S.aboutTitle}</h2><p class="lead">${S.aboutLead}</p><p class="b">${S.aboutText}</p><a class="more" href="#/contact">${T.contact} <span>→</span></a></div></section>
  <section class="sec"><div class="bar"><h2>${T.selected}</h2><div class="tabs" id="filter">${["all","portrait","commercial","art","video"].map(f=>`<button data-f="${f}">${f==="all"?T.all:f==="video"?T.types.video:T.cats[f]}</button>`).join("")}</div></div><div class="sel" id="sel"></div></section>`;
  const pick = f => f==="all" ? W.home.selected.map(a=>find(...a)) : f==="video" ? ORDER.video.flatMap(c=>list("video",c)).slice(0,10) : list("photo",f).slice(0,10);
  const show = f => { current = pick(f); $("#sel").innerHTML = current.map((o,i)=>tile(o,i,"(max-width:860px) 50vw, 20vw")).join(""); document.querySelectorAll("#filter button").forEach(b=>{b.classList.toggle("on",b.dataset.f===f);b.setAttribute("aria-pressed",b.dataset.f===f)}); };
  $("#filter").onclick = e => e.target.dataset.f && show(e.target.dataset.f);
  show("all");
  let n = 0; const slides = document.querySelectorAll(".slide");
  const step = () => { slides[n].classList.remove("on"); n=(n+1)%slides.length; slides[n].classList.add("on"); $(".count b").textContent="0"+(n+1); };
  const auto = () => { clearInterval(heroTimer); if(!matchMedia("(prefers-reduced-motion:reduce)").matches) heroTimer=setInterval(step,6000); };
  $(".count").onclick = () => { step(); auto(); }; auto();
}
function landing(t){
  $("#main").innerHTML = `<section class="page"><h1>${T.types[t]}</h1><p class="n">${T.n(count(t),t)}. ${T.choose}</p><div class="cats">${ORDER[t].map(c=>{const o=find(t,c,W.covers[t][c]);return `<a class="tile" href="#/${t}/${c}">${img(o,"(max-width:860px) 100vw, 33vw",false)}<div class="cap"><h3>${T.cats[c]}</h3><small>${T.n(W[t][c].length,t)}</small></div></a>`}).join("")}</div></section>`;
}
const getView = () => { try{return localStorage.view||"feed"}catch{return "feed"} };
function category(t,c){
  current = list(t,c);
  const next = ORDER[t][(ORDER[t].indexOf(c)+1)%ORDER[t].length], other = t==="photo"?"video":"photo";
  $("#main").innerHTML = `<section class="page"><h1>${T.cats[c]}</h1><p class="n">${T.n(current.length,t)}</p>
  <div class="sticky"><div class="tabs">${ORDER[t].map(k=>`<a href="#/${t}/${k}" class="${k===c?"on":""}" ${k===c?'aria-current="page"':""}>${T.cats[k]}</a>`).join("")}</div><div class="views"><button data-v="feed">${T.feed}</button><button data-v="grid">${T.grid}</button></div></div>
  <div id="works"></div><div class="nextcat"><a class="more" href="#/${other}">${T.types[other]}</a><a class="more" href="#/${t}/${next}">${T.cats[next]} <span>→</span></a></div></section>`;
  const draw = v => {
    const el = $("#works"); el.className = v;
    el.innerHTML = v==="grid" ? current.map((o,i)=>tile(o,i,"(max-width:860px) 50vw, 25vw")).join("") : current.map((o,i)=>`<figure class="${t==="video"?"v":""}" style="--r:${(o.w/o.h).toFixed(4)}">${t==="photo"?`<button class="ph" data-i="${i}" aria-label="${T.open} ${o.title}">${img(o,"(max-width:860px) 100vw, 1180px",i>1)}</button>`:`<video controls playsinline preload="none" poster="${pic(o)}" src="${mp4(o)}" aria-label="${o.title}"></video>`}<figcaption><span>${o.title}</span><span>${i+1} / ${current.length}</span></figcaption></figure>`).join("");
    document.querySelectorAll(".views button").forEach(b=>{b.classList.toggle("on",b.dataset.v===v);b.setAttribute("aria-pressed",b.dataset.v===v)});
  };
  $(".views").onclick = e => { const v=e.target.dataset.v; if(v){ try{localStorage.view=v}catch{} draw(v); } };
  draw(getView());
}
function contact(){
  const rows = [[T.email,S.email,"mailto:"+S.email],[T.phone,S.phone,"tel:"+S.phone.replace(/[^+\d]/g,"")]].filter(r=>r[1]).concat(social().map(([n,u])=>[n,nick(u),u]));
  $("#main").innerHTML = `<section class="page"><h1>${T.work}</h1><p class="n">${T.tell}</p><div class="contact">${rows.map(r=>`<a href="${r[2]}" ${r[2].startsWith("http")?'target="_blank" rel="noopener"':""}><span>${r[0]}</span>${r[1]}</a>`).join("")}</div></section>`;
}
function about(){
  $("#main").innerHTML = `<section class="page" style="padding-left:0;padding-right:0;min-height:0"><div class="split" style="margin-top:0"><div class="pic">${img(find(...W.home.about),"(max-width:860px) 100vw, 50vw",false)}</div><div class="txt"><h1 style="font-size:clamp(24px,2.6vw,38px)">${S.aboutTitle}</h1><p class="lead">${S.aboutLead}</p><p class="b">${S.aboutText}</p><a class="more" href="#/contact">${T.contact} <span>→</span></a></div></div></section>`;
}

/* ---------- каркас ---------- */
function chrome(t,c){
  const on = b => b?"on":"";
  $("#nav").innerHTML = ["photo","video"].map(k=>`<div class="it"><a href="#/${k}" class="${on(t===k)}">${T.types[k]}</a><div class="sub">${ORDER[k].map(x=>`<a href="#/${k}/${x}" class="${on(t===k&&c===x)}">${T.cats[x]}</a>`).join("")}</div></div>`).join("") + `<div class="it"><a href="#/about" class="${on(t==="about")}">${T.about}</a></div><div class="it"><a href="#/contact" class="${on(t==="contact")}">${T.contact}</a></div><a class="btn" href="#/contact">${T.work}</a>`;
  $("#footer").innerHTML = `${t==="contact"?"":`<div class="cta">${img(find(...W.home.cta),"50vw")}<div class="in"><h2>${T.cta}</h2><p>${T.ctaText}</p><a class="btn" href="#/contact">${T.contactUs} <span>→</span></a></div></div>`}<div class="foot"><a class="logo" href="#/" aria-label="${T.home}"><span><b>KVITKA</b><i>PRODUCTION</i></span></a><div class="links">${social().map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener" ${n==="Instagram"?`class="nick" aria-label="Instagram ${nick(u)}"`:""}>${n==="Instagram"?nick(u):n}</a>`).join("")}</div></div>`;
}
const menu = o => { $("#top").classList.toggle("open",o); $("#burger").setAttribute("aria-expanded",o); document.body.classList.toggle("lock",o); };
$("#burger").onclick = () => menu(!$("#top").classList.contains("open"));
const solid = () => $("#top").classList.toggle("solid", scrollY>30);
addEventListener("scroll",solid,{passive:true});
let first = true;
function route(){
  if(location.hash==="#main") return;
  clearInterval(heroTimer); closeLb(); menu(false);
  const [t,c] = location.hash.replace(/^#\/?/,"").split("/");
  if(ORDER[t]) ORDER[t].includes(c) ? category(t,c) : landing(t);
  else if(t==="about") about(); else if(t==="contact") contact(); else home();
  chrome(t,c);
  document.title = ORDER[t] ? `${T.cats[c] ? T.title(T.cats[c],T.types[t]) : T.types[t]} — Kvitka Production` : T.page;
  scrollTo(0,0); solid(); if(!first) $("#main").focus({preventScroll:true}); first=false;
}
// играет только одно видео
document.addEventListener("play",e=>document.querySelectorAll("video").forEach(v=>v!==e.target&&v.pause()),true);

/* ---------- просмотр крупно ---------- */
let at = 0, from = null;
const lb = $("#lb");
function draw(){
  const o = current[at]; $("#lb-cap").textContent = `${o.title}  ·  ${at+1} / ${current.length}`;
  $("#lb-stage").innerHTML = o.type==="photo" ? `<img src="${pic(o,"l")}" width="${o.w}" height="${o.h}" style="width:auto;height:auto" alt="${o.title}">` : `<video controls autoplay playsinline poster="${pic(o)}" src="${mp4(o)}"></video>`;
  [1,-1].forEach(d=>{const n=current[(at+d+current.length)%current.length]; if(n.type==="photo") new Image().src=pic(n,"l")});
}
const go = d => { at=(at+d+current.length)%current.length; draw(); };
function openLb(i,el){ at=i; from=el; lb.hidden=false; document.body.classList.add("lock"); history.pushState({lb:1},""); draw(); $("#lb-close").focus(); }
function closeLb(){ if(lb.hidden) return; lb.hidden=true; $("#lb-stage").innerHTML=""; document.body.classList.remove("lock"); if(from&&from.isConnected) from.focus({preventScroll:true}); }
$("#main").addEventListener("click",e=>{ const b=e.target.closest("[data-i]"); if(b) openLb(+b.dataset.i,b); });
$("#lb-close").onclick = () => history.back();
$("#lb-prev").onclick = () => go(-1); $("#lb-next").onclick = () => go(1);
$("#lb-stage").onclick = e => { if(e.target.id==="lb-stage") history.back(); };
addEventListener("popstate",closeLb);
addEventListener("keydown",e=>{
  if(e.key==="Escape"&&$("#top").classList.contains("open")) menu(false);
  if(lb.hidden) return;
  if(e.key==="Escape") history.back();
  if(e.target.tagName!=="VIDEO"){ if(e.key==="ArrowRight") go(1); if(e.key==="ArrowLeft") go(-1); }
  if(e.key==="Tab"){ const f=[...lb.querySelectorAll("button,video")], k=f.indexOf(document.activeElement); if(e.shiftKey?k<=0:k===f.length-1){ e.preventDefault(); f[e.shiftKey?f.length-1:0].focus(); } }
});
let sx=null, sy=0;
lb.addEventListener("touchstart",e=>{ sx=e.touches.length===1&&(!window.visualViewport||visualViewport.scale<1.05)?e.touches[0].clientX:null; sy=e.touches[0].clientY; },{passive:true});
lb.addEventListener("touchend",e=>{ if(sx===null) return; const dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy; if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5) go(dx<0?1:-1); sx=null; });
/* ---------- язык ---------- */
function labels(){
  document.documentElement.lang = lang;
  document.querySelectorAll("#lang button").forEach(b=>{const on=b.dataset.l===lang; b.classList.toggle("on",on); b.setAttribute("aria-pressed",on)});
  $(".skip").textContent = T.skip; $("#top .logo").setAttribute("aria-label",T.home);
  [["#burger",T.menu],["#lb-close",T.close],["#lb-prev",T.prev],["#lb-next",T.nextWork]].forEach(([s,x])=>$(s).setAttribute("aria-label",x));
}
$("#lang").onclick = e => {
  const l = e.target.dataset.l; if(!l || l===lang) return;
  const y = scrollY, open = $("#top").classList.contains("open");
  lang = l; T = I18N[l]; S = {...C, ...C[l]}; try{ localStorage.lang = l }catch{}
  labels(); route(); scrollTo(0,y); menu(open); e.target.focus({preventScroll:true});
};
labels(); addEventListener("hashchange",route); route();
})();
