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
const blue='#49869e',sky='#a2d9e3',pink='#ffb3a5'
function oil(x,y,s,n){place(x,y,s,0,()=>{
 path('M-29 -146H29V-72Q79 -48 79 -9V116Q79 137 55 137H-55Q-79 137 -79 116V-9Q-79 -48 -29 -72Z','#fffbe1',6)
 box(0,60,143,137,15,['#f2ca46','#d1b132','#a7aa35'][n],0)
 box(0,-143,76,43,9,dark,5);box(-49,41,12,116,6,'#ffffff8a')
 leaf(-9,113,.52,.45);leaf(-10,110,.33,-.55)
})}
function badge(x,y,s,label,col,r=37){place(x,y,s,0,()=>{
 oval(0,0,r,r,col,5);oval(-r*.36,-r*.55,r*.18,r*.09,'#ffffff90')
 txt(label,0,12,34,col===teal?W:I,900)
})}
function molecule(x,y,s,h=0,show=false){
 place(x,y,s,0,()=>{
 path('M-108 0L-69 -68H9L48 0L9 68H-69Z','#fff8d7',6)
 oval(-30,0,44,44,null,4)
 path('M-108 0H-149M48 0L99 -31L151 0L198 -28',null,6)
 badge(-175,0,1,'OH',Y,42);badge(219,-38,1,'OH',sky,42)
 if(h||show){
 path('M-69 -68L-96 -114',null,6)
 if(show)badge(-112,-138,1-h,'H',W,34)
 badge(-112,-138,h,'OH',teal,42)
 }
 })}
function down(x,y,s){place(x,y,s,0,()=>path('M0 -27V26M-15 9L0 26L15 9',null,7,I))}
function art(){
 let f=sin(t*1.6),a=pop(.05),b=pop(1.05),k=e((t-2.7)/1.1)
 oval(360,593,250,231,'#fffce686')
 if(i===0||i===10){
 oval(355,815,244,20,'#53632130');branch(i?369:312,i?516:565,.81+.03*e(t/2))
 if(!i){bottle(555,674,.88);badge(204,735,1+.05*f,'O',Y,50)}
 else molecule(350,777,.72,1)
 for(let j of [0,1,4])sparkle(360+261*cos(j*1.256-1.6),588+221*sin(j*1.256-1.6),.84)
 }else if(i===1){
 fruit(217,595,1.37*a,.29+.06*f);leaf(212,493,.49,1.23);oil(502,587,b*1.08,1)
 chip('ОЛИВКА',214,828,.75);chip('МАСЛО',502,828,1.8)
 }else if(i===2){
 chip('ЛИГСТРОЗИД',360,405,.15)
 place(356,550,a,0,()=>{box(0,0,393,107,54,teal,6);leaf(-116,40,.44,.47);leaf(-121,40,.3,-.6)
 box(48,176*k,256,98,49,Y,6);txt('ТИРОЗОЛ',48,176*k+11,34,I,900)})
 sparkle(550,726,k);sparkle(255,723,k*.8)
 }else if(i===3){
 chip('ЛИГСТРОЗИД',200,462,.1,I,22);chip('ОЛЕУРОПЕИН',517,462,.5,I,22)
 for(let j of [0,1]){down(200+317*j,569,pop(.8+j*.8));molecule(193+317*j,698,.56*pop(1.1+j*.8),j)}
 chip('ТИРОЗОЛ',200,819,1.45,Y,22);chip('ГИДРОКСИТИРОЗОЛ',517,819,2.4,Y,21)
 }else if(i===4){
 molecule(335,613,a*1.16)
 for(let j=0;j<6;j++){let r=j*pi/3;badge(300+91*cos(r),613+91*sin(r),pop(.65+j*.32),'C',W,24)}
 chip('C — УГЛЕРОД',360,829,2.7)
 }else if(i===5){
 badge(220+83*k,583,1.44*a,'O',Y,41);badge(500-83*k,583,1.44*b,'H',W,41)
 chip('КИСЛОРОД',206,750,.5,I,23);chip('ВОДОРОД',514,750,1.4,I,23)
 place(360,440,k,0,()=>txt('OH',0,26,72,dark,900))
 }else if(i===6){
 molecule(341,640,1.12*a,k,true)
 chip('ТИРОЗОЛ',360,836,.5)
 if(k>0)place(360,836,k,0,()=>{box(0,0,360,61,30,teal,4);txt('ГИДРОКСИТИРОЗОЛ',0,9,25,W)})
 }else if(i===7){
 place(341,650,a,.04*f,()=>{
 path('M-10 -160C-157 -218 -259 -63 -177 24C-204 183 15 205 50 129Q183 159 203 44L119 -7L43 32L-30 -17L-104 18Q-123 -93 -10 -160Z',teal,6)
 txt('ФЕРМЕНТ',-18,98,28,W)
 })
 molecule(353,471+96*sin(pi*e(t/7)),.68*b,e((t-3.5)/.65),true)
 chip('ПРЕВРАЩЕНИЕ',360,860,1.6)
 }else if(i===8){
 for(let j=0;j<3;j++)place(195+165*j,584,pop(.24+j*.42),0,()=>{
 box(0,58,136,135,49,[teal,light,Y][j],5);oval(0,-55,54,59,'#ffcb94',5)
 })
 chip('ИНДИВИДУАЛЬНЫЕ РАЗЛИЧИЯ',360,819,2)
 }else if(i===9){
 let reveal=e((t-3)/.45)
 for(let j=0;j<2;j++){let x=202+j*313
 molecule(x-10,629,.61*a,1-j)
 badge(x,425,a,j?'Б':'А',W,33)
 place(x,777,reveal,0,()=>{box(0,0,288,54,26,j?Y:I);txt(j?'ТИРОЗОЛ':'ГИДРОКСИТИРОЗОЛ',0,8,21,j?I:W)})
 }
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
 txt(h,360,hero?210:252,i===0?89:hero?54:45,I,900);txt(h2,360,hero?281:322,54,A,900)
 art();g.save();g.globalAlpha*=e((t-.18)/.36);g.translate(0,16*(1-e((t-.18)/.36)));caption(sub);g.restore();g.restore()
 txt('@znlbdvabdullah',565,61,24,I,600)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
