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

/* 039-daily-life-ep04 — 健康資訊怎麼問
   Claude AI 應用動畫館｜生活應用 第 4 集
   依 anthropic.com 醫療與生命科學公告、claude.com 健康資料連接器說明整理，資訊截至 2026-12 */

const EP={no:4,slug:'daily-life',t:'健康資訊怎麼問',en:'Asking About Health',
seriesName:'生活應用',total:8,
lede:'拿到檢查報告卻看不懂？睡不好、想開始運動，不知道怎麼問？這一集用看懂報告名詞、準備看診問題、運動與睡眠習慣、紅旗症狀、界線五個環節，示範怎麼把 Claude 當成健康資訊的整理與提問助手；也示範輪班工作者的作息問題準備，以及高空與海上作業前的健康注意事項。Claude 不取代醫師，不做診斷。',
facts:[['看懂報告','把檢查名詞翻成白話','數值是否異常，請由醫師判讀'],['準備看診','整理症狀時間線與問題清單','它整理你的描述，不做診斷'],['運動與睡眠','記錄習慣、找出規律','有疾病或不適時，先問醫師'],['紅旗症狀','胸痛、呼吸困難等立刻就醫','緊急狀況不要先問 AI'],['界線','資訊整理，不取代醫師','用藥與治療決定由醫師與你討論']],
note:'說明：本集為教育用途示意動畫，介面為重新繪製的示意圖，非官方畫面。「可上傳報告檔案請 Claude 白話說明、整理看診問題」依 anthropic.com 醫療與生命科學公告與 claude.com 健康資料連接器說明整理；部分地區與方案提供連接個人健康資料的功能（Beta），資料是否用於訓練、如何授權與中斷，請以官方隱私說明為準。資訊截至 2026-12，功能與方案限制可能變動，細節以官方最新說明為準。檢查數值、作息紀錄、風速與作業情境均為虛構的示意或典型範例，並非任何特定個人、公司或案場資料。本集內容為健康資訊整理，不構成醫療診斷、治療或用藥建議；任何症狀、用藥與檢查結果，請由醫師或合格醫療人員判讀。作業前的健康與安全規定，以雇主程序與醫師意見為準，作業許可由人員確認。',
shots:[
{t:'看懂檢查報告名詞',en:'Reading lab terms',dur:14,
 d:'拿到健檢報告，滿滿的縮寫看不懂？把報告貼給 Claude，請它用白話說明每個項目在量什麼。它可以幫你整理哪些項目超出參考範圍，但這個數字代表什麼，要不要處理，要由醫師結合你的狀況判讀。',
 s:[[0,'貼上或上傳報告'],[.4,'項目翻成白話'],[.76,'判讀交給醫師']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.36),()=>{
   winFrame(60,200,780,340,'Claude（示意）');
   fileTag(90,252,300,'健檢報告.pdf',B);
   bub(90,306,700,'請用白話說明每個項目在量什麼，並標出超出參考範圍的。','user',seg(u,.06,.16));});
  alphaDo(seg(u,.4,.74),()=>{
   const cols=[200,160,200,120];
   cells(900,200,cols,['項目（示意）','數值','參考範圍','標記'],52,true);
   [['LDL-C','142','< 130','偏高'],['空腹血糖','92','70–99','範圍內'],['ALT','28','< 40','範圍內']].forEach((r,i)=>alphaDo(seg(u,.42+i*.08,.52+i*.08),()=>cells(900,252+i*52,cols,r,52,false,i===0?[null,null,null,['rgba(232,87,42,.12)',O]]:null)));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,610,'白話說明項目意義，異常與否由醫師判讀',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,690,1,'數值的意義與處置，請醫師判讀'));
 }},
{t:'準備看診問題',en:'Preparing for the visit',dur:14,
 d:'看診時間很短，事先準備很有用。把症狀何時開始、多久一次、什麼時候加重講給 Claude，請它整理成一頁時間線，再列出想問醫師的問題。它整理的是你的描述，不是診斷，帶著這一頁去，門診更有效率。',
 s:[[0,'講出症狀經過'],[.4,'整理成時間線與問題'],[.76,'帶去門診']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.34),()=>{
   winFrame(60,200,700,300,'Claude（示意）');
   bub(90,254,640,'這兩週常常頭暈，早上比較明顯。請幫我整理成看診用的重點。','user',seg(u,.05,.16));});
  alphaDo(seg(u,.36,.74),()=>{
   card(820,200,720,310,{bg:'rgba(7,27,39,.85)',st:Y,lw:2});wt(850,246,'看診一頁紙（示意）',22,Y,800);
   ['症狀：頭暈，約兩週，早上較明顯','目前用藥與過敏史','想問：需要做哪些檢查？','想問：日常要注意什麼？'].forEach((s,i)=>alphaDo(seg(u,.4+i*.08,.5+i*.08),()=>{circ(860,298+i*52-3,4,Y,'none',0);wt(880,304+i*52,s,19,'#fff',600);}));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,590,'整理的是你的描述，不是診斷',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,670,1,'診斷與處置，由醫師決定'));
 }},
{t:'運動與睡眠習慣',en:'Exercise and sleep habits',dur:14,
 d:'想養成運動或睡眠習慣，可以請 Claude 一起整理。貼上一週的睡眠紀錄，它能幫你看出規律。輪班工作者的作息常常顛倒，可以請它列出要跟醫師或職醫討論的問題，例如夜班後怎麼安排睡眠。有慢性病或不適時，先問醫師。',
 s:[[0,'貼上一週睡眠紀錄'],[.4,'輪班作息問題準備'],[.76,'有疾病先問醫師']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);caseTag(230,150,'auto',1);
  alphaDo(seg(u,.02,.4),()=>{
   card(60,200,780,300,{bg:'rgba(7,27,39,.85)',st:B,lw:2});wt(90,246,'一週睡眠紀錄（示意）',22,B,800);
   [['週一',7],['週二',6],['週三（夜班）',4.5],['週四（夜班）',5],['週五',7.5]].forEach((r,i)=>{wt(90,296+i*38,r[0],18,'#fff',700);bar(280,280+i*38,420,20,seg(u,.05+i*.05,.25+i*.05)*r[1]/9,i===2||i===3?O:B);wt(720,296+i*38,r[1]+' h',18,SUBC,700);});});
  alphaDo(seg(u,.42,.74),()=>{
   card(900,200,640,300,{bg:'rgba(7,27,39,.85)',st:Y,lw:2});wt(930,246,'要跟醫師或職醫討論（示意）',21,Y,800);
   ['夜班後怎麼安排補眠？','連續夜班的上限是幾天？','精神變差時哪些要警覺？'].forEach((s,i)=>alphaDo(seg(u,.46+i*.08,.56+i*.08),()=>{circ(940,298+i*58-3,4,Y,'none',0);wt(960,304+i*58,s,19,'#fff',600);}));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,570,'它幫你找出規律、列出問題，建議由醫師決定',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,650,1,'有慢性病或不適時，運動與作息先問醫師'));
 }},
{t:'紅旗症狀要就醫',en:'Red flags: seek care',dur:14,
 d:'有些症狀不能慢慢問 AI。胸痛或胸悶、呼吸困難、突然說話不清或單側無力、意識不清、嚴重過敏反應、大量出血，請立刻撥打 119 或前往急診。其他症狀持續或惡化，也應該就醫。不要因為在跟 AI 聊天而延誤。',
 s:[[0,'這些症狀立刻就醫'],[.4,'持續或惡化也要看醫師'],[.76,'不要延誤']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.4),()=>{
   card(60,200,880,330,{bg:'rgba(232,87,42,.1)',st:O,lw:3});wt(90,246,'立刻撥 119 或到急診（示意清單）',23,O,800);
   ['胸痛、胸悶或呼吸困難','突然說話不清、單側無力、臉歪','意識不清或抽搐','嚴重過敏反應、大量出血'].forEach((s,i)=>alphaDo(seg(u,.06+i*.07,.16+i*.07),()=>{circ(100,298+i*58-3,6,O,'none',0);wt(124,304+i*58,s,21,'#fff',700);}));});
  alphaDo(seg(u,.42,.74),()=>{
   card(1000,200,540,330,{bg:'rgba(7,27,39,.85)',st:Y,lw:2});wt(1030,246,'也要就醫',22,Y,800);
   ['症狀持續超過幾天','越來越嚴重','影響日常生活或睡眠'].forEach((s,i)=>{wt(1030,306+i*58,s,20,'#fff',700);});});
  alphaDo(seg(u,.76,.9),()=>{wt(60,610,'緊急時先求助，不要先問 AI',24,O,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,690,1,'是否就醫，以你的感受與醫療人員為準'));
 }},
{t:'界線與高空海上作業',en:'Boundaries and offshore work',dur:14,
 d:'Claude 能幫你把資訊整理清楚，但不是醫師。風場人員在爬塔架或出海作業前，可以請它整理要向職醫確認的問題，例如暈船、血壓、服藥與暈眩。能不能上塔、能不能出海，由醫師、雇主程序與現場主管決定，不由 AI 決定。',
 s:[[0,'它能做與不能做'],[.4,'作業前要問職醫的問題'],[.76,'許可由人決定']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);caseTag(230,150,'wind',1);
  alphaDo(seg(u,.02,.4),()=>{
   card(60,200,640,250,{bg:'rgba(125,255,196,.08)',st:G,lw:2});wt(90,246,'適合交給 Claude',22,G,800);
   ['白話說明名詞','整理症狀時間線','列出想問醫師的問題'].forEach((s,i)=>{check(100,290+i*50,true,G);wt(126,297+i*50,s,20,'#fff',700);});
   card(740,200,800,250,{bg:'rgba(232,87,42,.08)',st:O,lw:2});wt(770,246,'請交給醫師',22,O,800);
   ['診斷與判讀檢查結果','用藥與治療決定','能不能上塔架、出海作業'].forEach((s,i)=>{circ(780,290+i*50-3,5,O,'none',0);wt(800,297+i*50,s,20,'#fff',700);});});
  alphaDo(seg(u,.42,.74),()=>{
   card(60,480,1480,150,{bg:'rgba(7,27,39,.85)',st:G,lw:2});wt(90,524,'上塔架或出海前，問職醫的問題（示意）',21,G,800);
   ['暈船或暈眩怎麼評估？','目前服藥是否影響高處作業？','血壓與體能需要追蹤什麼？'].forEach((s,i)=>alphaDo(seg(u,.46+i*.07,.56+i*.07),()=>{wt(90+i*490,580,s,19,'#fff',700);}));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,680,'作業許可看醫師意見與雇主程序，不看 AI',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,730,1,'健康評估與作業許可，由醫師與主管確認'));
 }},
{t:'健康資訊回顧',en:'Recap',dur:13,
 d:'整理一下：報告名詞請它用白話說明；看診前整理時間線與問題；運動與睡眠習慣一起找規律；紅旗症狀立刻就醫；診斷與許可交給醫師。三種情境都適用，但都不取代醫師。下一集談學新技能與語言。',
 s:[[0,'健康資訊五步'],[.5,'三類情境都適用'],[.8,'下一集：學新技能與語言']],
 draw(u){
  diagBG();floatParticles(8,91);
  alphaDo(seg(u,.02,.5),()=>{pipe(60,200,['看懂名詞','準備看診','習慣規律','紅旗就醫'],seg(u,.02,.5),[B,Y,G,O]);});
  alphaDo(seg(u,.5,.74),()=>{
   [['生活','檢查報告名詞與看診準備',B],['智慧自動化','輪班者的睡眠與作息問題',Y],['風能運維','高空與海上作業前的健康提問',G]].forEach((r,i)=>{card(60+i*500,380,480,120,{bg:'rgba(7,27,39,.85)',st:r[2],lw:2});tag(86+i*500,398,r[0],{size:17,bg:r[2]});wt(86+i*500,472,r[1],20,'#fff',800);});});
  alphaDo(seg(u,.78,.88),()=>{wt(60,600,'Claude 幫你整理與提問，診斷與決定由醫師完成',24,G,800);});
  alphaDo(seg(u,.88,.97),()=>human(60,710,1,'症狀、用藥與作業許可，請醫療人員確認'));
 }}
]};
