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
function cup(x,y,s,tea=true){place(x,y,s,0,()=>{
 oval(106,0,54,51,W,6);oval(106,0,33,30,'#dfe5a9',5)
 path('M-111 -66L-98 45Q-94 116 0 116Q94 116 98 45L111 -66Z',W,6)
 oval(0,-66,111,34,W,5);oval(0,-63,98,25,tea?amber:'#83c7cc')
 oval(-29,-73,47,5,'#fff6b977');leaf(0,79,.44,.47);leaf(-2,80,.34,-.6)
 for(let j=-1;j<2;j++)place(j*46,-121+7*sin(t*3+j),1,0,()=>path('M0 0C27 -27 -22 -41 0 -73',null,8,'#ffffffd9'))
})}
function dots(x,y,q,s=1){for(let j=0;j<q;j++)oval(x+63*s*sin(j*2.35+t*.8),y+46*s*cos(j*5+t),10*s,10*s,Y,3)}
function art(){
 let a=pop(.12),b=pop(1.3),f=sin(2*t)
 oval(360,595,249,230,'#fffce686')
 if(i===0||i===10){
 oval(359,821,248,23,'#53632135');branch(305,594,.88+.05*e(t/2))
 if(!i)bottle(555,674,.90);else fruit(508,706,1.23,.57)
 for(let j=0;j<5;j++)if(j!==2)sparkle(360+264*cos(j*1.256-1.6),588+229*sin(j*1.256-1.6),.85)
 }else if(i===1){
 leaf(173,742,a*1.62,.39+.03*f);fruit(490,593,1.46*b,.28+.06*f)
 chip('ЛИСТ',199,836,.95);chip('ПЛОД',492,836,1.75)
 }else if(i===2){
 branch(360,580,a);place(366,556,b,0,()=>{oval(0,0,140,140,W,8);fruit(0,0,1.48,.3+.11*f);path('M100 100L196 196',null,32,I)})
 chip('ГОРЕЧЬ',360,862,2,Y)
 }else if(i===3){
 place(360,610,a,0,()=>{box(0,0,302,361,47,'#fffdee',7);box(0,33,284,271,39,'#9dd6cc');box(0,-185,318,55,14,dark,6)
 for(let j=0;j<5;j++)fruit((j%2?70:-64)+(j===4?66:0),j===4?-105:Math.floor(j/2)*113-7+4*sin(j+t),.68,j-2)
 for(let j=0;j<15;j++)oval(117*sin(j*4.6),132-(t*32+j*37)%233,6,6,gold,2)})
 chip('ВЫМАЧИВАНИЕ',360,860,1.5)
 }else if(i===4){
 cup(343,666,1.19*a);leaf(332,581-103*(1-e(t/3)),.96,.68+.13*f)
 for(let j=0;j<7;j++)oval(285+j*21,591-9*sin(t*3+j),6*b,6*b,Y)
 chip('ЛИСТЬЯ + ВОДА',360,861,1.4)
 }else if(i===5){
 bottle(204,575,a*1.17);cup(468,646,b*.93);chip('НАСТОЙ ЛИСТЬЕВ ОЛИВЫ',360,847,2)
 }else if(i===6){
 branch(211,591,a*.53);cup(490,636,.83*b)
 chip('ПОЛИФЕНОЛЫ',360,831,2,Y)
 }else if(i===7||i===9){
 place(i===7?360:205,580,a*(i===7?1:.74),.17+.08*f,()=>{
 path('M-83 -172H83V104A83 83 0 0 1 -83 104Z',W,6)
 path('M-72 -40Q0 -13 72 -40V104A72 72 0 0 1 -72 104Z','#e9952c')
 box(0,-171,203,32,12,W,5);dots(0,59,8,.84)
 for(let j=0;j<4;j++)box(-55,-114+40*j,43,5,1,I)})
 if(i===7){chip('АНТИОКСИДАНТ',360,850,2);for(let z of [-1,1])sparkle(360+162*z,516+62*z,b*1.45)}
 else {for(let j=0;j<3;j++)place(475+(j-1)*77,574+(j===1?52:0),pop(1+j*.35),0,()=>{box(0,55,100,123,40,[dark,light,Y][j],5);oval(0,-42,41,43,'#ffcb94',5)})
 chip('ИССЛЕДОВАНИЯ НА ЛЮДЯХ',360,833,2.4)}
 }else if(i===8){
 place(310,612,a,0,()=>{path('M-36 -168H36V-88Q120 -69 120 33Q120 145 79 151H-79Q-120 145 -120 33Q-120 -69 -36 -88Z',W,6)
 path('M-108 4Q-4 36 108 4Q115 137 74 139H-74Q-115 137 -108 4Z',Y);leaf(-13,119,.51,.5);box(0,-165,94,41,10,amber,5)})
 for(let j=0;j<3;j++)place(485+58*sin(j*4),476+j*68+12*f,pop(1+j*.3),0,()=>{oval(0,0,36,36,'#a5e1e9',4);txt('O₂',0,10,28)})
 chip('МАСЛО И КИСЛОРОД',360,847,2)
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
 txt(h,360,hero?210:252,hero?63:45,I,900);txt(h2,360,hero?281:322,54,A,900)
 art();g.save();g.globalAlpha*=e((t-.18)/.36);g.translate(0,16*(1-e((t-.18)/.36)));caption(sub);g.restore();g.restore()
 txt('@znlbdvabdullah',565,61,24,I,600)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
