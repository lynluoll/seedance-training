/* Seedance Ads Academy. Text is [zh, en]; English is the default (?lang=zh for Chinese). */
const VID="https://ads-media.byteplus-demo.com/video-ai-site/ads-site/20261020/academy/media/";
const NAV=[{href:"#curriculum",t:["课程","Programs"]},{href:"#rewards",t:["奖励","Rewards"]},{href:"#works",t:["挑战赛作品","Video Challenge Works"]},{href:"#room",t:["培训现场","In the room"]},{href:"#faq",t:["常见问题","FAQ"]}];
const SESSIONS={
 "s1":{t:["全球头部代理商 · 线下培训","Global Top Agency · in person"],date:"2026.11.25",n:90},
 "s2":{t:["全球头部代理商 · 决策层学习会","Global Top Agency · leadership session"],date:"2026.10.29",n:20},
 "s3":{t:["全球头部代理商 · 产品培训","Global Top Agency · product training"],date:"2026.11.12",n:13}};
const STAT={sessions:8,people:"1500+",films:"500+",asof:"2026-12-05"}; // update by hand after each session
const LOGOS=[["全球头部代理商","Global Top Agencies"],["中国出海头部代理商","Chinese Outbound Top Agencies"]];
const COHORTS={"c1":["中国出海头部代理商 · 2026 年 11 月 19 日培训","Chinese Outbound Top Agency · trained 19 Nov 2026"],"c2":["全球头部代理商 · 2026 年 11 月 AI 短片创作大赛","Global Top Agency · AI film contest, Nov 2026"]};
const SHORT={all:["全部","All"],"c1":["中国出海头部代理商","Chinese Outbound Top Agency"],"c2":["全球头部代理商","Global Top Agency"]};
const TYPES={all:["全部类型","All types"],product:["产品广告","Product ads"],game:["游戏广告","Game ads"],story:["概念与故事","Concept & story"]};
const OUTS=[
 {n:"2",t:["知道 Seedance 在广告制作中擅长什么","Know what Seedance does well in ads production"],d:["选对模型和流程，从草稿到成片少走弯路。","Pick the right model and workflow, and get from draft to final faster."]},
 {n:"3",t:["用镜头语言写分镜式提示词","Write shot-by-shot prompts in real camera language"],d:["运镜、多镜头衔接、节奏和叙事，一条提示词写清楚。","Camera moves, multi-shot sequences, pacing and story in one prompt."]},
 {n:"4",t:["让产品、人物和品牌风格前后一致","Keep product, character and brand consistent"],d:["参考图和参考视频各司其职，包装和人脸不再跑偏。","Use reference images and videos for what each does best, so packaging and faces hold."]},
 {n:"5–6",t:["从 brief 做到成片，再批量出投放变体","Go from brief to finished film, then to variants"],d:["品牌片走分镜工作流；效果广告从洞察出发，快速出投放变体。","Storyboard brand films; turn performance insight into hooks and quick variants."]}];
const ICON={award:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/></svg>',gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>'};
const CERTS=[
 {ic:"award",t:["数字证书","Digital Certificate"],d:["符合条件且完成培训的学员可获得结业证书。证书分两级：先拿 Seedance 通用证书，再拿 Symphony 专项证书。","Certificate of Completion for eligible participants who complete the training. Two levels stack: the Seedance General Certificate, then the Specialized Symphony Certificate."],w:["完成即发","On completion"]},
 {ic:"gift",t:["US$30 Amazon 电子礼券","US$30 Amazon e-voucher"],d:["符合条件的直播课学员，完成问卷并通过 Knowledge Check 即可获得。奖励形式和金额因地区而异。","For eligible live attendees who complete the survey and pass the Knowledge Check. Reward type and value may vary by region."],w:["24 小时内","Within 24 hours"]}];
const FAQ=[
 {q:["课程适合谁？","Who is the Academy for?"],a:["适合希望把员工培养成 AI 人才的代理商和品牌团队，尤其是对 AI 广告还完全陌生的业务同学和管理者。","Agency and brand teams that want to upskill their people into AI talent, especially account teams and managers who are completely new to AI advertising."]},
 {q:["培训免费吗？","Is it free?"],a:["培训名额有限，目前优先开放给两类团队：一是已与 BytePlus 直接合作、使用 Seedance 做广告的客户；二是合作意向强、但还在摸索如何用 AI 提升广告生产效率的团队。","Places are limited, so we currently prioritize two groups: advertising customers already working directly with BytePlus on Seedance, and teams keen to work with us that are still figuring out how to use AI to make ad production more efficient."]},
 {q:["课程怎么上？","How is it delivered?"],a:["60 分钟直播课，课上动手练习；课程内容按你团队的需求定制。","Live 60-minute sessions with hands-on exercises, tailored to your team’s needs."]},
 {q:["课上用什么工具？","What tools will we use?"],a:["围绕 Seedance 视频生成模型。动手实操用你们已接入 Seedance 的平台；如果还没有，就用我们的 agent：Lumina 或 Symphony。","Everything is built around the Seedance video model. Hands-on work runs on your own platform if it already has Seedance built in; if not, on our agents, Lumina or Symphony."]},
 {q:["可以按我们团队的需求定制吗？","Can it be tailored to our team?"],a:["可以。定制培训基于你们客户的真实 brief：需求诊断、流程设计、现场排查和修正，可加半天动手实验室。","Yes. Customized training works on your client’s real brief: needs diagnosis, workflow design and on-site troubleshooting, with an optional half-day hands-on lab."]},
 {q:["学员能拿到证书吗？","Do participants get a certificate?"],a:["能。完成培训即发数字结业证书，分两级：Seedance 通用证书和 Symphony 专项证书。符合条件的直播课学员完成问卷并通过 Knowledge Check，24 小时内还会收到 US$30 Amazon 电子礼券（奖励形式和金额因地区而异）。","Yes. Everyone who completes the training gets a digital Certificate of Completion, in two levels: the Seedance General Certificate and the Specialized Symphony Certificate. Eligible live attendees who complete the survey and pass the Knowledge Check also receive a US$30 Amazon e-voucher within 24 hours (reward type and value may vary by region)."]}];
const T={
 eyebrow:["Seedance Ads Academy · 面向代理商和品牌的 AI 视频广告课程","Seedance Ads Academy · AI video-ad training for Agencies and Brands"],
 h1a:["用 Seedance AI 模型做广告。","Make ads with Seedance AI models."],h1b:["从 brief 到成片。","From brief to final cut."],
 sub:["面向代理商团队的直播实操课：行业洞察、Seedance 核心技巧、分行业进阶。学员在课上直接做片。","Live, hands-on training for agency teams: industry insight, core Seedance skills and industry deep-dives. Participants make real films in class."],
 cta1:["查看课程","Explore the programs"],cta2:["为团队安排培训","Bring it to your team"],ctaShort:["安排培训","Request training"],
 k1:["节直播课","live sessions"],k2:["分钟一节课","minutes per session"],k3:["人次参与","participants"],k4:["学员作品","student films"],
 logosLede:["已为全球头部代理商和品牌开课","Delivered for Top Agencies and Brands Globally"],
 oKick:["学完能做什么","Outcomes"],oTitle:["课程结束时，你的团队能够","By the end, your team will be able to"],
 cKick:["课程","Programs"],cTitle:["三种培训方式","Three ways to train"],
 cLede:["标准课程、Master Class 和定制培训，按团队需要组合。","Standard training, Master Classes and customized training. Mix them to fit your team."],
 sess:[n=>`第 ${n} 节`,n=>`Session ${n}`],mins:["60 分钟","60 mins"],aud:["适合","Who it’s for"],learn:["内容","What you’ll cover"],
 zKick:["奖励","Rewards"],zTitle:["学习、结业、创作，拿奖励。","Learn. Complete. Create. Get rewarded."],zLede:["完成课程拿证书；直播课学员完成问卷和 Knowledge Check 再得一份礼券。","Finish the course to earn your certificate. Live attendees who complete the survey and Knowledge Check also get a voucher."],
 wKick:["挑战赛作品","Video Challenge Works"],wVote:["为你喜欢的作品投票","Vote for your favorite"],wTitle:["课上做出来的片子","Made in class"],
 wLede:["学员在 Seedance 培训和创作大赛中完成的广告短片。鼠标划过画面快速翻看，点开看完整版。","Ads made by participants in Seedance trainings and contests. Move across a frame to skim it; open it to watch in full."],
 rKick:["培训现场","In the room"],rTitle:["各地培训现场","Scenes from our sessions"],
 rstat:[s=>`已完成 ${s.sessions} 场培训，${s.people} 人次参与。`,s=>`${s.sessions} sessions delivered, ${s.people} participants so far.`],
 people:[n=>`${n} 人参加`,n=>`${n} attendees`],
 fTitle:["常见问题","Common questions"],
 ctaTitle:["把 Seedance Ads Academy 带给你的团队","Bring Seedance Ads Academy to your team"],
 ctaSub:["告诉我们你的团队和客户行业，我们帮你选课程组合，或基于真实 brief 定制。","Tell us about your team and your clients’ industries. We’ll help you pick sessions, or build training around a real brief."],
 ctaBtn:["联系 BytePlus","Contact BytePlus"],
 by:["由 BytePlus 出品","by BytePlus"],
 foot:["学员作品版权归作者所有，经授权展示。","Student films belong to their makers and are shown with permission."],
 same:["同题作品","Other takes on this brief"],none:["这个组合下还没有作品。","No films here yet. Try another filter."],
 close:["关闭","Close"],prev:["上一支","Previous"],next:["下一支","Next"],pprev:["上一张","Previous"],pnext:["下一张","Next"],
 like:["投票","Vote"],morePh:[n=>`查看全部 ${n} 张现场照片`,n=>`View all ${n} photos`],more:[n=>`查看全部 ${n} 支作品`,n=>`View all ${n} films`],less:["收起","Show less"],
 count:[n=>`${n} 支作品`,n=>n===1?"1 film":`${n} films`],title:["Seedance Ads Academy · AI 视频广告课程","Seedance Ads Academy"]};
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search);
let L=q.get("lang")==="zh"?0:1,type="all",group="all",cur=null,sel=1,pi=-1;
const list=()=>WORKS.filter(w=>(type==="all"||w.type===type)&&(group==="all"||w.cohort===group));
const tc=s=>"0:"+String(Math.floor(s)).padStart(2,"0");
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
function url(){const p=new URLSearchParams();if(!L)p.set("lang","zh");if(cur)p.set("w",cur);history.replaceState(null,"",(p.size?"?"+p:location.pathname)+location.hash)}

/* ---------- hero ---------- */
function hero(){
 const k=[[60,T.k2],[STAT.people,T.k3],[STAT.films,T.k4]];
 $("#kpis").replaceChildren(...k.map(([n,t])=>{const d=el("div");d.append(el("dd","",n),el("dt","",t[L]));return d}));
 if(!$("#reel").childElementCount){ // built once; two rows drifting in opposite directions
  const ws=WORKS.slice(),half=Math.ceil(ws.length/2);
  [ws.slice(0,half),ws.slice(half)].forEach((r,i)=>{const t=el("div","track"+(i?" rev":""));
   [...r,...r].forEach((w,j)=>{const b=el("button","tile");b.type="button";b.style.setProperty("--r",w.ratio);b.tabIndex=j<r.length?0:-1;if(j>=r.length)b.setAttribute("aria-hidden","true");
    const im=el("img");im.src=`media/${w.id}.jpg`;im.alt=j<r.length?w.title[1]:"";b.append(im);b.onclick=()=>open(w.id);t.append(b)});
   $("#reel").append(t)})}
 $("#logos").replaceChildren(...LOGOS.map(n=>el("li","",n[L])))}

/* ---------- outcomes / rewards / faq ---------- */
function outcomes(){$("#outs").replaceChildren(...OUTS.map(o=>{const li=el("li");li.append(el("span","on",T.sess[L](o.n)),el("h3","",o.t[L]),el("p","",o.d[L]));return li}))}
function certs(){$("#certs").replaceChildren(...CERTS.map(c=>{const d=el("div","rw"),i=el("div","ic");i.innerHTML=ICON[c.ic];
 const tx=el("div","tx");tx.append(el("h3","",c.t[L]),el("p","",c.d[L]));d.append(i,tx,el("span","pill",c.w[L]));return d}))}
function faq(){$("#faqs").replaceChildren(...FAQ.map((f,i)=>{const d=el("details");if(!i)d.open=true;d.append(el("summary","",f.q[L]),el("p","",f.a[L]));return d}))}

/* ---------- curriculum ---------- */
const TRACKS=[
 {t:["Standard Training","Standard Training"],m:["每节 60 分钟","60 mins each"],s:["从行业洞察到动手技巧，再到按行业进阶。","From industry insight to hands-on skills, then craft for your clients’ industries."],
  d:[["行业洞察：AI 视频广告趋势与安全合规","基础技巧：动手练提示词、运镜、参考图和一致性","行业进阶：美妆、食品饮料、时尚、汽车与电子"],["Industry insight: video-ad trends, safety and compliance","Foundational skills: hands-on prompting, camera, references and consistency","Industry advanced: beauty, food & beverage, fashion, automotive & electronics"]]},
 {t:["Master Class","Master Class"],m:["每场 60–90 分钟","60–90 mins per session"],s:["一线 AI 广告创作者完整拆解一条真实广告。","A leading AI ad creator breaks down one real ad, end to end."],
  d:[["从 brief、提示词、素材到成片和上线","学到可直接复用的工作流"],["From brief, prompts and assets to final cut and launch","A workflow your team can reuse"]]},
 {t:["Customized Training","Customized Training"],m:["每场 60–90 分钟 · 按需定制","60–90 mins · built around your needs"],s:["围绕你们客户的真实 brief 共创。","Co-creation on your client’s real brief."],
  d:[["需求诊断、流程设计、现场排查和修正","可选半天动手实验室"],["Needs diagnosis, workflow design, on-site troubleshooting","Optional half-day hands-on lab"]]}];
function program(){
 $("#tracks").replaceChildren(...TRACKS.map((x,i)=>{const c=el("div","track-card"+(i===2?" hl":"")),u=el("ul");u.append(...x.d[L].map(t=>el("li","",t)));
  c.append(el("span","tn",String(i+1).padStart(2,"0")),el("h3","",x.t[L]),el("p","tm",x.m[L]),el("p","ts",x.s[L]),u);return c}))}

/* ---------- in the room ---------- */
let roomOpen=false;
function gallery(){
 $("#rstat").textContent=T.rstat[L](STAT);
 if(!roomOpen){ // compact by default: one row of 4, leading photo of each session first
  const ks=Object.keys(SESSIONS),lead=ks.map(k=>PHOTOS.find(p=>p.session===k)),pick=[...lead,...PHOTOS.filter(p=>!lead.includes(p))].slice(0,4);
  const g=el("div","grid pgrid");g.append(...pick.map(p=>{const s=SESSIONS[p.session],b=el("button","pt");b.type="button";
   const i=el("img");i.src=`photos/${p.file}_s.jpg`;i.alt=p.alt[L];i.loading="lazy";b.append(i,el("span","",`${s.t[L].split(" · ")[0]} · ${s.date}`));b.title=s.t[L];b.onclick=()=>openPhoto(PHOTOS.indexOf(p));return b}));
  const m=el("button","btn ghost more",T.morePh[L](PHOTOS.length));m.type="button";m.onclick=()=>{roomOpen=true;gallery()};
  $("#sessions").replaceChildren(g,m);return}
 $("#sessions").replaceChildren(...Object.keys(SESSIONS).map(k=>{const s=SESSIONS[k],ps=PHOTOS.filter(p=>p.session===k);
  const sec=el("div","sess"),h=el("h3");h.append(el("span","",s.t[L]),el("span","meta",`${s.date} · ${T.people[L](s.n)}`));
  const row=el("div","row");row.style.setProperty("--h",250);
  row.append(...ps.map(p=>{const b=el("button","shot");b.type="button";b.style.setProperty("--r",p.ratio);
   const i=el("img");i.src=`photos/${p.file}_s.jpg`;i.alt=p.alt[L];i.loading="lazy";b.append(i);b.onclick=()=>openPhoto(PHOTOS.indexOf(p));return b}));
  sec.append(h,row);return sec}));
 const m=el("button","btn ghost more",T.less[L]);m.type="button";m.onclick=()=>{roomOpen=false;gallery();$("#room").scrollIntoView()};$("#sessions").append(m)}
const P=$("#photo");
function openPhoto(i){pi=(i+PHOTOS.length)%PHOTOS.length;const p=PHOTOS[pi],s=SESSIONS[p.session];
 const im=P.querySelector("img");im.src=`photos/${p.file}.jpg`;im.alt=p.alt[L];
 P.querySelector("figcaption").textContent=`${s.t[L]} · ${s.date} — ${p.alt[L]}`;if(!P.open)P.showModal()}
P.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>openPhoto(pi+ +b.dataset.p));
P.querySelector(".px").onclick=()=>P.close();
P.addEventListener("click",e=>{if(e.target===P)P.close()});
P.addEventListener("keydown",e=>{if(e.key==="ArrowRight")openPhoto(pi+1);if(e.key==="ArrowLeft")openPhoto(pi-1)});

/* ---------- student work ---------- */
function card(w){
 const b=el("div","work"+(w.ratio<1?" tall":""));b.style.setProperty("--r",w.ratio);b.style.setProperty("--n",FRAMES);
 const o=el("button","wb");o.type="button";
 const f=el("div","frame"),img=el("img");img.src=`media/${w.id}.jpg`;img.alt="";img.loading="lazy";
 const s=el("div","strip"),h=el("div","head-line"),t=el("div","tc",tc(w.dur));f.append(img,s,h,t);
 const c=el("div","cap");c.append(el("b","",w.title[L]),el("span","",w.author));o.append(f,c);b.append(o,likeBtn(w.id));
 f.onpointerenter=e=>{if(e.pointerType!=="mouse")return;const i=new Image();i.onload=()=>{s.style.backgroundImage=`url(${i.src})`;if(f.matches(":hover"))b.classList.add("scrub")};i.src=`media/${w.id}_strip.jpg`};
 f.onpointermove=e=>{const r=f.getBoundingClientRect(),x=Math.min(.999,Math.max(0,(e.clientX-r.left)/r.width));
  s.style.backgroundPosition=`${Math.floor(x*FRAMES)/(FRAMES-1)*100}% 0`;h.style.left=x*100+"%";if(b.classList.contains("scrub"))t.textContent=tc(x*w.dur)};
 f.onpointerleave=()=>{b.classList.remove("scrub");t.textContent=tc(w.dur)};
 o.onclick=()=>open(w.id);return b}

/* ---------- likes: anonymous counters (one like per browser), stored on abacus.jasoncameron.dev ---------- */
const LIKE_API="https://abacus.jasoncameron.dev",LIKE_NS="seedance-ads-academy",likes={},liked=new Set(JSON.parse(localStorage.getItem("liked")||"[]"));
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.3C1.1 8.4 3.2 5 6.6 5c2 0 3.4 1.1 4.4 2.5C12 6.1 13.4 5 15.4 5c3.4 0 5.5 3.4 4.1 6.7C19.5 16.4 12 21 12 21z"/></svg>';
function likeBtn(id){const b=el("button","like");b.type="button";b.dataset.like=id;b.innerHTML=HEART+"<span></span>";b.onclick=e=>{e.stopPropagation();doLike(id)};paintLike(b);return b}
function paintLike(b){const id=b.dataset.like,on=liked.has(id);b.classList.toggle("on",on);b.setAttribute("aria-pressed",on);
 b.querySelector("span").textContent=likes[id]??"";b.setAttribute("aria-label",`${T.like[L]}${likes[id]!=null?` (${likes[id]})`:""}`)}
const paintAll=id=>document.querySelectorAll(`[data-like="${id}"]`).forEach(paintLike);
async function doLike(id){if(liked.has(id))return;liked.add(id);localStorage.setItem("liked",JSON.stringify([...liked]));likes[id]=(likes[id]||0)+1;paintAll(id);
 try{const r=await fetch(`${LIKE_API}/hit/${LIKE_NS}/film-${id}`);const j=await r.json();if(typeof j.value==="number"){likes[id]=j.value;paintAll(id)}}catch{}}
// abacus allows 30 requests / 10 s per IP: only fetch films on screen, cache 60 s, retry once after a 429
const LC=JSON.parse(sessionStorage.getItem("likeCache")||"{}"),asked=new Set();
Object.entries(LC).forEach(([id,[v,t]])=>{if(Date.now()-t<6e4){likes[id]=v;asked.add(id)}});
async function getLike(id,retry=true){const r=await fetch(`${LIKE_API}/get/${LIKE_NS}/film-${id}`);
 if(r.status===429&&retry){await new Promise(z=>setTimeout(z,11e3));return getLike(id,false)}
 const j=await r.json();return typeof j.value==="number"?j.value:0}
async function loadLikes(){const ids=[...new Set([...document.querySelectorAll("[data-like]")].map(b=>b.dataset.like))].filter(id=>!asked.has(id));
 ids.forEach(id=>asked.add(id));
 for(const id of ids){try{likes[id]=await getLike(id);LC[id]=[likes[id],Date.now()];sessionStorage.setItem("likeCache",JSON.stringify(LC))}catch{asked.delete(id)}paintAll(id)}}
let expanded=false;const PREVIEW=8;
function works(){
 const chips=(o,now,set)=>{const g=el("div","chips");g.append(...Object.keys(o).map(k=>{const b=el("button","",o[k][L]);b.type="button";b.setAttribute("aria-pressed",k===now);b.onclick=()=>{set(k);works()};return b}));return g};
 $("#filters").replaceChildren(chips(SHORT,group,k=>group=k),chips(TYPES,type,k=>type=k));
 const ws=list();$("#count").textContent=T.count[L](ws.length);
 if(!expanded&&ws.length>PREVIEW){ // homepage stays compact: one grid of PREVIEW films + a button to open the full wall
  const g=el("div","grid");g.append(...[...ws.filter(w=>w.ratio>=1),...ws.filter(w=>w.ratio<1)].slice(0,PREVIEW).map(card));
  const m=el("button","btn ghost more",T.more[L](ws.length));m.type="button";m.onclick=()=>{expanded=true;works()};
  $("#wall").replaceChildren(g,m);setTimeout(loadLikes);return}
 $("#wall").replaceChildren(...Object.keys(COHORTS).filter(c=>ws.some(w=>w.cohort===c)).map(c=>{const sec=el("div","cohort");sec.append(el("h3","",COHORTS[c][L]));
  [ws.filter(w=>w.cohort===c&&w.ratio>=1),ws.filter(w=>w.cohort===c&&w.ratio<1)].forEach((r,i)=>{if(!r.length)return;const row=el("div","row");row.style.setProperty("--h",i?380:250);row.append(...r.map(card));sec.append(row)});return sec}));
 if(!ws.length)$("#wall").append(el("p","none",T.none[L]));
 setTimeout(loadLikes);
 if(expanded){const m=el("button","btn ghost more",T.less[L]);m.type="button";m.onclick=()=>{expanded=false;works();$("#works").scrollIntoView()};$("#wall").append(m)}}

function render(){
 document.documentElement.lang=L?"en":"zh-CN";document.title=T.title[L];
 document.querySelectorAll("[data-t]").forEach(e=>e.textContent=T[e.dataset.t][L]);
 $("#lang").textContent=L?"中文":"EN";
 $("#nav").replaceChildren(...NAV.map(n=>{const a=el("a","",n.t[L]);a.href=n.href;return a}));
 hero();outcomes();program();certs();works();gallery();faq();
 $(".x").textContent=T.close[L];$("[data-d='-1']").textContent=T.prev[L];$("[data-d='1']").textContent=T.next[L];
 $("[data-p='-1']").textContent=T.pprev[L];$("[data-p='1']").textContent=T.pnext[L];$(".px").textContent=T.close[L];url()}

/* nav highlight */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll("#nav a").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
NAV.forEach(n=>io.observe(document.querySelector(n.href)));
/* header turns solid once past the hero */
const bar=$(".bar");new IntersectionObserver(([e])=>bar.classList.toggle("solid",!e.isIntersecting&&e.boundingClientRect.top<0)).observe($(".hero h1"));

/* film player */
const D=$("#player"),V=$("#player video");
function open(id){const w=WORKS.find(x=>x.id===id);if(!w)return;cur=id;
 V.poster=`media/${id}.jpg`;V.removeAttribute("src");V.load(); // src is set after the dialog paints so the open transition isn't frozen by video loading
 $(".kind").textContent=TYPES[w.type][L];$(".ttl").textContent=w.title[L];$(".by").textContent=`${w.author}${L?", ":"，"}${COHORTS[w.cohort][L]}`;$(".note").textContent=w.note[L];$("#plike").replaceChildren(likeBtn(id));setTimeout(loadLikes);
 const rel=w.brief?WORKS.filter(x=>x.brief===w.brief&&x.id!==id):[];$(".same").hidden=!rel.length;
 $(".rel").replaceChildren(...rel.map(r=>{const b=el("button");b.type="button";const i=el("img");i.src=`media/${r.id}.jpg`;i.alt=r.title[L];b.append(i,el("span","",r.author));b.onclick=()=>open(r.id);return b}));
 if(!D.open)D.showModal();D.scrollTop=0;url();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if(cur!==id)return;V.src=`${VID}${id}.mp4`;V.play().catch(()=>{})}))}
D.addEventListener("close",()=>{V.pause();cur=null;url();setTimeout(()=>{if(!D.open){V.removeAttribute("src");V.load()}},200)}); // unload after the 150ms close transition, or it freezes it
D.addEventListener("click",e=>{if(e.target===D)D.close()});
$(".x").onclick=()=>D.close();
document.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const ws=list().some(w=>w.id===cur)?list():WORKS,i=ws.findIndex(w=>w.id===cur);open(ws[(i+ +b.dataset.d+ws.length)%ws.length].id)});
$("#lang").onclick=()=>{L=1-L;render()};
const start=q.get("w");render();if(start){document.getElementById("works").scrollIntoView();open(start)}

/* section entrances (once per visit): outcomes, curriculum tracks, rewards */
if("IntersectionObserver" in window){const rv=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");rv.unobserve(e.target)}}),{rootMargin:"0px 0px -12% 0px"});
 if(q.get("motion")==="0")document.documentElement.classList.add("no-motion");
 else ["#outs","#tracks","#certs",".sh","#wall","#sessions","#faqs",".logos ul"].forEach(s=>document.querySelectorAll(s).forEach(n=>{n.classList.add("rv");rv.observe(n)}))}
