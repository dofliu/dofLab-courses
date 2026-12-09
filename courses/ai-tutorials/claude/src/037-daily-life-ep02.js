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

/* 037-daily-life-ep02 — 料理與飲食
   Claude AI 應用動畫館｜生活應用 第 2 集
   依 support.claude.com 上傳檔案（圖片）與 Projects 說明整理，資訊截至 2026-12 */

const EP={no:2,slug:'daily-life',t:'料理與飲食',en:'Cooking & Meals',
seriesName:'生活應用',total:8,
lede:'每天想「今天吃什麼」很耗神。這一集用冰箱食材變食譜、份量換算、採買清單、一週菜單、過敏與替代食材五個環節，示範怎麼和 Claude 一起規劃三餐；也示範智慧電鍋排程與出海人員的補給清單。食材安全、過敏與醫療飲食，最後由你與專業人員確認。',
facts:[['食材變食譜','拍照或列出冰箱食材','圖片可上傳讓 Claude 辨識，辨識結果要你再核對'],['份量換算','人數改了，用量跟著算','調味料先少放，邊試邊調'],['採買清單','扣掉家裡已有的','依賣場區域分組更好買'],['一週菜單','把食材排進七天','可交給智慧電鍋與烤箱排程'],['過敏與替代','列出禁忌再請它替換','過敏與疾病飲食以醫師、營養師為準']],
note:'說明：本集為教育用途示意動畫，介面為重新繪製的示意圖，非官方畫面。「可上傳圖片讓 Claude 檢視與分析」依 support.claude.com「Upload files to Claude」說明整理，資訊截至 2026-12，細節以官方最新說明為準。食譜、份量、時間、溫度、設備型號與出海補給內容均為虛構的示意或典型範例，並非任何特定產品、公司或案場資料。AI 提供食譜與菜單建議；食材是否新鮮、煮熟與保存安全、食物過敏與疾病飲食（如糖尿病、腎臟病），以及智慧家電實際開機與出海作業補給，一律由你、醫師營養師與現場人員確認。',
shots:[
{t:'冰箱食材變食譜',en:'From fridge to recipe',dur:14,
 d:'冰箱裡剩一些菜，不知道煮什麼？把食材列給 Claude，或拍張照片上傳，它可以檢視圖片並提出幾道食譜。告訴它時間、器具與口味，建議會更貼近。辨識結果可能有誤，要再核對一次。',
 s:[[0,'拍照或列出食材'],[.4,'三道食譜建議'],[.76,'辨識結果要再核對']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.36),()=>{
   winFrame(60,200,820,360,'Claude（示意）');
   fileTag(90,252,300,'冰箱照片.jpg',B);
   bub(90,306,740,'有雞蛋、番茄、豆腐，20 分鐘內能煮什麼？','user',seg(u,.06,.16));
   wt(90,480,'時間 20 分鐘｜只有一個炒鍋｜口味清淡',19,SUBC,600);});
  alphaDo(seg(u,.4,.74),()=>{
   [['番茄炒蛋',Y],['番茄豆腐湯',G],['蛋豆腐煎餅',B]].forEach((r,i)=>alphaDo(seg(u,.42+i*.08,.54+i*.08),()=>{card(920,200+i*110,620,92,{bg:'rgba(7,27,39,.85)',st:r[1],lw:2});wt(950,258+i*110,r[0],24,'#fff',800);wt(1390,258+i*110,'約 15 分鐘',20,r[1],700);}));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,620,'列食材或上傳照片，再補上時間、器具與口味',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,690,1,'食材是否新鮮、辨識是否正確，由你確認'));
 }},
{t:'份量換算',en:'Scaling portions',dur:14,
 d:'食譜是兩人份，今天卻要煮六人份？請 Claude 換算並列成表格。主食材可以直接乘，但調味料不要照比例硬乘，先放七成，邊試邊調。鍋子大小與烹煮時間也要跟著想一想。',
 s:[[0,'兩人份變六人份'],[.4,'調味料先少放'],[.76,'鍋具與時間也要想']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  const cols=[300,240,240,300];
  alphaDo(seg(u,.02,.6),()=>{
   cells(60,200,cols,['材料（示意）','2 人份','6 人份','提醒'],56,true);
   [['雞蛋','3 顆','9 顆','分批炒'],['番茄','2 顆','6 顆',''],['鹽','1/4 茶匙','先 1 茶匙','邊試邊調'],['食用油','1 大匙','2 大匙','視鍋具']].forEach((r,i)=>alphaDo(seg(u,.06+i*.08,.18+i*.08),()=>cells(60,256+i*56,cols,r,56,false,i===2?[null,null,['rgba(242,194,48,.12)',Y],['rgba(242,194,48,.12)',Y]]:null)));});
  alphaDo(seg(u,.5,.74),()=>{card(60,520,1080,90,{bg:'rgba(232,87,42,.1)',st:O,lw:2});wt(90,576,'調味料不要照比例硬乘，先放七成再嘗味道',23,O,800);});
  alphaDo(seg(u,.78,.9),()=>{wt(60,660,'份量變大，鍋子與烹煮時間也要跟著調整',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,720,1,'口味與熟度，由你試吃決定'));
 }},
{t:'採買清單',en:'The shopping list',dur:14,
 d:'決定好菜色後，請 Claude 整理採買清單。先告訴它家裡已經有什麼，它會扣掉重複的，再依蔬果、肉蛋、乾貨分區排好，到賣場一路走下去就不會漏買。價格會變動，只當作參考。',
 s:[[0,'扣掉家裡已有的'],[.4,'依賣場區域分組'],[.76,'價格只當參考']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);
  alphaDo(seg(u,.02,.3),()=>{card(60,200,420,150,{bg:'rgba(7,27,39,.85)',st:B,lw:2});wt(86,244,'家裡已有',21,B,800);wt(86,290,'鹽、油、醬油、雞蛋',20,'#fff',700);arrow(490,275,560,275,Y,3);});
  alphaDo(seg(u,.3,.72),()=>{
   [['蔬果區',['番茄 6 顆','青江菜 2 把'],G],['肉品與豆製品',['雞胸肉 600 g','板豆腐 2 塊'],Y],['乾貨區',['白米 1 包','海苔 1 包'],P]].forEach((r,i)=>alphaDo(seg(u,.32+i*.1,.46+i*.1),()=>{
    card(580+i*320-(i>0?0:0),200,300,300,{bg:'rgba(7,27,39,.85)',st:r[2],lw:2});para(600+i*320,250,r[0],260,21,r[2],800,28);
    r[1].forEach((s,j)=>{check(610+i*320,310+j*60,false,r[2]);wt(636+i*320,317+j*60,s,19,'#fff',700);});}));});
  alphaDo(seg(u,.76,.9),()=>{wt(60,560,'依賣場區域排序，一路走下去就不漏買',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,640,1,'價格與品質，到賣場由你判斷'));
 }},
{t:'一週菜單與智慧家電',en:'Weekly menu and smart cooking',dur:14,
 d:'接著排一週菜單：把剩菜利用、蛋白質輪替都告訴 Claude，它能排出七天，並標出哪天可以先備料。想讓智慧電鍋或烤箱幫忙，可以請它寫出定時的設定建議，例如下班前半小時開始煮。實際開機與設定，仍由你在機器上操作。',
 s:[[0,'排出七天菜單'],[.4,'智慧電鍋定時建議'],[.76,'開機由你操作']],
 draw(u){
  sceneBG();caseTag(60,150,'auto',1);
  const cols=[200,360,360];
  alphaDo(seg(u,.02,.4),()=>{
   cells(60,200,cols,['星期','晚餐（示意）','備料'],52,true);
   [['週一','番茄炒蛋','週日洗菜'],['週二','雞胸肉沙拉','先醃雞肉'],['週三','豆腐味噌湯','—'],['週四','咖哩飯','週三切菜']].forEach((r,i)=>alphaDo(seg(u,.06+i*.07,.16+i*.07),()=>cells(60,252+i*52,cols,r,52,false)));});
  alphaDo(seg(u,.42,.74),()=>{
   card(1020,200,520,330,{bg:'rgba(7,27,39,.85)',st:Y,lw:2});wt(1050,246,'智慧電鍋排程（示意）',22,Y,800);
   clock(1110,350,50,seg(u,.44,.7)*.4+.25,Y);
   para(1190,330,'17:30 開始煮，18:00 完成保溫',320,20,'#fff',700,28);
   wt(1050,470,'設定建議，由你在機器上確認',19,SUBC,600);});
  alphaDo(seg(u,.76,.9),()=>{wt(60,540,'剩菜利用、蛋白質輪替，都可以請 Claude 一起排',23,G,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,610,1,'開機與設定由你操作，離家加熱要留意安全'));
 }},
{t:'過敏與替代食材',en:'Allergies and substitutes',dur:14,
 d:'家人有過敏或不吃的食物，先把禁忌列清楚，再請 Claude 找替代食材。例如蛋改用豆腐，牛奶改用燕麥奶。不過過敏與疾病飲食，要以醫師或營養師的建議為準。同樣的方法也能用在出海人員的補給清單，要列出人數、天數、保存條件與各人禁忌。',
 s:[[0,'先列禁忌再找替代'],[.4,'出海補給清單'],[.76,'過敏與疾病飲食問專業']],
 draw(u){
  sceneBG();caseTag(60,150,'life',1);caseTag(230,150,'wind',1);
  alphaDo(seg(u,.02,.4),()=>{
   [['蛋','豆腐、香蕉泥'],['牛奶','燕麥奶、豆漿'],['花生','葵花籽醬']].forEach((r,i)=>alphaDo(seg(u,.04+i*.08,.18+i*.08),()=>{card(60,200+i*84,640,70,{bg:'rgba(7,27,39,.85)',st:[Y,B,G][i],lw:2});wt(86,244+i*84,'避開：'+r[0],21,'#fff',800);arrow(290,235+i*84,340,235+i*84,Y,3);wt(360,244+i*84,r[1],21,[Y,B,G][i],800);}));});
  alphaDo(seg(u,.42,.74),()=>{
   card(740,200,800,250,{bg:'rgba(7,27,39,.85)',st:G,lw:2});wt(770,246,'出海補給清單（示意）',22,G,800);
   ['6 人 × 3 天，需耐放與易保存','常溫便當與飲用水，備足一天','列出各人過敏與宗教飲食禁忌'].forEach((s,i)=>{circ(780,290+i*50,5,G,'none',0);wt(800,297+i*50,s,19,'#fff',700);});});
  alphaDo(seg(u,.76,.9),()=>{wt(60,560,'過敏與疾病飲食，以醫師、營養師的建議為準',23,O,800);});
  alphaDo(seg(u,.9,.99),()=>human(60,630,1,'補給、過敏與出海安全，由人員與主辦單位確認'));
 }},
{t:'料理與飲食回顧',en:'Recap',dur:13,
 d:'整理一下：用冰箱食材變食譜；份量換算時調味料先少放；採買清單扣掉已有的；排一週菜單並搭配定時；過敏禁忌要先列清楚。三種情境都適用，食材安全與健康相關的最後確認由你完成。下一集談個人理財入門。',
 s:[[0,'料理與飲食五步'],[.5,'三類情境都適用'],[.8,'下一集：個人理財入門']],
 draw(u){
  diagBG();floatParticles(8,91);
  alphaDo(seg(u,.02,.5),()=>{pipe(60,200,['食材變食譜','份量換算','採買清單','一週菜單'],seg(u,.02,.5),[B,Y,G,P]);});
  alphaDo(seg(u,.5,.74),()=>{
   [['生活','冰箱食材變食譜',B],['智慧自動化','智慧電鍋定時建議',Y],['風能運維','出海人員補給清單',G]].forEach((r,i)=>{card(60+i*500,380,480,120,{bg:'rgba(7,27,39,.85)',st:r[2],lw:2});tag(86+i*500,398,r[0],{size:17,bg:r[2]});wt(86+i*500,472,r[1],22,'#fff',800);});});
  alphaDo(seg(u,.78,.88),()=>{wt(60,600,'Claude 幫你規劃，食材與健康把關由你完成',24,G,800);});
  alphaDo(seg(u,.88,.97),()=>human(60,710,1,'食材安全、過敏與出海補給，由你與專業人員確認'));
 }}
]};
