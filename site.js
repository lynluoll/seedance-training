const NAV=[{href:"./",t:["学员作品","Gallery"]}]; // add a row per new section of the training site
const COHORTS={"meetsocial-1119":["飞书深诺 · 2026 年 11 月 19 日培训","Meetsocial · trained 19 Nov 2026"],"havas-1113":["Havas · 2026 年 11 月 One Take 创作大赛","Havas · One Take contest, Nov 2026"]};
const SHORT={all:["全部场次","All groups"],"meetsocial-1119":["飞书深诺","Meetsocial"],"havas-1113":["Havas","Havas"]};
const TYPES={all:["全部类型","All types"],product:["产品广告","Product ads"],game:["游戏广告","Game ads"],story:["概念与故事","Concept & story"]};
const T={site:["Seedance 广告培训","Seedance Ads Training"],h1:["学员作品","Gallery"],
 lede:["学员在 Seedance 培训和创作大赛里做的短片。鼠标划过画面可以快速翻看，点开看完整版。","Films made by participants in Seedance trainings and contests. Move across a frame to skim it; open it to watch in full."],
 same:["同题作品","Other takes on this idea"],foot:["作品版权归作者所有，经作者授权展示。","Films belong to their makers and are shown with permission."],
 none:["这个组合下还没有作品，换一个场次或类型看看。","No films here yet. Try another group or type."],
 close:["关闭","Close"],prev:["上一支","Previous"],next:["下一支","Next"],count:[n=>`${n} 支作品`,n=>n===1?"1 film":`${n} films`],title:["学员作品 · Seedance 广告培训","Gallery · Seedance Ads Training"]};
if(matchMedia('(hover:none)').matches||innerWidth<=820)T.lede=["学员在 Seedance 培训和创作大赛里做的短片。点开看完整版。","Films made by participants in Seedance trainings and contests. Open one to watch in full."];
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search);
let L=q.get("lang")==="en"?1:0,type="all",group="all",cur=null;
const list=()=>WORKS.filter(w=>(type==="all"||w.type===type)&&(group==="all"||w.cohort===group));
const tc=s=>"0:"+String(Math.floor(s)).padStart(2,"0");
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
function url(){const p=new URLSearchParams();if(L)p.set("lang","en");if(cur)p.set("w",cur);history.replaceState(null,"",p.size?"?"+p:location.pathname)}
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
function render(){
 document.documentElement.lang=L?"en":"zh-CN";document.title=T.title[L];
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T[e.dataset.t][L]);
 $("#lang").textContent=L?"中文":"English";
 $("#nav").replaceChildren(...NAV.map((n,i)=>{const a=el("a","",n.t[L]);a.href=n.href;if(!i)a.setAttribute("aria-current","page");return a}));
 const chips=(o,now,set)=>{const g=el("div","chips");g.append(...Object.keys(o).map(k=>{const b=el("button","",o[k][L]);b.type="button";b.setAttribute("aria-pressed",k===now);b.onclick=()=>{set(k);render()};return b}));return g};
 $("#filters").replaceChildren(chips(SHORT,group,k=>group=k),chips(TYPES,type,k=>type=k));
 const ws=list();$("#count").textContent=T.count[L](ws.length);
 $("#wall").replaceChildren(...Object.keys(COHORTS).filter(c=>ws.some(w=>w.cohort===c)).map(c=>{const sec=el("section");sec.append(el("h3","",COHORTS[c][L]));
  [ws.filter(w=>w.cohort===c&&w.ratio>=1),ws.filter(w=>w.cohort===c&&w.ratio<1)].forEach((r,i)=>{if(!r.length)return;const row=el("div","row");row.style.setProperty("--h",i?420:r.length<5?330:240);row.append(...r.map(card));sec.append(row)});return sec}));
 if(!ws.length)$("#wall").append(el("p","none",T.none[L]));
 $(".x").textContent=T.close[L];$("[data-d='-1']").textContent=T.prev[L];$("[data-d='1']").textContent=T.next[L];url()}
const D=$("#player"),V=$("#player video");
function open(id){const w=WORKS.find(x=>x.id===id);if(!w)return;cur=id;
 V.poster=`media/${id}.jpg`;V.src=`media/${id}.mp4`;
 $(".kind").textContent=TYPES[w.type][L];$("h2").textContent=w.title[L];$(".by").textContent=`${w.author}${L?", ":"，"}${COHORTS[w.cohort][L]}`;$(".note").textContent=w.note[L];
 const rel=w.brief?WORKS.filter(x=>x.brief===w.brief&&x.id!==id):[];$(".same").hidden=!rel.length;
 $(".rel").replaceChildren(...rel.map(r=>{const b=el("button");b.type="button";const i=el("img");i.src=`media/${r.id}.jpg`;i.alt=r.title[L];b.append(i,el("span","",r.author));b.onclick=()=>open(r.id);return b}));
 if(!D.open)D.showModal();D.scrollTop=0;V.play().catch(()=>{});url()}
D.addEventListener("close",()=>{V.pause();V.removeAttribute("src");V.load();cur=null;url()});
D.addEventListener("click",e=>{if(e.target===D)D.close()});
$(".x").onclick=()=>D.close();
document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const ws=list().some(w=>w.id===cur)?list():WORKS,i=ws.findIndex(w=>w.id===cur);open(ws[(i+ +b.dataset.d+ws.length)%ws.length].id)});
$("#lang").onclick=()=>{L=1-L;render()};
const start=q.get("w");render();if(start)open(start);
