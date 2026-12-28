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
['لاستیک‌ها','mud','لاستیک گل‌درشت',900,'فرورفتن در گل کمتر'],['لاستیک‌ها','snow','لاستیک برفی',900,'چسبندگی روی برف و یخ'],['لاستیک‌ها','rockt','لاستیک سنگی',900,'چسبندگی روی سنگ'],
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
const SURF={asphalt:['آسفالت',9,.15,0,0x35373b],dirt:['خاک',7,.35,0,0x8a6a48],sand:['شن',5,.7,.25,0xd8b676],soft:['ماسه نرم',4,1.1,.7,0xe6ca8c],mud:['گل',2.8,1,1,0x4a2f1c],snow:['برف',2.4,.7,.6,0xe8f1f8],ice:['یخ',.7,.1,0,0x9fd0e6],rock:['سنگ',8,.45,0,0x77706a],grass:['چمن',6.5,.4,0,0x55803a],rough:['مسیر ناهموار',6.5,.6,0,0x695747]};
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
let P={money:2000,xp:0,car:12,owned:[0,12],cars:{},done:[],chests:[],seen:[],photos:[],shots:[],set:{gfx:'medium',sound:true,damage:'normal',btn:1,auto:false,ctrl:'wheel'}};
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
 const g=bump(x,z,GARAGE.x,GARAGE.z,30);return h*(1-g)+g*1;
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
 if(z<-25&&z>-205&&Math.abs(x-trailX(z))<5)return z<-120?'snow':z<-70?'mud':'rough';
 if(z<-95&&x>-95)return'snow';
 if(x<-85&&z<-60)return Math.sin(x*.08)*Math.sin(z*.07)>.3?'rough':'rock';
 if(x<-80&&z>-60)return Math.sin(x*.09+1)*Math.sin(z*.075)>.12?'mud':'grass';
 if(desertW(x,z)>.5)return Math.sin(x*.05)*Math.sin(z*.04)>.35?'soft':'sand';
 return Math.abs(Math.sin(x*.03+z*.011))<.16?'dirt':'grass';
}
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const SOLID={},PEB={},ROCKS=[],PEBS=[],TREES=[],BUSHES=[];
const put=(G,o)=>{const k=Math.floor(o.x/8)+','+Math.floor(o.z/8);(G[k]||(G[k]=[])).push(o)};
function near(G,x,z,f){const i=Math.floor(x/8),j=Math.floor(z/8);for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++)for(const o of G[a+','+b]||[])f(o)}
const keepClear=(x,z)=>roadDist(x,z)<8||(z<-20&&z>-215&&Math.abs(x-trailX(z))<8)||Math.hypot(x-GARAGE.x,z-GARAGE.z)<22||Math.abs(x-riverX(z))<13&&z>-70||MISSIONS.some(m=>m.p.some(p=>Math.hypot(x-p.x,z-p.z)<9))||CHESTS.concat(CAMPS).some(p=>Math.hypot(x-p.x,z-p.z)<7);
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
let S,weather='sunset',four=false,gear=0,lights=false;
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
 let sink=sf[3]*(1.6-.6*TSIZE[cfg(P.car).tsize??1]);if(has('mud')&&sn==='mud')sink*=.55;if(has('snow')&&sn==='snow')sink*=.6;if(has('chain')&&sn==='snow')sink*=.6;
 const help=(four?.3:1)/(1+lvl('drive')*.25);
 if(sink&&gas)S.bog+=dt*sink*help*((S.gasT>2.5?.14:0)+(Math.abs(vf)<2.5&&S.gasT>.8?.24:0));else S.bog-=dt*(sink?(Math.abs(vf)>1?.25:.06):1);
 S.bog=Math.max(0,Math.min(1,S.bog));
 if(!S.stuck&&S.bog>=1){S.stuck=true;S.last='gas';note('گیر کردی! گاز و عقب را نوبتی بزن، یا وینچ')}
 if(S.stuck){const d=gas?'gas':back?'brake':'';if(d&&d!==S.last){S.bog-=four?.18:.11;S.last=d}if(S.bog<.5){S.stuck=false;note('آزاد شدی')}}
 let power=(6+c.hp*.022)*(1+lvl('eng')*.12)*(.6+.4*S.hp/100)*(four?1.2:sink?.75:1)*(gear===1?1.25:1);
 const top=(12+c.hp*.035)*(1+lvl('gear')*.08)*(four?.65:1)*(gear===1?.55:gear===2?.8:1)*(has('chain')?.8:1);
 if(!S.stuck){
  if(gas&&vf<top)vf+=power*gas*(1-S.bog*.7)*dt*(vf<0?2:1);
  if(back){if(vf>.5)vf-=(14+lvl('brk')*3)*dt*(.25+Math.min(1,sf[1]/9));else if(vf>-5)vf-=power*.6*dt}
 }
 const slope=(height(S.x+fx*1.6,S.z+fz*1.6)-height(S.x-fx*1.6,S.z-fz*1.6))/3.2;
 vf-=9.8*Math.max(-1.2,Math.min(1.2,slope))*.62*dt;
 vf*=Math.exp(-(sf[2]*(four?.6:1)*.35+.1+(held.hand?.9:0))*dt);
 if(!gas&&!back&&Math.abs(vf)<1.2&&(Math.abs(slope)<.2||held.hand))vf*=Math.exp(-8*dt);
 if(S.stuck)vf*=Math.exp(-12*dt);
 let grip=sf[1]*c.grip*WEATHER[weather][8];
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
   if(hit>0){S.vx+=ux*hit*1.25;S.vz+=uz*hit*1.25;S.vx*=.75;S.vz*=.75;if(hit>3.5){S.hp-=(hit-3)*2*soft;note('برخورد!');onHit()}}}});
 if(z0(sn)&&!has('snork')&&!onBridge(S.x,S.z)&&height(S.x,S.z)<base(S.x,S.z)-1.5){S.hp-=dt*3*soft;S.vf*=1-dt;S.vx*=1-dt;S.vz*=1-dt;if(S.noteT<=0)note('آب عمیق است! پل یا اسنورکل')}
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
function instanced(list,geo,m,place){const tiles={};list.forEach(o=>{const k=Math.floor(o.x/80)+','+Math.floor(o.z/80);(tiles[k]||(tiles[k]=[])).push(o)});
 const d=new THREE.Object3D();for(const k in tiles){const a=tiles[k],im=new THREE.InstancedMesh(geo,m,a.length);
  a.forEach((o,i)=>{d.rotation.set(0,0,0);d.scale.set(1,1,1);place(d,o,i);d.updateMatrix();im.setMatrixAt(i,d.matrix)});
  im.frustumCulled=false;im.receiveShadow=true;scene.add(im);const [x,z]=k.split(',');veg.push({m:im,x:+x*80+40,z:+z*80+40})}}
const U={uWet:{value:.15},uRefl:{value:null},uRes:{value:null},uOn:{value:0},uTime:{value:0},uMist:{value:null}};
function wetShader(sh){Object.assign(sh.uniforms,U);
 sh.vertexShader='attribute float road;varying float vRoad;varying vec3 vW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRoad=road;vW=(modelMatrix*vec4(transformed,1.)).xyz;');
 sh.fragmentShader=`varying float vRoad;varying vec3 vW;uniform float uWet,uOn,uTime;uniform sampler2D uRefl;uniform vec2 uRes;uniform vec3 uMist;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
`+sh.fragmentShader
 .replace('#include <color_fragment>',`#include <color_fragment>
float grain=vn(vW.xz*14.),broad=vn(vW.xz*1.7);
diffuseColor.rgb*=mix(.72+.3*broad+.25*grain,.55+.8*grain+.12*broad,vRoad);
float pn=vn(vW.xz*.3)*.75+vn(vW.xz*.9)*.25;
float puddle=vRoad>.5?smoothstep(.62-uWet*.3,.7-uWet*.3,pn):smoothstep(.72,.82,pn)*smoothstep(.35,.8,uWet);
diffuseColor.rgb*=1.-.45*puddle;`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.05,puddle);')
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
function rockGeo(v,strata){const g=new THREE.IcosahedronGeometry(1,strata?3:1).toNonIndexed(),p=g.attributes.position,C=[],f=[2+rnd()*4,2+rnd()*4,2+rnd()*4,rnd()*6];
 const base0=col([0x77706a,0x6b6259,0x8a8074,0x5f5b57][v%4]);
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=1+.3*Math.sin(x*f[0]+f[3])*Math.sin(y*f[1]+1)*Math.sin(z*f[2]+2)+.12*Math.sin(x*9+y*7+z*8+v);
  x*=k;y*=k*(.55+(v%5)*.11);z*=k*(.8+(v%3)*.2);if(strata)x*=1+.07*Math.sign(Math.sin(y*11));p.setXYZ(i,x,y,z);
  const moss=y>.45&&Math.sin(x*4+z*5+v)>.3,t=(strata?.85+.25*Math.sin(y*9):.85)+(y>0?.15:-.1),c=moss?col(0x55692f):base0;C.push(c.r*t,c.g*t,c.b*t)}
 g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
function sampleArea(){
 const keep=Math.max(1,seed),spot=(min,span)=>{for(let i=0;i<20;i++){const z=-24-rnd()*66,d=(min+rnd()*span)*(rnd()<.5?-1:1),x=trailX(z)+d;if(!CAMPS.concat(CHESTS).some(c=>Math.hypot(x-c.x,z-c.z)<6))return{x,z}}return null};
 const stone=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,flatShading:true,normalMap:crackNormal(),normalScale:new THREE.Vector2(1.4,1.4)});
 const cast=()=>{const v=veg[veg.length-1];if(v)v.m.castShadow=true};
 const scatter=(geo,mt,list,place,shadow)=>{const n=veg.length;instanced(list,geo,mt,place);if(shadow)for(let i=n;i<veg.length;i++)veg[i].m.castShadow=true};
 const sit=(lift,sc)=>(d,o,i)=>{const k=o.k*(sc||1);d.position.set(o.x,height(o.x,o.z)+lift*k,o.z);d.scale.setScalar(k);d.rotation.set(0,i*2.4,0)};
 const make=(n,min,span,k0,k1)=>{const a=[];for(let i=0;i<n;i++){const p=spot(min,span);if(p){p.k=k0+rnd()*k1;a.push(p)}}return a};
 /* trees: the ones that already collide, plus more */
 const trees=TREES.filter(inS);for(const t of make(90,9,28,.7,.6)){t.r=.5;put(SOLID,t);trees.push(t)}
 const wood=swayMat(.006,false);KINDS.forEach((k,j)=>scatter(treeGeo(k),wood,trees.filter((t,i)=>i%8===j),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)-.15,o.z);d.scale.setScalar(Math.min(1.25,o.k));d.rotation.set(0,i*1.9,0)},true));
 /* 20 small stones, layered boulders */
 for(let v=0;v<20;v++)scatter(rockGeo(v),stone,make(26,4.5,12,.12,.3),sit(.25),true);
 const big=ROCKS.filter(inS);for(let v=0;v<5;v++){scatter(rockGeo(v,true),stone,big.filter((r,i)=>i%5===v),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.r*.2,o.z);d.scale.setScalar(o.r);d.rotation.set(0,i*2.3,0)},true);
  scatter(rockGeo(v+7,true),stone,make(5,11,14,1,1.8),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.k*.15,o.z);d.scale.set(o.k,o.k*1.3,o.k);d.rotation.set(0,i,0);},true)}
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
  t.copy(col(SURF[surf(x,z)][4]));if(h>30&&z<-95)t.copy(col(0xf2f6fa));
   road.push(surf(x,z)==='asphalt'?1:0);
  /* baked ambient occlusion: hollows, and the ground around rocks and trunks */
  let ao=1-Math.max(0,Math.min(.45,((height(x+2.5,z)+height(x-2.5,z)+height(x,z+2.5)+height(x,z-2.5))/4-h)*.55));
  near(SOLID,x,z,o=>{const d=Math.hypot(x-o.x,z-o.z)-o.r;if(d<2)ao*=.6+.2*Math.max(0,d)});
  t.multiplyScalar(ao);cs.push(t.r,t.g,t.b)}
 tg.setAttribute('road',new THREE.Float32BufferAttribute(road,1));
 tg.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));tg.computeVertexNormals();
 const land=new THREE.Mesh(tg,new THREE.MeshStandardMaterial({vertexColors:true,map:tex(150,190),bumpMap:tex(150,60),bumpScale:.05,roughness:.95}));land.receiveShadow=true;land.material.onBeforeCompile=wetShader;scene.add(land);
 const rg=new THREE.IcosahedronGeometry(1,1),rp=rg.attributes.position;
 for(let i=0;i<rp.count;i++){const x=rp.getX(i),y=rp.getY(i),z=rp.getZ(i),k=1+.28*Math.sin(x*7+y*11+z*5);rp.setXYZ(i,x*k,y*k*.85,z*k)}rg.computeVertexNormals();
 const cr=crackNormal(),rm=(c)=>mat(c,{flatShading:true,normalMap:cr,normalScale:new THREE.Vector2(1.6,1.6)});
 const rock=(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.r*.25,o.z);d.scale.set(o.r,o.r*(o.sand?1.6:1),o.r);d.rotation.set(0,i*2.3,0)};
 instanced(ROCKS.filter(o=>!o.sand&&!(o.x<-80&&o.z>-60)&&!inS(o)),rg,rm(0x6d6760),rock);
 instanced(ROCKS.filter(o=>o.sand),rg,rm(0xb07a48),rock);
 instanced(ROCKS.filter(o=>o.x<-80&&o.z>-60),rg,rm(0x55663f),rock);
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
 const grass=[];for(let i=0;i<5000;i++){const x=rnd()*560-280,z=rnd()*380-90;if(surf(x,z)==='grass')grass.push({x,z,k:.5+rnd()})}
 instanced(grass,new THREE.ConeGeometry(.12,.8,3),mat(0x6e9a3c),(d,o)=>at(d,o,.3));
 uCar.value=new THREE.Vector3();sampleArea();
 /* water: river, puddles, frozen lake */
 const water=new THREE.MeshStandardMaterial({color:col(0x2f6f8f),roughness:.05,metalness:.85,transparent:true,opacity:.8});
 for(let z=-55;z<290;z+=8){const m=box(17,.1,8.6,water,riverX(z+4),(base(riverX(z+4)-12,z+4)+base(riverX(z+4)+12,z+4))/2-1.1,z+4);m.rotation.y=Math.atan(.48*Math.cos((z+4)*.022));m.castShadow=false}
 for(let i=0;i<60;i++){const x=-90-rnd()*170,z=rnd()*230-40,m=mesh(new THREE.CircleGeometry(1+rnd()*2,14).rotateX(-Math.PI/2),water,x,height(x,z)+.07,z);m.castShadow=false;waters.push({x,z,r:m.geometry.parameters?m.geometry.parameters.radius:2})}
 mesh(new THREE.CircleGeometry(30,40).rotateX(-Math.PI/2),mat(0xbfe4f2,{roughness:.04,metalness:.6,transparent:true,opacity:.85}),120,height(120,-170)+.08,-170).castShadow=false;
 mesh(new THREE.CircleGeometry(9,28).rotateX(-Math.PI/2),water,200,height(200,90)+.25,90).castShadow=false;waters.push({x:200,z:90,r:9});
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
  const f=mesh(new THREE.ConeGeometry(.5,1.2,6),new THREE.MeshBasicMaterial({color:0xffa020}),c.x-4,y+.6,c.z);fire.push(f);const l=new THREE.PointLight(0xff8830,1.2,18);l.position.set(c.x-4,y+1.5,c.z);scene.add(l);box(.2,2.2,.2,wood2,c.x+2,y+1.1,c.z-4);mesh(new THREE.SphereGeometry(.3,8,6),new THREE.MeshBasicMaterial({color:0xfff0a0}),c.x+2,y+2.3,c.z-4)}
 /* garage house outside, showroom far below */
 const gm=mat(0x33363b);for(const s of[-9,9])box(.6,6,10,gm,GARAGE.x+s,height(GARAGE.x+s,GARAGE.z+10)+3,GARAGE.z+10);box(19,.6,11,mat(0xffd23f),GARAGE.x,7.6,GARAGE.z+10);put(SOLID,{x:-9,z:GARAGE.z+10,r:1});put(SOLID,{x:9,z:GARAGE.z+10,r:1});
 room=new THREE.Group();room.position.y=-200;scene.add(room);room.visible=false;
 box(34,.4,34,mat(0x25272b,{roughness:.35,metalness:.4}),0,-.2,0,room);for(const [x,z,w,d] of[[0,-17,34,.5],[0,17,34,.5],[-17,0,.5,34],[17,0,.5,34]]){box(w,11,d,mat(0x3a3e45),x,5.5,z,room);box(w===.5?.6:w,.3,d===.5?.6:d,mat(0xffd23f),x,2,z,room)}
 for(const x of[-8,8])for(const z of[-8,8]){box(3,.15,.6,new THREE.MeshBasicMaterial({color:0xffffff}),x,9,z,room);const l=new THREE.PointLight(0xfff2d8,.6,30);l.position.set(x,8,z);room.add(l)}
 for(let i=0;i<4;i++)mesh(new THREE.TorusGeometry(.8,.35,8,16),mat(0x141517),-15,.4+i*.7,-15,room).rotation.x=Math.PI/2;box(6,2,1.4,mat(0xb8321f),9,1,-15.5,room);
 /* mission beacons, chests, far mountains, sky */
 const beam=new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide});
 for(let i=0;i<4;i++){const m=mesh(new THREE.CylinderGeometry(2.2,2.2,30,16,1,true),beam,0,-500,0);m.castShadow=false;markers.push(m)}
 chestM=CHESTS.map(c=>{const g=new THREE.Group();g.position.set(c.x,height(c.x,c.z)+.6,c.z);scene.add(g);box(1.4,.8,.9,mat(0x8a5a22),0,0,0,g);box(1.5,.2,1,mat(0xffd23f,{metalness:.8,roughness:.3}),0,.4,0,g);return g});
 const fy=height(SUMMIT.x,SUMMIT.z-6);mesh(new THREE.CylinderGeometry(.15,.15,9,8),mat(0xdddddd),SUMMIT.x,fy+4.5,SUMMIT.z-6);box(3.4,2,.1,mat(0xff5a1f),SUMMIT.x+1.7,fy+8,SUMMIT.z-6);
 for(let i=0;i<28;i++){const a=i/28*6.283,d=390+(i%3)*30,h=80+(i*37)%70,x=Math.cos(a)*d,z=Math.sin(a)*d;mesh(new THREE.ConeGeometry(h*.9,h,6),mat(0x4a617a),x,h/2-8,z).castShadow=false;mesh(new THREE.ConeGeometry(h*.31,h*.34,6),mat(0xeef5f8),x,h*.83-7.6,z).castShadow=false}
 clouds=new THREE.Group();scene.add(clouds);const cm=mat(0xffffff,{flatShading:true,transparent:true,opacity:.85});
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
const TSIZE=[.9,1,1.12,1.24];
const spec=()=>{const c=CARS[P.car];return Object.assign({},c,{r:c.r*TSIZE[cfg(P.car).tsize??1]})};
function buildCar(){
 if(car)rig.remove(car);car=new THREE.Group();car.rotation.order='YZX';rig.add(car);body=new THREE.Group();car.add(body);wheels=[];spins=[];
 const c=spec(),k=cfg(P.car),h=c.len/2,y=c.r+.35,a=c.a,b=c.b,top=y+.42+c.ch;
 paint=new THREE.MeshPhysicalMaterial({color:col(k.color),roughness:.3,metalness:.35,clearcoat:1,clearcoatRoughness:.05,envMap,envMapIntensity:.9});
 const dark=mat(0x191c20),chrome=mat(0xd5dbe0,{roughness:.2,metalness:.85}),tyre=mat(0x141517,{roughness:.95}),seat=mat(0x4a3428),roofM=k.roofc!=null?mat(k.roofc,{roughness:.3,metalness:.3}):has('roofc')?dark:paint;
 glassM=new THREE.MeshStandardMaterial({color:col(0x86bcd8),roughness:.05,metalness:.5,transparent:true,opacity:.35,side:THREE.DoubleSide});
 const B=(w,ht,d,m,x,yy,z,p)=>box(w,ht,d,m,x,yy,z,p||body),C=(r,len,m,x,yy,z,p)=>mesh(new THREE.CylinderGeometry(r,r,len,10),m,x,yy,z,p||body);
 const prism=(pts,d,m,z)=>{const s=new THREE.Shape();pts.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));
  const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2});g.translate(0,0,-d/2);return mesh(g,m,0,0,z||0,body)};
 B(c.len*.96,.22,1.9,dark,0,y-.45,0);
  if(c.sedan){
  const s=new THREE.Shape(),ax=h-c.r*.95,R=c.r+.12,low=y-.36;
  s.moveTo(-h,y-.2);s.quadraticCurveTo(-h,low,-h+.2,low);s.lineTo(-ax-R,low);s.absarc(-ax,low,R,Math.PI,0,true);s.lineTo(ax-R,low);s.absarc(ax,low,R,Math.PI,0,true);
  s.lineTo(h-.15,low);s.quadraticCurveTo(h+.04,low,h,y);s.quadraticCurveTo(h,y+.27,h-.25,y+.3);s.quadraticCurveTo((h+b)/2,y+.45,b,y+.45);s.lineTo(a-.4,y+.45);s.quadraticCurveTo(-h+.1,y+.44,-h,y+.3);s.lineTo(-h,y-.2);
  const g=new THREE.ExtrudeGeometry(s,{depth:1.9,curveSegments:32,bevelEnabled:true,bevelSize:.07,bevelThickness:.1,bevelSegments:6});g.translate(0,0,-.95);mesh(g,paint,0,0,0,body);
  const q=c.ch;for(const z of[-.95,.95]){const p=B(.14,Math.hypot(.45,q),.1,paint,a-.22,y+.42+q/2,z);p.rotation.z=-Math.atan(.45/q);for(const off of[-.12,.12])B(c.len*.84,.035,.02,mat(0xd5dbe0,{metalness:.9,roughness:.15}),0,y+.12+off,z*1.08)}
 }else prism([[-h,y-.3],[h,y-.3],[h,y+.22],[h-.3,y+.4],[b,y+.44],[b,y-.05],[-h,y-.05]],2.04,paint);
 if(!c.sedan)for(const z of[-.98,.98])B(b-a,.5,.1,paint,(a+b)/2,y+.18,z);
 B(.12,.5,2,paint,a,y+.18,0);
 /* cabin: pillars, glass, seats, wheel */
 const lean=.38;
 for(const z of[-.95,.95]){const f=B(.1,Math.hypot(lean,c.ch),.1,c.open?dark:paint,b-lean/2,y+.42+c.ch/2,z);f.rotation.z=Math.atan(lean/c.ch);for(const x of[a+.05,(a+b)/2])B(.12,c.ch,.1,c.open?dark:paint,x,y+.42+c.ch/2,z);B(b-lean-a,.12,.12,c.open?dark:roofM,(a+b-lean)/2,top,z)}
 B(.04,Math.hypot(lean,c.ch)-.1,1.82,glassM,b-lean/2,y+.42+c.ch/2,0).rotation.z=Math.atan(lean/c.ch);
 if(!c.open){B(b-lean-a+.1,.12,2.02,roofM,(a+b-lean)/2,top+.03,0);for(const z of[-.96,.96])B(b-a-lean-.15,c.ch-.18,.02,glassM,(a+b-lean)/2,y+.42+c.ch/2,z);{const r=B(.03,c.sedan?Math.hypot(.45,c.ch)-.12:c.ch-.2,1.75,glassM,c.sedan?a-.22:a,y+.45+c.ch/2,0);if(c.sedan)r.rotation.z=-Math.atan(.45/c.ch)}}
 for(const z of[-.45,.45]){B(.5,.16,.55,seat,b-1.2,y+.15,z);B(.16,.8,.55,seat,b-1.45,y+.55,z)}
 B(.3,.25,1.85,dark,b-.28,y+.4,0);
 const sw=mesh(new THREE.TorusGeometry(.24,.035,8,18),dark,b-.55,y+.62,-.45,body);sw.rotation.y=Math.PI/2;sw.name='sw';body.sw=sw;
 /* doors with hinges */
 body.doors=[];const dx=Math.min(1.25,(b-a)*.55);
 for(const z of[-1.04,1.04]){const hinge=new THREE.Group();hinge.position.set(b-.1,y+.15,z);body.add(hinge);box(dx,.55,.06,paint,-dx/2,0,0,hinge);box(.22,.06,.04,chrome,-dx+.25,.12,z>0?.05:-.05,hinge);hinge.userData.s=Math.sign(z);body.doors.push(hinge);
  B(.18,.16,.3,dark,b-.05,y+.62,z*1.1)}
 if(c.bed){for(const z of[-.98,.98])B(a+h,.45,.1,paint,(a-h)/2,y+.18,z);B(.1,.45,2.04,paint,-h,y+.18,0);B(a+h,.06,1.9,dark,(a-h)/2,y-.02,0)}
 else if(a>-h+.2&&!c.sedan){B(a+h,.5,2.04,paint,(a-h)/2,y+.18,0)}
 /* bumpers, grille, lamps */
 const bm=has('bumper')?dark:chrome,front=B(has('bumper')?.4:.2,has('bumper')?.42:.26,2.2,bm,h+.12,y-.24,0);front.name='bumper';body.bumper=front;B(.2,.26,2.2,bm,-h-.1,y-.22,0);
 for(let i=0;i<4;i++)B(.06,.04,1,dark,h+.08,y-.02+i*.08,0);
 const lm=new THREE.MeshBasicMaterial({color:0xfff0bd}),tm=new THREE.MeshBasicMaterial({color:0x8a1a12});body.lm=lm;body.tm=tm;
 const amber=new THREE.MeshBasicMaterial({color:0xff9d1a}),white=new THREE.MeshBasicMaterial({color:0xe8eef2}),lens=mat(0xffffff,{roughness:0,metalness:.3,transparent:true,opacity:.3});
 const disc=(r,d,m,x,yy,z)=>{const o=C(r,d,m,x,yy,z);o.rotation.z=Math.PI/2;return o};
 const round=c.sedan||[0,3,4,5,9].includes(P.car);
 for(const z of[-.76,.76]){
  if(round){disc(.21,.08,chrome,h+.07,y+.12,z);disc(.16,.1,lm,h+.09,y+.12,z);disc(.17,.02,lens,h+.15,y+.12,z);
   const ring=mesh(new THREE.TorusGeometry(.19,.025,8,24),chrome,h+.14,y+.12,z,body);ring.rotation.y=Math.PI/2}
  else{B(.06,.28,.46,dark,h+.07,y+.12,z);B(.06,.2,.38,chrome,h+.09,y+.12,z);for(const o of[-.09,.09])disc(.07,.05,lm,h+.12,y+.12,z+o);B(.02,.22,.4,lens,h+.15,y+.12,z);B(.03,.035,.4,white,h+.12,y+.26,z)}
  B(.07,.1,.2,amber,h+.08,y-.1,z*1.22);
  disc(.08,.05,lm,h+.24,y-.24,z*.9);
  B(.06,.46,.24,chrome,-h-.06,y+.12,z*1.16);B(.06,.18,.2,tm,-h-.09,y+.23,z*1.16);B(.06,.1,.2,amber,-h-.09,y+.07,z*1.16);B(.06,.08,.2,white,-h-.09,y-.04,z*1.16);
  if(has('guard'))for(let n=-1;n<2;n++)B(.05,.34,.035,dark,h+.2,y+.12,z+n*.12);
 }
 if(!c.open)B(.06,.08,.5,tm,a-.02,top-.04,0);
 /* mirrors, wipers, handles, plates, exhaust, mud flaps, antenna, fuel cap */
 for(const z of[-1,1]){B(.04,.2,.22,chrome,b-.14,y+.62,z*1.14);B(.05,.05,.22,dark,b-.05,y+.52,z*1.05);
  for(const x of[(a+b)/2+.15,b-.95])B(.2,.05,.04,chrome,x,y+.28,z*1.09);
  B(.05,.42,.36,dark,-h+c.r*.95-c.r-.08,y-.5,z*1.1);
  const wi=B(.025,.5,.025,dark,b-.04,y+.66,z*.38);wi.rotation.set(.95*z,0,Math.atan(lean/c.ch))}
 for(const [x,col2] of[[h+.25,white],[-h-.23,white]]){B(.02,.19,.62,dark,x,y-.24,0);B(.025,.15,.56,col2,x+Math.sign(x)*.005,y-.24,0);B(.03,.15,.08,mat(0x1d4ed8),x+Math.sign(x)*.008,y-.24,-.24)}
 disc(.07,.4,chrome,-h-.1,y-.48,.6);disc(.05,.42,dark,-h-.1,y-.48,.6);
 C(.012,.9,dark,b-.1,y+.9,-1.02);disc(.09,.04,dark,-h+.7,y+.25,1.09).rotation.set(Math.PI/2,0,0);
 if(has('led'))for(let i=-3;i<=3;i++)B(.14,.14,.2,lm,b-lean-.1,top+.18,i*.23);
 if(has('rack')){for(const z of[-.85,.85])B(b-a-.7,.08,.08,dark,(a+b)/2-.2,top+.22,z);for(let x=a+.2;x<b-.6;x+=.5)B(.08,.06,1.75,dark,x,top+.2,0)}
 if(has('tent'))B(1.6,.4,1.6,mat(0x3b5b3a),a+1.1,top+.48,0);
 if(has('box'))B(.8,.35,.6,mat(0xb8321f),c.bed?-h+.7:a+.6,c.bed?y+.2:top+.4,c.bed?.5:.55);
 if(has('tank'))C(.25,.8,mat(0x2a6fa8),c.bed?-h+.7:a+.6,c.bed?y+.25:top+.45,c.bed?-.5:-.6).rotation.x=Math.PI/2;
 if(c.spare||has('spare')){const s=mesh(new THREE.TorusGeometry(.42,.2,8,18),tyre,-h-.3,y+.25,0,body);s.rotation.y=Math.PI/2}
 if(has('snork')){C(.09,c.ch+.3,dark,b+.05,y+.4+c.ch/2,1.1);B(.3,.18,.18,dark,b+.15,top+.1,1.1)}
 if(has('winch')){C(.18,.8,chrome,h+.42,y-.2,0).rotation.x=Math.PI/2;B(.1,.16,.16,mat(0xffd23f),h+.62,y-.3,0)}
 if(has('tow'))B(.4,.1,.14,chrome,-h-.35,y-.3,0);
 if(has('skid'))B(1.1,.08,1.8,chrome,h-.4,y-.6,0).rotation.z=.3;
 for(const z of[-1.1,1.1]){if(has('step'))B(b-a-.3,.08,.3,dark,(a+b)/2,y-.5,z);if(has('stripe'))for(const q of[0,.1])B(c.len*.8,.05,.01,mat(q?0xffd23f:0xffffff),0,y+q,z*.99);if(has('sticker'))mesh(new THREE.ConeGeometry(.3,.4,3),mat(0xffd23f),-h+.7,y+.12,z*.99,body).scale.z=.05}
 if(!c.open&&!c.bed&&!c.sedan)for(const z of[-.82,.82]){B((b-a)*.8,.07,.07,dark,(a+b)/2-.2,top+.2,z);for(const x of[a+.35,b-lean-.35])B(.08,.14,.08,dark,x,top+.12,z)}
 if(!c.sedan){for(const z of[-1.1,1.1])B(Math.max(.8,c.len-c.r*4.1),.09,.28,dark,0,y-.5,z);for(let i=-4;i<=4;i++)B(.07,.34,.05,chrome,h+.09,y+.08,i*.11)}
 for(const z of[-1.06,1.06])for(const x of[(a+b)/2,b-.1])B(.025,.62,.02,dark,x,y+.1,z);
 /* roof snow grows while driving in snow */
 roofSnow=B(Math.max(.5,b-a-lean),.14,1.9,mat(0xf6faff),(a+b-lean)/2,top+.14,0);roofSnow.visible=false;
 /* wheels, fenders, springs */
 const axle=h-c.r*.95,rim=mat(k.rimc??(has('rimG')?0xd9a520:has('rimB')?0x222428:0xc3cad0),{roughness:.25,metalness:.85});
 const tg=new THREE.CylinderGeometry(c.r-.07,c.r-.07,.5,20).rotateX(Math.PI/2),big=has('mud')||has('rockt');body.tyre=tyre;
 for(const x of[-axle,axle])for(const z of[-1.14,1.14]){
  const hub=new THREE.Group();hub.position.set(x,c.r,z);car.add(hub);const wh=new THREE.Group();hub.add(wh);spins.push(wh);
  mesh(tg,tyre,0,0,0,wh);const n=big?11:18;
  for(let i=0;i<n;i++){const q=i/n*6.283,t=box(big?.24:.12,big?.14:.07,.54,has('snow')?mat(0x2b3440):tyre,Math.cos(q)*(c.r-.05),Math.sin(q)*(c.r-.05),0,wh);t.rotation.z=q+Math.PI/2}
  if(has('chain'))for(let i=0;i<10;i++){const q=i/10*6.283,t=box(.05,.05,.62,chrome,Math.cos(q)*(c.r+.04),Math.sin(q)*(c.r+.04),0,wh);t.rotation.y=(i%2?.35:-.35);t.rotation.z=q}
  mesh(new THREE.CylinderGeometry(c.r*.52,c.r*.52,.53,14).rotateX(Math.PI/2),rim,0,0,0,wh);
  for(let i=0;i<3;i++)box(c.r*.9,.09,.57,dark,0,0,0,wh).rotation.z=i*1.047;
  for(const f of[-.26,.26]){mesh(new THREE.TorusGeometry(c.r*.74,.028,6,28),tyre,0,0,f,wh);mesh(new THREE.TorusGeometry(c.r*.52,.035,6,28),rim,0,0,f*1.04,wh);
   for(let i=0;i<6;i++){const q=i*1.047+.5;box(.055,.055,.05,dark,Math.cos(q)*c.r*.24,Math.sin(q)*c.r*.24,f*1.14,wh)}}
  mesh(new THREE.CylinderGeometry(c.r*.13,c.r*.13,.66,12).rotateX(Math.PI/2),chrome,0,0,0,wh);
  const spring=C(.11,.6,mat(0xffd23f),x,c.r+.3,z*.72,car);
  if(!c.sedan)box(c.r*2,has('flare')?.2:.12,has('flare')?.55:.34,dark,x,c.r*2+.1,z*(has('flare')?.98:.92),body);
  wheels.push({hub,x,z,spring,front:x>0});
 }
 const ao=new THREE.Mesh(new THREE.PlaneGeometry(c.len+.6,2.7).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.3,depthWrite:false}));ao.position.y=.1;car.add(ao);
 headL=new THREE.SpotLight(0xfff0c8,0,has('led')?90:55,.55,.6);headL.position.set(h,y+.3,0);headL.target.position.set(h+12,y-1.5,0);body.add(headL,headL.target);car.traverse(o=>o.layers.enable(1));
}
function dirtLook(){const k=cfg(P.car);paint.color.copy(col(k.color)).lerp(col(0x6b4a30),k.dirt*.75).lerp(col(0xe8f0f8),k.snow*.3);
 paint.roughness=.3+k.dirt*.6;paint.clearcoat=1-k.dirt*.8;glassM.opacity=Math.min(.92,[.35,.6,.82][k.tint||0]+k.dirt*.4);glassM.color.copy(col([0x86bcd8,0x3c5260,0x11171c][k.tint||0])).lerp(col(0x6b4a30),k.dirt);
 body.tyre.color.copy(col(0x141517)).lerp(col(S.surf==='snow'?0xbfd0dd:0x5a3a22),S.surf==='mud'||S.surf==='snow'?.7:k.dirt*.4);
 body.lm.color.setHex(k.lampc??(lights?0xffffff:0xfff0bd)).multiplyScalar((lights?1:.85)*(1-k.dirt*.4));body.tm.color.setHex(lights||held.brake?0xff2a18:0x8a1a12);
 roofSnow.visible=k.snow>.05;roofSnow.scale.y=.2+k.snow;
 body.bumper.rotation.x=S.hp<55?.09:0}
/* ================= effects and sound ================= */
let A,eng,eg,noiseG,noiseF,dummy;
function audio(){if(A){A.resume();return}try{A=new(window.AudioContext||window.webkitAudioContext)();eng=A.createOscillator();eng.type='sawtooth';const f=A.createBiquadFilter();f.frequency.value=420;eg=A.createGain();eg.gain.value=0;eng.connect(f);f.connect(eg);eg.connect(A.destination);eng.start();
 const b=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const s=A.createBufferSource();s.buffer=b;s.loop=true;noiseF=A.createBiquadFilter();noiseG=A.createGain();noiseG.gain.value=0;s.connect(noiseF);noiseF.connect(noiseG);noiseG.connect(A.destination);s.start();A.noise=b}catch(e){A=null}}
function tone(f,t,type,v,to){if(!A||!P.set.sound)return;const o=A.createOscillator(),g=A.createGain();o.type=type||'square';o.frequency.value=f;if(to)o.frequency.exponentialRampToValueAtTime(to,A.currentTime+t);g.gain.value=v||.08;g.gain.exponentialRampToValueAtTime(.001,A.currentTime+t);o.connect(g);g.connect(A.destination);o.start();o.stop(A.currentTime+t)}
onHit=()=>tone(90,.25,'triangle',.3,35);
let lastGear=1,chirp=3,thunder=6;
function sounds(dt){if(!A)return;const on=P.set.sound&&mode==='play',c=CARS[P.car],v=Math.abs(S.vf),g=1+Math.min(4,v/4.5|0);
 if(g!==lastGear&&on){tone(120,.08,'square',.05);lastGear=g}
 const dist=view===0?1:view===1?1.3:.7;eg.gain.value=on&&S.fuel>0?(.03+S.thr*.05)*dist:0;eng.frequency.value=c.tone+(v%4.5)*9+g*7+S.thr*20+(S.stuck?35:0);
 const w=WEATHER[weather][7],river=Math.max(0,1-Math.abs(S.x-riverX(S.z))/30),wet=(S.surf==='mud'||S.surf==='snow'||river>.6)&&v>2,skid=(held.brake&&v>6)||Math.abs(S.vr)>3;
 noiseF.type=skid?'highpass':'lowpass';noiseF.frequency.value=skid?2500:w==='rain'||w==='storm'?3000:wet?900:w==='sand'?1200:450;
 noiseG.gain.value=on?Math.min(.12,(w?.04:.008)+(w==='storm'||w==='blizzard'||w==='sand'?.04:0)+river*.05+(wet?.03:0)+(skid?.05:0)+height(S.x,S.z)*.0006):0;
 if(!on)return;
 if((chirp-=dt)<0){chirp=2+Math.random()*4;if(S.x<-80&&!w)tone(2400,.15,'sine',.04,3400)}
 if(weather==='storm'&&(thunder-=dt)<0){thunder=5+Math.random()*9;$('flash').style.opacity=.6;setTimeout(()=>$('flash').style.opacity=0,120);setTimeout(()=>tone(60,1.4,'sawtooth',.25,25),500)}
 if(Math.abs(S.vf)>4&&(S.surf==='rock'||S.surf==='rough')&&Math.random()<dt*5)tone(70+Math.random()*60,.07,'triangle',.12)}
function effects(dt){
 const c=CARS[P.car],k=cfg(P.car),fx=Math.cos(S.yaw),fz=-Math.sin(S.yaw),rx=Math.sin(S.yaw),rz=Math.cos(S.yaw),back=c.len/2-c.r,speed=Math.hypot(S.vx,S.vz),sn=S.surf,spin=S.thr>0||held.brake;
 const inRiver=z0()&&!onBridge(S.x,S.z),puddle=waters.find(w=>Math.abs(w.x-S.x)<w.r+1&&Math.abs(w.z-S.z)<w.r+1),wet=inRiver||puddle;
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
 const c=spec(),fx=Math.cos(S.yaw),fz=-Math.sin(S.yaw),rx=Math.sin(S.yaw),rz=Math.cos(S.yaw),axle=c.len/2-c.r*.95;
 const hs=wheels.map(w=>ground(S.x+fx*w.x+rx*w.z,S.z+fz*w.x+rz*w.z)),bk=(hs[0]+hs[1])/2,fr=(hs[2]+hs[3])/2,lf=(hs[0]+hs[2])/2,rt=(hs[1]+hs[3])/2,mid=(fr+bk)/2;
 car.position.set(S.x,mid-S.bog*.38,S.z);car.rotation.set(Math.atan((lf-rt)/2.28),S.yaw,Math.atan((fr-bk)/(2*axle)));
 const travel=.3+lvl('susp')*.06;
 wheels.forEach((w,i)=>{const plane=mid+(fr-bk)*w.x/(2*axle)+(rt-lf)*w.z/2.28,d=Math.max(-travel,Math.min(travel,hs[i]-plane));w.hub.position.y=c.r+d;w.spring.scale.y=1-d;w.spring.position.y=c.r+.3+d/2;if(w.front)w.hub.rotation.y=-J.x*.5});
 const wheel=S.stuck||(S.thr&&SURF[S.surf][3]>.5)?(held.brake?-14:14*(S.thr?1:0)):S.vf/c.r;
 spins.forEach(w=>w.rotation.z-=wheel*dt);
 const damp=1/(1+lvl('shock')*.4),rough=S.surf==='rock'||S.surf==='rough'?.006:.002,sp=Math.min(12,Math.abs(S.vf));
 body.position.y=Math.sin(S.time*21)*sp*rough*damp+(S.stuck&&(S.thr||held.brake)?Math.random()*.06:0);
 body.rotation.x+=(Math.max(-.09,Math.min(.09,-J.x*S.vf*.006))*damp-body.rotation.x)*Math.min(1,dt*6);
 body.rotation.z+=(((S.thr?.035:0)-(held.brake&&S.vf>1?.05:0))*damp-body.rotation.z)*Math.min(1,dt*5);
 body.sw.rotation.x=J.x*2;
 doorT=Math.max(0,doorT-dt);const open=Math.sin(Math.min(1,doorT/2.4)*Math.PI);body.doors.forEach(d=>d.rotation.y=d.userData.s*open*1.1);
 headL.color.setHex(cfg(P.car).lampc??0xfff0c8);headL.intensity=lights?2.2+lvl('lamp')*.6:0;dirtLook()}
let cam={x:0,y:0,z:0,ok:false};
function cameraStep(dt){
 const p=car.position,c=CARS[P.car];
 if(mode==='menu'){const inside=panel&&['garage','vehicles','custom'].includes(panel);
  if(!drag)mAngle+=dt*(inside?.25:.06);const th=Math.tan(25*Math.PI/180)*camera.aspect,d=Math.max(9,Math.min(15,3.2/(.48*th)));
  camera.position.set(p.x+Math.sin(mAngle)*d,p.y+d*.3,p.z+Math.cos(mAngle)*d);camera.lookAt(p.x,p.y+1.1,p.z);cam.ok=false;return}
 if(!drag&&Math.abs(S.vf)>3){orbit.a*=Math.exp(-dt*1.5);orbit.p*=Math.exp(-dt)}
 const h=S.yaw+orbit.a,fx=Math.cos(h),fz=-Math.sin(h);
 const shake=(S.surf==='rock'||S.surf==='rough')?Math.min(10,Math.abs(S.vf))*.007:0,j=()=>(Math.random()-.5)*shake;
 if(view===2){const v=car.localToWorld(new THREE.Vector3(c.b-1.15,c.r+.35+1,-.45));camera.position.set(v.x+j()*.4,v.y+j()*.4,v.z);camera.lookAt(v.x+fx*10,v.y-1+Math.tan(car.rotation.z)*10-orbit.p*5,v.z+fz*10);return}
 const d=view===1?7:12,x=p.x-fx*d,z=p.z-fz*d,y=Math.max(p.y+(view===1?2.2:5)+orbit.p*6,height(x,z)+1.6),k=cam.ok?1-Math.exp(-5*dt):1;
 if(!cam.ok)cam={x,y,z,ok:true};cam.x+=(x-cam.x)*k;cam.y+=(y-cam.y)*k;cam.z+=(z-cam.z)*k;camera.position.set(cam.x+j(),cam.y+j(),cam.z+j());camera.lookAt(p.x,p.y+1.6,p.z)}
let drops=[];
function sky(dt){
 const w=WEATHER[weather],inside=room.visible;
 if(post){scene.background.copy(col(w[1]));scene.fog.color.copy(col(w[1]))}else{scene.background.setHex(w[1]);scene.fog.color.setHex(w[1])}scene.fog.near=w[2];scene.fog.far=inside?1000:w[3]*(P.set.gfx==='low'?.6:1);
 sun.color.setHex(w[4]);sun.intensity=w[5];hemi.intensity=w[6];
 const low=weather==='sunset'||weather==='dawn';
 const sd=low?[weather==='dawn'?-20:20,11,-28]:[30,30,14];sun.position.set(car.position.x+sd[0],car.position.y+sd[1],car.position.z+sd[2]);sun.target.position.copy(car.position);
 sunGlow.visible=low||weather==='sunny'||weather==='night';sunGlow.position.set(camera.position.x+(low?sd[0]*13:300),low?camera.position.y+100:230,camera.position.z-(low?360:380));sunGlow.material.color.setScalar(post?3:1);sunGlow.scale.setScalar(weather==='night'?35:low?170:110);
 clouds.visible=!inside&&weather!=='night';clouds.position.x=(clouds.position.x+dt*2)%200;
 const kind=w[7],flakes={rain:900,storm:2000,snow:1100,blizzard:2500,sand:1800}[kind]||0,q=precip.geometry.attributes.position,fall=kind==='rain'||kind==='storm'?24:kind==='sand'?1:kind==='blizzard'?5:2,wind=kind==='sand'?26:kind==='blizzard'?15:kind==='storm'?6:0;
 precip.visible=flakes>0&&!inside;precip.material.color.setHex(kind==='sand'?0xe0b473:kind==='rain'||kind==='storm'?0xaac8e8:0xffffff);
 precip.geometry.setDrawRange(0,flakes*(P.set.gfx==='low'?.35:1)|0);precip.position.copy(camera.position);
 for(let i=0;i<flakes;i++){let x=q.getX(i)+wind*dt,y=q.getY(i)-fall*dt;if(y<-6)y+=26;if(x>30)x-=60;q.setXY(i,x,y)}q.needsUpdate=true;
 const g=$('rain').getContext('2d');
 if(mode==='play'&&view===2&&(kind==='rain'||kind==='storm')){if(drops.length<60&&Math.random()<.5)drops.push({x:Math.random()*W,y:Math.random()*H*.6,r:2+Math.random()*5})}else drops.length=0;
 g.clearRect(0,0,W,H);g.fillStyle='rgba(200,225,255,.35)';for(const d of drops){d.y+=dt*(d.r>4?40:6);g.beginPath();g.arc(d.x,d.y,d.r,0,7);g.fill()}drops=drops.filter(d=>d.y<H&&Math.random()>dt*.25)}
/* ================= missions and map ================= */
const dist=(p)=>Math.hypot(S.x-p.x,S.z-p.z);
function reward(m,xp){P.money+=m;P.xp+=xp;save();tone(660,.15);setTimeout(()=>tone(990,.3),140)}
function startMission(id){const m=MISSIONS.find(m=>m.id===id);mission={m,i:0,t:0,hp:0,regions:[]};panel=null;play();note('مأموریت شروع شد: '+m.n,3)}
function target(){if(!mission)return P.mark||null;return mission.m.p[mission.i]||null}
function world(dt){
 CHESTS.forEach((c,i)=>{if(!P.chests.includes(i)&&dist(c)<4){P.chests.push(i);reward(500,50);note('صندوق مخفی! ۵۰۰ سکه',3)}});
 if(dist(GARAGE)<9&&Math.abs(S.vf)<2&&(S.fuel<99||S.hp<99)){S.fuel=S.hp=100;note('گاراژ: بنزین و تعمیر کامل')}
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
 if(P.set.auto&&hr!==S.hr){if(S.hr!==undefined){const list=S.z<-95?['sunny','snow','blizzard','fog','cloudy','night','dawn']:S.x>100?['sunny','sand','sunset','night','dawn']:['sunny','cloudy','rain','storm','fog','sunset','night','dawn'];weather=list[Math.random()*list.length|0];note('هوا: '+WEATHER[weather][0])}S.hr=hr}}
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
 m.innerHTML='<canvas width="600" height="600" aria-label="نقشه؛ برای مقصد لمس کن"></canvas><div><b style="color:var(--gold)">نقشه</b><br>🔵 گاراژ<br>🟢 کمپ<br>🟡 مأموریت<br>🟤 صندوق<br>▲ تو<br><br>برای علامت‌گذاری مقصد روی نقشه بزن.<br><br><button data-a="closemap">بستن</button></div>';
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
 'رنگ رینگ'+dots('rimc',[0xc3cad0,0x222428,0xd9a520,0xd8301f,0x2458b8,0xf2f4f6])+
 'شیشه<div class="row">'+['شفاف','دودی','خیلی دودی'].map((t,i)=>opt('tint',i,t,0)).join('')+'</div>'+
 'رنگ چراغ جلو'+dots('lampc',[0xfff0bd,0xffffff,0x9fd4ff,0xffd23f])+PARTS.map(([g,id,n,pr,d])=>{const own=k.own.includes(id),on=k.parts.includes(id),head=g!==cat?`<h2>${cat=g}</h2>`:'';
 return head+`<div class="item"><span>${n}<br><small>${d}</small></span><span class="row" style="margin:0">${own?'':`<button data-try="${id}">پیش‌نمایش</button>`}<button data-part="${id}" class="${on?'on':''}" ${!own&&P.money<pr?'disabled':''}>${own?(on?'بازکردن':'نصب'):pr+' سکه'}</button></span></div>`}).join('')},
missions(){return '<h2>مأموریت‌ها</h2>'+MISSIONS.map(m=>`<div class="item"><span><b>${m.n}</b> ${'★'.repeat(m.s)}${P.done.includes(m.id)?' ✓':''}<br><small>${m.d}<br>${m.m} سکه · ${m.xp} XP</small></span><button data-mis="${m.id}">شروع</button></div>`).join('')+`<p>صندوق‌های پیدا‌شده: ${P.chests.length} از ${CHESTS.length}${P.best?` · بهترین زمان مسابقه: ${P.best.toFixed(1)} ثانیه`:''}</p>`},
settings(){const s=P.set,o=(k,v,t)=>`<button data-set="${k}:${v}" class="${String(s[k])===String(v)?'on':''}">${t}</button>`;return `<h2>تنظیمات</h2>گرافیک<div class="row">${o('gfx','low','کم')}${o('gfx','medium','متوسط')}${o('gfx','high','زیاد')}${o('gfx','ultra','اولترا')}</div>
 صدا<div class="row">${o('sound',true,'روشن')}${o('sound',false,'خاموش')}</div>آسیب ماشین<div class="row">${o('damage','off','خاموش')}${o('damage','low','کم')}${o('damage','normal','عادی')}</div>
 فرمان<div class="row">${o('ctrl','wheel','فرمان')}${o('ctrl','stick','جوی‌استیک')}</div>
 اندازه دکمه‌ها<div class="row">${o('btn',.85,'کوچک')}${o('btn',1,'عادی')}${o('btn',1.15,'بزرگ')}</div>هوا<div class="row">${o('auto',true,'خودکار')}${Object.entries(WEATHER).map(([k,w])=>`<button data-w="${k}" class="${!s.auto&&weather===k?'on':''}">${w[0]}</button>`).join('')}</div>
 گالری<div id="photos" class="row">${P.photos.map(p=>p.startsWith('data:image/jpeg')?`<img alt="عکس ثبت‌شده" src="${p}">`:'').join('')||'هنوز عکسی نیست.'}</div>`},
help(){return '<h2>راهنما</h2>فرمان را بچرخان (یا در تنظیمات جوی‌استیک را انتخاب کن). برای چرخاندن دوربین انگشتت را روی تصویر بکش.<br>پدال بلند: گاز · پدال پهن: ترمز · اهرم: دستی (دریفت).<br>دکمه‌های بالا به ترتیب: چهارچرخ، دنده، بوق، چراغ، درها، دوربین، عکس، وینچ، نقشه، منو.<br>گاراژ (خانه‌ی سقف‌زرد) و کمپ‌ها بنزین می‌دهند.<br>در گل و برف گاز را ممتد نگه ندار. اگر گیر کردی گاز و عقب را نوبتی بزن.<br>ستون نور زرد هدف مأموریت است.'},
credits(){return '<h2>سازندگان</h2><b>سید مهدی موسوی</b><br>اینستاگرام: <bdi style="user-select:text;-webkit-user-select:text">mahdi1388.taji</bdi><br>کمک در ساخت: Claude'}};
function ui(){const playing=mode==='play';
 $('menu').style.display=playing||panel?'none':'';$('pad').hidden=!playing;
 const p=$('panel');p.hidden=playing||!panel;if(!p.hidden){const y=p.scrollTop,same=p.dataset.p===panel;p.innerHTML='<button data-a="close" style="float:left">✕</button>'+PANELS[panel]();p.dataset.p=panel;p.scrollTop=same?y:0}
 $('wallet').textContent=`نسخه ۲ · ${P.money} سکه · سطح ${1+(P.xp/300|0)} · ${CARS[P.car].n}`;
 const inside=!playing&&['garage','vehicles','custom'].includes(panel);room.visible=inside;
 for(const [a,on] of[['four',four],['gear',gear>0],['lamp',lights]])$('tools').querySelector(`[data-a="${a}"]`).classList.toggle('on',on);
 const b=P.set.btn;$('drive').style.zoom=$('pedals').style.zoom=$('wheel').style.zoom=b;$('wheel').hidden=P.set.ctrl==='stick';$('drive').hidden=P.set.ctrl!=='stick';
 if(camera)camera.setViewOffset(W,H,playing?0:W*(panel?.24:-.2),0,W,H)}
function release(){for(const k in held)press(k,false);for(const s of sticks)s.reset();drag=null;turn=null;wheelDeg=0;setWheel(0)}
function play(){audio();endPreview();mode='play';panel=null;cam.ok=false;room.visible=false;$('map').hidden=true;ui()}
function toMenu(){release();mode='menu';panel=null;$('map').hidden=true;save();ui()}
function endPreview(){if(preview){const k=cfg(P.car);k.parts=k.parts.filter(x=>x!==preview);preview=null;buildCar()}if(viewCar!==null){P.car=viewCar;viewCar=null;buildCar()}}
const TYRES=['mud','snow','rockt'];
function installPart(id){const k=cfg(P.car);if(TYRES.includes(id))k.parts=k.parts.filter(x=>!TYRES.includes(x));k.parts.push(id)}
const ACT={play,close(){endPreview();panel=null},map:openMap,closemap(){$('map').hidden=true},menu:toMenu,
 four(){four=!four;note(four?'چهارچرخ روشن':'چهارچرخ خاموش')},gear(){gear=(gear+1)%3;note(['دنده خودکار','دنده سنگین (۱)','دنده ۲'][gear]);tone(120,.09)},
 horn(){tone(392,.5,'square',.12);tone(494,.5,'square',.1)},lamp(){lights=!lights},door(){if(mode==='play'&&Math.abs(S.vf)>1)note('اول توقف کن');else{doorT=2.4;tone(200,.1,'triangle')}},
 view(){view=(view+1)%3;cam.ok=false;orbit.a=orbit.p=0;note(['پشت ماشین','نمای سینمایی','داخل کابین'][view])},photo(){wantShot=true},
 winch(){if(!has('winch'))S.hp=Math.max(15,S.hp-8);S.fuel=Math.max(0,S.fuel-2);if(S.fuel<10)S.fuel=10;S.bog=0;S.stuck=false;S.vx=S.vz=0;const u=height(S.x+2,S.z)-height(S.x-2,S.z),w=height(S.x,S.z+2)-height(S.x,S.z-2),l=Math.hypot(u,w)||1;S.x-=u/l*3;S.z-=w/l*3;note(has('winch')?'وینچ تو را بیرون کشید':'بدون وینچ: کمی آسیب دیدی')},
 wash(){cfg(P.car).dirt=cfg(P.car).snow=0;tone(900,.4,'sine',.06,300)},fix(){S.hp=S.fuel=100}};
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
 else if(d.w){weather=d.w;P.set.auto=false}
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
 rtMain=renderer.capabilities.isWebGL2?new THREE.WebGLMultisampleRenderTarget(4,4,o):new THREE.WebGLRenderTarget(4,4,o);rtRefl=new THREE.WebGLRenderTarget(4,4,o);U.uRefl.value=rtRefl.texture;
 sunV=new THREE.Vector3();carV=new THREE.Vector3();quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);quadScene=new THREE.Scene();
 quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:rtMain.texture},sun:{value:new THREE.Vector2()},car:{value:new THREE.Vector2()},rays:{value:0},blur:{value:0},asp:{value:2}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 vUv;uniform sampler2D t;uniform vec2 sun,car;uniform float rays,blur,asp;
void main(){vec2 d=vUv-vec2(.5,.55);float keep=smoothstep(.16,.5,length((vUv-car)*vec2(asp*.55,1.)));vec3 c=vec3(0.);
for(int i=0;i<8;i++)c+=texture2D(t,vUv-d*blur*keep*float(i)/7.).rgb;c/=8.;
if(rays>0.){vec2 st=(sun-vUv)/24.,p=vUv;float w=1.;vec3 r=vec3(0.);for(int i=0;i<24;i++){p+=st;vec3 s=texture2D(t,clamp(p,0.,1.)).rgb;r+=max(s-.8,0.)*w;w*=.93;}c+=r*rays*.06;}
c*=1.05;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`}));quadScene.add(quad)}
function setPost(on){if(on===post)return;post=on;renderer.toneMapping=on?THREE.NoToneMapping:THREE.ACESFilmicToneMapping;renderer.outputEncoding=on?THREE.LinearEncoding:THREE.sRGBEncoding;
 scene.traverse(o=>{if(o.material)o.material.needsUpdate=true})}
function draw(){
 const w=WEATHER[weather][7],goal=w==='storm'?1:w==='rain'?.8:w?.3:.15;U.uWet.value+=(goal-U.uWet.value)*.02;U.uTime.value=performance.now()/1000%1000;
 if(post)U.uMist.value.copy(scene.fog.color);else U.uMist.value.setHex(WEATHER[weather][1]);
 U.uOn.value=0;
 if(post&&!room.visible){
  const bg=scene.background,y=car.position.y+.03;scene.background=null;renderer.setClearColor(0x000000,0);camera.layers.set(1);renderer.shadowMap.autoUpdate=false;
  rig.scale.y=-1;rig.position.y=2*y;renderer.setRenderTarget(rtRefl);renderer.clear();renderer.render(scene,camera);
  rig.scale.y=1;rig.position.y=0;camera.layers.set(0);scene.background=bg;renderer.setClearColor(0x000000,1);renderer.shadowMap.autoUpdate=true;U.uOn.value=1}
 if(!post){renderer.setRenderTarget(null);renderer.render(scene,camera);return}
 renderer.setRenderTarget(rtMain);renderer.render(scene,camera);
 const u=quad.material.uniforms;sunV.copy(sunGlow.position).project(camera);carV.copy(car.position);carV.y+=1;carV.project(camera);
 u.sun.value.set(sunV.x*.5+.5,sunV.y*.5+.5);u.car.value.set(carV.x*.5+.5,carV.y*.5+.5);
 u.rays.value=!room.visible&&sunGlow.visible&&sunV.z<1&&Math.abs(sunV.x)<1.6&&weather!=='night'?1:0;
 u.blur.value=mode==='play'&&view!==2?Math.min(.055,Math.max(0,Math.abs(S.vf)-5)*.0045):0;u.asp.value=W/H;
 renderer.setRenderTarget(null);renderer.render(quadScene,quadCam)}
function resize(){const vw=innerWidth,vh=document.body.clientHeight||innerHeight;rot=vh>vw;W=rot?vh:vw;H=rot?vw:vh;
 const s=$('stage').style;s.width=W+'px';s.height=H+'px';s.transform=rot?`translateX(${vw}px) rotate(90deg)`:'none';
 $('rain').width=W;$('rain').height=H;
 const g=P.set.gfx;renderer.setPixelRatio(Math.min(devicePixelRatio,g==='low'?.75:g==='medium'?1.25:g==='high'?1.6:2));renderer.setSize(W,H,false);camera.aspect=W/H;
 setPost(g!=='low'&&renderer.capabilities.isWebGL2);const pr=renderer.getPixelRatio(),bw=Math.floor(W*pr),bh=Math.floor(H*pr);rtMain.setSize(bw,bh);rtRefl.setSize(bw,bh);U.uRes.value.set(bw,bh);
 sun.castShadow=g!=='low';const ms=g==='ultra'?2048:1024;if(sun.shadow.mapSize.x!==ms){sun.shadow.mapSize.set(ms,ms);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 camera.updateProjectionMatrix();ui()}
function start(){
 renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color(0x8fb8e8);scene.fog=new THREE.Fog(0x8fb8e8,90,420);camera=new THREE.PerspectiveCamera(55,2,.25,1500);
 hemi=new THREE.HemisphereLight(col(0xbcd6ff),col(0x5a4030),1.1);sun=new THREE.DirectionalLight(0xffffff,2);sun.shadow.bias=-.001;Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,far:130});scene.add(hemi,sun,sun.target);
 const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff6dd');gr.addColorStop(.25,'rgba(255,220,160,.8)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
 sunGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),fog:false,depthWrite:false,transparent:true}));scene.add(sunGlow);
 envMap=skyEnv();U.uRes.value=new THREE.Vector2(1,1);U.uMist.value=new THREE.Color();initPost();rig=new THREE.Group();scene.add(rig);hemi.layers.enable(1);sun.layers.enable(1);
 buildWorld();buildCar();mapBase=baseMap();addEventListener('resize',resize);resize();
 let last=performance.now(),tick=0,frames=0;
 requestAnimationFrame(function loop(t){requestAnimationFrame(loop);const dt=Math.max(0,Math.min((t-last)/1000,.05));last=t;tick+=dt;
  if(mode==='play'&&$('map').hidden&&!document.hidden){step(dt);world(dt);effects(dt)}
  pose(dt);uCar.value.copy(car.position);
  if(room.visible){car.position.set(0,-200,0);car.rotation.set(0,0,0);for(const w of wheels){w.hub.position.y=spec().r;w.hub.rotation.y=0}}
  cameraStep(dt);sky(dt);sounds(dt);
  const tg=mode==='play'&&target();markers.forEach((m,i)=>{if(i===0&&tg)m.position.set(tg.x,height(tg.x,tg.z)+15,tg.z);else m.position.y=-500});
  chestM.forEach((m,i)=>{m.visible=!P.chests.includes(i);m.rotation.y+=dt});fire.forEach(f=>f.scale.y=.8+Math.random()*.5);
  if(waters.fall)waters.fall.offset.y=(waters.fall.offset.y+dt*1.6)%1;
  const reach=P.set.gfx==='low'?110:P.set.gfx==='medium'?170:P.set.gfx==='high'?250:420;
  for(const v of veg)v.m.visible=Math.hypot(v.x-camera.position.x,v.z-camera.position.z)<reach+40;
  draw();
  if(++frames===5&&[...(renderer.info.programs||[])].some(p=>p.diagnostics&&!p.diagnostics.runnable)){scene.traverse(o=>{const m=o.material;if(m&&m.onBeforeCompile&&m.isMeshStandardMaterial){m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'plain';m.needsUpdate=true}})}
  if(wantShot){wantShot=false;shot()}
  if(mode==='play'&&tick>.1){tick=0;$('g-fuel').style.width=S.fuel+'%';$('g-hp').style.width=S.hp+'%';$('g-bog').style.width=S.bog*100+'%';
   const dir=['شرق','شمال شرق','شمال','شمال غرب','غرب','جنوب غرب','جنوب','جنوب شرق'][((Math.round(S.yaw/(Math.PI/4))%8)+8)%8];
   $('speed').textContent=`${Math.round(Math.hypot(S.vx,S.vz)*3.6)} کیلومتر · ${dir}`;
   const tgt=target();$('info').textContent=S.noteT>0?S.note:`${SURF[S.surf][0]}${Math.abs(S.vr)>2.5?' · دریفت':''}${mission?' · '+mission.m.n:''}${tgt?` · ${Math.round(dist(tgt))} متر`:''}${mission&&mission.m.time?` · ${Math.ceil(mission.m.time-mission.t)} ثانیه`:''}`;
   drawMap($('mini'),true)}
 })}
try{start()}catch(e){console.error(e);$('wallet').textContent='نمایش سه‌بعدی روی این دستگاه باز نشد.';if(window.__test)throw e}
