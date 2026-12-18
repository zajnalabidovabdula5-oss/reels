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
function bowl(x,y,s){place(x,y,s,0,()=>{
 oval(0,0,137,45,W,6)
 for(let j=0;j<68;j++){
 let a=j*2.4,r=Math.sqrt(j/68)
 place(113*r*cos(a),-59+46*r+30*r*sin(a),.84,j,()=>path('M-16 9Q-19 0 -3 -17Q0 -22 5 -17L17 6Q15 16 -16 9',['#bf7540','#fabd75','#d69050'][j%3],3))
 }
 path('M-139 0 Q0 58 139 0 Q123 126 0 126Q-123 126 -139 0',teal,7)
 path('M-123 41Q0 91 123 41',null,9,W)
 for(let j=-3;j<=3;j++)oval(j*23,91-j*j*2,5,5,Y)
})}
function hex(x,y,s,col){place(x,y,s,0,()=>path('M0 -63L55 -32V32L0 63L-55 32V-32Z',col,6))}
function cell(x,y,s,r){place(x,y,s,r,()=>{oval(0,0,48,32,red,4);oval(0,0,31,17,'#932e25');path('M-34 -12Q-15 -28 6 -23',null,4,pink)})}
function vessel(water){
 let u=(t*.33)%1
 box(360,593,534,179,80,'#f9c2a8',6)
 for(let j=0;j<5;j++)cell(155+(j*84+t*53)%415,598+21*sin(j*8+t),.75,.34*sin(t+j))
 for(let a of [-1,1])for(let j=0;j<6;j++)box(150+j*84,593+a*85,81,31,15,pink,4)
 for(let j=0;j<3;j++){
 let x=193+j*167,y=554-128*((u+j*.33)%1)
 if(water)place(x,y,.72,0,()=>path('M0 -37Q-48 24 0 31Q48 24 0 -37',sky,5))
 else {oval(x,y,25,25,sky,4);txt('O₂',x,y+8,22)}
 }
}
function book(x,y,s){place(x,y,s,0,()=>{
 box(0,0,417,295,18,dark,7)
 for(let z of [-1,1]){g.save();g.scale(z,1);path('M0 -123Q74 -166 188 -139V121Q87 98 0 132Z',W,5);g.restore()}
 txt('P',-89,42,141,teal,900)
 leaf(77,47,.68,.44);leaf(75,49,.46,-.57)
 for(let j=0;j<3;j++)box(90,64+j*14,115-j*13,5,2,dark)
})}
function pill(x,y,s,r){place(x,y,s,r,()=>{box(0,0,172,78,39,W,6);path('M0 -39H-47A39 39 0 0 0 -47 39H0Z',teal,5);box(-42,-16,48,7,3,W)})}
function art(){
 let f=sin(t*1.6),a=pop(.05),b=pop(1.05),k=e((t-1.3)/2)
 oval(360,593,250,231,'#fffce686')
 if(i===0||i===10){
 oval(355,815,244,20,'#53632130');branch(i?369:323,558,.77+.03*e(t/2))
 bowl(i?344:236,702,.88)
 if(!i)bottle(551,677,.87)
 for(let j of [0,1,4])sparkle(360+261*cos(j*1.256-1.6),588+221*sin(j*1.256-1.6),.84)
 }else if(i===1){
 leaf(237,725,1.63*a,.5+.03*f);leaf(243,725,1.21*a,-.43)
 place(434,552,b,0,()=>{
 path('M72 84L188 208',null,36,I);oval(0,0,135,135,W,9)
 for(let j=0;j<3;j++)hex((j-1)*65,10*sin(t+j),.57,[Y,light,teal][j])
 });chip('ФЛАВОНОИДЫ',360,837,1.45,Y)
 }else if(i===2){
 for(let j=0;j<3;j++)hex(155+57*j,604+15*sin(j*pi/2),.53*a,teal)
 place(372,603,b,0,()=>{box(0,0,160,8,4,I);hex(17,0,.91,Y);hex(132+44*(1-k),0,.91,light)})
 chip('КВЕРЦЕТИН',210,751,.5);chip('ГЛЮКОЗА',383,462,1.6,Y,22);chip('РАМНОЗА',526,751,2.1,I,22)
 }else if(i===3){
 book(360,590,a);chip('1930-е ГОДЫ',358,389,.35,Y)
 place(360,827,b,0,()=>{txt('Permeability',0,0,48,dark,900);box(-143,14,34,7,3,red)})
 }else if(i===4||i===5){
 place(360,593,a,0,()=>{g.translate(-360,-593);vessel(i===5)})
 chip(i===4?'КИСЛОРОД':'ВОДА',360,371,.7,Y)
 chip(i===4?'КАПИЛЛЯР':'ЭРИТРОЦИТЫ',360,805,1)
 }else if(i===6){
 book(222,591,.59*a)
 place(417,593,b,0,()=>path('M-39 0H39M15 -24L39 0L15 24',null,9,I))
 leaf(492,685,1.01*b,.55+.04*f)
 chip('СТАРОЕ НАЗВАНИЕ',205,797,.6,I,21);chip('ФЛАВОНОИД',531,797,1.4,Y,21)
 }else if(i===7){
 place(270,577,a,0,()=>{
 path('M-87 -190Q-117 -74 -75 30L-65 128Q-80 205 -20 208H150Q206 197 158 154L51 105L62 -190Z','#ffc391',6)
 path('M-22 158 Q12 34 -4 -161',null,22,blue)
 for(let j=0;j<3;j++)place(-5,94-(j*73+t*41)%215,1,0,()=>path('M-8 7L0 -5L8 7',null,5,W))
 })
 place(459,610,b,0,()=>{
 oval(0,0,119,119,W,6)
 for(let j=0;j<6;j++)oval(75*cos(j*pi/3),75*sin(j*pi/3),32,31,pink,3)
 for(let j=0;j<5;j++)oval(27*cos(j*2.4+t),24*sin(j*2.4+t),5+7*k,5+7*k,sky,2)
 });chip('ЖИДКОСТЬ В ТКАНЯХ',360,854,2)
 }else if(i===8){
 for(let j=0;j<3;j++)place(348+36*j,595-12*j,pop(.15*j),-.24+.19*j,()=>{
 box(0,0,260,319,17,W,6);for(let z=0;z<5;z++)box(0,-37+z*38,178,9,4,dark)
 box(0,-105,189,42,10,teal);txt('ОБЗОР',0,-96,25,W)})
 pill(219,671,b,-.68+.06*f);chip('ПРЕПАРАТЫ И ПЛАЦЕБО',360,857,2)
 }else if(i===9){
 pill(214,564,1.12*a,-.73);place(463,567,b,0,()=>{
 oval(0,0,114,114,W,6);path('M-64 -27L-17 -27L21 23L72 23M46 -4L72 23L46 50',null,13,teal)})
 chip('НЕБОЛЬШОЙ ЭФФЕКТ',360,750,1.5,Y);chip('ПРИ ВЕНОЗНОЙ НЕДОСТАТОЧНОСТИ',360,825,2.3,I,21)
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
