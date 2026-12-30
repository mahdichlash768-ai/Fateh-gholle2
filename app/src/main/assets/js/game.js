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
const MPCAMP={x:42,z:102},GARAGE={x:0,z:80},SUMMIT={x:0,z:-205},CAMPS=[{x:-45,z:-20},{x:55,z:-95},{x:-170,z:110}];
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
if(!P.mapv){P.seen=P.seen.map(i=>(i%12+3)+18*((i/12|0)+3));P.mapv=2}
P.found=P.found||[];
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
/* ================= the wider world: roads, pits, lakes and new places (old coordinates are unchanged) ================= */
const HALF=450,EDGE=440;
const ramp=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)};
const LAKE2={x:-290,z:320,r:62},ICE2={x:305,z:-335,r:46},MINE={x:350,z:-40},PIT={x:378,z:-62,r:34},RAVINE={z:250,x0:150,x1:330};
const ISLES=[[-305,305,9],[-262,345,7],[-290,350,5]];
/* [surface, half width, [x, z, height or none to follow the land], options] */
const PATHS=[
 ['dirt',5,[[100,45],[160,58],[215,38],[262,0],[300,-14],[335,-30]]],
 ['dirt',4.5,[[335,-30],[352,-12],[376,-20],[398,-44],[402,-66],[386,-84],[366,-74],[362,-58],[378,-58]],{pit:1}],
 ['rough',5,[[335,-30],[352,-100],[392,-140],[364,-185],[398,-232],[372,-280],[335,-305]],{walls:1}],
 ['snow',5,[[335,-305],[288,-280],[235,-300],[190,-345],[150,-372]]],
 ['asphalt',5,[[150,-372,5],[78,-356,8],[0,-336,14],[-92,-342,20],[-168,-362,27],[-150,-412,34],[-86,-424,41],[-40,-414,47],[-62,-392,54],[-90,-388,56]]],
 ['rough',4,[[150,-372],[112,-408,9],[40,-418,24],[-40,-414,47]]],
 ['dirt',5,[[-100,45],[-165,62],[-235,48],[-300,52],[-352,36],[-398,44]]],
 ['mud',3.8,[[-352,36],[-372,8],[-398,-2],[-404,-22]]],
 ['dirt',4,[[-300,52],[-318,-30],[-300,-118],[-262,-196],[-236,-286,4],[-168,-362,27]]],
 ['mud',6,[[0,98],[6,150],[18,205],[-8,255],[-20,305],[-70,340],[-130,352],[-205,372]]],
 ['dirt',3.6,[[6,150],[55,185],[62,262],[25,318],[-20,305]]],
 ['dirt',4.5,[[-205,372],[-228,330],[-222,285],[-250,232],[-320,200],[-352,120],[-352,36]]],
 ['rough',3.8,[[106,110],[108,190],[98,258],[58,262],[62,262]]],
 ['rough',3.8,[[108,190],[118,300],[98,355],[55,362],[25,318]]],
 ['sand',5,[[215,38],[240,110],[268,165],[322,188],[388,206],[400,292],[330,352],[220,380],[125,398],[98,355]]],
 /* links, so no region is cut off from its neighbour */
 ['dirt',4.5,[[288,-280],[210,-262],[160,-195],[140,-110],[128,-24],[123,50]]],
 ['dirt',4.5,[[-100,45],[-118,-40],[-188,-68],[-248,-78],[-300,-118]]],
 ['dirt',4.5,[[335,-30],[320,-12],[319,45],[312,122],[268,165]]],
 ['dirt',4,[[268,165],[222,205],[220,236],[220,250,9],[220,265],[232,300],[330,352]],{bridge:1}],
];
/* the mountain roads start at whatever height the land has there */
const SEGS={};
PATHS.forEach(P0=>{const [,w,pts,o]=P0;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],seg={a,b,w,s:P0[0],o:o||{}},m=34;
 for(let gx=Math.floor((Math.min(a[0],b[0])-m)/32);gx<=Math.floor((Math.max(a[0],b[0])+m)/32);gx++)for(let gz=Math.floor((Math.min(a[1],b[1])-m)/32);gz<=Math.floor((Math.max(a[1],b[1])+m)/32);gz++)(SEGS[gx+','+gz]||(SEGS[gx+','+gz]=[])).push(seg)}});
/* nearest stretch of road: distance, how far along it, and the stretch itself */
const _hit={d:1e9,t:0,g:null};
function nearPath(x,z){_hit.d=1e9;_hit.g=null;const list=SEGS[Math.floor(x/32)+','+Math.floor(z/32)];if(!list)return _hit;
 for(const g of list){const ax=g.a[0],az=g.a[1],dx=g.b[0]-ax,dz=g.b[1]-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz))),d=Math.hypot(x-ax-dx*t,z-az-dz*t);if(d<_hit.d){_hit.d=d;_hit.t=t;_hit.g=g}}
 return _hit}
/* big shapes of the new country */
const HILLS=[[-90,-388,56,34],[-60,-436,44,40],[-215,-405,46,38],[52,-432,40,34],[215,-425,34,34],[-355,-300,48,55],[-415,-200,30,40],[428,-150,30,34],[430,-240,26,30],[420,-390,38,48],[250,-420,30,32],
 [-430,-90,28,40],[-425,110,30,42],[-300,-20,9,26],[-432,330,34,34],[-395,400,26,38],[-190,430,20,34],[420,130,16,30],[150,430,14,30],[-40,410,8,26]];
function wider(x,z,h){
 const far=Math.max(ramp(225,285,Math.abs(x)),ramp(225,285,Math.abs(z)),ramp(-240,-300,z));
 for(const q of HILLS){const d=((x-q[0])**2+(z-q[1])**2)/(q[3]*q[3]);if(d<6)h+=q[2]*Math.exp(-d)*(.75+.25*far)}
 if(far){h+=far*(2.2*Math.sin(x*.021+1)*Math.sin(z*.017)+.8*Math.sin(x*.07)*Math.sin(z*.063+2));
  /* dunes with sharp crests in the south-east */
  const dune=ramp(150,230,x)*ramp(70,140,z);if(dune){const c=1-Math.abs(Math.sin(x*.052+Math.sin(z*.031)*1.6));h+=dune*far*4.2*c*c*c}
  /* the rim of the world rises */
  h+=26*Math.pow(ramp(415,450,Math.max(Math.abs(x),Math.abs(z))),2)}
 /* flats: lake ice, mine yard, open pit, camps */
 const flat=(cx,cz,r0,r1,y)=>{const d=Math.hypot(x-cx,z-cz);if(d<r1)h+=(y-h)*ramp(r1,r0,d)};
 flat(ICE2.x,ICE2.z,ICE2.r,ICE2.r+16,1);flat(MINE.x,MINE.z,42,66,2);flat(PIT.x,PIT.z,PIT.r-12,PIT.r+4,-9);
 flat(-236,-288,12,24,4);flat(-83,-401,5,9,56);flat(-97,-401,3,7,53);flat(-404,-24,10,20,1);flat(42,102,23,36,-.33);flat(-56,-400,11,18,54);
 /* the great lake, with islands */
 const ld=Math.hypot(x-LAKE2.x,z-LAKE2.z);if(ld<LAKE2.r+26){h+=(.9-h)*ramp(LAKE2.r+26,LAKE2.r+6,ld);h-=4*ramp(LAKE2.r+4,LAKE2.r-14,ld);for(const [ix,iz,r] of ISLES){const d=Math.hypot(x-ix,z-iz);if(d<r*1.6)h+=4.8*ramp(r*1.6,r*.5,d)}}
 /* the ravine under the broken bridge */
 if(x>RAVINE.x0-20&&x<RAVINE.x1+20){const d=Math.abs(z-RAVINE.z-6*Math.sin((x-220)*.04));if(d<16)h-=11*ramp(14,5,d)*ramp(RAVINE.x0-10,RAVINE.x0+20,x)*ramp(RAVINE.x1+10,RAVINE.x1-20,x)}
 return h}
/* roads are cut into the land: they keep an even grade, and canyons get walls */
function carve(x,z,h){
 if(x<-280){const d=Math.abs(z-90-18*Math.sin(x*.03));if(d<7)h-=1.3*ramp(7,1.5,d)*ramp(-280,-300,x)}
 const n=nearPath(x,z),g=n.g;if(!g)return h;
 if(g.s==='mud'&&n.d<g.w)h-=.24*Math.exp(-(((n.d-1.15)/.42)**2))+.2*Math.max(0,Math.sin(x*.9+z*.35)*Math.sin(z*.8-x*.3))*ramp(g.w,g.w-1.5,n.d);const ha=g.a[2],hb=g.b[2];
 if(g.o.walls){h+=13*ramp(62,92,Math.hypot(x-MINE.x,z-MINE.z))*ramp(g.w+2,g.w+9,n.d)*ramp(34,18,n.d)*(.8+.2*Math.sin(x*.19)*Math.sin(z*.23))}
 if(g.o.pit&&n.d<g.w+7){const k=(PATHS[1][2].indexOf(g.a)+n.t)/(PATHS[1][2].length-1),y=2-11*ramp(.08,.95,k);h+=(y-h)*ramp(g.w+7,g.w,n.d)}
 if(g.o.bridge)return h;
 if(ha!=null&&hb!=null){if(n.d<g.w+13)h+=(ha+(hb-ha)*n.t-h)*ramp(g.w+13,g.w+1,n.d)}
 else if(n.d<g.w+5&&!g.o.pit){const dx=g.b[0]-g.a[0],dz=g.b[1]-g.a[1],l=Math.hypot(dx,dz)||1,px=g.a[0]+dx*n.t,pz=g.a[1]+dz*n.t,y=(raw(px,pz)+raw(px+dx/l*4,pz+dz/l*4)+raw(px-dx/l*4,pz-dz/l*4))/3;h+=(y+(g.o.walls?0:0)-h)*ramp(g.w+5,g.w-1,n.d)*.85}
 return h}
/* wooden decks you drive on: not part of the land */
const DECKS=[];
for(const [x,z0,z1,y0,y1,r0,r1] of[[220,236,248.4,0,1.2,236,236],[220,251.8,264,.95,-1,236,236],[-352,99,114,0,0,99,114]])DECKS.push({x,z0,z1,w:3.4,y0,y1,r0,r1});
function deckAt(x,z){for(const d of DECKS)if(z>=d.z0&&z<=d.z1&&Math.abs(x-d.x)<d.w){if(d.a==null){d.a=height(d.x,d.r0)+.1;d.b=height(d.x,d.r1)+.1}
  const k=(z-d.z0)/(d.z1-d.z0);return d.a+(d.b-d.a)*k+d.y0+(d.y1-d.y0)*k}return null}
/* places worth finding */
const PLACES=[
 {id:'eagle',n:'قله‌ی عقاب',x:-72,z:-394,r:30,land:1},{id:'bridge',n:'پل شکسته',x:220,z:228,r:22,land:1},{id:'fall',n:'آبشار پنهان',x:-404,z:-22,r:24,land:1},{id:'oldcamp',n:'کمپ متروکه',x:-236,z:-288,r:26,land:1},
 {id:'mud',n:'مسیر گل عمیق',x:-8,z:255,r:30,land:1},{id:'arch',n:'طاق سنگی',x:355,z:197,r:26,land:1},{id:'canyon',n:'جاده‌ی دره',x:370,z:-185,r:45,land:1},{id:'riverside',n:'مسیر کنار رود',x:108,z:230,r:40,land:1},
 {id:'pit',n:'گودال معدن',x:378,z:-62,r:26,land:1},{id:'tunnel',n:'تونل کوه',x:-46,z:-339,r:24,land:1},
 {id:'mine',n:'معدن متروکه',x:345,z:-35,r:75},{id:'valley',n:'دره‌ی جنگل بزرگ',x:-365,z:45,r:85},{id:'dunes',n:'تپه‌های شنی',x:320,z:220,r:110},{id:'frozen',n:'سرزمین یخ',x:300,z:-320,r:100},{id:'biglake',n:'دریاچه‌ی بزرگ',x:-285,z:315,r:105},{id:'range',n:'رشته‌کوه بزرگ',x:-60,z:-370,r:140}];
/* surface of the new places, or nothing to fall back on the old rules */
function surfWide(x,z){
 if(Math.hypot(x-ICE2.x,z-ICE2.z)<ICE2.r)return'ice';
 const n=nearPath(x,z);if(n.g&&n.d<n.g.w){const s=n.g.s;return s==='mud'&&Math.hypot(x-LAKE2.x,z-LAKE2.z)<LAKE2.r?'mud':s}
 if(Math.hypot(x-LAKE2.x,z-LAKE2.z)<LAKE2.r+7)return Math.hypot(x-LAKE2.x,z-LAKE2.z)<LAKE2.r?'mud':'dirt';
 if(Math.hypot(x-MINE.x,z-MINE.z)<62)return Math.sin(x*.13)*Math.sin(z*.11)>.3?'rough':'dirt';
 if(z<-255&&x<80&&x>-260)return Math.sin(x*.07+1)*Math.sin(z*.08)>.15?'rock':height(x,z)>24?'snow':'rough';
 if(x<-300&&z>-110&&z<210)return Math.sin(x*.08)*Math.sin(z*.09+1)>.35?'mud':'grass';
 return null}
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
const raw=(x,z)=>wider(x,z,base(x,z));
{const y=raw(150,-372);PATHS[4][2][0][2]=y;PATHS[5][2][0][2]=y}
function height(x,z){
 let h=raw(x,z);const d=Math.abs(x-riverX(z));
for(const b of BRIDGES){const e=Math.abs(x-riverX(b.z));if(Math.abs(z-b.z)<6&&e>=12&&e<20){const deck=raw(riverX(b.z)-12,b.z)*.5+raw(riverX(b.z)+12,b.z)*.5+.25,k=ramp(20,12,e)*ramp(6,4,Math.abs(z-b.z));return carve(x,z,h)*(1-k)+deck*k}}
 if(z>-70&&d<11){if(onBridge(x,z))return raw(riverX(z)-12,z)*.5+raw(riverX(z)+12,z)*.5+.25;h-=2.2*Math.pow(1-d/11,1)*Math.min(1,(z+70)/20)*(1-.8*Math.max(ramp(9,3,Math.abs(z-262)),ramp(9,3,Math.abs(z-358))))}
 return carve(x,z,h);
}
const roadDist=(x,z)=>Math.min(Math.abs(x)+(z<20||z>100?99:0),Math.hypot(Math.max(0,Math.abs(x)-100),z-45));
const trailX=z=>16*Math.sin(z*.035);
function surf(x,z){
 if(onBridge(x,z)&&z>-70)return'rough';
 if(Math.hypot(x-120,z+170)<30)return'ice';
 if(roadDist(x,z)<5)return'asphalt';
 {const w=surfWide(x,z);if(w)return w}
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
const keepClear=(x,z)=>Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+3||roadDist(x,z)<8||(z<-20&&z>-215&&Math.abs(x-trailX(z))<8)||Math.hypot(x-GARAGE.x,z-GARAGE.z)<22||Math.hypot(x-MPCAMP.x,z-MPCAMP.z)<23||Math.abs(x-riverX(z))<13&&z>-70||MISSIONS.some(m=>m.p.some(p=>Math.hypot(x-p.x,z-p.z)<9))||CHESTS.concat(CAMPS).some(p=>Math.hypot(x-p.x,z-p.z)<7);
for(let i=0;i<5200;i++){
 const x=rnd()*580-290,z=rnd()*580-290,s=surf(x,z),k=rnd();if(keepClear(x,z)||s==='ice')continue;
 const rocky=s==='rock'||s==='rough';
 if(rocky&&k<.5){const o={x,z,r:.5+rnd()*rnd()*3};ROCKS.push(o),o.rock=1;put(SOLID,o)}
 else if(x<-80&&z>-60){const o={x,z,r:.5,type:k<.8?'leaf':'log',k:.6+rnd()};if(k<.65){TREES.push(o);put(SOLID,o)}else BUSHES.push(o)}
 else if(z<-95){if(k<.22){const o={x,z,r:.5,type:'pine',k:.7+rnd()};TREES.push(o);put(SOLID,o)}else if(k<.27){const o={x,z,r:.7+rnd()*1.4};ROCKS.push(o),o.rock=1;put(SOLID,o)}}
 else if(desertW(x,z)>.5){if(k<.05){const o={x,z,r:1+rnd()*2,sand:1};ROCKS.push(o),o.rock=1;put(SOLID,o)}}
 else if(k<.07){const o={x,z,r:.5,type:'leaf',k:.6+rnd()*.7};TREES.push(o);put(SOLID,o)}else if(k<.35)BUSHES.push({x,z,k:.5+rnd()});else if(k<.38){const o={x,z,r:.6+rnd()};ROCKS.push(o),o.rock=1;put(SOLID,o)}
}
for(let i=0;i<34;i++){const a=i*1.7;const o={x:200+Math.cos(a)*(14+i%5*3),z:90+Math.sin(a)*(14+i%4*3),r:.4,type:'palm',k:.8+rnd()*.5};if(!keepClear(o.x,o.z)){TREES.push(o);put(SOLID,o)}}
for(let i=0;i<6000;i++){const x=rnd()*500-300,z=rnd()*420-300,s=surf(x,z);if(s!=='rock'&&s!=='rough'&&s!=='dirt'&&s!=='snow'&&s!=='mud')continue;if(s==='snow'&&rnd()<.6)continue;const o={x,z,r:.18+rnd()*rnd()*.4};PEBS.push(o);put(PEB,o)}
function ground(x,z){const dh=deckAt(x,z);if(dh!=null&&(!S||S.cy==null||S.cy>dh-1))return dh;let p=0;near(PEB,x,z,o=>{const d=((x-o.x)**2+(z-o.z)**2)/(o.r*o.r*2.4);if(d<1)p=Math.max(p,o.r*.7*(1-d))});let q=0;near(SOLID,x,z,o=>{const b=bumpOf(o);if(b){const R=o.r*(o.rock?1.15:2),d=((x-o.x)**2+(z-o.z)**2)/(R*R);if(d<1)q=Math.max(q,b*Math.min(1,(1-d)*1.5))}});
 return height(x,z)+Math.max(p,q)}
/* ================= suspension and body: a real rigid body in height, pitch and roll =================
   The horizontal motion stays in step(); here gravity, four spring-damper wheels and the hard points of
   the body decide how the car sits, leans, dives, leaves the ground, lands and tips over. */
const GRAV=14,PHX=1/120;
let RIG=null,rigKey='';
function rigOf(){const key=P.car+':'+(cfg(P.car).tsize??1)+':'+lvl('susp')+':'+lvl('shock');if(RIG&&rigKey===key)return RIG;
 const D=dims(),c=D.c,h=D.h,heavy=Math.max(0,Math.min(1,(c.len-3.6)/1.9));
 const cg=.5+D.r*.4+c.ch*.3+(has('rack')||has('tent')?.08:0),droop=.19+lvl('susp')*.03+(c.sedan?-.04:0)+(P.car===5?.05:0),bump=.24+lvl('susp')*.035;
 const k=GRAV/(4*droop),zeta=.34+lvl('shock')*.07+(c.sedan?.05:0)-heavy*.04,d=zeta*2*Math.sqrt(GRAV/droop)/4;
 const low=D.low-cg,top=D.top+.12-cg,pts=[];
 /* belly and bumper corners, then roof corners: these carry the car when the wheels do not */
 for(const x of[-h*.92,0,h*.92])for(const z of[-.8,.8])pts.push([x,low+(x?.14:0),z,0]);
 for(const x of[c.a+.1,c.b-c.lean-.1])for(const z of[-.9,.9])pts.push([x,top,z,1]);
 for(const x of[-h,h])for(const z of[-.96,.96])pts.push([x,D.y+.4-cg,z,1]);
 rigKey=key;RIG={D,cg,droop,bump,k,d,ax:D.ax,tr:1.04,r:D.r,pts,
  Ix:.82+heavy*.25,Iz:(c.len*c.len+2.6)/11.5,climb:D.r*1.2+lvl('susp')*.05+(P.car===5?.1:0),fwd:c.n==='سنجاب'};
 return RIG}
/* where a point of the car (measured from the centre of gravity) ends up, relative to it */
const _p=[0,0,0];
function spin3(x,y,z,cr,sr,cp,sp,cy,sy){const y1=y*cr-z*sr,z1=y*sr+z*cr,x2=x*cp-y1*sp,y2=x*sp+y1*cp;_p[0]=x2*cy+z1*sy;_p[1]=y2;_p[2]=-x2*sy+z1*cy;return[x2,y2,z1]}
function settle(){const R=rigOf(),cy=Math.cos(S.yaw),sy=Math.sin(S.yaw),g=(x,z)=>ground(S.x+x*cy+z*sy,S.z-x*sy+z*cy);
 const bk=(g(-R.ax,-R.tr)+g(-R.ax,R.tr))/2,fr=(g(R.ax,-R.tr)+g(R.ax,R.tr))/2,lf=(g(-R.ax,-R.tr)+g(R.ax,-R.tr))/2,rt=(g(-R.ax,R.tr)+g(R.ax,R.tr))/2;
 S.pitch=Math.atan((fr-bk)/(2*R.ax));S.roll=Math.atan((lf-rt)/(2*R.tr));S.cy=(fr+bk)/2+R.cg;S.vy=S.wp=S.wr=0;
 S.comp=[R.droop,R.droop,R.droop,R.droop];S.gh=null;S.gf=1;S.air=0;S.over=0;S.belly=0;S.acc=0}
/* the ground under every point is sampled once a frame and interpolated over the substeps */
const gNow=new Float64Array(20),gOld=new Float64Array(20),pen=new Float64Array(20);
function suspend(dt,along,side,soft){
 if(S.cy==null)settle();
 const R=rigOf(),n=Math.max(1,Math.min(8,Math.ceil(dt/PHX))),h=dt/n,cy=Math.cos(S.yaw),sy=Math.sin(S.yaw),total=4+R.pts.length;
 const wx=i=>i<2?-R.ax:R.ax,wz=i=>i%2?R.tr:-R.tr,low=-R.cg-R.droop;
 {const cr=Math.cos(S.roll),sr=Math.sin(S.roll),cp=Math.cos(S.pitch),sp=Math.sin(S.pitch);
  for(let i=0;i<total;i++){const q=i<4?null:R.pts[i-4];spin3(q?q[0]:wx(i),q?q[1]:low,q?q[2]:wz(i),cr,sr,cp,sp,cy,sy);gNow[i]=ground(S.x+_p[0],S.z+_p[2])}}
 const fresh=!S.gh;if(fresh){S.gh=Float64Array.from(gNow)}
 const spd=Math.hypot(S.vx,S.vz),climbMax=(spd*.42+.8)*dt;let meanRise=0;
 for(let i=0;i<total;i++){gOld[i]=S.gh[i];if(Math.abs(gNow[i]-gOld[i])>1.5)gOld[i]=gNow[i];else if(i<4&&gNow[i]-gOld[i]>climbMax)gNow[i]=gOld[i]+climbMax;if(i<4)meanRise+=(gNow[i]-gOld[i])/(4*Math.max(dt,.001));S.gh[i]=gNow[i]}
 const vyWas=S.vy;
 let slam=0,contacts=[0,0,0,0],scrape=0;
 for(let s=1;s<=n;s++){
  const cr=Math.cos(S.roll),sr=Math.sin(S.roll),cp=Math.cos(S.pitch),sp=Math.sin(S.pitch),f=s/n,up=cr*cp;
  let Fy=0,Tx=0,Tz=0,wheelsDown=0;
  for(let i=0;i<4;i++){const q=spin3(wx(i),low,wz(i),cr,sr,cp,sp,cy,sy),gh=gOld[i]+(gNow[i]-gOld[i])*f;
   let c=up>.25?(gh-(S.cy+q[1]))/up:0;c=Math.max(0,Math.min(R.droop+R.bump+.3,c));
   const rate=Math.max(-7,Math.min(2.6,(c-S.comp[i])/h));if(c>0&&S.comp[i]===0)slam=Math.max(slam,rate);S.comp[i]=c;
   /* anti-roll bar: a squashed wheel borrows stiffness from the other side of its axle */
   let F=0;if(c>0){F=R.k*c+R.d*rate+R.k*.75*(c-S.comp[i^1]);if(c>R.droop+R.bump)F+=110*(c-R.droop-R.bump);F=Math.max(0,Math.min(GRAV*.85,F));wheelsDown++;contacts[i]=F}
   /* the push acts where the squashed tyre really is, not where a fully drooped one would be */
   Fy+=F;Tx-=(q[2]+c*sr)*F;Tz+=(q[0]-c*cr*sp)*F}
  for(let i=4;i<total;i++){const o=R.pts[i-4],q=spin3(o[0],o[1],o[2],cr,sr,cp,sp,cy,sy),gh=gOld[i]+(gNow[i]-gOld[i])*f,c=gh-(S.cy+q[1]);
   if(c<=0){pen[i]=0;continue}
   const rate=Math.max(-7,Math.min(3,(c-pen[i])/h));if(pen[i]===0)slam=Math.max(slam,rate+(o[3]?2:0));pen[i]=c;
   const F=Math.max(0,Math.min(GRAV*3,90*Math.min(c,.7)+7*rate));Fy+=F;Tx-=q[2]*F*.8;Tz+=q[0]*F*.8;scrape++}
  const gf=wheelsDown/4;
  /* tyre forces act at road level, well under the centre of gravity: lean in bends, dive and squat */
  Tx-=R.cg*side*gf;Tz+=R.cg*along*gf;
  S.vy+=(Fy-GRAV)*h;S.cy+=S.vy*h;
  S.wr+=Tx/R.Ix*h;S.wp+=Tz/R.Iz*h;
  const air=wheelsDown||scrape?0:1;
  S.wr*=Math.exp(-(air?.15:scrape&&!wheelsDown?2.6:.9)*h);S.wp*=Math.exp(-(air?.15:scrape&&!wheelsDown?2.6:.9)*h);
  const wm=air?1.3:1.9;S.wr=Math.max(-wm,Math.min(wm,S.wr));S.wp=Math.max(-wm,Math.min(wm,S.wp));
  S.roll+=S.wr*h;S.pitch+=S.wp*h}
 /* the springs may not throw the car up faster than the land under it rises */
 {const most=Math.max(vyWas,1.1+Math.max(0,meanRise)*1.25);if(S.vy>most)S.vy=most}
 if(S.roll>Math.PI)S.roll-=2*Math.PI;if(S.roll<-Math.PI)S.roll+=2*Math.PI;S.pitch=Math.max(-1.45,Math.min(1.45,S.pitch));
 /* never fall through the world */
 const floor=ground(S.x,S.z)+.35;if(S.cy<floor){S.cy=floor;if(S.vy<0)S.vy=0}
 S.load=contacts;const down=contacts.filter(v=>v>0).length;S.gf=down/4;S.scrape=scrape>0;
 S.air=down===0&&!scrape?S.air+dt:0;
 const up=Math.cos(S.roll)*Math.cos(S.pitch);S.over=up<.3?S.over+dt:0;
 S.belly=down<2&&scrape&&up>.3&&Math.hypot(S.vx,S.vz)<1?S.belly+dt:0;
 S.hurt=Math.max(0,(S.hurt||0)-dt);
 if(!fresh&&slam>6.5&&soft&&!S.hurt){S.hurt=1;S.hp-=Math.min(14,(slam-6.5)*2.5*soft);if(S.noteT<=0)note('ضربه‌ی سنگین!',1.5);onHit(0,0)}
 if(scrape&&Math.hypot(S.vx,S.vz)>1){const drag=Math.exp(-(S.gf<.5?2.2:.5)*dt);S.vx*=drag;S.vz*=drag}
}
/* how much of the engine reaches the ground, with open or locked differentials */
function traction(){const L=S.load||[1,1,1,1],one=GRAV/4,axle=(i,j)=>(locked?L[i]+L[j]:2*Math.min(L[i],L[j]))/(2*one),R=rigOf();
 const t=four?(axle(0,1)+axle(2,3))/2:R.fwd?axle(2,3):axle(0,1);
 return Math.max(S.gf>0?(locked?.3:.1):0,Math.min(1,t))}
/* remember places the car was fine, so it can be put back there */
let safe=[],safeT=0;
function keepSafe(dt){if((safeT-=dt)>0)return;safeT=1.2;
 if(S.gf<1||S.stuck||Math.cos(S.roll)*Math.cos(S.pitch)<.9||(z0()&&!onBridge(S.x,S.z))||inGap()||Math.hypot(S.x-LAKE2.x,S.z-LAKE2.z)<LAKE2.r+2||Math.hypot(S.x-LAKE.x,S.z-LAKE.z)<LAKE.r)return;
 const last=safe[safe.length-1];if(last&&Math.hypot(last.x-S.x,last.z-S.z)<3)return;safe.push({x:S.x,z:S.z,yaw:S.yaw});if(safe.length>8)safe.shift()}
const inGap=()=>Math.abs(S.z-RAVINE.z)<14&&S.x>RAVINE.x0&&S.x<RAVINE.x1&&S.cy!=null&&S.cy<(deckAt(220,236)??0)-4;
const needRecover=()=>inGap()||S.over>1||S.belly>2.5||(S.stuck&&S.bog>=.9)||S.tipT>2.5;
function recover(){let p=null;for(let i=safe.length-1;i>=0&&!p;i--)if(Math.hypot(safe[i].x-S.x,safe[i].z-S.z)>4){p=safe[i];safe.length=i+1}
 p=p||safe[0]||{x:GARAGE.x,z:GARAGE.z,yaw:Math.PI/2};
 S.x=p.x;S.z=p.z;S.yaw=p.yaw;S.vx=S.vz=S.vf=S.vr=0;S.bog=0;S.stuck=false;S.tipT=0;settle();note('خودرو به جای امن برگشت')}
/* rocks and fallen logs low enough to drive over */
const bumpOf=o=>o.rock&&o.r<=1.25?o.r*.78:o.type==='log'?.42:0;
/* ================= the new country: plants, obstacles and things people left behind ================= */
const STREAM=x=>90+18*Math.sin(x*.03);
{
 /* nothing may stand on a new road */
 const onRoad=o=>{const n=nearPath(o.x,o.z);return n.g&&n.d<n.g.w+1.6+(o.r||0)*.6};
 for(const list of[ROCKS,TREES,BUSHES])for(let i=list.length-1;i>=0;i--)if(onRoad(list[i]))list.splice(i,1);
 for(const k in SOLID)SOLID[k]=SOLID[k].filter(o=>!onRoad(o));
 const clear=(x,z,s)=>{if(s==='ice'||onRoad({x,z})||Math.hypot(x-LAKE2.x,z-LAKE2.z)<LAKE2.r+2&&!ISLES.some(([ix,iz,r])=>Math.hypot(x-ix,z-iz)<r*.6))return false;
  if(x<-280&&Math.abs(z-STREAM(x))<6||Math.abs(x-riverX(z))<13&&z>-70||Math.abs(z-RAVINE.z)<15&&x>140&&x<340)return false;
  if(PLACES.some(p=>p.land&&Math.hypot(x-p.x,z-p.z)<11)||Math.hypot(x-MINE.x,z-MINE.z)<60||Math.hypot(x-PIT.x,z-PIT.z)<PIT.r+6)return false;return true};
 const tree=(x,z,type,k)=>{const o={x,z,r:.5,type,k};TREES.push(o);put(SOLID,o)},rock=(x,z,r,sand)=>{const o={x,z,r,rock:1,sand};ROCKS.push(o);put(SOLID,o)};
 for(let i=0;i<9000;i++){const x=rnd()*876-438,z=rnd()*876-438,k=rnd();if(Math.abs(x)<290&&Math.abs(z)<290)continue;const s=surf(x,z);if(!clear(x,z,s))continue;
  const forest=x<-290&&z>-110&&z<210,shore=Math.hypot(x-LAKE2.x,z-LAKE2.z)<LAKE2.r+60,north=z<-255,sand=x>150&&z>60;
  if(sand){if(k<.035)rock(x,z,1+rnd()*2.6,1);else if(k<.16)BUSHES.push({x,z,k:.3+rnd()*.5})}
  else if(forest){if(k<.42)tree(x,z,k<.25?'pine':'leaf',.8+rnd()*.8);else if(k<.8)BUSHES.push({x,z,k:.6+rnd()})}
  else if(north){if(k<.1)tree(x,z,'pine',.7+rnd());else if(k<.2)rock(x,z,.5+rnd()*rnd()*3)}
  else if(shore){if(k<.24)tree(x,z,k<.1?'pine':'leaf',.7+rnd()*.6);else if(k<.5)BUSHES.push({x,z,k:.5+rnd()})}
  else if(k<.09)tree(x,z,k<.05?'pine':'leaf',.6+rnd()*.8);else if(k<.22)BUSHES.push({x,z,k:.5+rnd()});else if(k<.25)rock(x,z,.5+rnd()*1.6)}
 /* a second helping of trees makes the valley a real forest */
 for(let i=0;i<900;i++){const x=-296-rnd()*142,z=-105+rnd()*310;if(clear(x,z,surf(x,z)))tree(x,z,rnd()<.6?'pine':'leaf',.9+rnd()*.7)}
 /* obstacles on the hard roads: stones to climb and fallen trunks */
 PATHS.forEach(([s,w,pts,o])=>{if(o&&(o.pit||o.bridge))return;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(s==='rough')for(let d=6;d<len-6;d+=4.5){const k=d/len,x=a[0]+(b[0]-a[0])*k+(rnd()-.5)*w*1.7,z=a[1]+(b[1]-a[1])*k+(rnd()-.5)*w*1.7;if(rnd()<.75)rock(x,z,.3+rnd()*rnd()*.75)}
  if(s==='mud'&&w<5)for(let d=14;d<len-8;d+=26){const k=d/len,o2={x:a[0]+(b[0]-a[0])*k,z:a[1]+(b[1]-a[1])*k,r:.5,type:'log',k:.8,ry:Math.atan2(b[0]-a[0],b[1]-a[1])};BUSHES.push(o2);for(const q of[-1,0,1]){const c=Math.cos(o2.ry),sn=Math.sin(o2.ry);put(SOLID,{x:o2.x+c*q*1.3,z:o2.z-sn*q*1.3,r:.5,type:'log'})}}}});
}
for(const [x,z] of[[350,-18],[-412,-32],[-60,-408],[227,231],[-242,-300]])CHESTS.push({x,z});
CAMPS.push({x:-236,z:-278},{x:-216,z:330},{x:-52,z:-408},{x:-325,z:66});
MISSIONS.push({id:'eagle',n:'فتح قله‌ی عقاب',d:'از جاده‌ی پیچ‌درپیچ تا سکوی دیدبانی برو.',s:3,m:3500,xp:350,p:[{x:-90,z:-388}]},
 {id:'tour',n:'جهانگرد',d:'معدن، آبشار پنهان و طاق سنگی را ببین.',s:3,m:2500,xp:280,p:[{x:335,z:-30},{x:-398,z:-20},{x:355,z:197}]});
/* ================= detailed world: mine machinery, landmarks, pines, road surfaces ================= */
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
/* one place = one group, merged per material and hidden when far */
function siteAt(x,z,r,build){const g=new THREE.Group();scene.add(g);build(g);fuse(g);sites.push({m:g,x,z,r})}
/* a model in its own local space, stood on the land */
function model(parent,x,z,yaw,lift){const g=new THREE.Group();g.position.set(x,height(x,z)+(lift||0),z);g.rotation.y=yaw||0;parent.add(g);return g}
const bx=(g,w,h,d,m,x,y,z,rx,ry,rz)=>{const o=mesh(rgeo(w,h,d,Math.min(w,h,d)*.12),m,x,y,z,g);o.rotation.set(rx||0,ry||0,rz||0);return o};
const cy=(g,r0,r1,l,m,x,y,z,n,rx,ry,rz)=>{const o=mesh(new THREE.CylinderGeometry(r0,r1,l,n||12),m,x,y,z,g);o.rotation.set(rx||0,ry||0,rz||0);return o};
/* a round or square bar from one point to another */
function bar(g,a,b,r,m,n){const A0=V3(...a),d=V3(...b).sub(A0),len=d.length()||.01;const o=mesh(new THREE.CylinderGeometry(r,r,len,n||6),m,0,0,0,g);o.position.copy(A0).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());return o}
const tube=(g,pts,r,m)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V3(...p))),pts.length*8,r,6,false),m,0,0,0,g);
/* a flat side outline given thickness */
function slab(g,pts,depth,m,z){const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));
 const geo=new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:1});return mesh(geo,m,0,0,(z||0)-depth/2,g)}
/* weathered paint and rusted steel */
function wornTex(base,n){return canvasTex(128,128,c=>{c.fillStyle=base;c.fillRect(0,0,128,128);
 for(let i=0;i<n;i++){const x=rnd()*128,y=rnd()*128,r=1+rnd()*rnd()*9;c.fillStyle=`rgba(${110+rnd()*40|0},${55+rnd()*25|0},${20+rnd()*15|0},${.18+rnd()*.4})`;c.beginPath();c.ellipse(x,y,r,r*(.4+rnd()),rnd()*3,0,7);c.fill()}
 for(let i=0;i<260;i++){c.fillStyle=rnd()<.5?'rgba(0,0,0,.18)':'rgba(255,255,255,.12)';c.fillRect(rnd()*128,rnd()*128,1+rnd()*2,1+rnd()*(i<40?14:2))}})}
let MT;
function mats(){if(MT)return MT;const w=(c,n,o)=>{const t=wornTex(c,n);t.wrapS=t.wrapT=THREE.RepeatWrapping;return new THREE.MeshStandardMaterial(Object.assign({map:t,roughness:.55,metalness:.35},o||{}))};
 return MT={yellow:w('#d9a016',45),orange:w('#b9561f',60),blue:w('#3f627a',50),rust:w('#7c4526',130,{roughness:.8}),steel:w('#6d7478',40,{roughness:.45,metalness:.7}),
 dark:mat(0x24262a,{roughness:.6,metalness:.45}),rubber:mat(0x141416,{roughness:.95}),chrome:mat(0xc9ced4,{roughness:.2,metalness:.9}),
 glass:mat(0x8fb6c8,{roughness:.05,metalness:.6,transparent:true,opacity:.55}),lamp:new THREE.MeshBasicMaterial({color:0xfff2c4}),red:mat(0xc0291c,{roughness:.5}),white:mat(0xe9e6dc,{roughness:.7}),amber:new THREE.MeshBasicMaterial({color:0xffb020}),
 wood:w('#7a5838',20,{roughness:.9,metalness:0}),old:w('#54412f',30,{roughness:.95,metalness:0}),conc:mat(0x9a958c,{roughness:.92}),stone:mat(0x7d756a,{roughness:.95,flatShading:true}),
 ore:mat(0x4d443d,{roughness:.7,metalness:.25,flatShading:true}),ore2:mat(0x6e5a44,{roughness:.8,flatShading:true}),redrock:mat(0xa4532f,{roughness:.95,flatShading:true}),redrock2:mat(0xc0754a,{roughness:.95,flatShading:true}),redrock3:mat(0x86402a,{roughness:.95,flatShading:true}),
 snow:mat(0xf1f6fb,{roughness:.75}),cactus:mat(0x4f7d3a,{roughness:.85})}}
/* a few irregular rock shapes shared by every pile and cliff */
let RK;
function rockShape(i){if(!RK){RK=[0,1,2,3].map(v=>{const g=new THREE.IcosahedronGeometry(1,v<2?0:1),p=g.attributes.position;
  for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),s=1+.3*Math.sin(x*5+v*3+y*7)*Math.cos(z*6+v)+.12*Math.sin(y*11+x*3);p.setXYZ(k,x*s,y*s,z*s)}g.computeVertexNormals();return g})}return RK[i&3]}
function stone(g,m,x,y,z,sx,sy,sz){const o=mesh(rockShape(rnd()*4|0),m,x,y,z,g);o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);o.rotation.set(rnd()*6,rnd()*6,rnd()*6);return o}
function heap(g,x,z,r,h,n,m,m2){const y=height(x,z);for(let i=0;i<n;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*r,s=.18+rnd()*rnd()*r*.2;stone(g,i%4?m:m2||m,x+Math.cos(a)*d,y+Math.max(0,h*(1-d/r))*(.6+rnd()*.4)+s*.3,z+Math.sin(a)*d,s,s*.75,s)}
 const c=mesh(new THREE.ConeGeometry(r*.85,h*.85,13),m,x,y+h*.36,z,g);c.rotation.y=rnd()*6;put(SOLID,{x,z,r:r*.62})}
/* a giant tyre with tread blocks, steel rim and bolts */
function bigWheel(g,x,y,z,r,w){const M=mats(),h=new THREE.Group();h.position.set(x,y,z);g.add(h);const V=(a,b)=>new THREE.Vector2(a,b),s=w/2;
 mesh(new THREE.LatheGeometry([V(r*.58,-s*.8),V(r*.8,-s),V(r*.95,-s*.92),V(r*.96,-s*.5),V(r*.96,s*.5),V(r*.95,s*.92),V(r*.8,s),V(r*.58,s*.8)],22).rotateX(Math.PI/2),M.rubber,0,0,0,h);
 const n=r>1?18:13,tread=new THREE.BoxGeometry(r*.2,r*.1,w*.52);
 for(let i=0;i<n;i++){const a=i/n*6.2832;for(const side of[-1,1]){const b=a+(side>0?3.1416/n:0),t=mesh(tread,M.rubber,Math.cos(b)*r*.985,Math.sin(b)*r*.985,side*w*.24,h);t.rotation.set(0,0,b+1.5708);t.rotateY(side*.45)}}
 for(const side of[-1,1]){cy(h,r*.56,r*.56,.08,M.yellow,0,0,side*s*.72,18,1.5708);mesh(new THREE.TorusGeometry(r*.56,r*.045,6,22),M.steel,0,0,side*s*.8,h);cy(h,r*.2,r*.25,w*.16,M.steel,0,0,side*s*.86,10,1.5708);
  for(let i=0;i<8;i++){const a=i*.785;cy(h,r*.035,r*.035,.1,M.dark,Math.cos(a)*r*.38,Math.sin(a)*r*.38,side*s*.8,6,1.5708)}}
 cy(h,r*.5,r*.5,w*1.3,M.dark,0,0,0,12,1.5708);return h}
/* a curved guard over a wheel */
function fender(g,x,y,z,r,w,m){for(let i=0;i<7;i++){const a=.35+i*.4;bx(g,r*.45,.09,w,m,x+Math.cos(a)*r,y+Math.sin(a)*r,z,0,0,a-1.5708)}}
/* glazed cab with a real frame: posts, sills, roof and panes */
function glassCab(g,x,y,z,lx,h,w,body){const M=mats(),a=lx/2,b=w/2,lean=lx*.1;
 bx(g,lx+.08,h*.42,w+.08,body,x,y+h*.21,z);bx(g,lx+.2,.16,w+.2,body,x-.03,y+h+.05,z);
 for(const s of[-1,1]){bar(g,[x+a,y+h*.42,z+s*b],[x+a-lean,y+h,z+s*b],.055,M.dark);bar(g,[x-a,y+h*.42,z+s*b],[x-a,y+h,z+s*b],.065,body);bar(g,[x-.1,y+h*.42,z+s*b],[x-.1,y+h,z+s*b],.035,M.dark)
  const pane=mesh(new THREE.PlaneGeometry(lx-lean*.6,h*.55),M.glass,x-lean*.25,y+h*.7,z+s*(b-.01),g);pane.castShadow=false;bx(g,.04,.3,.04,M.chrome,x-.35,y+h*.3,z+s*(b+.06))}
 const front=mesh(new THREE.PlaneGeometry(w-.1,Math.hypot(lean,h*.56)),M.glass,x+a-lean/2,y+h*.71,z,g);front.rotation.set(0,1.5708,0);front.rotateX(-Math.atan(lean/(h*.56)));front.castShadow=false;
 const back=mesh(new THREE.PlaneGeometry(w-.1,h*.55),M.glass,x-a+.01,y+h*.7,z,g);back.rotation.y=1.5708;back.castShadow=false;
 bx(g,.45,.55,.5,M.dark,x-.2,y+h*.45,z);bar(g,[x+a*.45,y+h*.4,z],[x+a*.25,y+h*.62,z],.03,M.dark);mesh(new THREE.TorusGeometry(.19,.03,5,14),M.dark,x+a*.25,y+h*.64,z,g).rotation.set(1.1,1.5708,0);
 cy(g,.1,.1,.12,M.amber,x,y+h+.2,z,8)}
function mirror(g,x,y,z){const M=mats(),s=Math.sign(z);bar(g,[x-.25,y-.15,z-s*.35],[x,y,z],.025,M.dark);bx(g,.08,.42,.24,M.dark,x,y,z);bx(g,.02,.36,.19,M.chrome,x-.05,y,z)}
function lamps(g,x,y,z,r){const M=mats();cy(g,r*1.25,r*1.25,.14,M.dark,x-.03,y,z,12,0,0,1.5708);cy(g,r,r,.1,M.lamp,x+.04,y,z,12,0,0,1.5708)}
function ladder(g,x,y0,y1,z){const M=mats();for(const s of[-.22,.22])bar(g,[x,y0,z+s],[x,y1,z+s],.03,M.steel);for(let y=y0+.2;y<y1;y+=.3)bar(g,[x,y,z-.22],[x,y,z+.22],.022,M.steel)}
function rail(g,pts,y,h){const M=mats();for(let i=0;i<pts.length;i++){const [x,z]=pts[i];bar(g,[x,y,z],[x,y+h,z],.035,M.steel);if(i){const [a,b]=pts[i-1];bar(g,[a,y+h,b],[x,y+h,z],.035,M.steel);bar(g,[a,y+h*.55,b],[x,y+h*.55,z],.025,M.steel)}}}
/* ---------- the rigid-frame dump truck (front is +x) ---------- */
function haulTruck(g){const M=mats(),P0=M.yellow;
 for(const z of[-.75,.75]){bx(g,8,.5,.28,M.dark,.2,1.75,z)}for(const x of[-3,-.8,1.4,3.6])bx(g,.25,.35,1.5,M.dark,x,1.75,0);
 /* axles, wheels (twin rears), struts */
 cy(g,.22,.22,4.2,M.dark,3,1.45,0,10,1.5708);cy(g,.3,.3,3.9,M.dark,-2.3,1.45,0,10,1.5708);cy(g,.55,.55,.8,M.dark,-2.3,1.45,0,14,1.5708);
 for(const s of[-1,1]){bigWheel(g,3,1.45,s*2.05,1.45,.85);bigWheel(g,-2.3,1.45,s*1.55,1.45,.7);bigWheel(g,-2.3,1.45,s*2.3,1.45,.7);
  cy(g,.2,.2,.9,M.dark,3.15,2.25,s*1.25,10);cy(g,.13,.13,.8,M.chrome,3.15,1.75,s*1.25,10);cy(g,.2,.2,1,M.dark,-1.7,2.3,s*.95,10,0,0,.25);
  fender(g,3,1.45,s*2.05,1.75,.95,P0)}
 /* engine nose: grille, bumper, lights */
 bx(g,1.5,1.45,2.3,P0,3.9,2.55,0);for(let i=0;i<9;i++)bx(g,.08,.09,1.9,M.dark,4.68,2.02+i*.13,0);bx(g,.1,1.35,.1,M.steel,4.7,2.55,0);
 bx(g,.55,.5,5,M.dark,4.75,1.5,0);for(const z of[-2,-1.55,1.55,2])lamps(g,5.04,1.52,z,.14);for(const z of[-2.3,2.3])bx(g,.12,.4,.18,M.red,4.95,2,z);
 /* deck with rails, stairs, cab on the left, exhaust on the right */
 bx(g,1.9,.14,5.1,M.steel,3.75,3.36,0);rail(g,[[4.65,-2.5],[4.65,-1.2],[4.65,0],[4.65,1.2],[4.65,2.5],[3.7,2.5],[2.85,2.5]],3.43,1);
 glassCab(g,3.45,3.43,-1.45,1.55,1.75,1.5,P0);mirror(g,4.8,4.7,-2.75);mirror(g,4.8,4.7,2.75);
 ladder(g,4.95,.8,3.4,1.5);bx(g,.9,.8,1.3,P0,3.5,3.83,1.5);
 for(const z of[.55,.95]){tube(g,[[2.9,3.4,z],[2.75,4.2,z],[2.75,5.3,z]],.13,M.steel);cy(g,.16,.16,.5,M.rust,2.75,4.7,z,10)}
 /* fuel and hydraulic tanks */
 cy(g,.55,.55,1.9,P0,.4,1.75,-1.55,16,0,0,1.5708);for(const x of[-.2,1])mesh(new THREE.TorusGeometry(.57,.035,6,18),M.dark,x,1.75,-1.55,g).rotation.y=1.5708;cy(g,.09,.09,.14,M.dark,.9,2.3,-1.55,8);
 bx(g,1.6,.9,.8,M.dark,.4,1.75,1.55);tube(g,[[1.2,2,1.6],[1.6,2.4,1.2],[1,2.6,.8],[.2,2.5,.8]],.06,M.rubber);
 /* the tipping body */
 const side=[[-4.9,3.45],[-3.2,2.55],[1.9,2.55],[2.45,4.55],[2.45,4.95],[-4.9,4.75]];
 for(const z of[-2.45,2.45]){slab(g,side,.16,P0,z);for(const x of[-3.6,-2.2,-.8,.6,1.8])bx(g,.16,2,.12,P0,x,3.65,z+Math.sign(z)*.13);bx(g,7.4,.2,.26,P0,-1.2,4.86,z,0,0,.027)}
 bx(g,5.2,.14,4.85,M.rust,-.65,2.6,0);bx(g,1.95,.14,4.85,M.rust,-4.02,3,0,0,0,-.49);bx(g,.14,2.2,4.85,P0,2.17,3.55,0,0,0,-.26);
 slab(g,[[2.2,4.95],[4.55,5.3],[4.55,5.48],[2.2,5.2]],5,P0,0);
 for(const s of[-1,1]){bar(g,[.4,1.9,s*.9],[-.4,2.55,s*.9],.16,M.dark,10);bar(g,[-.1,2.3,s*.9],[-.8,2.7,s*.9],.1,M.chrome,10);cy(g,.2,.2,.45,M.dark,-4.35,2.95,s*1.4,10,1.5708)}
 for(let i=0;i<70;i++){const x=-4+rnd()*5.6,z=(rnd()-.5)*4,s=.22+rnd()*rnd()*.55,mound=1-Math.abs(x+1.1)/3.4;stone(g,i%3?M.ore:M.ore2,x,2.85+rnd()*.5+Math.max(0,mound)*1.55*(1-Math.abs(z)/2.8),z,s,s*.8,s)}
 for(const z of[-2.1,2.1])bx(g,.06,1,.8,M.rubber,-3.95,1.5,z)}
/* ---------- articulated wheel loader ---------- */
function loader(g){const M=mats(),P0=M.yellow;
 for(const s of[-1,1]){bigWheel(g,1.7,1.1,s*1.45,1.1,.75);bigWheel(g,-1.7,1.1,s*1.45,1.1,.75);fender(g,-1.7,1.1,s*1.45,1.35,.85,P0)}
 for(const x of[-1.7,1.7])cy(g,.2,.2,2.6,M.dark,x,1.1,0,10,1.5708);
 bx(g,2,.7,1.5,M.dark,-1.2,1.35,0);bx(g,1.9,.7,1.3,M.dark,1.35,1.35,0);cy(g,.25,.25,1.3,M.steel,.2,1.35,0,10);
 /* engine house and counterweight */
 bx(g,2,1.05,2,P0,-2,2.15,0);bx(g,.7,1.2,2.5,M.dark,-3.25,1.55,0);for(let i=0;i<6;i++)for(const z of[-1.02,1.02])bx(g,.09,.6,.05,M.dark,-2.7+i*.22,2.2,z);
 tube(g,[[-1.7,2.65,.6],[-1.7,3.3,.6],[-1.8,3.75,.6]],.11,M.dark);for(const z of[-.8,.8]){bx(g,.08,.2,.25,M.red,-3.62,1.9,z);lamps(g,2.45,2.05,z*.75,.11)}
 glassCab(g,-.45,1.75,0,1.45,1.9,1.55,P0);mirror(g,.45,3.1,-1.15);mirror(g,.45,3.1,1.15);ladder(g,-.4,.6,1.8,-1.15);
 /* lift arms, rams and the toothed bucket */
 for(const s of[-1,1]){bx(g,.55,1.3,.14,P0,1.2,2,s*.78,0,0,-.2);const z=s*.78;bar(g,[1.15,2.55,z],[2.75,1.9,z],.13,P0,8);bar(g,[2.75,1.9,z],[3.7,.85,z],.13,P0,8);
  bar(g,[1.45,1.45,z*.7],[2.3,1.75,z*.7],.11,M.dark,10);bar(g,[2.2,1.72,z*.7],[2.85,1.9,z*.7],.065,M.chrome,10)}
 bar(g,[1.2,2.85,0],[2.6,2.35,0],.1,M.dark,10);bar(g,[2.5,2.38,0],[3.55,1.35,0],.06,M.chrome,10);
 const prof=[[3.55,.35],[4.75,.12],[4.8,.26],[3.95,.55],[3.8,1.2],[4.35,1.75],[4.22,1.86],[3.5,1.45]];slab(g,prof,3.1,M.dark,0);
 for(const z of[-1.6,1.6])slab(g,[[3.55,.35],[4.75,.12],[4.35,1.75],[3.5,1.45]],.1,P0,z);
 for(let z=-1.35;z<=1.36;z+=.45){const t=mesh(new THREE.ConeGeometry(.09,.45,4),M.steel,4.95,.16,z,g);t.rotation.z=-1.5708}}
/* ---------- the equipment carrier ---------- */
function carrier(g){const M=mats(),P0=M.blue;
 for(const z of[-.6,.6])bx(g,6.6,.3,.2,M.dark,-.3,1.05,z);
 for(const s of[-1,1]){bigWheel(g,2.3,.72,s*1.12,.72,.45);for(const x of[-1.5,-3.05])bigWheel(g,x,.72,s*1.12,.72,.55);fender(g,2.3,.72,s*1.12,.9,.55,M.dark);
  for(const x of[2.3,-1.5,-3.05])for(let i=0;i<3;i++)bx(g,1.2-i*.25,.06,.14,M.steel,x,.88-i*.07,s*.62)}
 for(const x of[2.3,-1.5,-3.05])cy(g,.12,.12,2.2,M.dark,x,.72,0,8,1.5708);
 glassCab(g,2,1.25,0,1.7,2,2.3,P0);bx(g,1.05,.95,2.1,P0,3.35,1.75,0);for(let i=0;i<8;i++)bx(g,.06,.06,1.6,M.chrome,3.9,1.4+i*.1,0);
 bx(g,.35,.35,2.5,M.dark,4,1.05,0);for(const z of[-.9,.9])lamps(g,3.92,1.85,z,.13);mirror(g,3.1,2.8,-1.45);mirror(g,3.1,2.8,1.45);
 /* wooden deck with drop sides and cargo */
 for(let z=-1.15;z<1.2;z+=.33)bx(g,4.7,.1,.3,M.wood,-1.45,1.3,z);for(const z of[-1.32,1.32]){bx(g,4.75,.45,.08,P0,-1.45,1.55,z);for(let x=-3.7;x<1;x+=.93)bx(g,.08,.5,.12,M.dark,x,1.55,z)}bx(g,.08,.45,2.7,P0,-3.82,1.55,0);
 bx(g,1.1,.8,.9,M.wood,-.2,1.78,-.6);bx(g,.8,.6,.8,M.old,-.1,1.68,.65);for(let i=0;i<4;i++){cy(g,.16,.16,1.3,i%2?M.red:M.steel,-1.4-i*.02,2,-.85+i*.34,10);cy(g,.06,.06,.12,M.dark,-1.4,2.7,-.85+i*.34,8)}
 for(let i=0;i<5;i++)cy(g,.09,.09,2.2,M.rust,-2.75,1.45+(i>2?.18:0),-.5+(i%3)*.2+(i>2?.1:0),8,0,0,1.5708);
 cy(g,.14,.16,1.5,M.dark,.75,2,.9,10);bar(g,[.75,2.7,.9],[-1.6,3.6,.9],.1,M.yellow,8);bar(g,[.75,2.1,.9],[-.3,3.1,.9],.06,M.chrome,8);bar(g,[-1.6,3.6,.9],[-1.6,2.7,.9],.015,M.dark);mesh(new THREE.TorusGeometry(.12,.03,5,10,4.6),M.steel,-1.6,2.6,.9,g);
 cy(g,.35,.35,1.1,M.steel,.4,.95,-1.05,14,0,0,1.5708);tube(g,[[1.1,1,.8],[.8,1.5,1],[.85,3.2,1],[.85,3.55,1]],.09,M.dark)}
/* ---------- narrow-gauge line and ore carts ---------- */
function track(g,pts){const M=mats(),at=(x,z,y)=>[x,height(x,z)+y,z];
 for(let i=1;i<pts.length;i++){const [ax,az]=pts[i-1],[qx,qz]=pts[i],len=Math.hypot(qx-ax,qz-az),ux=(qx-ax)/len,uz=(qz-az)/len,yaw=Math.atan2(-uz,ux),n=Math.ceil(len/.75);
  for(let k=0;k<n;k++){const x=ax+ux*k*len/n,z=az+uz*k*len/n;bx(g,.24,.11,1.9,M.old,x,height(x,z)+.06,z,0,yaw);
   for(const s of[-.55,.55]){const px=x-uz*s,pz=z+ux*s;bx(g,.3,.025,.24,M.rust,px,height(x,z)+.125,pz,0,yaw);for(const t of[-.08,.08])cy(g,.018,.018,.05,M.dark,px-uz*t,height(x,z)+.15,pz+ux*t,5)}}
  for(const s of[-.55,.55]){const m=Math.ceil(len/3);for(let k=0;k<m;k++){const x0=ax+ux*k*len/m-uz*s,z0=az+uz*k*len/m+ux*s,x1=ax+ux*(k+1)*len/m-uz*s,z1=az+uz*(k+1)*len/m+ux*s;
    bar(g,at(x0,z0,.19),at(x1,z1,.19),.035,M.steel,4);bar(g,at(x0,z0,.245),at(x1,z1,.245),.045,M.steel,6);bx(g,.45,.09,.05,M.rust,x1,height(x1,z1)+.19,z1,0,yaw)}}}}
function cart(g,full){const M=mats();
 for(const x of[-.55,.55]){cy(g,.05,.05,1.3,M.dark,x,.5,0,8,1.5708);for(const s of[-.55,.55]){cy(g,.23,.23,.09,M.steel,x,.5,s,14,1.5708);cy(g,.28,.28,.03,M.steel,x,.5,s-Math.sign(s)*.06,14,1.5708)}}
 bx(g,1.75,.12,.95,M.dark,0,.66,0);
 for(const z of[-.62,.62])slab(g,[[-.7,.72],[.7,.72],[1,1.55],[-1,1.55]],.07,M.rust,z);for(const s of[-1,1])bx(g,.07,.92,1.24,M.rust,s*.85,1.13,0,0,0,-s*.34);bx(g,1.4,.07,1.2,M.rust,0,.75,0);
 for(const z of[-.65,.65])bx(g,2.1,.1,.1,M.dark,0,1.58,z);for(const x of[-1.02,1.02])bx(g,.1,.1,1.35,M.dark,x,1.58,0);for(const x of[-1.15,1.15])cy(g,.05,.05,.35,M.dark,x,.66,0,6,0,0,1.5708);
 if(full)for(let i=0;i<30;i++){const s=.13+rnd()*.17;stone(g,i%3?M.ore:M.ore2,(rnd()-.5)*1.45,1.35+rnd()*.3,(rnd()-.5)*.9,s,s*.8,s)}}
/* ---------- belt conveyor on trestles ---------- */
function conveyor(g,a,b){const M=mats(),dx=b[0]-a[0],dz=b[2]-a[2],flat=Math.hypot(dx,dz),len=Math.hypot(flat,b[1]-a[1]),c=new THREE.Group();c.position.set(...a);c.rotation.set(0,Math.atan2(-dz,dx),Math.atan2(b[1]-a[1],flat),'YZX');g.add(c);
 for(const z of[-.8,.8]){bx(c,len,.22,.1,M.rust,len/2,0,z);bx(c,len,.08,.08,M.rust,len/2,-.55,z);for(let x=.6;x<len;x+=1.4){bar(c,[x,-.55,z],[x+.7,0,z],.035,M.rust);bar(c,[x+.7,0,z],[x+1.4,-.55,z],.035,M.rust)}}
 bx(c,len,.05,1.25,M.rubber,len/2,.27,0);bx(c,len,.04,1.2,M.rubber,len/2,-.28,0);
 for(let x=.5;x<len;x+=.95){cy(c,.1,.1,1.45,M.steel,x,.12,0,10,1.5708);for(const s of[-.68,.68])cy(c,.09,.09,.4,M.steel,x,.22,s,8,1.5708-Math.sign(s)*.45)}
 for(const x of[0,len]){cy(c,.34,.34,1.5,M.steel,x,0,0,16,1.5708);for(const z of[-.8,.8])bx(c,.4,.4,.14,M.dark,x,0,z)}
 for(let i=0;i<len*2.4;i++){const s=.09+rnd()*.13;stone(c,i%3?M.ore:M.ore2,.5+rnd()*(len-1),.36+s*.4,(rnd()-.5)*.7,s,s*.7,s)}
 /* motor and gearbox at the head */
 bx(c,.7,.6,.55,M.blue,len-.1,0,1.3);cy(c,.27,.27,.8,M.dark,len-.95,0,1.3,14,0,0,1.5708);for(let i=0;i<5;i++)mesh(new THREE.TorusGeometry(.28,.02,5,14),M.steel,len-1.25+i*.14,0,1.3,c).rotation.y=1.5708;cy(c,.11,.11,.35,M.steel,len,0,.98,8,1.5708);
 for(let k=1;k<=3;k++){const t=k/3.4,x=a[0]+dx*t,z=a[2]+dz*t,y=a[1]+(b[1]-a[1])*t-.55,y0=height(x,z),px=-dz/flat,pz=dx/flat;
  for(const s of[-1,1]){bar(g,[x+px*s*1.3,y0,z+pz*s*1.3],[x+px*s*.75,y,z+pz*s*.75],.09,M.rust);bx(g,.5,.25,.5,M.conc,x+px*s*1.3,y0+.1,z+pz*s*1.3)}
  bar(g,[x+px*1.3,y0+.2,z+pz*1.3],[x-px*.8,y-.1,z-pz*.8],.045,M.rust);bar(g,[x-px*1.3,y0+.2,z-pz*1.3],[x+px*.8,y-.1,z+pz*.8],.045,M.rust)}}
function crusher(g){const M=mats();
 for(const x of[-2,2])for(const z of[-1.8,1.8]){bx(g,.28,4.6,.28,M.rust,x,2.3,z);bx(g,.8,.3,.8,M.conc,x,.15,z)}for(const z of[-1.8,1.8]){bar(g,[-2,.4,z],[2,3,z],.07,M.rust);bar(g,[2,.4,z],[-2,3,z],.07,M.rust)}
 bx(g,4.6,.2,4.2,M.steel,0,3.1,0);rail(g,[[-2.3,2.1],[-.8,2.1],[.8,2.1],[2.3,2.1],[2.3,.7],[2.3,-.7],[2.3,-2.1],[.8,-2.1],[-.8,-2.1],[-2.3,-2.1]],3.2,1);
 bx(g,2.2,1.7,2,M.orange,-.2,4.05,0);for(const z of[-1.15,1.15]){const w=cy(g,.95,.95,.2,M.dark,.3,4.2,z,20,1.5708);mesh(new THREE.TorusGeometry(.95,.1,6,24),M.steel,.3,4.2,z,g);for(let i=0;i<3;i++)bx(g,1.8,.12,.06,M.steel,.3,4.2,z+Math.sign(z)*.14,0,0,i*1.047)}
 const hop=mesh(new THREE.CylinderGeometry(1.9,.8,1.5,4,1,true),new THREE.MeshStandardMaterial({color:mats().rust.color,map:M.rust.map,roughness:.8,side:THREE.DoubleSide}),-.2,5.65,0,g);hop.rotation.y=.785;
 for(let i=0;i<22;i++)stone(g,M.ore,-.2+(rnd()-.5)*1.8,5.9+rnd()*.5,(rnd()-.5)*1.8,.18+rnd()*.2);
 bx(g,1.1,.9,1,M.blue,1.5,3.65,0);tube(g,[[1.5,4.1,.3],[1,4.7,.9],[.35,4.3,1.3]],.07,M.rubber);ladder(g,-2.45,0,3.2,0)}
function silo(g,r,h){const M=mats();cy(g,r,r,h,M.steel,0,h/2+1,0,24);mesh(new THREE.ConeGeometry(r*1.04,.8,24),M.rust,0,h+1.4,0,g);for(let y=1.1;y<h+1;y+=1.1)mesh(new THREE.TorusGeometry(r+.02,.05,5,28),M.rust,0,y,0,g).rotation.x=1.5708;
 for(let i=0;i<4;i++){const a=i*1.5708+.785;bx(g,.22,1.2,.22,M.dark,Math.cos(a)*r*.82,.6,Math.sin(a)*r*.82)}ladder(g,r+.12,.4,h+1,0);tube(g,[[-r,h*.7,0],[-r-.7,h*.55,0],[-r-.7,.6,0],[-r-2,.3,0]],.14,M.rust)}
/* a corrugated shed with door, windows and gable roof */
function shed(g,w,h,d,wall,roofM,open){const M=mats(),a=w/2,b=d/2;bx(g,w+.3,.2,d+.3,M.conc,0,.08,0);
 const pane=(x,y,z,pw,ph)=>{bx(g,pw+.16,ph+.16,.08,M.dark,x,y,z);const o=mesh(new THREE.PlaneGeometry(pw,ph),M.glass,x,y,z+Math.sign(z)*.05,g);o.castShadow=false;bx(g,.05,ph,.1,M.dark,x,y,z);bx(g,pw,.05,.1,M.dark,x,y,z)};
 bx(g,w,h,.14,wall,0,h/2,-b);for(const x of[-a,a]){bx(g,.14,h,d,wall,x,h/2,0);slab(g,[[-b,h],[b,h],[0,h+d*.22]],.14,wall,0).rotation.y=1.5708;g.children[g.children.length-1].position.set(x-.07,0,0)}
 if(open){bx(g,w,h*.22,.14,wall,0,h*.89,b);for(const x of[-a,-a/3,a/3,a])bx(g,.18,h,.18,M.rust,x,h/2,b);bx(g,2.6,.9,.9,M.old,-a*.55,.55,-b+.7);for(let i=0;i<9;i++)bx(g,.07,.5+rnd()*.4,.06,M.steel,-a*.8+i*.28,1.9,-b+.14);for(let i=0;i<3;i++)mesh(new THREE.TorusGeometry(.48,.2,8,18),M.rubber,a*.6,.3+i*.38,-b+.9,g).rotation.x=1.5708;bx(g,.9,1.3,.6,M.red,a*.2,.75,-b+.5)}
 else{bx(g,w,h,.14,wall,0,h/2,b);bx(g,1.2,2.2,.08,M.old,0,1.1,b+.09);cy(g,.05,.05,.1,M.chrome,.4,1.1,b+.16,8,1.5708);for(const x of[-a*.6,a*.6])pane(x,1.7,b+.1,1.1,.9)}
 for(const x of[-a*.5,a*.5])pane(x,1.7,-b-.1,1,.8);
 const sl=Math.hypot(b+.35,d*.22+.08),an=Math.atan2(d*.22,b);for(const s of[-1,1]){const r=new THREE.Group();r.position.set(0,h+d*.11+.08,s*(b+.3)/2);r.rotation.x=s*an;g.add(r);bx(r,w+.6,.08,sl,roofM,0,0,0);for(let x=-a-.2;x<=a+.2;x+=.45)bx(r,.09,.07,sl,roofM,x,.06,0)}
 bx(g,w+.6,.14,.2,M.dark,0,h+d*.22+.12,0);cy(g,.16,.16,.9,M.rust,a*.6,h+d*.2+.3,-b*.4,10);bar(g,[a+.1,h,b+.1],[a+.1,.2,b+.1],.05,M.dark);
 if(open){bx(g,.5,.14,.2,M.lamp,0,h*.76,b+.12)}else bx(g,.3,.2,.2,M.lamp,0,2.45,b+.15)}
function floodPole(g,x,z){const M=mats(),y=height(x,z);bar(g,[x,y,z],[x,y+7,z],.13,M.steel,8);bx(g,1.4,.12,.12,M.dark,x,y+6.9,z);for(const s of[-.55,.55]){bx(g,.45,.35,.3,M.dark,x+s,y+6.65,z);bx(g,.36,.26,.05,M.lamp,x+s,y+6.65,z+.17)}put(SOLID,{x,z,r:.35})}
function beacon(g,x,z){const M=mats(),y=height(x,z);bar(g,[x,y,z],[x,y+1.3,z],.07,M.dark);cy(g,.13,.13,.22,M.amber,x,y+1.42,z,10);cy(g,.17,.17,.07,M.dark,x,y+1.57,z,10)}
function drum(g,x,z,m,lay){const y=height(x,z),o=new THREE.Group();o.position.set(x,y+(lay?.42:.57),z);o.rotation.set(0,rnd()*6,lay?1.5708:0);g.add(o);cy(o,.4,.4,1.1,m,0,0,0,16);for(const s of[-.54,-.18,.18,.54])mesh(new THREE.TorusGeometry(.41,.022,5,18),mats().steel,0,s,0,o).rotation.x=1.5708;cy(o,.07,.07,.05,mats().dark,.2,.57,0,8)}
function powerLine(g,pts){const M=mats();let prev=null;for(const [x,z] of pts){const y=height(x,z);bar(g,[x,y,z],[x,y+8,z],.16,M.old,8);bx(g,1.8,.14,.14,M.old,x,y+7.6,z);const tips=[[x-.8,y+7.75,z],[x+.8,y+7.75,z]];for(const t of tips)cy(g,.06,.08,.18,M.white,t[0],t[1],t[2],8);
  if(prev)tips.forEach((t,i)=>{const p=prev[i],mid=[(p[0]+t[0])/2,(p[1]+t[1])/2-.7,(p[2]+t[2])/2];tube(g,[p,mid,t],.018,M.dark)});prev=tips;put(SOLID,{x,z,r:.4})}}
/* a layered cliff block */
function cliff(g,x,z,r,h,m1,m2,solid){const y=height(x,z);let t=0,i=0;
 /* a solid core with overlapping ledges around it, so it reads as one rock wall */
 const core=mesh(new THREE.CylinderGeometry(r*.5,r*.85,h*.92,9,3),m1,x,y+h*.44,z,g),p=core.geometry.attributes.position;for(let k=0;k<p.count;k++){const a=p.getX(k),b=p.getY(k),c=p.getZ(k),q=1+.2*Math.sin(a*2.1+b*1.3)*Math.cos(c*1.7+b*.9);p.setXYZ(k,a*q,b,c*q)}core.geometry.computeVertexNormals();
 while(t<h){const th=1.6+rnd()*1.8,s=r*(.95-.3*t/h)*(.85+rnd()*.25);const o=mesh(rockShape(2+(rnd()*2|0)),i%3?m1:m2,x+(rnd()-.5)*r*.3,y+t+th*.35,z+(rnd()-.5)*r*.3,g);o.scale.set(s,th*.9,s*(.8+rnd()*.3));o.rotation.y=rnd()*6;t+=th*.68;i++}
 for(let k=0;k<6;k++)stone(g,k%2?m1:m2,x+(rnd()-.5)*r*2.2,y+.3,z+(rnd()-.5)*r*2.2,.4+rnd()*.8);if(solid)put(SOLID,{x,z,r:r*.85})}
const offRoad=(x,z,m)=>{const n=nearPath(x,z);return !n.g||n.d>n.g.w+(m||0)};
/* ---------- the abandoned mine ---------- */
function buildMine(){const M=mats();
 /* headframe over the shaft */
 siteAt(322,-64,90,g=>{const x=322,z=-64,y=height(x,z);for(const u of[-1,1])for(const v of[-1,1]){bar(g,[x+u*2.6,y,z+v*2.6],[x+u*1.25,y+14,z+v*1.25],.17,M.rust,6);bx(g,1,.4,1,M.conc,x+u*2.6,y+.15,z+v*2.6)}
  const corner=(h,u,v)=>{const k=2.6-1.35*h/14;return[x+u*k,y+h,z+v*k]};
  for(const h of[2.8,6,9.2,12.2]){for(const s of[-1,1]){bar(g,corner(h,-1,s),corner(h,1,s),.09,M.rust);bar(g,corner(h,s,-1),corner(h,s,1),.09,M.rust);if(h<12){bar(g,corner(h,-1,s),corner(h+3,1,s),.055,M.rust);bar(g,corner(h,s,1),corner(h+3,s,-1),.055,M.rust)}}}
  bx(g,3.6,.25,3.6,M.steel,x,y+14.1,z);rail(g,[[x-1.7,z-1.7],[x+1.7,z-1.7],[x+1.7,z+1.7],[x-1.7,z+1.7],[x-1.7,z-1.7]],y+14.2,.9);
  for(const s of[-.55,.55]){mesh(new THREE.TorusGeometry(1.35,.12,8,26),M.rust,x,y+15.6,z+s,g);for(let i=0;i<4;i++)bx(g,2.6,.09,.09,M.rust,x,y+15.6,z+s,0,0,i*.785);bar(g,[x-.3,y+14.2,z+s],[x,y+15.6,z+s],.09,M.dark);bar(g,[x+1.35,y+15.6,z+s],[x+1.35,y+1,z+s*.4],.025,M.dark)}
  bx(g,1.5,2,1.5,M.rust,x+1.2,y+1.2,z);ladder(g,x-2.75,y,y+6,z);put(SOLID,{x,z,r:3})});
 /* loading bay: crusher, conveyor and the haul truck under its head */
 siteAt(326,-74,100,g=>{const c=model(g,334,-76,0);crusher(c);put(SOLID,{x:334,z:-76,r:3});const y=height(334,-76);
  conveyor(g,[332.2,y+2.2,-75],[315,height(314,-72)+8.6,-72]);
  const t=model(g,310.5,-72,.06);haulTruck(t);for(const d of[-3,0,3.2])put(SOLID,{x:310.5+d,z:-72,r:2.4});
  heap(g,318,-91,5.5,3.6,110,M.ore,M.ore2);heap(g,303,-90,4,2.6,70,M.ore2,M.stone);
  floodPole(g,303,-64);for(const [x,z] of[[300,-78],[319,-79],[340,-68]])beacon(g,x,z)});
 /* spoil heaps and the loader working them */
 siteAt(314,-52,80,g=>{heap(g,307,-53,5,3.2,100,M.ore,M.stone);const t=model(g,316,-54,3.02);loader(t);put(SOLID,{x:314.8,z:-54,r:2.2});put(SOLID,{x:318.6,z:-54.4,r:1.9});
  for(let i=0;i<90;i++){const x=298+rnd()*36,z=-62+rnd()*14;if(offRoad(x,z))stone(g,i%3?M.ore:M.stone,x,height(x,z)+.04,z,.06+rnd()*rnd()*.3)}});
 /* the line and its carts */
 siteAt(318,-42,80,g=>{track(g,[[300,-41],[314,-42],[330,-42.5]]);for(const [x,full] of[[305,true],[307.6,true],[310.2,false]]){const t=model(g,x,-41.4,0,.04);cart(t,full);put(SOLID,{x,z:-41.4,r:1.1})}
  for(const s of[-.5,.5])bar(g,[299.6,height(300,-41)+.3,-41+s],[299.6,height(300,-41)+.9,-41+s],.08,M.rust);bx(g,.16,.28,1.5,M.rust,299.6,height(300,-41)+.85,-41)});
 /* yard: guard house, workshop, store, tanks, the equipment truck */
 siteAt(346,0,95,g=>{let b=model(g,309,-2,3.14159);shed(b,4.4,2.8,3.6,M.white,M.rust);put(SOLID,{x:309,z:-2,r:2.4});
  bar(g,[309,height(309,-8)+1,-8],[309,height(309,-8)+2.8,-12.5],.07,M.red);bx(g,.3,1,.3,M.dark,309,height(309,-8)+.5,-8);
  b=model(g,360,4,3.14159);shed(b,11,4.2,7,M.rust,M.steel,true);for(const d of[-4,0,4])put(SOLID,{x:360+d,z:6,r:2});
  b=model(g,337,6,3.14159);shed(b,6,3,4.4,M.orange,M.rust);put(SOLID,{x:337,z:6,r:3});
  const t=model(g,348.5,0,.12);carrier(t);for(const d of[-2.2,1.8])put(SOLID,{x:348.5+d,z:0,r:1.5});
  for(const [x,z,r,h] of[[376,6,2.3,5.5],[382,1,1.6,4]]){b=model(g,x,z,0);silo(b,r,h);put(SOLID,{x,z,r:r+.3})}
  for(let i=0;i<14;i++)drum(g,352.5+rnd()*2.6,4+rnd()*4,[M.blue,M.rust,M.red,M.yellow][i%4],i%5===4);for(let i=0;i<6;i++)drum(g,314+rnd()*3,1+rnd()*2.5,i%2?M.rust:M.blue);
  for(let i=0;i<5;i++){const x=341+rnd()*3,z=1+rnd()*5,y=height(x,z);bx(g,1,.8,1,M.wood,x,y+.4,z,0,rnd()*3);for(const s of[.05,.75])bx(g,1.08,.08,1.08,M.old,x,y+s,z,0,rnd()*.1)}
  for(let i=0;i<8;i++)cy(g,.14,.14,4,M.rust,369.5+(i%4)*.34,height(369,9)+.15+(i>3?.28:0),9,10,1.5708);
  for(const x of[326,368])floodPole(g,x,11);for(const [x,z] of[[318,-13],[343,-13],[369,-9]])beacon(g,x,z);
  tube(g,[[373.7,height(374,6)+1.2,6],[369,height(369,9)+.7,9],[350,height(350,9)+.7,10],[342,height(342,8)+.9,8]],.13,M.rust);
  powerLine(g,[[300,13],[324,15],[348,16],[374,17]]);
  for(const [x,z] of[[330,13],[355,13]]){const y=height(x,z);for(const s of[-1.2,1.2])bar(g,[x+s,y,z],[x+s,y+1.6,z],.07,M.steel);bx(g,3,1.1,.1,M.yellow,x,y+1.9,z);for(let i=0;i<6;i++)bx(g,.2,1.05,.12,M.dark,x-1.25+i*.5,y+1.9,z,0,0,.6)}});
 /* fences, tall broken walls and rubble around the yard */
 siteAt(330,-60,140,g=>{const mesh2=(x1,z1,x2,z2)=>{const n=Math.round(Math.hypot(x2-x1,z2-z1)/2.6);for(let i=0;i<n;i++){const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n,X=x1+(x2-x1)*(i+1)/n,Z=z1+(z2-z1)*(i+1)/n,y=height(x,z),Y=height(X,Z),lean=rnd()<.2?(rnd()-.5)*.8:0;
     if(!offRoad(x,z,1)||!offRoad(X,Z,1))continue;bar(g,[x,y,z],[x+lean,y+2,z],.055,M.steel);if(rnd()<.18)continue;for(const h of[.35,1.1,1.85])bar(g,[x,y+h,z],[X,Y+h,Z],.022,M.rust,4);for(let k=1;k<6;k++){const t=k/6;bar(g,[x+(X-x)*t,y+(Y-y)*t+.35,z+(Z-z)*t],[x+(X-x)*t,y+(Y-y)*t+1.85,z+(Z-z)*t],.012,M.steel,3)}}};
  mesh2(298,-18,298,-34);mesh2(298,-48,298,-100);mesh2(300,19,386,21);
  for(let x=292;x<344;x+=7.5){const z=-110-rnd()*4;if(offRoad(x,z,7))cliff(g,x,z,4.6,8+rnd()*6,M.stone,M.ore2,true)}
  for(let i=0;i<150;i++){const x=300+rnd()*80,z=-105+rnd()*110;if(offRoad(x,z,.3))stone(g,i%4?M.stone:M.ore,x,height(x,z)+.02,z,.05+rnd()*rnd()*.34)}})
}
/* ---------- landmarks of the nine regions ---------- */
function latticeTower(g,x,z,h){const M=mats(),y=height(x,z),at=(t,u,v)=>{const k=1.9*(1-t)+.35*t;return[x+u*k,y+t*h,z+v*k]},n=9;
 for(let i=0;i<n;i++){const t=i/n,T=(i+1)/n,m=i%2?M.white:M.red;for(const [a,b] of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){bar(g,at(t,...a),at(T,...a),.09,m);bar(g,at(t,...a),at(T,...b),.04,m,4);bar(g,at(T,...a),at(T,...b),.04,m,4)}}
 bx(g,.85,.12,.85,M.steel,x,y+h,z);bar(g,[x,y+h,z],[x,y+h+3.5,z],.07,M.red);for(const [t,a] of[[.72,0],[.82,2.2],[.9,4]])bar(g,[x,y+t*h,z],[x+Math.cos(a)*1.34,y+t*h,z+Math.sin(a)*1.34],.04,M.steel,4);cy(g,.14,.14,.2,M.amber,x,y+h+3.6,z,8);for(const [t,a] of[[.72,0],[.82,2.2],[.9,4]]){const d=mesh(new THREE.SphereGeometry(.55,12,6,0,6.283,0,.9),M.white,x+Math.cos(a)*.8,y+t*h,z+Math.sin(a)*.8,g);d.rotation.set(1.5708*Math.sin(a),0,-1.5708*Math.cos(a))}
 bx(g,2,1.6,1.6,M.conc,x+2.6,y+.8,z);put(SOLID,{x,z,r:2.4})}
function lookout(g,x,z){const M=mats(),b=model(g,x,z,0);
 for(let r=0;r<5;r++)for(let i=0;i<9;i++){const u=-3+i*.75+(r%2)*.3;for(const s of[-2.4,2.4])bx(b,.72,.55,.5,(i+r)%3?M.stone:M.conc,u,.28+r*.55,s);if(i<7)for(const s of[-3,3])bx(b,.5,.55,.72,(i+r)%3?M.stone:M.conc,s,.28+r*.55,-2+i*.66)}
 bx(b,7.6,.22,6.4,M.wood,0,2.95,0);rail(b,[[-3.7,-3.1],[-1.8,-3.1],[0,-3.1],[1.8,-3.1],[3.7,-3.1],[3.7,-1],[3.7,1],[3.7,3.1],[1.8,3.1],[0,3.1],[-1.8,3.1],[-3.7,3.1],[-3.7,1],[-3.7,-1],[-3.7,-3.1]],3.05,1);
 const up=new THREE.Group();up.position.y=3.05;b.add(up);shed(up,5,2.6,3.8,M.old,M.rust);bx(b,1.1,1.9,.1,M.old,0,.95,2.68);for(let i=0;i<9;i++){const sy=.2+i*.33,sz=2.8-i*.45,foot=height(x+4.5,z+sz)-b.position.y-.1;bx(b,1,.14,.4,M.wood,4.5,sy,sz);if(sy-foot>.15)for(const e of[-.44,.44])bx(b,.09,sy-foot,.09,M.old,4.5+e,(sy+foot)/2,sz)}put(SOLID,{x,z,r:3.9})}
function bigSign(g,x,z,yaw){const M=mats(),b=model(g,x,z,yaw);for(const s of[-1.5,1.5]){cy(b,.17,.2,3.2,M.old,s,1.5,0,9);cy(b,0,.24,.3,M.old,s,3.25,0,9)}
 const t=canvasTex(256,160,c=>{c.fillStyle='#5b3d22';c.fillRect(0,0,256,160);for(let i=0;i<90;i++){c.strokeStyle=`rgba(${rnd()<.5?'30,18,8':'150,110,70'},.45)`;c.lineWidth=1+rnd()*2;const y=rnd()*160;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(80,y+rnd()*9-4,170,y+rnd()*9-4,256,y);c.stroke()}
  c.fillStyle='#241407';for(const y of[53,106])c.fillRect(0,y,256,3);c.fillStyle='#f3e6c4';c.textAlign='center';c.textBaseline='middle';c.font='bold 54px sans-serif';c.fillText('FATEH',128,42);c.fillText('GHOLLE',128,108);c.font='bold 22px sans-serif';c.direction='rtl';c.fillText('فاتح قله',128,143)});
 const face=new THREE.MeshStandardMaterial({map:t,roughness:.9});bx(b,3.2,1.9,.14,M.wood,0,2.1,0);for(const s of[1,-1]){const p=mesh(new THREE.PlaneGeometry(3,1.75),face,0,2.1,s*.085,b);if(s<0)p.rotation.y=Math.PI}put(SOLID,{x,z,r:1.6})}
function windmill(g,x,z){const M=mats(),y=height(x,z),h=11,at=(t,u,v)=>{const k=1.8*(1-t)+.35*t;return[x+u*k,y+t*h,z+v*k]},c=[[-1,-1],[1,-1],[1,1],[-1,1]];
 c.forEach((a,i)=>{const b=c[(i+1)%4];bar(g,at(0,...a),at(1,...a),.09,M.rust);for(let k=0;k<4;k++){bar(g,at(k/4,...a),at((k+1)/4,...b),.035,M.rust,4);bar(g,at((k+1)/4,...a),at((k+1)/4,...b),.045,M.rust,4)}});
 const w=new THREE.Group();w.position.set(x,y+h+.5,z+.8);g.add(w);for(let i=0;i<16;i++){const a=i*.3927,p=new THREE.Group();p.rotation.z=a;w.add(p);bx(p,.5,1.7,.05,i%5?M.steel:M.rust,0,1.55,0,0,.5);bar(p,[0,0,0],[0,2.4,0],.025,M.dark)}
 mesh(new THREE.TorusGeometry(2.35,.035,5,32),M.dark,0,0,0,w);mesh(new THREE.TorusGeometry(1.05,.035,5,24),M.dark,0,0,0,w);cy(w,.22,.22,.6,M.dark,0,0,-.2,10,1.5708);
 bar(g,[x,y+h+.5,z+.6],[x,y+h+.5,z-2.6],.06,M.dark);bx(g,.06,1.2,1.4,M.rust,x,y+h+.5,z-2.8);cy(g,1.6,1.7,1,M.steel,x+3.6,y+.5,z,20);cy(g,1.45,1.45,.05,mat(0x2f6f8f,{roughness:.05,metalness:.8}),x+3.6,y+1.02,z,20);put(SOLID,{x,z,r:2});put(SOLID,{x:x+3.6,z,r:1.9})}
function portal(g,x,z,a){const M=mats(),p=model(g,x,z,a),R=6.9;/* local x runs along the road */
 for(let i=0;i<=14;i++){const q=i/14*Math.PI,o=bx(p,1.1,1.15,1.5,i===7?M.stone:M.conc,0,Math.sin(q)*(R+.35),Math.cos(q)*(R+.35),Math.PI/2-q);mesh(rgeo(1.14,.1,.1,.02),M.dark,0,Math.sin(q)*(R-.25),Math.cos(q)*(R-.25),p)}
 for(const s of[-1,1]){for(let r=0;r<6;r++)for(let k=0;k<3;k++)bx(p,1.3,1.1,1.7,(r+k)%3?M.stone:M.conc,0,.55+r*1.13,s*(R+1.5+k*1.75)+(r%2)*.4*s);
  for(let k=0;k<6;k++){const zz=s*(5.9+.12*k),xx=Math.sign(x+46||1)*0;{const lx=2.2+k*1.15,lz=zz+s*.2,dy=height(x+Math.cos(a)*lx+Math.sin(a)*lz,z-Math.sin(a)*lx+Math.cos(a)*lz)-p.position.y;bx(p,.45,.8,1.1,k%2?M.white:M.red,lx,dy+.38,lz)}}lamps(p,.85,4.2,s*6.6,.2)}
 for(let r=0;r<9;r++)for(let k=-9;k<=9;k++){const z=k*.92+(r%2)*.45,y=.55+r*.95;if(y>2.6&&Math.hypot(y,z)>R+.95&&Math.abs(z)<R+1.2&&y<R+1.2)bx(p,1,.92,.9,(r+k&1)?M.stone:M.conc,-.1,y,z)}
 for(let k=-6;k<=6;k++)bx(p,1.4,.9,1.6,M.conc,0,R+1.45,k*1.62);bx(p,1.7,.25,21,M.stone,0,R+2,0);bx(p,.12,.5,1.4,M.amber,.8,R+.4,0);
 const t=canvasTex(128,128,c=>{c.fillStyle='#d8261c';c.beginPath();c.moveTo(64,4);c.lineTo(124,116);c.lineTo(4,116);c.closePath();c.fill();c.fillStyle='#ffd21f';c.beginPath();c.moveTo(64,24);c.lineTo(107,105);c.lineTo(21,105);c.closePath();c.fill();c.fillStyle='#181818';c.beginPath();c.arc(64,88,22,Math.PI,0);c.lineTo(86,101);c.lineTo(42,101);c.closePath();c.fill()});
 const sy=height(x+Math.cos(a)*9+Math.sin(a)*7,z-Math.sin(a)*9+Math.cos(a)*7)-p.position.y;bar(p,[9,sy-.1,7],[9,sy+2.5,7],.07,M.steel);const s=mesh(new THREE.PlaneGeometry(1.7,1.7),new THREE.MeshStandardMaterial({map:t,transparent:false,alphaTest:.5,side:THREE.DoubleSide,roughness:.6}),9,sy+3.1,7,p);s.rotation.y=Math.PI/2}
/* an old steel arch bridge high over the canyon road */
function archBridge(g,x,z,a){const M=mats(),p=model(g,x,z,a),L=17,D=13.5;/* local z spans the road */
 for(const s of[-1.6,1.6]){const pt=t=>[s,3.2+(D-4.4)*(1-t*t),t*L];let prev=pt(-1);for(let i=1;i<=16;i++){const t=-1+i/8,c=pt(t);bar(p,prev,c,.26,M.rust,8);bar(p,[s,D-.4,t*L],c,.11,M.rust);bar(p,[s,D-.4,(t-.125)*L],c,.07,M.rust,4);prev=c}
  bar(p,[s,D-.4,-L],[s,D-.4,L],.2,M.steel,8);for(let i=-16;i<=16;i+=2)bar(p,[s,D,i],[s,D+1,i],.05,M.steel);bar(p,[s,D+1,-L],[s,D+1,L],.06,M.steel)}
 for(let i=-L;i<L;i+=.8)bx(p,3.8,.14,.66,rnd()<.25?M.old:M.wood,0,D-.1,i+.4)
 for(let i=-8;i<=8;i+=2)bar(p,[-1.6,3.2+(D-4.4)*(1-i*i/64),i/8*L],[1.6,3.2+(D-4.4)*(1-i*i/64),i/8*L],.08,M.rust)}
function boat(g,x,z,yaw){const M=mats(),b=new THREE.Group();b.position.set(x,-.22,z);b.rotation.y=yaw;g.add(b);
 for(const s of[-1,1]){slab(b,[[-1.7,0],[1.2,0],[2.2,.65],[-1.8,.65]],.09,M.white,s*.75);bx(b,3.9,.09,.14,M.wood,.1,.68,s*.78)}bx(b,2.9,.09,1.5,M.blue,-.25,.02,0);bx(b,.09,.65,1.5,M.white,-1.74,.33,0);bx(b,1.3,.09,1.5,M.blue,1.7,.32,0,0,0,.58);
 for(const u of[-.9,.3])bx(b,.32,.08,1.45,M.wood,u,.46,0);bar(b,[.3,.6,-1.5],[-.4,.7,1.4],.035,M.wood);bx(b,.3,.55,.35,M.dark,-1.95,.6,0)}
function scatterKind(list,geo,m,cell){instanced(list,geo,m,(d,o,i)=>{d.position.set(o.x,(o.y!=null?o.y:height(o.x,o.z)),o.z);d.scale.setScalar(o.k);d.rotation.set(0,o.a!=null?o.a:i*2.1,0)},cell||80)}
function cactusGeo(){const out=[],c=0x4f7d3a,c2=0x5d8c42;
 const cap=(a,b,r,col_)=>{limb(out,a,b,r,r*.92,col_);out.push([new THREE.SphereGeometry(r*.95,8,5),col_,M(b[0],b[1],b[2])])};
 cap([0,0,0],[0,4.2,0],.34,c);for(const [s,y,h] of[[1,1.7,1.5],[-1,2.3,1.2]]){cap([0,y,0],[s*.85,y+.15,0],.22,c2);cap([s*.85,y,0],[s*.85,y+h,0],.22,c2)}return merge(out)}
function reedGeo(){const out=[],blade=new THREE.BufferGeometry();blade.setAttribute('position',new THREE.Float32BufferAttribute([-.03,0,0,.03,0,0,.1,1.3,.03],3));
 for(let i=0;i<12;i++){const x=(rnd()-.5)*.8,z=(rnd()-.5)*.8;out.push([blade,i%2?0x6f8f3a:0x8a9a48,M(x,0,z,1,.6+rnd()*.6,1,(rnd()-.5)*.4,rnd()*6,(rnd()-.5)*.4)]);if(i%4===0)out.push([new THREE.CylinderGeometry(.04,.04,.22,6),0x6a4222,M(x,.9+rnd()*.25,z)])}return merge(out)}
function buildLandmarks(){const M=mats();
 /* summit road: radio tower, stone lookout, the name board and round boulders */
 siteAt(-90,-400,230,g=>{latticeTower(g,-97,-401,22);lookout(g,-83,-401)});
 siteAt(152,-384,90,g=>{bigSign(g,153,-384,-1.2);for(const [x,z,r] of[[160,-390,2.2],[157,-394,1.4],[146,-388,1],[118,-392,2.4],[100,-404,1.8],[64,-430,2.6],[20,-430,2],[128,-352,1.7]])if(offRoad(x,z,r*.6)){stone(g,M.stone,x,height(x,z)+r*.45,z,r,r*.75,r*.9);stone(g,M.conc,x+r*.8,height(x,z)+r*.15,z+r*.5,r*.45);put(SOLID,{x,z,r:r*.85})}});
 /* desert: wind pump, red mesas, saguaros */
 siteAt(250,196,150,g=>{windmill(g,250,197)});
 for(const [x,z,r,h] of[[175,175,9,17],[190,150,5,11],[382,108,11,20],[405,135,6,13],[380,318,8,15],[160,340,7,14],[420,262,7,16],[262,420,9,14]])if(offRoad(x,z,r+4))siteAt(x,z,260,g=>{cliff(g,x,z,r,h,M.redrock,M.redrock2,true);cliff(g,x+r*.8,z+r*.5,r*.5,h*.55,M.redrock3,M.redrock,true)});
 {const list=[];for(let i=0;i<900&&list.length<170;i++){const x=130+rnd()*305,z=-20+rnd()*455;if(desertW(x,z)>.6&&offRoad(x,z,4)&&height(x,z)>-.5&&Math.hypot(x-MINE.x,z-MINE.z)>85){const o={x,z,k:.55+rnd()*.7,y:height(x,z)-.1};list.push(o);put(SOLID,{x,z,r:.45})}}
  scatterKind(list,cactusGeo(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85}),90)}
 /* snow: capped boulders and drifts along the white roads */
 siteAt(240,-320,190,g=>{for(const P0 of PATHS)if(P0[0]==='snow'){const pts=P0[2];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=4;d<len;d+=7){const s=rnd()<.5?-1:1,off=P0[1]+1.4+rnd()*3,x=a[0]+(b[0]-a[0])*d/len-(b[1]-a[1])/len*s*off,z=a[1]+(b[1]-a[1])*d/len+(b[0]-a[0])/len*s*off;if(!offRoad(x,z,.8))continue;const y=height(x,z);
      if(rnd()<.4){const r=.5+rnd()*1.1;stone(g,M.stone,x,y+r*.35,z,r,r*.7,r);const c=mesh(rockShape(2),M.snow,x,y+r*.82,z,g);c.scale.set(r*.82,r*.3,r*.82);put(SOLID,{x,z,r:r*.8})}else{const o=mesh(rockShape(3),M.snow,x,y-.1,z,g);o.scale.set(1.3+rnd(),.35+rnd()*.3,.8+rnd()*.6);o.rotation.y=Math.atan2(-(b[1]-a[1]),b[0]-a[0])}}}}});
 /* lake: a boat at the dock, shore stones and reeds */
 siteAt(-250,318,150,g=>{boat(g,-250.5,314.6,.15);boat(g,-243,322.2,3.3);for(let i=0;i<150;i++){const a=rnd()*6.283,d=LAKE2.r+.5+rnd()*4,x=LAKE2.x+Math.cos(a)*d,z=LAKE2.z+Math.sin(a)*d;if(offRoad(x,z,.5))stone(g,i%3?M.stone:M.conc,x,height(x,z)+.05,z,.15+rnd()*rnd()*1.1)}});
 {const list=[];for(let i=0;i<700&&list.length<260;i++){const a=rnd()*6.283,d=LAKE2.r-2.5+rnd()*4.5,x=LAKE2.x+Math.cos(a)*d,z=LAKE2.z+Math.sin(a)*d;if(offRoad(x,z,1)&&Math.abs(z-318)>5)list.push({x,z,k:.6+rnd()*.7,y:Math.max(-.6,height(x,z))-.05})}
  scatterKind(list,reedGeo(),new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.9}),60)}
 /* stone portals on both mouths of the tunnel */
 {const a=Math.atan2(6,-92),c=Math.cos(a),s=Math.sin(a);siteAt(-46,-339,170,g=>{portal(g,-46+c*17,-339-s*17,a);portal(g,-46-c*17,-339+s*17,a+Math.PI);
   for(const e of[-1,1])for(const side of[-1,1])for(const off of[9.4,11.2,13]){const x=-46+c*17.2*e+s*side*off,z=-339-s*17.2*e+c*side*off;put(SOLID,{x,z,r:1})}})}
 /* canyon: layered red walls, broken rubble and the old bridge */
 {const pts=PATHS[2][2];for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len;
   siteAt((a[0]+b[0])/2,(a[1]+b[1])/2,190,g=>{for(let d=4;d<len;d+=10)for(const s of[-1,1]){const off=13+rnd()*3,x=a[0]+ux*d-uz*s*off,z=a[1]+uz*d+ux*s*off;if(offRoad(x,z,6)&&Math.hypot(x-MINE.x,z-MINE.z)>72&&Math.hypot(x-PIT.x,z-PIT.z)>PIT.r+8)cliff(g,x,z,3.6+rnd()*1.6,7+rnd()*8,M.redrock,rnd()<.5?M.redrock2:M.redrock3,true)}})}
  const a=pts[3],b=pts[4],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2;siteAt(x,z,220,g=>archBridge(g,x,z,Math.atan2(b[0]-a[0],b[1]-a[1])+Math.PI/2))}
}
/* ---------- tall layered pines: detailed near, light far away ---------- */
function pineGeo(tiers,spikes,snow){const P0=[],C=[],tri=(a,b,c,ca,cb,cc)=>{P0.push(...a,...b,...c);C.push(ca.r,ca.g,ca.b,cb.r,cb.g,cb.b,cc.r,cc.g,cc.b)};
 const bark=col(0x4a3222),dark=col(0x1b3a26),mid=col(0x2e5a36),tip=col(snow?0xf2f7fb:0x487a40),top=col(snow?0xdbe8f0:0x2a5232);
 for(let i=0;i<6;i++){const a=i*1.047,b=a+1.047,p=(q,r,y)=>[Math.cos(q)*r,y,Math.sin(q)*r];tri(p(a,.34,0),p(a,.06,6.4),p(b,.34,0),bark,bark,bark);tri(p(b,.34,0),p(a,.06,6.4),p(b,.06,6.4),bark,bark,bark)}
 for(let t=0;t<tiers;t++){const f=t/(tiers-1),y=1.55+f*5.4,R=2.25*(1-f*.8)+.12,hh=1.7-f*.55,n=spikes,rot=t*.61;
  const ring=[];for(let i=0;i<n*2;i++){const a=rot+i/(n*2)*6.2832,r=i%2?R*(.55+rnd()*.1):R*(.9+rnd()*.22);ring.push([Math.cos(a)*r,y-(i%2?0:.28+rnd()*.14),Math.sin(a)*r])}
  for(let i=0;i<n*2;i++){const a=ring[i],b=ring[(i+1)%(n*2)];tri([0,y+hh,0],b,a,top,(i+1)%2?mid:tip,i%2?mid:tip);tri([0,y+.25,0],a,b,dark,dark,dark)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g}
function pineForest(list){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true,side:THREE.DoubleSide});
 const white=o=>warp(o.x,o.z)[1]<-95&&o.x>-95||o.z<-235;
 for(const snow of[false,true]){const part=list.filter(o=>white(o)===snow);
  for(const [lod,geo] of[[1,pineGeo(9,8,snow)],[2,pineGeo(3,6,snow)]]){const n=veg.length;instanced(part,geo,m,(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)-.1,o.z);d.scale.set(o.k,o.k*(.9+(i%5)*.07),o.k);d.rotation.set(0,i*1.7,0)},48);for(let i=n;i<veg.length;i++)veg[i].lod=lod}}}
/* ---------- worn surfaces on every road: ruts, tread marks, loose stones, painted lines ---------- */
/* height of the drawn ground, which is a 2 m grid */
function meshY(x,z){const gx=Math.floor((x+450)/2),gz=Math.floor((z+450)/2),x0=gx*2-450,z0=gz*2-450,u=(x-x0)/2,v=(z-z0)/2,a=height(x0,z0),b=height(x0,z0+2),c=height(x0+2,z0+2),d=height(x0+2,z0);
 return u+v<=1?a+(d-a)*u+(b-a)*v:c+(b-c)*(1-u)+(d-c)*(1-v)}
function roadTex(kind){const t=canvasTex(256,512,(g,W,H)=>{g.clearRect(0,0,W,H);
 if(kind==='asphalt'){g.fillStyle='#e8b820';for(const x of[118,132])g.fillRect(x,0,6,H);g.fillStyle='#e6e6e0';for(const x of[20,230])g.fillRect(x,0,5,H);for(let i=0;i<900;i++){g.clearRect(rnd()*W,rnd()*H,2+rnd()*3,2+rnd()*5)}return}
 /* two wheel tracks with chevron tread */
 for(const cx of[78,178]){for(let y=0;y<H;y+=4){const off=Math.sin(y/H*6.283*2+cx)*6;g.fillStyle='rgba(40,24,12,.34)';g.fillRect(cx-23+off,y,46,4)}
  for(let y=0;y<H;y+=16){const off=Math.sin(y/H*6.283*2+cx)*6;g.strokeStyle='rgba(20,12,6,.6)';g.lineWidth=5;g.beginPath();g.moveTo(cx-17+off,y);g.lineTo(cx+off,y+8);g.lineTo(cx+17+off,y);g.stroke()}
  for(const s of[-1,1])for(let y=0;y<H;y+=5){g.fillStyle=`rgba(196,166,120,${.2+rnd()*.3})`;g.beginPath();g.arc(cx+s*27+Math.sin(y/H*12.566+cx)*6+rnd()*5,y,2+rnd()*4,0,7);g.fill()}}
 /* loose stones and clods, thickest down the middle and along the ragged edges */
 for(let i=0;i<620;i++){const where=rnd(),x=where<.3?110+rnd()*36:where<.65?8+rnd()*42:where<.95?206+rnd()*42:rnd()*W,y=rnd()*H,r=1+rnd()*rnd()*5;
  g.fillStyle='rgba(25,18,10,.5)';g.beginPath();g.arc(x+1.5,y+1.5,r,0,7);g.fill();const v=90+rnd()*110|0;g.fillStyle=`rgba(${v},${v*.9|0},${v*.76|0},.9)`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
 t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
function roadSurfaces(){const mk=(map,c,o)=>new THREE.MeshStandardMaterial({map,color:col(c),transparent:true,opacity:o,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.95});
 const ruts=roadTex('dirt'),lines=roadTex('asphalt'),kinds={dirt:mk(ruts,0xf0dcc0,.95),rough:mk(ruts,0xd8ccbc,.9),mud:mk(ruts,0x9a7858,1),sand:mk(ruts,0xffe6b4,.55),snow:mk(ruts,0xaec4da,.75),asphalt:mk(lines,0xffffff,.9)},pebbles=[];
 for(const [s,w,pts,o] of PATHS){if(o&&o.bridge)continue;const m=kinds[s];if(!m)continue;let along=0,P0=[],UV=[],I=[],rows=0,sx=0,sz=0;
  const flush=()=>{if(rows>1){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();
     const r=new THREE.Mesh(g,m);r.receiveShadow=true;r.userData.solo=true;r.renderOrder=1;scene.add(r);veg.push({m:r,x:sx/rows,z:sz/rows,far:135})}P0=[];UV=[];I=[];rows=0;sx=sz=0};
  for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(len/1.6),ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len;
   for(let k=i>1?1:0;k<=n;k++){const d=len*k/n,cx=a[0]+ux*d,cz=a[1]+uz*d,half=w*(s==='asphalt'?.95:.78+.16*Math.sin((along+d)*.11)+.08*Math.sin((along+d)*.37)),wob=s==='asphalt'?0:Math.sin((along+d)*.17)*.45,cols=7;
    for(let j=0;j<cols;j++){const f=j/(cols-1)*2-1,x=cx-uz*(f*half+wob),z=cz+ux*(f*half+wob);P0.push(x,meshY(x,z)+.045,z);UV.push(j/(cols-1),(along+d)/(s==='asphalt'?9:11))}
    if(rows)for(let j=0;j<cols-1;j++){const q=(rows-1)*cols+j;I.push(q,q+1,q+cols,q+1,q+cols+1,q+cols)}rows++;sx+=cx;sz+=cz;
    if(s!=='asphalt'&&s!=='snow')for(const e of[-1,1])if(rnd()<.55){const off=half*(.9+rnd()*.35),x=cx-uz*e*off+(rnd()-.5),z=cz+ux*e*off+(rnd()-.5);pebbles.push({x,z,k:.05+rnd()*rnd()*.24})}
    if(rows>=20){flush();k--;if(k<0)k=0}}
   along+=len}
  flush()}
 const n=veg.length;instanced(pebbles,new THREE.DodecahedronGeometry(1,0),mat(0x8a8074,{flatShading:true,roughness:.95}),(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.k*.25,o.z);d.scale.set(o.k,o.k*.65,o.k);d.rotation.set(i,i*2,0)},48);for(let i=n;i<veg.length;i++)veg[i].far=80}
function detailWorld(){buildMine();buildLandmarks();roadSurfaces()}
/* everything built at one place is merged into a few meshes and hidden when far away */
const sites=[];
function buildPlaces(){
 const wood=mat(0x7a5433),old=mat(0x5d4a38),dark=mat(0x2c2a28),rust=mat(0x8a4a24,{roughness:.75,metalness:.35}),tin=mat(0x6f7a7c,{roughness:.55,metalness:.5}),stone=mat(0x8b8175,{flatShading:true}),red=mat(0xb8392a),
  cloth=mat(0x58704a,{side:THREE.DoubleSide}),white=mat(0xe8e4d8),ice=mat(0xcfefff,{roughness:.12,metalness:.3,transparent:true,opacity:.86}),layer=[0xa98563,0x94704f,0xbd9a72].map(c=>mat(c,{flatShading:true}));
 const rg=rockGeo(3,true),plain=new THREE.IcosahedronGeometry(1,1),pp=plain.attributes.position;
 for(let i=0;i<pp.count;i++){const x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i),k=1+.26*Math.sin(x*7+y*11+z*5);pp.setXYZ(i,x*k,y*k,z*k)}plain.computeVertexNormals();
 let g,gx,gz;
 const site=(x,z,r,build)=>{g=new THREE.Group();gx=x;gz=z;scene.add(g);build(x,z);fuse(g);sites.push({m:g,x,z,r})};
 const B=(w,h,d,m,x,y,z,ry,rz)=>{const o=box(w,h,d,m,x,y,z,g);o.rotation.set(0,ry||0,rz||0);return o};
 const Cy=(r0,r1,l,m,x,y,z,n)=>mesh(new THREE.CylinderGeometry(r0,r1,l,n||10),m,x,y,z,g);
 const boulder=(m,x,y,z,sx,sy,sz,ry)=>{const o=mesh(plain,m,x,y,z,g);o.scale.set(sx,sy,sz);o.rotation.y=ry||0;return o};
 /* a point turned around a centre */
 const at=(cx,cz,a,dx,dz)=>[cx+dx*Math.cos(a)+dz*Math.sin(a),cz-dx*Math.sin(a)+dz*Math.cos(a)];
 const low=(x,z,a,w,d)=>Math.min(...[[-w,-d],[w,-d],[-w,d],[w,d]].map(([u,v])=>height(...at(x,z,a,u/2,v/2))));
 const cabin=(x,z,a,m,roofM)=>{const y=low(x,z,a,6,5);B(6,3,5,m||wood,x,y+1.5,z,a);for(const s of[-1,1]){const [px,pz]=at(x,z,a,0,s*1.45);const o=B(6.6,.18,3.3,roofM||old,px,y+3.75,pz,a);o.rotation.set(s*.55,a,0,'YXZ')}
  {const [px,pz]=at(x,z,a,0,2.55);B(1.1,2,.12,dark,px,y+1,pz,a)}for(const u of[-2,2]){const [px,pz]=at(x,z,a,u,2.55);B(1,.9,.1,dark,px,y+1.7,pz,a)}
  {const [px,pz]=at(x,z,a,2,-1);B(.6,1.6,.6,stone,px,y+4,pz,a)}put(SOLID,{x,z,r:3.1})};
 const tower=(x,z)=>{const y=height(x,z);for(const [u,v] of[[-1,-1],[1,-1],[-1,1],[1,1]]){const o=Cy(.14,.2,9,old,x+u*1.6,y+4.4,z+v*1.6,6);o.rotation.set(-v*.07,0,u*.07)}
  for(const h of[2.6,5.4]){B(3.6,.12,.14,old,x,y+h,z-1.55,0);B(3.6,.12,.14,old,x,y+h,z+1.55,0)}B(3.6,.2,3.6,wood,x,y+8.8,z);for(const s of[-1.75,1.75]){B(3.6,.9,.1,wood,x,y+9.4,z+s);B(.1,.9,3.6,wood,x+s,y+9.4,z)}Cy(0,3,1.6,old,x,y+11.6,z,4).rotation.y=.785;
  for(const u of[-1.6,1.6])for(const v of[-1.6,1.6])B(.12,2,.12,old,x+u,y+10.2,z+v);put(SOLID,{x,z,r:2.2})};
 const fence=(x1,z1,x2,z2,broken)=>{const n=Math.max(1,Math.round(Math.hypot(x2-x1,z2-z1)/2.6)),a=Math.atan2(-(z2-z1),x2-x1);for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,z=z1+(z2-z1)*i/n,y=height(x,z),bad=broken&&rnd()<.3;
   B(.16,1.2,.16,old,x,y+.55,z,a,bad?rnd()-.5:0);if(i<n&&!bad){const mx=x+(x2-x1)/n/2,mz=z+(z2-z1)/n/2;for(const h of[.5,.95])B(Math.hypot(x2-x1,z2-z1)/n,.09,.07,old,mx,height(mx,mz)+h,mz,a,broken&&rnd()<.2?.25:0)}}};
 const sign=(x,z,a,text,warn)=>{const y=height(x,z),t=canvasTex(256,96,c=>{c.fillStyle=warn?'#e0a010':'#5a3d22';c.fillRect(0,0,256,96);c.strokeStyle=warn?'#201400':'#d8c49a';c.lineWidth=6;c.strokeRect(5,5,246,86);c.fillStyle=warn?'#201400':'#f2e6c8';c.font='bold 38px sans-serif';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText(text,128,50)});
  B(.14,1.7,.14,old,x,y+.8,z);const o=mesh(new THREE.PlaneGeometry(1.9,.72),new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide,roughness:.8}),x,y+1.9,z,g);o.rotation.y=a};
 const truck=(x,z,a)=>{const t=model(g,x,z,a,-.12);carrier(t);const M0=mats();t.traverse(o=>{if(o.isMesh&&(o.material===M0.blue||o.material===M0.glass))o.material=M0.rust});t.rotation.z=.04;for(const d of[-2,1.7])put(SOLID,{x:x+Math.cos(a)*d,z:z-Math.sin(a)*d,r:1.4})};
 const barrels=(x,z,n)=>{for(let i=0;i<n;i++){const px=x+(rnd()-.5)*3,pz=z+(rnd()-.5)*3,y=height(px,pz),o=Cy(.4,.4,1.1,i%2?rust:tin,px,y+.55,pz,10);if(i%3===2){o.rotation.z=Math.PI/2;o.position.y=y+.4}}};
 const tent=(x,z,a)=>{const y=height(x,z),o=Cy(1.5,1.5,2.8,cloth,x,y+.35,z,3);o.rotation.set(0,a,Math.PI/2,'YXZ');o.rotation.x=Math.PI/2*0;const [px,pz]=at(x,z,a,1.8,.9);const flap=B(1.3,.06,1.1,cloth,px,y+.12,pz,a+.6,.12);flap.castShadow=false};
 const fireRing=(x,z)=>{const y=height(x,z);for(let i=0;i<9;i++)boulder(stone,x+Math.cos(i*.7)*.9,y+.08,z+Math.sin(i*.7)*.9,.24,.18,.24,i);for(const a of[0,1.9])B(1.2,.14,.14,dark,x,y+.12,z,a)};

 /* the broken bridge: single planks, beams, posts, a gap in the middle */
 site(220,250,60,()=>{for(const d of DECKS.filter(d=>d.x===220)){for(let z=d.z0+.4;z<d.z1;z+=.8){const y=deckAt(220,z),broken=rnd()<.09&&Math.abs(z-250)>4;B(broken?4.1:6.6,.16,.66,rnd()<.3?old:wood,broken?218.9:220+(rnd()-.5)*.12,y-.09,z,(rnd()-.5)*.03,broken?.04:0)}
    for(const s of[-2.6,2.6]){for(let z=d.z0;z<d.z1-.5;z+=2){const y=deckAt(220,z+1),o=B(.34,.42,2.1,old,220+s,y-.42,z+1);o.rotation.x=-Math.atan((d.y1-d.y0)/(d.z1-d.z0))}
     for(let z=d.z0;z<=d.z1;z+=3.6){const y=deckAt(220,Math.min(d.z1,z));B(.18,1.2,.18,old,220+s*1.3,y+.5,z,0,rnd()<.2?.3:0);const b=height(220+s,z);if(y-b>1.5){B(.36,y-b,.36,old,220+s,(y+b)/2-.3,z);B(.14,(y-b)*1.1,.14,old,220+s*.5,(y+b)/2-.4,z,0,s*.35)}}
     for(let z=d.z0;z<d.z1-3;z+=3.6)if(rnd()<.7)B(.08,.08,3.6,old,220+s*1.3,deckAt(220,z+1.8)+1,z+1.8)}}
   for(let i=0;i<3;i++){const o=B(3+rnd()*2,.14,.6,old,219+rnd()*2,deckAt(220,247)-1.4-i,249+i*1.2,rnd(),.7-rnd()*1.4)}
   sign(214,232,0,'پل شکسته! با سرعت بپر',true);sign(226,268,Math.PI,'خطر سقوط',true)});

 /* the summit: viewing platform, parking, flag and big rocks */
 site(-72,-396,200,()=>{const y=height(-70,-398);B(9,.3,7,wood,-68,y+.55,-401);for(let x=-72;x<=-64;x+=2){B(.2,1.6,.2,old,x,y+1.4,-404.4);for(const h of[1.3,2])if(x<-64)B(2,.09,.09,old,x+1,y+h,-404.4)}for(let x=-72;x<=-64;x+=4)for(const z of[-404,-398])B(.3,1.6,.3,old,x,y-.2,z);
  Cy(.06,.09,1.3,dark,-66,y+1.35,-403,6);const t=Cy(.14,.2,1,rust,-66,y+2.1,-403.1,8);t.rotation.x=1.35;
  for(let i=0;i<7;i++){const x=-82+i*3.2,z=-378+Math.sin(i)*.6;Cy(.22,.22,2,old,x,height(x,z)+.22,z,8).rotation.z=Math.PI/2}
  Cy(.14,.14,8,white,-58,height(-58,-396)+4,-396,8);B(3,1.8,.1,red,-56.4,height(-58,-396)+7,-396);sign(-84,-384,.5,'قله‌ی عقاب');
  for(const [x,z,r] of[[-54,-432,4.5],[-82,-416,6],[-96,-410,3.5],[-44,-394,3],[-108,-398,4]]){boulder(layer[1],x,height(x,z)+r*.3,z,r,r*1.1,r*.9,r);put(SOLID,{x,z,r:r*.85})}});

 /* rock tunnel on the mountain road */
 site(-46,-339,80,()=>{const a=Math.atan2(-(-342- -336),-92-0),len=30;for(let d=-len/2;d<=len/2;d+=2.6){const [cx,cz]=at(-46,-339,a,d,0),y=height(cx,cz);
   for(let q=0;q<=8;q++){const t=q/8*Math.PI,[px,pz]=at(cx,cz,a,0,Math.cos(t)*8.4);boulder(layer[q%2],px,y+Math.sin(t)*7.4,pz,2.1+rnd()*.5,1.7+rnd()*.5,2.1,rnd()*6)}
   for(const s of[-1,1]){const [px,pz]=at(cx,cz,a,0,s*8.8);put(SOLID,{x:px,z:pz,r:2})}if(Math.abs(d)<1.4){const [px,pz]=at(cx,cz,a,0,0);boulder(new THREE.MeshBasicMaterial({color:0xffdf9a}),px,y+5.6,pz,.18,.12,.18)}}});

 /* hidden waterfall: rock walls, falling water, a pool */
 site(-408,-24,90,()=>{const y=height(-404,-24);for(let i=-5;i<=5;i++){const h=9+Math.cos(i*.5)*5+rnd()*2,z=-24+i*3.2,x=-417+Math.abs(i)*.7;boulder(layer[1],x-1,y+h*.35,z,3.4,h*.7,2.6,i);boulder(stone,x+1,y+1,z+1.3,2,2.2,1.8,i*2);put(SOLID,{x:x+1,z,r:2.4})}
  const ft=tex(1,120);ft.repeat.set(2,5);const fm=new THREE.MeshBasicMaterial({color:0xcdeeff,map:ft,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false});falls.push(ft);
  for(const [w,dx,dz] of[[3.6,0,0],[1.6,.5,3]]){const o=mesh(new THREE.PlaneGeometry(w,13),fm,-413+dx,y+6,-24+dz,g);o.rotation.y=Math.PI/2;o.castShadow=false;o.userData.solo=true}
  sign(-397,-8,.9,'آبشار پنهان')});
 pond(-408,-24,6.5,height(-404,-24)+.12);
 const soft=canvasTex(64,64,c=>{const r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,64,64)});
 for(let i=0;i<8;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:soft,transparent:true,depthWrite:false,opacity:.45}));s.position.set(-411+rnd()*4,height(-404,-24)+.8+rnd()*2,-28+rnd()*9);s.scale.setScalar(3+rnd()*3);scene.add(s);mist.push(s);sites.push({m:s,x:-408,z:-24,r:60})}

 /* the old camp nobody came back to */
 site(-240,-292,50,()=>{tent(-243,-295,.6);tent(-231,-297,2.1);fireRing(-237,-289);truck(-248,-282,1.1);barrels(-228,-284,5);
  for(let i=0;i<6;i++){const x=-240+rnd()*14-7,z=-290+rnd()*14-7;B(.8,.5,.6,old,x,height(x,z)+.2,z,rnd()*3,rnd()*.4)}sign(-226,-276,-.8,'کمپ شکارچیان');fence(-254,-298,-240,-306,true)});

 /* the stone arch over the desert track */
 site(355,197,130,()=>{const a=Math.atan2(-(206-188),388-322),base2=height(355,197);for(const s of[-1,1]){const [x,z]=at(355,197,a,0,s*9.5),y=height(x,z);for(let k=0;k<6;k++)boulder(layer[k%3],x+(rnd()-.5),y+1+k*1.5,z+(rnd()-.5),3.2-k*.2,1.1,3-k*.18,rnd()*6);put(SOLID,{x,z,r:3})}
   for(let q=1;q<12;q++){const t=q/12*Math.PI,[x,z]=at(355,197,a,0,Math.cos(t)*9);for(let k=0;k<2;k++)boulder(layer[(q+k)%3],x+(rnd()-.5),base2+8.4+Math.sin(t)*3.6+k*1.3,z+(rnd()-.5),2.4,.9,2.2,rnd()*6)}});

 /* desert ruins */
 site(285,300,90,()=>{const y=height(280,300);for(const [x,z,w,a,h] of[[276,296,8,0,3],[276,306,5,0,1.6],[272,301,10,Math.PI/2,2.4],[284,303,5,Math.PI/2,1.2]]){B(w,h,.7,layer[2],x,y+h/2-.2,z,a);put(SOLID,{x,z,r:1.6})}for(let i=0;i<9;i++)boulder(layer[2],276+rnd()*12-6,y+.2,302+rnd()*12-6,.7,.45,.6,i);truck(296,312,.9);sign(262,292,1.2,'کاروانسرای ویران')});

 /* frozen country: frozen waterfall, cabins, poles along the ice */
 site(305,-388,140,()=>{for(let i=-5;i<=5;i++){const x=305+i*3,h=12+Math.cos(i*.6)*5,y=height(x,-386);boulder(stone,x,y+h*.3,-389,2.6,h*.62,3,i);for(let k=0;k<3;k++){const o=Cy(.15,.55+rnd()*.4,h*(.55+rnd()*.35),ice,x-1+k,y+h*.4,-385.4-rnd(),7);o.castShadow=false}put(SOLID,{x,z:-387,r:2})}
   for(let i=0;i<14;i++){const q=i*.45,x=ICE2.x+Math.cos(q)*(ICE2.r+2),z=ICE2.z+Math.sin(q)*(ICE2.r+2);if(nearPath(x,z).d>6)B(.14,1.8,.14,i%2?red:white,x,height(x,z)+.9,z)}
   cabin(246,-322,.9,old,white);cabin(232,-336,.7,old,white);sign(262,-302,-.6,'دریاچه‌ی یخ: آهسته')});

 /* the great lake: dock, ranger station, watchtower */
 site(-222,322,130,()=>{const y=height(-222,318);for(let i=0;i<12;i++){const x=-231-i*1.4;B(1.3,.18,3,i%3?wood:old,x,.42,318);if(i%3===0)for(const s of[-1.3,1.3])B(.25,3,.25,old,x,-.9,318+s)}
   cabin(-212,344,-1.9,wood,red);tower(-206,306);sign(-220,336,-1.6,'ایستگاه محیط‌بانی');fence(-204,352,-222,360);fireRing(-214,326);tent(-210,322,.3)});

 /* forest valley: ranger hut, tower, wooden bridge over the rocky stream */
 site(-345,85,130,()=>{cabin(-322,78,-.4,wood,old);tower(-372,-62);sign(-346,62,0,'دره‌ی جنگل');
   const d=DECKS.find(d=>d.x===-352);for(let z=d.z0+.4;z<d.z1;z+=.8)B(6.4,.16,.66,rnd()<.3?old:wood,-352,deckAt(-352,z)-.09,z,(rnd()-.5)*.03);for(const s of[-3.3,3.3]){for(let z=d.z0;z<=d.z1;z+=3.5){const y=deckAt(-352,Math.min(z,d.z1));B(.18,1.1,.18,old,-352+s,y+.45,z)}B(.1,.1,d.z1-d.z0,old,-352+s,deckAt(-352,(d.z0+d.z1)/2)+.95,(d.z0+d.z1)/2)}
   for(let x=-438;x<-290;x+=3.2)for(const s of[-1,1]){const z=STREAM(x)+s*(2.8+rnd());if(Math.abs(x+352)>5)boulder(stone,x,height(x,z)+.1,z,.4+rnd()*.7,.3+rnd()*.4,.4+rnd()*.6,rnd()*6)}});
 {const rows=[];for(let x=-440;x<=-288;x+=3){const z=STREAM(x),dz=18*.03*Math.cos(x*.03),l=Math.hypot(1,dz);rows.push({x,y:height(x,z)+.45,z,dx:-2.4*dz/l,dz:2.4/l,speed:.7,rapid:.3})}ribbon(rows,4)}

 /* lakes */
 pond(LAKE2.x,LAKE2.z,LAKE2.r+1,-.35);
 const sheet=mesh(new THREE.CircleGeometry(ICE2.r,44).rotateX(-Math.PI/2),mat(0xbfe4f2,{roughness:.04,metalness:.6,transparent:true,opacity:.85}),ICE2.x,height(ICE2.x,ICE2.z)+.08,ICE2.z);sheet.castShadow=false;
 pond(-150,-415,9,height(-150,-428)+.2);
 /* the waterfall into the great lake */
 site(-362,322,150,()=>{const ft=tex(1,120);ft.repeat.set(3,6);falls.push(ft);for(let i=-4;i<=4;i++){const z=320+i*4,h=15+Math.cos(i*.6)*5,x=-364+Math.abs(i);boulder(layer[1],x-4,height(x-4,z)+h*.2,z,4.5,h*.6,3.4,i)}
   const o=mesh(new THREE.PlaneGeometry(9,16),new THREE.MeshBasicMaterial({color:0xcdeeff,map:ft,transparent:true,opacity:.85,side:THREE.DoubleSide,depthWrite:false}),-355,6,320,g);o.rotation.y=Math.PI/2;o.castShadow=false;o.userData.solo=true});
 /* road signs where the routes start */
 site(0,110,110,()=>{sign(8,104,Math.PI,'مسیر گل عمیق');sign(11,196,-2.6,'راه خشک ←')});
 site(104,45,110,()=>{sign(108,39,-Math.PI/2,'معدن ۲۵۰ متر')});
 site(-104,45,110,()=>{sign(-108,39,Math.PI/2,'دره‌ی جنگل')});
 detailWorld();
}
/* ================= vehicle physics ================= */
let S,weather='sunny',four=false,locked=false,gear=0,lights=false;
const held={gas:false,brake:false,hand:false},J={x:0,y:0},L={x:0,y:0};
function spawn(x,z,yaw){S={x,z,yaw,vx:0,vz:0,vf:0,vr:0,fuel:100,hp:100,bog:0,stuck:false,gasT:0,last:'',surf:'dirt',note:'',noteT:0,time:0,thr:0,cy:null,pitch:0,roll:0,vy:0,wp:0,wr:0,gf:1,air:0,over:0,belly:0,tipT:0,yw:0,load:null,comp:null,gh:null,scrape:false}}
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
 const ovx=S.vx,ovz=S.vz;
 if(!S.stuck){
  if(gas&&vf<top)vf+=power*gas*(1-S.bog*.7)*traction()*dt*(vf<0?2:1);
  if(back){if(vf>.5)vf-=(14+lvl('brk')*3)*dt*(.25+Math.min(1,sf[1]/9))*S.gf;else if(vf>-5)vf-=power*.6*traction()*dt}
 }
 const slope=(ground(S.x+fx*1.6,S.z+fz*1.6)-ground(S.x-fx*1.6,S.z-fz*1.6))/3.2;
 vf-=9.8*Math.max(-1.2,Math.min(1.2,slope))*.62*S.gf*dt;
 vf*=Math.exp(-((sf[2]*(four?.6:1)*.35+(held.hand?.9:0))*S.gf+.1)*dt);
 if(!gas&&!back&&Math.abs(vf)<1.2&&(Math.abs(slope)<.2||held.hand))vf*=Math.exp(-8*dt);
 if(S.stuck)vf*=Math.exp(-12*dt);
 let grip=sf[1]*c.grip*WEATHER[weather][8];if(has('road'))grip*=sn==='asphalt'?1.3:.82;
 if(has('snow')&&(sn==='snow'||sn==='ice'))grip*=1.6;if(has('chain')&&(sn==='snow'||sn==='ice'))grip*=2;
 if(has('rockt')&&sn==='rock')grip*=1.3;if(has('mud')&&sn==='mud')grip*=1.4;
 if(held.hand)grip*=.14;else if(gas&&Math.abs(steer)>.75&&vf>10)grip*=.45;
 if(sn==='rock'&&(weather==='rain'||weather==='storm'))grip*=.7;
 /* in the air the car keeps the turn it had */
 if(S.gf>0)S.yw=-steer*(held.hand?2.3:1.55)*Math.max(-1,Math.min(1,vf/5))*(locked?.82:1)*Math.min(1,S.gf*1.5);
 if(S.gf===0)S.yw*=Math.exp(-1.6*dt);S.yaw+=S.yw*dt;grip*=S.gf;
 const nx=Math.cos(S.yaw),nz=-Math.sin(S.yaw),mx=Math.sin(S.yaw),mz=Math.cos(S.yaw),wx=fx*vf+rx*vr,wz=fz*vf+rz*vr;
 const a=wx*nx+wz*nz,b=(wx*mx+wz*mz)*Math.exp(-grip*dt);
 S.vx=nx*a+mx*b;S.vz=nz*a+mz*b;S.vf=a;S.vr=b;S.x+=S.vx*dt;S.z+=S.vz*dt;
 const soft=(has('bumper')?.6:1)*(has('skid')?.85:1)*(P.set.damage==='off'?0:P.set.damage==='low'?.4:1);
 near(SOLID,S.x,S.z,o=>{const bh=bumpOf(o);if(bh&&bh<=rigOf().climb)return;const dx=S.x-o.x,dz=S.z-o.z,m=o.r+1.2,d=Math.hypot(dx,dz);
  if(d<m&&d>0){const ux=dx/d,uz=dz/d,hit=-(S.vx*ux+S.vz*uz);S.x=o.x+ux*m;S.z=o.z+uz*m;
   if(hit>0){S.vx+=ux*hit*1.25;S.vz+=uz*hit*1.25;S.vx*=.75;S.vz*=.75;if(hit>3.5){S.hp-=(hit-3)*2*soft;note('برخورد!');onHit(-(ux*Math.cos(S.yaw)-uz*Math.sin(S.yaw)),-(ux*Math.sin(S.yaw)+uz*Math.cos(S.yaw)))}}}});
 if(!has('snork')&&(z0(sn)&&!onBridge(S.x,S.z)&&height(S.x,S.z)<base(S.x,S.z)-1.5||Math.hypot(S.x-LAKE.x,S.z-LAKE.z)<LAKE.r-5||Math.hypot(S.x-LAKE2.x,S.z-LAKE2.z)<LAKE2.r&&height(S.x,S.z)<-1.6)){S.hp-=dt*3*soft;S.vf*=1-dt;S.vx*=1-dt;S.vz*=1-dt;if(S.noteT<=0)note('آب عمیق است! پل یا اسنورکل')}
 S.x=Math.max(-EDGE,Math.min(EDGE,S.x));S.z=Math.max(-EDGE,Math.min(EDGE,S.z));
 S.fuel=Math.max(0,S.fuel-dt*c.fuel*(gas?(four?.75:.55)*gas:back?.3:.02));
 {const ax=(S.vx-ovx)/Math.max(dt,.001),az=(S.vz-ovz)/Math.max(dt,.001),cl=v=>Math.max(-13,Math.min(13,v));
  suspend(dt,cl(ax*Math.cos(S.yaw)-az*Math.sin(S.yaw)),cl(ax*Math.sin(S.yaw)+az*Math.cos(S.yaw)),soft)}
 /* lying on the roof or a side: the engine cannot help */
 if(Math.cos(S.roll)*Math.cos(S.pitch)<.45){const k=Math.exp(-2.5*dt);S.vx*=k;S.vz*=k;S.tipT+=dt}else S.tipT=0;
 keepSafe(dt);
 S.hp=Math.max(15,S.hp);
}
function z0(){return Math.abs(S.x-riverX(S.z))<9&&S.z>-55}
/* ================= graphics ================= */
let far,renderer,scene,camera,sun,hemi,car,body,paint,glassM,wheels=[],spins=[],tracks,parts,precip,roofSnow,headL,clouds,sunGlow,waters=[],ripples=[],markers=[],chestM=[],veg=[],room,fire=[];
let mode='menu',panel=null,view=0,trackN=0,partN=0,lastT={x:0,z:0},orbit={a:0,p:0},mAngle=.7,doorT=0,doorAmt=0,doorsHeld=false,mission=null,rot=false,W=800,H=380;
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
const falls=[];
function buildWorld(){
 const N=451,tg=new THREE.PlaneGeometry(900,900,450,450);tg.rotateX(-Math.PI/2);
 const p=tg.attributes.position,cs=[],road=[],t=new THREE.Color(),HG=new Float32Array(N*N),SG=[],tone2={};
 for(let i=0;i<N*N;i++){const x=p.getX(i),z=p.getZ(i);HG[i]=height(x,z);SG.push(surf(x,z));p.setY(i,HG[i])}
 for(const k in SURF)tone2[k]=col(SURF[k][4]);
 const cl=v=>Math.max(0,Math.min(N-1,v)),snowT=col(0xf2f6fa),rockT=col(0x6b635a),rk=new THREE.Color();
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=HG[i],ix=i%N,iz=i/N|0;const H=(a,b)=>HG[cl(iz+b)*N+cl(ix+a)];
  const here=SG[i];t.setRGB(0,0,0);
  if(here==='asphalt')t.copy(tone2[here]);else{const jx=Math.sin(x*1.7+z*2.3)*2.5,jz=Math.sin(x*2.9-z*1.3)*2.5;for(const [ox,oz] of[[0,0],[5,2],[-2,5],[-5,-2],[2,-5],[10,-6],[6,10],[-10,6],[-6,-10]]){const s2=SG[cl(iz+Math.round((oz+jz)/2))*N+cl(ix+Math.round((ox+jx)/2))],k2=tone2[s2==='asphalt'?here:s2];t.r+=k2.r/9;t.g+=k2.g/9;t.b+=k2.b/9}
   const slope=Math.hypot(H(1,0)-H(-1,0),H(0,1)-H(0,-1))/4;
   if(slope>.55){rk.copy(rockT).multiplyScalar(.8+.35*Math.abs(Math.sin(h*1.7+Math.sin(x*.2))));t.lerp(rk,Math.min(.85,(slope-.55)*2.2))}
   if(h>26+5*Math.sin(x*.11+z*.07)&&warp(x,z)[1]<-95&&slope<1.1)t.copy(snowT)}
   road.push(here==='asphalt'?1:0);
  /* baked ambient occlusion: hollows, and the ground around rocks and trunks */
  let ao=1-Math.max(0,Math.min(.45,((H(1,0)+H(-1,0)+H(0,1)+H(0,-1))/4-h)*.6));
  near(SOLID,x,z,o=>{const d=Math.hypot(x-o.x,z-o.z)-o.r;if(d<2)ao*=.6+.2*Math.max(0,d)});
  {const dm=Math.hypot(x-MINE.x,z-MINE.z);if(dm<75&&here!=='asphalt')t.lerp(col(0x4f4234),.6*ramp(75,45,dm)*(.75+.25*Math.sin(x*.37)*Math.sin(z*.29)));
   const n=nearPath(x,z);if(n.g&&n.g.o.walls&&n.d<26&&dm>70)t.lerp(col(n.d<n.g.w?0x9a6a44:Math.sin(h*2.1)>0?0xa4532f:0xc0754a),n.d<n.g.w?.5:.75*ramp(26,16,n.d))}
  t.multiplyScalar(ao);cs.push(t.r,t.g,t.b)}
 tg.setAttribute('road',new THREE.Float32BufferAttribute(road,1));
 tg.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));tg.computeVertexNormals();
 const landM=new THREE.MeshStandardMaterial({vertexColors:true,map:tex(225,190),bumpMap:tex(225,60),bumpScale:.05,roughness:.95});landM.onBeforeCompile=wetShader;addLand(tg,landM);tg.dispose();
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
 instanced(TREES.filter(o=>o.type!=='palm'&&o.type!=='pine'&&!inS(o)),trunk,wood,(d,o)=>at(d,o,1.4));
 pineForest(by('pine'));
 instanced(by('leaf'),new THREE.IcosahedronGeometry(1.9,1),mat(0x3d6b2c,{flatShading:true}),(d,o,i)=>{at(d,o,3.8);d.scale.y*=i%3?1:1.6});
 instanced(by('palm'),new THREE.CylinderGeometry(.2,.3,6,6),wood,(d,o)=>at(d,o,3));
 instanced(by('palm'),new THREE.ConeGeometry(2.6,1.1,6),mat(0x3f8a3a,{flatShading:true}),(d,o)=>at(d,o,6.3));
 instanced(BUSHES.filter(o=>o.type!=='log'&&!inS(o)),new THREE.IcosahedronGeometry(.7,0),mat(0x4c7a2e,{flatShading:true}),(d,o)=>at(d,o,.3));
 instanced(BUSHES.filter(o=>o.type==='log'),new THREE.CylinderGeometry(.35,.4,4,7),wood,(d,o,i)=>{at(d,o,.3);d.rotation.set(0,o.ry??i,Math.PI/2)});
 uCar.value=new THREE.Vector3();sampleArea();meadow();fillWorld();groupCamp();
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
 buildPlaces();
 /* caves */
 for(const [x,z,c] of[[-195,30,0x655c52],[175,-235,0xa8d8ee]]){const y=height(x,z),m=mat(c,{flatShading:true,roughness:.5});for(let k=0;k<5;k++)for(let a=0;a<=8;a++){const q=a/8*Math.PI,o=mesh(rg,m,x+Math.cos(q)*5.5,y+Math.sin(q)*5,z-k*2.2);o.scale.setScalar(1.5+(a+k)%3*.3)}}
 /* village */
 const wall=mat(0xb59a74),roof=mat(0x7b3f2c);
 for(let i=0;i<9;i++){const x=150+(i%3)*11-11+(i%2)*3,z=18+Math.floor(i/3)*11-22*(i>5),y=height(x,z);if(Math.hypot(x-150,z-40)<7)continue;box(5,3,4.5,wall,x,y+1.4,z);mesh(new THREE.ConeGeometry(4,2,4),roof,x,y+3.9,z).rotation.y=Math.PI/4;box(1,1.9,.1,roof,x,y+.9,z+2.3);put(SOLID,{x,z,r:2.8})}
 /* camps */
 for(const c of CAMPS)campProps(c);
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
/* cabin of each car: glass height, how far the windscreen leans back, roof fall to the tail */
[[.62,.34,.03],[.58,.5,.08],[.6,.46,.03],[.64,.3,.02],[.58,.2,0],[.56,.26,.02],[.6,.3,.04],[.57,.45,.09],[.62,.42,.05],[.6,.4,.07],[.57,.52,.05],[.57,.56,.06],[.52,.5,.02]]
 .forEach(([ch,lean,rd],i)=>Object.assign(CARS[i],{ch,lean,rd}));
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
/* ================= the cabin: one layout, dressed differently for each car ================= */
/* per car: seat hide, dash accent (wood, alloy, carbon, paint), wheel spokes, centre unit */
const CABS=[['#6b4f38','wood',4,'screen'],['#2a2b30','wood',4,'screen'],['#3b3f45','alu',3,'screen'],['#7a6a4f','alu',2,'radio'],['#4a4238','steel',3,'radio'],['#23252a','red',3,'screen'],
 ['#2f3a31','alu',4,'radio'],['#59402c','wood',3,'screen'],['#1f2a44','wood',4,'screen'],['#44474d','lime',3,'radio'],['#1c1d21','carbon',3,'screen'],['#7b3a2c','alu',3,'screen'],['#6a4632','wood',2,'radio']];
let screenTex,climateTex,radioTex,engTemp=.4;
const clean=m=>{m.userData.clean=true;return m};
function strap(a,b,w,t,m,g){const d=b.clone().sub(a),o=mesh(new THREE.BoxGeometry(w,t,d.length()),m,0,0,0,g);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),d.normalize());return o}
function faceTextures(){if(screenTex)return;
 screenTex=canvasTex(320,192,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2b6fc4');g.addColorStop(.62,'#a9d4f5');g.addColorStop(1,'#1d2b33');x.fillStyle=g;x.fillRect(0,0,w,h);
  const peak=(px,py,s,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(px-s,150);x.lineTo(px,py);x.lineTo(px+s,150);x.fill()};peak(90,62,90,'#3d4a5c');peak(235,70,95,'#46566a');peak(160,30,110,'#2b3442');
  x.fillStyle='#fff';x.beginPath();x.moveTo(132,61);x.lineTo(160,30);x.lineTo(189,62);x.lineTo(172,56);x.lineTo(160,68);x.lineTo(148,55);x.fill();
  x.textAlign='center';x.font='italic 900 44px sans-serif';x.lineWidth=7;x.strokeStyle='#111';x.strokeText('FATEH',160,112);x.fillStyle='#fff';x.fillText('FATEH',160,112);x.strokeText('GHOLLE',160,152);x.fillStyle='#ffc21f';x.fillText('GHOLLE',160,152);
  x.fillStyle='rgba(0,0,0,.55)';x.fillRect(0,166,w,26);x.fillStyle='#dce6ee';x.font='15px sans-serif';x.fillText('NAV      4x4      MEDIA      SET',160,184)});
 climateTex=canvasTex(256,64,(x)=>{x.fillStyle='#090c11';x.fillRect(0,0,256,64);x.fillStyle='#8fd0ff';x.font='bold 28px sans-serif';x.textAlign='center';x.fillText('22.0',52,42);x.fillText('22.0',204,42);x.font='22px sans-serif';x.fillText('❄  ≋  AC',128,30);x.fillStyle='#ffb020';x.fillRect(96,44,64,5)});
 radioTex=canvasTex(256,96,(x)=>{x.fillStyle='#14100a';x.fillRect(0,0,256,96);x.fillStyle='#ffb347';x.font='bold 34px monospace';x.textAlign='center';x.fillText('FM 98.4',128,42);x.fillStyle='#8a6a3a';for(let i=0;i<22;i++)x.fillRect(16+i*10.4,62,3,i%5?12:22);x.fillStyle='#ff4a2a';x.fillRect(138,56,3,34)})}
function buildCab(D,paint,dark){
 const{c,y,h,top,ex,ey}=D,a=c.a,b=c.b,lean=c.lean,g=new THREE.Group();body.add(g);body.cab=g;faceTextures();
 const st=CABS[P.car]||CABS[0],open=c.open;
 const soft=mat(0x1e2024,{roughness:.93}),hard=mat(open?0x34373a:0x292c31,{roughness:.62}),hide=mat(new THREE.Color(st[0]).getHex(),{roughness:.6}),stitch=mat(0xd9b46a,{roughness:.8}),
  liner=mat(0x8a857b,{roughness:.95,side:THREE.DoubleSide}),chrome=mat(0xc9d0d6,{roughness:.22,metalness:.85,envMap}),matting=mat(0x141518,{roughness:1}),
  acc=st[1]==='wood'?mat(0x5b3418,{roughness:.32,metalness:.1,envMap}):st[1]==='carbon'?mat(0x34383f,{roughness:.3,metalness:.55,envMap}):st[1]==='red'?mat(0xa8241c,{roughness:.4,metalness:.3}):st[1]==='lime'?mat(0x9ec417,{roughness:.45}):st[1]==='steel'?mat(0x6b7178,{roughness:.55,metalness:.6}):chrome;
 const R=(w,ht,d,m,x,yy,z,p,r)=>mesh(rgeo(w,ht,d,r??.02),m,x,yy,z,p||g),Cy=(r0,r1,l,m,x,yy,z,p,n)=>mesh(new THREE.CylinderGeometry(r0,r1,l,n||14),m,x,yy,z,p||g),V3=(x,yy,z)=>new THREE.Vector3(x,yy,z);
 const face=(w,ht,t,x,yy,z,p)=>{const o=mesh(new THREE.PlaneGeometry(w,ht),new THREE.MeshBasicMaterial({map:t}),x,yy,z,p||g);o.rotation.y=-Math.PI/2;o.castShadow=false;return o};
 const floor=y-.22,len=b-a,xm=body.xm,xr=body.xr;
 /* floor, mats, sill walls behind the doors, firewall and back wall */
 R(len,.05,1.78,soft,(a+b)/2,floor,0);for(const z of[-.45,.45]){R(.62,.015,.6,matting,b-.62,floor+.032,z);for(let i=0;i<6;i++)R(.016,.012,.5,matting,b-.86+i*.09,floor+.043,z,g,.004)}
 R(Math.min(.5,len*.3),.14,.24,hard,a+len*.3,floor+.08,0);
 if(xr-a>.1)for(const z of[-.875,.875]){R(xr-a-.03,y+.4-floor,.05,hard,(a+xr)/2,(y+.4+floor)/2,z);R(xr-a-.05,.05,.07,soft,(a+xr)/2,y+.43,z)}
 R(.06,y+.4-floor,1.72,hard,a+.04,(y+.4+floor)/2,0);R(.05,.4,1.74,soft,b-.02,floor+.2,0);
 /* dashboard: one padded top, a face below it, knee roll and a glovebox */
 R(.36,.11,1.76,soft,b-.19,y+.42,0,g,.05);R(.2,.3,1.74,hard,b-.13,y+.23,0,g,.04);R(.12,.09,1.72,soft,b-.25,y+.07,0,g,.04);
 R(.2,.05,.46,soft,b-.3,y+.61,-.42,g,.024);for(const z of[-.645,-.195])R(.13,.17,.022,soft,b-.3,y+.52,z,g,.01);
 R(.1,.025,.62,acc,b-.31,y+.36,.52,g,.01);
 R(.04,.2,.5,hard,b-.25,y+.22,.52,g,.016);R(.02,.035,.14,chrome,b-.275,y+.28,.52,g,.008);Cy(.012,.012,.02,chrome,b-.275,y+.22,.66).rotation.z=Math.PI/2;
 if(!gauges){gauges=document.createElement('canvas');gauges.width=512;gauges.height=224;gaugeTex=new THREE.CanvasTexture(gauges);gaugeTex.encoding=THREE.sRGBEncoding}
 const cx=b-.385,cy=y+.505;R(.03,.19,.43,dark,cx+.022,cy,-.42,g,.012);face(.39,.171,gaugeTex,cx,cy,-.42);
 /* centre unit */
 R(.09,.23,.35,dark,b-.34,y+.45,0,g,.022);
 if(st[3]==='screen'){face(.29,.174,screenTex,b-.39,y+.455,0);for(const z of[-.162,.162])for(let i=0;i<3;i++)R(.012,.022,.014,chrome,b-.39,y+.41+i*.045,z,g,.004)}
 else{face(.23,.086,radioTex,b-.39,y+.48,0);for(const z of[-.09,.09])Cy(.024,.024,.035,chrome,b-.395,y+.39,z).rotation.z=Math.PI/2;R(.015,.008,.09,soft,b-.388,y+.375,0,g,.002)}
 /* vents: a dark mouth, a bright rim and four blades */
 for(const [z,w,yy] of[[-.76,.15,y+.43],[.76,.15,y+.43],[-.202,.056,y+.45],[.202,.056,y+.45]]){const x=b-.385;R(.03,.11,w,dark,x+.012,yy,z,g,.01);for(const o of[-1,1]){R(.022,.012,w+.012,chrome,x-.004,yy+o*.056,z,g,.004);R(.022,.112,.012,chrome,x-.004,yy,z+o*(w/2),g,.004)}
  for(let i=-1;i<3;i++)R(.016,.007,w-.016,hard,x-.002,yy-.012+i*.024,z,g,.002);R(.02,.024,.016,chrome,x-.012,yy,z,g,.004)}
 /* hazard switch, climate panel and a row of keys */
 const hz=mesh(new THREE.ConeGeometry(.026,.044,3),new THREE.MeshBasicMaterial({color:0xff3b25}),b-.377,y+.318,0,g);hz.scale.x=.2;R(.015,.052,.075,soft,b-.364,y+.318,0,g,.006);
 R(.05,.09,.36,hard,b-.34,y+.245,0,g,.014);face(.17,.042,climateTex,b-.371,y+.252,0);
 for(const z of[-.135,.135]){Cy(.033,.033,.032,chrome,b-.372,y+.245,z).rotation.z=Math.PI/2;Cy(.022,.022,.044,soft,b-.375,y+.245,z).rotation.z=Math.PI/2;R(.005,.02,.005,chrome,b-.399,y+.257,z,g,.001)}
 for(let i=0;i<7;i++)R(.022,.022,.036,i===3?acc:soft,b-.335,y+.177,-.132+i*.044,g,.005);
 /* switches beside the wheel */
 for(let i=0;i<3;i++)R(.015,.03,.045,soft,b-.318,y+.22,-.72+i*.06,g,.005);
 /* centre console: selector, hand brake, cups, arm rest box */
 const cl0=ex-.12,cl1=b-.34,mid=(cl0+cl1)/2;R(cl1-cl0,.2,.25,hard,mid,floor+.13,0,g,.04);
 for(const z of[-.13,.13])R(cl1-cl0-.04,.022,.018,acc,mid,floor+.232,z,g,.006);
 const sx=Math.min(b-.55,ex+.5);const stick=new THREE.Group();stick.position.set(sx,floor+.235,-.02);g.add(stick);body.stick=stick;
 R(.17,.02,.14,dark,sx,floor+.236,-.02,g,.006);mesh(new THREE.ConeGeometry(.062,.085,4),soft,0,.04,0,stick).rotation.y=Math.PI/4;Cy(.012,.014,.16,chrome,0,.13,0,stick);
 R(.062,.075,.055,hide,0,.235,0,stick,.022);R(.012,.04,.035,chrome,-.034,.235,0,stick,.004);
 const hb=R(.24,.032,.038,soft,sx-.2,floor+.29,.075,g,.014);hb.rotation.z=.22;R(.05,.036,.042,chrome,sx-.325,floor+.263,.075,g,.01);
 for(const z of[-.055,.055]){mesh(new THREE.TorusGeometry(.044,.009,8,22),chrome,ex+.14,floor+.234,z-.015,g).rotation.x=Math.PI/2;Cy(.038,.034,.012,dark,ex+.14,floor+.231,z-.015)}
 R(.24,.08,.24,hide,ex-.01,floor+.27,0,g,.035);R(.012,.006,.2,stitch,ex+.04,floor+.313,0,g,.002);
 /* steering wheel: placed on the line from the driver's eye to the dials, so they read through the rim */
 const wx=Math.min(ex+.6,cx-.17),line=ey+(cy-ey)*(wx-ex)/(cx-ex),wy=line-.104;
 const col0=new THREE.Group();col0.position.set(wx,wy,-.42);col0.rotation.z=-.34;g.add(col0);
 Cy(.028,.036,.24,soft,.14,0,0,col0).rotation.z=Math.PI/2;R(.1,.085,.11,hard,.17,-.008,0,col0,.03);
 for(const [z,o] of[[-.13,-1],[.13,1]]){const s=Cy(.009,.009,.17,soft,.14,-.004,z,col0,8);s.rotation.x=Math.PI/2+o*.18;R(.035,.026,.04,soft,.14,.012*o*o,z+o*.075,col0,.008)}
 const sw=new THREE.Group();col0.add(sw);body.sw=sw;
 mesh(new THREE.TorusGeometry(.182,.02,12,44),open?hard:hide,0,0,0,sw).rotation.y=Math.PI/2;
 mesh(new THREE.TorusGeometry(.182,.0035,6,44),stitch,-.02,0,0,sw).rotation.y=Math.PI/2;
 const spoke=q=>{const s=R(.022,.034,.13,acc===chrome?chrome:hard,.004,Math.sin(q)*.108,Math.cos(q)*.108,sw,.008);s.rotation.x=-q};
 for(const q of(st[2]===2?[0,Math.PI]:st[2]===4?[-.25,Math.PI+.25,-1.2,-1.94]:[-.12,Math.PI+.12,-Math.PI/2]))spoke(q);
 R(.055,.092,.14,soft,-.004,-.008,0,sw,.032);mesh(new THREE.TorusGeometry(.03,.004,6,24),chrome,-.033,-.008,0,sw).rotation.y=Math.PI/2;
 for(const [dy,dz] of[[-.012,-.016],[.006,0],[-.012,.016]]){const p=mesh(new THREE.ConeGeometry(.012,.02,3),chrome,-.034,dy-.006,dz,sw);p.scale.x=.3}
 for(const z of[-.098,.098]){R(.02,.042,.052,dark,-.012,-.004,z,sw,.01);for(const o of[[.01,0],[-.01,-.012],[-.01,.012]])R(.008,.012,.012,chrome,-.026,-.004+o[0],z+o[1],sw,.003)}
 /* seats */
 const seatG=new THREE.Group();g.add(seatG);body.seats=seatG;
 const seat=(x,z,w,dep,rear)=>{const hi=floor+.2;x=Math.max(x,a+.25+dep/2-.07);const g=seatG;R(dep,.13,w,hide,x,hi,z,g,.055);R(.1,.1,w-.06,hide,x+dep/2-.05,hi+.035,z,g,.048);
  if(!rear)R(dep-.12,.07,w*.55,soft,x-.02,floor+.11,z,g,.02);
  for(const s of[-1,1]){R(dep-.04,.09,.085,hide,x,hi+.065,z+s*(w/2-.043),g,.04);R(dep-.14,.006,.006,stitch,x,hi+.072,z+s*(w/2-.1),g,.001)}
  const back=new THREE.Group();back.position.set(x-dep/2+.07,hi+.06,z);back.rotation.z=rear?.08:.11;back.scale.y=Math.min(.92,(top-.2-hi-.06)/.83);g.add(back);
  R(.12,.34,w-.04,hide,0,.17,0,back,.055);R(.11,.3,w-.1,hide,-.004,.46,0,back,.052);
  for(const s of[-1,1]){R(.14,.5,.085,hide,.028,.3,s*(w/2-.05),back,.04);R(.006,.46,.006,stitch,.067,.31,s*(w/2-.11),back,.001)}
  for(let i=0;i<4;i++)R(.006,.006,w-.26,stitch,.061,.1+i*.13,0,back,.001);
  const heads=rear?[-w*.31,0,w*.31]:[0];for(const q of heads){for(const s of[-.045,.045])Cy(.008,.008,.09,chrome,-.01,.65,q+s,back,6);R(.11,.15,rear?.2:.25,hide,.005,.755,q,back,.05);R(.006,.006,rear?.13:.17,stitch,.063,.755,q,back,.001)}};
 seat(ex-.05,-.44,.52,.45);seat(ex-.05,.44,.52,.45);
 if(ex-a>.72&&!c.bed||ex-a>.78){const dep=Math.max(.27,Math.min(.46,ex-a-.5));seat(a+.18+dep/2,0,1.44,dep,true)}
 /* belts and buckles */
 for(const s of[-1,1]){const p=V3(Math.min(xm-.02,ex-.2),y+.42+c.ch*.62,s*.85),q=V3(ex-.14,floor+.34,s*.19);strap(p,q,.055,.008,dark,g);R(.035,.075,.04,chrome,q.x,q.y-.015,q.z-s*.01,g,.008);R(.03,.09,.03,soft,p.x,p.y,s*.87,g,.008)}
 /* pedals */
 for(const [z,w,ht] of[[-.59,.075,.11],[-.47,.11,.09],[-.3,.065,.17]]){const p=R(.022,ht,w,chrome,b-.29,floor+.14,z,g,.01);p.rotation.z=-.45;Cy(.01,.01,.17,dark,b-.23,floor+.19,z,g,8).rotation.z=-1;for(let i=-1;i<2;i++)R(.008,.008,w-.012,soft,b-.304+i*.016,floor+.14+i*.028,z,g,.002)}
 /* an open jeep wears its hardware on show */
 if(open){const gz=.52;Cy(.016,.016,.38,chrome,b-.39,y+.5,gz).rotation.x=Math.PI/2;for(const s of[-.19,.19])R(.06,.022,.022,chrome,b-.365,y+.49,gz+s,g,.006);for(const z of[-.84,-.3,.3,.84])for(const yy of[.14,.39])Cy(.011,.011,.015,chrome,b-.318,y+yy,z,g,6).rotation.z=Math.PI/2}
 /* pillar trims, header rail, roof lining, visors, handles, dome light, mirror */
 const q=Math.atan(lean/c.ch),pl=Math.hypot(lean,c.ch);
 for(const z of[-.885,.885]){R(.05,pl,.055,hard,b-lean/2-.045,y+.42+c.ch/2,z,g,.022).rotation.z=q;R(.075,c.ch,.04,hard,xm,y+.42+c.ch/2,z*1.008,g,.016);if(!c.sedan)R(.09,c.ch,.04,hard,a+.09,y+.42+c.ch/2,z,g,.016)}
 R(.1,.07,1.8,hard,b-lean-.05,top-.06,0,g,.03);
 if(!open){R(b-lean-a,.028,1.82,liner,(a+b-lean)/2,top-.052,0,g,.008);for(let x=a+.3;x<b-lean-.3;x+=.42)R(.008,.008,1.6,soft,x,top-.07,0,g,.002);
  for(const z of[-.45,.45]){const v=R(.19,.022,.5,liner,b-lean-.2,top-.088,z,g,.01);v.rotation.z=-.1;Cy(.007,.007,.5,hard,b-lean-.105,top-.075,z,g,6).rotation.x=Math.PI/2}
  for(const z of[-.84,.84]){R(.18,.022,.022,hard,ex-.05,top-.12,z,g,.008);for(const s of[-.085,.085])R(.022,.05,.022,hard,ex-.05+s,top-.095,z,g,.006)}
  R(.18,.028,.24,hard,(a+b-lean)/2,top-.075,0,g,.012);R(.11,.016,.16,new THREE.MeshBasicMaterial({color:0xfff0d0}),(a+b-lean)/2,top-.092,0,g,.006)}
 const view=body.mirrorMat;
 const mx=b-lean-.02,my=top-.17;R(.04,.11,.35,soft,mx,my,0,g,.022);Cy(.008,.008,.1,soft,mx+.02,my+.09,0);face(.31,.082,null,mx-.022,my,0).material=view;
 body.mut=[view]}
/* ================= curved bodywork ================= */
/* per car: nose/tail taper, roof lean-in, side bulge, bonnet drop and crown */
function shapeOf(i){const c=CARS[i],n=[[.11,.1,.04,.05,.05],[.17,.14,.06,.11,.07],[.12,.1,.045,.08,.06],[.15,.11,.055,.07,.07],[.05,.02,.012,.02,.025],[.06,.04,.02,.03,.03],[.07,.04,.025,.03,.02],[.11,.09,.045,.07,.05],[.1,.11,.05,.06,.05],[.13,.06,.05,.09,.06],[.16,.13,.055,.12,.07],[.17,.14,.06,.13,.08]][i]||[.15,.14,.055,.07,.06];
 return{taper:n[0]*1.25,lean:n[1]*1.2,bulge:n[2]*1.6,drop:n[3]*1.3,crown:n[4]*1.7,sedan:c.sedan}}
const ease01=(a,b,v)=>{const k=Math.max(0,Math.min(1,(v-a)/(b-a)));return k*k*(3-2*k)};
function warper(D,s){const{h,y,low,top}=D,b=D.c.b,belt=y+.42;
 return(p)=>{const sx=Math.abs(p.x)/h,az=Math.abs(p.z),end=ease01(.52,1.08,sx);
  let w=1-s.taper*end*end*(p.x>0?1:.7);
  if(p.y>low&&p.y<belt)w*=1+s.bulge*Math.sin(Math.PI*(p.y-low)/(belt-low))*ease01(.5,.96,az);
  if(p.y>belt){w*=1-s.lean*Math.min(1,(p.y-belt)/(top-belt));p.y-=(p.y-belt)*D.c.rd*ease01(b-D.c.lean,D.c.a,p.x)}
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
 (function walk(o){for(const c of o.children){if(c===skip)continue;const m=c.isMesh&&c.material;if(m&&m.isMeshStandardMaterial&&!m.transparent&&!m.userData.clean&&!seen.has(m)){seen.add(m);weathered(m)}walk(c)}})(body)}
/* seals, hinges, washer jets, rear wiper and demister, plus a grille and bonnet of each car's own */
function bodyDetails(D,dark,chrome,pm){const{c,h,y,low,top}=D,a=c.a,b=c.b,lean=c.lean,B=(w,ht,d,m,x,yy,z,p,r)=>mesh(rgeo(w,ht,d,r??.012),m,x,yy,z,p||body),seal=mat(0x0d0e10,{roughness:.95});
 const ql=Math.atan(lean/c.ch),pl=Math.hypot(lean,c.ch);
 for(const z of[-.905,.905]){B(.03,pl-.05,.035,seal,b-lean/2+.005,y+.42+c.ch/2,z).rotation.z=ql}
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
let blob=null,blobTex=null,remoteBuild=false;
function groundShadow(len){if(!blobTex)blobTex=canvasTex(128,64,g=>{g.clearRect(0,0,128,64);g.shadowColor='#000';g.shadowBlur=16;g.shadowOffsetX=200;g.fillStyle='#000';g.fillRect(-182,16,92,32)});
 const o=new THREE.Mesh(new THREE.PlaneGeometry(len+1.2,3.2).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:blobTex,transparent:true,opacity:.55,depthWrite:false}));o.rotation.order='YZX';o.renderOrder=1;o.frustumCulled=false;return o}
/* lies on the land under the car, spreading and fading as the car rises */
function layShadow(o,x,z,yaw,carY){const fx=Math.cos(yaw),fz=-Math.sin(yaw),rx=Math.sin(yaw),rz=Math.cos(yaw),g=(a,b)=>deckAt(a,b)!=null&&carY>deckAt(a,b)-1?deckAt(a,b):height(a,b);
 const f=g(x+fx*1.5,z+fz*1.5),b=g(x-fx*1.5,z-fz*1.5),l=g(x-rx,z-rz),r=g(x+rx,z+rz),y=Math.max((f+b)/2,g(x,z)),up=Math.max(0,Math.min(1,(carY-y)/4));
 o.position.set(x,y+.07,z);o.rotation.set(Math.atan((l-r)/2),yaw,Math.atan((f-b)/3));o.scale.setScalar(1+up*.5);o.material.opacity=.55*(1-up*.75)}
function buildCar(){
 if(car){car.traverse(o=>{if(o.isMesh)o.geometry.dispose()});rig.remove(car)}car=new THREE.Group();car.rotation.order='YZX';rig.add(car);body=new THREE.Group();car.add(body);wheels=[];spins=[];
 const D=dims(),{c,h,y,low,R,ax,top}=D,k=cfg(P.car),a=c.a,b=c.b;
 paint=new THREE.MeshPhysicalMaterial({color:col(k.color),roughness:.3,metalness:.35,clearcoat:1,clearcoatRoughness:.05,envMap,envMapIntensity:.9});
 const dark=mat(0x191c20,{roughness:.7}),chrome=mat(0xd5dbe0,{roughness:.18,metalness:.9,envMap}),rubber=mat(0x17181b,{roughness:.93}),roofM=k.roofc!=null?mat(k.roofc,{roughness:.3,metalness:.3}):has('roofc')?dark:paint;
 glassM=new THREE.MeshStandardMaterial({color:col(0x86bcd8),roughness:.04,metalness:.5,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false,envMap});
 const B=(w,ht,d,m,x,yy,z,p,r)=>mesh(rgeo(w,ht,d,r??.03),m,x,yy,z,p||body),C=(r,len,m,x,yy,z,p)=>mesh(new THREE.CylinderGeometry(r,r,len,14),m,x,yy,z,p||body);
 const panel=(shape,z,d,m,p)=>{const g=new THREE.ExtrudeGeometry(shape,{depth:d,curveSegments:24,bevelEnabled:true,bevelSize:.035,bevelThickness:.045,bevelSegments:4});g.translate(0,0,z-d/2);return mesh(g,m,0,0,0,p||body)};
 /* side panels with real wheel arches, then four separate doors hung in the openings */
 const x1=Math.min(b-.04,ax-R+.1),x0=Math.max(c.sedan?a-.05:c.bed?a+.05:a+.14,-ax+R-.18),tot=x1-x0,df=Math.max(tot*.5,Math.min(1.1,tot*.54)),xm=x1-df,xr=Math.max(x0,xm-1),belt=y+.42,lean=c.lean;
 body.xm=xm;body.xr=xr;
 for(const z of[-.965,.965]){
  let s=new THREE.Shape(),q=x1>ax-R?Math.acos((x1-ax)/R):Math.PI;
  if(x1>ax-R){s.moveTo(x1,low+R*Math.sin(q));s.absarc(ax,low,R,q,0,true)}else{s.moveTo(x1,low);s.lineTo(ax-R,low);s.absarc(ax,low,R,Math.PI,0,true)}
  s.lineTo(h-.08,low);s.quadraticCurveTo(h,low,h,low+.1);s.lineTo(h,y+.16);s.quadraticCurveTo(h,y+.34,h-.3,y+.38);s.quadraticCurveTo((h+b)/2,y+.45,b,belt);s.lineTo(x1,belt);s.lineTo(x1,x1>ax-R?low+R*Math.sin(q):low);panel(s,z,.11,paint);
  s=new THREE.Shape();s.moveTo(-h,low+.1);s.quadraticCurveTo(-h,low,-h+.1,low);
  if(xr>=-ax+R){s.lineTo(-ax-R,low);s.absarc(-ax,low,R,Math.PI,0,true);s.lineTo(xr,low)}else{s.lineTo(-ax-R,low);s.absarc(-ax,low,R,Math.PI,Math.acos(Math.max(-1,(xr+ax)/R)),true)}
  s.lineTo(xr,belt);s.lineTo(-h+.3,belt);s.quadraticCurveTo(-h,y+.42,-h,y+.24);s.lineTo(-h,low+.1);panel(s,z,.11,paint);
  B(x1-xr-.02,.09,.12,dark,(x1+xr)/2,low+.035,z*.965,body,.025)}
 /* bonnet, nose, tail, chassis */
 B(h-b+.02,.12,1.9,paint,(h+b)/2-.03,y+.33,0,body,.055);for(const z of[-.42,.42])B((h-b)*.8,.035,.3,paint,(h+b)/2,y+.4,z,body,.015);
 B(.22,y+.3-low-.04,1.88,paint,h-.11,(y+.3+low+.04)/2,0,body,.07);
 B(.14,y+.36-low-.06,1.88,paint,-h+.07,(y+.36+low+.06)/2,0,body,.05);
 B(Math.max(.1,h-b-.2),.34,1.4,dark,(h+b)/2-.1,y+.08,0);B(c.len*.9,.16,1.3,dark,0,low-.02,0);
 B(.1,y+.36-low,1.82,paint,b,(y+.36+low)/2,0);
 if(c.bed){B(a+h-.1,.07,1.84,dark,(a-h)/2,y+.06,0);B(.09,.42,1.84,paint,a-.03,y+.22,0);for(const z of[-.94,.94])B(a+h-.1,.07,.15,dark,(a-h)/2,belt+.01,z)}
 else{B(a+h,.08,1.9,paint,(a-h)/2,y+.39,0,body,.035);B(.08,.4,1.84,paint,a,y+.2,0)}
 /* pillars, glass and roof */
 const pm=c.open?dark:paint;
 for(const z of[-.95,.95]){B(.07,Math.hypot(lean,c.ch),.07,pm,b-lean/2,y+.42+c.ch/2,z).rotation.z=Math.atan(lean/c.ch);
  B(.1,c.ch,.07,pm,xm,y+.42+c.ch/2,z*.985);
  const rp=B(.1,c.sedan?Math.hypot(.45,c.ch):c.ch,.08,pm,c.sedan?a-.2:a+.05,y+.42+c.ch/2,z);if(c.sedan)rp.rotation.z=-Math.atan(.45/c.ch);
  B(b-lean-a+.06,.07,.08,c.open?dark:roofM,(a+b-lean)/2,top,z,body,.045)}
 const wind=mesh(new THREE.PlaneGeometry(1.82,Math.hypot(lean,c.ch)-.08),glassM,b-lean/2,y+.42+c.ch/2,0,body);wind.rotation.order='ZYX';wind.rotation.set(0,Math.PI/2,Math.atan(lean/c.ch));wind.castShadow=false;
 if(!c.open){B(b-lean-a+.12,.08,1.96,roofM,(a+b-lean)/2,top+.028,0,body,.038);
  const back=mesh(new THREE.PlaneGeometry(1.76,(c.sedan?Math.hypot(.45,c.ch):c.ch)-.16),glassM,c.sedan?a-.21:a+.02,y+.43+c.ch/2,0,body);back.rotation.order='ZYX';back.rotation.set(0,Math.PI/2,c.sedan?-Math.atan(.45/c.ch):0);back.castShadow=false}
 else{for(const z of[-.8,.8])C(.045,c.ch,dark,a+.2,y+.42+c.ch/2,z);C(.045,1.6,dark,a+.2,top,0).rotation.x=Math.PI/2}
 /* four doors: panel, window frame, glass, trim, handles and (in front) the mirror all hang from the hinge */
 body.doors=[];const mview=new THREE.MeshBasicMaterial({color:0xaeb8c2,map:rtMirror?rtMirror.texture:null});const cabView=()=>mview;
 const inner=clean(mat(0x2b2e33,{roughness:.7})),pad=clean(mat(new THREE.Color((CABS[P.car]||CABS[0])[0]).getHex(),{roughness:.6})),bright=clean(mat(0xc9d0d6,{roughness:.22,metalness:.85,envMap})),seal=clean(mat(0x0d0e10,{roughness:.95})),
  wood=clean(mat((CABS[P.car]||CABS[0])[1]==='wood'?0x5b3418:0x6b7178,{roughness:.35,metalness:.3}));
 const addDoor=(s,lo,hi,front)=>{const hinge=new THREE.Group();hinge.position.set(hi,y,s*.975);body.add(hinge);hinge.userData.s=s;hinge.userData.w=hi-lo;body.doors.push(hinge);
  const w=hi-lo,bt=belt-y,under=x=>{let v=low+.1;for(const cx of[-ax,ax]){const d=Math.abs(x-cx);if(d<R+.03)v=Math.max(v,low+Math.sqrt((R+.03)*(R+.03)-d*d))}return Math.min(v,belt-.18)-y};
  const outline=(m,drop)=>{const sh=new THREE.Shape(),n=14,l=lo-hi+m,r=-m;sh.moveTo(l,bt-drop);sh.lineTo(r,bt-drop);for(let i=0;i<=n;i++){const x=r+(l-r)*i/n;sh.lineTo(x,under(hi+x)+m)}sh.lineTo(l,bt-drop);return sh};
  panel(outline(.047,.035),0,.035,paint,hinge);
  /* inside face */
  const tz=-s*.068,liningG=new THREE.ExtrudeGeometry(outline(.07,.05),{depth:.02,bevelEnabled:false});liningG.translate(0,0,tz-.01);mesh(liningG,inner,0,0,0,hinge);
  B(w-.1,.075,.05,pad,-w/2,bt-.07,-s*.085,hinge,.022);B(w-.2,.03,.02,wood,-w/2,bt-.19,-s*.092,hinge,.006);
  B(w*.62,.055,.1,pad,-w*.55,bt-.3,-s*.115,hinge,.024);B(w*.34,.025,.05,seal,-w*.45,bt-.255,-s*.135,hinge,.008);
  for(let i=0;i<3;i++)B(.035,.014,.03,bright,-w*.52+i*.045,bt-.238,-s*.14,hinge,.004);
  B(.15,.06,.02,seal,-w*.3,bt-.18,-s*.096,hinge,.008);B(.1,.022,.028,bright,-w*.31,bt-.18,-s*.108,hinge,.008);
  const spy=Math.max(under(hi-w*.25)+.14,bt-.52),sp=mesh(new THREE.TorusGeometry(.082,.013,8,24),seal,-w*.25,spy,-s*.088,hinge);const sc=C(.078,.012,inner,-w*.25,spy,-s*.082,hinge);sc.rotation.x=Math.PI/2;
  /* outer handle at the trailing edge */
  B(.17,.05,.035,bright,-w+.2,bt-.13,s*.075,hinge,.016);B(.2,.085,.012,seal,-w+.2,bt-.13,s*.056,hinge,.004);
  /* window frame and glass: the glass is a child of the door, so it always travels with it */
  const gy0=bt+.008,gy1=top-y-.085,slant=b-lean-.07;let tf=0,tr=-w;
  if(front)tf=Math.min(0,slant-hi);if(!front&&lo<a+.03)tr=a+.04-hi;
  const at=[[ -.012,gy0],[tf-.012,gy1],[tr+.012,gy1],[-w+.012,gy0]];
  const gl=new THREE.Shape();gl.moveTo(at[0][0]-.02,at[0][1]);gl.lineTo(at[1][0]-.02,at[1][1]-.02);gl.lineTo(at[2][0]+.02,at[2][1]-.02);gl.lineTo(at[3][0]+.02,at[3][1]);gl.lineTo(at[0][0]-.02,at[0][1]);
  const pane=mesh(new THREE.ShapeGeometry(gl),glassM,0,0,-s*.028,hinge);pane.castShadow=false;
  const bar=(p,q,m,th,z)=>{const dx=q[0]-p[0],dyy=q[1]-p[1],o=B(Math.hypot(dx,dyy)+th*.6,th,.04,m,(p[0]+q[0])/2,(p[1]+q[1])/2,z,hinge,.012);o.rotation.z=Math.atan2(dyy,dx)};
  const fm=c.open?dark:paint;for(let i=0;i<3;i++){bar(at[i],at[i+1],fm,.045,-s*.012);bar(at[i],at[i+1],seal,.018,-s*.045)}bar(at[3],at[0],seal,.028,0);
  if(front){const xw=-.09;B(.085,.045,.17,dark,xw,bt+.11,s*.1,hinge,.016);B(.12,.2,.23,paint,xw,bt+.18,s*.19,hinge,.05);B(.015,.17,.2,seal,xw-.058,bt+.18,s*.19,hinge,.006);
   const mm=mesh(new THREE.PlaneGeometry(.18,.145),cabView(),xw-.069,bt+.18,s*.19,hinge);mm.rotation.y=-Math.PI/2;mm.userData.mirror=true}
  return hinge};
 for(const s of[-1,1]){addDoor(s,xm+.006,x1,true);addDoor(s,xr,xm-.006,false)}
 for(const z of[-.922,.922]){const jamb=(x,w)=>{let lo=low+.04;for(const cx of[-ax,ax]){const d=Math.abs(x-cx);if(d<R+.03)lo=Math.max(lo,low+Math.sqrt((R+.03)*(R+.03)-d*d)-.03)}lo=Math.min(lo,belt-.16);B(w,belt-lo,.022,seal,x,(belt+lo)/2,z,body,.006)};
  jamb(x1,.11);jamb(xm,.13);jamb(xr,.11);B(x1-xr,.07,.022,seal,(x1+xr)/2,belt-.035,z,body,.006);B(x1-xr,.08,.022,seal,(x1+xr)/2,low+.085,z,body,.006)}
 /* fixed quarter glass in whatever the doors leave open */
 const fixed=(pts,z)=>{const q=new THREE.Shape();pts.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.lineTo(pts[0][0],pts[0][1]);const g=mesh(new THREE.ShapeGeometry(q),glassM,0,0,z,body);g.castShadow=false};
 for(const z of[-.945,.945]){const g0=belt+.02,g1=top-.07;
  if(b-x1>.14)fixed([[x1+.03,g0],[b-.07,g0],[b-lean-.04,g1],[Math.min(x1,b-lean-.07)+.03,g1]],z);
  const back=c.sedan?a-.4:a+.04;if(xr-back>.14){fixed([[back,g0],[xr-.03,g0],[xr-.03,g1],[a+.04,g1]],z);B(.05,c.ch,.05,c.open?dark:paint,xr,y+.42+c.ch/2,z,body,.016)}}
 body.mirrorMat=mview;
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
 C(.009,.75,dark,b+.12,y+.8,-.99);disc(.08,.03,chrome,-h+.55,y+.24,1.03).rotation.set(Math.PI/2,0,0);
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
 for(const z of[-1.1,1.1]){if(has('step')||!c.sedan)B(Math.max(.7,(ax-R)*2-.1),.07,has('step')?.28:.16,dark,0,low-.03,z,body,.03);if(has('stripe'))for(const q of[0,.09]){const sm=mat(q?0xffd23f:0xffffff);for(const d of body.doors)if(Math.sign(d.userData.s)===Math.sign(z)){const w=d.userData.w;B(w-.1,.035,.008,sm,-w/2,.12+q,Math.sign(z)*.072,d,.003)}}if(has('sticker'))mesh(new THREE.ConeGeometry(.22,.3,3),mat(0xffd23f),-h+.6,y+.2,z*.948,body).scale.z=.05}
 if(c.sedan)for(const d of body.doors){const w=d.userData.w;B(w-.08,.025,.012,chrome,-w/2,.06,d.userData.s*.074,d,.005)}
 if(!c.open&&!c.bed&&!c.sedan)for(const z of[-.8,.8]){C(.025,(b-a)*.75,dark,(a+b)/2-.2,top+.17,z).rotation.z=Math.PI/2;for(const x of[a+.35,b-lean-.35])B(.07,.1,.07,dark,x,top+.12,z)}
 roofSnow=B(Math.max(.5,b-a-lean),.12,1.85,mat(0xf6faff),(a+b-lean)/2,top+.14,0,body,.05);roofSnow.visible=false;
 /* wheels, arch flares, springs */
 const rim=mat(k.rimc??(has('rimG')?0xd9a520:has('rimB')?0x222428:0xc3cad0),{roughness:.25,metalness:.85,envMap});body.tyre=rubber;body.rim=rim;body.rimBase=rim.color.clone();
 for(const x of[-ax,ax])for(const z of[-1.04,1.04]){
  const hub=new THREE.Group();hub.position.set(x,D.r,z);car.add(hub);const wh=new THREE.Group();hub.add(wh);spins.push(wh);
  buildWheel(wh,D,rim,rubber,dark,chrome);
  const coil=[];for(let i=0;i<=72;i++){const a=i/72*6*6.2832;coil.push(new THREE.Vector3(Math.cos(a)*.11,i/72*.56-.28,Math.sin(a)*.11))}
  const spring=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coil),110,.024,5,false),mat(0xffc21f,{roughness:.35,metalness:.6}),x,D.r+.28,z*.66,car);
  mesh(new THREE.CylinderGeometry(.045,.045,.34,8),chrome,0,.1,0,spring);mesh(new THREE.CylinderGeometry(.065,.065,.3,8),dark,0,-.14,0,spring);
  const fl=mesh(new THREE.TorusGeometry(R+.015,has('flare')?.085:.05,8,28,Math.PI),c.sedan?paint:dark,x,low,Math.sign(z)*1.04,body);fl.scale.z=has('flare')?2.2:1.5;
  wheels.push({hub,x,z,spring,front:x>0})}
 for(const x of[-ax,ax]){mesh(new THREE.CylinderGeometry(.065,.065,1.95,8),dark,x,D.r,0,car).rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.2,12,8),dark,x,D.r,0,car).scale.set(1,.9,1.15)}
 mesh(new THREE.CylinderGeometry(.05,.05,ax*2,8),chrome,0,D.r+.02,0,car).rotation.z=Math.PI/2;mesh(rgeo(.55,.3,.5,.06),dark,.15,D.r+.12,0,car);
 if(!remoteBuild){if(blob){scene.remove(blob);blob.geometry.dispose()}blob=groundShadow(c.len);scene.add(blob)}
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
 const pos=parts.geometry.attributes.position,cl=parts.geometry.attributes.color,v=parts.v,q={low:.35,full:1.3}[opt('parts')]||(P.set.gfx==='low'?.35:P.set.gfx==='ultra'?1.6:1);
 let n=wet&&speed>2?14:(spin&&SURF[sn][3])?(S.stuck?14:8):Math.abs(S.vr)>2.5?7:spin&&speed>3&&sn!=='asphalt'?3:S.thr?1:0;
 const pc=col(wet?0xcfefff:sn==='grass'?0x7a6a45:sn==='asphalt'?0x666a70:SURF[sn][4]);
 for(let i=0;i<Math.ceil(n*q);i++){const s=Math.random()<.5?-1.14:1.14,m=partN=(partN+1)%700,x=S.x-fx*(back+.6)+rx*s,z=S.z-fz*(back+.6)+rz*s,f=2+Math.random()*5,d=held.brake?1:-1;
  pos.setXYZ(m,x,height(x,z)+.3,z);cl.setXYZ(m,pc.r,pc.g,pc.b);v[m*4]=d*fx*f+(Math.random()-.5)*3+(wet?rx*s*3:0);v[m*4+1]=(wet?4:1.5)+Math.random()*3.5;v[m*4+2]=d*fz*f+(Math.random()-.5)*3+(wet?rz*s*3:0);v[m*4+3]=.9}
 for(let m=0;m<700;m++){if(v[m*4+3]<=0)continue;v[m*4+3]-=dt;v[m*4+1]-=13*dt;pos.setXYZ(m,pos.getX(m)+v[m*4]*dt,v[m*4+3]<=0?-999:pos.getY(m)+v[m*4+1]*dt,pos.getZ(m)+v[m*4+2]*dt)}
 pos.needsUpdate=true;cl.needsUpdate=true}
function pose(dt){
 if(S.cy==null)settle();
 const R=rigOf(),c=R.D.c;
 {spin3(0,R.cg,0,Math.cos(S.roll),Math.sin(S.roll),Math.cos(S.pitch),Math.sin(S.pitch),Math.cos(S.yaw),Math.sin(S.yaw));
  car.position.set(S.x-_p[0],S.cy-_p[1]-S.bog*.38,S.z-_p[2]);car.rotation.set(S.roll,S.yaw,S.pitch)}
 wheels.forEach((w,i)=>{const d=Math.max(-R.droop,Math.min(R.bump,S.comp[i]-R.droop));w.hub.position.y=R.r+d;w.spring.scale.y=1-d*.8;w.spring.position.y=R.r+.28+d/2;if(w.front)w.hub.rotation.y=-J.x*.5});
 const wheel=S.stuck||(S.thr&&SURF[S.surf][3]>.5)?(held.brake?-14:14*(S.thr?1:0)):S.gf===0&&S.thr?26:S.vf/c.r;
 spins.forEach(w=>w.rotation.z-=wheel*dt);
 const damp=1/(1+lvl('shock')*.4),rough=S.surf==='rock'||S.surf==='rough'?.006:.002,sp=Math.min(12,Math.abs(S.vf));
 body.position.y=Math.sin(S.time*21)*sp*rough*damp+(S.stuck&&(S.thr||held.brake)?Math.random()*.06:0);
 cabin(dt);
 if(blob){if(room.visible){blob.position.set(0,-199.93,0);blob.rotation.set(0,0,0);blob.scale.setScalar(1);blob.material.opacity=.55}else layShadow(blob,car.position.x,car.position.z,S.yaw,car.position.y)}
 doorT=Math.max(0,doorT-dt);const open=Math.sin(Math.min(1,doorT/2.4)*Math.PI);doorAmt+=((doorsHeld?1:0)-doorAmt)*Math.min(1,dt*3.5);if(doorsHeld&&mode==='play'&&Math.abs(S.vf)>1.5)doorsHeld=false;body.doors.forEach(d=>d.rotation.y=d.userData.s*Math.max(open,doorAmt)*1.1);
 headL.color.setHex(cfg(P.car).lampc??0xfff0c8);headL.intensity=lights?2.2+lvl('lamp')*.6:0;dirtLook();if(view===2&&mode==='play')glassM.opacity=Math.min(.6,.05+cfg(P.car).dirt*.3+(cfg(P.car).tint||0)*.08)}
let cam={x:0,y:0,z:0,ok:false};
function cameraStep(dt){
 const p=car.position;
 if(far)far.position.set(camera.position.x,0,camera.position.z);
 if(mode==='camp'){campCamera(dt);cam.ok=false;return}
 lensFor(mode==='play'&&view===2);
 if(mode==='menu'){const inside=panel&&['garage','vehicles','custom'].includes(panel);
  if(!drag)mAngle+=dt*(inside?.25:.06);const th=Math.tan(25*Math.PI/180)*camera.aspect,d=Math.max(9,Math.min(15,3.2/(.48*th)));
  camera.position.set(p.x+Math.sin(mAngle)*d,p.y+d*.3,p.z+Math.cos(mAngle)*d);camera.lookAt(p.x,p.y+1.1,p.z);cam.ok=false;return}
 if(!drag&&Math.abs(S.vf)>3){orbit.a*=Math.exp(-dt*1.5);orbit.p*=Math.exp(-dt)}
 const h=S.yaw+orbit.a,fx=Math.cos(h),fz=-Math.sin(h);
 const shake=(S.surf==='rock'||S.surf==='rough')?Math.min(10,Math.abs(S.vf))*.007:0,j=()=>(Math.random()-.5)*shake;
 if(view===2){cabCamera();return}
 cam.air=(cam.air||0)+((S.gf===0?1:0)-(cam.air||0))*(1-Math.exp(-3*dt));const cd={near:.72,far:1.4}[opt('cam')]||1;let d=(view===1?7:12)*cd+cam.air*2.5;for(let q=3;q<=d+1;q+=1.2){let hit=false;near(SOLID,p.x-fx*q,p.z-fz*q,o=>{if((o.type==='leaf'||o.type==='pine')&&Math.hypot(o.x-p.x+fx*q,o.z-p.z+fz*q)<2.1*(o.k||1))hit=true});if(hit){d=Math.max(4.5,q-1.6);break}}
 const x=p.x-fx*d,z=p.z-fz*d,y=Math.max(p.y+(view===1?2.2:5)*cd+cam.air*1.2+orbit.p*6,height(x,z)+1.6),k=cam.ok?1-Math.exp(-5*dt):1;
 if(!cam.ok)cam={x,y,z,ok:true,air:cam.air};cam.x+=(x-cam.x)*k;cam.y+=(y-cam.y)*k;cam.z+=(z-cam.z)*k;camera.position.set(cam.x+j(),cam.y+j(),cam.z+j());camera.lookAt(p.x,p.y+1.6,p.z)}
let drops=[];
/* ================= missions and map ================= */
const dist=(p)=>Math.hypot(S.x-p.x,S.z-p.z);
const cellOf=p=>Math.floor((p.x+HALF)/50)+18*Math.floor((p.z+HALF)/50);
function reward(m,xp){P.money+=m;P.xp+=xp;save();tone(660,.15);setTimeout(()=>tone(990,.3),140)}
function startMission(id){const m=MISSIONS.find(m=>m.id===id);mission={m,i:0,t:0,hp:0,regions:[]};panel=null;play();note('مأموریت شروع شد: '+m.n,3)}
function target(){if(act&&!act.done&&act.route[act.i])return act.route[act.i];if(!mission)return P.mark||null;return mission.m.p[mission.i]||null}
function world(dt){
 CHESTS.forEach((c,i)=>{if(!P.chests.includes(i)&&dist(c)<4){P.chests.push(i);reward(500,50);note('صندوق مخفی! ۵۰۰ سکه',3)}});
 if(dist(GARAGE)<9&&Math.abs(S.vf)<2&&(S.fuel<99||S.hp<99)){S.fuel=S.hp=100;cfg(P.car).dmg=[0,0,0,0];note('گاراژ: بنزین و تعمیر کامل')}
 for(const c of CAMPS)if(dist(c)<8&&Math.abs(S.vf)<1){S.fuel=Math.min(100,S.fuel+dt*(has('tent')?16:8));if(has('tent')||has('box'))S.hp=Math.min(100,S.hp+dt*7);if(S.noteT<=0)note('کمپ: استراحت و سوخت‌گیری',1)}
 for(const q of PLACES)if(!P.found.includes(q.id)&&dist(q)<q.r){P.found.push(q.id);P.money+=100;save();note('📍 کشف شد: '+q.n+'  (+۱۰۰ سکه)',3.5);tone(740,.14);setTimeout(()=>tone(1110,.24),150);break}
 const cell=cellOf(S);
 for(const d of[0,1,-1,18,-18])if(!P.seen.includes(cell+d))P.seen.push(cell+d);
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
function baseMap(){const cv=document.createElement('canvas');cv.width=cv.height=300;const g=cv.getContext('2d');
 for(let i=0;i<300;i++)for(let j=0;j<300;j++){const x=i*3-HALF,z=j*3-HALF,sf=surf(x,z),h=height(x,z),sh=Math.max(.6,Math.min(1.35,1+(height(x+3,z+3)-h)*.18));let c=SURF[sf][4];
  const road=nearPath(x,z);if(road.g&&road.d<road.g.w+.8)c=road.g.s==='asphalt'?0x2b2d31:road.g.s==='mud'?0x7a4a22:road.g.s==='snow'?0xffffff:0xe0b877;
  const water=z>-55&&Math.abs(x-riverX(z))<8||x<-288&&Math.abs(z-STREAM(x))<3||Math.hypot(x-LAKE2.x,z-LAKE2.z)<LAKE2.r&&h<-.35||Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r;
  g.fillStyle=water?'#2f6f9f':`rgb(${(c>>16)*sh|0},${((c>>8)&255)*sh|0},${(c&255)*sh|0})`;g.fillRect(i,j,1,1)}
 /* mountain marks on the high ground */
 for(const [x,z,a] of PEAKS.concat(HILLS))if(a>25){const u=(x+HALF)/3,v=(z+HALF)/3;g.fillStyle='rgba(60,44,30,.9)';g.beginPath();g.moveTo(u-5,v+4);g.lineTo(u,v-5);g.lineTo(u+5,v+4);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(u-2,v-1);g.lineTo(u,v-5);g.lineTo(u+2,v-1);g.fill()}
 return cv}
function drawMap(cv,mini){const g=cv.getContext('2d'),n=cv.width;g.save();g.clearRect(0,0,n,n);
 const s=mini?2.2:n/(HALF*2),px=x=>(x+(mini?-S.x:HALF))*s+(mini?n/2:0),pz=z=>(z+(mini?-S.z:HALF))*s+(mini?n/2:0);
 g.fillStyle='#14161a';g.fillRect(0,0,n,n);g.drawImage(mapBase,px(-HALF),pz(-HALF),HALF*2*s,HALF*2*s);
 if(!mini){g.fillStyle='rgba(12,13,15,.78)';for(let i=0;i<18;i++)for(let j=0;j<18;j++)if(!P.seen.includes(i+18*j))g.fillRect(i*50*s,j*50*s,50*s+1,50*s+1);
  g.textAlign='center';g.direction='rtl';for(const q of PLACES){const found=P.found.includes(q.id);if(q.land&&!found){g.fillStyle='#c9ccd1';g.font=`bold ${n/36}px sans-serif`;g.fillText('؟',px(q.x),pz(q.z));continue}
   g.font=`bold ${n/(q.land?46:34)}px sans-serif`;g.lineWidth=3;g.strokeStyle='rgba(0,0,0,.75)';g.fillStyle=found?'#ffe28a':'#e8e8e8';const y=pz(q.z)-(q.land?9:0);g.strokeText(q.n,px(q.x),y);g.fillText(q.n,px(q.x),y);if(q.land){g.fillStyle='#ffe28a';g.fillRect(px(q.x)-3,pz(q.z)-3,6,6)}}}
 const dot=(p,c,r)=>{g.fillStyle=c;g.beginPath();g.arc(px(p.x),pz(p.z),r,0,7);g.fill()},r=n/45;
 dot(GARAGE,'#4aa8ff',r*1.3);for(const c of CAMPS)dot(c,'#7ddc6a',r);
 if(!mini){for(const m of MISSIONS)if(m.p[0])dot(m.p[0],P.done.includes(m.id)?'#888':'#ffd23f',r);CHESTS.forEach((c,i)=>{if(!P.chests.includes(i)&&P.seen.includes(cellOf(c)))dot(c,'#c98a3a',r*.8)})}
 const t=target();if(t){g.strokeStyle='#ff8a1f';g.setLineDash([6,5]);g.lineWidth=3;g.beginPath();g.moveTo(px(S.x),pz(S.z));g.lineTo(px(t.x),pz(t.z));g.stroke();g.setLineDash([]);
  dot(mini?{x:S.x+Math.max(-34,Math.min(34,t.x-S.x)),z:S.z+Math.max(-34,Math.min(34,t.z-S.z))}:t,'#ff8a1f',r*1.4)}
 netDots(g,px,pz,n,mini);
 g.translate(px(S.x),pz(S.z));g.rotate(-S.yaw);g.fillStyle='#fff';g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.moveTo(r*2,0);g.lineTo(-r*1.3,-r*1.3);g.lineTo(-r*.5,0);g.lineTo(-r*1.3,r*1.3);g.closePath();g.fill();g.stroke();g.restore()}
function openMap(){const m=$('map');m.hidden=false;release();
 m.innerHTML='<canvas width="600" height="600" aria-label="نقشه؛ برای مقصد لمس کن"></canvas><div id="mapside"><b style="color:var(--gold)">نقشه</b><br>🔵 گاراژ<br>🟢 کمپ<br>🟡 مأموریت<br>🟤 صندوق<br>▲ تو<br><br>برای علامت‌گذاری مقصد روی نقشه بزن.<br><br><button data-a="closemap">بستن</button><br><br><b style="color:var(--gold)">کشف‌شده‌ها ('+P.found.length+' از '+PLACES.length+')</b>'+(PLACES.filter(q=>P.found.includes(q.id)).map(q=>'<br><button data-go="'+q.id+'">📍 '+q.n+'</button>').join('')||'<br>هنوز جایی کشف نشده')+'</div>';
 const cv=m.querySelector('canvas');drawMap(cv);
 cv.onpointerdown=e=>{const [x,y]=local(e,cv);P.mark={x:x/cv.clientWidth*HALF*2-HALF,z:y/cv.clientHeight*HALF*2-HALF};mission=null;save();drawMap(cv)}}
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
['lock','قفل دیفرانسیل',svg('<path d="M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3M12 14v3"/>')],['gear','دنده',svg('<path d="M5 5v14M12 5v14M19 5v7H5"/>')],['horn','بوق',svg('<path d="M4 10v4h4l8 5V5l-8 5zM19 9q2 3 0 6"/>')],['lamp','چراغ',svg('<path d="M10 5a7 7 0 0 0 0 14zM14 8h7M14 12h7M14 16h7"/>')],['door','درها',svg('<path d="M5 21V9l6-6h8v18zM5 11h14M14 15h2"/>')],['view','دوربین',svg('<rect x="3" y="7" width="18" height="12" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 7l2-3h4l2 3"/>')],['photo','عکس',svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4" fill="currentColor"/>')],['winch','وینچ',svg('<path d="M12 2v9a5 5 0 1 1-8 2"/>')],['map','نقشه',svg('<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>')],['menu','منو',svg('<path d="M4 6h16M4 12h16M4 18h16"/>')]];
$('tools').innerHTML=TOOLS.map(([a,l,i])=>`<button data-a="${a}" aria-label="${l}">${i}</button>`).join('');
const hex=c=>'#'+c.toString(16).padStart(6,'0');
const sw=(kind,v)=>`<div class="row">${PAINTS.map(c=>`<button class="sw" aria-label="رنگ" data-${kind}="${c}" style="background:${hex(c)}"></button>`).join('')}</div>`;
let preview=null,viewCar=null;
const PANELS={
garage(){const k=cfg(P.car),c=CARS[P.car];return `<h2>گاراژ: ${c.n}</h2><div class="row"><button data-p="vehicles">خودروها</button><button data-p="custom">شخصی‌سازی و فروشگاه</button></div><button data-a="doors">🚪 ${doorsHeld?'بستن':'باز کردن'} هر چهار در</button><br>کثیفی ${Math.round(k.dirt*100)}٪ · سلامت ${Math.round(S.hp)}٪ · بنزین ${Math.round(S.fuel)}٪
 <div class="row"><button data-a="wash">شست‌وشو</button><button data-a="fix">تعمیر و سوخت</button></div>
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
settings(){const s=P.set,o=(k,v,t)=>`<button data-set="${k}:${v}" class="${String(s[k])===String(v)?'on':''}">${t}</button>`;return `<h2>تنظیمات</h2>گرافیک<div class="row">${o('gfx','low','کم')}${o('gfx','medium','متوسط')}${o('gfx','high','زیاد')}${o('gfx','ultra','اولترا')}</div><details><summary>تنظیم جداگانه‌ی گرافیک</summary>${[['res','وضوح تصویر',[['low','کم'],['mid','متوسط'],['high','زیاد']]],['tex','کیفیت بافت',[['low','کم'],['high','زیاد']]],['shadow','سایه',[['off','خاموش'],['mid','متوسط'],['high','زیاد']]],['veg','فاصله‌ی گیاهان',[['near','نزدیک'],['mid','متوسط'],['far','دور']]],['dist','فاصله‌ی دید اشیا',[['near','نزدیک'],['mid','متوسط'],['far','دور']]],['cam','فاصله‌ی دوربین',[['near','نزدیک'],['mid','متوسط'],['far','دور']]],['parts','ذرات',[['low','کم'],['full','کامل']]],['refl','بازتاب',[['off','خاموش'],['on','روشن']]],['fx','جلوه‌های محیطی',[['off','خاموش'],['on','روشن']]]].map(([k,n,v])=>`${n}<div class="row">${[['auto','خودکار'],...v].map(([a,t])=>`<button data-set="${k}:${a}" class="${(s[k]||'auto')===a?'on':''}">${t}</button>`).join('')}</div>`).join('')}</details>شمارنده‌ی FPS<div class="row">${[['on','نمایش'],['off','پنهان']].map(([a,t])=>`<button data-set="fps:${a}" class="${(s.fps||'on')===a?'on':''}">${t}</button>`).join('')}</div>
 گذر شب و روز · ساعت ${clock(P.tod)}<div class="row">${o('flow',true,'روشن')}${o('flow',false,'ثابت')}</div>
 صدا<div class="row">${o('sound',true,'روشن')}${o('sound',false,'خاموش')}</div>آسیب ماشین<div class="row">${o('damage','off','خاموش')}${o('damage','low','کم')}${o('damage','normal','عادی')}</div>
 فرمان<div class="row">${o('ctrl','wheel','فرمان')}${o('ctrl','stick','جوی‌استیک')}</div>
 اندازه دکمه‌ها<div class="row">${o('btn',.85,'کوچک')}${o('btn',1,'عادی')}${o('btn',1.15,'بزرگ')}</div>هوا<div class="row">${o('auto',true,'خودکار')}${Object.entries(WEATHER).map(([k,w])=>`<button data-w="${k}" class="${!s.auto&&(weather===k||(k==='sunset'&&P.tod>=17&&P.tod<19&&weather==='sunny')||(k==='night'&&isNight()&&weather==='sunny'))?'on':''}">${w[0]}</button>`).join('')}</div>
 گالری<div id="photos" class="row">${P.photos.map(p=>p.startsWith('data:image/jpeg')?`<img alt="عکس ثبت‌شده" src="${p}">`:'').join('')||'هنوز عکسی نیست.'}</div>`},
help(){return '<h2>راهنما</h2>فرمان را بچرخان (یا در تنظیمات جوی‌استیک را انتخاب کن). برای چرخاندن دوربین انگشتت را روی تصویر بکش.<br>پدال بلند: گاز · پدال پهن: ترمز · اهرم: دستی (دریفت).<br>دکمه‌های بالا به ترتیب: چهارچرخ، دنده، بوق، چراغ، درها، دوربین، عکس، وینچ، نقشه، منو.<br>گاراژ (خانه‌ی سقف‌زرد) و کمپ‌ها بنزین می‌دهند.<br>در گل و برف گاز را ممتد نگه ندار. اگر گیر کردی گاز و عقب را نوبتی بزن.<br>ستون نور زرد هدف مأموریت است.<br>شب‌ها ماشین را نگه دار و دکمه‌ی «کمپ» را بزن.'},
fuel(){return `<h2>بنزین</h2>باک: <b>${Math.round(S.fuel)}٪</b> · سلامت ماشین: ${Math.round(S.hp)}٪<div class="row"><button data-a="fix">پر کردن باک و تعمیر</button></div><p>در بازی هم با رفتن به گاراژ یا کمپ سوخت می‌گیری.</p>`},
mapset(){return `<h2>شخصی‌سازی نقشه</h2>هوا<div class="row"><button data-set="auto:true" class="${P.set.auto?'on':''}">خودکار</button>${Object.entries(WEATHER).map(([k,w])=>`<button data-w="${k}" class="${!P.set.auto&&weather===k?'on':''}">${w[0]}</button>`).join('')}</div>گذر شب و روز · ساعت ${clock(P.tod)}<div class="row"><button data-set="flow:true" class="${P.set.flow!==false?'on':''}">روشن</button><button data-set="flow:false" class="${P.set.flow===false?'on':''}">ثابت</button></div><div class="row"><button data-a="map">باز کردن نقشه و انتخاب مقصد</button></div>`},
guide(){return PANELS.help()+PANELS.credits()+'<div class="row"><button data-p="settings">تنظیمات</button></div>'},
credits(){return '<h2>سازندگان</h2><b>سید مهدی موسوی</b><br>اینستاگرام: <bdi style="user-select:text;-webkit-user-select:text">mahdi1388.taji</bdi><br>کمک در ساخت: Claude'}};
/* ================= the menu: a bird's-eye picture of the real world, drawn once ================= */
let menuCar=false,mapDirty=true,aerialShown=false;
const LABELS=[['⛰ مسیر قله',-72,-394,30],['❄ منطقه برفی',305,-335,8],['⚒ معدن متروکه',350,-40,16],['🌲 جنگل انبوه',-365,45,14],['🌵 بیابان',320,220,12],['≋ دریاچه',-290,320,6],['∩ تونل کوهستانی',-46,-339,6],['◭ دره صخره‌ها',370,-185,18]];
const aerial=()=>mode==='menu'&&!menuCar&&!['garage','vehicles','custom'].includes(panel);
function aerialFrame(n){
 if(!aerial()){aerialShown=false;return false}
 const draws=!aerialShown||mapDirty||n<4||n===20||n===45||n===70;
 if(draws){const tod=P.tod,wx=weather;P.tod=12;weather='sunny';sky(0);P.tod=tod;weather=wx;
  lensFor(false);camera.fov=40;camera.far=3000;camera.updateProjectionMatrix();if(camera.view)camera.view.enabled=false,camera.updateProjectionMatrix();
  camera.up.set(0,1,0);camera.position.set(0,350,610);camera.lookAt(0,-25,-30);camera.updateMatrixWorld();
  scene.fog.near=900;scene.fog.far=2400;
  const hide=[far,clouds,rig,sunGlow].filter(Boolean),was=hide.map(o=>o.visible);hide.forEach(o=>o.visible=false);room.visible=false;
  for(const q of lands)if(q.m.geometry!==q.low)q.m.geometry=q.low;for(const q of sites)q.m.visible=true;for(const v of veg)v.m.visible=v.lod!==1;
  draw();hide.forEach((o,i)=>o.visible=was[i]);camera.far=1500;camera.updateProjectionMatrix();
  $('labels').innerHTML=LABELS.map(([t,x,z,up])=>{const v=new THREE.Vector3(x,height(x,z)+up,z).project(camera);return Math.abs(v.x)<.95&&v.y<.8&&v.y>-.55?`<span style="left:${(v.x+1)*50}%;top:${(1-v.y)*50}%">${t}</span>`:''}).join('');
  mapDirty=false;aerialShown=true}
 if(n===20||n===45||n===70)rescue((n-20)/25);
 return true}
function ui(){const playing=mode==='play',camping=mode==='camp',live=['multi','chat','music'].includes(panel);
 $('menu').style.display=playing||camping||panel?'none':'';$('pad').hidden=!playing;$('camp').hidden=!camping;
 const p=$('panel');p.hidden=camping||!panel||playing&&!live;if(!p.hidden){const y=p.scrollTop,same=p.dataset.p===panel;p.innerHTML='<button data-a="close" style="float:left">✕</button>'+PANELS[panel]();p.dataset.p=panel;p.scrollTop=same?y:0}
 musHud();socialHud();$('sside').hidden=!!panel;$('m-fuel').textContent=Math.round(S.fuel)+'%';$('m-coin').textContent=P.money;$('labels').hidden=!aerial();mapDirty=true;
 $('wallet').textContent=`Multiplayer Update V2 · نسخه ۱۱ · سطح ${1+(P.xp/300|0)} · ${CARS[P.car].n}`;
 const inside=!playing&&['garage','vehicles','custom'].includes(panel);room.visible=inside;
 for(const [a,on] of[['four',four],['lock',locked],['gear',gear>0],['lamp',lights]])$('tools').querySelector(`[data-a="${a}"]`).classList.toggle('on',on);
 const b=P.set.btn;$('drive').style.zoom=$('pedals').style.zoom=$('wheel').style.zoom=b;$('wheel').hidden=P.set.ctrl==='stick';$('drive').hidden=P.set.ctrl!=='stick';
 if(camera)camera.setViewOffset(W,H,playing||camping?0:W*(panel?.24:0),0,W,H)}
function release(){for(const k in held)press(k,false);for(const s of sticks)s.reset();drag=null;turn=null;wheelDeg=0;setWheel(0)}
function play(){audio();endPreview();mode='play';panel=null;cam.ok=false;room.visible=false;$('map').hidden=true;ui()}
function toMenu(){if(camp)endCamp();release();mode='menu';panel=null;$('map').hidden=true;save();ui()}
function endPreview(){if(preview){const k=cfg(P.car);k.parts=k.parts.filter(x=>x!==preview);preview=null;buildCar()}if(viewCar!==null){P.car=viewCar;viewCar=null;buildCar()}}
function installPart(id){const k=cfg(P.car);if(TYRES.includes(id))k.parts=k.parts.filter(x=>!TYRES.includes(x));k.parts.push(id)}
const ACT={play,menuview(){menuCar=!menuCar;cam.ok=false},close(){endPreview();panel=null},map:openMap,closemap(){$('map').hidden=true},menu:toMenu,
 four(){four=!four;note(four?'چهارچرخ روشن':'چهارچرخ خاموش')},gear(){gear=(gear+1)%3;note(['دنده خودکار','دنده سنگین (۱)','دنده ۲'][gear]);tone(120,.09)},
 horn(){tone(392,.5,'square',.12);tone(494,.5,'square',.1)},lamp(){lights=!lights},doors(){doorsHeld=!doorsHeld;tone(200,.1,'triangle');if(panel==='garage')ui()},door(){if(mode==='play'&&Math.abs(S.vf)>1)note('اول توقف کن');else{doorT=2.4;tone(200,.1,'triangle')}},
 view(){view=(view+1)%3;cam.ok=false;orbit.a=orbit.p=0;note(['پشت ماشین','نمای سینمایی','داخل کابین'][view])},photo(){wantShot=true},
 recover(){recover()},lock(){locked=!locked;note(locked?'قفل دیفرانسیل روشن':'قفل دیفرانسیل خاموش');tone(100,.12)},
 winch(){if(!has('winch'))S.hp=Math.max(15,S.hp-8);S.fuel=Math.max(0,S.fuel-2);if(S.fuel<10)S.fuel=10;S.bog=0;S.stuck=false;S.vx=S.vz=0;const u=height(S.x+2,S.z)-height(S.x-2,S.z),w=height(S.x,S.z+2)-height(S.x,S.z-2),l=Math.hypot(u,w)||1;S.x-=u/l*3;S.z-=w/l*3;settle();note(has('winch')?'وینچ تو را بیرون کشید':'بدون وینچ: کمی آسیب دیدی')},
 camp:()=>startCamp(),skip(){if(camp){camp.phase='ui';camp.t=Math.max(camp.t,3);camp.a=Math.atan2(camp.p.z,camp.p.x);campUI()}},
 rest(){if(camp&&camp.phase==='ui'){camp.phase='rest';camp.t=0;camp.from=P.tod;camp.span=((6.3-P.tod)+24)%24;campUI()}},drive(){endCamp()},
 wash(){if(washT>0)return;washT=3.6;for(let i=0;i<14;i++)setTimeout(()=>tone(700+Math.random()*900,.18,'sine',.03,300),i*230)},fix(){S.hp=S.fuel=100;cfg(P.car).dmg=[0,0,0,0]}};
$('stage').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!renderer)return;const d=b.dataset,k=cfg(P.car);
 if(d.a){ACT[d.a]();if(d.a==='photo')return}
 else if(d.p){audio();endPreview();panel=d.p;mAngle=.7}
 else if(d.go){const q=PLACES.find(p=>p.id===d.go);P.mark={x:q.x,z:q.z};$('map').hidden=true;play();note('مقصد: '+q.n,3)}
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
function keyb(e,on){if(mode!=='play'||e.target&&e.target.tagName==='INPUT')return;const k=e.key;if(k===' '){e.preventDefault();press('hand',on)}else if(k.startsWith('Arrow')){e.preventDefault();keys[k]=on;sticks[0].set((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0))}}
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
 rtMain=new THREE.WebGLRenderTarget(4,4,o);rtRefl=new THREE.WebGLRenderTarget(4,4,o);U.uRefl.value=rtRefl.texture;
 sunV=new THREE.Vector3();carV=new THREE.Vector3();quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);quadScene=new THREE.Scene();
 quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{t:{value:rtMain.texture},sun:{value:new THREE.Vector2()},car:{value:new THREE.Vector2()},rays:{value:0},blur:{value:0},asp:{value:2},px:{value:new THREE.Vector2(.001,.002)},aa:{value:1}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 vUv;uniform sampler2D t;uniform vec2 sun,car;uniform float rays,blur,asp,aa;uniform vec2 px;
float lum(vec3 c){float l=dot(c,vec3(.299,.587,.114));return sqrt(l/(1.+l));}
vec3 smoothEdge(vec2 u){vec3 m=texture2D(t,u).rgb;
 float nw=lum(texture2D(t,u+vec2(-.5,.5)*px).rgb),ne=lum(texture2D(t,u+vec2(.5,.5)*px).rgb),sw=lum(texture2D(t,u-vec2(.5,.5)*px).rgb),se=lum(texture2D(t,u+vec2(.5,-.5)*px).rgb),lm=lum(m);
 float mn=min(lm,min(min(nw,ne),min(sw,se))),mx=max(lm,max(max(nw,ne),max(sw,se)));if(mx-mn<max(.04,mx*.125))return m;
 vec2 dir=vec2((sw+se)-(nw+ne),(nw+sw)-(ne+se));float rc=1./(min(abs(dir.x),abs(dir.y))+max((nw+ne+sw+se)*.03125,.0078));dir=clamp(dir*rc,-6.,6.)*px;
 vec3 a=.5*(texture2D(t,u-dir*.167).rgb+texture2D(t,u+dir*.167).rgb);vec3 b=a*.5+.25*(texture2D(t,u-dir*.5).rgb+texture2D(t,u+dir*.5).rgb);float lb=lum(b);return (lb<mn||lb>mx)?a:b;}
void main(){vec2 d=vUv-vec2(.5,.55);float keep=smoothstep(.16,.5,length((vUv-car)*vec2(asp*.55,1.)));vec3 c=vec3(0.);
if(blur>.002){for(int i=0;i<6;i++)c+=texture2D(t,vUv-d*blur*keep*float(i)/5.).rgb;c/=6.;}else c=aa>.5?smoothEdge(vUv):texture2D(t,vUv).rgb;
if(rays>0.){vec2 st=(sun-vUv)/16.,p=vUv;float w=1.;vec3 r=vec3(0.);for(int i=0;i<16;i++){p+=st;vec3 s=texture2D(t,clamp(p,0.,1.)).rgb;r+=min(max(s-.9,0.),vec3(.5))*w*smoothstep(.45,.65,p.y);w*=.897;}c+=r*rays*.074;}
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
 if(post&&!room.visible&&opt('refl')!=='off'&&puddlesNear()){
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
 const g=P.set.gfx;renderer.setPixelRatio(Math.min(devicePixelRatio,{low:.75,mid:1.1,high:1.6}[opt('res')]||(g==='low'?.75:g==='medium'?1.25:g==='high'?1.6:2)));renderer.setSize(W,H,false);camera.aspect=W/H;
 setPost(opt('fx')!=='off'&&(g!=='low'||opt('fx')==='on')&&renderer.capabilities.isWebGL2&&!noPost);const pr=renderer.getPixelRatio(),bw=Math.floor(W*pr),bh=Math.floor(H*pr);const ms4=g==='ultra';if(ms4!==!!rtMain.isWebGLMultisampleRenderTarget){const o={type:THREE.HalfFloatType,format:THREE.RGBAFormat};rtMain.dispose();rtMain=ms4?new THREE.WebGLMultisampleRenderTarget(4,4,o):new THREE.WebGLRenderTarget(4,4,o);if(ms4)rtMain.samples=2;quad.material.uniforms.t.value=rtMain.texture}
 quad.material.uniforms.aa.value=ms4?0:1;quad.material.uniforms.px.value.set(1/bw,1/bh);rtMain.setSize(bw,bh);rtRefl.setSize(bw>>1,bh>>1);U.uRes.value.set(bw,bh);
 sun.castShadow=opt('shadow')==='auto'?g!=='low':opt('shadow')!=='off';const ms={mid:1024,high:2048}[opt('shadow')]||(g==='ultra'?2048:1024);
 if(landMat){const a={low:1,high:8}[opt('tex')]||(g==='low'?1:4);for(const t of[landMat.map,landMat.bumpMap])if(t&&t.anisotropy!==a){t.anisotropy=a;t.needsUpdate=true}}if(sun.shadow.mapSize.x!==ms){sun.shadow.mapSize.set(ms,ms);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}
 camera.updateProjectionMatrix();mapDirty=true;ui()}
/* ================= multiplayer over one Wi-Fi or hotspot ================= */
/* One phone (the installed app) runs a small relay; everyone, the host too, joins it by WebSocket. */
const PORT=47111,PCOL=[0xd8301f,0x2458b8,0x35a04a,0xffd23f],PCSS=['#ff5a45','#4f8cff','#4fd069','#ffd23f'];
const NET={ws:null,id:0,on:false,hosting:false,want:false,url:'',status:'وصل نیستی',room:'',tries:0,timer:0,rooms:null,scanning:false,peers:{},chat:[],ready:false,sent:0,hello:'',helloT:0,found:[],unread:0};
let act=null,ropeT=0,rope=null;
const native=()=>typeof window!=='undefined'&&window.Native?window.Native:null;
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=(v,lo,hi,d)=>{v=+v;return Number.isFinite(v)?Math.max(lo,Math.min(hi,v)):d||0};
const myName=()=>(P.nick||'').trim()||'بازیکن '+(NET.id||1);
const peers=()=>Object.values(NET.peers);
const nameOf=id=>id===NET.id?myName():(NET.peers[id]||{}).name||'بازیکن '+id;
function netRefresh(){const f=document.activeElement;if(panel&&['multi','chat'].includes(panel)&&!(f&&f.tagName==='INPUT'))ui();socialHud()}
function netSend(o){if(NET.on&&NET.ws.readyState===1&&NET.ws.bufferedAmount<20000)NET.ws.send(JSON.stringify(o))}
function connect(url){
 leave(true);NET.want=true;NET.url=url;NET.status='در حال اتصال…';netRefresh();
 let ws;try{ws=new WebSocket(url)}catch(e){NET.status='نشانی درست نیست';NET.want=false;netRefresh();return}
 NET.ws=ws;
 const giveUp=setTimeout(()=>{if(NET.ws===ws&&!NET.on)ws.close()},6000);
 ws.onmessage=e=>{if(NET.ws!==ws)return;let m;try{m=JSON.parse(e.data)}catch(x){return}netMessage(m)};
 ws.onclose=()=>{clearTimeout(giveUp);if(NET.ws!==ws)return;const was=NET.on;NET.on=false;for(const id in NET.peers)dropPeer(id);endActivity();
  if(!NET.want){NET.status='وصل نیستی';netRefresh();return}
  if(NET.tries<8){NET.tries++;NET.status=(was?'اتصال قطع شد':'اتاق پیدا نشد')+' · تلاش دوباره '+NET.tries+' از ۸';NET.timer=setTimeout(()=>{if(NET.want){const n=NET.tries,h=NET.hosting;connect(url);NET.tries=n;NET.hosting=h}},3000)}
  else{NET.status='اتصال برقرار نشد. وای‌فای و نشانی میزبان را بررسی کن';NET.want=false}
  netRefresh()}}
function leave(quiet){clearTimeout(NET.timer);NET.want=false;NET.tries=0;const ws=NET.ws;NET.ws=null;NET.on=false;NET.ready=false;NET.id=0;if(ws)ws.close();for(const id in NET.peers)dropPeer(id);endActivity();
 if(!quiet){if(NET.hosting&&native()){native().stopHost();NET.hosting=false}NET.status='وصل نیستی';netRefresh()}}
function hostRoom(){const n=native();if(!n){NET.status='ساختن اتاق فقط در برنامه‌ی نصب‌شده (APK) ممکن است';netRefresh();return}
 const err=n.host('اتاق '+myName());if(err){NET.status='اتاق ساخته نشد: '+err;netRefresh();return}
 connect('ws://127.0.0.1:'+PORT);NET.hosting=true;netRefresh()}
function joinRoom(ip){ip=String(ip||'').trim().replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
 if(!/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)){NET.status='نشانی میزبان را کامل بنویس، مثل 192.168.43.1';netRefresh();return}
 P.mpIp=ip;save();if(NET.hosting&&native()){native().stopHost();NET.hosting=false}connect('ws://'+ip+':'+PORT)}
function findRooms(){const n=native();if(!n||NET.scanning)return;NET.scanning=true;NET.rooms=null;n.scan();netRefresh();
 const wait=setInterval(()=>{const r=n.scanResult();if(!r)return;clearInterval(wait);NET.scanning=false;try{NET.rooms=JSON.parse(r)}catch(e){NET.rooms=[]}netRefresh()},400)}
function myIps(){try{return native()?JSON.parse(native().ips()):[]}catch(e){return[]}}

/* ---------- what we tell the others ---------- */
function myLook(){const k=cfg(P.car);return{car:P.car,parts:k.parts,tsize:k.tsize,rimc:k.rimc,roofc:k.roofc,rstyle:k.rstyle,lampc:k.lampc,tint:k.tint,finish:k.finish}}
function sendHello(){const h={k:'h',name:myName(),look:myLook()};NET.hello=JSON.stringify(h);netSend(h)}
const flipped=()=>Math.abs(S.roll)>1.25||Math.abs(S.pitch)>1.35;
function sendState(){if(!car||S.cy==null)return;const r=v=>Math.round(v*1000)/1000,playing=mode==='play',R=rigOf();
 netSend({k:'s',ts:Math.round(performance.now()),p:[r(car.position.x),r(car.position.y),r(car.position.z)],o:[r(car.rotation.x),r(car.rotation.y),r(car.rotation.z)],v:[r(S.vx),r(S.vz),r(S.vf)],st:r(J.x),
  w:wheels.map(w=>r(w.hub.position.y)),f:(lights?1:0)|(S.stuck||S.bog>.6?2:0)|(playing?4:0)|(playing&&needRecover()?8:0)|(doorsHeld?16:0)|(NET.ready?32:0),hp:Math.round(S.hp)})}

/* ---------- the others' cars ---------- */
function cleanLook(l){l=l||{};const ids=PARTS.map(p=>p[1]),o={car:Math.round(num(l.car,0,CARS.length-1,0)),parts:Array.isArray(l.parts)?l.parts.filter(p=>ids.includes(p)):[],own:[],up:{},dirt:0,snow:0};
 for(const [k,lo,hi] of[['tsize',0,TSIZE.length-1],['rimc',0,0xffffff],['roofc',0,0xffffff],['rstyle',0,9],['lampc',0,0xffffff],['tint',0,2],['finish',0,2]])if(l[k]!=null&&Number.isFinite(+l[k]))o[k]=Math.round(num(l[k],lo,hi,0));return o}
/* the ordinary car builder, run with the other player's choices and then put back */
function buildRemote(look,colour){
 const keep={car,body,wheels,spins,paint,glassM,headL,roofSnow,ci:P.car,ck:P.cars[look.car],RIG,rigKey};
 let out;
 try{P.car=look.car;P.cars[look.car]=Object.assign({},look,{color:colour});car=null;remoteBuild=true;buildCar();
  out={car,body,wheels,spins};const lamps=[];car.traverse(o=>{if(o.isLight)lamps.push(o);if(o.isMesh)o.castShadow=false});for(const l of lamps){if(l.parent)l.parent.remove(l)}
  paint.color.copy(col(colour));out.r=spec().r}
 finally{remoteBuild=false;P.car=keep.ci;if(keep.ck)P.cars[look.car]=keep.ck;else delete P.cars[look.car];
  ({car,body,wheels,spins,paint,glassM,headL,roofSnow,RIG,rigKey}=keep)}
 return out}
function tag(p){if(!p.tag){const cv=document.createElement('canvas');cv.width=256;cv.height=72;const t=new THREE.CanvasTexture(cv);p.tag=new THREE.Sprite(new THREE.SpriteMaterial({map:t,sizeAttenuation:false,depthTest:false,transparent:true,fog:false}));p.tag.scale.set(.3,.084,1);p.tag.renderOrder=9;scene.add(p.tag);p.cv=cv}
 const text=p.dist!=null?Math.round(p.dist)+' متر':'';if(p.tagText===p.name+text)return;p.tagText=p.name+text;const g=p.cv.getContext('2d');g.clearRect(0,0,256,72);g.fillStyle='rgba(8,10,13,.68)';g.fillRect(4,2,248,68);g.fillStyle=PCSS[p.id-1];g.fillRect(4,2,9,68);
 g.textAlign='center';g.direction='rtl';g.fillStyle='#fff';g.font='bold 30px sans-serif';g.fillText(p.name,132,34,230);g.font='22px sans-serif';g.fillStyle='#cfd8e3';g.fillText(text,132,62);p.tag.material.map.needsUpdate=true}
function freeCar(p){if(p.m){rig.remove(p.m.car);p.m.car.traverse(o=>{if(o.isMesh)o.geometry.dispose()});p.m=null}if(p.shade){scene.remove(p.shade);p.shade.geometry.dispose();p.shade=null}}
function dropPeer(id){const p=NET.peers[id];if(!p)return;freeCar(p);if(p.tag){scene.remove(p.tag);p.tag.material.map.dispose();p.tag.material.dispose()}delete NET.peers[id]}
function peerHello(id,d){let p=NET.peers[id];const look=cleanLook(d.look),key=JSON.stringify(look);
 if(!p)p=NET.peers[id]={id,buf:[],off:null,f:0,hp:100};
 p.name=String(d.name||'').slice(0,16)||'بازیکن '+id;p.tagText='';
 if(p.key!==key){freeCar(p);p.key=key;p.look=look;p.m=buildRemote(look,PCOL[id-1]);p.m.car.visible=false;p.shade=groundShadow(CARS[look.car].len);p.shade.visible=false;scene.add(p.shade)}
 tag(p);p.tag.visible=false;netRefresh()}
function peerState(id,d){const p=NET.peers[id];if(!p||!Array.isArray(d.p)||!Array.isArray(d.o))return;
 const now=performance.now(),ts=num(d.ts,0,1e12,0),off=now-ts;p.off=p.off==null?off:Math.min(p.off+2,off);
 const last=p.buf[p.buf.length-1];if(last&&ts<=last.ts)return;
 p.f=d.f|0;p.hp=num(d.hp,0,100,100);
 p.buf.push({ts,p:[0,1,2].map(i=>num(d.p[i],-600,600,0)),o:[0,1,2].map(i=>num(d.o[i],-100,100,0)),v:[0,1,2].map(i=>num((d.v||[])[i],-80,80,0)),st:num(d.st,-1,1,0),w:[0,1,2,3].map(i=>num((d.w||[])[i],0,3,.5))});
 if(p.buf.length>30)p.buf.shift()}
const turn2=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
/* shown a little in the past, so there is nearly always a later position to glide towards */
function peerPose(p,now,dt){const B=p.buf;if(!p.m||!B.length)return;const t=now-p.off-130;
 let i=B.length-1;while(i>0&&B[i].ts>t)i--;const a=B[i],b=B[i+1];
 let k=0,ahead=0;if(b)k=Math.max(0,Math.min(1,(t-a.ts)/(b.ts-a.ts||1)));else ahead=Math.max(0,Math.min(.25,(t-a.ts)/1000));
 const n=b||a,o=p.m.car,x=a.p[0]+(n.p[0]-a.p[0])*k+a.v[0]*ahead,y=a.p[1]+(n.p[1]-a.p[1])*k,z=a.p[2]+(n.p[2]-a.p[2])*k+a.v[1]*ahead;
 o.position.set(x,y,z);o.rotation.set(turn2(a.o[0],n.o[0],k),turn2(a.o[1],n.o[1],k),turn2(a.o[2],n.o[2],k));
 const st=a.st+(n.st-a.st)*k;p.m.wheels.forEach((w,j)=>{w.hub.position.y=a.w[j]+(n.w[j]-a.w[j])*k;if(w.front)w.hub.rotation.y=-st*.5});
 const spin=(a.v[2]/(p.m.r||.6))*dt;for(const s of p.m.spins)s.rotation.z-=spin;
 if(p.m.body.sw)p.m.body.sw.rotation.x=-st*2.2;
 p.amt=(p.amt||0)+(((p.f&16)?1:0)-(p.amt||0))*Math.min(1,dt*3.5);for(const dr of p.m.body.doors)dr.rotation.y=dr.userData.s*p.amt*1.1;
 p.x=x;p.y=y;p.z=z}

/* ---------- messages ---------- */
function netMessage(m){
 if(m.t==='full'){NET.status='اتاق پر است (حداکثر ۴ نفر)';NET.want=false;netRefresh();return}
 if(m.t==='welcome'){NET.on=true;NET.id=m.id|0;NET.room=String(m.room||'');NET.tries=0;NET.status='وصل شدی';NET.found=[];sendHello();say2('وارد '+NET.room+' شدی');netRefresh();return}
 if(m.t==='join'){sendHello();if(NET.found.length)netSend({k:'found',n:NET.found});return}
 if(m.t==='leave'){const p=NET.peers[m.id];if(p){say2(p.name+' خارج شد');dropPeer(m.id)}netRefresh();return}
 if(m.t!=='m'||!m.d||!(m.id>=1&&m.id<=4))return;const d=m.d,id=m.id|0;
 if(d.k==='s')peerState(id,d);
 else if(d.k==='h'){const fresh=!NET.peers[id];peerHello(id,d);if(fresh){say2(NET.peers[id].name+' وارد شد');sendHello()}}
 else if(d.k==='c')addChat(id,String(d.m||'').slice(0,80));
 else if(d.k==='go')startActivity(d.a,id);
 else if(d.k==='pr'){if(act&&act.a===d.a){act.prog[id]={i:Math.round(num(d.i,0,99,0)),t:num(d.t,0,1e5,0)}}}
 else if(d.k==='found'){for(const n of[].concat(d.n))findPoint(Math.round(num(n,0,5,0)),id,true)}
 else if(d.k==='tow'&&d.to===NET.id)towed(id);
 else if(d.k==='thanks'&&d.to===NET.id){P.money+=80;say2('نجات موفق: ۸۰ سکه');save()}}

/* ---------- chat ---------- */
const QUICK=['بیا کمپ','منتظرم بمان','از این مسیر برو','کمک! گیر کردم','آماده‌ام','آفرین!'];
function addChat(id,text){if(!text)return;NET.chat.push({id,n:nameOf(id),m:text,at:performance.now()});if(NET.chat.length>40)NET.chat.shift();if(id!==NET.id){if(panel!=='chat')NET.unread++;tone(880,.08,'sine',.06)}netRefresh()}
function sendChat(text){text=String(text||'').trim().slice(0,80);if(!text||!NET.on)return;netSend({k:'c',m:text});addChat(NET.id,text)}
function say2(t){NET.chat.push({id:0,n:'',m:t,at:performance.now()});if(NET.chat.length>40)NET.chat.shift();socialHud()}

/* ---------- things to do together ---------- */
const trailP=z=>[trailX(z),z];
const ACTS={
 race:{n:'مسابقه‌ی آفرود',t:'دور گِلی جنوب کمپ. هر که زودتر برسد برنده است.',route:()=>[[6,150],[18,205],[-8,255],[25,318],[62,262],[55,185],[6,150]]},
 time:{n:'مسابقه‌ی زمان‌دار',t:'دور شرقی با شروع مشترک و ۴ دقیقه مهلت.',limit:240,route:()=>[[100,45],[160,58],[215,38],[240,110],[268,165],[222,205],[108,190],[106,110]]},
 climb:{n:'صعود گروهی',t:'تا قله؛ هر ایستگاه وقتی ثبت می‌شود که همه به آن رسیده باشند.',team:true,route:()=>[trailP(-25),trailP(-75),trailP(-125),trailP(-170),[SUMMIT.x,SUMMIT.z]]}};
function startActivity(a,by){const A0=ACTS[a];if(!A0||!NET.on)return;act={a,A:A0,route:A0.route().map(([x,z])=>({x,z})),i:0,mine:0,t0:performance.now()+5000,prog:{},who:[NET.id,...peers().map(p=>p.id)],done:false,count:6};
 say2(nameOf(by)+' «'+A0.n+'» را شروع کرد');if(mode!=='play'){play()}panel=null;ui()}
function askStart(a){if(!NET.on||!peers().length){say2('برای شروع باید دست‌کم دو نفر در اتاق باشید');netRefresh();return}netSend({k:'go',a});startActivity(a,NET.id)}
function endActivity(){act=null}
function ranking(){return act.who.map(id=>({id,p:id===NET.id?{i:act.mine,t:act.time||0}:act.prog[id]||{i:0,t:0}})).sort((a,b)=>b.p.i-a.p.i||a.p.t-b.p.t)}
function runActivity(now){if(!act||act.done)return;const left=(act.t0-now)/1000;
 if(left>0){if(Math.ceil(left)<act.count){act.count=Math.ceil(left);note('شروع تا '+act.count,1.1);tone(600,.12)}return}
 if(act.count){act.count=0;note('حرکت!',1.5);tone(1100,.3)}
 const t=(now-act.t0)/1000,n=act.route.length,here=act.route[act.mine];
 act.who=act.who.filter(id=>id===NET.id||NET.peers[id]);
 if(here&&Math.hypot(S.x-here.x,S.z-here.z)<9){act.mine++;act.time=Math.round(t*10)/10;tone(900,.15,'sine',.08);netSend({k:'pr',a:act.a,i:act.mine,t:act.time})}
 if(act.A.team){const team=Math.min(...act.who.map(id=>id===NET.id?act.mine:(act.prog[id]||{}).i||0));if(team>act.i){act.i=team;if(team<n)note('همه رسیدید. ایستگاه بعد',2)}
  if(act.i>=n){act.done=true;P.money+=400;save();say2('صعود گروهی کامل شد! هر نفر ۴۰۰ سکه');return}}
 else act.i=Math.min(act.mine,n-1);
 const over=act.A.limit&&t>act.A.limit,all=act.who.every(id=>(id===NET.id?act.mine:(act.prog[id]||{}).i||0)>=n);
 if(!act.A.team&&(all||over||act.mine>=n&&t>act.time+60)){act.done=true;const R=ranking(),place=R.findIndex(r=>r.id===NET.id)+1,gain=place===1?300:act.mine>=n?150:50;P.money+=gain;save();
  say2('نتیجه: '+R.map((r,i)=>(i+1)+'. '+nameOf(r.id)+(r.p.i>=n?' ('+r.p.t+' ث)':' ('+r.p.i+' از '+n+')')).join(' · '));say2('جایزه‌ی تو: '+gain+' سکه')}}
/* secret points: found by anyone, counted for all */
const SECRETS=[[398,-44],[355,197],[-404,-22],[-20,305],[-236,-286],[220,205]];
function findPoint(n,by,quiet){if(NET.found.includes(n))return;NET.found.push(n);say2(nameOf(by)+' نقطه‌ی مخفی پیدا کرد ('+NET.found.length+' از '+SECRETS.length+')');
 if(!quiet)netSend({k:'found',n});if(NET.found.length===SECRETS.length){P.money+=500;save();say2('اکتشاف گروهی کامل شد! ۵۰۰ سکه')}}
/* towing */
const towTarget=()=>NET.on&&mode==='play'?peers().find(p=>p.x!=null&&(p.f&4)&&(p.f&10)&&Math.hypot(p.x-S.x,p.z-S.z)<11):null;
function drawRope(p){if(!rope){rope=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xffd23f}));rope.frustumCulled=false;scene.add(rope)}ropeT=2;rope.userData.id=p.id}
function tow(){const p=towTarget();if(!p)return;netSend({k:'tow',to:p.id});drawRope(p);say2('طناب بکسل به '+p.name+' بسته شد');tone(160,.3,'sawtooth',.1)}
function towed(id){const p=NET.peers[id];if(!p||p.x==null||Math.hypot(p.x-S.x,p.z-S.z)>16)return;
 if(needRecover())recover();S.bog=0;S.stuck=false;S.vx=S.vz=0;const dx=p.x-S.x,dz=p.z-S.z,d=Math.hypot(dx,dz)||1,step=Math.min(3.5,Math.max(0,d-3.5));S.x+=dx/d*step;S.z+=dz/d*step;settle();
 drawRope(p);netSend({k:'thanks',to:id});say2(p.name+' تو را بکسل کرد');tone(160,.3,'sawtooth',.1)}

/* ---------- every frame ---------- */
function netStep(dt){const now=performance.now();
 if(NET.on){if(now-NET.sent>66){NET.sent=now;sendState()}
  if(now-NET.helloT>1000){NET.helloT=now;if(JSON.stringify({k:'h',name:myName(),look:myLook()})!==NET.hello)sendHello();socialHud()}}
 else if(now-NET.helloT>1000){NET.helloT=now;socialHud()}
 for(const p of peers()){if(!p.m)continue;peerPose(p,now,dt);const show=!room.visible&&p.x!=null&&!!(p.f&4);p.m.car.visible=show;p.shade.visible=show;p.tag.visible=show;if(!show)continue;
  layShadow(p.shade,p.x,p.z,p.m.car.rotation.y,p.y);p.dist=Math.hypot(p.x-S.x,p.z-S.z);
  const far=Math.hypot(p.x-camera.position.x,p.z-camera.position.z);if(p.m.body.cab)p.m.body.cab.visible=far<28;
  tag(p);p.tag.position.set(p.x,p.y+3.1,p.z);
  /* two cars cannot share one place */
  if(mode==='play'&&p.dist<2.7&&p.dist>.05&&Math.abs(p.y-car.position.y)<2){const ux=(S.x-p.x)/p.dist,uz=(S.z-p.z)/p.dist,push=(2.7-p.dist)*Math.min(1,dt*9);S.x+=ux*push;S.z+=uz*push;const into=S.vx*ux+S.vz*uz;if(into<0){S.vx-=into*ux;S.vz-=into*uz}}}
 if(rope){ropeT-=dt;const p=NET.peers[rope.userData.id];rope.visible=ropeT>0&&!!p&&p.x!=null;if(rope.visible)rope.geometry.setFromPoints([car.position.clone().setY(car.position.y+.6),new THREE.Vector3(p.x,p.y+.6,p.z)])}
 if(NET.on&&mode==='play'){runActivity(now);SECRETS.forEach(([x,z],i)=>{if(!NET.found.includes(i)&&Math.hypot(S.x-x,S.z-z)<10)findPoint(i,NET.id)})}}
function netDots(g,px,pz,n,mini){for(const p of peers()){if(p.x==null||!(p.f&4))continue;let x=p.x,z=p.z;if(mini){x=S.x+Math.max(-34,Math.min(34,x-S.x));z=S.z+Math.max(-34,Math.min(34,z-S.z))}
  g.fillStyle=PCSS[p.id-1];g.strokeStyle='#000';g.lineWidth=2;g.beginPath();g.arc(px(x),pz(z),n/(mini?22:60),0,7);g.fill();g.stroke();if(!mini){g.font=`bold ${n/40}px sans-serif`;g.textAlign='center';g.strokeText(p.name,px(x),pz(z)-n/55);g.fillText(p.name,px(x),pz(z)-n/55)}}
 if(!mini){g.fillStyle='#ff6ad5';g.fillRect(px(MPCAMP.x)-5,pz(MPCAMP.z)-5,10,10);g.font=`bold ${n/44}px sans-serif`;g.textAlign='center';g.fillText('کمپ گروهی',px(MPCAMP.x),pz(MPCAMP.z)+n/34)}}

/* ---------- the group camp on the map ---------- */
const SPOTS={repair:{x:-15,z:3,n:'🔧 تعمیر و بنزین'},swap:{x:15,z:3,n:'🚙 تعویض خودرو'},board:{x:0,z:-8,n:'📋 تابلوی گروه'},start:{x:0,z:19,n:'🏁 شروع مسابقه'}};
function boardSign(text,w,h,x,y,z,parent,bg){const t=canvasTex(512,Math.round(512*h/w),(c,W,H)=>{c.fillStyle=bg||'#5b3d22';c.fillRect(0,0,W,H);c.strokeStyle='#f3e6c4';c.lineWidth=8;c.strokeRect(8,8,W-16,H-16);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';const L=text.split('|');c.font='bold '+Math.min(64,H/(L.length+1))+'px sans-serif';L.forEach((s,i)=>c.fillText(s,W/2,H*(i+.5)/L.length,W-40))});
 const m=new THREE.MeshStandardMaterial({map:t,roughness:.85});for(const s of[1,-1]){const p=mesh(new THREE.PlaneGeometry(w,h),m,x,y,z+s*.05,parent);if(s<0)p.rotation.y=Math.PI;p.userData.solo=true}}
function groupCamp(){const{x:cx,z:cz}=MPCAMP;siteAt(cx,cz,40,g=>{const wood=mat(0x7a5433),dark=mat(0x23262b),steel=mat(0x8d939a,{metalness:.6,roughness:.4}),lamp=new THREE.MeshBasicMaterial({color:0xffe9a0}),
  at=(u,v,up)=>[cx+u,height(cx+u,cz+v)+(up||0),cz+v],post=(u,v,h,m,r)=>{const[x,y,z]=at(u,v);mesh(new THREE.CylinderGeometry(r||.08,r||.08,h,8),m||wood,x,y+h/2-.05,z,g);put(SOLID,{x,z,r:.25})};
 /* fire */
 for(let i=0;i<12;i++){const a=i*.5236,[x,y,z]=at(Math.cos(a)*1.3,Math.sin(a)*1.3,.12);mesh(new THREE.DodecahedronGeometry(.28),mat(0x6e6a64,{flatShading:true}),x,y,z,g)}
 for(let i=0;i<4;i++){const[x,y,z]=at(0,0,.18);const l=mesh(new THREE.CylinderGeometry(.11,.11,1.7,7),wood,x,y,z,g);l.rotation.set(1.5708,0,0);l.rotation.order='YXZ';l.rotation.y=i*.785}
 for(const [r,h,c] of[[.6,1.7,0xff7a18],[.34,1.1,0xffd23f]]){const[x,y,z]=at(0,0,h/2+.15),f=mesh(new THREE.ConeGeometry(r,h,8),new THREE.MeshBasicMaterial({color:c}),x,y,z,scene);f.userData.solo=true;fire.push(f)}
 put(SOLID,{x:cx,z:cz,r:1.5});
 /* tents */
 const hues=[0xd96f1f,0x2f6f4f,0x2a5a9a,0x8a2f2a,0x6b5a8a];[[-13,-10,.9],[-7.5,-14,.4],[0,-16,0],[7.5,-14,-.4],[13,-10,-.9]].forEach(([u,v,yaw],i)=>{ridgeTent(cx+u,cz+v,yaw+1.5708,mat(hues[i],{side:THREE.DoubleSide,roughness:.85}),g);put(SOLID,{x:cx+u,z:cz+v,r:1.5})});
 /* tables and chairs */
 for(const u of[-6,6]){const top=legged(cx+u,cz+4,2,1,.75,wood,g);put(SOLID,{x:cx+u,z:cz+4,r:1.1});
  for(const [du,dv,back] of[[-.55,-1,-1],[.55,-1,-1],[-.55,1,1],[.55,1,1]]){const s=legged(cx+u+du,cz+4+dv,.5,.5,.45,dark,g);box(.5,.55,.07,dark,cx+u+du,s+.3,cz+4+dv+back*.23,g)}
  box(.16,.22,.16,steel,cx+u-.4,top+.14,cz+4,g)}
 /* lamps */
 for(const [u,v] of[[-10,-5],[10,-5],[-10,9],[10,9],[0,-12]]){post(u,v,3,dark,.07);const[x,y,z]=at(u,v,3.05);mesh(new THREE.SphereGeometry(.24,10,8),lamp,x,y,z,g)}
 /* four parking bays */
 for(let i=0;i<5;i++){const u=-12+i*6;for(let v=9;v<=14.5;v+=1.1){const[x,y,z]=at(u,v,.03);box(.18,.04,1,mat(0xf2f2f2),x,y,z,g)}}
 /* repair canopy */
 for(const [u,v] of[[-18,0],[-12,0],[-18,6],[-12,6]])post(u,v,3.2,steel,.1);{const[x,y,z]=at(-15,3,3.25);box(6.6,.18,6.6,mat(0xb8321f),x,y,z,g)}
 legged(cx-17,cz+1,1.4,.7,.8,mat(0xb8321f),g);for(let i=0;i<3;i++){const[x,y,z]=at(-17.2,4.8,.2+i*.32);const t=mesh(new THREE.TorusGeometry(.42,.17,8,18),dark,x,y,z,g);t.rotation.x=1.5708}
 {const[x,y,z]=at(-15,-.2,2.65);boardSign('🔧 تعمیرگاه',3,.6,x,y+.22,z,g,'#8a2f2a')}
 /* where you change cars */
 for(const u of[12,18])post(u,1,3,steel,.1);{const[x,y,z]=at(15,1,2.8);boardSign('🚙 تعویض خودرو',6,.8,x,y,z,g,'#2a5a9a')}
 /* the group board */
 for(const u of[-1.7,1.7])post(u,-8.2,2.6,wood,.11);{const[x,y,z]=at(0,-8.2,1.8);boardSign('مأموریت‌های گروهی|مسابقه · صعود · نجات|اکتشاف · زمان‌دار',3.6,1.6,x,y,z,g)}
 /* the race gate */
 for(const u of[-5,5])post(u,19,4.2,mat(0xe9edf0),.18);{const[x,y,z]=at(0,19,4);boardSign('🏁 شروع مسابقه',10,1,x,y,z,g,'#17140c')}
 {const[x,y,z]=at(0,-19,2.6);for(const u of[-2,2])post(u,-19,3,wood,.1);boardSign('⛺ کمپ گروهی',4.6,.9,x,y,z,g,'#2f6f4f')}});}
const nearSpot=()=>{if(mode!=='play'||Math.abs(S.vf)>2.5)return null;for(const k in SPOTS){const s=SPOTS[k];if(Math.hypot(S.x-MPCAMP.x-s.x,S.z-MPCAMP.z-s.z)<(k==='start'?5:4.2))return k}return null};
const inCamp=()=>Math.hypot(S.x-MPCAMP.x,S.z-MPCAMP.z)<24;
function goCamp(){const slot=(NET.id||1)-1;panel=null;play();spawn(MPCAMP.x-9+slot*6,MPCAMP.z+11.7,Math.PI/2);settle();cam.ok=false;note('کمپ گروهی')}
function openInPlay(p){audio();release();panel=p;if(p==='chat')NET.unread=0;ui()}

/* ---------- on-screen pieces and panels ---------- */
let socialKey='';
function socialHud(){const el=$('social');if(!el)return;const playing=mode==='play',now=performance.now(),log=$('chatlog');
 const msgs=NET.chat.filter(c=>now-c.at<9000).slice(-3);log.hidden=!playing||!msgs.length||!!panel;
 if(!log.hidden){const h=msgs.map(c=>`<div>${c.id?`<b style="color:${PCSS[c.id-1]}">${esc(c.n)}:</b> `:''}${esc(c.m)}</div>`).join('');if(log.innerHTML!==h)log.innerHTML=h}
 const spot=playing&&!panel?nearSpot():null,towp=playing&&!panel?towTarget():null;
 let b='';if(spot)b+=`<button data-mp="spot" data-v="${spot}">${SPOTS[spot].n}</button>`;
 if(towp)b+=`<button data-mp="tow">🪝 بکسل ${esc(towp.name)}</button>`;
 if(playing&&!panel&&NET.on&&inCamp())b+=`<button data-mp="ready">${NET.ready?'✅ آماده‌ای':'آماده‌ام'} (${peers().filter(p=>p.f&32).length+(NET.ready?1:0)} از ${peers().length+1})</button>`;
 let list='';if(NET.on&&playing&&!panel){list=peers().map(p=>`<span style="border-color:${PCSS[p.id-1]}">${esc(p.name)} <small>${p.x==null||!(p.f&4)?'در منو':Math.round(Math.hypot(p.x-S.x,p.z-S.z))+' م'}</small></span>`).join('');
  if(act&&!act.done){const n=act.route.length;list+=`<span style="border-color:#ff8a1f">🏁 ${act.i}/${n}${act.who.length>1&&!act.A.team?' · رتبه '+(ranking().findIndex(r=>r.id===NET.id)+1):''}</span>`}}
 const html=`<div id="sbtns">${b}</div><div id="splay">${list}</div>`;if(html!==socialKey){socialKey=html;el.innerHTML=html}
 el.hidden=!playing||!!panel;const c=$('chatbtn');c.hidden=!NET.on;c.dataset.n=NET.unread||''}
const quickHtml=()=>QUICK.map((q,i)=>`<button data-mp="quick" data-v="${i}">${q}</button>`).join('');
const chatHtml=()=>NET.chat.slice(-14).map(c=>`<div>${c.id?`<b style="color:${PCSS[c.id-1]}">${esc(c.n)}:</b> `:''}${esc(c.m)}</div>`).join('')||'<small>هنوز پیامی نیست</small>';
function chatPanel(){if(!NET.on)return'<h2>گفت‌وگو</h2>برای چت باید وارد اتاق شوی.';
 return `<h2>گفت‌وگو</h2><div class="row">${quickHtml()}</div><div class="row"><input data-in="msg" maxlength="80" placeholder="پیام…" value="${esc(NET.draft||'')}"><button data-mp="send">ارسال</button></div><div class="chat">${chatHtml()}</div>`}
function multiPanel(){const app=!!native();let h='<h2>چندنفره (وای‌فای / هات‌اسپات)</h2>';
 h+=`<div class="row">نام تو: <input data-in="nick" maxlength="16" value="${esc(P.nick||'')}" placeholder="نام"></div><div class="item"><span>وضعیت: <b>${esc(NET.status)}</b></span>${NET.on||NET.want?'<button data-mp="leave">خروج از اتاق</button>':''}</div>`;
 if(!NET.on){
  if(app)h+=`<div class="row"><button data-mp="host">➕ ساختن اتاق</button><button data-mp="scan">${NET.scanning?'در حال جست‌وجو…':'🔍 پیدا کردن اتاق'}</button></div>`;
  else h+='<p>این فایل HTML فقط می‌تواند <b>وارد</b> اتاق شود. ساختن اتاق کار برنامه‌ی نصب‌شده (APK) است.</p>';
  if(NET.rooms)h+=NET.rooms.length?NET.rooms.map(r=>`<div class="item"><span>${esc(r.info.room)} <small>${esc(r.info.players)} از ${esc(r.info.max)} · <bdi>${esc(r.ip)}</bdi></small></span><button data-mp="join" data-v="${esc(r.ip)}">ورود</button></div>`).join(''):'<p>اتاقی پیدا نشد. هر دو گوشی باید روی یک وای‌فای یا هات‌اسپات باشند.</p>';
  h+=`<div class="row">نشانی میزبان: <input data-in="ip" dir="ltr" inputmode="decimal" value="${esc(P.mpIp||'')}" placeholder="192.168.43.1"><button data-mp="joinip">ورود</button></div>
  <p><small>۱) یک نفر هات‌اسپات روشن کند یا همه به یک وای‌فای وصل شوند. ۲) همان یا یک نفر دیگر «ساختن اتاق» را بزند. ۳) بقیه «پیدا کردن اتاق» را بزنند یا نشانی میزبان را بنویسند. اینترنت لازم نیست. میزبان نباید از بازی بیرون برود.</small></p>`}
 else{
  if(NET.hosting){const ips=myIps();h+=`<p>نشانی تو برای دیگران: <b><bdi dir="ltr">${ips.length?ips.map(esc).join(' یا '):'وای‌فای یا هات‌اسپات را روشن کن'}</bdi></b></p>`}
  h+=`<div class="item"><span style="color:${PCSS[NET.id-1]}">● ${esc(myName())} (تو)</span><small>آنلاین · ${esc(CARS[P.car].n)}</small></div>`+peers().map(p=>`<div class="item"><span style="color:${PCSS[p.id-1]}">● ${esc(p.name)}</span><small>آنلاین · ${p.look?esc(CARS[p.look.car].n)+' · بدنه '+Math.round(p.hp)+'٪'+(p.look.parts.length?' · '+p.look.parts.map(i=>esc((PARTS.find(q=>q[1]===i)||[])[2])).join('، '):''):''}</small></div>`).join('');
  h+=`<div class="row"><button data-mp="camp">⛺ رفتن به کمپ گروهی</button><button data-mp="chat">💬 گفت‌وگو</button></div>`;
  h+=Object.entries(ACTS).map(([k,a])=>`<div class="item"><span><b>${a.n}</b><br><small>${a.t}</small></span><button data-mp="act" data-v="${k}">شروع</button></div>`).join('');
  h+=`<div class="item"><span><b>اکتشاف گروهی</b><br><small>${SECRETS.length} نقطه‌ی مخفی کنار جاده‌های دور. ${NET.found.length} پیدا شده.</small></span></div>
  <div class="item"><span><b>نجات خودرو</b><br><small>کنار خودرویی که گیر کرده یا چپ شده بایست و «بکسل» را بزن.</small></span></div>`}
 return h}
PANELS.multi=multiPanel;PANELS.chat=chatPanel;
function mpClick(d){const v=d.v;
 ({host:hostRoom,scan:findRooms,join:()=>joinRoom(v),joinip:()=>joinRoom(P.mpIp),leave:()=>leave(),camp:goCamp,chat:()=>openInPlay('chat'),open:()=>openInPlay('multi'),
   quick:()=>{sendChat(QUICK[+v]);if(mode==='play')panel=null},send:()=>{sendChat(NET.draft);NET.draft=''},act:()=>askStart(v),tow,
   ready:()=>{NET.ready=!NET.ready;netSend({k:'c',m:NET.ready?'آماده‌ام':'هنوز آماده نیستم'})},
   spot:()=>{if(v==='repair'){S.fuel=S.hp=100;cfg(P.car).dmg=[0,0,0,0];save();note('تعمیر و سوخت‌گیری شد');tone(500,.2)}
    else if(v==='swap'){toMenu();panel='vehicles'}else if(v==='board')openInPlay('multi');else if(NET.on&&peers().length)openInPlay('multi');else note('مسابقه به دست‌کم دو بازیکن نیاز دارد',3)}})[d.mp]();
 ui();socialHud()}
/* ================= the player's own music: files stay on the phone ================= */
const MUS={list:[],i:0,el:null,db:null,msg:''};
const musSet=()=>P.mus||(P.mus={vol:.8,shuffle:false,repeat:'all',i:0});
function musEl(){if(MUS.el)return MUS.el;const a=MUS.el=new Audio();a.preload='metadata';a.volume=musSet().vol;
 a.onended=()=>{if(musSet().repeat==='one'){a.currentTime=0;musPlay()}else musNext(1,true)};
 a.onerror=()=>{const s=MUS.list[MUS.i];if(s&&a.getAttribute('src')){s.bad=true;MUS.msg='این فرمت پخش نشد: '+s.name;musRefresh()}};
 a.onplay=a.onpause=a.onloadedmetadata=()=>musRefresh();a.ontimeupdate=()=>musTime();return a}
const mmss=t=>Number.isFinite(t)?(t/60|0)+':'+String(t%60|0).padStart(2,'0'):'--:--';
function musLoad(i){const n=MUS.list.length;if(!n)return false;MUS.i=((i%n)+n)%n;musSet().i=MUS.i;const s=MUS.list[MUS.i],a=musEl();if(a.dataset.id!==String(s.id)){if(MUS.url)URL.revokeObjectURL(MUS.url);MUS.url=URL.createObjectURL(s.blob);a.src=MUS.url;a.dataset.id=s.id}return true}
function musPlay(){if(!MUS.list.length)return;musLoad(MUS.i);MUS.msg='';const r=musEl().play();if(r&&r.catch)r.catch(()=>{MUS.msg='پخش شروع نشد. دوباره دکمه‌ی پخش را بزن';musRefresh()})}
function musToggle(){const a=musEl();if(!a.paused)a.pause();else musPlay();save()}
function musStop(){if(!MUS.el)return;MUS.el.pause();MUS.el.currentTime=0;musRefresh()}
function musNext(dir,auto){const n=MUS.list.length;if(!n)return;const s=musSet();let i=MUS.i+dir;
 if(s.shuffle&&n>1){do i=Math.random()*n|0;while(i===MUS.i)}
 else if(auto&&s.repeat==='off'&&i>=n){musStop();return}
 musLoad(i);musPlay();save()}
/* kept in the phone's own database so the list is still there next time */
function musDb(done){try{const q=indexedDB.open('fateh-music',1);q.onupgradeneeded=()=>q.result.createObjectStore('songs',{keyPath:'id'});q.onsuccess=()=>{MUS.db=q.result;done()};q.onerror=()=>{}}catch(e){}}
function musRestore(){musDb(()=>{try{const r=MUS.db.transaction('songs').objectStore('songs').getAll();r.onsuccess=()=>{MUS.list=r.result.concat(MUS.list.filter(s=>!r.result.some(q=>q.id===s.id))).sort((a,b)=>a.id-b.id);MUS.i=Math.min(musSet().i||0,Math.max(0,MUS.list.length-1));musRefresh()}}catch(e){}})}
function musStore(song){try{const t=MUS.db.transaction('songs','readwrite');t.objectStore('songs').put(song);t.onabort=()=>{MUS.msg='حافظه برای نگه‌داشتن همه‌ی آهنگ‌ها کافی نیست؛ تا بستن بازی در فهرست می‌مانند';musRefresh()}}catch(e){}}
function musRemove(i){const s=MUS.list[i];if(!s)return;const current=i===MUS.i;MUS.list.splice(i,1);try{MUS.db.transaction('songs','readwrite').objectStore('songs').delete(s.id)}catch(e){}
 if(current&&MUS.el){const was=!MUS.el.paused;MUS.el.pause();MUS.el.removeAttribute('src');delete MUS.el.dataset.id;if(MUS.list.length){musLoad(i);if(was)musPlay()}}else if(i<MUS.i)MUS.i--;musRefresh()}
function musAdd(files){let added=0,skip=0,base=Date.now();for(const f of files){if(!(/^audio\//.test(f.type)||/\.(mp3|wav|ogg|oga|m4a|aac|opus|flac)$/i.test(f.name))){skip++;continue}
  if(MUS.list.length>=100){skip++;continue}const song={id:base+added,name:f.name.replace(/\.[^.]+$/,''),blob:f};MUS.list.push(song);musStore(song);added++}
 MUS.msg=(added?added+' آهنگ اضافه شد':'آهنگی اضافه نشد')+(skip?' · '+skip+' فایل پذیرفته نشد':'');if(added&&musEl().paused){MUS.i=MUS.list.length-added;const m=MUS.msg;musPlay();MUS.msg=m}musRefresh()}
function musTime(){const a=MUS.el;if(!a)return;const t=$('mtime'),b=$('mbar');if(t)t.textContent=mmss(a.currentTime)+' / '+mmss(a.duration);if(b&&document.activeElement!==b)b.value=a.duration?a.currentTime/a.duration*1000:0}
function musRefresh(){if(panel==='music')ui();musHud()}
let musKey='';
function musHud(){const el=$('mhud');if(!el)return;el.hidden=mode!=='play'||!!panel;const s=MUS.list[MUS.i],playing=MUS.el&&!MUS.el.paused;
 const html=s?`<button data-mus="prev" aria-label="آهنگ قبلی">⏮</button><button data-mus="toggle" aria-label="پخش و توقف">${playing?'⏸':'▶'}</button><button data-mus="next" aria-label="آهنگ بعدی">⏭</button><button data-mus="open" class="name">🎵 ${esc(s.name)}</button>`:'<button data-mus="open" aria-label="موسیقی من">🎵</button>';
 if(html!==musKey){musKey=html;el.innerHTML=html}}
function musicPanel(){const s=musSet(),cur=MUS.list[MUS.i],a=MUS.el,playing=a&&!a.paused;
 let h=`<h2>موسیقی من</h2><div class="row"><button data-mus="pick">➕ انتخاب آهنگ از گوشی</button></div><p><small>MP3، WAV، OGG، M4A و AAC. آهنگ‌ها فقط روی گوشی خودت می‌مانند و جایی فرستاده نمی‌شوند. وقتی از بازی بیرون بروی یا صفحه خاموش شود، پخش متوقف می‌شود.</small></p>`;
 if(MUS.msg)h+=`<p><b>${esc(MUS.msg)}</b></p>`;
 if(cur)h+=`<div class="item"><span><b>${esc(cur.name)}</b><br><bdi dir="ltr" id="mtime">${mmss(a?a.currentTime:0)} / ${mmss(a?a.duration:NaN)}</bdi></span></div><input id="mbar" data-in="seek" type="range" min="0" max="1000" value="${a&&a.duration?a.currentTime/a.duration*1000:0}">
  <div class="row" dir="ltr"><button data-mus="prev">⏮</button><button data-mus="toggle">${playing?'⏸ توقف':'▶ پخش'}</button><button data-mus="stop">⏹</button><button data-mus="next">⏭</button></div>
  <div class="row"><button data-mus="shuffle" class="${s.shuffle?'on':''}">🔀 تصادفی</button><button data-mus="repeat" class="${s.repeat!=='off'?'on':''}">${{off:'بدون تکرار',all:'تکرار فهرست',one:'تکرار همین آهنگ'}[s.repeat]}</button></div>
  <div class="row">صدای آهنگ <input data-in="vol" type="range" min="0" max="100" value="${Math.round(s.vol*100)}"></div>`;
 h+=MUS.list.map((q,i)=>`<div class="item"><span>${i===MUS.i?'▶ ':''}${esc(q.name)}${q.bad?' <small>(پخش نمی‌شود)</small>':''}</span><span><button data-mus="play" data-v="${i}">پخش</button> <button data-mus="del" data-v="${i}">حذف</button></span></div>`).join('');
 return h}
PANELS.music=musicPanel;
function musClick(d){const s=musSet();
 if(d.mus==='pick'){$('mfile').click();return}
 ({prev:()=>musNext(-1),next:()=>musNext(1),toggle:musToggle,stop:musStop,open:()=>openInPlay('music'),
   shuffle:()=>{s.shuffle=!s.shuffle},repeat:()=>{s.repeat={all:'one',one:'off',off:'all'}[s.repeat]},
   play:()=>{MUS.i=+d.v;musLoad(MUS.i);musPlay()},del:()=>musRemove(+d.v)})[d.mus]();save();ui();musHud()}
function socialSetup(){const st=$('stage');
 st.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.mp)mpClick(b.dataset);else if(b.dataset.mus)musClick(b.dataset)});
 st.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.in,v=e.target.value;if(!k)return;
  if(k==='nick'){P.nick=v.slice(0,16);save()}else if(k==='ip'){P.mpIp=v.trim();save()}else if(k==='msg')NET.draft=v;
  else if(k==='vol'){musSet().vol=v/100;musEl().volume=v/100;save()}else if(k==='seek'){const a=MUS.el;if(a&&a.duration)a.currentTime=v/1000*a.duration}});
 /* typing and sliders must not be taken over by the drag-to-scroll or the driving keys */
 for(const ev of['pointerdown','pointermove'])st.addEventListener(ev,e=>{if(e.target.tagName==='INPUT')e.stopPropagation()},true);
 $('mfile').onchange=e=>{musAdd([...e.target.files]);e.target.value=''};
 document.addEventListener('visibilitychange',()=>{const a=MUS.el;if(!a)return;if(document.hidden){MUS.resume=!a.paused;a.pause()}else if(MUS.resume)musPlay()});
 musRestore();musHud();socialHud()}
function start(){
 $('c').addEventListener('webglcontextlost',()=>say('کارت گرافیک متوقف شد (حافظه کم)'));
 renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:P.set.gfx==='low',powerPreference:'high-performance'});
 renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 scene=new THREE.Scene();scene.background=new THREE.Color(0x8fb8e8);scene.fog=new THREE.Fog(0x8fb8e8,90,420);camera=new THREE.PerspectiveCamera(55,2,.25,1500);
 hemi=new THREE.HemisphereLight(col(0xbcd6ff),col(0x5a4030),1.1);sun=new THREE.DirectionalLight(0xffffff,2);sun.shadow.bias=-.001;Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,far:130});scene.add(hemi,sun,sun.target);
 const cv=document.createElement('canvas');cv.width=cv.height=64;const g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'#fff6dd');gr.addColorStop(.25,'rgba(255,220,160,.8)');gr.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
 sunGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),fog:false,depthWrite:false,transparent:true}));scene.add(sunGlow);
 envMap=skyEnv();U.uNoise.value=noiseTexture();U.uRes.value=new THREE.Vector2(1,1);U.uMist.value=new THREE.Color();initPost();initMirror();rig=new THREE.Group();scene.add(rig);hemi.layers.enable(1);sun.layers.enable(1);
 buildWorld();glowL=new THREE.PointLight(0xff8830,1,18,1);scene.add(glowL);{const keep=new Set([...fire,...markers,...ripples.map(r=>r.m),...chestM,clouds,room,rig,far,...sites.map(q=>q.m)]);fuse(scene,keep,null,100);fuse(clouds,null,new Set([cloudM]));fuse(room,null,new Set([room.userData.pane]))}buildCar();mapBase=baseMap();socialSetup();addEventListener('resize',resize);resize();
 let last=performance.now(),tick=0,frames=0,fps=0,count=0,since=performance.now();
 requestAnimationFrame(function loop(t){requestAnimationFrame(loop);const dt=Math.max(0,Math.min((t-last)/1000,.05));last=t;tick+=dt;count++;if(t-since>1000){fps=Math.round(count*1000/(t-since));count=0;since=t}
  if(mode==='play'&&$('map').hidden&&!document.hidden){step(dt);world(dt);effects(dt)}
  pose(dt);netStep(dt);uCar.value.copy(car.position);if(camp){animateCamp(dt);if(camp)uCar.value.copy(camp.at)}
  if(room.visible){car.position.set(0,-200,0);car.rotation.set(0,0,0);for(const w of wheels){w.hub.position.y=spec().r;w.hub.rotation.y=0}}
  if(aerialFrame(frames+1)){frames++;return}
  cameraStep(dt);glow();sky(dt);sounds(dt);nature(dt);
  if(room.visible)room.userData.pane.color.setHex(0xbcd8f0).multiplyScalar(.08+.92*daylight);
  {const b=$('campbtn'),h=!(mode==='play'&&isNight());if(b.hidden!==h)b.hidden=h}
  {const b=$('recover'),h=!(mode==='play'&&needRecover());if(b.hidden!==h)b.hidden=h}
  const tg=mode==='play'&&target();markers.forEach((m,i)=>{if(i===0&&tg)m.position.set(tg.x,height(tg.x,tg.z)+15,tg.z);else m.position.y=-500});
  chestM.forEach((m,i)=>{m.visible=!P.chests.includes(i);m.rotation.y+=dt});fire.forEach(f=>f.scale.y=.8+Math.random()*.5);
  if(waters.fall)waters.fall.offset.y=(waters.fall.offset.y+dt*1.6)%1;for(const t of falls)t.offset.y=(t.offset.y+dt*1.6)%1;
  const reach={near:110,mid:170,far:300}[opt('dist')]||(P.set.gfx==='low'?110:P.set.gfx==='medium'?170:P.set.gfx==='high'?250:420),vm={near:.65,mid:1,far:1.5}[opt('veg')]||1;
  for(const q of lands){const g=Math.hypot(q.x-camera.position.x,q.z-camera.position.z)>175?q.low:q.near;if(q.m.geometry!==g)q.m.geometry=g}
  for(const q of sites)q.m.visible=Math.hypot(q.x-camera.position.x,q.z-camera.position.z)<q.r+reach*.8;
  for(const v of veg){const d=Math.hypot(v.x-camera.position.x,v.z-camera.position.z);v.m.visible=v.lod===1?d<62*vm:v.lod===2?d>=62*vm&&d<reach+40:d<(v.far?v.far*vm:v.lim?Math.min(95,reach*.45)*vm+24:reach+40)}
  mirrors();draw();
  if(++frames===5&&[...(renderer.info.programs||[])].some(p=>p.diagnostics&&!p.diagnostics.runnable)){scene.traverse(o=>{const m=o.material;if(m&&m.onBeforeCompile&&m.isMeshStandardMaterial){m.onBeforeCompile=()=>{};m.customProgramCacheKey=()=>'plain';m.needsUpdate=true}})}
  if(frames===20||frames===45||frames===70)rescue((frames-20)/25);
  if(wantShot){wantShot=false;shot()}
  if(mode==='play'&&tick>.1){tick=0;$('g-fuel').style.width=S.fuel+'%';$('g-hp').style.width=S.hp+'%';$('g-bog').style.width=S.bog*100+'%';
   const dir=['شرق','شمال شرق','شمال','شمال غرب','غرب','جنوب غرب','جنوب','جنوب شرق'][((Math.round(S.yaw/(Math.PI/4))%8)+8)%8];
   $('speed').textContent=`${opt('fps')==='off'?'':fps+' FPS · '}${clock(P.tod)} · ${Math.round(Math.hypot(S.vx,S.vz)*3.6)} کیلومتر · ${dir}`;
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
function drawGauges(){if(!gauges)return;const g=gauges.getContext('2d'),v=Math.hypot(S.vx,S.vz)*3.6,rpm=S.fuel>0?Math.min(1,.12+(Math.abs(S.vf)%4.5)/7+S.thr*.3):0;
 g.fillStyle='#05070b';g.fillRect(0,0,512,224);
 const dial=(x,y,r,val,marks,label,red)=>{const A=2.36,S2=4.71;g.fillStyle='#0c1018';g.beginPath();g.arc(x,y,r+6,0,7);g.fill();g.lineWidth=5;g.strokeStyle='#c3ccd6';g.beginPath();g.arc(x,y,r+6,0,7);g.stroke();
  g.strokeStyle='#2f86ff';g.lineWidth=4;g.beginPath();g.arc(x,y,r-1,A,A+S2);g.stroke();if(red){g.strokeStyle='#ff3b25';g.beginPath();g.arc(x,y,r-1,A+S2*.82,A+S2);g.stroke()}
  g.fillStyle='#e8eef5';g.strokeStyle='#e8eef5';g.textAlign='center';g.textBaseline='middle';g.font='bold '+(r>40?15:10)+'px sans-serif';
  marks.forEach((m,i)=>{const q=A+S2*i/(marks.length-1),co=Math.cos(q),si=Math.sin(q);g.lineWidth=2;g.beginPath();g.moveTo(x+co*(r-9),y+si*(r-9));g.lineTo(x+co*(r-3),y+si*(r-3));g.stroke();g.fillText(m,x+co*(r-21),y+si*(r-21))});
  const q=A+S2*Math.max(0,Math.min(1,val));g.strokeStyle='#ff3b25';g.lineWidth=r>40?5:3;g.beginPath();g.moveTo(x-Math.cos(q)*8,y-Math.sin(q)*8);g.lineTo(x+Math.cos(q)*(r-7),y+Math.sin(q)*(r-7));g.stroke();
  g.fillStyle='#232a34';g.beginPath();g.arc(x,y,r>40?9:5,0,7);g.fill();g.fillStyle='#9fb0c2';g.font='11px sans-serif';g.fillText(label,x,y+r*.52)};
 dial(92,100,82,rpm,[0,1,2,3,4,5,6,7,8],'x1000 rpm',true);dial(420,100,82,v/160,[0,20,40,60,80,100,120,140,160],'km/h');
 dial(196,186,28,S.fuel/100,['E','','F'],'⛽');dial(316,186,28,engTemp,['C','','H'],'°C');
 g.fillStyle='#0d1a2c';g.fillRect(188,14,136,128);g.strokeStyle='#2f86ff';g.lineWidth=2;g.strokeRect(188,14,136,128);
 g.fillStyle='#cfe4ff';g.beginPath();g.moveTo(222,48);g.lineTo(247,24);g.lineTo(258,35);g.lineTo(268,28);g.lineTo(292,48);g.closePath();g.fill();
 g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#fff';g.font='bold 46px sans-serif';g.fillText(Math.round(v),256,98);g.font='13px sans-serif';g.fillStyle='#9fb0c2';g.fillText('km/h',256,114);
 const sel=gear?'L'+gear:S.fuel<=0?'N':held.brake&&S.vf<-.3?'R':v<1&&!S.thr?'P':'D';g.fillStyle='#ffc21f';g.font='bold 24px sans-serif';g.fillText(sel,256,138);
 const lamp=(x,on,c,t)=>{g.fillStyle=on?c:'#1d232c';g.font='bold 14px sans-serif';g.fillText(t,x,215)};
 lamp(28,lights,'#4aa8ff','≣D');lamp(68,four,'#57e08a','4x4');lamp(112,locked,'#ffc21f','LOCK');lamp(404,S.hp<60,'#ff9a1f','ENG');lamp(448,S.fuel<20,'#ff4a2a','FUEL');lamp(490,engTemp>.82,'#ff4a2a','TEMP');gaugeTex.needsUpdate=true}
function cabin(dt){
 const inside=view===2&&mode==='play';
 if(body.sw)body.sw.rotation.x=-J.x*2.2;
 if(body.stick)body.stick.rotation.z+=(((gear?.22:0)+(held.brake&&S.vf<0?-.25:0))-body.stick.rotation.z)*Math.min(1,dt*8);
 engTemp+=((.42+S.thr*(Math.abs(S.vf)<4?.5:.15))-engTemp)*Math.min(1,dt*.06);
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
 precip.geometry.setDrawRange(0,flakes*({low:.35,full:1}[opt('parts')]||(P.set.gfx==='low'?.35:1))|0);precip.position.copy(camera.position);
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
 const rows=[];for(let z=-56;z<=438;z+=2){const x=riverX(z),s=.48*22/22*Math.cos(z*.022),l=Math.hypot(1,s),y=(raw(x-12,z)+raw(x+12,z))/2-1.1;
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
 const spots=(n,ok,k0,k1)=>{const a=[];for(let i=0;i<n*2.2;i++){const x=rnd()*860-430,z=rnd()*860-430;if(ok(x,z)&&!inS({x,z}))a.push({x,z,k:k0+rnd()*k1})}return a};
 const sit=(d,o,i)=>{d.position.set(o.x,height(o.x,o.z),o.z);d.scale.setScalar(o.k);d.rotation.set(0,i*2.4,0)};
 const plant=(list,geo)=>{const n=veg.length;instanced(list,geo,sway,sit,48);for(let i=n;i<veg.length;i++)veg[i].lim=true};
 /* grass thins out long before the sand begins, and dry tufts take over */
 const dry=(x,z)=>{const [X,Z]=warp(x,z);return desertW(X+22,Z-22)},green=(x,z)=>surf(x,z)==='grass'&&roadDist(x,z)>6&&rnd()>dry(x,z);
 plant(spots(5000,(x,z)=>{const d=dry(x,z);return d>.05&&d<.999&&surf(x,z)!=='asphalt'},.5,.6),kinds[3]);
 kinds.slice(0,3).forEach(g=>plant(spots(7000,green,.6,.8),g));
 plant(spots(2600,(x,z)=>{const s=surf(x,z);return s==='dirt'||s==='sand'&&rnd()<.3},.4,.6),kinds[3]);
 [0xffd23f,0xf4f4f4,0xd8456b,0x8a6ad8].forEach(c=>{const out=[],bud=new THREE.OctahedronGeometry(.055);for(let i=0;i<6;i++){const x=(rnd()-.5)*1.1,z=(rnd()-.5)*1.1,h=.2+rnd()*.25;out.push([blade,0x4c7c30,M(x,0,z,.5,h*1.8,.5,0,rnd()*6,0)]);out.push([bud,c,M(x,h,z)])}plant(spots(900,green,.8,.5),merge(out))})}
/* ================= filling the gaps between regions, and carrying the land past the edge ================= */
function fillWorld(){
 const stone=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,flatShading:true});
 const leafM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true,side:THREE.DoubleSide});
 const free=(x,z,m)=>{if(Math.abs(x)>428||Math.abs(z)>428)return false;const n=nearPath(x,z);if(n.g&&n.d<n.g.w+m)return false;
  if(roadDist(x,z)<5+m||onBridge(x,z))return false;if(z>-240&&z<60&&Math.abs(x-trailX(z))<24)return false;if(z>-70&&Math.abs(x-riverX(z))<13)return false;if(x<-280&&Math.abs(z-STREAM(x))<7)return false;
  if(Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+7||Math.hypot(x-LAKE2.x,z-LAKE2.z)<LAKE2.r+8||Math.hypot(x-ICE2.x,z-ICE2.z)<ICE2.r+6||Math.hypot(x-120,z+170)<34)return false;
  if(Math.hypot(x-MINE.x,z-MINE.z)<66||Math.hypot(x-GARAGE.x,z-GARAGE.z)<26||Math.hypot(x-MPCAMP.x,z-MPCAMP.z)<27)return false;
  return!PLACES.some(p=>p.land&&Math.hypot(x-p.x,z-p.z)<p.r)&&!CAMPS.concat(CHESTS).some(c=>Math.hypot(x-c.x,z-c.z)<9)};
 const pines=[],snowy=[],rocks=[],red=[],bush=[];
 for(let gx=-420;gx<=420;gx+=34)for(let gz=-420;gz<=420;gz+=34){
  const cx=gx+(rnd()-.5)*24,cz=gz+(rnd()-.5)*24,sf=surf(cx,cz),sand=desertW(cx,cz)>.5,icy=sf==='snow'||sf==='ice'||height(cx,cz)>30&&cz<-95;
  const n=sand?4:icy?7:sf==='grass'?9:6;
  for(let i=0;i<n;i++){const x=cx+(rnd()-.5)*22,z=cz+(rnd()-.5)*22,k=rnd();if(!free(x,z,5))continue;
   if(sand){if(k<.3)red.push({x,z,k:.7+rnd()*1.9});else bush.push({x,z,k:.35+rnd()*.5,dry:1})}
   else if(k<(icy?.5:sf==='grass'?.55:.25))(icy?snowy:pines).push({x,z,k:.5+rnd()*.6});
   else if(k<.75)bush.push({x,z,k:.45+rnd()*.7,dry:sf!=='grass'});
   else rocks.push({x,z,k:.6+rnd()*rnd()*2.6})}}
 for(const o of pines.concat(snowy))put(SOLID,{x:o.x,z:o.z,r:.45,type:'pine'});
 for(const o of rocks.concat(red))if(o.k>1.1)put(SOLID,{x:o.x,z:o.z,r:o.k*.85,rock:1});
 const tree=(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)-.15,o.z);d.scale.setScalar(o.k);d.rotation.set(0,i*1.7,0)};
 for(const [list,sn] of[[pines,false],[snowy,true]])for(const [lod,geo] of[[1,pineGeo(6,7,sn)],[2,pineGeo(3,5,sn)]]){const n=veg.length;instanced(list,geo,leafM,tree,64);for(let i=n;i<veg.length;i++)veg[i].lod=lod}
 const boulder=(c)=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,C=[],base=col(c);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=1+.3*Math.sin(x*5+y*9)*Math.cos(z*7);p.setXYZ(i,x*q,y*q*.78,z*q);const t=.75+.35*Math.max(0,y)+.08*Math.sin(x*13+z*17);C.push(base.r*t,base.g*t,base.b*t)}g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();return g};
 const set=(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.k*.2,o.z);d.scale.setScalar(o.k);d.rotation.set(0,i*2.3,0)};
 instanced(rocks,boulder(0x8a8378),stone,set,96);instanced(red,boulder(0xb5673c),stone,set,96);
 const shrub=c=>{const g=boulder(c);g.scale(1,.8,1);return g};
 for(const [dry,c] of[[false,0x3f6b2a],[true,0x8d7f45]]){const n=veg.length;instanced(bush.filter(b=>!!b.dry===dry),shrub(c),stone,(d,o,i)=>{d.position.set(o.x,height(o.x,o.z)+o.k*.3,o.z);d.scale.setScalar(o.k*.8);d.rotation.set(0,i,0)},64);for(let i=n;i<veg.length;i++)veg[i].lim=true}
 rim(stone,leafM)}
/* the ground does not stop at the last drivable metre: rolling country runs on to the horizon */
function rim(stone,leafM){
 const off=[0,14,34,70,130,230,420,750],N=120,P0=[],C=[],I=[],c=new THREE.Color(),E=449.6;
 const edge=t=>{const s=t*4|0,f=t*4-s,v=-E+2*E*f;return s===0?[v,-E]:s===1?[E,v]:s===2?[-v,E]:[-E,-v]};
 const tone=(x,z)=>surf(x,z)==='snow'||z<-300?0xe9f0f5:desertW(x,z)>.5?0xd8b476:z<-150?0x8b857a:0x5f8a3c;
 const hill=(x,z,d)=>Math.max(-2,height(Math.max(-E,Math.min(E,x)),Math.max(-E,Math.min(E,z))))*(1-ramp(40,420,d)*.7)+ramp(10,90,d)*(9*Math.sin(x*.019+1)*Math.sin(z*.023)+6*Math.abs(Math.sin(x*.047+z*.031)))*(1-ramp(400,750,d)*.6)-.04;
 for(let r=0;r<off.length;r++)for(let i=0;i<N*4;i++){const [ex,ez]=edge(i/(N*4)),d=off[r],k=1+d/E,x=ex*k,z=ez*k;P0.push(x,d?hill(x,z,d):height(ex,ez)-.04,z);c.copy(col(tone(ex,ez))).multiplyScalar(.82+.22*Math.abs(Math.sin(x*.031)*Math.cos(z*.043)));C.push(c.r,c.g,c.b)}
 const M4=N*4;for(let r=0;r<off.length-1;r++)for(let i=0;i<M4;i++){const a=r*M4+i,b=r*M4+(i+1)%M4,d=a+M4,e=b+M4;I.push(a,b,d,b,e,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.97,side:THREE.DoubleSide}));m.userData.solo=true;scene.add(m);
 const woods=[],snow=[];for(let i=0;i<900;i++){const [ex,ez]=edge(rnd()),d=6+rnd()*rnd()*170,k=1+d/E,x=ex*k+(rnd()-.5)*14,z=ez*k+(rnd()-.5)*14;if(desertW(ex,ez)>.5)continue;(z<-300?snow:woods).push({x,z,y:hill(x,z,d),k:.9+rnd()*.9})}
 const at=(d,o,i)=>{d.position.set(o.x,o.y-.4,o.z);d.scale.setScalar(o.k);d.rotation.set(0,i*1.7,0)};
 for(const [list,sn] of[[woods,false],[snow,true]])instanced(list,pineGeo(3,5,sn),leafM,at,160)}
/* a ridge tent whose pegs each find their own patch of ground */
function ridgeTent(x,z,yaw,m,parent){const c=Math.cos(yaw),q=Math.sin(yaw),pt=(u,v,up)=>{const px=x+u*c+v*q,pz=z-u*q+v*c;return[px,height(px,pz)+up,pz]},top=Math.max(height(x,z),height(x+c*1.3,z-q*1.3),height(x-c*1.3,z+q*1.3))+1.6;
 const F=pt(1.3,0,0),B=pt(-1.3,0,0);F[1]=top;B[1]=top;const P0=[],tri=(a,b,d)=>P0.push(...a,...b,...d);
 for(const s of[-1.25,1.25]){const a=pt(1.3,s,.02),b=pt(-1.3,s,.02),mid=pt(0,s,.02);tri(a,mid,F);tri(mid,B,F);tri(mid,b,B)}
 tri(pt(-1.3,-1.25,.02),pt(-1.3,1.25,.02),B);tri(pt(1.3,-1.25,.02),pt(1.3,-.55,.02),F);tri(pt(1.3,.55,.02),pt(1.3,1.25,.02),F);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P0.length/3*2),2));g.computeVertexNormals();
 const o=mesh(g,m,0,0,0,parent);o.castShadow=true;return o}
/* something with a flat top on four legs, however the ground runs under it */
function legged(x,z,w,d,h,m,parent){const top=Math.max(...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>height(x+a*w/2,z+b*d/2)))+h;box(w,.08,d,m,x,top,z,parent);
 for(const a of[-1,1])for(const b of[-1,1]){const px=x+a*(w/2-.06),pz=z+b*(d/2-.06),len=top-height(px,pz)+.05;box(.08,len,.08,m,px,top-len/2,pz,parent)}return top}
function campProps(c){const wood=mat(0x7a5433),cloth=mat(0xd96f1f,{side:THREE.DoubleSide,roughness:.85});
 ridgeTent(c.x+5,c.z,.5,cloth);
 const top=legged(c.x-4,c.z+2,.7,.7,.45,wood);box(.7,.6,.1,wood,c.x-4,top+.32,c.z+1.7);
 const y=height(c.x-4,c.z);fire.push(mesh(new THREE.ConeGeometry(.5,1.2,6),new THREE.MeshBasicMaterial({color:0xffa020}),c.x-4,y+.55,c.z));
 for(let i=0;i<8;i++){const px=c.x-4+Math.cos(i*.785)*.7,pz=c.z+Math.sin(i*.785)*.7;mesh(new THREE.DodecahedronGeometry(.18),mat(0x6e6a64,{flatShading:true}),px,height(px,pz)+.08,pz)}
 const py=height(c.x+2,c.z-4);box(.16,2.4,.16,wood,c.x+2,py+1.15,c.z-4);mesh(new THREE.SphereGeometry(.22,8,6),new THREE.MeshBasicMaterial({color:0xfff0a0}),c.x+2,py+2.45,c.z-4)}
function farRange(){far=new THREE.Group();scene.add(far);const rockC=col(0x55637a),snowC=col(0xeef5f8),m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true});
 for(let i=0;i<30;i++){const a=i/30*6.283,d=390+(i%3)*32,h=80+(i*37)%75,g=new THREE.ConeGeometry(h*.95,h,22,9,true),p=g.attributes.position,C=[];
  for(let k=0;k<p.count;k++){let x=p.getX(k),y=p.getY(k),z=p.getZ(k);const q=Math.atan2(z,x),f=y/h+.5,n=Math.sin(q*5+i)*.5+Math.sin(q*11+i*2+f*9)*.3+Math.sin(q*23+f*17)*.2;
   const s=1+.28*n*(1-f*.7);p.setXYZ(k,x*s,y+(f<.98?n*h*.05:0),z*s);const c=f>.6+n*.13?snowC:rockC,t=.8+.3*Math.abs(Math.sin(q*13+f*6));C.push(c.r*t,c.g*t,c.b*t)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeVertexNormals();const o=mesh(g,m,Math.cos(a)*d,h/2-8,Math.sin(a)*d,far);o.castShadow=false;o.renderOrder=-10;o.frustumCulled=false}
 m.depthWrite=false}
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
const slopeAt=(x,z,r)=>new THREE.Vector3(height(x-r,z)-height(x+r,z),2*r,height(x,z-r)-height(x,z+r)).normalize();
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
 const prop=(f,s,faceFire)=>{const p=spot(f,s),o=new THREE.Group();o.position.set(p.x,height(p.x,p.z),p.z);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),slopeAt(p.x,p.z,1.2)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),faceFire?Math.atan2(-(at.z-p.z),at.x-p.x):0));g.add(o);return o};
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
const lands=[];let landMat;
const opt=k=>P.set[k]||'auto';
function addLand(full,material){landMat=material;const src=full.attributes,N=451,S0=50;
 for(let cz=0;cz<9;cz++)for(let cx=0;cx<9;cx++){const g=new THREE.BufferGeometry(),I=[];
  for(const k in src){const s=src[k].itemSize,a=new Float32Array(51*51*s);for(let j=0;j<=S0;j++)for(let i=0;i<=S0;i++){const from=((cz*S0+j)*N+cx*S0+i)*s;for(let q=0;q<s;q++)a[(j*51+i)*s+q]=src[k].array[from+q]}g.setAttribute(k,new THREE.BufferAttribute(a,s))}
  for(let j=0;j<S0;j++)for(let i=0;i<S0;i++){const a=j*51+i,b=a+51;I.push(a,b,a+1,b,b+1,a+1)}
  g.setIndex(I);const m=new THREE.Mesh(g,material);m.receiveShadow=true;m.userData.solo=true;scene.add(m);
  g.computeBoundingSphere();const low=new THREE.BufferGeometry(),J2=[],V=(i,j)=>j*51+i;for(const k in g.attributes)low.setAttribute(k,g.attributes[k]);low.boundingSphere=g.boundingSphere;
  for(let j=0;j<50;j+=5)for(let i=0;i<50;i+=5){if(i&&j&&i<45&&j<45){J2.push(V(i,j),V(i,j+5),V(i+5,j),V(i,j+5),V(i+5,j+5),V(i+5,j));continue}
   const ring=[],side=(x0,y0,x1,y1,edge)=>{const n=edge?5:1;for(let q=0;q<n;q++)ring.push(V(x0+(x1-x0)*q/n,y0+(y1-y0)*q/n))};
   side(i,j,i,j+5,i===0);side(i,j+5,i+5,j+5,j===45);side(i+5,j+5,i+5,j,i===45);side(i+5,j,i,j,j===0);
   for(let q=0;q<ring.length;q++)J2.push(V(i+2,j+2),ring[q],ring[(q+1)%ring.length])}
  low.setIndex(J2);lands.push({m,near:g,low,x:-450+cx*100+50,z:-450+cz*100+50})}}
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
