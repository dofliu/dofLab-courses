// KITS: claude

const Y='#f2c230',O='#e8572a',G='#7dffc4',B='#58b8d0',P='#b37cff',SUBC='rgba(227,236,238,.8)';

/* 先翻譯再換行：英文以單字為單位，中日文以字為單位並避開行首標點 */
function wrapL(t,maxW,size,weight){
  t=tr(t);const out=[];
  const en=LANG==='en';
  const toks=en?t.split(/(\s+)/):[...t];
  let line='';
  const NOHEAD='，。、；：？！」』）〕】》,.;:?!)';
  for(const tk of toks){
    const test=line+tk;
    if(line&&wtw(test,size,weight)>maxW){
      if(!en&&NOHEAD.includes(tk)){line=test;continue;}
      out.push(line.trim());line=en?tk.trimStart():tk;
    }else line=test;
  }
  if(line.trim())out.push(line.trim());
  return out;
}
function para(x,y,t,maxW,size,col,weight,lh,align){
  const L=wrapL(t,maxW,size,weight);lh=lh||size*1.45;
  L.forEach((s,i)=>wt(x,y+i*lh,s,size,col,weight,align));
  return L.length;
}
function winFrame(x,y,w,h,title){
  rrp(x,y,w,h,12);ctx.fillStyle=KC.winBg;ctx.fill();ctx.strokeStyle=KC.border;ctx.lineWidth=1.5;ctx.stroke();
  rrp(x,y,w,44,12);ctx.fillStyle=KC.winBar;ctx.fill();
  box(x,y+32,w,12,KC.winBar,'none',0);ln([x,y+44,x+w,y+44],KC.border,1);
  [KC.orange,KC.accent,KC.green].forEach((c,i)=>circ(x+20+i*18,y+22,5,c,'none',0));
  wt(x+w/2,y+29,title,17,KC.text,600,'center');
}
/* 對話泡泡：自動換行，回傳高度 */
function bub(x,y,w,text,role,a,hl){
  if(a<=0)return 0;
  const L=wrapL(text,w-36,18,500),h=48+L.length*27;
  alphaDo(ease(clamp(a,0,1)),()=>{
    rrp(x,y,w,h,12);ctx.fillStyle=role==='user'?KC.userBub:KC.aiBub;ctx.fill();
    if(hl){ctx.strokeStyle=hl;ctx.lineWidth=2;ctx.stroke();}
    wt(role==='user'?x+w-18:x+18,y+24,role==='user'?'你':'Claude',14,role==='user'?'#7dc8dc':Y,700,role==='user'?'right':'left');
    L.forEach((s,i)=>wt(x+18,y+52+i*27,s,18,KC.text,500));
  });
  return h;
}
function toggle(x,y,on){
  rrp(x,y,64,32,16);ctx.fillStyle=on>.5?'rgba(125,255,196,.35)':'rgba(255,255,255,.12)';ctx.fill();
  ctx.strokeStyle=on>.5?G:KC.border;ctx.lineWidth=1.5;ctx.stroke();
  circ(lerp(x+16,x+48,on),y+16,11,on>.5?G:'#9fb4c2','none',0);
}
function checkBox(x,y,a){
  rrp(x,y,34,34,7);ctx.fillStyle=a>0?'rgba(125,255,196,.15)':'rgba(255,255,255,.06)';ctx.fill();
  ctx.strokeStyle=a>0?G:KC.border;ctx.lineWidth=2;ctx.stroke();
  if(a>0)ln(partial([{x:x+8,y:y+18},{x:x+15,y:y+26},{x:x+27,y:y+9}],ease(a)).flatMap(p=>[p.x,p.y]),G,4);
}
function sceneBG(){diagBG();claudeBase();floatParticles(22,7);}

function human(x,y,a,label){
  alphaDo(a,()=>{card(x,y,360,64,{bg:'rgba(125,255,196,.1)',st:G,lw:2});checkRing(x+34,y+32,G);wt(x+62,y+39,label,19,G,700);});
}
function check(x,y,on,col){ring(x,y,13,on?col:'rgba(255,255,255,.3)',2);if(on)ln([x-6,y,x-1,y+6,x+7,y-6],col,3);}
function checkRing(x,y,col){ring(x,y,13,col,2);ln([x-6,y,x-1,y+6,x+7,y-6],col,3);}
function caseTag(x,y,kind,a){
  const M={life:['生活',B],auto:['智慧自動化',Y],wind:['風能運維',G]}[kind];
  alphaDo(a,()=>tag(x,y,M[0],{size:16,bg:M[1]}));
}

function slideBox(x,y,w,h,title,a,col,lines){
  alphaDo(a,()=>{box(x,y,w,h,'#f6f9f8','rgba(255,255,255,.4)',1.5);box(x,y,w,6,col||Y,'none',0);
    wt(x+14,y+34,title,Math.min(22,Math.max(15,h/6)),'#13232e',800);
    (lines||[]).forEach((l,i)=>{circ(x+22,y+h*.5+i*h*.17-2,3.5,col||Y,'none',0);wt(x+34,y+h*.5+i*h*.17+2,l,Math.min(18,Math.max(14,h/9)),'#4f6470',600);});});
}
function strike(x,y,w,col){ln([x,y,x+w,y],col,2.5);}
/* 表格輔助：畫一列儲存格 */
function cells(x,y,cols,vals,h,hdr,colors){
  let cx=x;
  cols.forEach((w,i)=>{
    const c=colors&&colors[i];
    box(cx,y,w,h,hdr?'rgba(88,184,208,.18)':(c?c[0]:'rgba(255,255,255,.05)'),c?c[1]:'rgba(255,255,255,.15)',c?2:1);
    wt(cx+10,y+h/2+6,vals[i],hdr?17:18,hdr?B:(c?c[1]:KC.text),hdr?700:600);
    cx+=w;
  });
}
function clock(x,y,r,a,col){
  ring(x,y,r,col,3);
  const ang=-Math.PI/2+a*Math.PI*2;
  ln([x,y,x+Math.cos(ang)*r*.75,y+Math.sin(ang)*r*.75],col,4);
  ln([x,y,x,y-r*.5],col,3);circ(x,y,4,col,'none',0);
}
function bar(x,y,w,h,v,col){box(x,y,w,h,'rgba(255,255,255,.08)','none',0);box(x,y,w*v,h,col,'none',0);}
function pipe(x,y,steps,a,cols){
  steps.forEach((s,i)=>{const aa=clamp(a*steps.length-i,0,1);if(aa<=0)return;
    alphaDo(aa,()=>{card(x+i*226,y,206,92,{bg:'rgba(7,27,39,.85)',st:cols[i%cols.length],lw:2});wt(x+i*226+103,y+54,s,21,'#fff',800,'center');if(i<steps.length-1)arrow(x+i*226+208,y+46,x+i*226+224,y+46,Y,3);});});
}
function fileTag(x,y,w,txt,col){rrp(x,y,w,38,8);ctx.fillStyle='rgba(7,27,39,.9)';ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=2;ctx.stroke();wt(x+14,y+26,txt,18,col,700);}
function node(x,y,w,h,txt,col,a,sz){alphaDo(a===undefined?1:a,()=>{card(x,y,w,h,{bg:'rgba(7,27,39,.85)',st:col,lw:2});wt(x+w/2,y+h/2+8,txt,sz||21,'#fff',800,'center');});}
function codeLine(x,y,txt,col){wt(x,y,txt,19,col||KC.text,600);}

/* 036-daily-life-ep01 — 旅遊規劃
   Claude AI 應用動畫館｜生活應用 第 1 集
   依 claude.com 旅遊研究使用案例與 support.claude.com 網路搜尋說明整理，資訊截至 2026-12 */

const EP={no:1,slug:'daily-life',t:'旅遊規劃',en:'Trip Planning',
seriesName:'生活應用',total:8,
lede:'規劃旅行最花時間的是蒐集與比對。這一集用釐清需求、行程骨架、交通時間、預算表、雨備方案五個環節，示範怎麼和 Claude 一步步排出行程；也示範同一套方法用在參訪智慧工廠與風場。訂位、付款與出發前的最後確認，由你自己完成。',
facts:[['釐清需求','人數、天數、預算、偏好','先講條件，行程才不會空泛'],['行程骨架','每天一個主題，留彈性','草稿可反覆調整'],['交通時間','開網路搜尋，查最新資訊','時間與營業時段以官方為準'],['預算表','列項目、算小計與總額','Claude 可整理成表格'],['雨備方案','每天一個備案','天候與管制以官方公告為準']],
note:'說明：本集為教育用途示意動畫，介面為重新繪製的示意圖，非官方畫面。「開啟網路搜尋後，Claude 可蒐集目的地資訊、比較選項並整理成表格，也可排出逐日行程」依 claude.com 使用案例說明整理，資訊截至 2026-12，細節以官方最新說明為準。旅遊資訊、價格、營業時間與開放狀況會隨時變動，行程中的地點、時間、金額、工廠與風場參訪內容均為虛構的示意或典型範例，並非任何特定景點、公司或案場資料。AI 提供行程草稿與整理建議；訂位、付款、行前最後確認，以及參訪現場的安全規定（安全帽、上鎖掛牌、出海與登機塔管制等）一律以主辦單位與現場人員為準。',
shots:[
{t:'先釐清需求',en:'Clarify the needs first',dur:14,
 d:'只問「幫我排行程」，得到的會很空泛。先把條件講清楚：幾個人、幾天、預算、有沒有長輩或小孩、喜歡走路還是慢慢逛。Claude 也可以反過來問你幾個問題，一起補齊需求。',
 s:[[0,'「排行程」太空泛'],[.4,'講清楚人數、天數、預算'],[.76,'讓 Claude 反問你']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.36),()=>{
   winFrame(60,200,820,330,'Claude（示意）');
   bub(90,256,740,'幫我排行程。','user',seg(u,.05,.15));
   bub(90,370,740,'請問去哪裡、幾天、幾個人？','ai',seg(u,.16,.28));});
  alphaDo(seg(u,.4,.74),()=>{
   card(920,200,620,330,{bg:'rgba(7,27,39,.85)',st:Y,lw:2});wt(950,246,'需求清單（家庭旅遊示意）',22,Y,800);
   ['4 人：2 大 1 長輩 1 小孩','3 天 2 夜，預算 2 萬','長輩不宜走太多路','小孩想看海'].forEach((s,i)=>{alphaDo(seg(u,.42+i*.07,.52+i*.07),()=>{check(962,300+i*56,true,G);wt(988,307+i*56,s,20,'#fff',700);});});});
  alphaDo(seg(u,.76,.9),()=>{wt(60,590,'條件越具體，草稿越能直接用',24,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,650,1,'偏好與最後決定，由你確認'));
 }},
{t:'行程骨架',en:'The itinerary skeleton',dur:14,
 d:'有了條件，先排骨架：每天一個主題，上午下午各一到兩個點，中間留午休與彈性。先看骨架再填細節，不滿意就說哪一天要換，Claude 會只改那一天。',
 s:[[0,'每天一個主題'],[.4,'中間留彈性'],[.76,'不滿意只改那一天']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  const D=[['第 1 天：抵達與海邊',['上午：抵達、寄放行李','下午：海邊散步','晚上：早點休息']],['第 2 天：親子體驗',['上午：海洋館','午休：1.5 小時','下午：輕鬆市集']],['第 3 天：慢慢回家',['上午：早午餐','下午：伴手禮','傍晚：返程']]];
  D.forEach((r,i)=>alphaDo(seg(u,.04+i*.1,.2+i*.1),()=>{
   card(60+i*500,200,480,380,{bg:'rgba(7,27,39,.85)',st:[B,Y,G][i],lw:2});
   para(86+i*500,250,r[0],430,22,[B,Y,G][i],800,30);
   r[1].forEach((s,j)=>{circ(96+i*500,330+j*70,5,[B,Y,G][i],'none',0);para(114+i*500,336+j*70,s,390,20,'#fff',700,28);});}));
  alphaDo(seg(u,.5,.74),()=>{rrp(560,200,480,380,12);ctx.strokeStyle=O;ctx.lineWidth=3;ctx.stroke();wt(560,620,'第 2 天太緊？只改這一天',22,O,800);});
  alphaDo(seg(u,.78,.9),()=>{wt(60,690,'先骨架、再細節，比一次到位更好改',24,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,740,1,'行程取捨由你決定'));
 }},
{t:'交通與時間',en:'Transport and timing',dur:14,
 d:'交通時間最容易估錯。打開網路搜尋，讓 Claude 蒐集最新資訊，再把營業時間與交通時間放進行程。注意，旅遊資訊常常變動，出發前要回到官方網站和地圖 App 再確認一次。以參訪智慧工廠為例，也要確認入廠時間與報到流程。',
 s:[[0,'開啟網路搜尋'],[.4,'時間放進行程'],[.76,'官方資訊最後確認']],
 draw(u){
  sceneBG();caseTag(60,150,'auto',1);
  alphaDo(seg(u,.02,.3),()=>{toggle(60,205,seg(u,.04,.14));wt(144,230,'網路搜尋：開',22,G,800);arrow(330,222,420,222,Y,3);node(430,198,300,48,'Claude 蒐集資訊',Y,1,20);});
  alphaDo(seg(u,.34,.72),()=>{
   const cols=[260,300,300,320];cells(60,290,cols,['時間','行程（示意）','交通','要確認'],56,true);
   [['08:30','集合、報到','車程約 40 分','報到時間'],['09:30','智慧工廠導覽','館內步行','能否拍照'],['12:00','午餐','步行 10 分','餐廳營業時間'],['13:30','科技展覽','捷運 20 分','入場票券']].forEach((r,i)=>{
    alphaDo(seg(u,.36+i*.08,.46+i*.08),()=>cells(60,346+i*56,cols,r,56,false,[null,null,null,['rgba(242,194,48,.12)',Y]]));});});
  alphaDo(seg(u,.74,.88),()=>{wt(60,640,'旅遊資訊常變動，出發前回官方網站再確認',23,Y,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,700,1,'時間與報到規定，以主辦單位為準'));
 }},
{t:'預算表',en:'The budget sheet',dur:14,
 d:'接著做預算。請 Claude 把交通、住宿、餐飲、門票列成表格，算出小計與總額，並預留一成機動。價格是示意，實際金額以訂位網站為準。如果超過預算，可以請它提出三個調整方案。',
 s:[[0,'交通、住宿、餐飲、門票'],[.4,'算小計與總額'],[.76,'超預算就請它提方案']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.6),()=>{
   const cols=[300,260,260];cells(60,200,cols,['項目（示意）','金額','占比'],56,true);
   [['交通',6000,.3],['住宿',7000,.35],['餐飲',4000,.2],['門票與體驗',2000,.1],['機動（一成）',1000,.05]].forEach((r,i)=>{
    alphaDo(seg(u,.06+i*.07,.16+i*.07),()=>{cells(60,256+i*56,cols,[r[0],'$'+r[1],Math.round(r[2]*100)+'%'],56,false);bar(900,276+i*56,360,18,r[2]*2.8,[B,Y,G,P,O][i]);});});
   alphaDo(seg(u,.46,.6),()=>{cells(60,536,cols,['總額','$20000','100%'],56,false,[['rgba(125,255,196,.12)',G],['rgba(125,255,196,.12)',G],['rgba(125,255,196,.12)',G]]);});});
  alphaDo(seg(u,.64,.82),()=>{card(60,630,980,90,{bg:'rgba(7,27,39,.85)',st:Y,lw:2});wt(90,685,'超出預算？請 Claude 提三個調整方案',23,Y,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,760,1,'訂位與付款，由你自己完成'));
 }},
{t:'雨備方案',en:'Rain plans',dur:14,
 d:'最後別忘了備案。每天準備一個雨天或臨時變動的替代行程。規劃風場或綠能園區參訪時尤其重要：東北季風與颱風會影響交通與開放，戶外與出海行程更要看主辦單位公告。備案先想好，臨時就不慌。',
 s:[[0,'每天一個備案'],[.4,'東北季風與颱風'],[.76,'以主辦單位公告為準']],
 draw(u){
  sceneBG();caseTag(60,150,'wind',1);
  alphaDo(seg(u,.02,.5),()=>{
   [['主行程','風場戶外參觀',Y],['備案 A','室內展示館與簡報',B],['備案 B','改期，另訂新日期',G]].forEach((r,i)=>{
    alphaDo(seg(u,.04+i*.1,.2+i*.1),()=>{card(60+i*500,200,480,190,{bg:'rgba(7,27,39,.85)',st:r[2],lw:2});tag(86+i*500,218,r[0],{size:19,bg:r[2]});para(86+i*500,310,r[1],420,24,'#fff',800,32);});});});
  alphaDo(seg(u,.5,.76),()=>{
   card(60,430,1480,170,{bg:'rgba(232,87,42,.1)',st:O,lw:2});
   wt(90,484,'東北季風、颱風：影響交通、戶外開放與出海行程',23,O,800);
   para(90,534,'是否開放、是否出海、能否登塔，一律看主辦單位與港務、風場公告',1400,21,SUBC,700,30);});
  alphaDo(seg(u,.78,.9),()=>{wt(60,660,'備案先想好，天氣一變也不慌',24,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,720,1,'參訪安全與是否成行，以主辦單位為準'));
 }},
{t:'旅遊規劃回顧',en:'Recap',dur:13,
 d:'整理一下：先講清楚需求；排行程骨架；開網路搜尋查交通與時間；列預算表；每天一個備案。三種情境都適用，但最後的確認與訂位都由你完成。下一集談料理與飲食。',
 s:[[0,'旅遊規劃五步'],[.5,'三類情境都適用'],[.8,'下一集：料理與飲食']],
 draw(u){
  diagBG();floatParticles(8,91);
  alphaDo(seg(u,.02,.5),()=>{pipe(60,200,['釐清需求','行程骨架','交通時間','預算備案'],seg(u,.02,.5),[B,Y,G,P]);});
  alphaDo(seg(u,.5,.74),()=>{
   [['生活','家庭三天兩夜',B],['智慧自動化','智慧工廠參訪行程',Y],['風能運維','風場參訪與天候備案',G]].forEach((r,i)=>{card(60+i*500,380,480,120,{bg:'rgba(7,27,39,.85)',st:r[2],lw:2});tag(86+i*500,398,r[0],{size:17,bg:r[2]});wt(86+i*500,472,r[1],22,'#fff',800);});});
  alphaDo(seg(u,.78,.88),()=>{wt(60,600,'Claude 幫你排草稿，確認與訂位由你完成',24,G,800);});
  alphaDo(seg(u,.88,.97),()=>human(60,710,1,'訂位、付款與安全規定，由你與主辦單位確認'));
 }}
]};
