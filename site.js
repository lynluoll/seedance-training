const NAV=[{href:"#gallery",t:["Gallery","Gallery"]},{href:"#program",t:["Program 介绍","Program"]},{href:"#works",t:["作品展示","Showcase"]}];
const SESSIONS={ // Workshop Plan table (Base QikvbagbeazcdesCDqcmr2iKy7c / tblq76op00tQRc2J), Actual Attendees
 "wpp-london":{t:["WPP · 伦敦线下培训","WPP · London, in person"],date:"2026.11.25",n:90},
 "hakuhodo":{t:["Hakuhodo · 东京决策层学习会","Hakuhodo · Tokyo leadership session"],date:"2026.10.29",n:20},
 "dentsu":{t:["Dentsu · 产品培训","Dentsu · product training"],date:"2026.11.12",n:13}};
const STAT={sessions:8,people:357,asof:"2026-12-04"};
const COHORTS={"meetsocial-1119":["Sino · 2026 年 11 月 19 日培训","Sino · trained 19 Nov 2026"],"havas-1113":["Havas · 2026 年 11 月 One Take 创作大赛","Havas · One Take contest, Nov 2026"]};
const SHORT={all:["全部场次","All groups"],"meetsocial-1119":["Sino","Sino"],"havas-1113":["Havas","Havas"]};
const TYPES={all:["全部类型","All types"],product:["产品广告","Product ads"],game:["游戏广告","Game ads"],story:["概念与故事","Concept & story"]};
const T={site:["Seedance 广告培训","Seedance Ads Training"],
 hero:["BytePlus 为广告代理商开设的 AI 视频广告创作课程：从行业洞察、基础技巧到分行业进阶，学员在课上用 Seedance 直接做片。","BytePlus’s AI video-ad course for agencies: industry insight, core skills and industry deep-dives, with participants making films in Seedance as they learn."],
 gTitle:["Gallery","Gallery"],gLede:["各地培训现场。点开照片看大图。","Scenes from our sessions. Open a photo to see it full size."],
 stat:[s=>`已完成 ${s.sessions} 场培训，${s.people} 人次参加（截至 ${s.asof}）`,s=>`${s.sessions} sessions delivered, ${s.people} attendances (as of ${s.asof})`],
 people:[n=>`${n} 人参加`,n=>`${n} attendees`],
 pTitle:["Program 介绍","Program"],pLede:["标准课程 10 节，每节 60 分钟，按顺序从洞察到实操再到行业进阶；另有 Master Class 和定制培训。点任意一节看详细内容。","The standard course is 10 live sessions of 60 minutes, from insight to hands-on skills to industry deep-dives, plus a Master Class and customized training. Select any session for details."],
 sess:[n=>`第 ${n} 节`,n=>`Session ${n}`],mins:["60 分钟","60 mins"],aud:["适合","For"],learn:["内容","What you’ll cover"],
 h1:["作品展示","Showcase"],
 lede:["学员在 Seedance 培训和创作大赛里做的短片。鼠标划过画面可以快速翻看，点开看完整版。","Films made by participants in Seedance trainings and contests. Move across a frame to skim it; open it to watch in full."],
 same:["同题作品","Other takes on this idea"],foot:["作品与照片仅用于介绍本培训。学员作品版权归作者所有，经作者授权展示。","Films and photos are shown to introduce this program. Films belong to their makers and are shown with permission."],
 none:["这个组合下还没有作品，换一个场次或类型看看。","No films here yet. Try another group or type."],
 close:["关闭","Close"],prev:["上一支","Previous"],next:["下一支","Next"],pprev:["上一张","Previous"],pnext:["下一张","Next"],
 count:[n=>`${n} 支作品`,n=>n===1?"1 film":`${n} films`],title:["Seedance 广告培训","Seedance Ads Training"]};
if(matchMedia('(hover:none)').matches||innerWidth<=820)T.lede=["学员在 Seedance 培训和创作大赛里做的短片。点开看完整版。","Films made by participants in Seedance trainings and contests. Open one to watch in full."];
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search);
let L=q.get("lang")==="en"?1:0,type="all",group="all",cur=null,sel=1,pi=-1;
const list=()=>WORKS.filter(w=>(type==="all"||w.type===type)&&(group==="all"||w.cohort===group));
const tc=s=>"0:"+String(Math.floor(s)).padStart(2,"0");
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
function url(){const p=new URLSearchParams();if(L)p.set("lang","en");if(cur)p.set("w",cur);history.replaceState(null,"",(p.size?"?"+p:location.pathname)+location.hash)}

/* ---------- Gallery ---------- */
function gallery(){
 $("#stat").textContent=T.stat[L](STAT);
 $("#sessions").replaceChildren(...Object.keys(SESSIONS).map(k=>{const s=SESSIONS[k],ps=PHOTOS.filter(p=>p.session===k);
  const sec=el("div","sess"),h=el("h3");h.append(el("span","",s.t[L]),el("span","meta",`${s.date} · ${T.people[L](s.n)}`));
  const row=el("div","row");row.style.setProperty("--h",260);
  row.append(...ps.map(p=>{const b=el("button","shot");b.type="button";b.style.setProperty("--r",p.ratio);
   const i=el("img");i.src=`photos/${p.file}_s.jpg`;i.alt=p.alt[L];i.loading="lazy";b.append(i);b.onclick=()=>openPhoto(PHOTOS.indexOf(p));return b}));
  sec.append(h,row);return sec}))}
const P=$("#photo");
function openPhoto(i){pi=(i+PHOTOS.length)%PHOTOS.length;const p=PHOTOS[pi],s=SESSIONS[p.session];
 const im=P.querySelector("img");im.src=`photos/${p.file}.jpg`;im.alt=p.alt[L];
 P.querySelector("figcaption").textContent=`${s.t[L]} · ${s.date} — ${p.alt[L]}`;if(!P.open)P.showModal()}
P.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>openPhoto(pi+ +b.dataset.p));
P.querySelector(".px").onclick=()=>P.close();
P.addEventListener("click",e=>{if(e.target===P)P.close()});
P.addEventListener("keydown",e=>{if(e.key==="ArrowRight")openPhoto(pi+1);if(e.key==="ArrowLeft")openPhoto(pi-1)});

/* ---------- Program ---------- */
function program(){
 const G=PROGRAM;
 $("#map").replaceChildren(...G.stages.map(st=>{const c=el("div","stage-col "+st.id),hd=el("div","stage-hd");
  hd.append(el("h3","",st.t[L]),el("p","",st.s[L]));
  const cards=el("div","cards");cards.append(...st.sessions.map(n=>{const s=G.sessions[n],b=el("button","sc");b.type="button";
   b.setAttribute("aria-pressed",n===sel);b.setAttribute("aria-controls","detail");
   b.append(el("span","num",n),el("b","",s.t[L]),el("span","kw",s.k[L].join(" · ")));
   b.onclick=()=>{sel=n;program();if(innerWidth<=820)$("#detail").scrollIntoView({behavior:"smooth",block:"nearest"})};return b}));
  c.append(hd,cards);return c}));
 const s=G.sessions[sel],d=$("#detail"),dl=el("ul");dl.append(...s.d[L].map(x=>el("li","",x)));
 const meta=el("dl");meta.append(el("dt","",T.aud[L]),el("dd","",s.a[L]));
 const hdr=el("div","dh");hdr.append(el("p","eyebrow",`${T.sess[L](sel)} · ${T.mins[L]}`),el("h3","",s.t[L]));
 const body=el("div","db");body.append(el("p","eyebrow",T.learn[L]),dl,meta);
 d.replaceChildren(hdr,body);
 $("#bands").replaceChildren(...G.bands.map((x,i)=>{const b=el("div","band"+(i?" dark":"")),u=el("ul");u.append(...x.d[L].map(t=>el("li","",t)));
  const l=el("div");l.append(el("h3","",x.t[L]),el("p","",x.s[L]),el("p","bm",x.m[L]));b.append(l,u);return b}))}

/* ---------- Showcase ---------- */
function card(w){
 const b=el("button","work"+(w.ratio<1?" tall":""));b.type="button";b.style.setProperty("--r",w.ratio);b.style.setProperty("--n",FRAMES);
 const f=el("div","frame"),img=el("img");img.src=`media/${w.id}.jpg`;img.alt="";img.loading="lazy";
 const s=el("div","strip"),h=el("div","head-line"),t=el("div","tc",tc(w.dur));f.append(img,s,h,t);
 const c=el("div","cap");c.append(el("b","",w.title[L]),el("span","",w.author));b.append(f,c);
 f.onpointerenter=e=>{if(e.pointerType!=="mouse")return;const i=new Image();i.onload=()=>{s.style.backgroundImage=`url(${i.src})`;if(f.matches(":hover"))b.classList.add("scrub")};i.src=`media/${w.id}_strip.jpg`};
 f.onpointermove=e=>{const r=f.getBoundingClientRect(),x=Math.min(.999,Math.max(0,(e.clientX-r.left)/r.width));
  s.style.backgroundPosition=`${Math.floor(x*FRAMES)/(FRAMES-1)*100}% 0`;h.style.left=x*100+"%";if(b.classList.contains("scrub"))t.textContent=tc(x*w.dur)};
 f.onpointerleave=()=>{b.classList.remove("scrub");t.textContent=tc(w.dur)};
 b.onclick=()=>open(w.id);return b}
function works(){
 const chips=(o,now,set)=>{const g=el("div","chips");g.append(...Object.keys(o).map(k=>{const b=el("button","",o[k][L]);b.type="button";b.setAttribute("aria-pressed",k===now);b.onclick=()=>{set(k);works()};return b}));return g};
 $("#filters").replaceChildren(chips(SHORT,group,k=>group=k),chips(TYPES,type,k=>type=k));
 const ws=list();$("#count").textContent=T.count[L](ws.length);
 $("#wall").replaceChildren(...Object.keys(COHORTS).filter(c=>ws.some(w=>w.cohort===c)).map(c=>{const sec=el("div","cohort");sec.append(el("h3","",COHORTS[c][L]));
  [ws.filter(w=>w.cohort===c&&w.ratio>=1),ws.filter(w=>w.cohort===c&&w.ratio<1)].forEach((r,i)=>{if(!r.length)return;const row=el("div","row");row.style.setProperty("--h",i?420:r.length<5?330:240);row.append(...r.map(card));sec.append(row)});return sec}));
 if(!ws.length)$("#wall").append(el("p","none",T.none[L]))}

function render(){
 document.documentElement.lang=L?"en":"zh-CN";document.title=T.title[L];
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T[e.dataset.t][L]);
 $("#lang").textContent=L?"中文":"English";
 $("#nav").replaceChildren(...NAV.map(n=>{const a=el("a","",n.t[L]);a.href=n.href;return a}));
 gallery();program();works();
 $(".x").textContent=T.close[L];$("[data-d='-1']").textContent=T.prev[L];$("[data-d='1']").textContent=T.next[L];
 $("[data-p='-1']").textContent=T.pprev[L];$("[data-p='1']").textContent=T.pnext[L];$(".px").textContent=T.close[L];url()}

/* nav highlight */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("#nav a").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("section.block").forEach(s=>io.observe(s));

/* film player */
const D=$("#player"),V=$("#player video");
function open(id){const w=WORKS.find(x=>x.id===id);if(!w)return;cur=id;
 V.poster=`media/${id}.jpg`;V.src=`media/${id}.mp4`;
 $(".kind").textContent=TYPES[w.type][L];$(".ttl").textContent=w.title[L];$(".by").textContent=`${w.author}${L?", ":"，"}${COHORTS[w.cohort][L]}`;$(".note").textContent=w.note[L];
 const rel=w.brief?WORKS.filter(x=>x.brief===w.brief&&x.id!==id):[];$(".same").hidden=!rel.length;
 $(".rel").replaceChildren(...rel.map(r=>{const b=el("button");b.type="button";const i=el("img");i.src=`media/${r.id}.jpg`;i.alt=r.title[L];b.append(i,el("span","",r.author));b.onclick=()=>open(r.id);return b}));
 if(!D.open)D.showModal();D.scrollTop=0;V.play().catch(()=>{});url()}
D.addEventListener("close",()=>{V.pause();V.removeAttribute("src");V.load();cur=null;url()});
D.addEventListener("click",e=>{if(e.target===D)D.close()});
$(".x").onclick=()=>D.close();
document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const ws=list().some(w=>w.id===cur)?list():WORKS,i=ws.findIndex(w=>w.id===cur);open(ws[(i+ +b.dataset.d+ws.length)%ws.length].id)});
$("#lang").onclick=()=>{L=1-L;render()};
const start=q.get("w");render();if(start){document.getElementById("works").scrollIntoView();open(start)}
