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
function tube(x,y,s){place(x,y,s,.17,()=>{
 path('M-54 -145H54V92A54 54 0 0 1 -54 92Z',W,6)
 path('M-45 -25Q0 -7 45 -25V92A45 45 0 0 1 -45 92Z',Y)
 box(0,-145,139,27,10,W,5)
 for(let j=0;j<5;j++){box(-35,-93+36*j,30,4,1,I);oval(16+11*sin(t*3+j),103-(t*32+j*26)%113,7,7,W)}
})}
const coral='#ed8b72',pink='#ffcdc2'
function pieces(x,y,s,k){
 place(x,y,s,0,()=>{
 for(let j=0;j<3;j++)place((j-1)*(140+k*68),j===1?-k*55:k*26,1,(j-1)*k*.09,()=>{
 let r=j===2?'V70':'V-22 C126 -59 126 59 70 22 V70'
 let l=j===0?'V-70':'V22 C-14 59 -14 -59 -70 -22 V-70'
 path('M-70 -70H70 '+r+' H-70 '+l+'Z',[pink,teal,Y][j],5)
 if(j===0)path('M-33 -19L0 -38L33 -19V19L0 38L-33 19Z',W,5)
 if(j===1){leaf(4,44,.45,.5);leaf(3,43,.34,-.53)}
 if(j===2)sparkle(12,1,1.8)
 })})
}
function mouse(x,y,s){place(x,y,s,0,()=>{
 path('M-86 54 C-211 124 -257 11 -191 -4 Q-165 -8 -177 -37',null,10,'#b9645a')
 for(let j of [-71,65])oval(j,80,40,13,pink,5)
 oval(-19,2,130,86,'#aaa9a1',6)
 oval(98,-78,42,45,'#92998b',5)
 place(30,0,1,.04*sin(t*3),()=>{
 path('M-16 0 Q20 -154 149 9Q163 40 77 55Q10 70 -16 0','#d3d5ca',6)
 oval(1,-73,52,55,'#d3d5ca',6);oval(1,-72,34,36,coral)
 oval(86,-13,12,2+14*e(Math.abs(t%3-1.6)*8),I);oval(90,-17,4,4,W)
 oval(150,16,14,11,coral,4)
 path('M115 26L169 44M111 33L151 64',null,3,I)})
})}
function gut(x,y,s){place(x,y,s,0,()=>{
 const d='M-74 103V-66 Q-74 -106 -32 -106 H66Q114 -106 114 -63V61Q114 107 69 107H19V144'
 for(let [c,w] of [[I,55],[coral,44]])path(d,null,w,c)
 for(let [c,w] of [[I,39],[pink,29]])path('M-30 -54H51Q88 -54 51 -13H-27Q-56 26 -20 26H47Q78 64 42 64H-21',null,w,c)
})}
function brain(x,y,s){place(x,y,s,0,()=>{
 path('M-92 40Q-150 19 -118 -32Q-118 -81 -64 -84Q-31 -128 17 -98Q81 -116 92 -60Q151 -37 115 22Q124 70 48 69L64 106H23L-6 55Q-60 84 -92 40Z',pink,6)
 path('M-64 -84Q-77 -42 -43 -32M-92 40Q-57 8 -81 -10M17 -98Q51 -68 9 -34Q-26 -21 -7 12M92 -60Q51 -54 61 -15M48 69Q16 24 65 15',null,7,red)
})}
function stream(x,y,dx,dy){for(let j=0;j<4;j++){let q=((t+j*.58)%2.32)/2.32;oval(x+dx*q,y+dy*q+12*sin(q*6.28),10,10,j%2?teal:Y,3)}}
function blood(x,y,s){place(x,y,s,0,()=>{
 path('M0 -126 C-14 -69 -91 -6 -91 40 A91 91 0 0 0 91 40 C91 -6 14 -69 0 -126Z',red,6)
 oval(-45,48,13,26,pink);path('M-11 0L18 -16L47 0V33L18 49L-11 33Z',W,4)
})}
function art(){
 let f=sin(t*1.6),a=pop(.05),b=pop(1.25),k=e((t-1.2)/2.3)
 oval(360,593,249,230,'#fffce686')
 if(i===0||i===10){
 oval(355,815,238,20,'#53632130');branch(i?360:305,i?541:595,i?.72:.90+.04*e(t/2))
 if(!i)bottle(555,674,.9);else pieces(360,752,.75,1-k)
 for(let j of [0,1,3,4])sparkle(360+261*cos(j*1.256-1.6),588+221*sin(j*1.256-1.6),.84)
 }else if(i===1){
 fruit(360,509,1.27*a,.35+.08*f);leaf(360,414,.45,1.16)
 pieces(360,707,.81*b,1-k);chip('ОЛЕУРОПЕИН',360,844,2.4)
 }else if(i===2){
 pieces(360,576,.97*a,k)
 chip('ГЛЮКОЗА',154,745,2.4,I,21);chip('ГИДРОКСИТИРОЗОЛ',533,745,3,I,20)
 chip('ЭЛЕНОЛОВАЯ КИСЛОТА',360,393,3.8,teal,25)
 }else if(i===3){
 tube(181,590,a);gut(480,579,b);stream(244,551,117,6)
 chip('КИШЕЧНИК',475,819,1.8)
 }else if(i===4){
 gut(190,606,.8*a);brain(523,521,.88*b);stream(299,568,105,-62)
 chip('КИШЕЧНИК',199,813,.7);chip('МОЗГ',520,742,1.75)
 }else if(i===5){
 for(let j=0;j<5;j++)place(168+j*96,714,pop(.16*j),0,()=>{
 box(0,0,94,154,32,pink,5);oval(0,18,24,34,coral,4)
 for(let l=-3;l<=3;l++)box(l*11,-81,6,26,3,I)
 })
 for(let j=0;j<10;j++){let q=(t*.36+j*.1)%1;oval(160+j*44+9*sin(6*q),604-109*q,12,12,j<5?teal:Y,3)}
 chip('GLP-1',230,441,.8,teal,32);chip('PYY',490,441,1.5,Y,32)
 chip('КЛЕТКИ КИШЕЧНИКА',360,868,1.9)
 }else if(i===6){
 place(281,562,a,-.31,()=>{
 path('M-155 14Q-183 -55 -111 -71Q-75 -94 -39 -57Q-4 -80 29 -49Q67 -68 101 -39Q180 -40 153 6Q138 36 96 24Q65 67 22 40Q-15 80 -42 48Q-128 113 -155 14',coral,6)
 path('M-119 9Q-14 -10 116 -3M-69 4L-91 -36M-21 -3L-9 25M36 -6L55 -29',null,8,W)})
 blood(544,624,.72*b);stream(375,579,92,46)
 chip('ПОДЖЕЛУДОЧНАЯ ЖЕЛЕЗА',344,392,.6);chip('ИНСУЛИН',382,816,1.9,Y)
 }else if(i===7){
 mouse(306,616,.93*a)
 place(540,677,b,0,()=>{for(let j=0;j<8;j++)oval(50*cos(j*3),-14+j*3,20,19,Y,4);path('M-98 0H98L65 67H-65Z',teal,6)})
 chip('ОПЫТ НА МЫШАХ',360,844,2)
 }else if(i===8){
 mouse(204,605,.61*a);blood(505,567,1.08*b)
 place(525,567+9*f,b,0,()=>path('M0 -31V56M-29 28L0 57L29 28',null,12,I))
 chip('ГЛЮКОЗА В КРОВИ',360,820,2,Y)
 }else if(i===9){
 mouse(193,602,.56*a)
 place(525,566,b,0,()=>{box(0,58,174,155,57,teal,6);oval(0,-62,68,70,'#ffcb94',6)})
 txt('?',354,632+7*f,115,dark,900);chip('МЫШЬ',182,789,.72);chip('ЧЕЛОВЕК',526,789,1.84)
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
