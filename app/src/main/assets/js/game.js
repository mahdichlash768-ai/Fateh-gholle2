const $=id=>document.getElementById(id);
/* ================= data ================= */
/* len, cab from/to, cab height, wheel radius, bed, spare, open */
const V=(n,t,price,hp,grip,fuel,len,a,b,ch,r,bed,spare,open,c,tone)=>({n,t,price,hp,grip,fuel,len,a,b,ch,r,bed,spare,open,c,tone});
const CARS=[
V('کویرپیما ۸۰','شاسی بزرگ کلاسیک',0,215,1.05,1,5,-2.3,1,1.15,.8,0,1,0,0xd6c9a8,42),
V('کویرپیما ۱۰۰','شاسی بزرگ هشت‌سیلندر',9000,235,1.08,1.15,5.2,-2.4,1,1.1,.82,0,1,0,0xc3c9cf,36),
V('باربر دوکابین','پیکاپ جان‌سخت',5000,170,1,.9,5.3,-.6,1.4,1.05,.8,1,0,0,0xe9edf0,50),
V('مزرعه ۲۲','وانت تک‌کابین قدیمی',1500,120,.9,.75,4.7,.1,1.35,1,.68,1,0,0,0x2458b8,58),
V('سرباز ۷','جیپ روباز کلاسیک',3500,125,1.15,1,4,-1.4,.5,1,.82,0,1,1,0x5fa324,54),
V('صخره‌نورد','جیپ مخصوص سنگ',12000,285,1.3,1.2,4.3,-1.6,.6,1.1,.92,0,1,0,0xd8301f,46),
V('جنگلبان','شاسی جعبه‌ای',4500,190,1.05,1,4.5,-2.1,.8,1.05,.74,0,0,0,0x35533a,52),
V('شهباز کوهی','جیپ شاسی‌بلند',6000,180,1.1,1,4.6,-2,.7,1.1,.82,0,1,0,0x9a7b4f,48),
V('دشت‌بان','شاسی سنگین بیابان',11000,280,1.15,1.25,5.3,-2.4,1.1,1.2,.86,0,1,0,0x223e74,33),
V('سنجاب','شاسی کوچک و سبک',2500,85,1.1,.65,3.6,-1.55,.55,1.15,.72,0,1,0,0xc8e619,66),
V('تندر ۸','پیکاپ مدرن',8000,175,1.05,.9,5.4,-.7,1.35,1.02,.8,1,0,0,0x2b2d31,44),
V('تندر ۹','پیکاپ مدرن توربو',14000,224,1.15,1,5.5,-.7,1.4,1.05,.82,1,0,0,0xf2f4f6,40),
Object.assign(V('آبی اصیل','سدان کلاسیک',0,85,.95,.7,4.7,-1.05,.95,.72,.56,0,0,0,0x1f5fbf,62),{sedan:1})];
const PARTS=[
['لاستیک‌ها','road','لاستیک جاده‌ای',500,'تند روی آسفالت، ضعیف در گل و برف'],['لاستیک‌ها','mud','لاستیک گل‌درشت',900,'فرورفتن در گل کمتر'],['لاستیک‌ها','snow','لاستیک برفی',900,'چسبندگی روی برف و یخ'],['لاستیک‌ها','rockt','لاستیک سنگی',900,'چسبندگی روی سنگ'],
['رینگ‌ها','rimG','رینگ طلایی',600,'ظاهر'],['رینگ‌ها','rimB','رینگ مشکی',500,'ظاهر'],
['سپرها','bumper','سپر آفرودی',800,'آسیب برخورد کمتر'],['سپرها','skid','محافظ زیر',600,'آسیب کمتر'],
['چراغ‌ها','led','نوار LED سقفی',700,'دید شب بیشتر'],['چراغ‌ها','guard','محافظ چراغ',250,'ظاهر'],
['وینچ','winch','وینچ و قلاب',1000,'بیرون‌کشیدن بدون آسیب'],
['ظاهری','roofc','سقف مشکی',300,'ظاهر'],['ظاهری','stripe','نوار بدنه',250,'ظاهر'],['ظاهری','sticker','برچسب قله',200,'ظاهر'],['ظاهری','flare','گلگیر پهن',400,'ظاهر'],['ظاهری','step','رکاب',300,'ظاهر'],['ظاهری','spare','لاستیک زاپاس',300,'ظاهر'],['ظاهری','tow','قلاب یدک‌کش',200,'ظاهر'],
['تجهیزات برفی','chain','زنجیر چرخ',750,'برف و یخ عالی، روی سنگ کند'],
['تجهیزات گل‌ولای','snork','اسنورکل',650,'عبور از رودخانه بدون آسیب'],
['کمپینگ','rack','باربند',400,'ظاهر'],['کمپینگ','box','جعبه ابزار',300,'تعمیر در کمپ'],['کمپینگ','tank','مخزن آب',300,'ظاهر'],['کمپینگ','tent','چادر سقفی',900,'بنزین و تعمیر در کمپ']];
const UPS=[['eng','موتور'],['gear','گیربکس'],['susp','تعلیق'],['shock','کمک‌فنر'],['brk','ترمز'],['drive','انتقال قدرت'],['lamp','چراغ‌ها']];
const PAINTS=[0xe9edf0,0x2b2d31,0xd8301f,0xff8a1f,0xffd23f,0x35703f,0x2458b8,0xd8ccae,0x8c1c2b,0x6b2fa0,0x1aa6a0,0x8d939a,0x0b0c0e,0x6b4a2f];
const SURF={asphalt:['آسفالت',9,.15,0,0x35373b],dirt:['خاک',7,.35,0,0x8a6a48],sand:['شن',5,.7,.25,0xd8b676],soft:['ماسه نرم',4,1.1,.7,0xe6ca8c],mud:['گل',2.8,1,1,0x4a2f1c],snow:['برف',2.4,.7,.6,0xccdae6],ice:['یخ',.7,.1,0,0x9fd0e6],rock:['سنگ',8,.45,0,0x77706a],grass:['چمن',6.5,.4,0,0x55803a],rough:['مسیر ناهموار',6.5,.6,0,0x695747]};
const WEATHER={sunny:['آفتابی',0x8fb8e8,90,420,0xfff0d0,2.2,1.1,'',1],cloudy:['ابری',0x8d97a4,70,330,0xd6dde8,1.2,1,'',1],rain:['بارانی',0x5f6b78,50,240,0xb8c4d4,.9,.85,'rain',.8],storm:['باران شدید',0x3c4550,30,170,0x99a8bc,.6,.7,'storm',.65],snow:['برفی',0x9aa8b8,45,220,0xdfe8f5,1,1,'snow',.85],blizzard:['کولاک',0xc3ccd6,8,75,0xdfe8f5,.8,1,'blizzard',.75],fog:['مه‌آلود',0xa9b0b4,6,90,0xd8dde0,.8,1,'',.95],sand:['طوفان شن',0xc79a5c,6,80,0xffd39a,1,1,'sand',.9],sunset:['غروب',0xc4735a,60,330,0xff9a55,2,.75,'',1],night:['شب',0x0b1226,30,190,0x8fa8e0,.35,.3,'',1],dawn:['طلوع',0xd99b8c,60,330,0xffc08a,1.6,.85,'',1]};
const GARAGE={x:0,z:80},SUMMIT={x:0,z:-205},CAMPS=[{x:-45,z:-20},{x:55,z:-95},{x:-170,z:110}];
const MISSIONS=[
{id:'summit',n:'فتح قله',d:'به پرچم روی بلندترین قله برس.',s:3,m:3000,xp:300,p:[SUMMIT]},
{id:'rocky',n:'گذر سنگی',d:'از میان کوهستان سنگی رد شو.',s:2,m:1500,xp:150,p:[{x:-105,z:-105},{x:-175,z:-150},{x:-215,z:-90}]},
{id:'lake',n:'دریاچه یخ‌زده',d:'خودت را به وسط دریاچه برسان.',s:2,m:1200,xp:120,p:[{x:120,z:-170}]},
{id:'cave',n:'کشف غار',d:'غار سنگی جنگل را پیدا کن.',s:1,m:800,xp:100,p:[{x:-195,z:30}]},
{id:'ice',n:'غار یخی',d:'غار یخی شمال را پیدا کن.',s:2,m:1100,xp:120,p:[{x:175,z:-235}]},
{id:'forest',n:'مسیر جنگلی',d:'سه نشانه‌ی جنگل گلی را بگیر.',s:2,m:1300,xp:140,p:[{x:-110,z:50},{x:-165,z:85},{x:-220,z:130}]},
{id:'oasis',n:'واحه',d:'از بیابان به واحه برس.',s:1,m:900,xp:100,p:[{x:200,z:90}]},
{id:'race',n:'مسابقه خاکی',d:'چهار نقطه را در کمتر از ۷۵ ثانیه رد کن.',s:3,m:2000,xp:220,time:75,p:[{x:40,z:110},{x:40,z:180},{x:-50,z:180},{x:-20,z:95}]},
{id:'cargo',n:'حمل محموله',d:'بار را از روستا به کمپ ببر، بدون آسیب زیاد.',s:2,m:1700,xp:180,cargo:1,p:[{x:150,z:40},{x:55,z:-95}]},
{id:'photo',n:'عکاس طبیعت',d:'در سه منطقه‌ی مختلف عکس بگیر.',s:1,m:1000,xp:120,p:[]}];
const CHESTS=[[-235,-190],[-60,-150],[90,-240],[230,-120],[240,180],[120,150],[-240,210],[-130,-10],[30,-215],[-20,230]].map(([x,z])=>({x,z}));
/* ================= save ================= */
let P={tod:16.6,money:2000,xp:0,car:12,owned:[0,12],cars:{},done:[],chests:[],seen:[],photos:[],shots:[],set:{gfx:'medium',sound:true,damage:'normal',btn:1,auto:false,ctrl:'wheel'}};
try{const s=JSON.parse(localStorage.getItem('fateh2'));if(s&&s.owned)P=Object.assign(P,s,{set:Object.assign(P.set,s.set)})}catch(e){}
if(!P.owned.includes(12)){P.owned.push(12);P.car=12;P.set.auto=false}
const save=()=>{try{localStorage.setItem('fateh2',JSON.stringify(P))}catch(e){}};
const cfg=i=>P.cars[i]||(P.cars[i]={color:CARS[i].c,parts:[],own:[],up:{},dirt:0,snow:0});
const has=k=>cfg(P.car).parts.includes(k),lvl=k=>cfg(P.car).up[k]||0;
/* ================= terrain ================= */
const bump=(x,z,px,pz,s)=>Math.exp(-((x-px)**2+(z-pz)**2)/(s*s));
const PEAKS=[[0,-205,52,72],[-190,-200,38,36],[-135,-225,30,30],[-245,-130,34,32],[-150,-135,16,22],[95,-260,26,34],[235,-210,30,40],[-40,60,0,1],[60,20,7,35],[-70,150,6,40]];
const riverX=z=>75+22*Math.sin(z*.022);
const BRIDGES=[{z:45},{z:150}];
const LAKE={x:-150,z:190,r:22};
/* bends every border between regions so none of them is a straight line */
const warp=(x,z)=>[x+14*Math.sin(z*.047)+6*Math.sin(z*.131+x*.061)+3*Math.sin(x*.29+z*.23),z+13*Math.sin(x*.043+1.7)+6*Math.sin(x*.117+z*.071)+3*Math.sin(z*.27-x*.19)];
const onBridge=(x,z)=>BRIDGES.some(b=>Math.abs(z-b.z)<5&&Math.abs(x-riverX(b.z))<12);
const desertW=(x,z)=>Math.max(0,Math.min(1,(x-100)/40))*Math.max(0,Math.min(1,(z+80)/40));
function base(x,z){
 let h=0;for(const [px,pz,a,s] of PEAKS)h+=a*bump(x,z,px,pz,s);
 const rocky=Math.max(bump(x,z,-180,-160,90),0);
 h+=rocky*(2.2*Math.abs(Math.sin(x*.11)*Math.sin(z*.13))+.9*Math.sin(x*.31+z*.17));
 const w=desertW(x,z);if(w)h+=w*(4*Math.pow(Math.sin(x*.045+Math.sin(z*.021)*2),2)+2.6*Math.pow(Math.sin(z*.07+x*.018),2)*Math.abs(Math.sin(x*.013+1)));
 h+=1.1*Math.sin(x*.043)*Math.cos(z*.037)+.45*Math.sin(x*.13+z*.09)+.14*Math.sin(x*.9)*Math.sin(z*.8);
 /* dry canyon in the north-west */
 h-=9*Math.exp(-(((x+120+18*Math.sin(z*.03))/9)**2))*Math.max(0,Math.min(1,(-z-150)/30));
 const lk=Math.max(0,Math.min(1,(42-Math.hypot(x-120,z+170))/10));h=h*(1-lk)+lk;
 /* flat ground at the garage */
 const g=bump(x,z,GARAGE.x,GARAGE.z,30);h=h*(1-g)+g*1;
 const lw=Math.max(0,Math.min(1,(LAKE.r+9-Math.hypot(x-LAKE.x,z-LAKE.z))/12));return h*(1-lw)-1.9*lw;
}
function height(x,z){
 let h=base(x,z);const d=Math.abs(x-riverX(z));
 if(z>-70&&d<11){if(onBridge(x,z))return base(riverX(z)-12,z)*.5+base(riverX(z)+12,z)*.5+.25;h-=2.2*Math.pow(1-d/11,1)*Math.min(1,(z+70)/20)}
 return h;
}
const roadDist=(x,z)=>Math.min(Math.abs(x)+(z<20||z>100?99:0),Math.hypot(Math.max(0,Math.abs(x)-100),z-45));
const trailX=z=>16*Math.sin(z*.035);
function surf(x,z){
 if(onBridge(x,z)&&z>-70)return'rough';
 if(Math.hypot(x-120,z+170)<30)return'ice';
 if(roadDist(x,z)<5)return'asphalt';
 if(Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+4)return'mud';
 const [X,Z]=warp(x,z);
 if(z<-25&&z>-205&&Math.abs(x-trailX(z))<5)return Z<-120?'snow':Z<-70?'mud':'rough';
 if(Z<-95&&X>-95)return'snow';
 if(X<-85&&Z<-60)return Math.sin(x*.08)*Math.sin(z*.07)>.3?'rough':'rock';
 if(X<-80&&Z>-60)return Math.sin(x*.09+1)*Math.sin(z*.075)>.12?'mud':'grass';
 if(desertW(X,Z)>.5)return Math.sin(x*.05)*Math.sin(z*.04)>.35?'soft':'sand';
 return Math.abs(Math.sin(X*.03+Z*.011))<.16?'dirt':'grass';
}
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const SOLID={},PEB={},ROCKS=[],PEBS=[],TREES=[],BUSHES=[];
const put=(G,o)=>{const k=Math.floor(o.x/8)+','+Math.floor(o.z/8);(G[k]||(G[k]=[])).push(o)};
function near(G,x,z,f){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)for(const o of G[a+','+b]||[])f(o)}
const keepClear=(x,z)=>Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+3||roadDist(x,z)<8||(z<-20&&z>-215&&Math.abs(x-trailX(z))<8)||Math.hypot(x-GARAGE.x,z-GARAGE.z)<22||Math.abs(x-riverX(z))<13&&z>-70||MISSIONS.some(m=>m.p.some(p=>Math.hypot(x-p.x,z-p.z)<9))||CHESTS.concat(CAMPS).some(p=>Math.hypot(x-p.x,z-p.z)<7);
for(let i=0;i<5200;i++){
 const x=rnd()*580-290,z=rnd()*580-290,s=surf(x,z),k=rnd();if(keepClear(x,z)||s==='ice')continue;
 const rocky=s==='rock'||s==='rough';
 if(rocky&&k<.5){const o={x,z,r:.5+rnd()*rnd()*3};ROCKS.push(o);put(SOLID,o)}
 else if(x<-80&&z>-60){const o={x,z,r:.5,type:k<.8?'leaf':'log',k:.6+rnd()};if(k<.65){TREES.push(o);put(SOLID,o)}else BUSHES.push(o)}
 else if(z<-95){if(k<.22){const o={x,z,r:.5,type:'pine',k:.7+rnd()};TREES.push(o);put(SOLID,o)}else if(k<.27){const o={x,z,r:.7+rnd()*1.4};ROCKS.push(o);put(SOLID,o)}}
 else if(desertW(x,z)>.5){if(k<.05){const o={x,z,r:1+rnd()*2,sand:1};ROCKS.push(o);put(SOLID,o)}}
 else if(k<.07){const o={x,z,r:.5,type:'leaf',k:.6+rnd()*.7};TREES.push(o);put(SOLID,o)}else if(k<.35)BUSHES.push({x,z,k:.5+rnd()});else if(k<.38){const o={x,z,r:.6+rnd()};ROCKS.push(o);put(SOLID,o)}
}
for(let i=0;i<34;i++){const a=i*1.7;const o={x:200+Math.cos(a)*(14+i%5*3),z:90+Math.sin(a)*(14+i%4*3),r:.4,type:'palm',k:.8+rnd()*.5};if(!keepClear(o.x,o.z)){TREES.push(o);put(SOLID,o)}}
for(let i=0;i<6000;i++){const x=rnd()*500-300,z=rnd()*420-300,s=surf(x,z);if(s!=='rock'&&s!=='rough'&&s!=='dirt'&&s!=='snow'&&s!=='mud')continue;if(s==='snow'&&rnd()<.6)continue;const o={x,z,r:.18+rnd()*rnd()*.4};PEBS.push(o);put(PEB,o)}
function ground(x,z){let p=0;near(PEB,x,z,o=>{const d=((x-o.x)**2+(z-o.z)**2)/(o.r*o.r*2.4);if(d<1)p=Math.max(p,o.r*.7*(1-d))});return height(x,z)+p}
/* ================= vehicle physics ================= */
let S,weather='sunny',four=false,gear=0,lights=false;
const held={gas:false,brake:false,hand:false},J={x:0,y:0},L={x:0,y:0};
function spawn(x,z,yaw){S={x,z,yaw,vx:0,vz:0,vf:0,vr:0,fuel:100,hp:100,bog:0,stuck:false,gasT:0,last:'',surf:'dirt',note:'',noteT:0,time:0,thr:0}}
spawn(GARAGE.x,GARAGE.z,Math.PI/2);
function note(t,n){S.note=t;S.noteT=n||2.5}
let onHit=()=>{};
function step(dt){
 const c=CARS[P.car],sn=surf(S.x,S.z),sf=SURF[sn];S.surf=sn;S.time+=dt;S.noteT-=dt;
 const gas=S.fuel>0?(held.gas?1:J.y<-.25?-J.y:0):0,back=S.fuel>0&&(held.brake||J.y>.35),steer=J.x;S.thr=gas;
 const fx=Math.cos(S.yaw),fz=-Math.sin(S.yaw),rx=Math.sin(S.yaw),rz=Math.cos(S.yaw);
 let vf=S.vx*fx+S.vz*fz,vr=S.vx*rx+S.vz*rz;
 S.gasT=gas>.8?S.gasT+dt:Math.max(0,S.gasT-dt*4);
 let sink=sf[3]*(1.6-.6*TSIZE[cfg(P.car).tsize??1]);if(has('road'))sink*=1.35;if(has('mud')&&sn==='mud')sink*=.55;if(has('snow')&&sn==='snow')sink*=.6;if(has('chain')&&sn==='snow')sink*=.6;
 const help=(four?.3:1)/(1+lvl('drive')*.25);
 if(sink&&gas)S.bog+=dt*sink*help*((S.gasT>2.5?.14:0)+(Math.abs(vf)<2.5&&S.gasT>.8?.24:0));else S.bog-=dt*(sink?(Math.abs(vf)>1?.25:.06):1);
 S.bog=Math.max(0,Math.min(1,S.bog));
 if(!S.stuck&&S.bog>=1){S.stuck=true;S.last='gas';note('گیر کردی! گاز و عقب را نوبتی بزن، یا وینچ')}
 if(S.stuck){const d=gas?'gas':back?'brake':'';if(d&&d!==S.last){S.bog-=four?.18:.11;S.last=d}if(S.bog<.5){S.stuck=false;note('آزاد شدی')}}
 let power=(6+c.hp*.022)*(1+lvl('eng')*.12)*(.6+.4*S.hp/100)*(four?1.2:sink?.75:1)*(gear===1?1.25:1);
 const top=(12+c.hp*.035)*(1+lvl('gear')*.08)*(four?.65:1)*(gear===1?.55:gear===2?.8:1)*(has('chain')?.8:1)*(has('road')&&sn==='asphalt'?1.06:1);
 if(!S.stuck){
  if(gas&&vf<top)vf+=power*gas*(1-S.bog*.7)*dt*(vf<0?2:1);
  if(back){if(vf>.5)vf-=(14+lvl('brk')*3)*dt*(.25+Math.min(1,sf[1]/9));else if(vf>-5)vf-=power*.6*dt}
 }
 const slope=(height(S.x+fx*1.6,S.z+fz*1.6)-height(S.x-fx*1.6,S.z-fz*1.6))/3.2;
 vf-=9.8*Math.max(-1.2,Math.min(1.2,slope))*.62*dt;
 vf*=Math.exp(-(sf[2]*(four?.6:1)*.35+.1+(held.hand?.9:0))*dt);
 if(!gas&&!back&&Math.abs(vf)<1.2&&(Math.abs(slope)<.2||held.hand))vf*=Math.exp(-8*dt);
 if(S.stuck)vf*=Math.exp(-12*dt);
 let grip=sf[1]*c.grip*WEATHER[weather][8];if(has('road'))grip*=sn==='asphalt'?1.3:.82;
 if(has('snow')&&(sn==='snow'||sn==='ice'))grip*=1.6;if(has('chain')&&(sn==='snow'||sn==='ice'))grip*=2;
 if(has('rockt')&&sn==='rock')grip*=1.3;if(has('mud')&&sn==='mud')grip*=1.4;
 if(held.hand)grip*=.14;else if(gas&&Math.abs(steer)>.75&&vf>10)grip*=.45;
 S.yaw-=steer*(held.hand?2.3:1.55)*Math.max(-1,Math.min(1,vf/5))*dt;
 const nx=Math.cos(S.yaw),nz=-Math.sin(S.yaw),mx=Math.sin(S.yaw),mz=Math.cos(S.yaw),wx=fx*vf+rx*vr,wz=fz*vf+rz*vr;
 const a=wx*nx+wz*nz,b=(wx*mx+wz*mz)*Math.exp(-grip*dt);
 S.vx=nx*a+mx*b;S.vz=nz*a+mz*b;S.vf=a;S.vr=b;S.x+=S.vx*dt;S.z+=S.vz*dt;
 const soft=(has('bumper')?.6:1)*(has('skid')?.85:1)*(P.set.damage==='off'?0:P.set.damage==='low'?.4:1);
 near(SOLID,S.x,S.z,o=>{const dx=S.x-o.x,dz=S.z-o.z,m=o.r+1.2,d=Math.hypot(dx,dz);
  if(d<m&&d>0){const ux=dx/d,uz=dz/d,hit=-(S.vx*ux+S.vz*uz);S.x=o.x+ux*m;S.z=o.z+uz*m;
   if(hit>0){S.vx+=ux*hit*1.25;S.vz+=uz*hit*1.25;S.vx*=.75;S.vz*=.75;if(hit>3.5){S.hp-=(hit-3)*2*soft;note('برخورد!');onHit(-(ux*Math.cos(S.yaw)-uz*Math.sin(S.yaw)),-(ux*Math.sin(S.yaw)+uz*Math.cos(S.yaw)))}}}});
 if(!has('snork')&&(z0(sn)&&!onBridge(S.x,S.z)&&height(S.x,S.z)<base(S.x,S.z)-1.5||Math.hypot(S.x-LAKE.x,S.z-LAKE.z)<LAKE.r-5)){S.hp-=dt*3*soft;S.vf*=1-dt;S.vx*=1-dt;S.vz*=1-dt;if(S.noteT<=0)note('آب عمیق است! پل یا اسنورکل')}
 S.x=Math.max(-290,Math.min(290,S.x));S.z=Math.max(-290,Math.min(290,S.z));
 S.fuel=Math.max(0,S.fuel-dt*c.fuel*(gas?(four?.75:.55)*gas:back?.3:.02));
 S.hp=Math.max(15,S.hp);
}
function z0(){return Math.abs(S.x-riverX(S.z))<9&&S.z>-55}
/* ================= graphics ================= */
let renderer,scene,camera,sun,hemi,car,body,paint,glassM,wheels=[],spins=[],tracks,parts,precip,roofSnow,headL,clouds,sunGlow,waters=[],ripples=[],markers=[],chestM=[],veg=[],room,fire=[];
let mode='menu',panel=null,view=0,trackN=0,partN=0,lastT={x:0,z:0},orbit={a:0,p:0},mAngle=.7,doorT=0,mission=null,rot=false,W=800,H=380;
const col=h=>new THREE.Color(h).convertSRGBToLinear();
const mat=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:col(c),roughness:.8},o||{}));
function mesh(g,m,x,y,z,p){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=true;(p||scene).add(o);return o}
const box=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
function tex(rep,lo){const n=128,cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d');
 for(let i=0;i<n;i+=2)for(let j=0;j<n;j+=2){const v=lo+Math.random()*(255-lo)|0;g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(i,j,2,2)}
 const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t}
function crackNormal(){const n=256,cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d'),H=new Float32Array(n*n);
 const set=(x,y,v)=>{const i=((y%n+n)%n)*n+((x%n+n)%n);H[i]=Math.min(H[i],v)};
 for(let i=0;i<H.length;i++)H[i]=Math.random()*.25;
 for(let c=0;c<26;c++){let x=Math.random()*n,y=Math.random()*n,a=Math.random()*6.3;for(let k=0;k<70;k++){a+=(Math.random()-.5)*.8;x+=Math.cos(a);y+=Math.sin(a);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)set((x+u)|0,(y+v)|0,u||v?-.6:-1.4)}}
 const im=g.createImageData(n,n),at=(x,y)=>H[((y+n)%n)*n+(x+n)%n];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const dx=at(x-1,y)-at(x+1,y),dy=at(x,y+1)-at(x,y-1),l=Math.hypot(dx,dy,1),i=(y*n+x)*4;im.data[i]=(dx/l*.5+.5)*255;im.data[i+1]=(dy/l*.5+.5)*255;im.data[i+2]=(1/l*.5+.5)*255;im.data[i+3]=255}
 g.putImageData(im,0,0);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t}
function points(n,size,color){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3).fill(-999),3));
 if(!color)g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));
 const p=new THREE.Points(g,new THREE.PointsMaterial(color?{size,color}:{size,vertexColors:true}));p.frustumCulled=false;scene.add(p);return p}
/* vegetation in 80 m tiles, so far tiles can be hidden on weak phones */
function instanced(list,geo,m,place,cell=80){const off=cell>80?cell/2:0,tiles={};list.forEach(o=>{const k=Math.floor((o.x+off)/cell)+','+Math.floor((o.z+off)/cell);(tiles[k]||(tiles[k]=[])).push(o)});
 const d=new THREE.Object3D();for(const k in tiles){const a=tiles[k],im=new THREE.InstancedMesh(cullable(geo,a,place),m,a.length);
  a.forEach((o,i)=>{d.rotation.set(0,0,0);d.scale.set(1,1,1);place(d,o,i);d.updateMatrix();im.setMatrixAt(i,d.matrix)});
  im.receiveShadow=true;im.frustumCulled=true;scene.add(im);const [x,z]=k.split(',');veg.push({m:im,x:+x*cell-off+cell/2,z:+z*cell-off+cell/2})}}
const U={uNoise:{value:null},uWet:{value:.15},uRefl:{value:null},uRes:{value:null},uOn:{value:0},uTime:{value:0},uMist:{value:null}};
function wetShader(sh){Object.assign(sh.uniforms,U);
 sh.vertexShader='attribute float road;varying float vRoad;varying vec3 vW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRoad=road;vW=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader=`varying float vRoad;varying vec3 vW;uniform float uWet,uOn,uTime;uniform sampler2D uRefl;uniform vec2 uRes;uniform vec3 uMist;
uniform sampler2D uNoise;
float vn(vec2 p){return texture2D(uNoise,p/256.).r;}
`+sh.fragmentShader
 .replace('#include <color_fragment>',`#include <color_fragment>
float grain=vn(vW.xz*14.),broad=vn(vW.xz*1.7);
diffuseColor.rgb*=mix(.72+.3*broad+.25*grain,.55+.8*grain+.12*broad,vRoad);
float pn=vn(vW.xz*.3)*.75+vn(vW.xz*.9)*.25;
float puddle=vRoad>.5?smoothstep(.62-uWet*.3,.7-uWet*.3,pn):smoothstep(.72,.82,pn)*smoothstep(.35,.8,uWet);
diffuseColor.rgb*=1.-.45*puddle;`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.14,puddle);')
 .replace('#include <tonemapping_fragment>',`if(uOn>.5){vec4 rf=texture2D(uRefl,gl_FragCoord.xy/uRes+(vn(vW.xz*5.+uTime)-.5)*.006);gl_FragColor.rgb=mix(gl_FragColor.rgb,rf.rgb,rf.a*puddle*.8);}
float md=length(vW.xz-vec2(0.,-205.)),mist=smoothstep(150.,40.,md)*exp(-pow((vW.y-10.)/9.,2.))*(.35+.4*vn(vW.xz*.045+vec2(uTime*.12,0.)));
gl_FragColor.rgb=mix(gl_FragColor.rgb,uMist,mist*smoothstep(15.,70.,length(vW-cameraPosition)));
#include <tonemapping_fragment>`);}
/* ---------- detailed sample area on the summit trail ---------- */
const inS=o=>o.z<-22&&o.z>-92&&Math.abs(o.x-trailX(o.z))<42;
const uCar={value:null};
function merge(list){const P0=[],C=[];for(const [g,c,m] of list){const n=g.index?g.toNonIndexed():g.clone();n.applyMatrix4(m);const a=n.attributes.position.array,k=col(c);
 for(let i=0;i<a.length;i+=3){P0.push(a[i],a[i+1],a[i+2]);const v=.82+rnd()*.3;C.push(k.r*v,k.g*v,k.b*v)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
const M=(x,y,z,sx,sy,sz,rx,ry,rz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(sx||1,sy||sx||1,sz||sx||1));
/* a tapering limb from point a to point b */
function limb(out,a,b,r0,r1,c){const A0=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(A0),len=d.length()||1;
 const g=new THREE.CylinderGeometry(r1,r0,len,9,3,true),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*Math.sin(Math.atan2(z,x)*7)+.08*Math.sin(y*9);p.setX(i,x*k);p.setZ(i,z*k)}
 const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()),mid=A0.addScaledVector(d,.5);
 out.push([g,c,new THREE.Matrix4().compose(mid,q,new THREE.Vector3(1,1,1))])}
function leaves(out,x,y,z,rad,n,colors,size){const g=new THREE.TetrahedronGeometry(1);
 size*=1.2;for(let i=0;i<Math.ceil(n*.6);i++){const a=rnd()*6.283,b=Math.acos(2*rnd()-1),r=rad*Math.cbrt(rnd());
  out.push([g,colors[i%colors.length],M(x+Math.sin(b)*Math.cos(a)*r,y+Math.cos(b)*r*.6,z+Math.sin(b)*Math.sin(a)*r,size,size*.25,size*.6,rnd()*3,rnd()*6,rnd()*3)])}}
/* kinds: pine, oak, birch, broadleaf, dry, broken, small, ancient */
const KINDS=[{h:8,r:.34,bark:0x4a3324,pine:1},{h:5.5,r:.45,bark:0x55402c,br:7,leaf:[0x3f6b24,0x55822c,0x2f5420]},{h:6.5,r:.2,bark:0xd9d5c8,br:6,leaf:[0x86ad3a,0x6f9a30,0xa8bd45]},
{h:6,r:.33,bark:0x5a4330,br:8,leaf:[0x2f6b35,0x458a40,0x23522a]},{h:5,r:.3,bark:0x6e6256,br:8},{h:2.6,r:.42,bark:0x54432f,br:2,broken:1},{h:2.8,r:.16,bark:0x4f3a28,br:5,leaf:[0x5f8a34,0x769b3c]},{h:7,r:.8,bark:0x463224,br:10,leaf:[0x35601f,0x4a7627,0x6b8a2e]}];
function treeGeo(k){const out=[],H=k.h;
 limb(out,[0,0,0],[.12,H*.5,.05],k.r*1.25,k.r*.75,k.bark);limb(out,[.12,H*.5,.05],[0,H,0],k.r*.75,k.broken?k.r*.6:.04,k.bark);
 for(let i=0;i<6;i++){const a=i*1.05+rnd()*.4,l=k.r*(2.2+rnd()*1.6);limb(out,[0,k.r*1.4,0],[Math.cos(a)*l,-.1,Math.sin(a)*l],k.r*.45,.03,k.bark)}
 leaves(out,0,.35,k.r*.8,k.r*.7,25,[0x4d6b2a],.09);
 if(k.pine){for(let t=0;t<9;t++){const y=1.6+t*.72,R=2.3*(1-t/10);for(let i=0;i<6;i++){const a=i*1.047+t*.5+rnd()*.3,x=Math.cos(a)*R,z=Math.sin(a)*R,e=y-.35-rnd()*.2;limb(out,[0,y,0],[x,e,z],.08,.015,k.bark);
    for(let j=1;j<=3;j++){const f=j/3.2;leaves(out,x*f,y+(e-y)*f,z*f,.42,14,[0x1f4030,0x2c5238,0x17352a],.22)}
    if(t>4)leaves(out,x*.6,y+(e-y)*.6+.16,z*.6,.28,7,[0xf2f6fa],.2)}}
  leaves(out,0,H,0,.45,30,[0x1f4030],.2)}
 else for(let i=0;i<k.br;i++){const a=i*2.4+rnd(),y=H*(.42+.5*i/k.br),l=H*.22+rnd()*H*.14,ex=Math.cos(a)*l,ez=Math.sin(a)*l,ey=y+l*(.25+rnd()*.5);
  limb(out,[0,y,0],[ex,ey,ez],k.r*.38,.03,k.bark);
  for(let j=0;j<2;j++){const f=.45+j*.3,bx=ex*f+(rnd()-.5),bz=ez*f+(rnd()-.5),by=y+(ey-y)*f+.5+rnd()*.5;limb(out,[ex*f,y+(ey-y)*f,ez*f],[bx,by,bz],k.r*.14,.015,k.bark);if(k.leaf)leaves(out,bx,by,bz,.55,22,k.leaf,.2)}
  if(k.leaf)leaves(out,ex,ey,ez,.8,45,k.leaf,.22)}
 return merge(out)}
/* wind, and blades that bend away from the car */
function swayMat(wind,bend){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,side:THREE.DoubleSide});
 m.onBeforeCompile=sh=>{sh.uniforms.uTime=U.uTime;sh.uniforms.uCar=uCar;sh.vertexShader='uniform float uTime;uniform vec3 uCar;\n'+sh.vertexShader.replace('#include <begin_vertex>',
  `#include <begin_vertex>
  vec4 root=modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
  transformed.x+=sin(uTime*1.7+root.x*.3+position.y*.5)*${wind.toFixed(3)}*max(position.y,0.);
  ${bend?'vec2 away=root.xz-uCar.xz;float near=1.-smoothstep(1.2,2.8,length(away));transformed.xz+=normalize(away+.001)*near*position.y*1.2;transformed.y*=1.-near*.65;':''}`)};
 m.customProgramCacheKey=()=>'sway'+wind+bend;return m}
function rockGeo(v,strata){const g=new THREE.IcosahedronGeometry(1,strata?2:1).toNonIndexed(),p=g.attributes.position,C=[],f=[2+rnd()*4,2+rnd()*4,2+rnd()*4,rnd()*6];
 const base0=col([0x77706a,0x6b6259,0x8a8074,0x5f5b57][v%4]);
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=1+.3*Math.sin(x*f[0]+f[3])*Math.sin(y*f[1]+1)*Math.sin(z*f[2]+2)+.12*Math.sin(x*9+y*7+z*8+v);
  x*=k;y*=k*(.55+(v%5)*.11);z*=k*(.8+(v%3)*.2);if(strata)x*=1+.07*Math.sign(Math.sin(y*11));p.setXYZ(i,x,y,z);
  const moss=y>.45&&Math.sin(x*4+z*5+v)>.3,t=(strata?.85+.25*Math.sin(y*9):.85)+(y>0?.15:-.1),c=moss?col(0x55692f):base0;C.push(c.r*t,c.g*t,c.b*t)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
function sampleArea(){
 const keep=Math.max(1,seed),spot=(min,span)=>{for(let i=0;i<20;i++){const z=-24-rnd()*66,d=(min+rnd()*span)*(rnd()<.5?-1:1),x=trailX(z)+d;if(!CAMPS.concat(CHESTS).some(c=>Math.hypot(x-c.x,z-c.z)<6))return{x,z}}return null};
 const stone=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,flatShading:true,normalMap:crackNormal(),normalScale:new THREE.Vector2(1.4,1.4)});
 const cast=()=>{const v=veg[veg.length-1];if(v)v.m.castShadow=true};
 const scatter=(geo,mt,list,place,shadow)=>{const n=veg.length;instanced(list,geo,mt,place,shadow?80:200);if(shadow)for(let i=n;i<veg.length;i++)veg[i].m.castShadow=true};
 const sit=(lift,sc)=>(d,o,i)=>{const k=o.k*(sc||1);d.position.set(o.x,height(o.x,o.z)+lift*k,o.z);d.scale.setScalar(k);d.rotation.set(0,i*2.4,0)};
 const make=(n,min,span,k0,k1)=>{const a=[];for(let i=0;i<n;i++){const p=spot(min,span);if(p){p.k=k0+rnd()*k1;a.push(p)}}return a};
 /* trees: the ones that already collide, plus more */
 const trees=TREES.filter(inS);for(const t of make(90,9,28,.7,.6)){t.r=.5;put(SOLID,t);trees.push(t)}
 const wood=swayMat(.006,false);KINDS.forEach((k,j)=>scatter(treeGeo(k),wood,trees.filter((t,i)=>i%8===j),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)-.15,o.z);d.scale.setScalar(Math.min(1.25,o.k));d.rotation.set(0,i*1.9,0)},true));
 /* 20 small stones, layered boulders */
 baked(Array.from({length:20},(_,v)=>[rockGeo(v),make(26,4.5,12,.12,.3),sit(.25)]),stone,true);
 const big=ROCKS.filter(inS),sets=[];for(let v=0;v<5;v++){sets.push([rockGeo(v,true),big.filter((r,i)=>i%5===v),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.r*.2,o.z);d.scale.setScalar(o.r);d.rotation.set(0,i*2.3,0)}]);
  sets.push([rockGeo(v+7,true),make(5,11,14,1,1.8),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.k*.15,o.z);d.scale.set(o.k,o.k*1.3,o.k);d.rotation.set(0,i,0)}])}baked(sets,stone,true);
 /* grass tufts, fresh and dry */
 const blade=new THREE.BufferGeometry();blade.setAttribute('position',new THREE.Float32BufferAttribute([-.035,0,0,.035,0,0,.12,.75,.04],3));
 const grass=swayMat(.09,true);[0x6e9a3c,0x3f6b2a,0x8fae45,0xb39b52].forEach(c=>{const out=[];for(let i=0;i<14;i++)out.push([blade,c,M((rnd()-.5)*.5,0,(rnd()-.5)*.5,1,.5+rnd(),1,(rnd()-.5)*.6,rnd()*6,(rnd()-.5)*.6)]);scatter(merge(out),grass,make(650,2.5,26,.6,.8),sit(0))});
 /* 12 bushes and plants, some flowering */
 const soft=swayMat(.03,true),flower=[0xffd23f,0xf2f2f2,0xd8456b,0x8a6ad8];
 for(let v=0;v<12;v++){const out=[],h=.35+(v%4)*.25;for(let i=0;i<5+v%3;i++){const a=i*1.4+v,x=Math.cos(a)*h*.7,z=Math.sin(a)*h*.7,y=h*(.6+rnd()*.7);limb(out,[0,0,0],[x,y,z],.035,.008,0x55402c);leaves(out,x,y,z,h*.45,16,[[0x4c7a2e,0x67933a],[0x2f5a28,0x477a30],[0x86953c,0xa59a48]][v%3],.1);if(v%3===0)leaves(out,x,y+h*.3,z,.12,4,[flower[(v/3)%4]],.08)}
  scatter(merge(out),soft,make(30,5,24,.7,.7),sit(0))}
 /* fallen logs, stumps, dry branches, mushrooms */
 const still=swayMat(0,false);let out=[];limb(out,[-1.8,.3,0],[1.8,.34,.2],.34,.24,0x54402e);limb(out,[.3,.35,0],[.9,1,.5],.12,.02,0x54402e);leaves(out,-.5,.62,0,.45,30,[0x55722e],.1);scatter(merge(out),still,make(18,6,20,.7,.5),sit(0),true);
 out=[];limb(out,[0,0,0],[0,.7,0],.48,.36,0x5a4330);out.push([new THREE.CircleGeometry(.36,10),0xb99a6a,M(0,.71,0,1,1,1,-Math.PI/2)]);for(let i=0;i<5;i++)limb(out,[0,.2,0],[Math.cos(i*1.3)*1,-.05,Math.sin(i*1.3)*1],.14,.02,0x5a4330);scatter(merge(out),still,make(22,6,22,.6,.6),sit(0),true);
 out=[];limb(out,[-.9,.05,0],[.9,.1,.1],.06,.03,0x7a6650);limb(out,[0,.08,0],[.5,.14,.6],.04,.01,0x7a6650);leaves(out,.2,.05,-.3,.8,30,[0x9a6a2c,0xb8862f,0x6e4a22],.08);scatter(merge(out),still,make(140,3,24,.6,.8),sit(0));
 out=[];for(const [x,z,h] of[[0,0,.3],[.2,.08,.2],[-.14,.14,.16]]){limb(out,[x,0,z],[x,h,z],.04,.03,0xe8dcc0);out.push([new THREE.SphereGeometry(h*.42,8,4,0,6.283,0,1.6),0xb84a2e,M(x,h,z)])}scatter(merge(out),still,make(45,6,22,.7,.8),sit(0));
}
function buildWorld(){
 const tg=new THREE.PlaneGeometry(600,600,300,300);tg.rotateX(-Math.PI/2);
 const p=tg.attributes.position,cs=[],road=[],t=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=height(x,z);p.setY(i,h);
  const here=surf(x,z);t.setRGB(0,0,0);
  if(here==='asphalt')t.copy(col(SURF[here][4]));else{const jx=Math.sin(x*1.7+z*2.3)*2.5,jz=Math.sin(x*2.9-z*1.3)*2.5;for(const [ox,oz] of[[0,0],[5,2],[-2,5],[-5,-2],[2,-5],[10,-6],[6,10],[-10,6],[-6,-10]]){const s2=surf(x+ox+jx,z+oz+jz),k2=col(SURF[s2==='asphalt'?here:s2][4]);t.r+=k2.r/9;t.g+=k2.g/9;t.b+=k2.b/9}
   const slope=Math.hypot(height(x+1.5,z)-height(x-1.5,z),height(x,z+1.5)-height(x,z-1.5))/3;
   if(slope>.55){const rk=col(0x6b635a).multiplyScalar(.8+.35*Math.abs(Math.sin(h*1.7+Math.sin(x*.2)))),f=Math.min(.85,(slope-.55)*2.2);t.lerp(rk,f)}
   if(h>26+5*Math.sin(x*.11+z*.07)&&warp(x,z)[1]<-95&&slope<1.1)t.copy(col(0xf2f6fa))}
   road.push(surf(x,z)==='asphalt'?1:0);
  /* baked ambient occlusion: hollows, and the ground around rocks and trunks */
  let ao=1-Math.max(0,Math.min(.45,((height(x+2.5,z)+height(x-2.5,z)+height(x,z+2.5)+height(x,z-2.5))/4-h)*.55));
  near(SOLID,x,z,o=>{const d=Math.hypot(x-o.x,z-o.z)-o.r;if(d<2)ao*=.6+.2*Math.max(0,d)});
  t.multiplyScalar(ao);cs.push(t.r,t.g,t.b)}
 tg.setAttribute('road',new THREE.Float32BufferAttribute(road,1));
 tg.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));tg.computeVertexNormals();
 const landM=new THREE.MeshStandardMaterial({vertexColors:true,map:tex(150,190),bumpMap:tex(150,60),bumpScale:.05,roughness:.95});landM.onBeforeCompile=wetShader;addLand(tg,landM);tg.dispose();
 const rg=new THREE.IcosahedronGeometry(1,1),rp=rg.attributes.position;
 for(let i=0;i<rp.count;i++){const x=rp.getX(i),y=rp.getY(i),z=rp.getZ(i),k=1+.28*Math.sin(x*7+y*11+z*5);rp.setXYZ(i,x*k,y*k*.85,z*k)}rg.computeVertexNormals();
 const cr=crackNormal(),rm=(c)=>mat(c,{flatShading:true,normalMap:cr,normalScale:new THREE.Vector2(1.6,1.6)});
 const rock=(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.r*.25,o.z);d.scale.set(o.r,o.r*(o.sand?1.6:1),o.r);d.rotation.set(0,i*2.3,0)};
 {const stone=c=>mat(c,{vertexColors:true,flatShading:true,roughness:.95,normalMap:cr,normalScale:new THREE.Vector2(1.6,1.6)});
  const groups=[[ROCKS.filter(o=>!o.sand&&!(o.x<-80&&o.z>-60)&&!inS(o)),stone(0xffffff)],[ROCKS.filter(o=>o.sand),stone(0xffc590)],[ROCKS.filter(o=>o.x<-80&&o.z>-60&&!inS(o)),stone(0xc4e0a8)]];
  groups.forEach(([list,m],g)=>baked([0,1,2,3].map(v=>[rockGeo(v+g*5,v>1),list.filter((o,i)=>i%4===v),rock]),m))}
 instanced(PEBS,new THREE.DodecahedronGeometry(1,0),rm(0x807a72),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.r*.2,o.z);d.scale.set(o.r,o.r*.6,o.r);d.rotation.set(i,i*2,0)});
 const at=(d,o,y)=>{d.position.set(o.x,height(o.x,o.z)+y*o.k,o.z);d.scale.setScalar(o.k)};
 const trunk=new THREE.CylinderGeometry(.22,.34,3,6),wood=mat(0x5b4030);
 const by=t=>TREES.filter(o=>o.type===t&&!inS(o));
 instanced(TREES.filter(o=>o.type!=='palm'&&!inS(o)),trunk,wood,(d,o)=>at(d,o,1.4));
 instanced(by('pine'),new THREE.ConeGeometry(1.7,4.4,7),mat(0x244b39),(d,o)=>at(d,o,4));
 instanced(by('pine'),new THREE.ConeGeometry(1,2,7),mat(0xeef5f8),(d,o)=>at(d,o,5.4));
 instanced(by('leaf'),new THREE.IcosahedronGeometry(1.9,1),mat(0x3d6b2c,{flatShading:true}),(d,o,i)=>{at(d,o,3.8);d.scale.y*=i%3?1:1.6});
 instanced(by('palm'),new THREE.CylinderGeometry(.2,.3,6,6),wood,(d,o)=>at(d,o,3));
 instanced(by('palm'),new THREE.ConeGeometry(2.6,1.1,6),mat(0x3f8a3a,{flatShading:true}),(d,o)=>at(d,o,6.3));
 instanced(BUSHES.filter(o=>o.type!=='log'&&!inS(o)),new THREE.IcosahedronGeometry(.7,0),mat(0x4c7a2e,{flatShading:true}),(d,o)=>at(d,o,.3));
 instanced(BUSHES.filter(o=>o.type==='log'),new THREE.CylinderGeometry(.35,.4,4,7),wood,(d,o,i)=>{at(d,o,.3);d.rotation.set(0,i,Math.PI/2)});
 uCar.value=new THREE.Vector3();sampleArea();meadow();
 /* water: river, puddles, frozen lake */
 const water=new THREE.MeshStandardMaterial({color:col(0x2f6f8f),roughness:.05,metalness:.85,transparent:true,opacity:.8});
 buildNature();
 for(let i=0;i<60;i++){const x=-90-rnd()*170,z=rnd()*230-40,m=mesh(new THREE.CircleGeometry(1+rnd()*2,14).rotateX(-Math.PI/2),water,x,height(x,z)+.07,z);m.castShadow=false;waters.push({x,z,r:m.geometry.parameters?m.geometry.parameters.radius:2})}
 mesh(new THREE.CircleGeometry(30,40).rotateX(-Math.PI/2),mat(0xbfe4f2,{roughness:.04,metalness:.6,transparent:true,opacity:.85}),120,height(120,-170)+.08,-170).castShadow=false;
 waters.push({x:200,z:90,r:9});
 const wood2=mat(0x7a5433);
 for(const b of BRIDGES){const x=riverX(b.z),y=height(x,b.z);box(25,.3,10,wood2,x,y-.1,b.z);for(const s of[-4.8,4.8]){box(25,.18,.18,wood2,x,y+1,b.z+s);for(let i=-12;i<=12;i+=4)box(.3,1.3,.3,wood2,x+i,y+.5,b.z+s)}}
 /* waterfall on the rocky range */
 const fall=tex(1,120);fall.repeat.set(2,6);waters.fall=fall;
 const wf=mesh(new THREE.PlaneGeometry(5,24),new THREE.MeshBasicMaterial({color:0xbfe6ff,map:fall,transparent:true,opacity:.85,side:THREE.DoubleSide}),-190,height(-190,-168)+10,-168);wf.castShadow=false;
 const cliff=mat(0x5e5852,{flatShading:true});for(const s of[-6,0,6])mesh(rg,cliff,-190+s,height(-190,-172)+(s?6:11),-173).scale.set(5,s?11:13,3);
 /* caves */
 for(const [x,z,c] of[[-195,30,0x655c52],[175,-235,0xa8d8ee]]){const y=height(x,z),m=mat(c,{flatShading:true,roughness:.5});for(let k=0;k<5;k++)for(let a=0;a<=8;a++){const q=a/8*Math.PI,o=mesh(rg,m,x+Math.cos(q)*5.5,y+Math.sin(q)*5,z-k*2.2);o.scale.setScalar(1.5+(a+k)%3*.3)}}
 /* village */
 const wall=mat(0xb59a74),roof=mat(0x7b3f2c);
 for(let i=0;i<9;i++){const x=150+(i%3)*11-11+(i%2)*3,z=18+Math.floor(i/3)*11-22*(i>5),y=height(x,z);if(Math.hypot(x-150,z-40)<7)continue;box(5,3,4.5,wall,x,y+1.4,z);mesh(new THREE.ConeGeometry(4,2,4),roof,x,y+3.9,z).rotation.y=Math.PI/4;box(1,1.9,.1,roof,x,y+.9,z+2.3);put(SOLID,{x,z,r:2.8})}
 /* camps */
 for(const c of CAMPS){const y=height(c.x,c.z);mesh(new THREE.ConeGeometry(2,2.4,4),mat(0xff8a1f),c.x+5,y+1.2,c.z);box(.8,.5,.8,wood2,c.x-4,y+.3,c.z+2);box(.8,.8,.15,wood2,c.x-4,y+.9,c.z+1.6);
  const f=mesh(new THREE.ConeGeometry(.5,1.2,6),new THREE.MeshBasicMaterial({color:0xffa020}),c.x-4,y+.6,c.z);fire.push(f);box(.2,2.2,.2,wood2,c.x+2,y+1.1,c.z-4);mesh(new THREE.SphereGeometry(.3,8,6),new THREE.MeshBasicMaterial({color:0xfff0a0}),c.x+2,y+2.3,c.z-4)}
 /* garage house outside, showroom far below */
 const gm=mat(0x33363b);for(const s of[-9,9])box(.6,6,10,gm,GARAGE.x+s,height(GARAGE.x+s,GARAGE.z+10)+3,GARAGE.z+10);box(19,.6,11,mat(0xffd23f),GARAGE.x,7.6,GARAGE.z+10);put(SOLID,{x:-9,z:GARAGE.z+10,r:1});put(SOLID,{x:9,z:GARAGE.z+10,r:1});
 buildGarage();
 /* mission beacons, chests, far mountains, sky */
 const beam=new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});
 for(let i=0;i<4;i++){const m=mesh(new THREE.CylinderGeometry(2.2,2.2,30,16,1,true),beam,0,-500,0);m.castShadow=false;markers.push(m)}
 chestM=CHESTS.map(c=>{const g=new THREE.Group();g.position.set(c.x,height(c.x,c.z)+.6,c.z);scene.add(g);box(1.4,.8,.9,mat(0x8a5a22),0,0,0,g);box(1.5,.2,1,mat(0xffd23f,{metalness:.8,roughness:.3}),0,.4,0,g);return g});
 const fy=height(SUMMIT.x,SUMMIT.z-6);mesh(new THREE.CylinderGeometry(.15,.15,9,8),mat(0xdddddd),SUMMIT.x,fy+4.5,SUMMIT.z-6);box(3.4,2,.1,mat(0xff5a1f),SUMMIT.x+1.7,fy+8,SUMMIT.z-6);
 farRange();
 clouds=new THREE.Group();scene.add(clouds);const cm=mat(0xffffff,{flatShading:true,transparent:true,opacity:.85});cloudM=cm;
 for(let i=0;i<22;i++){const x=rnd()*700-350,z=rnd()*700-350,y=90+rnd()*35;for(let k=0;k<4;k++){const o=mesh(new THREE.IcosahedronGeometry(8+rnd()*7,1),cm,x+k*9-14,y+rnd()*4,z+rnd()*8,clouds);o.scale.y=.45;o.castShadow=false}}
 const mc=document.createElement('canvas');mc.width=mc.height=64;const mg=mc.getContext('2d'),mr=mg.createRadialGradient(32,32,0,32,32,32);mr.addColorStop(0,'rgba(255,255,255,.8)');mr.addColorStop(1,'rgba(255,255,255,0)');mg.fillStyle=mr;mg.fillRect(0,0,64,64);
 const mm=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(mc),transparent:true,opacity:.22,depthWrite:false});
 for(let i=0;i<34;i++){const a=i*2.4,d=48+(i%5)*11,x=Math.cos(a)*d,z=-205+Math.sin(a)*d,sp=new THREE.Sprite(mm);sp.position.set(x,height(x,z)+4+(i%3)*2,z);sp.scale.set(34,13,1);scene.add(sp)}
 /* tracks, spray, rain and snow, ripples */
 tracks=new THREE.InstancedMesh(new THREE.PlaneGeometry(.55,.5).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({transparent:true,opacity:.5,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4}),3000);
 tracks.frustumCulled=false;const zero=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<3000;i++){tracks.setMatrixAt(i,zero);tracks.setColorAt(i,col(0x24160d))}scene.add(tracks);
 parts=points(700,.3);parts.v=new Float32Array(700*4);precip=points(2500,.1,0xffffff);
 const q=precip.geometry.attributes.position;for(let i=0;i<2500;i++)q.setXYZ(i,rnd()*60-30,rnd()*26-4,rnd()*60-30);
 for(let i=0;i<14;i++){const m=mesh(new THREE.RingGeometry(.8,1,20).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xd8f4ff,transparent:true,opacity:0,depthWrite:false}),0,-500,0);m.castShadow=false;ripples.push({m,t:1})}
}
/* ================= the car ================= */
const WHEELK=.7,TSIZE=[.92,1,1.1,1.2],TYRES=['road','mud','snow','rockt'];
const spec=()=>{const c=CARS[P.car];return Object.assign({},c,{r:c.r*WHEELK*TSIZE[cfg(P.car).tsize??1]})};
/* one set of proportions for the body, the wheels, the suspension and the driver */
function dims(){const c=spec(),r=c.r,h=c.len/2,y=Math.max(r+.35,1.9*r-.22),low=r*.9,R=r+.14,ax=h-r-.25,top=y+.42+c.ch,ex=Math.max(c.a+.3,c.b-1.2);
 return{c,r,h,y,low,R,ax,top,ex,ey:y+Math.min(.14+c.ch,.92)}}
/* a box with rounded edges */
function rgeo(w,h,d,r){r=Math.max(.001,Math.min(r,w*.45,h*.45,d*.45));const fine=Math.min(w,h,d)>.09;const s=new THREE.Shape(),x=w/2-r,y=h/2-r,k=Math.min(r,x*.9,y*.9);
 s.moveTo(-x+k,-y);s.lineTo(x-k,-y);s.quadraticCurveTo(x,-y,x,-y+k);s.lineTo(x,y-k);s.quadraticCurveTo(x,y,x-k,y);s.lineTo(-x+k,y);s.quadraticCurveTo(-x,y,-x,y-k);s.lineTo(-x,-y+k);s.quadraticCurveTo(-x,-y,-x+k,-y);
 const g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.002,d-2*r),curveSegments:fine?3:1,bevelEnabled:true,bevelSize:r,bevelThickness:r,bevelSegments:fine?2:1});g.translate(0,0,-(d-2*r)/2);return g}
function canvasTex(w,h,draw){const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h);const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;return t}
let sideTex,gauges,gaugeTex;
function sidewall(){return sideTex||(sideTex=canvasTex(256,256,(g,w)=>{g.clearRect(0,0,w,w);g.translate(128,128);g.fillStyle='#8d9196';g.font='bold 19px sans-serif';g.textAlign='center';
 for(const [txt,at] of[['FATEH  GHOLLE',0],['4x4  ALL-TERRAIN',Math.PI]]){g.save();g.rotate(at-txt.length*.047);for(const ch of txt){g.rotate(.094);g.fillText(ch,0,-103)}g.restore()}
 g.strokeStyle='#54585d';g.lineWidth=2;for(const r of[88,124]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}}))}
function tyreType(){return TYRES.find(t=>has(t))||'at'}
function buildWheel(wh,D,rimMat,rubber,dark,chrome){
 const r=D.r,type=tyreType(),V2=(a,b)=>new THREE.Vector2(a,b),add=(g,m,x,y,z)=>mesh(g,m,x,y,z,wh);
 const prof=[V2(r*.62,-.15),V2(r*.82,-.175),V2(r*.93,-.165),V2(r*.985,-.12),V2(r,-.06),V2(r,.06),V2(r*.985,.12),V2(r*.93,.165),V2(r*.82,.175),V2(r*.62,.15)];
 add(new THREE.LatheGeometry(prof,36).rotateX(Math.PI/2),rubber);
 const groove=mat(0x07080a,{roughness:1}),sipe=mat(0x2c3a46);
 const ring=(n,fn)=>{for(let i=0;i<n;i++)fn(i,i/n*6.2832)},block=(q,w,h,d,z,tw,m,rad)=>{const t=add(rgeo(w,h,d,.012),m||rubber,Math.cos(q)*rad,Math.sin(q)*rad,z);t.rotation.set(0,0,q+Math.PI/2);t.rotateY(tw||0)};
 if(type==='road')for(const z of[-.07,0,.07])add(new THREE.TorusGeometry(r*.999,.007,4,40),groove,0,0,z);
 else if(type==='mud')ring(13,(i,q)=>{block(q,.12,.075,.19,-.085,.5,rubber,r+.012);block(q+.22,.12,.075,.19,.085,-.5,rubber,r+.012)});
 else if(type==='snow'){ring(30,(i,q)=>{block(q,.028,.03,.3,0,i%2?.18:-.18,sipe,r-.002)});add(new THREE.TorusGeometry(r,.009,4,40),groove,0,0,0)}
 else if(type==='rockt')ring(10,(i,q)=>{block(q,.19,.09,.16,-.09,0,rubber,r+.012);block(q+.31,.19,.09,.16,.09,0,rubber,r+.012)});
 else ring(22,(i,q)=>{block(q,.085,.045,.12,-.105,.28,rubber,r);block(q+.09,.085,.045,.12,.105,-.28,rubber,r);block(q+.14,.06,.035,.07,0,.6,rubber,r-.004)});
 if(has('chain'))ring(12,(i,q)=>{const t=add(new THREE.BoxGeometry(.035,.035,.42),chrome,Math.cos(q)*(r+.05),Math.sin(q)*(r+.05),0);t.rotation.set(0,i%2?.4:-.4,q)});
 const sw=new THREE.MeshBasicMaterial({map:sidewall(),transparent:true,depthWrite:false});
 for(const s of[-1,1]){const l=add(new THREE.RingGeometry(r*.64,r*.93,40),sw,0,0,s*.184);if(s<0)l.rotation.y=Math.PI;
  add(new THREE.TorusGeometry(r*.6,.022,8,36),rimMat,0,0,s*.155);
  const rs=cfg(P.car).rstyle||0;
  if(rs===2){add(new THREE.CylinderGeometry(r*.55,r*.55,.03,24).rotateX(Math.PI/2),rimMat,0,0,s*.13);for(let i=0;i<8;i++){const q=i*.785;add(new THREE.CylinderGeometry(r*.09,r*.09,.012,10).rotateX(Math.PI/2),dark,Math.cos(q)*r*.37,Math.sin(q)*r*.37,s*.148)}
   for(let i=0;i<14;i++){const q=i*.4488;add(new THREE.CylinderGeometry(.014,.014,.03,6).rotateX(Math.PI/2),chrome,Math.cos(q)*r*.53,Math.sin(q)*r*.53,s*.165)}}
  else if(rs===1)ring(5,(i,q)=>{for(const o of[-.14,.14]){const sp=add(rgeo(r*.46,r*.07,.035,.01),rimMat,Math.cos(q+o)*r*.35,Math.sin(q+o)*r*.35,s*.14);sp.rotation.z=q+o*1.6}});
  else ring(6,(i,q)=>{const sp=add(rgeo(r*.46,r*.13,.035,.012),rimMat,Math.cos(q)*r*.35,Math.sin(q)*r*.35,s*.14);sp.rotation.z=q});
  ring(6,(i,q)=>add(new THREE.CylinderGeometry(.018,.018,.03,6).rotateX(Math.PI/2),chrome,Math.cos(q+.5)*r*.2,Math.sin(q+.5)*r*.2,s*.17));
  add(new THREE.CylinderGeometry(r*.13,r*.15,.07,14).rotateX(Math.PI/2),chrome,0,0,s*.155)}
 add(new THREE.CylinderGeometry(r*.6,r*.6,.24,24,1,true).rotateX(Math.PI/2),dark);
 add(new THREE.CylinderGeometry(r*.46,r*.46,.05,20).rotateX(Math.PI/2),chrome)}
/* everything the driver can see; it also shows through the glass and the open doors */
function buildCab(D,paint,dark){
 const{c,y,h,top,ex,ey}=D,a=c.a,b=c.b,lean=.38,g=new THREE.Group();body.add(g);body.cab=g;
 const trim=mat(0x34383e,{roughness:.75}),soft=mat(0x23262b,{roughness:.95}),leather=mat(c.sedan?0x6a4632:0x3d3128,{roughness:.65}),liner=mat(0x8a857b,{roughness:.95,side:THREE.DoubleSide}),metal=mat(0xc5ccd2,{roughness:.3,metalness:.8});
 const R=(w,ht,d,m,x,yy,z,p,r)=>mesh(rgeo(w,ht,d,r??.025),m,x,yy,z,p||g),Cy=(r0,r1,l,m,x,yy,z,p,n)=>mesh(new THREE.CylinderGeometry(r0,r1,l,n||12),m,x,yy,z,p||g);
 const floor=y-.22,len=b-a;
 R(len,.05,1.78,soft,(a+b)/2,floor,0);
 for(const z of[-.855,.855]){R(len-.05,y+.4-floor,.05,trim,(a+b)/2,(y+.4+floor)/2,z);R(len-.1,.05,.07,soft,(a+b)/2,y+.43,z)}
 R(.06,y+.4-floor,1.72,trim,a+.04,(y+.4+floor)/2,0);
 /* dashboard with cluster, screen, vents and switches */
 R(.34,.17,1.74,soft,b-.2,y+.39,0,g,.07);R(.2,.3,1.72,trim,b-.14,y+.16,0,g,.05);
 R(.13,.07,.46,soft,b-.36,y+.6,-.42,g,.03);
 if(!gauges){gauges=document.createElement('canvas');gauges.width=256;gauges.height=112;gaugeTex=new THREE.CanvasTexture(gauges);gaugeTex.encoding=THREE.sRGBEncoding}
 const cl=mesh(new THREE.PlaneGeometry(.36,.157),new THREE.MeshBasicMaterial({map:gaugeTex}),b-.385,y+.485,-.42,g);cl.rotation.y=-Math.PI/2;
 const screen=canvasTex(128,80,x=>{x.fillStyle='#0b1a26';x.fillRect(0,0,128,80);x.strokeStyle='#2f9e6a';x.lineWidth=3;x.beginPath();x.moveTo(8,70);x.bezierCurveTo(40,20,70,60,120,12);x.stroke();x.fillStyle='#ffd23f';x.font='bold 13px sans-serif';x.fillText('4x4  NAV',8,16)});
 const sc=mesh(new THREE.PlaneGeometry(.24,.15),new THREE.MeshBasicMaterial({map:screen}),b-.375,y+.4,0,g);sc.rotation.y=-Math.PI/2;
 for(const z of[-.76,-.13,.13,.76]){R(.03,.075,.15,dark,b-.375,y+.43,z,g,.012);for(const o of[-.018,0,.018])R(.012,.008,.13,metal,b-.392,y+.43+o,z,g,.002)}
 for(const z of[-.09,0,.09])Cy(.022,.022,.035,metal,b-.38,y+.29,z).rotation.z=Math.PI/2;
 for(let i=0;i<6;i++)R(.02,.025,.045,i===2?mat(0xff7a1a):metal,b-.25,y+.24,-.14+i*.056,g,.006);
 R(.02,.14,.4,trim,b-.37,y+.3,.46,g,.01);R(.02,.02,.1,metal,b-.385,y+.35,.46,g,.006);
 /* steering wheel on a tilted column */
 const col0=new THREE.Group();col0.position.set(Math.min(b-.5,ex+.55),y+.43,-.42);col0.rotation.z=.36;g.add(col0);
 Cy(.028,.035,.3,soft,.15,0,0,col0).rotation.z=Math.PI/2;
 const sw=new THREE.Group();col0.add(sw);
 mesh(new THREE.TorusGeometry(.17,.024,12,40),leather,0,0,0,sw).rotation.y=Math.PI/2;
 for(const q of[0,Math.PI,-Math.PI/2]){const s=R(.022,.032,.16,soft,0,Math.sin(q)*.085,Math.cos(q)*.085,sw,.008);s.rotation.x=-q}
 Cy(.055,.055,.045,soft,-.008,0,0,sw,18).rotation.z=Math.PI/2;R(.012,.02,.05,metal,-.034,0,0,sw,.005);
 body.sw=sw;
 for(const z of[-.3,-.54]){const s=Cy(.008,.008,.18,dark,.02,-.02,z+.42,col0,6);s.rotation.x=Math.PI/2+(z<-.42?-.25:.25)}
 /* seats, console, shifter, pedals */
 const seat=(x,z,w)=>{R(.5,.14,w,leather,x,floor+.2,z,g,.06);const bk=R(.15,.68,w,leather,x-.27,floor+.56,z,g,.07);bk.rotation.z=.14;R(.11,.19,.26,leather,x-.34,floor+1,z,g,.05);
  for(const s of[-1,1])R(.42,.09,.07,soft,x+.02,floor+.27,z+s*(w/2-.04),g,.03);for(let i=-1;i<2;i++)R(.015,.5,.012,soft,x-.19,floor+.55,z+i*.1,g,.003).rotation.z=.14};
 seat(ex-.04,-.45,.55);seat(ex-.04,.45,.55);
 if(ex-a>1.35&&!c.open)seat(Math.max(a+.45,ex-1.05),0,1.5);
 R(Math.min(.95,b-ex+.3),.2,.22,soft,(b-.35+ex-.25)/2,floor+.14,0,g,.05);
 const stick=new THREE.Group();stick.position.set(ex+.4,floor+.24,0);g.add(stick);mesh(new THREE.ConeGeometry(.075,.1,14),leather,0,.04,0,stick);Cy(.012,.012,.24,metal,0,.17,0,stick);mesh(new THREE.SphereGeometry(.042,14,10),soft,0,.3,0,stick);body.stick=stick;
 const hb=R(.26,.035,.04,soft,ex+.08,floor+.3,.07,g,.014);hb.rotation.z=.25;
 for(const [z,w] of[[-.6,.09],[-.45,.11],[-.29,.07]])R(.04,.13,w,metal,b-.3,floor+.12,z,g,.012).rotation.z=-.5;
 /* windscreen frame, roof lining, visors, mirrors */
 const q=Math.atan(lean/c.ch),pl=Math.hypot(lean,c.ch);
 for(const z of[-.89,.89])R(.06,pl,.07,trim,b-lean/2-.04,y+.42+c.ch/2,z,g,.025).rotation.z=q;
 R(.1,.07,1.8,trim,b-lean-.05,top-.06,0,g,.03);
 if(!c.open){R(b-lean-a,.03,1.82,liner,(a+b-lean)/2,top-.055,0,g,.008);}
 const view=new THREE.MeshBasicMaterial({color:0xaeb8c2,map:rtMirror?rtMirror.texture:null});body.mirrorMat=view;
 const mx=b-lean,my=top-.23;R(.035,.11,.34,soft,mx,my,0,g,.02);Cy(.008,.008,.09,soft,mx+.02,my+.09,0);
 const m=mesh(new THREE.PlaneGeometry(.31,.085),view,mx-.02,my,0,g);m.rotation.y=-Math.PI/2;
 for(const z of[-1,1]){const mm=mesh(new THREE.PlaneGeometry(.19,.14),view,b-.165,y+.63,z*1.16,body);mm.rotation.y=-Math.PI/2}
 body.mut=[view];
 R(.14,.02,.16,new THREE.MeshBasicMaterial({color:0xfff0d0}),(a+b-lean)/2,top-.085,0,g,.006).visible=!c.open}
/* ================= curved bodywork ================= */
/* per car: nose/tail taper, roof lean-in, side bulge, bonnet drop and crown */
function shapeOf(i){const c=CARS[i],n=[[.11,.1,.04,.05,.05],[.17,.14,.06,.11,.07],[.12,.1,.045,.08,.06],[.15,.11,.055,.07,.07],[.05,.02,.012,.02,.025],[.06,.04,.02,.03,.03],[.07,.04,.025,.03,.02],[.11,.09,.045,.07,.05],[.1,.11,.05,.06,.05],[.13,.06,.05,.09,.06],[.16,.13,.055,.12,.07],[.17,.14,.06,.13,.08]][i]||[.15,.14,.055,.07,.06];
 return{taper:n[0]*1.25,lean:n[1]*1.2,bulge:n[2]*1.6,drop:n[3]*1.3,crown:n[4]*1.7,sedan:c.sedan}}
const ease01=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)};
function warper(D,s){const{h,y,low,top}=D,b=D.c.b,belt=y+.42;
 return(p)=>{const sx=Math.abs(p.x)/h,az=Math.abs(p.z),end=ease01(.52,1.08,sx);
  let w=1-s.taper*end*end*(p.x>0?1:.7);
  if(p.y>low&&p.y<belt)w*=1+s.bulge*Math.sin(Math.PI*(p.y-low)/(belt-low))*ease01(.5,.96,az);
  if(p.y>belt)w*=1-s.lean*Math.min(1,(p.y-belt)/(top-belt));
  const across=1-Math.min(1,p.z*p.z),ox=p.x,oy=p.y;
  p.x-=Math.sign(ox)*.17*ease01(.3,1.02,az)*ease01(.82,1.04,sx);
  if(oy>y+.12&&oy<belt+.1&&ox>b){const f=Math.min(1,(ox-b)/(h-b)),up=ease01(y+.12,y+.34,oy);p.y+=up*(s.crown*across*Math.sin(Math.PI*Math.min(1,f*.85+.1))-s.drop*f*f)}
  if(oy>top-.12)p.y+=s.crown*1.3*across*(1-.5*Math.min(1,sx*sx))-.02*Math.min(1,az*az);
  p.z*=w;return p}}
/* long triangles are cut up first, otherwise a flat panel has no points in the middle to bend */
function tessellate(g,max,f){const src=g.index?g.toNonIndexed():g,P0=src.attributes.position.array,N=src.attributes.normal.array,T=src.attributes.uv&&src.attributes.uv.array,out=[],stack=[],m2=max*max;
 const vert=i=>[P0[i*3],P0[i*3+1],P0[i*3+2],N[i*3],N[i*3+1],N[i*3+2],T?T[i*2]:0,T?T[i*2+1]:0],d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;
 for(let i=0;i<P0.length/3;i+=3)stack.push([vert(i),vert(i+1),vert(i+2)]);
 while(stack.length){const t=stack.pop(),l=[d2(t[0],t[1]),d2(t[1],t[2]),d2(t[2],t[0])];
  /* cut the longest edge that is both long and, once bent, visibly off the curve */
  let e=-1;if(out.length<=60000)for(let i=0;i<3;i++)if(l[i]>m2&&(e<0||l[i]>l[e])&&(!f||sags(t[i],t[(i+1)%3],f)))e=i;
  if(e<0){out.push(t[0],t[1],t[2]);continue}
  const a=t[e],b=t[(e+1)%3],c=t[(e+2)%3],mid=a.map((v,i)=>(v+b[i])/2);stack.push([a,mid,c],[mid,b,c])}
 const P1=new Float32Array(out.length*3),N1=new Float32Array(out.length*3),T1=new Float32Array(out.length*2);
 out.forEach((v,i)=>{P1.set([v[0],v[1],v[2]],i*3);N1.set([v[3],v[4],v[5]],i*3);T1.set([v[6],v[7]],i*2)});
 const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(P1,3));q.setAttribute('normal',new THREE.BufferAttribute(N1,3));q.setAttribute('uv',new THREE.BufferAttribute(T1,2));return q}
/* would a straight edge stand off the curve by more than 6 mm? decided per edge, so neighbours agree and no cracks open */
function sags(a,b,f){const A=f(new THREE.Vector3(a[0],a[1],a[2])),B=f(new THREE.Vector3(b[0],b[1],b[2]));for(const k of[.25,.5,.75]){const p=f(new THREE.Vector3(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k));if(p.distanceToSquared(A.clone().lerp(B,k))>3.6e-5)return true}return false}
/* bends points and turns the normals with them, so rounded edges stay smooth */
function bend(g,f){const P0=g.attributes.position.array,N=g.attributes.normal.array,e=.004,p=new THREE.Vector3(),q=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],o=new THREE.Vector3(),J=new THREE.Matrix3(),n=new THREE.Vector3();
 for(let i=0;i<P0.length;i+=3){p.set(P0[i],P0[i+1],P0[i+2]);o.copy(p);f(o);for(let a=0;a<3;a++){q[a].copy(p);q[a].setComponent(a,q[a].getComponent(a)+e);f(q[a]).sub(o).divideScalar(e)}
  J.set(q[0].x,q[1].x,q[2].x,q[0].y,q[1].y,q[2].y,q[0].z,q[1].z,q[2].z);J.invert().transpose();n.set(N[i],N[i+1],N[i+2]).applyMatrix3(J).normalize();
  P0[i]=o.x;P0[i+1]=o.y;P0[i+2]=o.z;N[i]=n.x;N[i+1]=n.y;N[i+2]=n.z}}
function shapeBody(D){const f=warper(D,shapeOf(P.car)),skip=new Set([body.sw,body.stick,...body.wipers.map(w=>w.parent)]);
 car.updateMatrixWorld(true);const inv=body.matrixWorld.clone().invert(),list=[];
 (function walk(o){for(const c of o.children){if(skip.has(c))continue;if(c.isMesh&&!c.userData.solo)list.push(c);walk(c)}})(body);
 for(const o of list){const m=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld),g=o.geometry.clone();g.applyMatrix4(m);const t=tessellate(g,P.set.gfx==='low'?.6:.36);bend(t,f);t.applyMatrix4(m.clone().invert());o.geometry.dispose();g.dispose();o.geometry=t}
 for(const w of body.wipers){const p=w.parent.position;f(p)}}
/* ================= mud, dust, snow, water and scratches on the car itself ================= */
const CW={uCarInv:{value:new THREE.Matrix4()},uMud:{value:0},uMudCol:{value:new THREE.Color()},uMudR:{value:.9},uSnow:{value:0},uRain:{value:0},uFoam:{value:0},uDmg:{value:new THREE.Vector4()},uBase:{value:.5},uHalf:{value:2},uAxle:{value:1.4},uPhase:{value:0},uRate:{value:2.4},uPiv:{value:new THREE.Vector3()},uNoise:U.uNoise,uTime:U.uTime};
const VERT='#include <project_vertex>\n vec4 carW=modelMatrix*vec4(transformed,1.);vC=(uCarInv*carW).xyz;vN=normalize(mat3(uCarInv)*(mat3(modelMatrix)*objectNormal));';
const HEAD='uniform sampler2D uNoise;uniform float uMud,uMudR,uSnow,uRain,uFoam,uBase,uHalf,uAxle,uPhase,uRate,uTime;uniform vec3 uMudCol,uPiv;uniform vec4 uDmg;varying vec3 vC,vN;\nfloat nz(vec2 p){return texture2D(uNoise,p).r;}\n';
const hook=sh=>{Object.assign(sh.uniforms,CW);sh.vertexShader='uniform mat4 uCarInv;varying vec3 vC,vN;\n'+sh.vertexShader.replace('#include <project_vertex>',VERT);sh.fragmentShader=HEAD+sh.fragmentShader};
function weathered(m){
 m.onBeforeCompile=sh=>{hook(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
 {vec2 p=vec2(vC.x+vC.z*.73,vC.y+vC.z*.31);float n1=nz(p*.011),n2=nz(p*.063),up=vN.y;
 float dm=uDmg.x*smoothstep(.45,.95,vC.x/uHalf)+uDmg.y*smoothstep(.45,.95,-vC.x/uHalf)+uDmg.z*smoothstep(.6,.9,-vC.z)+uDmg.w*smoothstep(.6,.9,vC.z);
 if(dm>.02){vec2 hit=vec2(vC.x*.018+vC.z*.011,vC.y*.16+vC.x*.004);float sc=step(1.-.15*min(1.,dm),nz(hit))*step(.45,n1+.25);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.18*min(1.,dm)*n1),vec3(.42),sc);roughnessFactor=mix(roughnessFactor,.55,sc);}
 if(uRain>.01){float wall=1.-abs(up);diffuseColor.rgb*=1.-.16*uRain;roughnessFactor*=1.-.6*uRain;
  vec2 g=p*19.,id=floor(g);float h=nz((id+.5)/256.),j=nz((id.yx+91.5)/256.)-.5;float drop=step(.7,h)*smoothstep(.34*h,.08,length(fract(g)-.5-j*.4));
  float cx=(vC.x+vC.z)*11.,ch=nz(vec2((floor(cx)+.5)/256.,.37));float run=step(.72,ch)*smoothstep(.16,.02,abs(fract(cx)-.5))*smoothstep(.55,1.,fract(vC.y*1.1+uTime*(.35+ch*.5)))*wall;
  diffuseColor.rgb+=uRain*(drop*.2+run*.14);roughnessFactor=mix(roughnessFactor,.04,uRain*max(drop,run));}
 if(uMud>.01){float arch=max(0.,1.-abs(abs(vC.x)-uAxle)/.75),rear=smoothstep(0.,1.,-vC.x/uHalf);
  float line=uBase+uMud*(.62+.34*arch+.42*rear);float a=smoothstep(.16,-.16,vC.y-line-(n1-.5)*.9-(n2-.5)*.45);
  a=max(a,step(1.-uMud*.2,n2)*smoothstep(line+.7,line,vC.y));a=max(a,up*uMud*smoothstep(.62,.85,n1)*.55)*smoothstep(0.,.12,uMud);
  diffuseColor.rgb=mix(diffuseColor.rgb,uMudCol*(.65+.7*n2),a);roughnessFactor=mix(roughnessFactor,uMudR,a);metalnessFactor*=1.-a;}
 if(uSnow>.02){float a=smoothstep(.5,.82,up+(n2-.5)*.25)*smoothstep(1.-uSnow*1.05,1.12-uSnow*1.05,n1*.8+n2*.2);
  a=max(a,smoothstep(uBase+uSnow*.3,uBase-.05,vC.y+(n2-.5)*.3)*.85*step(.3,n1));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.86,.93)*(.9+.2*n2),a);roughnessFactor=mix(roughnessFactor,.92,a);metalnessFactor*=1.-a;}
 if(uFoam>.01){float a=smoothstep(1.-uFoam*.75,1.06-uFoam*.75,nz(p*.05+vec2(0.,uTime*.02))*.65+nz(p*.17)*.35);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.95,.97),a);roughnessFactor=mix(roughnessFactor,.6,a);metalnessFactor*=1.-a;}}`)};
 m.customProgramCacheKey=()=>'car-weather';return m}
/* windows: more reflective at a shallow angle, with drops, wiper sweep, settled snow and dust */
function weatheredGlass(m){
 m.onBeforeCompile=sh=>{hook(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
 {float fres=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);gl_FragColor.a=min(.95,gl_FragColor.a+fres*.3);
 float front=step(uPiv.x-.55,vC.x)*step(abs(vC.z),.97),upg=(vC.y-uPiv.y)*1.08,clean=1.;
 if(front>.5&&(uRain>.01||uSnow>.02)){for(int i=0;i<2;i++){float dz=vC.z-(i==0?uPiv.z:uPiv.z+.75),r=length(vec2(dz,upg)),th=atan(dz,upg);
   float s=(1.35-th)/1.9;if(r<.54&&r>.07&&s>0.&&s<1.){float a0=asin(s),t=min(mod(uPhase-a0,3.14159),mod(uPhase-3.14159+a0,3.14159));clean=min(clean,clamp(t/max(.4,uRate)*1.1,0.,1.));}}}
 if(uRain>.01){vec2 g=vec2(vC.z+vC.x*.3,vC.y)*24.,id=floor(g);float h=nz((id+.5)/256.),j=nz((id.yx+57.5)/256.)-.5;
  float drop=step(.66,h)*smoothstep(.4*h,.1,length(fract(g)-.5-j*.45));float cx=(vC.z+vC.x)*9.,ch=nz(vec2((floor(cx)+.5)/256.,.71));
  float run=step(.75,ch)*smoothstep(.12,.01,abs(fract(cx+sin(vC.y*14.)*.08)-.5))*smoothstep(.5,1.,fract(vC.y*.9+uTime*(.3+ch*.4)));
  float w=max(drop,run*.7)*uRain*clean;gl_FragColor.rgb+=w*.35;gl_FragColor.a=min(.95,gl_FragColor.a+w*.42);}
 if(uSnow>.02&&front>.5){float n=nz(vec2(vC.z,vC.y)*.09),a=max(smoothstep(.16*uSnow+.02,.0,upg-.06-(n-.5)*.14),step(1.-uSnow*.16*clean,nz(vec2(vC.z,vC.y)*.21))*clean);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.93,.95,.98),a);gl_FragColor.a=max(gl_FragColor.a,a*.9);}
 if(uMud>.01){float n=nz(vec2(vC.z+vC.x,vC.y)*.05);float a=uMud*smoothstep(.45,0.,upg-(n-.5)*.5)*mix(.35,1.,front>.5?clean:1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,uMudCol,a);gl_FragColor.a=max(gl_FragColor.a,a*.75);}}`)};
 m.customProgramCacheKey=()=>'car-glass';return m}
function dressCar(skip){const seen=new Set([glassM]);weatheredGlass(glassM);
 (function walk(o){for(const c of o.children){if(c===skip)continue;const m=c.isMesh&&c.material;if(m&&m.isMeshStandardMaterial&&!m.transparent&&!seen.has(m)){seen.add(m);weathered(m)}walk(c)}})(body)}
/* seals, hinges, washer jets, rear wiper and demister, plus a grille and bonnet of each car's own */
function bodyDetails(D,dark,chrome,pm){const{c,h,y,low,top}=D,a=c.a,b=c.b,lean=.38,B=(w,ht,d,m,x,yy,z,p,r)=>mesh(rgeo(w,ht,d,r??.012),m,x,yy,z,p||body),seal=mat(0x0d0e10,{roughness:.95});
 const ql=Math.atan(lean/c.ch),pl=Math.hypot(lean,c.ch);
 for(const z of[-.905,.905]){B(.03,pl-.05,.035,seal,b-lean/2+.005,y+.42+c.ch/2,z).rotation.z=ql;if(!c.open){B(b-a-lean-.08,.03,.035,seal,(a+b-lean)/2,y+.47,z*1.052);B(b-a-lean-.12,.03,.035,seal,(a+b-lean)/2,top-.08,z*1.052)}}
 B(.035,.03,1.8,seal,b-.004,y+.47,0);B(.035,.03,1.8,seal,b-lean+.015,top-.05,0);
 for(const z of[-.35,.35])B(.05,.035,.09,dark,b+.14,y+.41,z);
 for(const d of body.doors){const s=d.userData.s;for(const yy of[.08,.34]){const o=mesh(new THREE.CylinderGeometry(.022,.022,.09,8),dark,-.01,yy,s*.065,d)}}
 if(!c.open){const bx=c.sedan?a-.19:a-.012,by=y+.43+c.ch/2;for(let i=-2;i<3;i++)B(.008,.008,1.4,mat(0x7a3b22),bx+(c.sedan?i*.055:0),by+i*.07,0,body,.002);
  if(!c.sedan&&!c.bed){B(.02,.025,.45,seal,a-.035,y+.56,.18).rotation.x=.12;B(.03,.05,.06,dark,a-.025,y+.55,-.04)}}
 const style=c.sedan?0:P.car%3;
 if(style===1){B(.03,y+.14-low-.3,1.06,dark,h+.05,(y+.18+low+.3)/2,0);for(let i=0;i<3;i++)B(.05,.045,1.02,chrome,h+.07,low+.4+i*(y-low-.24)/3,0,body,.018)}
 if(style===2){B(.03,y+.14-low-.3,1.06,dark,h+.05,(y+.18+low+.3)/2,0);for(let i=-3;i<=3;i++)for(let j=0;j<4;j++)B(.035,.04,.08,chrome,h+.07,low+.38+j*(y-low-.22)/4,i*.14,body,.014);
  const ring=mesh(new THREE.TorusGeometry(.1,.018,8,20),chrome,h+.09,(y+low)/2+.22,0,body);ring.rotation.y=Math.PI/2}
 if([5,7,10,11].includes(P.car)){B((h-b)*.42,.075,.5,pm,(h+b)/2,y+.43,0,body,.035);B(.04,.035,.4,dark,(h+b)/2+(h-b)*.21,y+.44,0)}
 if([0,1,8].includes(P.car))for(const z of[-.6,.6])for(let i=0;i<4;i++)B(.045,.012,.2,dark,b+.28+i*.09,y+.405,z,body,.003);
 B(.3,.012,.012,seal,(h+b)/2,y+.4,0)}
let washT=0,phase=0,lastLook=0,wipeHold=0;
function lookStep(k){
 const t=performance.now()/1000,dt=Math.min(.1,Math.max(0,t-lastLook));lastLook=t;
 const w=WEATHER[weather][7],rate=w==='storm'?3.6:w==='rain'?2.4:1.7,wiping=w==='rain'||w==='storm'||w==='snow'||w==='blizzard';
 if(washT>0){washT=Math.max(0,washT-dt);CW.uFoam.value=washT>1.4?Math.min(1,(3.6-washT)*1.3):washT/1.4;if(washT<2.2){const f=Math.exp(-dt*2.4);k.dirt*=f;k.snow*=f}if(!washT){k.dirt=k.snow=0;save();if(panel==='garage')ui()}}else CW.uFoam.value=0;
 const indoor=room.visible;
 CW.uRain.value+=(((w==='rain'||w==='storm')&&!indoor||washT>0&&washT<2.6?1:0)-CW.uRain.value)*Math.min(1,dt*(indoor?2:.4));
 CW.uMud.value=k.dirt;CW.uSnow.value=k.snow;CW.uMudCol.value.copy(col(k.mudc??0x5a3a22));CW.uMudR.value=(k.mudc===0x3f2817&&(S.surf==='mud'||wiping))?.32:.95;
 const d=k.dmg||[0,0,0,0];CW.uDmg.value.set(d[0],d[1],d[2],d[3]);
 if(wipeHold>0)wipeHold-=dt;else if(wiping){const before=Math.floor(phase/Math.PI);phase+=dt*rate;if(w==='snow'&&Math.floor(phase/Math.PI)>before){phase=Math.floor(phase/Math.PI)*Math.PI;wipeHold=1.4}}
 else if(phase%Math.PI>.01)phase=Math.min(Math.ceil(phase/Math.PI)*Math.PI,phase+dt*rate);
 CW.uPhase.value=phase%(Math.PI*200);CW.uRate.value=rate;
 (body.wipers||[]).forEach(a=>a.rotation.x=1.35-Math.abs(Math.sin(phase))*1.9);
 car.updateMatrixWorld();CW.uCarInv.value.copy(car.matrixWorld).invert()}
function buildCar(){
 if(car){car.traverse(o=>{if(o.isMesh)o.geometry.dispose()});rig.remove(car)}car=new THREE.Group();car.rotation.order='YZX';rig.add(car);body=new THREE.Group();car.add(body);wheels=[];spins=[];
 const D=dims(),{c,h,y,low,R,ax,top}=D,k=cfg(P.car),a=c.a,b=c.b;
 paint=new THREE.MeshPhysicalMaterial({color:col(k.color),roughness:.3,metalness:.35,clearcoat:1,clearcoatRoughness:.05,envMap,envMapIntensity:.9});
 const dark=mat(0x191c20,{roughness:.7}),chrome=mat(0xd5dbe0,{roughness:.18,metalness:.9,envMap}),rubber=mat(0x17181b,{roughness:.93}),roofM=k.roofc!=null?mat(k.roofc,{roughness:.3,metalness:.3}):has('roofc')?dark:paint;
 glassM=new THREE.MeshStandardMaterial({color:col(0x86bcd8),roughness:.04,metalness:.5,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false,envMap});
 const B=(w,ht,d,m,x,yy,z,p,r)=>mesh(rgeo(w,ht,d,r??.03),m,x,yy,z,p||body),C=(r,len,m,x,yy,z,p)=>mesh(new THREE.CylinderGeometry(r,r,len,14),m,x,yy,z,p||body);
 const panel=(shape,z,d,m,p)=>{const g=new THREE.ExtrudeGeometry(shape,{depth:d,curveSegments:24,bevelEnabled:true,bevelSize:.035,bevelThickness:.045,bevelSegments:4});g.translate(0,0,z-d/2);return mesh(g,m,0,0,0,p||body)};
 /* side panels with real wheel arches and a real door opening */
 const front=Math.min(b-.04,ax-R-.02),dx=Math.max(.72,Math.min(1.2,(b-a)*.58)),x0=Math.max(front-dx,-ax+R+.02),dl=Math.max(.55,front-x0),belt=y+.42;
 for(const z of[-.965,.965]){
  let s=new THREE.Shape();s.moveTo(front,low);s.lineTo(ax-R,low);s.absarc(ax,low,R,Math.PI,0,true);s.lineTo(h-.08,low);s.quadraticCurveTo(h,low,h,low+.1);s.lineTo(h,y+.16);s.quadraticCurveTo(h,y+.34,h-.3,y+.38);s.quadraticCurveTo((h+b)/2,y+.45,b,belt);s.lineTo(front,belt);s.lineTo(front,low);panel(s,z,.11,paint);
  s=new THREE.Shape();s.moveTo(-h,low+.1);s.quadraticCurveTo(-h,low,-h+.1,low);s.lineTo(-ax-R,low);s.absarc(-ax,low,R,Math.PI,0,true);s.lineTo(front-dl,low);s.lineTo(front-dl,belt);s.lineTo(-h+.3,belt);s.quadraticCurveTo(-h,y+.42,-h,y+.24);s.lineTo(-h,low+.1);panel(s,z,.11,paint)}
 /* bonnet, nose, tail, chassis */
 B(h-b+.02,.12,1.9,paint,(h+b)/2-.03,y+.33,0,body,.055);for(const z of[-.42,.42])B((h-b)*.8,.035,.3,paint,(h+b)/2,y+.4,z,body,.015);
 B(.22,y+.3-low-.04,1.88,paint,h-.11,(y+.3+low+.04)/2,0,body,.07);
 B(.14,y+.36-low-.06,1.88,paint,-h+.07,(y+.36+low+.06)/2,0,body,.05);
 B(Math.max(.1,h-b-.2),.34,1.4,dark,(h+b)/2-.1,y+.08,0);B(c.len*.9,.16,1.3,dark,0,low-.02,0);
 B(.1,y+.36-low,1.82,paint,b,(y+.36+low)/2,0);
 if(c.bed){B(a+h-.1,.07,1.84,dark,(a-h)/2,y+.06,0);B(.09,.42,1.84,paint,a-.03,y+.22,0);for(const z of[-.94,.94])B(a+h-.1,.07,.15,dark,(a-h)/2,belt+.01,z)}
 else{B(a+h,.08,1.9,paint,(a-h)/2,y+.39,0,body,.035);B(.08,.4,1.84,paint,a,y+.2,0)}
 /* pillars, glass and roof */
 const lean=.38,pm=c.open?dark:paint;
 for(const z of[-.95,.95]){B(.1,Math.hypot(lean,c.ch),.09,pm,b-lean/2,y+.42+c.ch/2,z).rotation.z=Math.atan(lean/c.ch);
  B(.1,c.ch,.09,pm,(a+b)/2-.1,y+.42+c.ch/2,z);
  const rp=B(.12,c.sedan?Math.hypot(.45,c.ch):c.ch,.09,pm,c.sedan?a-.2:a+.05,y+.42+c.ch/2,z);if(c.sedan)rp.rotation.z=-Math.atan(.45/c.ch);
  B(b-lean-a+.06,.1,.1,c.open?dark:roofM,(a+b-lean)/2,top,z,body,.045)}
 const wind=mesh(new THREE.PlaneGeometry(1.82,Math.hypot(lean,c.ch)-.08),glassM,b-lean/2,y+.42+c.ch/2,0,body);wind.rotation.order='ZYX';wind.rotation.set(0,Math.PI/2,Math.atan(lean/c.ch));wind.castShadow=false;
 if(!c.open){B(b-lean-a+.14,.11,1.98,roofM,(a+b-lean)/2,top+.045,0,body,.052);
  for(const z of[-.95,.95]){const g=mesh(new THREE.PlaneGeometry(b-a-lean-.1,c.ch-.14),glassM,(a+b-lean)/2,y+.43+c.ch/2,z,body);g.castShadow=false}
  const back=mesh(new THREE.PlaneGeometry(1.76,(c.sedan?Math.hypot(.45,c.ch):c.ch)-.16),glassM,c.sedan?a-.21:a+.02,y+.43+c.ch/2,0,body);back.rotation.order='ZYX';back.rotation.set(0,Math.PI/2,c.sedan?-Math.atan(.45/c.ch):0);back.castShadow=false}
 else{for(const z of[-.8,.8])C(.045,c.ch,dark,a+.2,y+.42+c.ch/2,z);C(.045,1.6,dark,a+.2,top,0).rotation.x=Math.PI/2}
 /* hinged doors */
 body.doors=[];
 for(const z of[-1,1]){const hinge=new THREE.Group();hinge.position.set(front,y,z*.975);body.add(hinge);
  B(dl-.025,belt-low-.02,.11,paint,-dl/2,(belt-y+low-y)/2,0,hinge,.045);
  B(dl-.16,belt-low-.22,.03,mat(0x3a3f46),-dl/2,(belt-y+low-y)/2,-z*.065,hinge,.012);B(dl*.5,.06,.07,dark,-dl/2,.2,-z*.09,hinge,.02);
  B(.19,.05,.045,chrome,-dl+.2,.27,z*.07,hinge,.018);B(.12,.025,.03,chrome,-dl*.42,.24,-z*.095,hinge,.008);C(.07,.02,dark,-.2,low-y+.2,-z*.085,hinge).rotation.x=Math.PI/2;
  hinge.userData.s=z;body.doors.push(hinge);
  B(.09,.045,.2,dark,b-.1,y+.56,z*1.08);B(.1,.19,.22,paint,b-.09,y+.63,z*1.16,body,.045)}
 buildCab(D,paint,dark);
 /* bumpers, grille, lamps */
 const bm=has('bumper')?dark:chrome,bump0=B(has('bumper')?.34:.2,has('bumper')?.36:.22,2.1,bm,h+.11,low+.14,0,body,.08);body.bumper=bump0;B(.2,.22,2.1,bm,-h-.09,low+.15,0,body,.08);
 B(.05,y+.22-low-.34,1.04,dark,h+.02,(y+.22+low+.34)/2,0);
 if(c.sedan)for(let i=0;i<4;i++)B(.035,.022,.98,chrome,h+.055,y-.02+i*.055,0,body,.008);
 else for(let i=-4;i<=4;i++)B(.045,y+.16-low-.34,.035,chrome,h+.055,(y+.18+low+.34)/2,i*.11,body,.012);
 const lm=new THREE.MeshBasicMaterial({color:0xfff0bd}),tm=new THREE.MeshBasicMaterial({color:0x8a1a12}),rv=new THREE.MeshBasicMaterial({color:0x8f979d});body.lm=lm;body.tm=tm;body.rv=rv;
 const amber=new THREE.MeshBasicMaterial({color:0xd8860f}),lens=mat(0xffffff,{roughness:0,metalness:.4,transparent:true,opacity:.28,envMap,depthWrite:false});
 const disc=(r,d,m,x,yy,z)=>{const o=C(r,d,m,x,yy,z);o.rotation.z=Math.PI/2;return o},round=c.sedan||[0,3,4,5,9].includes(P.car),ly=y+.1;
 for(const z of[-.74,.74]){
  if(round){const bowl=mesh(new THREE.SphereGeometry(.15,18,8,0,6.2832,0,1.25),mat(0xe8eef2,{roughness:.1,metalness:.95,envMap,side:THREE.DoubleSide}),h+.085,ly,z,body);bowl.rotation.z=Math.PI/2;
   mesh(new THREE.SphereGeometry(.05,12,8),lm,h+.04,ly,z,body);const l=mesh(new THREE.SphereGeometry(.17,18,10,0,6.2832,0,1.1),lens,h-.005,ly,z,body);l.rotation.z=-Math.PI/2;
   mesh(new THREE.TorusGeometry(.165,.025,10,28),chrome,h+.085,ly,z,body).rotation.y=Math.PI/2}
  else{B(.06,.24,.42,dark,h+.02,ly,z);B(.03,.18,.36,chrome,h+.05,ly,z);for(const o of[-.085,.085]){disc(.06,.03,chrome,h+.065,ly,z+o);disc(.038,.035,lm,h+.075,ly,z+o)}B(.025,.21,.39,lens,h+.105,ly,z,body,.01);B(.02,.022,.36,lm,h+.115,ly+.13,z,body,.006)}
  B(.06,.08,.18,amber,h+.02,y-.1,z*1.18);disc(.065,.05,lm,h+.22,low+.13,z*.9);
  B(.05,.4,.2,chrome,-h-.005,y+.13,z*1.14);B(.05,.15,.16,tm,-h-.035,y+.24,z*1.14);B(.05,.09,.16,amber,-h-.035,y+.1,z*1.14);B(.05,.08,.16,rv,-h-.035,y-.01,z*1.14);
  if(has('guard'))for(let n=-1;n<2;n++)B(.035,.3,.025,dark,h+.17,ly,z+n*.11,body,.01)}
 if(!c.open)B(.06,.06,.42,tm,a-.03,top-.04,0);
 /* wipers, plates, exhaust, flaps, antenna, fuel cap */
 body.wipers=[];
 for(const z of[-.55,.2]){const wi=new THREE.Group();wi.position.set(b-.005,y+.46,z);wi.rotation.z=Math.atan(lean/c.ch);body.add(wi);const arm=new THREE.Group();wi.add(arm);B(.02,.5,.02,dark,.02,.25,0,arm,.006);B(.028,.42,.03,dark,.03,.3,0,arm,.008);arm.rotation.x=1.35;body.wipers.push(arm)}
 for(const x of[h+.23,-h-.21]){B(.02,.15,.52,dark,x,low+.14,0);B(.022,.12,.46,mat(0xe8eef2),x+Math.sign(x)*.006,low+.14,0,body,.006);B(.024,.12,.07,mat(0x1d4ed8),x+Math.sign(x)*.008,low+.14,-.2,body,.006)}
 disc(.06,.3,chrome,-h-.06,low-.04,.62);disc(.042,.32,dark,-h-.065,low-.04,.62);
 for(const z of[-1.02,1.02])B(.035,.34,.3,dark,-ax-R+.02,low-.1,z);
 C(.009,.75,dark,b-.12,y+.8,-1.03);disc(.08,.03,chrome,-h+.55,y+.24,1.03).rotation.set(Math.PI/2,0,0);
 if(has('led'))for(let i=-3;i<=3;i++)B(.12,.11,.18,lm,b-lean-.06,top+.16,i*.22,body,.04);
 if(has('rack')){for(const z of[-.85,.85])C(.035,b-a-.7,dark,(a+b)/2-.2,top+.2,z).rotation.z=Math.PI/2;for(let x=a+.2;x<b-.6;x+=.45)C(.025,1.72,dark,x,top+.18,0).rotation.x=Math.PI/2}
 if(has('tent'))B(1.5,.34,1.5,mat(0x3b5b3a),a+1,top+.4,0,body,.12);
 if(has('box'))B(.7,.3,.55,mat(0xb8321f),c.bed?-h+.6:a+.6,c.bed?y+.28:top+.36,c.bed?.45:.55,body,.05);
 if(has('tank'))C(.2,.7,mat(0x2a6fa8),c.bed?-h+.6:a+.6,c.bed?y+.3:top+.4,c.bed?-.45:-.6).rotation.x=Math.PI/2;
 if(c.spare||has('spare')){const s=mesh(new THREE.TorusGeometry(D.r*.68,D.r*.3,12,28),rubber,-h-.3,y+.2,.1,body);s.rotation.y=Math.PI/2;disc(D.r*.42,.14,chrome,-h-.3,y+.2,.1)}
 if(has('snork')){C(.075,c.ch+.3,dark,b+.05,y+.4+c.ch/2,1.07);B(.26,.15,.15,dark,b+.14,top+.1,1.07)}
 if(has('winch')){C(.11,.6,chrome,h+.34,low+.16,0).rotation.x=Math.PI/2;B(.08,.12,.12,mat(0xffd23f),h+.5,low+.08,0)}
 if(has('tow'))B(.34,.08,.11,chrome,-h-.3,low+.06,0);
 if(has('skid'))B(.9,.06,1.6,chrome,h-.3,low-.14,0,body,.02).rotation.z=.3;
 for(const z of[-1.1,1.1]){if(has('step')||!c.sedan)B(Math.max(.7,(ax-R)*2-.1),.07,has('step')?.28:.16,dark,0,low-.03,z,body,.03);if(has('stripe'))for(const q of[0,.09])B(c.len*.7,.035,.008,mat(q?0xffd23f:0xffffff),0,y+.12+q,z*.945,body,.003);if(has('sticker'))mesh(new THREE.ConeGeometry(.22,.3,3),mat(0xffd23f),-h+.6,y+.2,z*.948,body).scale.z=.05}
 if(c.sedan)for(const z of[-1.035,1.035])B(c.len*.5,.025,.012,chrome,0,y+.06,z,body,.005);
 if(!c.open&&!c.bed&&!c.sedan)for(const z of[-.8,.8]){C(.025,(b-a)*.75,dark,(a+b)/2-.2,top+.17,z).rotation.z=Math.PI/2;for(const x of[a+.35,b-lean-.35])B(.07,.1,.07,dark,x,top+.12,z)}
 roofSnow=B(Math.max(.5,b-a-lean),.12,1.85,mat(0xf6faff),(a+b-lean)/2,top+.14,0,body,.05);roofSnow.visible=false;
 /* wheels, arch flares, springs */
 const rim=mat(k.rimc??(has('rimG')?0xd9a520:has('rimB')?0x222428:0xc3cad0),{roughness:.25,metalness:.85,envMap});body.tyre=rubber;body.rim=rim;body.rimBase=rim.color.clone();
 for(const x of[-ax,ax])for(const z of[-1.04,1.04]){
  const hub=new THREE.Group();hub.position.set(x,D.r,z);car.add(hub);const wh=new THREE.Group();hub.add(wh);spins.push(wh);
  buildWheel(wh,D,rim,rubber,dark,chrome);
  const spring=C(.07,.5,mat(0xffd23f),x,D.r+.28,z*.66,car);
  const fl=mesh(new THREE.TorusGeometry(R+.015,has('flare')?.085:.05,8,28,Math.PI),c.sedan?paint:dark,x,low,Math.sign(z)*1.04,body);fl.scale.z=has('flare')?2.2:1.5;
  wheels.push({hub,x,z,spring,front:x>0})}
 const ao=new THREE.Mesh(new THREE.PlaneGeometry(c.len+.6,2.6).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));ao.position.y=.08;car.add(ao);
 bodyDetails(D,dark,chrome,paint);shapeBody(D);dressCar(body.cab);CW.uBase.value=low+.05;CW.uHalf.value=h;CW.uAxle.value=ax;CW.uPiv.value.set(b,y+.46,-.55*.93);
 headL=new THREE.SpotLight(0xfff0c8,0,has('led')?90:55,.55,.6);headL.position.set(h+.2,y+.2,0);headL.target.position.set(h+12,y-1.5,0);body.add(headL,headL.target);{const own=new Set([paint,glassM,lm,tm,rv,rubber,...body.mut]),still=new Set([...body.doors,body.sw,body.stick,body.bumper,roofSnow,...body.wipers.map(w=>w.parent)]);
  fuse(body,still,own);for(const o of[...body.doors,body.sw,body.stick,...body.wipers,...spins])fuse(o,null,own)}
 car.traverse(o=>o.layers.enable(1));
}
function dirtLook(){const k=cfg(P.car);lookStep(k);const fin=k.finish??1;paint.color.copy(col(k.color));
 paint.roughness=[.2,.3,.82][fin];paint.metalness=[.08,.5,.06][fin];paint.clearcoat=fin===2?0:1;glassM.opacity=Math.min(.92,[.35,.6,.82][k.tint||0]+k.dirt*.4);glassM.color.copy(col([0x86bcd8,0x3c5260,0x11171c][k.tint||0])).lerp(col(0x6b4a30),k.dirt);
 body.tyre.color.copy(col(0x141517)).lerp(col(S.surf==='snow'?0xbfd0dd:0x5a3a22),S.surf==='mud'||S.surf==='snow'?.7:k.dirt*.4);
 if(body.rim)body.rim.color.copy(body.rimBase).lerp(CW.uMudCol.value,Math.min(.85,k.dirt*.9));
 body.lm.color.setHex(k.lampc??(lights?0xffffff:0xfff0bd)).multiplyScalar((lights?1:.85)*(1-k.dirt*.4));body.tm.color.setHex(lights||held.brake?0xff2a18:0x8a1a12);body.rv.color.setHex(S.vf<-.4?0xffffff:0x8f979d);
 roofSnow.visible=false;
 body.bumper.rotation.x=S.hp<55?.09:0}
/* ================= effects and sound ================= */
/* ================= sound: everything is synthesised here, so it works offline ================= */
let A,snd,dummy;
/* a loop of combustion strokes: each one a thump and a short rasp, with small differences between cylinders */
function engineLoop(rate){const sr=A.sampleRate,n=Math.round(sr*1.5),b=A.createBuffer(1,n,sr),d=b.getChannelData(0),count=Math.round(rate*1.5/6)*6,step=n/count;
 const cyl=[1,.78,.92,.7,.96,.84];
 for(let k=0;k<count;k++){const at=Math.round(k*step+(Math.random()-.5)*step*.06),amp=cyl[k%6]*(.92+Math.random()*.16);let low=0;
  for(let i=0;i<step*2.4;i++){const t=i/sr;low+=(Math.random()*2-1-low)*.22;
   d[(at+i+n)%n]+=amp*(Math.sin(6.283*72*t)*Math.exp(-t*42)+.55*Math.sin(6.283*143*t+1)*Math.exp(-t*70)+.3*Math.sin(6.283*310*t)*Math.exp(-t*130)+low*1.1*Math.exp(-t*95))*Math.min(1,i/40)}}
 let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]/m*1.8)*.8;return b}
/* loose stones and snow under the tyres: many tiny clicks */
function gritLoop(){const sr=A.sampleRate,n=sr*2,b=A.createBuffer(1,n,sr),d=b.getChannelData(0);
 for(let k=0;k<420;k++){const at=Math.random()*n|0,a=Math.random()**2,len=60+Math.random()*420|0;for(let i=0;i<len;i++)d[(at+i)%n]+=(Math.random()*2-1)*a*Math.exp(-i/(len*.22))}return b}
function audio(){if(A){A.resume();return}try{A=new(window.AudioContext||window.webkitAudioContext)();
 const out=A.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=5;out.connect(A.destination);
 const nb=A.createBuffer(1,A.sampleRate*2,A.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;A.noise=nb;
 const gain=(v,to)=>{const g=A.createGain();g.gain.value=v;g.connect(to||out);return g},filt=(type,f,q,to)=>{const x=A.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q;x.connect(to);return x};
 const loop=(buf,to)=>{const s=A.createBufferSource();s.buffer=buf;s.loop=true;s.connect(to);s.start(0,Math.random()*buf.duration);return s};
 const engG=gain(0),muffler=filt('lowpass',700,.8,engG),body1=filt('peaking',130,1.1,muffler);body1.gain.value=7;
 const lowG=gain(1,body1),highG=gain(0,body1),low=loop(engineLoop(32),lowG),high=loop(engineLoop(96),highG);
 const sub=A.createOscillator(),subG=gain(.12,muffler);sub.type='sine';sub.connect(subG);sub.start();
 const whine=A.createOscillator(),whineG=gain(0);whine.type='triangle';whine.connect(whineG);whine.start();
 const layer=(buf,type,f,q)=>{const g=gain(0),x=filt(type,f,q,g),s=loop(buf,x);return{g,x,s}};
 const grit=gritLoop();
 snd={engG,muffler,low,high,lowG,highG,sub,whine,whineG,rpm:.12,gear:1,shift:0,py:0,vy:0,
  roll:layer(nb,'bandpass',500,.6),grit:layer(grit,'highpass',700,.5),mud:layer(nb,'lowpass',420,3),skid:layer(nb,'bandpass',1500,7),intake:layer(nb,'bandpass',900,1.2),wind:layer(nb,'lowpass',420,.4)}}catch(e){A=null;console.error(e)}}
function tone(f,t,type,v,to){if(!A||!P.set.sound)return;const o=A.createOscillator(),g=A.createGain();o.type=type||'square';o.frequency.value=f;if(to)o.frequency.exponentialRampToValueAtTime(to,A.currentTime+t);g.gain.value=v||.08;g.gain.exponentialRampToValueAtTime(.001,A.currentTime+t);o.connect(g);g.connect(A.destination);o.start();o.stop(A.currentTime+t)}
/* a dull hit: suspension, gear change, rock under the floor */
function thud(v,f){if(!A||!P.set.sound)return;const s=A.createBufferSource(),x=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;s.buffer=A.noise;x.type='lowpass';x.frequency.value=f||220;x.Q.value=2;
 g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+.18);s.connect(x);x.connect(g);g.connect(A.destination);s.start(t,Math.random());s.stop(t+.2)}
onHit=(f,r)=>{thud(.7,320);tone(90,.25,'triangle',.2,35);if(P.set.damage==='off')return;const k=cfg(P.car),d=k.dmg||(k.dmg=[0,0,0,0]),i=Math.abs(f)>Math.abs(r)?(f>0?0:1):(r<0?2:3);d[i]=Math.min(1,d[i]+(P.set.damage==='low'?.15:.3))};
let chirp=3,thunder=6;
function sounds(dt){if(!A||!snd)return;const on=P.set.sound&&mode==='play',c=CARS[P.car],v=Math.abs(S.vf),slide=Math.abs(S.vr),sf=S.surf,s=snd,now=A.currentTime;
 const set=(p,val,tau)=>p.setTargetAtTime(val,now,tau||.05);
 /* gearbox: revs climb, then fall at every change */
 const limit=gear===1?1:4,span=four?4.2:6,up=s.gear*span,down=(s.gear-1)*span-1.2;
 if(v>up&&s.gear<limit){s.gear++;s.shift=.22;if(on)thud(.18,500)}else if((v<down||s.gear>limit)&&s.gear>1){s.gear--;s.shift=.12}
 s.shift=Math.max(0,s.shift-dt);
 const slip=S.stuck?(S.thr||held.brake?.85:0):S.thr&&SURF[sf][3]>.5&&v<3?.6:0,inGear=Math.max(0,Math.min(1,(v-(s.gear-1)*span)/span));
 let want=S.fuel>0?Math.max(.1+S.thr*.22,(s.gear===1?.12:.38)+inGear*(s.gear===1?.8:.55)+S.thr*.08,slip):0;
 s.rpm+=(Math.min(1,want)-s.rpm)*Math.min(1,dt*(s.shift?14:want>s.rpm?4.5:3));
 const rpm=s.rpm,f=c.tone*.55*(1+rpm*3.4)*(1+(Math.random()-.5)*.012),mix=Math.max(0,Math.min(1,(f-42)/50)),view0=view===2?.75:view===1?.9:1;
 set(s.low.playbackRate,f/32);set(s.high.playbackRate,f/96);set(s.lowG.gain,1-mix*.92);set(s.highG.gain,mix);set(s.sub.frequency,f);
 set(s.muffler.frequency,(view===2?380:520)+S.thr*900+rpm*1100,.08);
 set(s.engG.gain,on&&S.fuel>0?(.16+S.thr*.13+rpm*.08)*view0*(s.shift?.55:1):0,.06);
 set(s.whine.frequency,f*7.5);set(s.whineG.gain,on&&four?.004+rpm*.008:0);
 set(s.intake.x.frequency,600+rpm*1600);set(s.intake.g.gain,on?S.thr*rpm*.07:0,.08);
 /* what the tyres are rolling on */
 const roll=Math.min(1,v/11),loose={dirt:1,rock:1.25,rough:1.1,snow:.75,sand:.5,soft:.45,grass:.4,mud:.15,asphalt:.05,ice:.04}[sf]??.5,hard=sf==='asphalt'||sf==='rock';
 set(s.grit.g.gain,on?roll*loose*.3+(slide>2.5&&!hard?.18:0):0);set(s.grit.s.playbackRate,(sf==='snow'?.55:sf==='sand'||sf==='soft'?.7:sf==='rock'?.8:1)*(.6+roll*.8));
 set(s.roll.x.frequency,sf==='asphalt'?900:sf==='snow'?350:sf==='sand'||sf==='soft'?1400:420);set(s.roll.g.gain,on?roll*(sf==='asphalt'?.09:.07):0);
 const wetG=sf==='mud'?Math.max(roll,slip):0;set(s.mud.x.frequency,260+Math.abs(Math.sin(now*9))*420);set(s.mud.g.gain,on?wetG*.3:0);
 set(s.skid.x.frequency,sf==='asphalt'?1750:1100);set(s.skid.g.gain,on&&hard&&(slide>3||held.brake&&v>7)?Math.min(.22,.06+slide*.025):0,.04);
 const w=WEATHER[weather][7],river=Math.max(0,1-Math.abs(S.x-riverX(S.z))/30);
 set(s.wind.x.frequency,w==='rain'||w==='storm'?3200:w==='sand'?1300:420+v*25);
 set(s.wind.g.gain,P.set.sound&&mode!=='menu'?Math.min(.22,(w?.07:.012)+(w==='storm'||w==='blizzard'||w==='sand'?.08:0)+river*.09+v*v*.00022+height(S.x,S.z)*.001):0,.2);
 /* bumps from the suspension */
 const y=car.position.y,vy=(y-s.py)/Math.max(dt,.016);if(on&&v>2&&Math.abs(vy-s.vy)>2.6&&Math.abs(y-s.py)<1)thud(Math.min(.35,Math.abs(vy-s.vy)*.06),180);s.py=y;s.vy=vy;
 if(!on)return;
 if((chirp-=dt)<0){chirp=2+Math.random()*4;if(S.x<-80&&!w&&daylight>.4)tone(2400,.15,'sine',.04,3400)}
 if(weather==='storm'&&(thunder-=dt)<0){thunder=5+Math.random()*9;$('flash').style.opacity=.6;setTimeout(()=>$('flash').style.opacity=0,120);setTimeout(()=>tone(60,1.4,'sawtooth',.25,25),500)}}
function effects(dt){
 const c=CARS[P.car],k=cfg(P.car),fx=Math.cos(S.yaw),fz=-Math.sin(S.yaw),rx=Math.sin(S.yaw),rz=Math.cos(S.yaw),back=c.len/2-c.r,speed=Math.hypot(S.vx,S.vz),sn=S.surf,spin=S.thr>0||held.brake;
 const inRiver=z0()&&!onBridge(S.x,S.z),puddle=waters.find(w=>Math.abs(w.x-S.x)<w.r+1&&Math.abs(w.z-S.z)<w.r+1),wet=inRiver||puddle;
 if(speed>1&&(sn==='mud'||sn==='dirt'||sn==='sand'||sn==='soft'))k.mudc=sn==='mud'?0x3f2817:sn==='dirt'?0x7a5a3a:0xc2a270;
 if(speed>1){if(sn==='mud')k.dirt=Math.min(1,k.dirt+dt*.035*(speed/8));else if(sn==='dirt'||sn==='sand'||sn==='soft')k.dirt=Math.min(1,k.dirt+dt*.006);if(sn==='snow')k.snow=Math.min(1,k.snow+dt*.02)}
 if(WEATHER[weather][7]==='snow'||weather==='blizzard')k.snow=Math.min(1,k.snow+dt*.012);else if(sn!=='snow')k.snow=Math.max(0,k.snow-dt*.02);
 if(inRiver||WEATHER[weather][7]==='storm')k.dirt=Math.max(0,k.dirt-dt*.04);
 if(wet&&speed>1.5){const r=ripples.find(r=>r.t>=1);if(r&&Math.random()<dt*9){r.t=0;r.m.position.set(S.x,(puddle?height(puddle.x,puddle.z):(base(riverX(S.z)-12,S.z)+base(riverX(S.z)+12,S.z))/2-1.15)+.15,S.z)}}
 for(const r of ripples){r.t+=dt;r.m.scale.setScalar(1+r.t*4);r.m.material.opacity=Math.max(0,.7*(1-r.t))}
 if(speed>.4&&!wet&&sn!=='asphalt'&&sn!=='ice'&&Math.hypot(S.x-lastT.x,S.z-lastT.z)>.4){
  if(!dummy)dummy={o:new THREE.Object3D(),up:new THREE.Vector3(0,1,0),n:new THREE.Vector3(),q:new THREE.Quaternion()};const D=dummy;
  for(const s of[-1.14,1.14]){const x=S.x-fx*back+rx*s,z=S.z-fz*back+rz*s;D.n.set(height(x-.5,z)-height(x+.5,z),1,height(x,z-.5)-height(x,z+.5)).normalize();
   D.o.quaternion.setFromUnitVectors(D.up,D.n).multiply(D.q.setFromAxisAngle(D.up,Math.atan2(S.vx,S.vz)));D.o.position.set(x,height(x,z)+.06,z);D.o.updateMatrix();tracks.setMatrixAt(trackN,D.o.matrix);
   tracks.setColorAt(trackN,col(sn==='snow'?0x7d93a8:sn==='sand'||sn==='soft'?0x9a7642:0x2a1b0f));trackN=(trackN+1)%3000}
  tracks.instanceMatrix.needsUpdate=true;tracks.instanceColor.needsUpdate=true;lastT={x:S.x,z:S.z}}
 const pos=parts.geometry.attributes.position,cl=parts.geometry.attributes.color,v=parts.v,q=P.set.gfx==='low'?.35:P.set.gfx==='ultra'?1.6:1;
 let n=wet&&speed>2?14:(spin&&SURF[sn][3])?(S.stuck?14:8):Math.abs(S.vr)>2.5?7:spin&&speed>3&&sn!=='asphalt'?3:S.thr?1:0;
 const pc=col(wet?0xcfefff:sn==='grass'?0x7a6a45:sn==='asphalt'?0x666a70:SURF[sn][4]);
 for(let i=0;i<Math.ceil(n*q);i++){const s=Math.random()<.5?-1.14:1.14,m=partN=(partN+1)%700,x=S.x-fx*(back+.6)+rx*s,z=S.z-fz*(back+.6)+rz*s,f=2+Math.random()*5,d=held.brake?1:-1;
  pos.setXYZ(m,x,height(x,z)+.3,z);cl.setXYZ(m,pc.r,pc.g,pc.b);v[m*4]=d*fx*f+(Math.random()-.5)*3+(wet?rx*s*3:0);v[m*4+1]=(wet?4:1.5)+Math.random()*3.5;v[m*4+2]=d*fz*f+(Math.random()-.5)*3+(wet?rz*s*3:0);v[m*4+3]=.9}
 for(let m=0;m<700;m++){if(v[m*4+3]<=0)continue;v[m*4+3]-=dt;v[m*4+1]-=13*dt;pos.setXYZ(m,pos.getX(m)+v[m*4]*dt,v[m*4+3]<=0?-999:pos.getY(m)+v[m*4+1]*dt,pos.getZ(m)+v[m*4+2]*dt)}
 pos.needsUpdate=true;cl.needsUpdate=true}
function pose(dt){
 const c=spec(),fx=Math.cos(S.yaw),fz=-Math.sin(S.yaw),rx=Math.sin(S.yaw),rz=Math.cos(S.yaw),axle=dims().ax;
 const hs=wheels.map(w=>ground(S.x+fx*w.x+rx*w.z,S.z+fz*w.x+rz*w.z)),bk=(hs[0]+hs[1])/2,fr=(hs[2]+hs[3])/2,lf=(hs[0]+hs[2])/2,rt=(hs[1]+hs[3])/2,mid=(fr+bk)/2;
 car.position.set(S.x,mid-S.bog*.38,S.z);car.rotation.set(Math.atan((lf-rt)/2.28),S.yaw,Math.atan((fr-bk)/(2*axle)));
 const travel=.15+lvl('susp')*.035;
 wheels.forEach((w,i)=>{const plane=mid+(fr-bk)*w.x/(2*axle)+(rt-lf)*w.z/2.28,d=Math.max(-travel,Math.min(travel,hs[i]-plane));w.hub.position.y=c.r+d;w.spring.scale.y=1-d;w.spring.position.y=c.r+.28+d/2;if(w.front)w.hub.rotation.y=-J.x*.5});
 const wheel=S.stuck||(S.thr&&SURF[S.surf][3]>.5)?(held.brake?-14:14*(S.thr?1:0)):S.vf/c.r;
 spins.forEach(w=>w.rotation.z-=wheel*dt);
 const damp=1/(1+lvl('shock')*.4),rough=S.surf==='rock'||S.surf==='rough'?.006:.002,sp=Math.min(12,Math.abs(S.vf));
 body.position.y=Math.sin(S.time*21)*sp*rough*damp+(S.stuck&&(S.thr||held.brake)?Math.random()*.06:0);
 body.rotation.x+=(Math.max(-.09,Math.min(.09,-J.x*S.vf*.006))*damp-body.rotation.x)*Math.min(1,dt*6);
 body.rotation.z+=(((S.thr?.035:0)-(held.brake&&S.vf>1?.05:0))*damp-body.rotation.z)*Math.min(1,dt*5);
 cabin(dt);
 doorT=Math.max(0,doorT-dt);const open=Math.sin(Math.min(1,doorT/2.4)*Math.PI);body.doors.forEach(d=>d.rotation.y=d.userData.s*open*1.1);
 headL.color.setHex(cfg(P.car).lampc??0xfff0c8);headL.intensity=lights?2.2+lvl('lamp')*.6:0;dirtLook();if(view===2&&mode==='play')glassM.opacity=Math.min(.6,.05+cfg(P.car).dirt*.3+(cfg(P.car).tint||0)*.08)}
let cam={x:0,y:0,z:0,ok:false};
function cameraStep(dt){
 const p=car.position;
 if(mode==='camp'){campCamera(dt);cam.ok=false;return}
 lensFor(mode==='play'&&view===2);
 if(mode==='menu'){const inside=panel&&['garage','vehicles','custom'].includes(panel);
  if(!drag)mAngle+=dt*(inside?.25:.06);const th=Math.tan(25*Math.PI/180)*camera.aspect,d=Math.max(9,Math.min(15,3.2/(.48*th)));
  camera.position.set(p.x+Math.sin(mAngle)*d,p.y+d*.3,p.z+Math.cos(mAngle)*d);camera.lookAt(p.x,p.y+1.1,p.z);cam.ok=false;return}
 if(!drag&&Math.abs(S.vf)>3){orbit.a*=Math.exp(-dt*1.5);orbit.p*=Math.exp(-dt)}
 const h=S.yaw+orbit.a,fx=Math.cos(h),fz=-Math.sin(h);
 const shake=(S.surf==='rock'||S.surf==='rough')?Math.min(10,Math.abs(S.vf))*.007:0,j=()=>(Math.random()-.5)*shake;
 if(view===2){cabCamera();return}
 const d=view===1?7:12,x=p.x-fx*d,z=p.z-fz*d,y=Math.max(p.y+(view===1?2.2:5)+orbit.p*6,height(x,z)+1.6),k=cam.ok?1-Math.exp(-5*dt):1;
 if(!cam.ok)cam={x,y,z,ok:true};cam.x+=(x-cam.x)*k;cam.y+=(y-cam.y)*k;cam.z+=(z-cam.z)*k;camera.position.set(cam.x+j(),cam.y+j(),cam.z+j());camera.lookAt(p.x,p.y+1.6,p.z)}
let drops=[];
/* ================= missions and map ================= */
const dist=(p)=>Math.hypot(S.x-p.x,S.z-p.z);
function reward(m,xp){P.money+=m;P.xp+=xp;save();tone(660,.15);setTimeout(()=>tone(990,.3),140)}
function startMission(id){const m=MISSIONS.find(m=>m.id===id);mission={m,i:0,t:0,hp:0,regions:[]};panel=null;play();note('مأموریت شروع شد: '+m.n,3)}
function target(){if(!mission)return P.mark||null;return mission.m.p[mission.i]||null}
function world(dt){
 CHESTS.forEach((c,i)=>{if(!P.chests.includes(i)&&dist(c)<4){P.chests.push(i);reward(500,50);note('صندوق مخفی! ۵۰۰ سکه',3)}});
 if(dist(GARAGE)<9&&Math.abs(S.vf)<2&&(S.fuel<99||S.hp<99)){S.fuel=S.hp=100;cfg(P.car).dmg=[0,0,0,0];note('گاراژ: بنزین و تعمیر کامل')}
 for(const c of CAMPS)if(dist(c)<8&&Math.abs(S.vf)<1){S.fuel=Math.min(100,S.fuel+dt*(has('tent')?16:8));if(has('tent')||has('box'))S.hp=Math.min(100,S.hp+dt*7);if(S.noteT<=0)note('کمپ: استراحت و سوخت‌گیری',1)}
 const cell=Math.floor((S.x+300)/50)+12*Math.floor((S.z+300)/50);
 for(const d of[0,1,-1,12,-12])if(!P.seen.includes(cell+d))P.seen.push(cell+d);
 if(P.mark&&dist(P.mark)<7){P.mark=null;note('به مقصد رسیدی')}
 if(mission&&mission.m.p.length){const m=mission.m;mission.t+=dt;
  if(m.time&&mission.t>m.time){note('وقت تمام شد. دوباره امتحان کن',4);mission=null;return}
  if(dist(m.p[mission.i])<6&&height(S.x,S.z)>-20){
   if(m.cargo&&mission.i===0){mission.hp=S.hp;note('بار سوار شد',3)}
   mission.i++;tone(880,.2);
   if(mission.i>=m.p.length){if(m.cargo&&mission.hp-S.hp>30){note('بار آسیب دید. دوباره امتحان کن',4);mission=null;return}
    const first=!P.done.includes(m.id),money=first?m.m:Math.round(m.m/5);if(first)P.done.push(m.id);
    if(m.time&&(!P.best||mission.t<P.best))P.best=mission.t;reward(money,first?m.xp:20);note(`${m.n} تمام شد! +${money} سکه`,5);mission=null}}}
 const hr=Math.floor(S.time/70);
 if(P.set.auto&&hr!==S.hr){if(S.hr!==undefined){const list=S.z<-95?['sunny','snow','blizzard','fog','cloudy']:S.x>100?['sunny','sand']:['sunny','cloudy','rain','storm','fog'];weather=list[Math.random()*list.length|0];note('هوا: '+WEATHER[weather][0])}S.hr=hr}}
let mapBase;
function baseMap(){const cv=document.createElement('canvas');cv.width=cv.height=200;const g=cv.getContext('2d');
 for(let i=0;i<200;i++)for(let j=0;j<200;j++){const x=i*3-300,z=j*3-300,s=surf(x,z),c=SURF[s][4],sh=Math.max(.6,Math.min(1.35,1+(height(x+3,z+3)-height(x,z))*.18));
  const water=z>-55&&Math.abs(x-riverX(z))<8;g.fillStyle=water?'#2f6f9f':`rgb(${(c>>16)*sh|0},${((c>>8)&255)*sh|0},${(c&255)*sh|0})`;g.fillRect(i,j,1,1)}return cv}
function drawMap(cv,mini){const g=cv.getContext('2d'),n=cv.width;g.save();g.clearRect(0,0,n,n);
 const s=mini?2.2:n/600,px=x=>(x+(mini?-S.x:300))*s+(mini?n/2:0),pz=z=>(z+(mini?-S.z:300))*s+(mini?n/2:0);
 g.fillStyle='#14161a';g.fillRect(0,0,n,n);g.drawImage(mapBase,px(-300),pz(-300),600*s,600*s);
 if(!mini){g.fillStyle='rgba(12,13,15,.86)';for(let i=0;i<12;i++)for(let j=0;j<12;j++)if(!P.seen.includes(i+12*j))g.fillRect(i*50*s,j*50*s,50*s+1,50*s+1)}
 const dot=(p,c,r)=>{g.fillStyle=c;g.beginPath();g.arc(px(p.x),pz(p.z),r,0,7);g.fill()},r=n/45;
 dot(GARAGE,'#4aa8ff',r*1.3);for(const c of CAMPS)dot(c,'#7ddc6a',r);
 if(!mini){for(const m of MISSIONS)if(m.p[0])dot(m.p[0],P.done.includes(m.id)?'#888':'#ffd23f',r);CHESTS.forEach((c,i)=>{if(!P.chests.includes(i)&&P.seen.includes(Math.floor((c.x+300)/50)+12*Math.floor((c.z+300)/50)))dot(c,'#c98a3a',r*.8)})}
 const t=target();if(t){g.strokeStyle='#ff8a1f';g.setLineDash([6,5]);g.lineWidth=3;g.beginPath();g.moveTo(px(S.x),pz(S.z));g.lineTo(px(t.x),pz(t.z));g.stroke();g.setLineDash([]);
  dot(mini?{x:S.x+Math.max(-34,Math.min(34,t.x-S.x)),z:S.z+Math.max(-34,Math.min(34,t.z-S.z))}:t,'#ff8a1f',r*1.4)}
 g.translate(px(S.x),pz(S.z));g.rotate(-S.yaw);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(r*2,0);g.lineTo(-r*1.3,-r*1.3);g.lineTo(-r*.5,0);g.lineTo(-r*1.3,r*1.3);g.closePath();g.fill();g.stroke();g.restore()}
function openMap(){const m=$('map');m.hidden=false;release();
 m.innerHTML='<canvas width="600" height="600" aria-label="نقشه؛ برای مقصد لمس کن"></canvas><div id="mapside"><b style="color:var(--gold)">نقشه</b><br>🔵 گاراژ<br>🟢 کمپ<br>🟡 مأموریت<br>🟤 صندوق<br>▲ تو<br><br>برای علامت‌گذاری مقصد روی نقشه بزن.<br><br><button data-a="closemap">بستن</button></div>';
 const cv=m.querySelector('canvas');drawMap(cv);
 cv.onpointerdown=e=>{const [x,y]=local(e,cv);P.mark={x:x/cv.clientWidth*600-300,z:y/cv.clientHeight*600-300};mission=null;save();drawMap(cv)}}
/* ================= photo ================= */
let wantShot=false,filter=0;const FILTERS=['none','sepia(.7)','grayscale(1)','saturate(1.7) contrast(1.1)'];
function shot(){const cv=document.createElement('canvas');cv.width=320;cv.height=Math.round(320*H/W);const g=cv.getContext('2d');g.filter=FILTERS[filter];g.drawImage($('c'),0,0,cv.width,cv.height);
 P.photos.unshift(cv.toDataURL('image/jpeg',.7));P.photos.length=Math.min(6,P.photos.length);save();$('flash').style.opacity=.8;setTimeout(()=>$('flash').style.opacity=0,150);
 note('عکس در گالری ذخیره شد (گالری در تنظیمات)');filter=(filter+1)%4;
 if(mission&&mission.m.id==='photo'){const r=S.z<-95?1:S.x<-80?2:S.x>100?3:4;if(!mission.regions.includes(r)){mission.regions.push(r);note(`منطقه ${mission.regions.length} از ۳`)}
  if(mission.regions.length>=3){const first=!P.done.includes('photo');if(first)P.done.push('photo');reward(first?1000:200,first?120:20);mission=null;note('عکاس طبیعت تمام شد!',4)}}}
/* ================= interface ================= */
const svg=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const TOOLS=[['four','چهارچرخ محرک',svg('<circle cx="5" cy="6" r="3"/><circle cx="19" cy="6" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M8 6h8M8 18h8M12 6v12"/>')],
['gear','دنده',svg('<path d="M5 5v14M12 5v14M19 5v7H5"/>')],['horn','بوق',svg('<path d="M4 10v4h4l8 5V5l-8 5zM19 9q2 3 0 6"/>')],['lamp','چراغ',svg('<path d="M10 5a7 7 0 0 0 0 14zM14 8h7M14 12h7M14 16h7"/>')],['door','درها',svg('<path d="M5 21V9l6-6h8v18zM5 11h14M14 15h2"/>')],['view','دوربین',svg('<rect x="3" y="7" width="18" height="12" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l2-3h4l2 3"/>')],['photo','عکس',svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4" fill="currentColor"/>')],['winch','وینچ',svg('<path d="M12 2v9a5 5 0 1 1-8 2"/>')],['map','نقشه',svg('<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>')],['menu','منو',svg('<path d="M4 6h16M4 12h16M4 18h16"/>')]];
$('tools').innerHTML=TOOLS.map(([a,l,i])=>`<button data-a="${a}" aria-label="${l}">${i}</button>`).join('');
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const sw=(kind,v)=>`<div class="row">${PAINTS.map(c=>`<button class="sw" aria-label="رنگ" data-${kind}="${c}" style="background:${hex(c)}"></button>`).join('')}</div>`;
let preview=null,viewCar=null;
const PANELS={
garage(){const k=cfg(P.car),c=CARS[P.car];return `<h2>گاراژ: ${c.n}</h2>کثیفی ${Math.round(k.dirt*100)}٪ · سلامت ${Math.round(S.hp)}٪ · بنزین ${Math.round(S.fuel)}٪
 <div class="row"><button data-a="wash">شست‌وشو</button><button data-a="fix">تعمیر و سوخت</button><button data-a="door">باز کردن درها</button></div>
 <b>ارتقای فنی</b>${UPS.map(([id,n])=>{const l=k.up[id]||0,pr=(l+1)*600;return `<div class="item"><span>${n} <small>سطح ${l}/۳</small></span><button data-up="${id}" ${l>=3||P.money<pr?'disabled':''}>${l>=3?'کامل':pr+' سکه'}</button></div>`}).join('')}
 <p>قطعه‌ها در «شخصی‌سازی» خرید و نصب می‌شوند.</p>`},
vehicles(){return '<h2>خودروها</h2>'+CARS.map((c,i)=>{const own=P.owned.includes(i);return `<div class="item"><span><b>${c.n}</b> <small>${c.t}<br>${c.hp} اسب · چسبندگی ${Math.round(c.grip*100)} · مصرف ${Math.round(c.fuel*100)}</small></span><span class="row" style="margin:0"><button data-look="${i}">ببین</button>${own?`<button data-use="${i}" class="${i===P.car?'on':''}">${i===P.car?'انتخاب‌شده':'سوار شو'}</button>${c.price&&i!==P.car?`<button data-sell="${i}">فروش ${c.price/2}</button>`:''}`:`<button data-buy="${i}" ${P.money<c.price?'disabled':''}>${c.price} سکه</button>`}</span></div>`}).join('')},
custom(){const k=cfg(P.car);let cat='';const opt=(key,v,t,def)=>`<button data-opt="${key}:${v}" class="${(k[key]??def)===v?'on':''}">${t}</button>`,
 dots=(key,list)=>`<div class="row">${list.map(c=>`<button class="sw" aria-label="رنگ" data-opt="${key}:${c}" style="background:${hex(c)};${k[key]===c?'border-color:var(--gold);border-width:4px':''}"></button>`).join('')}</div>`;
 return '<h2>شخصی‌سازی و فروشگاه</h2>رنگ بدنه'+sw('paint')+
 'رنگ سقف (خودروهای سقف‌دار)'+dots('roofc',PAINTS)+
 'اندازه تایر<div class="row">'+['کوچک','استاندارد','بزرگ','غول‌پیکر'].map((t,i)=>opt('tsize',i,t,1)).join('')+'</div>'+
 'نوع رنگ<div class="row">'+['براق','متالیک','مات'].map((t,i)=>opt('finish',i,t,1)).join('')+'</div>'+
 'طرح رینگ<div class="row">'+['شش‌پره','ده‌پره','فولادی'].map((t,i)=>opt('rstyle',i,t,0)).join('')+'</div>'+
 'رنگ رینگ'+dots('rimc',[0xc3cad0,0x222428,0xd9a520,0xd8301f,0x2458b8,0xf2f4f6])+
 'شیشه<div class="row">'+['شفاف','دودی','خیلی دودی'].map((t,i)=>opt('tint',i,t,0)).join('')+'</div>'+
 'رنگ چراغ جلو'+dots('lampc',[0xfff0bd,0xffffff,0x9fd4ff,0xffd23f])+PARTS.map(([g,id,n,pr,d])=>{const own=k.own.includes(id),on=k.parts.includes(id),head=g!==cat?`<h2>${cat=g}</h2>`:'';
 return head+`<div class="item"><span>${n}<br><small>${d}</small></span><span class="row" style="margin:0">${own?'':`<button data-try="${id}">پیش‌نمایش</button>`}<button data-part="${id}" class="${on?'on':''}" ${!own&&P.money<pr?'disabled':''}>${own?(on?'بازکردن':'نصب'):pr+' سکه'}</button></span></div>`}).join('')},
missions(){return '<h2>مأموریت‌ها</h2>'+MISSIONS.map(m=>`<div class="item"><span><b>${m.n}</b> ${'★'.repeat(m.s)}${P.done.includes(m.id)?' ✓':''}<br><small>${m.d}<br>${m.m} سکه · ${m.xp} XP</small></span><button data-mis="${m.id}">شروع</button></div>`).join('')+`<p>صندوق‌های پیدا‌شده: ${P.chests.length} از ${CHESTS.length}${P.best?` · بهترین زمان مسابقه: ${P.best.toFixed(1)} ثانیه`:''}</p>`},
settings(){const s=P.set,o=(k,v,t)=>`<button data-set="${k}:${v}" class="${String(s[k])===String(v)?'on':''}">${t}</button>`;return `<h2>تنظیمات</h2>گرافیک<div class="row">${o('gfx','low','کم')}${o('gfx','medium','متوسط')}${o('gfx','high','زیاد')}${o('gfx','ultra','اولترا')}</div>
 گذر شب و روز · ساعت ${clock(P.tod)}<div class="row">${o('flow',true,'روشن')}${o('flow',false,'ثابت')}</div>
 صدا<div class="row">${o('sound',true,'روشن')}${o('sound',false,'خاموش')}</div>آسیب ماشین<div class="row">${o('damage','off','خاموش')}${o('damage','low','کم')}${o('damage','normal','عادی')}</div>
 فرمان<div class="row">${o('ctrl','wheel','فرمان')}${o('ctrl','stick','جوی‌استیک')}</div>
 اندازه دکمه‌ها<div class="row">${o('btn',.85,'کوچک')}${o('btn',1,'عادی')}${o('btn',1.15,'بزرگ')}</div>هوا<div class="row">${o('auto',true,'خودکار')}${Object.entries(WEATHER).map(([k,w])=>`<button data-w="${k}" class="${!s.auto&&(weather===k||(k==='sunset'&&P.tod>=17&&P.tod<19&&weather==='sunny')||(k==='night'&&isNight()&&weather==='sunny'))?'on':''}">${w[0]}</button>`).join('')}</div>
 گالری<div id="photos" class="row">${P.photos.map(p=>p.startsWith('data:image/jpeg')?`<img alt="عکس ثبت‌شده" src="${p}">`:'').join('')||'هنوز عکسی نیست.'}</div>`},
help(){return '<h2>راهنما</h2>فرمان را بچرخان (یا در تنظیمات جوی‌استیک را انتخاب کن). برای چرخاندن دوربین انگشتت را روی تصویر بکش.<br>پدال بلند: گاز · پدال پهن: ترمز · اهرم: دستی (دریفت).<br>دکمه‌های بالا به ترتیب: چهارچرخ، دنده، بوق، چراغ، درها، دوربین، عکس، وینچ، نقشه، منو.<br>گاراژ (خانه‌ی سقف‌زرد) و کمپ‌ها بنزین می‌دهند.<br>در گل و برف گاز را ممتد نگه ندار. اگر گیر کردی گاز و عقب را نوبتی بزن.<br>ستون نور زرد هدف مأموریت است.<br>شب‌ها ماشین را نگه دار و دکمه‌ی «کمپ» را بزن.'},
credits(){return '<h2>سازندگان</h2><b>سید مهدی موسوی</b><br>اینستاگرام: <bdi style="user-select:text;-webkit-user-select:text">mahdi1388.taji</bdi><br>کمک در ساخت: Claude'}};
function ui(){const playing=mode==='play',camping=mode==='camp';
 $('menu').style.display=playing||camping||panel?'none':'';$('pad').hidden=!playing;$('camp').hidden=!camping;
 const p=$('panel');p.hidden=playing||camping||!panel;if(!p.hidden){const y=p.scrollTop,same=p.dataset.p===panel;p.innerHTML='<button data-a="close" style="float:left">✕</button>'+PANELS[panel]();p.dataset.p=panel;p.scrollTop=same?y:0}
 $('wallet').textContent=`نسخه ۷ · ${P.money} سکه · سطح ${1+(P.xp/300|0)} · ${CARS[P.car].n}`;
 const inside=!playing&&['garage','vehicles','custom'].includes(panel);room.visible=inside;
 for(const [a,on] of[['four',four],['gear',gear>0],['lamp',lights]])$('tools').querySelector(`[data-a="${a}"]`).classList.toggle('on',on);
 const b=P.set.btn;$('drive').style.zoom=$('pedals').style.zoom=$('wheel').style.zoom=b;$('wheel').hidden=P.set.ctrl==='stick';$('drive').hidden=P.set.ctrl!=='stick';
 if(camera)camera.setViewOffset(W,H,playing||camping?0:W*(panel?.24:-.2),0,W,H)}
function release(){for(const k in held)press(k,false);for(const s of sticks)s.reset();drag=null;turn=null;wheelDeg=0;setWheel(0)}
function play(){audio();endPreview();mode='play';panel=null;cam.ok=false;room.visible=false;$('map').hidden=true;ui()}
function toMenu(){if(camp)endCamp();release();mode='menu';panel=null;$('map').hidden=true;save();ui()}
function endPreview(){if(preview){const k=cfg(P.car);k.parts=k.parts.filter(x=>x!==preview);preview=null;buildCar()}if(viewCar!==null){P.car=viewCar;viewCar=null;buildCar()}}
function installPart(id){const k=cfg(P.car);if(TYRES.includes(id))k.parts=k.parts.filter(x=>!TYRES.includes(x));k.parts.push(id)}
const ACT={play,close(){endPreview();panel=null},map:openMap,closemap(){$('map').hidden=true},menu:toMenu,
 four(){four=!four;note(four?'چهارچرخ روشن':'چهارچرخ خاموش')},gear(){gear=(gear+1)%3;note(['دنده خودکار','دنده سنگین (۱)','دنده ۲'][gear]);tone(120,.09)},
 horn(){tone(392,.5,'square',.12);tone(494,.5,'square',.1)},lamp(){lights=!lights},door(){if(mode==='play'&&Math.abs(S.vf)>1)note('اول توقف کن');else{doorT=2.4;tone(200,.1,'triangle')}},
 view(){view=(view+1)%3;cam.ok=false;orbit.a=orbit.p=0;note(['پشت ماشین','نمای سینمایی','داخل کابین'][view])},photo(){wantShot=true},
 winch(){if(!has('winch'))S.hp=Math.max(15,S.hp-8);S.fuel=Math.max(0,S.fuel-2);if(S.fuel<10)S.fuel=10;S.bog=0;S.stuck=false;S.vx=S.vz=0;const u=height(S.x+2,S.z)-height(S.x-2,S.z),w=height(S.x,S.z+2)-height(S.x,S.z-2),l=Math.hypot(u,w)||1;S.x-=u/l*3;S.z-=w/l*3;note(has('winch')?'وینچ تو را بیرون کشید':'بدون وینچ: کمی آسیب دیدی')},
 camp:()=>startCamp(),skip(){if(camp){camp.phase='ui';camp.t=Math.max(camp.t,3);camp.a=Math.atan2(camp.p.z,camp.p.x);campUI()}},
 rest(){if(camp&&camp.phase==='ui'){camp.phase='rest';camp.t=0;camp.from=P.tod;camp.span=((6.3-P.tod)+24)%24;campUI()}},drive(){endCamp()},
 wash(){if(washT>0)return;washT=3.6;for(let i=0;i<14;i++)setTimeout(()=>tone(700+Math.random()*900,.18,'sine',.03,300),i*230)},fix(){S.hp=S.fuel=100;cfg(P.car).dmg=[0,0,0,0]}};
$('stage').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!renderer)return;const d=b.dataset,k=cfg(P.car);
 if(d.a){ACT[d.a]();if(d.a==='photo')return}
 else if(d.p){audio();endPreview();panel=d.p;mAngle=.7}
 else if(d.paint){k.color=+d.paint}
 else if(d.opt){const [key,v]=d.opt.split(':');k[key]=+v;buildCar()}
 else if(d.up){const l=k.up[d.up]||0,pr=(l+1)*600;if(l<3&&P.money>=pr){P.money-=pr;k.up[d.up]=l+1}}
 else if(d.part){const id=d.part,info=PARTS.find(p=>p[1]===id);if(preview){k.parts=k.parts.filter(x=>x!==preview);preview=null}
  if(!k.own.includes(id)){if(P.money<info[3])return;P.money-=info[3];k.own.push(id);installPart(id);if(id.startsWith('rim'))delete k.rimc;if(id==='roofc')delete k.roofc}else if(k.parts.includes(id))k.parts=k.parts.filter(x=>x!==id);else{installPart(id);if(id.startsWith('rim'))delete k.rimc;if(id==='roofc')delete k.roofc}buildCar()}
 else if(d.try){if(preview)k.parts=k.parts.filter(x=>x!==preview);preview=d.try;k.parts.push(preview);buildCar()}
 else if(d.look){if(viewCar===null)viewCar=P.car;P.car=+d.look;buildCar()}
 else if(d.use){viewCar=null;P.car=+d.use;buildCar()}
 else if(d.buy){const i=+d.buy;if(P.money>=CARS[i].price){viewCar=null;P.money-=CARS[i].price;P.owned.push(i);P.car=i;buildCar()}}
 else if(d.sell){const i=+d.sell;if(viewCar!==null){P.car=viewCar;viewCar=null;buildCar()}if(i!==P.car){P.owned=P.owned.filter(x=>x!==i);P.money+=CARS[i].price/2;delete P.cars[i]}}
 else if(d.mis){endPreview();startMission(d.mis)}
 else if(d.w){const at={sunset:17.8,night:23,dawn:6}[d.w];if(at!==undefined){P.tod=at;weather='sunny'}else{weather=d.w;if(isNight()&&d.w==='sunny')P.tod=12}P.set.auto=false}
 else if(d.set){const [key,v]=d.set.split(':');P.set[key]=v==='true'?true:v==='false'?false:isNaN(+v)?v:+v;resize()}
 if(!preview&&viewCar===null)save();ui()});
/* joysticks and pedals; in a portrait window the stage is turned, so touches are turned back */
function local(e,el){const r=el.getBoundingClientRect(),x=e.clientX,y=e.clientY;return rot?[y-r.top,r.right-x]:[x-r.left,y-r.top]}
function makeStick(el,v){const knob=el.querySelector('i');const set=(x,y)=>{v.x=x;v.y=y;const m=el.offsetWidth*.3;knob.style.transform=`translate(${x*m}px,${y*m}px)`};
 const move=e=>{const r=el.getBoundingClientRect(),w=r.width,[px,py]=local(e,el);let x=(px-w/2)/(w*.38),y=(py-w/2)/(w*.38);const l=Math.max(1,Math.hypot(x,y));set(x/l,y/l)};
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);move(e)};el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)};
 el.onpointerup=el.onpointercancel=el.onlostpointercapture=()=>set(0,0);return{reset:()=>set(0,0),set}}
const sticks=[makeStick($('drive'),J)];
function press(k,v){held[k]=v;$(k).classList.toggle('on',v)}
for(const k in held){const b=$(k);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(k,true)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>press(k,false);b.oncontextmenu=e=>e.preventDefault()}
const keys={};
function keyb(e,on){if(mode!=='play')return;const k=e.key;if(k===' '){e.preventDefault();press('hand',on)}else if(k.startsWith('Arrow')){e.preventDefault();keys[k]=on;sticks[0].set((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0))}}
addEventListener('keydown',e=>keyb(e,true));addEventListener('keyup',e=>keyb(e,false));addEventListener('blur',()=>release());
let drag=null;
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();if(!preview&&viewCar===null)save();if(A)A.suspend()}else if(A)A.resume()});
$('rain').style.pointerEvents='none';
$('c').onpointerdown=e=>{if(!drag){const [x,y]=local(e,$('c'));drag={x,y,id:e.pointerId};$('c').setPointerCapture(e.pointerId)}};
$('c').onpointermove=e=>{if(drag&&e.pointerId===drag.id){const [x,y]=local(e,$('c'));if(mode==='menu')mAngle-=(x-drag.x)*.01;else{orbit.a-=(x-drag.x)*.008;orbit.p=Math.max(-.5,Math.min(1.6,orbit.p+(y-drag.y)*.008))}drag.x=x;drag.y=y}};
const wh=$('wheel');let turn=null;
function setWheel(deg){J.x=deg/110;J.y=0;wh.firstElementChild.style.transform=`rotate(${deg}deg)`}
const angleAt=e=>{const [x,y]=local(e,wh),r=wh.offsetWidth*(P.set.btn||1)/2;return Math.atan2(y-r,x-r)*180/Math.PI};
let wheelDeg=0;
wh.onpointerdown=e=>{wh.setPointerCapture(e.pointerId);turn={a:angleAt(e)}};
wh.onpointermove=e=>{if(!turn||!wh.hasPointerCapture(e.pointerId))return;const a=angleAt(e);let d=a-turn.a;if(d>180)d-=360;if(d<-180)d+=360;turn.a=a;wheelDeg=Math.max(-110,Math.min(110,wheelDeg+d));setWheel(wheelDeg)};
wh.onpointerup=wh.onpointercancel=wh.onlostpointercapture=()=>{turn=null;wheelDeg=0;setWheel(0)};
$('c').onpointerup=$('c').onpointercancel=$('c').onlostpointercapture=()=>drag=null;
$('mini').onclick=openMap;
let post=false,envMap,rig,rtMain,rtRefl,quad,quadScene,quadCam,sunV,carV;
function skyEnv(){const face=(top,bot)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createLinearGradient(0,0,0,64);r.addColorStop(0,top);r.addColorStop(1,bot);g.fillStyle=r;g.fillRect(0,0,64,64);return c};
 const side=face('#6d86b8','#e8a878'),cube=new THREE.CubeTexture([side,side,face('#5874ad','#5874ad'),face('#3a3028','#3a3028'),side,side]);cube.encoding=THREE.sRGBEncoding;cube.needsUpdate=true;
 const pm=new THREE.PMREMGenerator(renderer);return pm.fromCubemap(cube).texture}
function initPost(){
 const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat};
 rtMain=renderer.capabilities.isWebGL2?new THREE.WebGLMultisampleRenderTarget(4,4,o):new THREE.WebGLRenderTarget(4,4,o);rtMain.samples=2;rtRefl=new THREE.WebGLRenderTarget(4,4,o);U.uRefl.value=rtRefl.texture;
 sunV=new THREE.Vector3();carV=new THREE.Vector3();quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);quadScene=new THREE.Scene();
 quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:rtMain.texture},sun:{value:new THREE.Vector2()},car:{value:new THREE.Vector2()},rays:{value:0},blur:{value:0},asp:{value:2}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 vUv;uniform sampler2D t;uniform vec2 sun,car;uniform float rays,blur,asp;
void main(){vec2 d=vUv-vec2(.5,.55);float keep=smoothstep(.16,.5,length((vUv-car)*vec2(asp*.55,1.)));vec3 c=vec3(0.);
if(blur>.002){for(int i=0;i<6;i++)c+=texture2D(t,vUv-d*blur*keep*float(i)/5.).rgb;c/=6.;}else c=texture2D(t,vUv).rgb;
if(rays>0.){vec2 st=(sun-vUv)/24.,p=vUv;float w=1.;vec3 r=vec3(0.);for(int i=0;i<24;i++){p+=st;vec3 s=texture2D(t,clamp(p,0.,1.)).rgb;r+=min(max(s-.9,0.),vec3(.5))*w*smoothstep(.45,.65,p.y);w*=.93;}c+=r*rays*.05;}
c*=1.05;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`}));quadScene.add(quad)}
let noPost=false,failed=false;
function say(msg){if(failed)return;failed=true;const d=document.createElement('div');d.style.cssText='position:fixed;inset:auto 8px 8px 8px;z-index:999;background:#300;color:#fff;border:2px solid #f66;border-radius:10px;padding:10px;font:13px sans-serif;direction:rtl;user-select:text';
 d.textContent='خطا در اجرای بازی. از این صفحه عکس بگیر و بفرست: '+msg;document.body.appendChild(d)}
addEventListener('error',e=>say((e.message||'error')+' @'+(e.lineno||0)));
function gpu(){try{const gl=renderer.getContext(),x=gl.getExtension('WEBGL_debug_renderer_info');return gl.getParameter(x?x.UNMASKED_RENDERER_WEBGL:gl.RENDERER)}catch(e){return '?'}}
/* some phone GPUs draw nothing with one of the effects: look at the finished frame and step down until it shows */
function black(){try{const gl=renderer.getContext(),p=new Uint8Array(4),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;return [[.5,.5],[.15,.85],[.85,.85],[.5,.92],[.65,.3]].every(([x,y])=>{gl.readPixels(w*x|0,h*y|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);return p[0]+p[1]+p[2]<6})}catch(e){return false}}
function rescue(step){if(!black())return;
 if(step===0){noPost=true;setPost(false)}
 else if(step===1){renderer.shadowMap.enabled=false;scene.traverse(o=>{const m=o.material;if(!m)return;if(m.onBeforeCompile&&m.isMeshStandardMaterial){m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'plain'}m.needsUpdate=true})}
 else say('تصویر سیاه · '+gpu())}
function setPost(on){if(on===post)return;post=on;renderer.toneMapping=on?THREE.NoToneMapping:THREE.ACESFilmicToneMapping;renderer.outputEncoding=on?THREE.LinearEncoding:THREE.sRGBEncoding;
 scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}
function puddlesNear(){if(U.uWet.value>.35||mode!=='play')return true;const x=car.position.x,z=car.position.z;
 for(let i=0;i<13;i++){const q=i*.524,r=i<12?9:0;if(surf(x+Math.cos(q)*r,z+Math.sin(q)*r)==='asphalt')return true}return false}
function draw(){
 const w=WEATHER[weather][7],goal=w==='storm'?1:w==='rain'?.8:w?.3:.15;U.uWet.value+=(goal-U.uWet.value)*.02;U.uTime.value=performance.now()/1000%1000;
 if(post)U.uMist.value.copy(scene.fog.color);else U.uMist.value.setHex(WEATHER[weather][1]);
 U.uOn.value=0;
 if(post&&!room.visible&&puddlesNear()){
  const bg=scene.background,y=car.position.y+.03;scene.background=null;renderer.setClearColor(0x000000,0);camera.layers.set(1);renderer.shadowMap.autoUpdate=false;
  rig.scale.y=-1;rig.position.y=2*y;renderer.setRenderTarget(rtRefl);renderer.clear();renderer.render(scene,camera);
  rig.scale.y=1;rig.position.y=0;camera.layers.set(0);scene.background=bg;renderer.setClearColor(0x000000,1);renderer.shadowMap.autoUpdate=true;U.uOn.value=1}
 if(!post){renderer.setRenderTarget(null);renderer.render(scene,camera);return}
 renderer.setRenderTarget(rtMain);renderer.render(scene,camera);
 const u=quad.material.uniforms;sunV.copy(sunGlow.position).project(camera);carV.copy(car.position);carV.y+=1;carV.project(camera);
 u.sun.value.set(sunV.x*.5+.5,sunV.y*.5+.5);u.car.value.set(carV.x*.5+.5,carV.y*.5+.5);
 u.rays.value=!room.visible&&sunGlow.visible&&sunV.z<1&&Math.abs(sunV.x)<1.6&&!moonlit?1:0;
 u.blur.value=mode==='play'&&view!==2?Math.min(.055,Math.max(0,Math.abs(S.vf)-5)*.0045):0;u.asp.value=W/H;
 renderer.setRenderTarget(null);renderer.render(quadScene,quadCam)}
function resize(){const vw=innerWidth,vh=document.body.clientHeight||innerHeight;rot=vh>vw;W=rot?vh:vw;H=rot?vw:vh;
 const s=$('stage').style;s.width=W+'px';s.height=H+'px';s.transform=rot?`translateX(${vw}px) rotate(90deg)`:'none';
 $('rain').width=W;$('rain').height=H;
 const g=P.set.gfx;renderer.setPixelRatio(Math.min(devicePixelRatio,g==='low'?.75:g==='medium'?1.25:g==='high'?1.6:2));renderer.setSize(W,H,false);camera.aspect=W/H;
 setPost(g!=='low'&&renderer.capabilities.isWebGL2&&!noPost);const pr=renderer.getPixelRatio(),bw=Math.floor(W*pr),bh=Math.floor(H*pr);rtMain.setSize(bw,bh);rtRefl.setSize(bw>>1,bh>>1);U.uRes.value.set(bw,bh);
 sun.castShadow=g!=='low';const ms=g==='ultra'?2048:1024;if(sun.shadow.mapSize.x!==ms){sun.shadow.mapSize.set(ms,ms);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 camera.updateProjectionMatrix();ui()}
function start(){
 $('c').addEventListener('webglcontextlost',()=>say('کارت گرافیک متوقف شد (حافظه کم)'));
 renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:P.set.gfx==='low',powerPreference:'high-performance'});
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color(0x8fb8e8);scene.fog=new THREE.Fog(0x8fb8e8,90,420);camera=new THREE.PerspectiveCamera(55,2,.25,1500);
 hemi=new THREE.HemisphereLight(col(0xbcd6ff),col(0x5a4030),1.1);sun=new THREE.DirectionalLight(0xffffff,2);sun.shadow.bias=-.001;Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,far:130});scene.add(hemi,sun,sun.target);
 const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff6dd');gr.addColorStop(.25,'rgba(255,220,160,.8)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
 sunGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),fog:false,depthWrite:false,transparent:true}));scene.add(sunGlow);
 envMap=skyEnv();U.uNoise.value=noiseTexture();U.uRes.value=new THREE.Vector2(1,1);U.uMist.value=new THREE.Color();initPost();initMirror();rig=new THREE.Group();scene.add(rig);hemi.layers.enable(1);sun.layers.enable(1);
 buildWorld();glowL=new THREE.PointLight(0xff8830,1,18,1);scene.add(glowL);{const keep=new Set([...fire,...markers,...ripples.map(r=>r.m),...chestM,clouds,room,rig]);fuse(scene,keep,null,100);fuse(clouds,null,new Set([cloudM]));fuse(room,null,new Set([room.userData.pane]))}buildCar();mapBase=baseMap();addEventListener('resize',resize);resize();
 let last=performance.now(),tick=0,frames=0,fps=0,count=0,since=performance.now();
 requestAnimationFrame(function loop(t){requestAnimationFrame(loop);const dt=Math.max(0,Math.min((t-last)/1000,.05));last=t;tick+=dt;count++;if(t-since>1000){fps=Math.round(count*1000/(t-since));count=0;since=t}
  if(mode==='play'&&$('map').hidden&&!document.hidden){step(dt);world(dt);effects(dt)}
  pose(dt);uCar.value.copy(car.position);if(camp){animateCamp(dt);if(camp)uCar.value.copy(camp.at)}
  if(room.visible){car.position.set(0,-200,0);car.rotation.set(0,0,0);for(const w of wheels){w.hub.position.y=spec().r;w.hub.rotation.y=0}}
  cameraStep(dt);glow();sky(dt);sounds(dt);nature(dt);
  if(room.visible)room.userData.pane.color.setHex(0xbcd8f0).multiplyScalar(.08+.92*daylight);
  {const b=$('campbtn'),h=!(mode==='play'&&isNight());if(b.hidden!==h)b.hidden=h}
  const tg=mode==='play'&&target();markers.forEach((m,i)=>{if(i===0&&tg)m.position.set(tg.x,height(tg.x,tg.z)+15,tg.z);else m.position.y=-500});
  chestM.forEach((m,i)=>{m.visible=!P.chests.includes(i);m.rotation.y+=dt});fire.forEach(f=>f.scale.y=.8+Math.random()*.5);
  if(waters.fall)waters.fall.offset.y=(waters.fall.offset.y+dt*1.6)%1;
  const reach=P.set.gfx==='low'?110:P.set.gfx==='medium'?170:P.set.gfx==='high'?250:420;
  for(const v of veg)v.m.visible=Math.hypot(v.x-camera.position.x,v.z-camera.position.z)<(v.lim?Math.min(95,reach*.45):reach)+40;
  mirrors();draw();
  if(++frames===5&&[...(renderer.info.programs||[])].some(p=>p.diagnostics&&!p.diagnostics.runnable)){scene.traverse(o=>{const m=o.material;if(m&&m.onBeforeCompile&&m.isMeshStandardMaterial){m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'plain';m.needsUpdate=true}})}
  if(frames===20||frames===45||frames===70)rescue((frames-20)/25);
  if(wantShot){wantShot=false;shot()}
  if(mode==='play'&&tick>.1){tick=0;$('g-fuel').style.width=S.fuel+'%';$('g-hp').style.width=S.hp+'%';$('g-bog').style.width=S.bog*100+'%';
   const dir=['شرق','شمال شرق','شمال','شمال غرب','غرب','جنوب غرب','جنوب','جنوب شرق'][((Math.round(S.yaw/(Math.PI/4))%8)+8)%8];
   $('speed').textContent=`${fps} FPS · ${clock(P.tod)} · ${Math.round(Math.hypot(S.vx,S.vz)*3.6)} کیلومتر · ${dir}`;
   const tgt=target();$('info').textContent=S.noteT>0?S.note:`${SURF[S.surf][0]}${Math.abs(S.vr)>2.5?' · دریفت':''}${mission?' · '+mission.m.n:''}${tgt?` · ${Math.round(dist(tgt))} متر`:''}${mission&&mission.m.time?` · ${Math.ceil(mission.m.time-mission.t)} ثانیه`:''}`;
   drawMap($('mini'),true)}
 })}
/* ================= drag to scroll (works in the app, the browser and the turned stage) ================= */
let sc=null,noClick=false,fling=0;
$('stage').addEventListener('pointerdown',e=>{const el=e.target.closest&&e.target.closest('#panel,#menu,#mapside');noClick=false;cancelAnimationFrame(fling);sc=el?{el,id:e.pointerId,y:local(e,el)[1],start:local(e,el)[1],t:e.timeStamp,v:0,on:false}:null},true);
addEventListener('pointermove',e=>{if(!sc||e.pointerId!==sc.id)return;const y=local(e,sc.el)[1];if(!sc.on){if(Math.abs(y-sc.start)<8)return;sc.on=true;noClick=true;try{sc.el.setPointerCapture(sc.id)}catch(x){}}
 const d=sc.y-y;sc.el.scrollTop+=d;sc.v=d/Math.max(8,e.timeStamp-sc.t)*16;sc.y=y;sc.t=e.timeStamp},true);
const scEnd=e=>{if(!sc||e.pointerId!==sc.id)return;const{el}=sc;let v=sc.on&&e.timeStamp-sc.t<90?sc.v:0;sc=null;(function go(){if(Math.abs(v)<.6)return;el.scrollTop+=v;v*=.93;fling=requestAnimationFrame(go)})()};
addEventListener('pointerup',scEnd,true);addEventListener('pointercancel',scEnd,true);
$('stage').addEventListener('click',e=>{if(noClick){noClick=false;e.stopPropagation();e.preventDefault()}},true);
/* ================= the driver's view ================= */
let rtMirror=null,mirrorCam,mirrorN=0,gaugeN=0;
function drawGauges(){if(!gauges)return;const g=gauges.getContext('2d'),v=Math.hypot(S.vx,S.vz)*3.6,c=CARS[P.car],rpm=S.fuel>0?Math.min(1,.14+(Math.abs(S.vf)%4.5)/7+S.thr*.3):0;
 g.fillStyle='#0a0c10';g.fillRect(0,0,256,112);
 const dial=(x,val,label,num)=>{g.strokeStyle='#39414c';g.lineWidth=7;g.beginPath();g.arc(x,60,42,2.36,7.07);g.stroke();g.strokeStyle='#ff8a1f';g.beginPath();g.arc(x,60,42,2.36,2.36+4.71*val);g.stroke();
  g.strokeStyle='#aab4bf';g.lineWidth=2;for(let i=0;i<=8;i++){const q=2.36+i*.589;g.beginPath();g.moveTo(x+Math.cos(q)*31,60+Math.sin(q)*31);g.lineTo(x+Math.cos(q)*36,60+Math.sin(q)*36);g.stroke()}
  const q=2.36+4.71*val;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(x,60);g.lineTo(x+Math.cos(q)*34,60+Math.sin(q)*34);g.stroke();g.fillStyle='#fff';g.textAlign='center';g.font='bold 17px sans-serif';g.fillText(num,x,88);g.font='9px sans-serif';g.fillText(label,x,101)};
 dial(62,Math.min(1,v/120),'km/h',Math.round(v));dial(194,rpm,'x1000 rpm',(rpm*7).toFixed(1));
 g.fillStyle='#39414c';g.fillRect(122,24,12,60);g.fillStyle=S.fuel<20?'#ff4a2a':'#57c26b';g.fillRect(122,84-S.fuel*.6,12,S.fuel*.6);g.fillStyle='#fff';g.font='10px sans-serif';g.fillText('⛽',128,100);
 if(lights){g.fillStyle='#4aa8ff';g.fillRect(118,8,20,8)}gaugeTex.needsUpdate=true}
function cabin(dt){
 const inside=view===2&&mode==='play';
 if(body.sw)body.sw.rotation.x=-J.x*2.2;
 if(body.stick)body.stick.rotation.z+=(((gear?.22:0)+(held.brake&&S.vf<0?-.25:0))-body.stick.rotation.z)*Math.min(1,dt*8);
 domeI=.22+(1-daylight)*.33;
 if(inside&&(gaugeN+=dt)>.09){gaugeN=0;drawGauges()}
 if(inside)glassM.opacity=Math.min(.6,.06+cfg(P.car).dirt*.35+(cfg(P.car).tint||0)*.08)}
/* a small second camera for the rear-view and side mirrors */
function mirrors(){if(view!==2||mode!=='play'||P.set.gfx==='low'||!rtMirror||++mirrorN%4)return;const D=dims();
 mirrorCam.position.copy(car.localToWorld(new THREE.Vector3(-D.h-.3,D.top-.1,0)));mirrorCam.lookAt(car.localToWorld(new THREE.Vector3(-D.h-12,D.y+.4,0)));
 renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(rtMirror);renderer.render(scene,mirrorCam);renderer.setRenderTarget(null);renderer.shadowMap.autoUpdate=true}
function initMirror(){rtMirror=new THREE.WebGLRenderTarget(256,96);rtMirror.texture.wrapS=THREE.RepeatWrapping;rtMirror.texture.repeat.x=-1;mirrorCam=new THREE.PerspectiveCamera(32,256/96,.3,130)}
function lensFor(cab){const fov=cab?72:55,near=cab?.05:.25;if(camera.fov!==fov||camera.near!==near){camera.fov=fov;camera.near=near;camera.updateProjectionMatrix()}}
function cabCamera(){const D=dims(),a=Math.max(-2.2,Math.min(2.2,orbit.a)),p=-.22-Math.max(-.5,Math.min(.6,orbit.p))*.6;
 car.updateMatrixWorld();const eye=car.localToWorld(new THREE.Vector3(D.ex,D.ey,-.42)),to=car.localToWorld(new THREE.Vector3(D.ex+Math.cos(a)*Math.cos(p)*6,D.ey+Math.sin(p)*6,-.42-Math.sin(a)*Math.cos(p)*6));
 camera.position.copy(eye);camera.up.set(0,1,0).applyQuaternion(car.quaternion);camera.lookAt(to);camera.up.set(0,1,0)}
/* ================= day and night ================= */
let daylight=1,stars,moonlit=false,wetGlass=false;
const DAY=[[0,0x0a1024,0x8fa8e0,.4,.34],[4.6,0x121a36,0x8fa8e0,.4,.34],[6,0xd99b8c,0xffc08a,1.5,.8],[8,0x86b4e8,0xffeccc,1.65,.72],[12,0x6fa3e6,0xfff4dc,1.85,.8],[16,0x7ea8de,0xffe6bc,1.75,.72],[17.8,0xc4735a,0xff9a55,1.9,.78],[19.2,0x453a5e,0xc988a0,.8,.5],[20.6,0x0b1226,0x8fa8e0,.4,.34],[24,0x0a1024,0x8fa8e0,.4,.34]];
const isNight=()=>P.tod>=19||P.tod<5;
const clock=t=>`${String(t|0).padStart(2,'0')}:${String((t%1)*60|0).padStart(2,'0')}`;
function lightNow(){const t=P.tod;let i=0;while(i<DAY.length-2&&DAY[i+1][0]<=t)i++;const a=DAY[i],b=DAY[i+1],f=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])));
 const mix=(p,q)=>{let o=0;for(const s of[16,8,0])o|=Math.round(((p>>s)&255)*(1-f)+((q>>s)&255)*f)<<s;return o};
 return{sky:mix(a[1],b[1]),sun:mix(a[2],b[2]),si:a[3]+(b[3]-a[3])*f,hi:a[4]+(b[4]-a[4])*f}}
function sky(dt){
 if(mode==='play'&&P.set.flow!==false)P.tod=(P.tod+dt*24/720)%24;
 const w=WEATHER[weather],inside=room.visible,L=lightNow(),clear=['sunny','sunset','night','dawn'].includes(weather);
 daylight=Math.max(0,Math.min(1,(L.si-.4)/1.3));moonlit=P.tod>=19.6||P.tod<5.4;
 let skyC=L.sky,sc=L.sun,si=L.si,hi=L.hi,near=80,far=380;
 if(!clear){const k=.2+.8*daylight;let o=0;for(const s of[16,8,0])o|=Math.round(((w[1]>>s)&255)*k*.8+((L.sky>>s)&255)*.2)<<s;skyC=o;si*=w[5]/2.2;hi*=w[6]/1.1;near=w[2];far=w[3]}
 if(inside){sc=0xfff2dc;si=.5;hi=.55}
 if(post){scene.background.copy(col(skyC));scene.fog.color.copy(col(skyC))}else{scene.background.setHex(skyC);scene.fog.color.setHex(skyC)}
 scene.fog.near=near;scene.fog.far=inside?1000:far*(P.set.gfx==='low'?.6:1);
 sun.color.setHex(sc);sun.intensity=si;hemi.intensity=Math.max(hi,.32);
 const q=(P.tod-6)/12*Math.PI,sd=moonlit?[-18,28,-16]:[Math.cos(q)*34,Math.max(8,Math.sin(q)*36),-22];
 sun.position.set(car.position.x+sd[0],car.position.y+sd[1],car.position.z+sd[2]);sun.target.position.copy(car.position);
 sunGlow.visible=clear&&!inside;sunGlow.position.set(camera.position.x+sd[0]*11,camera.position.y+sd[1]*7,camera.position.z+sd[2]*13);
 sunGlow.material.color.setHex(moonlit?0xcfdcff:0xffffff).multiplyScalar(post?(moonlit?1.4:2):1);sunGlow.scale.setScalar(moonlit?30:q<.5||q>2.6?130:65);
 if(stars){stars.visible=!inside&&daylight<.25&&clear;stars.material.opacity=Math.max(0,1-daylight*4);stars.position.copy(camera.position)}
 if(cloudM)cloudM.color.setHex(0xffffff).multiplyScalar(.12+.88*daylight);
 clouds.visible=!inside;clouds.position.x=(clouds.position.x+dt*2)%200;
 if(paint)paint.envMapIntensity=inside?.9:.18+.72*daylight;
 const kind=w[7],flakes={rain:900,storm:2000,snow:1100,blizzard:2500,sand:1800}[kind]||0,pos=precip.geometry.attributes.position,fall=kind==='rain'||kind==='storm'?24:kind==='sand'?1:kind==='blizzard'?5:2,wind=kind==='sand'?26:kind==='blizzard'?15:kind==='storm'?6:0;
 precip.visible=flakes>0&&!inside&&!(mode==='play'&&view===2);precip.material.color.setHex(kind==='sand'?0xe0b473:kind==='rain'||kind==='storm'?0xaac8e8:0xffffff);
 precip.geometry.setDrawRange(0,flakes*(P.set.gfx==='low'?.35:1)|0);precip.position.copy(camera.position);
 for(let i=0;i<flakes;i++){let x=pos.getX(i)+wind*dt,y=pos.getY(i)-fall*dt;if(y<-6)y+=26;if(x>30)x-=60;pos.setXY(i,x,y)}pos.needsUpdate=true;
 const g=$('rain').getContext('2d');
 if(mode==='play'&&view===2&&(kind==='rain'||kind==='storm')){if(drops.length<40&&Math.random()<.4)drops.push({x:Math.random()*W,y:Math.random()*H*.55,r:2+Math.random()*4})}else drops.length=0;
 if(drops.length||wetGlass)g.clearRect(0,0,W,H);wetGlass=drops.length>0;g.fillStyle='rgba(200,225,255,.3)';for(const d of drops){d.y+=dt*(d.r>4?40:6);g.beginPath();g.arc(d.x,d.y,d.r,0,7);g.fill()}drops=drops.filter(d=>d.y<H&&Math.random()>dt*.25)}
/* ================= water, wildlife and weather details ================= */
let cloudM,waterM,birds=[],leafFall,mist=[],splash;
function waterMaterial(){const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.08,metalness:.55,transparent:true,envMap});
 m.onBeforeCompile=sh=>{sh.uniforms.uTime=U.uTime;sh.uniforms.uNoise=U.uNoise;
  sh.vertexShader='uniform float uTime;attribute vec3 flow;varying vec3 vF;varying vec2 vP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvF=flow;vP=(modelMatrix*vec4(position,1.)).xz;transformed.y+=(sin(vP.x*1.3+uTime*2.)+sin(vP.y*.9+uTime*2.6))*.035*(1.-flow.x)*(1.+flow.z);');
  sh.fragmentShader=`uniform float uTime;varying vec3 vF;varying vec2 vP;
uniform sampler2D uNoise;float wn(vec2 p){return texture2D(uNoise,p/256.+.37).r;}
`+sh.fragmentShader
  .replace('#include <color_fragment>',`float edge=vF.x,n1=wn(vP*.9+vec2(uTime*.3,-uTime*(1.1*vF.y+.2))),n2=wn(vP*2.7-vec2(uTime*.5,uTime*(2.*vF.y+.3)));
diffuseColor.rgb=mix(vec3(.008,.07,.13),vec3(.09,.3,.27),smoothstep(.15,.85,edge));
float foam=max(smoothstep(.78,.97,edge+(n1-.5)*.35),vF.z*smoothstep(.45,.75,n2*.6+n1*.55));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.86,.9),foam*.85);diffuseColor.a=mix(.9,.62,smoothstep(.3,.9,edge))+foam*.2;`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.8,foam);')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+vec3(n1-.5,n2-.5,n1-n2)*(.3+vF.z*.4));')};
 m.customProgramCacheKey=()=>'water';return m}
/* flow = (closeness to the bank, current speed, rapids) */
function ribbon(rows,across){const P0=[],F=[],I=[];rows.forEach(r=>{for(let j=0;j<=across;j++){const f=j/across*2-1;P0.push(r.x+r.dx*f,r.y,r.z+r.dz*f);F.push(Math.abs(f),r.speed,r.rapid)}});
 for(let i=0;i<rows.length-1;i++)for(let j=0;j<across;j++){const a=i*(across+1)+j,b=a+across+1;I.push(a,b,a+1,a+1,b,b+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('flow',new THREE.Float32BufferAttribute(F,3));g.setIndex(I);g.computeVertexNormals();
 const o=new THREE.Mesh(g,waterM);o.receiveShadow=true;scene.add(o);return o}
function pond(x,z,r,y){const P0=[x,y,z],F=[0,.15,0],I=[],n=48,rings=8;
 for(let k=1;k<=rings;k++)for(let i=0;i<n;i++){const q=i/n*6.2832,rr=r*k/rings*(1+.09*Math.sin(q*3+x)+.05*Math.sin(q*7+z));P0.push(x+Math.cos(q)*rr,y,z+Math.sin(q)*rr);F.push(k/rings,.15,0)}
 for(let i=0;i<n;i++)I.push(0,1+(i+1)%n,1+i);
 for(let k=1;k<rings;k++)for(let i=0;i<n;i++){const a=1+(k-1)*n+i,b=1+(k-1)*n+(i+1)%n,c=a+n,d=b+n;I.push(a,b,c,b,d,c)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('flow',new THREE.Float32BufferAttribute(F,3));g.setIndex(I);g.computeVertexNormals();
 const o=new THREE.Mesh(g,waterM);o.receiveShadow=true;scene.add(o);return o}
function buildNature(){
 waterM=waterMaterial();
 const rows=[];for(let z=-56;z<=292;z+=2){const x=riverX(z),s=.48*22/22*Math.cos(z*.022),l=Math.hypot(1,s),y=(base(x-12,z)+base(x+12,z))/2-1.1;
  rows.push({x,y,z,dx:8.6/l,dz:-8.6*s/l,speed:1,rapid:Math.max(0,1-Math.abs(z-100)/16)+Math.max(0,1-Math.abs(z+30)/12)})}
 ribbon(rows,10);
 pond(LAKE.x,LAKE.z,LAKE.r,-.45);pond(200,90,9,height(200,90)+.3);pond(-190,-164,8,height(-190,-164)+.35);
 for(let i=0;i<90;i++){const q=rnd()*6.283,d=LAKE.r+rnd()*5,x=LAKE.x+Math.cos(q)*d,z=LAKE.z+Math.sin(q)*d;const m=mesh(rockGeo(i%8),mat(0x8a8378,{vertexColors:true,flatShading:true}),x,height(x,z)+.05,z);m.scale.setScalar(.25+rnd()*.6);m.castShadow=false;if(i>40)break}
 /* splash and spray under the waterfall */
 splash=points(160,.22,0xe8f8ff);splash.v=new Float32Array(160*4);
 const soft=canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
 for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,transparent:true,depthWrite:false,opacity:.5}));s.position.set(-190+rnd()*7-3.5,height(-190,-168)+1+rnd()*2,-167+rnd()*3);s.scale.setScalar(3+rnd()*3);scene.add(s);mist.push(s)}
 /* birds */
 const wing=new THREE.BufferGeometry();wing.setAttribute('position',new THREE.Float32BufferAttribute([.22,0,0,-.16,0,0,-.06,0,.85],3));wing.computeVertexNormals();
 const bm=new THREE.MeshBasicMaterial({color:0x1c1e22,side:THREE.DoubleSide});
 for(const [x,y,z,r] of[[20,32,40,45],[-150,40,60,35],[130,30,-150,40],[0,88,-205,30]])for(let i=0;i<6;i++){const g=new THREE.Group(),l=new THREE.Mesh(wing,bm),rt=new THREE.Mesh(wing,bm);rt.scale.z=-1;g.add(l,rt);scene.add(g);birds.push({g,l,rt,x,y:y+rnd()*4,z,r:r+rnd()*8,a:i*.16+rnd()*.1,p:rnd()*6})}
 leafFall=points(160,.16,0xc98a2e);const q=leafFall.geometry.attributes.position;for(let i=0;i<160;i++)q.setXYZ(i,rnd()*30-15,rnd()*10,rnd()*30-15);
 /* stars */
 stars=points(800,2,0xffffff);const s=stars.geometry.attributes.position;for(let i=0;i<800;i++){const a=rnd()*6.283,e=Math.asin(.06+rnd()*.94);s.setXYZ(i,Math.cos(a)*Math.cos(e)*700,Math.sin(e)*700,Math.sin(a)*Math.cos(e)*700)}
 stars.material.fog=false;stars.material.transparent=true;stars.material.sizeAttenuation=false;stars.material.size=1.8;stars.visible=false}
function nature(dt){
 const t=performance.now()/1000;
 for(const b of birds){b.a+=dt*.16;b.g.visible=daylight>.3&&!room.visible;b.g.position.set(b.x+Math.cos(b.a)*b.r,b.y+Math.sin(b.a*3+b.p)*1.5,b.z+Math.sin(b.a)*b.r);b.g.rotation.y=-b.a-Math.PI/2;const f=Math.sin(t*8+b.p)*.6;b.l.rotation.x=f;b.rt.rotation.x=-f}
 if(splash){const pos=splash.geometry.attributes.position,v=splash.v,y0=height(-190,-168)+.6;
  for(let i=0;i<160;i++){if((v[i*4+3]-=dt)<=0){v[i*4+3]=.3+Math.random()*.8;pos.setXYZ(i,-190+Math.random()*5-2.5,y0,-167.5);v[i*4]=(Math.random()-.5)*3;v[i*4+1]=2+Math.random()*3;v[i*4+2]=Math.random()*3}
   v[i*4+1]-=9*dt;pos.setXYZ(i,pos.getX(i)+v[i*4]*dt,pos.getY(i)+v[i*4+1]*dt,pos.getZ(i)+v[i*4+2]*dt)}pos.needsUpdate=true}
 mist.forEach((s,i)=>s.material.opacity=(.3+.15*Math.sin(t*1.5+i))*(.3+.7*daylight));
 if(leafFall){const c=camera.position,forest=c.x<-75&&c.z>-60&&!room.visible;leafFall.visible=forest;if(forest){leafFall.position.set(c.x,height(c.x,c.z),c.z);const q=leafFall.geometry.attributes.position;
   for(let i=0;i<160;i++){let y=q.getY(i)-dt*.9;if(y<0)y+=10;q.setXYZ(i,q.getX(i)+Math.sin(t*2+i)*dt*.6,y,q.getZ(i))}q.needsUpdate=true}}}
/* grass and flowers over every meadow, dry tufts in the sand */
function meadow(){
 const blade=new THREE.BufferGeometry();blade.setAttribute('position',new THREE.Float32BufferAttribute([-.03,0,0,.03,0,0,.1,.55,.03],3));
 const sway=swayMat(.1,true),tuft=(c,n,sp,tall)=>{const out=[];for(let i=0;i<n;i++)out.push([blade,c,M((rnd()-.5)*sp,0,(rnd()-.5)*sp,1,(.5+rnd())*tall,1,(rnd()-.5)*.7,rnd()*6,(rnd()-.5)*.7)]);return merge(out)};
 const kinds=[tuft(0x6e9a3c,9,.6,1),tuft(0x4c7c30,7,.45,1.5),tuft(0x8fae45,8,.8,.7),tuft(0xb9a45c,6,.5,.9)];
 const spots=(n,ok,k0,k1)=>{const a=[];for(let i=0;i<n;i++){const x=rnd()*560-280,z=rnd()*560-280;if(ok(x,z)&&!inS({x,z}))a.push({x,z,k:k0+rnd()*k1})}return a};
 const sit=(d,o,i)=>{d.position.set(o.x,height(o.x,o.z),o.z);d.scale.setScalar(o.k);d.rotation.set(0,i*2.4,0)};
 const plant=(list,geo)=>{const n=veg.length;instanced(list,geo,sway,sit);for(let i=n;i<veg.length;i++)veg[i].lim=true};
 /* grass thins out long before the sand begins, and dry tufts take over */
 const dry=(x,z)=>{const [X,Z]=warp(x,z);return desertW(X+22,Z-22)},green=(x,z)=>surf(x,z)==='grass'&&roadDist(x,z)>6&&rnd()>dry(x,z);
 plant(spots(5000,(x,z)=>{const d=dry(x,z);return d>.05&&d<.999&&surf(x,z)!=='asphalt'},.5,.6),kinds[3]);
 kinds.slice(0,3).forEach(g=>plant(spots(7000,green,.6,.8),g));
 plant(spots(2600,(x,z)=>{const s=surf(x,z);return s==='dirt'||s==='sand'&&rnd()<.3},.4,.6),kinds[3]);
 [0xffd23f,0xf4f4f4,0xd8456b,0x8a6ad8].forEach(c=>{const out=[],bud=new THREE.OctahedronGeometry(.055);for(let i=0;i<6;i++){const x=(rnd()-.5)*1.1,z=(rnd()-.5)*1.1,h=.2+rnd()*.25;out.push([blade,0x4c7c30,M(x,0,z,.5,h*1.8,.5,0,rnd()*6,0)]);out.push([bud,c,M(x,h,z)])}plant(spots(900,green,.8,.5),merge(out))})}
function farRange(){const rockC=col(0x55637a),snowC=col(0xeef5f8),m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true});
 for(let i=0;i<30;i++){const a=i/30*6.283,d=390+(i%3)*32,h=80+(i*37)%75,g=new THREE.ConeGeometry(h*.95,h,22,9,true),p=g.attributes.position,C=[];
  for(let k=0;k<p.count;k++){let x=p.getX(k),y=p.getY(k),z=p.getZ(k);const q=Math.atan2(z,x),f=y/h+.5,n=Math.sin(q*5+i)*.5+Math.sin(q*11+i*2+f*9)*.3+Math.sin(q*23+f*17)*.2;
   const s=1+.28*n*(1-f*.7);p.setXYZ(k,x*s,y+(f<.98?n*h*.05:0),z*s);const c=f>.6+n*.13?snowC:rockC,t=.8+.3*Math.abs(Math.sin(q*13+f*6));C.push(c.r*t,c.g*t,c.b*t)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();mesh(g,m,Math.cos(a)*d,h/2-8,Math.sin(a)*d).castShadow=false}}
/* ================= the workshop ================= */
function buildGarage(){
 room=new THREE.Group();room.position.y=-200;scene.add(room);room.visible=false;
 const R=(w,h,d,m,x,y,z,r)=>mesh(rgeo(w,h,d,r??.03),m,x,y,z,room),Cy=(r0,r1,l,m,x,y,z,n)=>mesh(new THREE.CylinderGeometry(r0,r1,l,n||12),m,x,y,z,room);
 const rep=(t,x,y)=>{t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(x,y);return t};
 const concrete=rep(canvasTex(256,256,g=>{g.fillStyle='#6f7174';g.fillRect(0,0,256,256);for(let i=0;i<5000;i++){const v=80+rnd()*70|0;g.fillStyle=`rgba(${v},${v},${v},.45)`;g.fillRect(rnd()*256,rnd()*256,1+rnd()*3,1+rnd()*3)}for(let i=0;i<9;i++){g.fillStyle='rgba(20,18,14,.18)';g.beginPath();g.arc(rnd()*256,rnd()*256,6+rnd()*18,0,7);g.fill()}g.strokeStyle='#3c3e41';g.lineWidth=3;g.strokeRect(0,0,256,256)}),5,5);
 const sheet=rep(canvasTex(128,128,g=>{for(let x=0;x<128;x++){const v=78+Math.sin(x/128*6.283*8)*26+rnd()*8|0;g.fillStyle=`rgb(${v},${v+5},${v+12})`;g.fillRect(x,0,1,128)}g.fillStyle='rgba(120,70,30,.14)';for(let i=0;i<40;i++)g.fillRect(rnd()*128,96+rnd()*32,3+rnd()*9,2+rnd()*6)}),7,2);
 const floor=new THREE.MeshStandardMaterial({map:concrete,roughness:.38,metalness:.25}),wall=new THREE.MeshStandardMaterial({map:sheet,roughness:.55,metalness:.45});
 const steel=mat(0x2c3036,{metalness:.7,roughness:.4}),yellow=mat(0xffc21f,{roughness:.5}),red=mat(0xb8321f,{roughness:.35,metalness:.4}),chrome=mat(0xc9d0d6,{metalness:.9,roughness:.25}),wood=mat(0x8a5f38),rubber=mat(0x141517,{roughness:.95}),blue=mat(0x1f4f8a,{metalness:.4,roughness:.4});
 R(36,.4,36,floor,0,-.2,0);
 for(const [x,z,ry] of[[0,-17.5,0],[0,17.5,Math.PI],[-17.5,0,Math.PI/2],[17.5,0,-Math.PI/2]]){const w=mesh(new THREE.PlaneGeometry(35,11),wall,x,5.5,z,room);w.rotation.y=ry;w.castShadow=false;
  for(const s of[-12,-4,4,12])R(.35,11,.35,steel,x+Math.cos(ry)*s+Math.sin(ry)*.2,5.5,z-Math.sin(ry)*s+Math.cos(ry)*.2)}
 const roof=mesh(new THREE.PlaneGeometry(35,35).rotateX(Math.PI/2),mat(0x23262b,{side:THREE.DoubleSide}),0,11,0,room);roof.castShadow=false;
 for(let x=-14;x<=14;x+=7){R(.3,.55,35,steel,x,10.6,0);for(let z=-14;z<=14;z+=3.5){R(.1,1,.1,steel,x,10,z).rotation.x=z%7?.6:-.6}R(.15,.15,35,steel,x,9.5,0)}
 /* windows and roller door */
 const pane=new THREE.MeshBasicMaterial({color:0xbcd8f0});room.userData.pane=pane;
 for(const x of[-13,-8,8,13]){R(3.4,2.4,.1,pane,x,6.6,-17.3);for(const o of[-1.7,0,1.7])R(.14,2.5,.16,steel,x+o,6.6,-17.25);for(const o of[-1.2,0,1.2])R(3.5,.14,.16,steel,x,6.6+o,-17.25)}
 for(let i=0;i<16;i++)R(8,.34,.18,mat(i%2?0x8d949c:0x767d85,{metalness:.6,roughness:.4}),0,.2+i*.35,-17.25,.08);R(8.6,.5,.45,yellow,0,5.95,-17.2);for(const x of[-4.2,4.2])R(.35,6,.4,yellow,x,3,-17.2);
 /* tool cabinets, pegboard and workbenches */
 for(let i=0;i<3;i++){const x=-12.5+i*2.1;R(1.9,2.1,.9,red,x,1.1,-16.8,.08);for(let k=0;k<5;k++){R(1.7,.03,.02,steel,x,.5+k*.34,-16.33);R(.9,.06,.06,chrome,x,.65+k*.34,-16.3)}}
 R(6,2.2,.12,wood,10.5,3.4,-17.25);for(let i=0;i<14;i++){const x=8+i*.38;Cy(.035,.035,.7+(i%4)*.18,chrome,x,3.5,-17.1,8).rotation.z=i%3?0:.5;mesh(new THREE.TorusGeometry(.11,.03,6,12,4.7),chrome,x,4+(i%4)*.09,-17.1,room)}
 const bench=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;room.add(g);const P1=(w,h,d,m,a,b,c)=>mesh(rgeo(w,h,d,.03),m,a,b,c,g);P1(4.4,.16,1.3,wood,0,1.15,0);for(const a of[-2,2])for(const c of[-.5,.5])P1(.14,1.1,.14,steel,a,.55,c);P1(4,.08,1.1,steel,0,.35,0);
  P1(.5,.35,.3,blue,-1.4,1.42,0);P1(.12,.45,.12,chrome,-1.1,1.5,0);P1(.7,.3,.45,red,.3,1.38,.1);for(let i=0;i<6;i++)P1(.3,.07,.09,chrome,1+i*.16,1.27,(i%2)*.3-.15);P1(1.2,.3,.6,mat(0x444a52),-.6,.55,0)};
 bench(10.5,-16.4,0);bench(16.4,8,-Math.PI/2);
 /* engine on a stand, spare engine parts */
 const eg=(x,z)=>{R(1.3,.8,.8,mat(0x4a5058,{metalness:.7,roughness:.45}),x,1.25,z,.14);R(1.1,.26,.34,red,x,1.78,z-.19,.11);R(1.1,.26,.34,red,x,1.78,z+.19,.11);for(let i=0;i<4;i++){Cy(.07,.07,.5,chrome,x-.45+i*.3,1.45,z+.55).rotation.x=1.1;Cy(.05,.05,.12,steel,x-.45+i*.3,2,z-.2)}Cy(.3,.3,.14,chrome,x+.72,1.2,z,24).rotation.z=Math.PI/2;mesh(new THREE.TorusGeometry(.3,.035,8,28),rubber,x+.8,1.2,z,room).rotation.y=Math.PI/2;
  for(const a of[-.55,.55])for(const c of[-.4,.4]){R(.1,.85,.1,yellow,x+a,.43,z+c);Cy(.09,.09,.08,rubber,x+a,.08,z+c).rotation.x=Math.PI/2}R(1.3,.1,.9,yellow,x,.82,z)};
 eg(13,-9);eg(-13.5,12);
 /* tyre racks */
 const tyre=(x,y,z,ry)=>{const t=mesh(new THREE.TorusGeometry(.52,.24,14,28),rubber,x,y,z,room);t.rotation.y=ry;const h=Cy(.3,.3,.3,chrome,x,y,z,20);h.rotation.order='YXZ';h.rotation.set(Math.PI/2,ry,0)};
 for(const z of[-9,-2,5]){for(const y of[.15,1.9,3.65])R(1.1,.1,5,steel,-16.6,y,z);for(const o of[-2.4,2.4])R(.14,5,.14,steel,-16.1,2.5,z+o);for(let i=0;i<5;i++)for(const y of[.93,2.68,4.43])tyre(-16.6,y,z-1.8+i*.9,0)}
 for(let i=0;i<4;i++){const t=mesh(new THREE.TorusGeometry(.62,.28,14,28),rubber,13.5,.3+i*.56,13,room);t.rotation.x=Math.PI/2}
 /* two-post lift, jacks, welding cart, gas bottles */
 for(const z of[5,11]){R(.7,.15,.7,steel,-9,.08,z);R(.45,5,.45,blue,-9,2.5,z,.08);R(2,.18,.28,yellow,-8,1.1,z);R(.4,.12,.4,rubber,-7.1,1.25,z)}R(.3,.3,6.4,blue,-9,5.1,8);
 for(const [x,z] of[[8,-11],[9.6,-10.2]]){R(1.4,.22,.55,red,x,.2,z,.06);R(.9,.14,.3,red,x-.2,.45,z).rotation.z=.3;Cy(.16,.16,.1,steel,x+.25,.6,z);Cy(.03,.03,1.3,chrome,x+1,.7,z).rotation.z=-.9;for(const a of[-.55,.55])for(const c of[-.3,.3])Cy(.09,.09,.07,rubber,x+a,.09,z+c).rotation.x=Math.PI/2}
 R(1,.8,.6,blue,12,.95,5,.08);R(1.1,.08,.7,steel,12,.45,5);for(const o of[-.4,.4])mesh(new THREE.TorusGeometry(.22,.09,8,18),rubber,12+o,.28,5.35,room);mesh(new THREE.TorusGeometry(.35,.03,6,30),rubber,12,1.5,5,room).rotation.x=1.3;
 for(let i=0;i<3;i++){Cy(.24,.24,1.9,i?blue:red,15.8,.95,2+i*.6,16);Cy(.07,.07,.2,chrome,15.8,2,2+i*.6)}
 for(let i=0;i<3;i++){Cy(.5,.5,1.25,i===1?red:blue,15+(i%2)*.4,.63,-13+i*1.2,20);for(const y of[.35,.9])mesh(new THREE.TorusGeometry(.51,.025,6,28),steel,15+(i%2)*.4,y,-13+i*1.2,room).rotation.x=Math.PI/2}
 /* shelves of parts */
 for(const y of[1.3,2.5,3.7]){R(1,.1,7,steel,16.8,y,-3);for(let i=0;i<9;i++)R(.7,.3+(i%3)*.2,.5,[wood,red,blue,steel,yellow][(i+y*2|0)%5],16.8,y+.3,-6+i*.75)}for(const z of[-6.4,.4])R(.14,4.6,.14,steel,16.3,2.3,z);
 /* signs */
 const sign=(txt,bg,fg,w,h,x,y,z,ry)=>{const t=canvasTex(512,128,g=>{g.fillStyle=bg;g.fillRect(0,0,512,128);g.strokeStyle=fg;g.lineWidth=8;g.strokeRect(8,8,496,112);g.fillStyle=fg;g.font='bold 62px Vazirmatn, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,68)});
  const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t}),x,y,z,room);m.rotation.y=ry;m.castShadow=false};
 sign('کارگاه فاتح قله','#1a1c20','#ffd23f',9,2.25,0,8.2,-17.2,0);sign('خطر: زیر جک نرو','#ffc21f','#141517',4,1,-17.2,6,8,Math.PI/2);sign('لاستیک و رینگ','#b8321f','#ffffff',4.4,1.1,-17.2,6,-2,Math.PI/2);sign('تعمیر 4x4','#1f4f8a','#ffffff',4.4,1.1,17.2,6,8,-Math.PI/2);
 for(const x of[-11.5,11.5])for(let i=0;i<6;i++){const s=R(1,.02,.3,i%2?yellow:rubber,x,.02,-9+i*.3);s.rotation.y=.5}
 for(const x of[-7,7])for(const z of[-7,7]){Cy(.03,.03,2.4,steel,x,9.6,z,6);Cy(.25,.75,.5,steel,x,8.4,z,20);Cy(.55,.55,.04,new THREE.MeshBasicMaterial({color:0xfff6df}),x,8.14,z,20);const l=new THREE.PointLight(0xfff0d4,.55,30);l.position.set(x,7.8,z);room.add(l)}}
/* ================= night camping ================= */
let camp=null;
function campSite(){const fx=Math.cos(S.yaw),fz=-Math.sin(S.yaw);
 for(const strict of[true,false])for(const d of[6,7,8.5])for(const off of[-1.57,1.57,-2.2,2.2,-.9,.9,3.14,0]){const q=S.yaw+off,x=S.x+Math.cos(q)*d,z=S.z-Math.sin(q)*d,h=height(x,z),s=surf(x,z);
  if(Math.abs(x)>285||Math.abs(z)>285||s==='ice'||(strict&&s==='asphalt'))continue;
  if((Math.abs(x-riverX(z))<14&&z>-70)||Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+4)continue;
  if([[3,0],[-3,0],[0,3],[0,-3]].some(([a,b])=>Math.abs(height(x+a,z+b)-h)>(strict?.8:1.4))||Math.abs(h-height(S.x,S.z))>(strict?1.5:2.6))continue;
  let blocked=false;near(SOLID,x,z,o=>{if(Math.hypot(x-o.x,z-o.z)<o.r+(strict?3.6:2.4))blocked=true});if(!blocked)return{x,z}}
 return null}
const biomeAt=(x,z)=>{const s=surf(x,z),[X,Z]=warp(x,z);if(s==='snow'||s==='ice'||Z<-95&&X>-95)return'snow';if(desertW(X,Z)>.5)return'desert';if(X<-80&&Z>-60)return'forest';if(s==='rock'||s==='rough'||height(x,z)>9)return'mountain';return'grass'};
const BIOMES={snow:['برفی',0xd8541f],desert:['بیابان',0xc9a15a],forest:['جنگل',0x3b6b3a],mountain:['کوهستان',0x8a2f2a],grass:['دشت',0x2a6f8a]};
function startCamp(){
 if(mode!=='play')return;
 if(Math.hypot(S.vx,S.vz)>2.5||held.gas){note('برای کمپ اول ماشین را متوقف کن');return}
 const at=campSite();if(!at){note('اینجا جای صافی برای کمپ نیست؛ کمی جلوتر برو');return}
 audio();release();S.vx=S.vz=S.vf=S.vr=0;S.thr=0;
 const bio=biomeAt(at.x,at.z),wet=['rain','storm','snow','blizzard'].includes(WEATHER[weather][7]),g=new THREE.Group();scene.add(g);
 let ux=at.x-S.x,uz=at.z-S.z;const l=Math.hypot(ux,uz)||1;ux/=l;uz/=l;const px=-uz,pz=ux;
 const spot=(f,s)=>({x:at.x+ux*f+px*s,z:at.z+uz*f+pz*s});
 const prop=(f,s,faceFire)=>{const p=spot(f,s),o=new THREE.Group();o.position.set(p.x,height(p.x,p.z),p.z);o.rotation.y=faceFire?Math.atan2(-(at.z-p.z),at.x-p.x):0;g.add(o);return o};
 const R=(p,w,h,d,m,x,y,z,r)=>mesh(rgeo(w,h,d,r??.025),m,x,y,z,p),Cy=(p,r0,r1,h,m,x,y,z,n)=>mesh(new THREE.CylinderGeometry(r0,r1,h,n||10),m,x,y,z,p);
 const rod=(p,a,b,r,m)=>{const A0=new THREE.Vector3(...a),d=new THREE.Vector3(...b).sub(A0),o=Cy(p,r,r,d.length()||.1,m,0,0,0,7);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());o.position.copy(A0.addScaledVector(d,.5));return o};
 const cloth=mat(BIOMES[bio][1],{side:THREE.DoubleSide,roughness:.85}),inner=mat(0x6a5a46,{side:THREE.DoubleSide}),metal=mat(0x9aa2aa,{metalness:.8,roughness:.35}),wood=mat(0x6b482a,{roughness:.9}),dark=mat(0x23262b),olive=mat(0x4f5b34),red=mat(0xa83a26),navy=mat(0x24385c),char=mat(0x2a1a10,{roughness:1});
 /* tent: local +x is the open side, facing the fire */
 const tent=prop(3.6,0,true),tri=(pts,m)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));q.computeVertexNormals();return mesh(q,m,0,0,0,tent)};
 const F=1.25,Bk=-1.25,T=1.75,Wd=1.35;
 for(const s of[-1,1]){tri([[F,0,s*Wd],[Bk,0,s*Wd],[F,T,0],[F,T,0],[Bk,0,s*Wd],[Bk,T,0]],cloth);tri([[F,0,s*Wd],[F,T,0],[F+.35,.05,s*(Wd+.15)]],cloth);
  rod(tent,[F,T,0],[F,0,s*Wd],.03,metal);rod(tent,[Bk,T,0],[Bk,0,s*Wd],.03,metal);rod(tent,[F,T,0],[F+1,.02,s*.9],.008,dark);rod(tent,[Bk,T,0],[Bk-1,.02,s*.9],.008,dark)}
 tri([[Bk,0,-Wd],[Bk,0,Wd],[Bk,T,0]],cloth);rod(tent,[Bk,T,0],[F,T,0],.03,metal);
 R(tent,2.45,.05,2.6,inner,0,.05,0);
 R(tent,1.8,.14,.62,navy,-.15,.17,-.42,.07);R(tent,.4,.17,.5,mat(0xd9d4c6),-.9,.3,-.42,.08);R(tent,.9,.16,.6,mat(0x2f6fa8),.2,.2,-.42,.07);
 const pack=(o,x,z)=>{R(o,.34,.6,.46,olive,x,.33,z,.14);R(o,.14,.3,.34,olive,x+.22,.24,z,.06);R(o,.3,.12,.4,dark,x,.66,z,.05);for(const s of[-.12,.12])rod(o,[x-.19,.6,z+s],[x-.2,.1,z+s],.025,dark)};
 pack(tent,-.5,.65);R(tent,.45,.34,.5,wood,.45,.24,.75);
 /* camping boxes */
 const bx=prop(2.6,-2.6,true);R(bx,.8,.45,.55,red,0,.23,0,.06);R(bx,.84,.09,.59,dark,0,.5,0,.03);R(bx,.55,.36,.5,mat(0x35706a),.1,.19,.8,.06);R(bx,.58,.07,.53,metal,.1,.4,.8,.02);pack(bx,-.1,-.7);
 /* folding chairs and table */
 const chair=(f,s,c)=>{const o=prop(f,s,true);for(const z of[-.3,.3]){rod(o,[-.25,0,z],[.25,.5,z],.022,metal);rod(o,[.25,0,z],[-.25,.5,z],.022,metal);rod(o,[-.25,.5,z],[-.38,1.05,z],.022,metal);rod(o,[-.25,.72,z],[.22,.72,z],.03,dark)}R(o,.52,.05,.62,c,0,.5,0,.02);const bk=R(o,.05,.4,.62,c,-.34,.86,0,.02);bk.rotation.z=.22};
 chair(.4,-2.1,navy);chair(.4,2.1,red);
 const tb=prop(2,2.5,true);R(tb,.75,.05,1.1,wood,0,.62,0,.02);for(const z of[-.45,.45]){rod(tb,[-.3,0,z],[.3,.6,z],.02,metal);rod(tb,[.3,0,z],[-.3,.6,z],.02,metal)}
 for(const [x,z,c] of[[.12,-.3,0xd8d2c4],[-.1,-.05,0xc8501f]]){Cy(tb,.06,.055,.13,mat(c),x,.71,z);mesh(new THREE.TorusGeometry(.04,.01,6,12),mat(c),x+.07,.71,z,tb)}Cy(tb,.16,.12,.05,metal,.05,.68,.28,16);
 /* lantern */
 Cy(tb,.08,.1,.05,dark,-.15,.68,.42);Cy(tb,.065,.065,.18,new THREE.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:.85}),-.15,.8,.42);Cy(tb,.03,.09,.07,dark,-.15,.93,.42);mesh(new THREE.TorusGeometry(.07,.008,6,16),metal,-.15,1,.42,tb);
 const halo=canvasTex(64,64,c=>{const r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,220,160,.9)');r.addColorStop(1,'rgba(255,190,110,0)');c.fillStyle=r;c.fillRect(0,0,64,64)}),lamp=new THREE.Sprite(new THREE.SpriteMaterial({map:halo,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));lamp.position.set(-.15,.82,.42);lamp.scale.setScalar(1.1);tb.add(lamp);
 /* campfire */
 const fire0=prop(0,0),stone=mat(0x6e6a64,{flatShading:true,roughness:1});
 for(let i=0;i<11;i++){const q=i/11*6.283,o=mesh(new THREE.DodecahedronGeometry(.16+rnd()*.06),stone,Math.cos(q)*.68,.08,Math.sin(q)*.68,fire0);o.rotation.set(rnd()*3,rnd()*3,0)}
 for(let i=0;i<5;i++){const q=i*1.257,a=[Math.cos(q)*.52,.07,Math.sin(q)*.52],b=[Math.cos(q)*-.08,.36,Math.sin(q)*-.08];rod(fire0,a,b,.07,i%2?char:wood)}
 const coals=mesh(new THREE.CircleGeometry(.42,14).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xff5a10,transparent:true,opacity:.8}),0,.04,0,fire0);
 const glow=canvasTex(64,64,c=>{const r=c.createRadialGradient(32,36,0,32,32,30);r.addColorStop(0,'rgba(255,250,210,1)');r.addColorStop(.35,'rgba(255,170,40,.85)');r.addColorStop(1,'rgba(200,40,0,0)');c.fillStyle=r;c.fillRect(0,0,64,64)});
 const puff=canvasTex(64,64,c=>{const r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(150,150,155,.6)');r.addColorStop(1,'rgba(150,150,155,0)');c.fillStyle=r;c.fillRect(0,0,64,64)});
 const sprite=(map,add)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending}));fire0.add(s);return s};
 const flames=[],smoke=[];for(let i=0;i<22;i++)flames.push({s:sprite(glow,true),t:i/22,a:rnd()*6.28,d:rnd()*.24});for(let i=0;i<9;i++)smoke.push({s:sprite(puff),t:i/9,a:rnd()*6.28});
 const embers=points(50,.05,0xffa030);embers.v=new Float32Array(200);
 const light=glowL;light.color.setHex(0xff7a28);light.distance=18;light.position.set(at.x,fire0.position.y+1,at.z);
 /* weather and ground details */
 if(wet){const tp=prop(1,0,true),m=mat(0x39505e,{side:THREE.DoubleSide,transparent:true,opacity:.95});for(const s of[-1,1]){const p=R(tp,2.8,.04,1.55,m,0,3.05-.18,s*.75);p.rotation.x=s*.24}for(const x of[-1.35,1.35])for(const z of[-1.45,1.45])rod(tp,[x,0,z],[x,2.7,z],.04,metal)}
 if(bio==='snow')for(let i=0;i<14;i++){const q=rnd()*6.283,d=3.6+rnd()*3,p={x:at.x+Math.cos(q)*d,z:at.z+Math.sin(q)*d},o=mesh(new THREE.SphereGeometry(.5+rnd()*.5,10,6),mat(0xf2f7fc),p.x,height(p.x,p.z)-.08,p.z,g);o.scale.y=.28}
 const seen=wp=>{wp.y=height(wp.x,wp.z);return wp};
 camp={g,at:new THREE.Vector3(at.x,height(at.x,at.z),at.z),u:{x:ux,z:uz},p:{x:px,z:pz},bio,wet,phase:'cine',t:0,fire:1,flames,smoke,embers,light,lamp,coals,a:0,song:0,owl:3,bug:1,pop:0};
 fuse(g,new Set([fire0]));doorT=0;mode='camp';orbit.a=orbit.p=0;ui();campUI()}
function campUI(){const e=$('camp');e.hidden=mode!=='camp';if(e.hidden)return;
 if(camp.phase==='cine')e.innerHTML='<button data-a="skip" id="skip">رد کردن ⏭</button>';
 else if(camp.phase==='rest')e.innerHTML='<div class="card"><b>در حال استراحت…</b> <span id="ctime"></span></div>';
 else e.innerHTML=`<div class="card"><span>🕒 <b id="ctime">${clock(P.tod)}</b></span><span>هوا: ${['sunny','night','sunset','dawn'].includes(weather)?'صاف':WEATHER[weather][0]}</span><span>منطقه: ${BIOMES[camp.bio][0]}</span><button data-a="rest" class="go">استراحت تا صبح</button><button data-a="drive">برگشت به رانندگی</button></div>`}
function endCamp(){if(!camp)return;scene.remove(camp.g);scene.remove(camp.embers);camp=null;doorT=0;mode='play';cam.ok=false;$('camp').hidden=true;save();ui()}
function animateCamp(dt){const C=camp,t=performance.now()/1000,f=C.fire*(C.wet?.8:1);C.t+=dt;
 for(const p of C.flames){p.t+=dt*1.5;if(p.t>1){p.t-=1;p.a=Math.random()*6.28;p.d=Math.random()*.26}const k=1-p.t;p.s.position.set(Math.cos(p.a)*p.d*k+Math.sin(t*5+p.a)*.05*p.t,.18+p.t*1.15*f,Math.sin(p.a)*p.d*k);p.s.scale.set(.55*k*f+.05,.8*k*f+.05,1);p.s.material.opacity=Math.min(1,k*1.4)*f}
 for(const p of C.smoke){p.t+=dt*.22;if(p.t>1)p.t-=1;p.s.position.set(Math.sin(p.a+p.t*3)*.3*p.t+p.t*.5,1.1+p.t*3.4,Math.cos(p.a)*.3*p.t);p.s.scale.setScalar(.35+p.t*1.6);p.s.material.opacity=(1-p.t)*.4*Math.min(1,p.t*5)*(.35+f*.65)}
 const q=C.embers.geometry.attributes.position,v=C.embers.v;
 for(let i=0;i<50;i++){if((v[i*4+3]-=dt)<=0){v[i*4+3]=Math.random()<f?.5+Math.random()*1.6:.3;q.setXYZ(i,C.at.x+(Math.random()-.5)*.4,Math.random()<f?C.at.y+.35:-999,C.at.z+(Math.random()-.5)*.4);v[i*4]=(Math.random()-.5)*.7;v[i*4+1]=.9+Math.random()*1.3;v[i*4+2]=(Math.random()-.5)*.7}
  q.setXYZ(i,q.getX(i)+v[i*4]*dt+Math.sin(t*6+i)*dt*.2,q.getY(i)+v[i*4+1]*dt,q.getZ(i)+v[i*4+2]*dt)}q.needsUpdate=true;
 C.light.intensity=(2.2+Math.sin(t*13)*.22+Math.sin(t*23+2)*.16+Math.random()*.18)*f;C.coals.material.opacity=.25+.6*f;C.lamp.material.opacity=.8*(1-daylight)+.1;
 body.doors.forEach(d=>d.rotation.y=d.userData.s*1.12*Math.min(1,C.t/2.2)*(C.phase==='rest'&&C.t>5?Math.max(0,1-(C.t-5)/1.5):1));
 if(C.phase==='cine'&&C.t>15){C.phase='ui';C.a=Math.atan2(camera.position.z-C.at.z,camera.position.x-C.at.x);campUI()}
 if(C.phase==='rest'){const k=Math.min(1,C.t/7),e=k*k*(3-2*k);P.tod=(C.from+C.span*e)%24;C.fire=Math.max(.04,1-Math.max(0,k-.45)*2.2);const n=$('ctime');if(n)n.textContent=clock(P.tod);if(C.t>7.6){endCamp();note('صبح شد. سفر بخیر',3);return}}
 campSounds(dt)}
function campSounds(dt){if(!A||!P.set.sound)return;const C=camp;
 if((C.pop-=dt)<0){C.pop=.05+Math.random()*.22;tone(300+Math.random()*1800,.02+Math.random()*.03,'square',.012*C.fire+Math.random()*.02*C.fire,80)}
 if(C.bio!=='snow'&&!C.wet&&daylight<.3&&(C.bug-=dt)<0){C.bug=C.bio==='desert'?2.2:.55;for(let i=0;i<3;i++)setTimeout(()=>tone(4300+Math.random()*200,.04,'sine',.012),i*70)}
 if((C.bio==='forest'||C.bio==='mountain')&&daylight<.3&&(C.owl-=dt)<0){C.owl=7+Math.random()*8;tone(430,.35,'sine',.05,390);setTimeout(()=>tone(380,.6,'sine',.05,340),520)}
 if(C.phase==='cine'&&(C.song-=dt)<0){C.song=3.6;const chord=[[220,277,330],[196,247,294],[175,220,262],[196,247,330]][C.t/3.6&3];chord.forEach((f,i)=>{const o=A.createOscillator(),g=A.createGain(),n=A.currentTime+i*.25;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.035,n+1);g.gain.linearRampToValueAtTime(0,n+3.8);o.connect(g);g.connect(A.destination);o.start(n);o.stop(n+4)})}}
function campCamera(dt){const C=camp,c=C.at,t=C.t,u=C.u,p=C.p,ease=(a,b)=>{const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k)};
 const mid=new THREE.Vector3((c.x+car.position.x)/2,(c.y+car.position.y)/2+.8,(c.z+car.position.z)/2),base0=Math.atan2(p.z,p.x);
 const ring=(ang,r,h,look)=>{camera.position.set(mid.x+Math.cos(ang)*r,mid.y+h,mid.z+Math.sin(ang)*r);camera.lookAt(look||mid)};
 lensFor(false);
 if(C.phase!=='cine'){if(drag)C.a-=orbit.a;else C.a+=dt*.05;orbit.a=0;ring(C.a,10.5,3.4+Math.max(-1,orbit.p)*3)}
 else if(t<3)ring(base0-.5+ease(0,3)*.35,17-ease(0,3)*3,8.5-ease(0,3)*1.5);
 else if(t<6){const D=dims(),k=ease(3,6),side=car.worldToLocal(c.clone()).z<0?-1:1;car.updateMatrixWorld();camera.position.copy(car.localToWorld(new THREE.Vector3(D.h+3.6-k*.8,D.y+1.1-k*.3,side*(4.2-k*.7))));camera.lookAt(car.localToWorld(new THREE.Vector3(.3,D.y+.2,0)))}
 else if(t<10){const k=ease(6,10);camera.position.set(c.x+p.x*(5-k*1.6)-u.x*(1.6-k),c.y+2-k*.5,c.z+p.z*(5-k*1.6)-u.z*(1.6-k));camera.lookAt(c.x+u.x*.8,c.y+.75,c.z+u.z*.8)}
 else if(t<13)ring(base0+ease(10,13)*1.9,10,3.6);
 else ring(base0+1.9+ease(13,15)*.3,11+ease(13,15)*4,3.6+ease(13,15)*3.4);
 const floor=height(camera.position.x,camera.position.z)+1;if(camera.position.y<floor){camera.position.y=floor;camera.lookAt(t>=6&&t<10&&C.phase==='cine'?c:mid)}}
/* ================= speed: join parts that never move against each other into one draw ================= */
function fuse(root,skip,own,cell){
 root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),groups=new Map();
 (function walk(o){for(const ch of o.children){if(skip&&skip.has(ch))continue;walk(ch);
  if(!ch.isMesh||ch.isInstancedMesh||ch.userData.solo||!ch.visible||Array.isArray(ch.material)||ch.children.length||ch.matrixWorld.determinant()<0)continue;const m=ch.material;
  if(m.isShaderMaterial||(!own&&m.transparent))continue;
  const sig=own&&own.has(m)?m.uuid:[m.type,m.color&&m.color.getHex(),m.roughness,m.metalness,m.opacity,m.transparent,m.side,m.flatShading,m.vertexColors,m.depthWrite,m.fog,m.map&&m.map.uuid,m.normalMap&&m.normalMap.uuid,m.envMapIntensity,m.envMap&&m.envMap.uuid,m.emissive&&m.emissive.getHex()].join();
  const at=cell?Math.floor(ch.matrixWorld.elements[12]/cell)+':'+Math.floor(ch.matrixWorld.elements[14]/cell):'';
  const key=sig+'|'+at+'|'+ch.castShadow+ch.receiveShadow;(groups.get(key)||groups.set(key,[]).get(key)).push(ch)}})(root);
 for(const list of groups.values()){if(list.length<2)continue;const m=list[0].material,P0=[],N=[],T=[],C=[];
  for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
   const a=g.attributes,n=a.position.count;for(let i=0;i<n*3;i++){P0.push(a.position.array[i]);N.push(a.normal.array[i])}
   for(let i=0;i<n*2;i++)T.push(a.uv?a.uv.array[i]:0);if(m.vertexColors)for(let i=0;i<n*3;i++)C.push(a.color?a.color.array[i]:1);g.dispose();o.parent.remove(o)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));if(m.vertexColors)g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  const o=new THREE.Mesh(g,m);o.castShadow=list[0].castShadow;o.receiveShadow=list[0].receiveShadow;root.add(o)}}
/* the ground is cut into squares so that only what is in front of the camera gets drawn */
function addLand(full,material){const src=full.attributes,N=301,S0=50;
 for(let cz=0;cz<6;cz++)for(let cx=0;cx<6;cx++){const g=new THREE.BufferGeometry(),I=[];
  for(const k in src){const s=src[k].itemSize,a=new Float32Array(51*51*s);for(let j=0;j<=S0;j++)for(let i=0;i<=S0;i++){const from=((cz*S0+j)*N+cx*S0+i)*s;for(let q=0;q<s;q++)a[(j*51+i)*s+q]=src[k].array[from+q]}g.setAttribute(k,new THREE.BufferAttribute(a,s))}
  for(let j=0;j<S0;j++)for(let i=0;i<S0;i++){const a=j*51+i,b=a+51;I.push(a,b,a+1,b,b+1,a+1)}
  g.setIndex(I);const m=new THREE.Mesh(g,material);m.receiveShadow=true;m.userData.solo=true;scene.add(m)}}
/* many different rocks become one mesh per square of land */
function baked(sets,m,shadow){const cells={},d=new THREE.Object3D();
 for(const [geo,list,place] of sets){const g=geo.index?geo.toNonIndexed():geo,a=g.attributes;
  list.forEach((o,i)=>{d.rotation.set(0,0,0);d.scale.set(1,1,1);place(d,o,i);d.updateMatrix();const k=Math.floor(d.position.x/64)+','+Math.floor(d.position.z/64),c=cells[k]||(cells[k]={P:[],N:[],T:[],C:[]}),nm=new THREE.Matrix3().getNormalMatrix(d.matrix),v=new THREE.Vector3();
   for(let q=0;q<a.position.count;q++){v.fromBufferAttribute(a.position,q).applyMatrix4(d.matrix);c.P.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,q).applyMatrix3(nm).normalize();c.N.push(v.x,v.y,v.z);c.T.push(a.uv?a.uv.getX(q):0,a.uv?a.uv.getY(q):0);c.C.push(a.color.getX(q),a.color.getY(q),a.color.getZ(q))}})}
 for(const k in cells){const c=cells[k],g=new THREE.BufferGeometry();for(const [n,arr,s] of[['position',c.P,3],['normal',c.N,3],['uv',c.T,2],['color',c.C,3]])g.setAttribute(n,new THREE.Float32BufferAttribute(arr,s));
  const o=new THREE.Mesh(g,m);o.castShadow=!!shadow;o.receiveShadow=true;o.userData.solo=true;scene.add(o);const [x,z]=k.split(',');veg.push({m:o,x:+x*64+32,z:+z*64+32})}}
function cullable(geo,list,place){
 geo.computeBoundingSphere();const base0=geo.boundingSphere,g=new THREE.BufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);
 const d=new THREE.Object3D(),at=list.map((o,i)=>{d.rotation.set(0,0,0);d.scale.set(1,1,1);place(d,o,i);return{p:d.position.clone(),r:(base0.radius+base0.center.length())*Math.max(d.scale.x,d.scale.y,d.scale.z)}});
 const c=new THREE.Vector3();at.forEach(a=>c.add(a.p));c.divideScalar(at.length||1);let r=0;for(const a of at)r=Math.max(r,c.distanceTo(a.p)+a.r);
 g.boundingSphere=new THREE.Sphere(c,r+2);return g}
/* one shared lamp: the cabin light, or the nearest campfire (a fixed number of lights keeps the game smooth) */
let glowL,domeI=.3;
function glow(){if(camp){return}
 if(view===2&&mode==='play'){const D=dims();glowL.position.copy(car.localToWorld(new THREE.Vector3(D.ex+.25,D.top-.18,0)));glowL.color.setHex(0xffe2b8);glowL.intensity=domeI;glowL.distance=2.6;return}
 let best=CAMPS[0];for(const c of CAMPS)if(Math.hypot(c.x-camera.position.x,c.z-camera.position.z)<Math.hypot(best.x-camera.position.x,best.z-camera.position.z))best=c;
 glowL.position.set(best.x-4,height(best.x,best.z)+1.5,best.z);glowL.color.setHex(0xff8830);glowL.intensity=1.2;glowL.distance=18}
function noiseTexture(){const n=256,d=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){d[i*4]=Math.random()*256;d[i*4+3]=255}
 const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return t}
try{start()}catch(e){console.error(e);say(e.message);$('wallet').textContent='نمایش سه‌بعدی روی این دستگاه باز نشد.';if(window.__test)throw e}
