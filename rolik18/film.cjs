const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require('fs')
for(let f of [600,800,900])GlobalFonts.registerFromPath(f+'.ttf','M'+f)
const c=createCanvas(720,1280),g=c.getContext('2d'),I='#123c32',A='#a52532',D='#275048',G='#547128',T='#17655a',W='#fff7da',Y='#ffbf2c',O='#e98913',B='#bce4ab',pi=Math.PI,{cos,sin}=Math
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
GlobalFonts.registerFromPath('/usr/share/fonts/truetype/noto/NotoNaskhArabic-Bold.ttf','Arabic')
const green='#238451',lime='#93cf57',red='#f44349',pale='#fff2dd',sky='#66cfdf'
function seed(x,y,s,r,col='#412021'){place(x,y,s,r,()=>{path('M0 -23Q-23 13 0 16Q23 13 0 -23',col,col===W?.85:0);oval(-4,3,2,4,'#ffffff68')})}
function whole(x,y,s,r=0){place(x,y,s,r,()=>{
 oval(0,0,180,167,lime,7)
 for(let j=-2;j<=2;j++)place(j*4,0,1,0,()=>{
 let p=new Path2D()
 for(let n=0;n<=40;n++){let v=n*pi/40;p[n?'lineTo':'moveTo']((j*69+17+5*sin(n*2))*sin(v),-166*cos(v))}
 for(let n=40;n>=0;n--){let v=n*pi/40;p.lineTo((j*69-17+6*cos(n*2))*sin(v),-166*cos(v))}paint(p,green)})
 path('M-122 -69Q-96 -116 -50 -127',null,13,'#fffed893')
 path('M0 -165Q-16 -211 27 -204Q48 -201 32 -186',null,8,I)
})}
function wedge(x,y,s,r=0){place(x,y,s,r,()=>{
 for(let [k,col] of [[1,green],[.93,lime],[.875,pale],[.79,red]])place(0,0,k,0,()=>path('M-199 -79L0 166L199 -79Q0 -232 -199 -79Z',col,k===1?7:0))
 for(let j=-2;j<=2;j++){seed(j*52,-77+j*j*7,.78,j*.29+pi);if(Math.abs(j)<2)seed(j*51,-8+Math.abs(j)*8,.66,j*.3+pi)}
 path('M-98 -80Q-64 -101 -24 -103',null,6,'#ffb6a4')
})}
function date(x,y,s,r){place(x,y,s,r,()=>{
 box(0,0,99,167,47,'#9b4826',6);path('M-31 -32 Q-39 -74 -7 -65Q7 -54 -14 -31L-21 31Q-39 49 -31 -32','#df8943')
 path('M13 -53Q36 -13 6 55',null,7,'#652e21');oval(0,-75,23,10,Y,4)
})}
function drop(x,y,s,col=sky){place(x,y,s,0,()=>{path('M0 -74C-13 -32 -56 -6 -56 23A56 56 0 0 0 56 23C56 -6 13 -32 0 -74Z',col,5);oval(-29,21,9,17,W)})}
function backdrop(sec){
 let gr=g.createLinearGradient(0,0,0,1000);gr.addColorStop(0,'#ff9b83');gr.addColorStop(.4,'#ffdfaf');gr.addColorStop(1,'#ff7867');g.fillStyle=gr;g.fillRect(0,0,720,1280)
 for(let j=0;j<20;j++){let v=pi*j/10+sec*.017,p=new Path2D();p.moveTo(360,580);p.arc(360,580,1050,v,v+.144);paint(p,'#fffee330')}
 oval(360,578,248,248,'#fff8cd88')
 for(let j=0;j<16;j++){let x=40+j*41,y=865-(sec*20+j*158)%545;oval(x,y,4+j%6,4+j%6,'#ffffff66')}
 for(let [y,col] of [[0,'#ef4646'],[56,'#ffefcc'],[78,lime],[105,green]]){
 place(0,y,1,0,()=>path('M-5 705Q360 928 725 705V1300H-5Z',col))}
 for(let j=-2;j<=2;j++)for(let z of [-1,1]){let x=360+z*(200+63*j);seed(x,765-0.00087*(x-360)**2,.66,z*.55)}
 for(let j=-5;j<=5;j++)place(360+j*80,1100,1,j*.04,()=>path('M-13 -180Q-53 -52 -12 23T-19 218H28Q65 101 29 10T20 -180Z','#126347'))
 for(let z of [-1,1]){let x=360+z*286;for(let j of [0,1,2])drop(x-z*25*(j%2),420+j*96+12*sin(sec+j*4+z),.18+.055*j,'#b1e6d9')}
}
function art(){
 let f=sin(t*1.6),a=pop(.08),b=pop(.97),k=e((t-.45)/1.35)
 oval(360,758,220,24,'#84261c30')
 if(i===0||i===13){
 whole(354-77*k,562,.99-.13*k,-.22*k)
 wedge(359+80*k,528+116*k,1.02*e(k*1.6),.23+.03*f)
 for(let j of [-1,1])sparkle(359+221*j,431+55*j,1.15)
 }else if(i===1){
 wedge(251,564,.82*a,-.27)
 oval(484,679,135*b,40*b,W,5)
 for(let j=0;j<3;j++)date(410+j*68,630+7*cos(j*2),.85*pop(.86+.4*j),.28+j*.21)
 }else if(i===2){
 place(212,554,a,0,()=>{for(let j=0;j<12;j++)place(0,0,1,pi*j/6+t*.1,()=>box(0,-105,10,35,5,O));oval(0,0,73,73,Y,6);date(0,0,.68,.38)})
 drop(495,551,b*1.74);wedge(491,609,.52*b,.13)
 chip('ЖАР',209,735,.7);chip('ПРОХЛАДА',493,735,1.6)
 }else if(i===3){
 whole(231,569,.72*a,.09*f)
 place(496,557,b,.46,()=>{box(0,0,124,362,59,green,6);box(-29,0,16,294,8,lime);for(let j=0;j<11;j++)oval(16+18*sin(j*4),-119+j*23,5,6,lime)})
 }else if(i===4){
 drop(360,541,2.38*a);place(360,600,b,0,()=>txt(Math.round(183*e((t-1)/1.5))+' г',0,0,60,I,900));chip('ИЗ 200 Г МЯКОТИ',360,770,1.5)
 }else if(i===5){
 wedge(360,464,.62*a,-.09)
 ;['30 ккал','Витамин C   •   8 мг','Калий   •   112 мг'].forEach((v,j)=>chip(v,360,608+j*79,.8+j*.8,j?I:Y,30))
 }else if(i===6){
 wedge(223,544,.75*a,-.26)
 place(499,586,b,0,()=>{oval(0,0,106,98,red,6);oval(-58,-24,14,23,'#ffa892');for(let j=0;j<5;j++)place(0,-75,1,1.26*j,()=>path('M0 4Q-31 -16 0 -59Q20 -25 0 4',green,3))})
 chip('ЛИКОПИН',360,773,2,Y)
 }else if(i===7){
 wedge(310,573,1.16*a,-.22)
 place(493,493,b,0,()=>{path('M60 75L139 166',null,29,I)
 oval(0,0,105,105,W,7);path('M-100 -24Q0 -85 100 -24Q48 -174 -69 -78Z',green)
 path('M-94 36Q0 -11 94 36Q0 161 -94 36',red);oval(0,0,105,105,null,7)})
 chip('ЦИТРУЛЛИН',360,787,1.35,Y)
 }else if(i===8){
 place(203,554,a,0,()=>{path('M-89 -119H89L68 135H-68Z',W,6);path('M-75 -77H75L59 125H-59Z',red);path('M-30 52L18 -166L76 -182',null,13,green);wedge(-61,-85,.41,-.5)})
 chip('ЦИТРУЛЛИН',480,452,.6,Y);chip('АРГИНИН',480,669,2.4)
 place(480,557,b,0,()=>path('M0 -50V50M-21 28L0 50L21 28',null,8,I))
 }else if(i===9){
 let h=58+53*e((t-1)/2.6)
 box(360,554,466,2*h,42,'#ffb3aa',6)
 for(let j=0;j<6;j++){let x=172+(j*66+t*56)%376,y=554+.54*h*sin(j*3+t);oval(x,y,34,22,red,3);oval(x,y,19,10,'#b32336')}
 for(let z of [-1,1])box(360,554+z*h,480,26,13,'#c73c44',5)
 chip('ОКСИД АЗОТА',360,763,1.4,Y)
 }else if(i===10){
 for(let j of [-1,1]){seed(360+119*j,535,5.1*pop(j<0?.1:1.13),.28*j,j<0?I:W);chip(j<0?'СЕМЕЧКО':'ЯДРО',360+119*j,731,j<0?.65:1.65)}
 }else if(i===11){
 wedge(360,485,.81*a,.15);place(360,707,b,0,()=>txt('0,24 мг',0,0,76,I,900));chip('ЖЕЛЕЗА НА 100 Г',360,779,1.4)
 }else if(i===12){
 place(360,645,a,0,()=>{box(0,0,330,177,52,green,6);box(0,-84,402,30,13,W,6);box(0,7,229,97,19,W,5);txt('2 кг?',0,28,63,I,900)})
 whole(360,459,b*.59,.1*f)
 }
}
function caption(sub){
 g.font='31px M600'
 const rows=[[]];let emph=false,space=g.measureText(' ').width
 for(let word of sub.split(' ')){if(word.startsWith('*'))emph=true
 let s=word.replaceAll('*',''),w=g.measureText(s).width,row=rows.at(-1)
 if(row.reduce((n,x)=>n+x.w+space,0)+w>589){row=[];rows.push(row)}
 row.push({s,w,color:emph?'#ffd565':W});if(word.lastIndexOf('*')>0)emph=false}
 let h=rows.length*41+48,y=1015
 box(360,y,649,h,29,"#102f25")
 rows.forEach((row,n)=>{let x=360-(row.reduce((u,v)=>u+v.w+space,0)-space)/2
 for(let z of row){txt(z.s,x+z.w/2,y+11+(n-(rows.length-1)/2)*41,31,z.color,600);x+=z.w+space}})
}
function frame(sec){
 i=scenes.findLastIndex(r=>sec>=r.start)
 let {start,d,tag,h,h2,sub}=scenes[i];t=sec-start
 g.lineCap='round';g.lineJoin='round';backdrop(sec)
 g.save();g.globalAlpha=(i?e(t/.32):1)*(i===13?1:e((d-t)/.32))
 chip(tag,360,128,-.6,I,24)
 txt(h,360,236,51,I,900);txt(h2,360,305,53,A,900)
 art();g.save();g.globalAlpha*=e((t-.11)/.34);caption(sub);g.restore();g.restore()
 txt('@znlbdvabdullah',565,61,24,I,600)
 return c.data()
}
if(process.argv[2]==='preview'){for(let r of scenes)process.stdout.write(frame(r.start+5))}
else (async()=>{for(let f=0;f<total*30;f++)if(!process.stdout.write(frame(f/30)))await new Promise(r=>process.stdout.once('drain',r))})()
