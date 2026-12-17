const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
for(let f of [600,800,900])GlobalFonts.registerFromPath(f+'.ttf','M'+f)
const c=createCanvas(720,1280),g=c.getContext('2d'),I='#202e17',A='#506620',D='#275048',G='#547128',T='#17655a',W='#fff7da',Y='#ffbf2c',O='#e98913',B='#bce4ab',pi=Math.PI,{cos,sin}=Math
let total=0,t,i
const scenes=fs.readFileSync('story.txt','utf8').trim().split('\n').map(l=>{let [d,tag,h,h2,sub]=l.split('|'),start=total;total+=+d;return {d:+d,tag,h,h2,sub,start}})
const clamp=x=>Math.min(1,Math.max(0,x)),e=x=>clamp(x)**2*(3-2*clamp(x)),pop=a=>{let x=clamp((t-a)/.58)-1;return 1+2.55*x**3+1.55*x*x}
function place(x,y,s,r,fn){if(s<=0)return;g.save();g.translate(x,y);g.scale(s,s);g.rotate(r);fn();g.restore()}
function paint(p,f,w=0,l=I){if(f){g.fillStyle=f;g.fill(p)}if(w){g.lineWidth=w;g.strokeStyle=l;g.stroke(p)}}
function box(x,y,w,h,r,col,b=0){let p=new Path2D();p.roundRect(x-w/2,y-h/2,w,h,r);paint(p,col,b)}
function oval(x,y,w,h,col,b=0){let p=new Path2D();p.ellipse(x,y,w,h,0,0,2*pi);paint(p,col,b)}
function path(d,f,w,l){paint(new Path2D(d),f,w,l)}
function txt(s,x,y,size,color=I,b=800,max=640){g.font=size+'px M'+b;g.fillStyle=color;g.textAlign='center';g.fillText(s,x,y,max)}
function chip(s,x,y,a=1,col=I,size=25){place(x,y,pop(a),0,()=>{g.font=size+'px M800';let w=Math.min(626,g.measureText(s).width+44);box(0,0,w,size+28,28,col);txt(s,0,size*.35,size,col===Y?I:W,800,w-25)})}
function sparkle(x,y,s){place(x,y,s*(1+.25*sin(t*4+x)),0,()=>path('M0 -22Q3 -3 19 0Q3 3 0 22Q-3 3 -19 0Q-3 -3 0 -22',O))}
const light='#acbe42', dark='#435922', gold='#ffe383', amber='#ab5019'
function leaf(x,y,s,r){place(x,y,s,r,()=>{
 path('M0 0Q-66 -73 0 -208 Q59 -86 0 0','#749241',5)
 path('M0 -4Q50 -89 0 -199Q-8 -111 0 -4',dark)
 path('M0 3Q-7 -91 0 -175',null,3,'#e1e6a3')
})}
function fruit(x,y,s,r=.28){place(x,y,s,r,()=>{
 oval(0,0,66,85,dark,6);oval(-6,-9,58,74,light);oval(-14,-21,46,54,'#c7ce50')
 oval(-31,-41,12,22,'#fff9c9');oval(18,55,5,4,dark)
 for(let j=0;j<12;j++)oval(32*sin(j*12),17+24*cos(j*4),2,2,'#77772788')
})}
function branch(x,y,s){place(x,y,s,.045*sin(t*1.6),()=>{
 path('M-174 141Q18 20 123 -130M-58 52L-87 -48M29 -22L143 -18M-58 54L28 100',null,12,'#765026')
 leaf(-85,-46,.84,-.59);leaf(-87,-45,.87,.23);leaf(94,-95,.79,.41);leaf(59,-55,.92,1.22);leaf(12,91,.83,1.71);leaf(-106,93,.83,-1.34)
 fruit(110,15,.88,-.45);fruit(-55,18,1,.43);fruit(0,117,.86,-.61)
})}
function bottle(x,y,s){place(x,y,s,0,()=>{
 box(0,-133,55,46,7,I);box(0,-149,60,24,7,dark,3)
 for(let a=-24;a<26;a+=4)box(a,-149,1,16,0,'#ffffff55')
 let p=new Path2D('M-22 -123Q-62 -99 -53 -40Q-61 -31 -52 -20L-54 111Q-48 122 -54 130Q-57 157 -40 158H40Q57 157 54 130Q48 122 54 111L52 -20Q61 -31 53 -40Q62 -99 22 -123Z')
 paint(p,'#9ba83e',4);g.save();g.clip(p);path('M-66 -109 Q61 -15 53 162 L14 169 Q-65 76 -66 -109',I)
 for(let yy of [-30,120]){box(0,yy,118,9,3,'#00000044');box(0,yy-7,118,4,2,'#ffffff44')}
 box(-44,22,6,220,3,'#ffffff26');txt('OLife',0,48,38,gold,900,99);leaf(-36,36,.19,-.19)
 txt("L’INFUSO",0,67,11,W);txt("DI FOGLIE",0,80,11,W);txt("D’OLIVO",0,93,11,W);g.restore()
})}
const teal='#35867a',red='#c55134'
function puzzle(x,y,s,k){
 place(x,y,s,0,()=>{
 place(-k*54,0,1,-.12*k,()=>{
 path('M0 -88H-155Q-173 -88 -173 -70V69Q-173 88 -154 88H0V27C-79 59 -79 -59 0 -27Z',teal,6)
 leaf(-112,49,.48,.35);leaf(-116,45,.32,-.6)})
 place(k*60,-k*20,1,.14*k,()=>{
 path('M0 -88H155Q173 -88 173 -70V69Q173 88 154 88H0V27C-79 59 -79 -59 0 -27Z',Y,6)
 sparkle(83,0,2);sparkle(115,-33,.6)})})
}
function oil(x,y,s,n){place(x,y,s,0,()=>{
 path('M-29 -146H29V-72Q79 -48 79 -9V116Q79 137 55 137H-55Q-79 137 -79 116V-9Q-79 -48 -29 -72Z','#fffbe1',6)
 box(0,60,143,137,15,['#f2ca46','#d1b132','#a7aa35'][n],0)
 box(0,-143,76,43,9,dark,5);box(-49,41,12,116,6,'#ffffff8a')
 leaf(-9,113,.52,.45);leaf(-10,110,.33,-.55)
})}
function apple(x,y,s,k){place(x,y,s,0,()=>{
 path('M0 -78Q-10 -119 23 -157',null,12,'#60391b');leaf(3,-110,.41,1.1)
 let p='M0 -82C-155 -165 -132 63 -61 105Q-34 119 0 101Q34 119 61 105C132 63 155 -165 0 -82Z'
 path(p,red,6);place(0,0,.89,0,()=>{path(p,'#fff8ce');g.globalAlpha*=k;path(p,'#c98a45')})
 for(let z of [-1,1])place(z*17,13,1,z*.33,()=>oval(0,0,7,17,I))
})}
function tube(x,y,s){place(x,y,s,.17,()=>{
 path('M-54 -145H54V92A54 54 0 0 1 -54 92Z',W,6)
 path('M-45 -25Q0 -7 45 -25V92A45 45 0 0 1 -45 92Z',Y)
 box(0,-145,139,27,10,W,5)
 for(let j=0;j<5;j++){box(-35,-93+36*j,30,4,1,I);oval(16+11*sin(t*3+j),103-(t*32+j*26)%113,7,7,W)}
})}
function art(){
 let f=sin(t*1.6),a=pop(.05),b=pop(1.25),k=e((t-2)/2.3)
 oval(360,593,249,230,'#fffce686')
 if(i===0||i===10){
 oval(355,815,238,20,'#53632130');branch(i?360:305,i?541:595,i?.72:.90+.04*e(t/2))
 if(!i)bottle(555,674,.9);else puzzle(360,745,.76,1-k)
 for(let j of [0,1,3,4])sparkle(360+261*cos(j*1.256-1.6),588+221*sin(j*1.256-1.6),.84)
 }else if(i===1){
 fruit(217,595,1.37*a,.29+.06*f);leaf(212,493,.49,1.23);oil(502,587,b,1)
 chip('ОЛИВКА',214,828,.75);chip('МАСЛО',502,828,1.8)
 }else if(i===2){
 chip('ОЛЕУРОПЕИН',360,416,.18);puzzle(360,586+6*f,1.09*a,k)
 place(500,718,b*k,0,()=>path('M0 -48V32M-12 15L0 33L12 15',null,6,I))
 chip('ГИДРОКСИТИРОЗОЛ',454,806,3.55,Y)
 }else if(i===3){
 place(252,589,a*.84,0,()=>{box(0,0,302,361,47,W,7);box(0,33,284,271,39,'#9dd6cc');box(0,-185,318,55,14,dark,6)
 for(let j=0;j<5;j++)fruit((j%2?70:-64)+(j===4?66:0),j===4?-105:Math.floor(j/2)*113-7+4*sin(j+t),.68,j-2)
 for(let j=0;j<15;j++)oval(117*sin(j*4.6),132-(t*32+j*37)%233,6,6,gold,2)})
 puzzle(516,590,.52*b,k);chip('БРОЖЕНИЕ',360,838,1.4)
 }else if(i===4){
 apple(208,614,a,0);apple(512,614,b,k)
 place(360,606,b,0,()=>path('M-25 0H25M11 -14L25 0L11 14',null,7,I))
 chip('СРАЗУ',208,803,.55);chip('ПОЗЖЕ',512,803,2)
 }else if(i===5){
 tube(251,577,1.09*a)
 place(481,579,b,.05*f,()=>{path('M0 -104L100 -67Q118 68 0 128Q-118 68 -100 -67Z',teal,7);path('M-46 6L-12 40L54 -38',null,17,W)})
 chip('АНТИОКСИДАНТ',360,835,2,Y)
 }else if(i===6){
 place(360,512,a,0,()=>txt('200',0,40,152,dark,900))
 for(let j=0;j<7;j++)place(138+74*j,694,.61*pop(.65+j*.17),0,()=>{box(0,55,100,123,40,[teal,light,Y][j%3],5);oval(0,-42,41,43,'#ffcb94',5)})
 chip('УЧАСТНИКОВ',360,844,2)
 }else if(i===7){
 for(let j=0;j<3;j++){let x=179+181*j;oil(x,568,.83*pop(.2+.58*j),j);chip('3 НЕДЕЛИ',x,768,1+j*.55,I,20)}
 chip('ПОЛИФЕНОЛОВ БОЛЬШЕ →',360,868,2.4,Y,21)
 }else if(i===8){
 place(360,576,a,0,()=>{box(0,0,482,238,119,'#ffcec0',7)
 for(let j=0;j<5;j++){let x=(t*46+j*77)%380-190;let y=53*sin(j*6.9+t+x/91);oval(x,y,39,33,red,4);oval(x,y,22,17,'#953d2b')}
 oval(24,7,85,85,gold,6)
 for(let j=0;j<15;j++)oval(24+76*cos(j*2*Math.PI/15+t*.4),7+76*sin(j*2*Math.PI/15+t*.4),11,11,Y,2)
 txt('ЛПНП',24,18,31,I,900)})
 chip('ПЕРЕНОСЧИК ХОЛЕСТЕРИНА',360,804,1.5)
 }else if(i===9){
 for(let j=0;j<3;j++)oil(210+146*j,551,.7*pop(.25+j*.36),j)
 box(360,713,452,6,3,I);chip('ОЛИВКОВЫЕ МАСЛА',360,784,1.5,Y)
 }}
function caption(sub){
 g.font='31px M600'
 const rows=[[]];let emph=false,space=g.measureText(' ').width
 for(let word of sub.split(' ')){if(word.startsWith('*'))emph=true
 let s=word.replaceAll('*',''),w=g.measureText(s).width,row=rows.at(-1)
 if(row.reduce((n,x)=>n+x.w+space,0)+w>589){row=[];rows.push(row)}
 row.push({s,w,color:emph?'#ffd565':W});if(word.lastIndexOf('*')>0)emph=false}
 let h=rows.length*41+48,y=1037
 box(360,y,649,h,29,I)
 rows.forEach((row,n)=>{let x=360-(row.reduce((u,v)=>u+v.w+space,0)-space)/2
 for(let z of row){txt(z.s,x+z.w/2,y+11+(n-(rows.length-1)/2)*41,31,z.color,600);x+=z.w+space}})
}
function frame(sec){
 i=scenes.findLastIndex(r=>sec>=r.start)
 let {start,d,tag,h,h2,sub}=scenes[i];t=sec-start
 g.lineCap='round';g.lineJoin='round'
 let grad=g.createLinearGradient(0,0,0,1280);grad.addColorStop(0,'#f7f4bf');grad.addColorStop(1,'#b6c775');g.fillStyle=grad;g.fillRect(0,0,720,1280)
 let hero=i===0||i===10
 if(hero){for(let j=0;j<20;j++){let r=j*pi/10+t*.023;let p=new Path2D();p.moveTo(360,618);p.arc(360,618,1100,r,r+.15);p.closePath();paint(p,'#fff9e05c')}}
 g.save();g.globalAlpha=(i?e(t/.35):1)*(i===10?1:e((d-t)/.33))
 if(!hero)chip(tag,360,144,-.5,Y,23)
 txt(h,360,hero?210:252,hero?54:45,I,900);txt(h2,360,hero?281:322,54,A,900)
 art();g.save();g.globalAlpha*=e((t-.18)/.36);g.translate(0,16*(1-e((t-.18)/.36)));caption(sub);g.restore();g.restore()
 txt('@znlbdvabdullah',565,61,24,I,600)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
