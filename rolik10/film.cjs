const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
for(let f of [600,800,900])GlobalFonts.registerFromPath(f+'.ttf','M'+f)
const c=createCanvas(720,1280),g=c.getContext('2d'),I='#281727',A='#aa391f',D='#472335',G='#547128',T='#17655a',W='#fff7da',Y='#ffbf2c',O='#e98913',B='#ffdf76',pi=Math.PI,{cos,sin}=Math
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
function leaf(x,y,s,r){place(x,y,s,r,()=>{path('M0 0Q-16 -96 140 -84 Q152 18 0 0',G,4,'#354f25');path('M-25 16L126 -74 M43 -31L46 -61 M69 -37L106 -31',null,4,'#9fba54')})}
function seed(x,y,s,r){place(x,y,s,r,()=>{path('M0 -23Q32 17 2 24Q-27 21 0 -23','#753221',3);oval(-3,6,3,7,'#c67b4c')})}
const shape='M0 -132 C-42 -163 -104 -132 -118 -72 C-121 -47 -177 -12 -163 67 C-150 145 -89 176 -37 162 Q-11 152 6 164 C59 188 144 150 158 89 Q180 39 134 -27 C111 -53 126 -99 76 -127 Q44 -148 0 -132Z'
function fruit(x,y,s,r,cut=false){place(x,y,s,r,()=>{
 path('M-4 -113 Q-2 -160 -31 -197',null,16,'#65432b');leaf(-9,-159,.84,.21)
 path(shape,Y,9);g.save();g.clip(new Path2D(shape))
 path('M-156 66Q-52 204 101 66 Q152 0 87 -149L211 -72L200 208L-168 204Z',O)
 path('M-126 1Q-88 -43 -86 -67Q-73 -113 -44 -111',null,20,'#ffe97b')
 for(let k=0;k<45;k++)oval(sin(k*41)*134,cos(k*3.1)*124,2,2,'#ac540969')
 g.restore()
 if(cut){place(0,2,.89,0,()=>path(shape,'#ffec9e',4,'#ef9824'));oval(0,30,58,77,'#ffcb64');for(let z of [-1,1]){seed(23*z,19,.87,z*.25);seed(21*z,61,.8,z*.37)}}
 else path('M-19 146L0 140L18 146',null,6,'#804427')
})}
function sparkle(x,y,s){place(x,y,s*(1+.25*sin(t*4+x)),0,()=>path('M0 -22Q3 -3 19 0Q3 3 0 22Q-3 3 -19 0Q-3 -3 0 -22',O))}
function book(x,y,s,col){place(x,y,s,0,()=>{box(0,9,231,275,14,I);box(2,1,223,267,13,W,5);box(0,-10,224,266,12,col,6);box(-88,-10,7,251,3,'#ffffff55');g.strokeStyle=Y;g.lineWidth=2;g.strokeRect(-73,-119,164,218);fruit(8,-6,.36,-.06)})}
function drop(x,y,s){place(x,y,s,0,()=>{path('M0 -72 C-20 -32 -55 -8 -55 20 A55 55 0 0 0 55 20 Q55 3 0 -72','#63bccc',6);oval(-25,13,9,17,W)})}
function bowl(x,y,s){place(x,y,s,0,()=>{oval(0,98,178,22,'#66281028');path('M-175 -12 Q-149 114 0 105 Q142 113 175 -12Z',T,6);oval(0,-12,175,46,W,6)})}
function art(){
 let f=sin(t*1.6),a=pop(.26),b=pop(1.75)
 oval(360,626,246,243,'#fff6c679')
 if(i===0||i===13){
 box(360,1112,742,424,0,'#853b30',6)
 for(let z of [-1,1])place(360+z*321,873,.97,0,()=>{g.scale(-z,1);for(let n=0;n<3;n++)leaf(4,0,1.28,-1.69+n*.59)})
 oval(360,848,159,18,'#7c3e1833')
 fruit(360,644+9*f,1.12+.05*e(t/2),-.09+.046*f,i===13)
 for(let j=0;j<6;j++)sparkle(360+244*cos(.65+j*pi/3),599+199*sin(.65+j*pi/3),.96)
 }else if(i===1){
 for(let j=0;j<3;j++)place(144+j*214,640,pop(.4+j*.65),0,()=>{
 if(j===1)fruit(0,0,.57,.03)
 else{leaf(0,-67,.48,0);if(!j){oval(-28,0,65,84,'#ee6540',5);oval(28,0,65,84,'#ee6540',5);oval(-45,-24,14,24,'#ffaf72')}
 else path('M0 -109 C-55 -108 -38 -57 -74 0 C-140 151 140 151 74 0 C38 -57 55 -108 0 -109','#a5bd4b',6)}
 txt(['Яблоко','Айва','Груша'][j],0,173,29)})
 chip('CYDONIA OBLONGA',360,433,2.4,T)
 }else if(i===2){book(224,613,a*1.12,T);fruit(495,624,b*.79,.09);chip('СУНАН ИБН МАДЖА',360,858,2.55)
 }else if(i===3){for(let j=0;j<4;j++)place(162+j*131,600+(j===2?65*e((t-2)/.4):0),pop(.45+j*.24),j%2?-.4:.4,()=>{box(0,0,157,83,41,j===2?A:I);box(0,0,119,45,22,B)})
 chip('СЛАБЫЙ ИСНАД',360,805,2.3,A)
 }else if(i===4){book(325,595,a*1.25,D);place(447,641,b,.1*f,()=>{path('M56 59L144 164',null,36,I);oval(0,0,97,97,'#fff8dd',13);txt('?',0,46,135,A,900)});chip('ИСТОЧНИК НЕ ПОДТВЕРЖДЁН',360,887,2.4,A,23)
 }else if(i===5){fruit(189,601,a*.66,-.16,true);txt('+',350,625,52)
 for(let j=0;j<6;j++)place(502+70*cos(j*pi/3+t*.3),608+70*sin(j*pi/3+t*.3),pop(.9+j*.2),0,()=>{oval(0,0,32,31,T,4);oval(-22+12*e(t-2),-46+18*e(t-2),18,18,A,3)})
 chip('ТАНИНЫ',182,803,1,A);chip('БЕЛКИ СЛЮНЫ',507,803,1.5,T,22)
 }else if(i===6){
 fruit(210,559,a*.68,.03);place(508,553,b,0,()=>{txt('57',0,35,123,A,900);txt('ККАЛ',0,85,32)})
 box(360,787,546,60,30,W,4);let w=541*.838*e((t-2.6)/1.4);if(w>2)box(90+w/2,787,w,54,26,T)
 if(t>3.7)txt('83,8 г воды',318,798,30,W)
 chip('100 г сырой айвы',360,895,3.8)
 }else if(i===7){
 fruit(215,605,.75*a,-.09,true);place(510,600,b,0,()=>{txt('1,9 г',0,21,80,T,900);txt('на 100 г',0,76,30)})
 for(let n=0;n<5;n++){g.beginPath();for(let x=0;x<435*e((t-2)/1.6);x+=4)g.lineTo(146+x,791+18*n+13*sin(.038*x+t+n*.46));g.strokeStyle=n%2?A:O;g.lineWidth=9;g.stroke()}
 }else if(i===8){
 for(let j=0;j<2;j++)place(202+316*j,603,pop(.55+j*1.3),0,()=>{oval(0,0,133,133,j?T:A,6);txt(j?'K':'C',0,4,94,W,900);txt(j?'197 мг':'15 мг',0,66,36,W);txt(j?'КАЛИЙ':'ВИТАМИН С',0,204,26)})
 chip('НА 100 Г СЫРОЙ АЙВЫ',360,893,2.6)
 }else if(i===9){
 fruit(200,610,a*.73,-.08,true);fruit(518,610,b*.73,.13)
 chip('МЯКОТЬ',192,805,1,T);chip('КОЖУРА',510,805,2.15,A)
 for(let n=0;n<5;n++)if(t>3+n*.27)sparkle(515+137*cos(n*1.25),581+149*sin(n*1.25),1)
 }else if(i===10){
 for(let j=0;j<3;j++)place(158+j*200,613,pop(.28+j*.69),-.34,()=>{let z=e((t-1.6)/2.5)*j;oval(0,0,42+24*z,78+23*z,'#b4e1ca99',3*z);seed(0,0,2.9,0)})
 drop(360,404-26*e(t),a*.68);chip('ВОДА + ПОЛИСАХАРИДЫ',360,850,2.5,T)
 }else if(i===11){
 bowl(360,684,a);for(let j=0;j<6;j++)seed(270+j*34,659-12*sin(j*4),1.2,j)
 place(360,480,b,0,()=>{path('M0 -86L85 -53V15 Q72 82 0 119Q-73 82 -85 15V-53Z',T,6);txt('!',0,62,116,W,900)})
 chip('САМОЛЕЧЕНИЕ ОПАСНО',360,875,2.8,A)
 }else{
 bowl(360,680,1.32*a)
 for(let j=0;j<5;j++)place(213+j*74,616+16*cos(j*2),pop(.6+j*.31),-.6+.32*j,()=>{path('M-39 -92Q-48 44 31 96Q-102 75 -39 -92',O,5);path('M-39 -92Q-12 11 31 96Q-62 45 -39 -92','#ffca55',4)})
 for(let j=0;j<3;j++){g.beginPath();for(let v=0;v<116*e(t-2);v++)g.lineTo(275+j*85+12*sin(v*.05+t*2),481-v);g.lineWidth=9;g.strokeStyle=W;g.stroke()}
 chip('ЗАПЕЧЁННАЯ АЙВА',360,881,2.35,T)
 }}
function caption(sub){
 g.font='31px M600'
 const rows=[[]];let emph=false,space=g.measureText(' ').width
 for(let word of sub.split(' ')){if(word.startsWith('*'))emph=true
 let s=word.replaceAll('*',''),w=g.measureText(s).width,row=rows.at(-1)
 if(row.reduce((n,x)=>n+x.w+space,0)+w>589){row=[];rows.push(row)}
 row.push({s,w,color:emph?'#ffd565':W});if(word.endsWith('*'))emph=false}
 let h=rows.length*41+48,y=1065
 box(360,y,649,h,29,I)
 rows.forEach((row,n)=>{let x=360-(row.reduce((u,v)=>u+v.w+space,0)-space)/2
 for(let z of row){txt(z.s,x+z.w/2,y+11+(n-(rows.length-1)/2)*41,31,z.color,600);x+=z.w+space}})
}
function frame(sec){
 i=scenes.findLastIndex(r=>sec>=r.start)
 let {start,d,tag,h,h2,sub}=scenes[i];t=sec-start
 g.lineCap='round';g.lineJoin='round'
 let grad=g.createLinearGradient(0,0,0,1280);grad.addColorStop(0,'#ffecaa');grad.addColorStop(1,'#ffda67');g.fillStyle=grad;g.fillRect(0,0,720,1280)
 let hero=i===0||i===13
 if(hero){for(let j=0;j<20;j++){let r=j*pi/10+t*.023;let p=new Path2D();p.moveTo(360,618);p.arc(360,618,1100,r,r+.15);p.closePath();paint(p,'#fff9e05c')}}
 g.save();g.globalAlpha=(i?e(t/.35):1)*(i===13?1:e((d-t)/.33))
 if(!hero)chip(tag,360,144,-.5,Y,23)
 txt(h,360,hero?209:252,45,I,900);txt(h2,360,hero?281:322,54,A,900)
 art();g.save();g.globalAlpha*=e((t-.18)/.36);g.translate(0,16*(1-e((t-.18)/.36)));caption(sub);g.restore();g.restore()
 txt('@znlbdvabdullah',565,61,24,I,600)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
