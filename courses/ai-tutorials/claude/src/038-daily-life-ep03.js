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

/* 038-daily-life-ep03 — 個人理財入門
   Claude AI 應用動畫館｜生活應用 第 3 集
   依 support.claude.com 上傳與分析檔案、建立與編輯檔案說明整理，資訊截至 2026-12 */

const EP={no:3,slug:'daily-life',t:'個人理財入門',en:'Personal Finance Basics',
seriesName:'生活應用',total:8,
lede:'月底才發現錢不知道花去哪？這一集用記帳分類、預算分配、帳單分析、金融名詞解釋、何時找專業人士五個環節，示範怎麼把 Claude 當成理財的整理助手；也示範智慧插座用電數據解讀，以及看懂電費單與再生能源憑證名詞。內容是整理與說明，不是投資建議。',
facts:[['記帳分類','貼上或上傳明細，請它分類','分類結果要抽查，商店名稱可能被誤判'],['預算分配','依收入與固定支出試算','比例是起點，依你的生活調整'],['帳單分析','找出異常與可省之處','數字請對照原始帳單'],['名詞解釋','把術語翻成白話','解釋名詞不等於推薦商品'],['找專業人士','稅務、投資、債務問專業','Claude 不是持牌的理財顧問']],
note:'說明：本集為教育用途示意動畫，介面為重新繪製的示意圖，非官方畫面。「可上傳 CSV、PDF 等檔案讓 Claude 分析，並可建立試算表等檔案」依 support.claude.com「Upload files to Claude」與「Create and edit files with Claude」說明整理，資訊截至 2026-12，檔案大小與功能限制依方案而異，細節以官方最新說明為準。收支金額、比例、用電度數、電價與憑證相關數字均為虛構的示意或典型範例，並非任何特定家庭、公司、案場或費率資料。本集內容為資料整理與名詞說明，不構成投資、稅務或法律建議；投資決策、稅務申報、債務協商與保險規劃，請由你與持牌專業人士確認；智慧插座的實際斷電與設備操作，由人員確認。',
shots:[
{t:'記帳分類',en:'Sorting expenses',dur:14,
 d:'把一個月的消費明細貼給 Claude，或上傳 CSV 檔，請它依餐飲、交通、居住、娛樂分類並加總。分類難免有誤，例如商店名稱看不出用途，抽查幾筆再修正，下個月就可以沿用同一套規則。',
 s:[[0,'貼上或上傳明細'],[.4,'分類並加總'],[.76,'抽查與修正規則']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.36),()=>{
   winFrame(60,200,780,340,'Claude（示意）');
   fileTag(90,252,300,'十月消費明細.csv',B);
   bub(90,306,700,'請依餐飲、交通、居住、娛樂分類，並算出各類合計。','user',seg(u,.06,.16));});
  alphaDo(seg(u,.4,.74),()=>{
   const cols=[220,200,160];
   cells(900,200,cols,['類別（示意）','金額','占比'],52,true);
   [['餐飲','9,800','28%'],['交通','3,200','9%'],['居住','16,000','46%'],['娛樂','2,500','7%']].forEach((r,i)=>alphaDo(seg(u,.42+i*.07,.52+i*.07),()=>cells(900,252+i*52,cols,r,52,false)));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,610,'抽查幾筆分類，修正後的規則下個月可沿用',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,690,1,'分類是否正確，由你抽查確認'));
 }},
{t:'預算分配',en:'Planning a budget',dur:14,
 d:'接著請 Claude 依月收入與固定支出試算預算。常見的做法是把錢分成必要支出、想要的消費與儲蓄三份，比例只是起點，要依你的生活調整。它也可以建立試算表，讓你每月更新。',
 s:[[0,'輸入收入與固定支出'],[.4,'必要、想要、儲蓄三份'],[.76,'比例是起點']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.3),()=>{card(60,200,460,200,{bg:'rgba(7,27,39,.85)',st:B,lw:2});wt(86,244,'每月收入（示意）',21,B,800);wt(86,296,'55,000 元',32,'#fff',800);wt(86,350,'固定支出：房租、保險、貸款',19,SUBC,600);arrow(530,300,600,300,Y,3);});
  alphaDo(seg(u,.3,.74),()=>{
   [['必要支出',.5,Y],['想要的消費',.3,B],['儲蓄',.2,G]].forEach((r,i)=>alphaDo(seg(u,.32+i*.1,.46+i*.1),()=>{
    wt(620,236+i*90,r[0],21,r[2],800);bar(620,252+i*90,700,26,seg(u,.34+i*.1,.5+i*.1)*r[1]*1.6,r[2]);wt(1340,274+i*90,Math.round(r[1]*100)+'%',22,r[2],800);}));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,520,'比例只是起點，可請它建立每月更新的試算表',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,600,1,'收入與支出的取捨，由你決定'));
 }},
{t:'帳單分析與智慧插座',en:'Bills and smart plug data',dur:14,
 d:'帳單也可以交給 Claude 看。上傳電費或信用卡帳單，請它指出本月和上月差在哪裡。家裡若有智慧插座匯出用電紀錄，貼上來就能找出耗電最多的電器與時段，例如夜間待機。要不要關、何時關，由你決定。',
 s:[[0,'比較本月與上月'],[.4,'解讀智慧插座紀錄'],[.76,'關機由你決定']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);caseTag(230,150,'auto',1);
  alphaDo(seg(u,.02,.4),()=>{
   const cols=[240,170,170,170];
   cells(60,200,cols,['項目（示意）','上月','本月','差異'],52,true);
   [['電費','1,420','1,860','+440'],['瓦斯','380','350','-30'],['網路','599','599','0']].forEach((r,i)=>alphaDo(seg(u,.05+i*.08,.16+i*.08),()=>cells(60,252+i*52,cols,r,52,false,i===0?[null,null,['rgba(232,87,42,.12)',O],['rgba(232,87,42,.12)',O]]:null)));});
  alphaDo(seg(u,.42,.74),()=>{
   card(900,200,640,300,{bg:'rgba(7,27,39,.85)',st:Y,lw:2});wt(930,246,'智慧插座用電紀錄（示意）',22,Y,800);
   [['烘衣機',.8],['除濕機',.55],['舊冰箱',.45],['電視待機',.2]].forEach((r,i)=>{wt(930,300+i*50,r[0],19,'#fff',700);bar(1100,284+i*50,380,22,seg(u,.44+i*.05,.62+i*.05)*r[1],Y);});});
  alphaDo(seg(u,.76,.9),()=>{wt(60,560,'找出耗電最多的電器與時段，再決定怎麼調整',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,630,1,'數字對照原始帳單，斷電與操作由你確認'));
 }},
{t:'金融名詞解釋',en:'Plain-language terms',dur:14,
 d:'遇到看不懂的名詞，可以請 Claude 用白話解釋，例如電費單上的流動電費、基本費，或再生能源憑證是什麼。請它舉生活例子，並說明這個名詞的限制。要注意，解釋名詞不等於推薦商品，更不是投資建議。',
 s:[[0,'術語翻成白話'],[.4,'看懂電費單與憑證'],[.76,'解釋不等於推薦']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);caseTag(230,150,'wind',1);
  alphaDo(seg(u,.02,.4),()=>{
   winFrame(60,200,760,330,'Claude（示意）');
   bub(90,254,700,'複利是什麼？請用存錢的例子說明。','user',seg(u,.05,.16));
   wt(90,420,'利息會再生利息，時間越長差距越明顯',21,Y,700);wt(90,460,'但實際利率與風險，要看商品條款',19,SUBC,600);});
  alphaDo(seg(u,.42,.74),()=>{
   card(880,200,660,300,{bg:'rgba(7,27,39,.85)',st:G,lw:2});wt(910,246,'電費單與憑證名詞（示意）',22,G,800);
   [['基本費','固定收取，與用電量無關'],['流動電費','依用電度數計算'],['再生能源憑證','代表一度再生電力的證明']].forEach((r,i)=>{wt(910,300+i*64,r[0],20,G,800);wt(910,330+i*64,r[1],18,'#fff',600);});});
  alphaDo(seg(u,.76,.9),()=>{wt(60,590,'解釋名詞是整理資訊，不是推薦商品',23,O,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,660,1,'名詞定義與費率，以官方公告為準'));
 }},
{t:'何時該找專業人士',en:'When to see a professional',dur:14,
 d:'Claude 可以幫你整理資料、說明概念，但它不是持牌的理財顧問。投資標的選擇、稅務申報、債務協商、保險與退休規劃，牽涉你的完整財務狀況與法規，請找合格的專業人士。把 Claude 整理好的資料帶去諮詢，會更有效率。',
 s:[[0,'它能做與不能做'],[.4,'這些事找專業人士'],[.76,'帶整理好的資料去']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.4),()=>{
   card(60,200,700,260,{bg:'rgba(125,255,196,.08)',st:G,lw:2});wt(90,246,'適合交給 Claude',22,G,800);
   ['整理明細與分類','說明名詞與概念','試算預算與情境'].forEach((s,i)=>{check(100,290+i*52,true,G);wt(126,297+i*52,s,20,'#fff',700);});
   card(800,200,740,260,{bg:'rgba(232,87,42,.08)',st:O,lw:2});wt(830,246,'請找專業人士',22,O,800);
   ['投資標的選擇與買賣','稅務申報與節稅安排','債務協商、保險與退休規劃'].forEach((s,i)=>{circ(840,290+i*52-3,5,O,'none',0);wt(860,297+i*52,s,20,'#fff',700);});});
  alphaDo(seg(u,.5,.8),()=>{wt(60,540,'把整理好的資料帶去諮詢，會更有效率',23,G,800);});
  alphaDo(seg(u,.82,.99),()=>human(60,620,1,'重大財務決定，由你與持牌專業人士確認'));
 }},
{t:'個人理財回顧',en:'Recap',dur:13,
 d:'整理一下：明細可以貼上或上傳，請它分類；預算依收入與固定支出試算；帳單與智慧插座紀錄可以做比較；名詞請它用白話解釋；重大決定找專業人士。三種情境都適用，但都不是投資建議。下一集談健康資訊怎麼問。',
 s:[[0,'個人理財五步'],[.5,'三類情境都適用'],[.8,'下一集：健康資訊怎麼問']],
 draw(u){
  diagBG();floatParticles(8,91);
  alphaDo(seg(u,.02,.5),()=>{pipe(60,200,['記帳分類','預算分配','帳單分析','名詞解釋'],seg(u,.02,.5),[B,Y,G,P]);});
  alphaDo(seg(u,.5,.74),()=>{
   [['生活','家庭預算與帳單分析',B],['智慧自動化','智慧插座用電解讀',Y],['風能運維','電費單與憑證名詞',G]].forEach((r,i)=>{card(60+i*500,380,480,120,{bg:'rgba(7,27,39,.85)',st:r[2],lw:2});tag(86+i*500,398,r[0],{size:17,bg:r[2]});wt(86+i*500,472,r[1],22,'#fff',800);});});
  alphaDo(seg(u,.78,.88),()=>{wt(60,600,'Claude 幫你整理，重大決定由你與專業人士完成',24,G,800);});
  alphaDo(seg(u,.88,.97),()=>human(60,710,1,'投資、稅務與債務決定，找持牌專業人士確認'));
 }}
]};
