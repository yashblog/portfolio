(()=>{
const S=window.SITE,W=window.WORKS,$=s=>document.querySelector(s),by=Object.fromEntries(W.map(w=>[w.slug,w]));
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const set=(s,h)=>{const n=$(s);if(n)n.innerHTML=h;return n};
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* player */
const dlg=$("#player"),vid=dlg.querySelector("video");
function play(w){dlg.classList.toggle("portrait",!!w.portrait);vid.src=w.video;vid.poster=w.poster;dlg.querySelector(".cap").textContent=w.title+(w.cat?" · "+w.cat:"");dlg.showModal();vid.play().catch(()=>{})}
dlg.querySelector(".x").onclick=()=>dlg.close();dlg.addEventListener("click",ev=>{if(ev.target===dlg)dlg.close()});
dlg.addEventListener("close",()=>{vid.pause();vid.removeAttribute("src");vid.load()});
document.querySelectorAll("[data-play]").forEach(b=>b.onclick=()=>play(by[b.dataset.play]));

/* nav shadow */
const nav=$("#nav");addEventListener("scroll",()=>nav.classList.toggle("on",scrollY>10),{passive:true});

/* hero */
const ic={Instagram:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',YouTube:'<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',LinkedIn:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7.5 10v6.5M7.5 7.3v.2M11 16.5V10m0 3c0-2 1.2-3 2.6-3S16 11 16 13v3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};
if($("#headline")){
 if(S.available)set("#avail",`<i></i>${e(S.available)}`);else $("#avail").hidden=true;
 set("#headline",e(S.headline));set("#role",e(S.role));set("#intro",e(S.intro));
 if(new URLSearchParams(location.search).has("still"))document.documentElement.classList.add("still");
 const PS=["arch","cutout","stack","bleed","capsule"],q=new URLSearchParams(location.search).get("ps"),ps=PS.includes(q)?q:(PS[+q-1]||S.photoStyle||"arch");
 $("#ph").classList.add("ph--"+ps);$("#photo").src=ps==="cutout"&&S.photoCutout?S.photoCutout:S.photo;$("#photo").alt=S.name;
 set("#phchips",(S.photoChips||[]).map((t,i)=>`<span class="c${i+1}">${e(t)}</span>`).join(""));
 set("#stats",S.stats.map(([n,l])=>`<li><b>${e(n)}</b><span>${e(l)}</span></li>`).join(""));
 const F=S.featured||[];
 if(F.length)set("#feat",`<span>Featured on</span>${F.map(f=>f.logo?`<img src="${e(f.logo)}" alt="${e(f.name)}">`:`<b>${e(f.name)}</b>`).join("")}`);
 const m=S.marquee.map(w=>`<span>${e(w)}</span><i></i>`).join("");set("#mq",m+m);
}

/* best work: small grid */
/* top 10: full-screen numbered slides */
const sl=$("#slides");
if(sl){const N=S.top.length;S.top.forEach(([slug,line,tag,link],i)=>{const w=by[slug];if(!w)return;
 const s=document.createElement("article");s.className="slide"+(w.portrait?" slide--p":"");
 s.innerHTML=`<div class="slide__bg" style="background-image:url('${w.poster}')"></div>
 <div class="slide__media"><video muted loop playsinline preload="none" poster="${w.poster}" data-src="${w.video}"></video></div>
 <div class="slide__txt wrap"><p class="slide__n">${String(i+1).padStart(2,"0")}<small> / ${String(N).padStart(2,"0")}</small></p>
 <p class="slide__cat">${e(tag||w.cat)}</p><h3>${e(w.title.replace(/\s+-\s+.*$/,""))}</h3><p class="slide__line">${e(line)}</p>
 <p class="slide__btns"><button class="btn btn--play" type="button">▶ Play film</button>${link?`<a class="btn btn--glass" href="${e(link)}" target="_blank" rel="noopener">Watch the series ↗</a>`:""}</p></div>`;
 s.querySelector("button").onclick=()=>play(w);sl.append(s)});
 const vio=new IntersectionObserver(es=>es.forEach(x=>{const v=x.target.querySelector("video");
  if(x.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!RM)v.play().catch(()=>{})}else v.pause()}),{threshold:.35});
 sl.querySelectorAll(".slide").forEach(s=>vio.observe(s));
}
const tg=$("#topgrid");
if(tg){S.top.forEach(([slug])=>{const w=by[slug];if(!w)return;
 const b=document.createElement("button");b.type="button";b.className="tile";b.setAttribute("aria-label","Play "+w.title);
 b.innerHTML=`<img src="${w.poster}" alt="" loading="lazy"><video muted loop playsinline preload="none" data-src="${w.video}"></video><span class="tile__t">${e(w.title.replace(/\s+-\s+.*$/,""))}<small>${e(w.cat)}</small></span>`;
 const v=b.querySelector("video");
 b.onmouseenter=()=>{if(RM)return;if(!v.src)v.src=v.dataset.src;v.play().then(()=>b.classList.add("on")).catch(()=>{})};
 b.onmouseleave=()=>{v.pause();b.classList.remove("on")};
 b.onclick=()=>play(w);tg.append(b)});
}

/* brands wall */
set("#brandlist",(S.brands||[]).filter(l=>l.logo).map(l=>`<li${l.icon?' class="ic"':""}><img src="${e(l.logo)}" alt="${l.icon?"":e(l.name)}" loading="lazy" onload="if(this.naturalWidth/this.naturalHeight<1.6)this.classList.add('tall')">${l.icon?`<span>${e(l.name)}</span>`:""}</li>`).join(""));

/* about */
if($("#about")&&S.about){const A=S.about,C=S.creator;
 $("#aboutphoto").src=A.photo;$("#aboutphoto").alt=S.name;
 if(C)set("#abouttag",`<b>${e(C.handle||S.name)}</b><span>${C.accounts.map(a=>ic[a.label]||"").join("")}${e(C.total)}</span>`);
 set("#abouttxt",`<p class="eyebrow">About me</p><h2>${e(A.title)}</h2>${C?`<p class="about__f">${e(C.total)} ${e(C.line)}</p>`:""}${A.lines.map(l=>`<p class="about__p">${e(l)}</p>`).join("")}${C?`<ul class="pills">${C.accounts.map(a=>`<li>${a.url?`<a href="${e(a.url)}" target="_blank" rel="noopener">`:"<span>"}${ic[a.label]||""}<b>${e(a.label)}</b>${a.url?"</a>":"</span>"}</li>`).join("")}</ul>`:""}`);
 const Y=S.youtube||{};
 if(Y.video)set("#yt",`<div class="yt__head"><p class="eyebrow">On YouTube</p>${Y.channel?`<a class="link" href="${e(Y.channel)}" target="_blank" rel="noopener">Visit the channel ›</a>`:""}</div><div class="yt__v"><iframe src="https://www.youtube-nocookie.com/embed/${e(Y.video)}" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`);
 else if(Y.channel){const yc=(C&&C.accounts.find(a=>a.label==="YouTube"))||{};set("#yt",`<a class="ytcard" href="${e(Y.channel)}" target="_blank" rel="noopener"><span class="ytcard__ic">${ic.YouTube}</span><span><b>${e(Y.channel.replace(/^https?:\/\/(www\.)?youtube\.com\//,""))}</b><small>AI filmmaking, tools and behind the scenes</small></span><span class="btn">Watch on YouTube ↗</span></a>`)}
 else $("#yt").hidden=true;
}

/* partners grid + hanging ElevenLabs badge */
const A2=S.ambassador;
set("#partnerlist",(S.partners||[]).map(p=>`<li><img src="${e(p.logo)}" alt="${e(p.name)}" loading="lazy">${p.badge?`<em>${e(p.badge)}</em>`:""}</li>`).join(""));
if(A2)set("#amb",`<span class="strap"></span><figure class="badgecard"><img src="${e(A2.image)}" alt="${e(A2.title)} badge" loading="lazy"></figure><p><b>${e(A2.title)}</b><span>${e(A2.sub)}</span></p>`);
if(S.alsoUse)set("#also","Also in my workflow: "+e(S.alsoUse));

/* work page grid */
if($("#grid")){const grid=W.filter(w=>w.slug!=="directors-reel"),cats=[...new Set(grid.map(w=>w.cat))];
 const card=w=>{const b=document.createElement("button");b.type="button";b.className="card"+(w.portrait?" p":"");b.setAttribute("aria-label","Play "+w.title);
  b.innerHTML=`<img src="${w.poster}" alt="" loading="lazy"><span class="card__t"><b>${e(w.title)}</b><small>${e(w.cat)} · ${fmt(w.dur)}</small></span>`;b.onclick=()=>play(w);return b};
 let cur=new URLSearchParams(location.search).get("c")||"All";
 const draw=()=>{$("#grid").replaceChildren(...grid.filter(w=>cur==="All"||w.cat===cur).map(card));document.querySelectorAll(".chip").forEach(c=>c.setAttribute("aria-pressed",c.dataset.c===cur))};
 ["All",...cats].forEach(c=>{const b=document.createElement("button");b.type="button";b.className="chip";b.dataset.c=c;b.textContent=c;b.onclick=()=>{cur=c;draw()};$("#chips").append(b)});draw();}

/* contact + footer */
set("#cta",S.ctaLine.split("|").map((t,i)=>`<span class="l${i+1}">${e(t)}</span>`).join(" "));
const tel=S.phone.replace(/[^+\d]/g,"");
set("#contactlist",`<a class="cx__mail" href="mailto:${e(S.email)}">${e(S.email)}</a><p class="cx__row"><a href="tel:${tel}">${e(S.phone)}</a>${S.links.map(l=>`<a href="${e(l.url)}" target="_blank" rel="noopener">${e(l.label)}</a>`).join("")}</p>`);
set("#foot",`<span>© ${new Date().getFullYear()} ${e(S.name)}. ${e(S.location)}.</span><span>${S.links.map(l=>`<a href="${e(l.url)}" target="_blank" rel="noopener">${e(l.label)}</a>`).join("")}</span>`);

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll(".hero__txt>*,.ph,.slide__txt,.sec h2,.wall li,.tile,.about__pic,.about__txt,.partners li,.amb,#contactlist,.cx__h").forEach(n=>{n.classList.add("rv");io.observe(n)});
})();

/* light / dark switch (light is the default) */
{const t=document.getElementById("theme");if(t){const sync=()=>{const d=document.documentElement.dataset.theme==="dark";t.setAttribute("aria-label",d?"Switch to light mode":"Switch to dark mode")};sync();
 t.onclick=()=>{const d=document.documentElement.dataset.theme!=="dark";if(d)document.documentElement.dataset.theme="dark";else delete document.documentElement.dataset.theme;try{localStorage.setItem("theme",d?"dark":"light")}catch(e){}sync()}}}
